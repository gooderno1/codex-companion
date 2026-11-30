import { execFile } from "node:child_process";
import { promisify } from "node:util";
import type { GitHubActivity, RepositoryPeriods } from "../shared/githubRepositories";
import { emptyCodeActivity } from "./collectors/metrics";

const exec = promisify(execFile);
const historyFields = `history(first: 100, after: $cursor, since: $since, until: $until) {
  nodes { oid committedDate additions deletions }
  pageInfo { hasNextPage endCursor }
}`;
const argumentsList = "$id: ID!, $since: GitTimestamp!, $until: GitTimestamp!, $cursor: String";
const firstQuery = `query(${argumentsList}) {
  node(id: $id) { ... on Repository { isEmpty defaultBranchRef { name target { ... on Commit {
    id oid committedDate messageHeadline ${historyFields}
  } } } } }
}`;
const nextQuery = `query(${argumentsList}) { node(id: $id) { ... on Commit { ${historyFields} } } }`;

interface CommitStat { oid: string; committedDate: string; additions: number; deletions: number }
interface History { nodes: CommitStat[]; pageInfo: { hasNextPage: boolean; endCursor: string | null } }
interface Head { id: string; oid: string; messageHeadline: string; committedDate: string; history: History }
interface Repository { isEmpty: boolean; defaultBranchRef: { name: string; target: Head } | null }
type Query = (query: string, fields: Record<string, string>) => Promise<unknown>;

const queryGitHub: Query = async (query, fields) => {
  const args = ["api", "--hostname", "github.com", "graphql", "-f", `query=${query}`];
  for (const [key, value] of Object.entries(fields)) args.push("-f", `${key}=${value}`);
  const { stdout } = await exec("gh", args, {
    windowsHide: true, timeout: 30_000, maxBuffer: 4 * 1024 * 1024, env: { ...process.env, GH_PROMPT_DISABLED: "1" }
  });
  const response = JSON.parse(stdout);
  if (response.errors?.length || !response.data?.node) throw new Error("GitHub 无法读取此仓库");
  return response.data.node;
};

export async function readGitHubActivity(id: string, asOf: string, query: Query = queryGitHub): Promise<GitHubActivity> {
  try {
    if (typeof id !== "string" || !id || id.length > 256) throw new Error("无效的仓库 ID");
    const end = new Date(asOf);
    const starts = {
      today: new Date(end.getFullYear(), end.getMonth(), end.getDate()).getTime(),
      sevenDays: end.getTime() - 7 * 86_400_000,
      month: new Date(end.getFullYear(), end.getMonth(), 1).getTime()
    };
    const fields = { until: end.toISOString(), since: new Date(Math.min(starts.sevenDays, starts.month)).toISOString() };
    const repo = await query(firstQuery, { id, ...fields }) as Repository;
    const activity: RepositoryPeriods = { today: emptyCodeActivity(), sevenDays: emptyCodeActivity(), month: emptyCodeActivity() };
    if (!repo.defaultBranchRef && repo.isEmpty === true) {
      return { status: "ready", branch: null, latest: null, activity, asOf };
    }
    const ref = repo.defaultBranchRef;
    if (!ref?.name || !ref.target?.id || !ref.target.oid || !Number.isFinite(Date.parse(ref.target.committedDate))) throw new Error("默认分支不可读");
    const head = ref.target;
    const seen = new Set<string>();
    const cursors = new Set<string>();
    let page = head.history;
    while (true) {
      if (!Array.isArray(page.nodes) || typeof page.pageInfo?.hasNextPage !== "boolean") throw new Error("提交分页不完整");
      for (const commit of page.nodes) {
        const date = Date.parse(commit.committedDate);
        if (!commit.oid || !Number.isFinite(date) || ![commit.additions, commit.deletions].every(n => Number.isSafeInteger(n) && n >= 0)) {
          throw new Error("提交统计不完整");
        }
        if (seen.has(commit.oid)) continue;
        seen.add(commit.oid);
        for (const period of ["today", "sevenDays", "month"] as const) {
          if (date < starts[period] || date > end.getTime()) continue;
          const stats = activity[period];
          stats.commits++;
          stats.additions += commit.additions;
          stats.deletions += commit.deletions;
          stats.changedLines = stats.additions + stats.deletions;
          stats.net = stats.additions - stats.deletions;
        }
      }
      if (!page.pageInfo.hasNextPage) break;
      const cursor = page.pageInfo.endCursor;
      if (!cursor || cursors.has(cursor)) throw new Error("提交游标无效");
      cursors.add(cursor);
      // 后续页固定到首次读取的分支 HEAD，刷新途中有新提交也不会换到另一棵历史。
      page = ((await query(nextQuery, { id: head.id, ...fields, cursor })) as Head).history;
    }
    return { status: "ready", branch: ref.name, latest: { hash: head.oid, at: head.committedDate, summary: head.messageHeadline }, activity, asOf };
  } catch {
    return { status: "unavailable" };
  }
}

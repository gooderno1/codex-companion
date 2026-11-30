import { execFile } from "node:child_process";
import { promisify } from "node:util";
import type { GitHubInventory, GitHubRepository } from "../shared/githubRepositories";

const run = promisify(execFile);
const query = `query($endCursor: String) {
  viewer {
    login
    repositories(first: 100, after: $endCursor, ownerAffiliations: [OWNER, ORGANIZATION_MEMBER, COLLABORATOR]) {
      totalCount
      nodes { id nameWithOwner visibility isFork isArchived }
      pageInfo { hasNextPage endCursor }
    }
  }
}`;

interface Page {
  data: { viewer: { login: string; repositories: { totalCount: number; nodes: GitHubRepository[]; pageInfo: { hasNextPage: boolean } } } };
}

export function parseInventory(output: string): GitHubInventory {
  const pages: Page[] = JSON.parse(output);
  const first = pages[0].data.viewer;
  const repos = new Map<string, GitHubRepository>();
  for (const [index, page] of pages.entries()) {
    const { login, repositories } = page.data.viewer;
    if (!login || login !== first.login || repositories.totalCount !== first.repositories.totalCount ||
        repositories.pageInfo.hasNextPage !== (index < pages.length - 1)) throw new Error("仓库分页不完整");
    for (const repo of repositories.nodes) {
      if (!repo?.id || !repo.nameWithOwner || !["PUBLIC", "PRIVATE", "INTERNAL"].includes(repo.visibility)) throw new Error("仓库记录不完整");
      repos.set(repo.id, repo);
    }
  }
  if (repos.size !== first.repositories.totalCount) throw new Error("仓库数量不一致");
  return { status: "ready", login: first.login, items: [...repos.values()].sort((a, b) => a.nameWithOwner.localeCompare(b.nameWithOwner)), checkedAt: new Date().toISOString() };
}

async function collectInventory(): Promise<GitHubInventory> {
  try {
    const { stdout } = await run("gh", ["api", "--hostname", "github.com", "graphql", "--paginate", "--slurp", "-f", `query=${query}`], {
      windowsHide: true, timeout: 30_000, maxBuffer: 16 * 1024 * 1024,
      env: { ...process.env, GH_PROMPT_DISABLED: "1" }
    });
    return parseInventory(stdout);
  } catch (error) {
    const failure = error as { code?: string | number; stderr?: string };
    let message = "无法读取完整的 GitHub 仓库清单。请检查网络及 gh 的账号权限，然后刷新。";
    if (failure.code === "ENOENT") message = "未找到 GitHub CLI。安装 gh 并登录 github.com 后刷新。";
    else if (failure.code === 4 || /gh auth login|HTTP 401|bad credentials/i.test(failure.stderr ?? "")) message = "GitHub CLI 需要登录。请运行 gh auth login --hostname github.com 后刷新。";
    return { status: "unavailable", message };
  }
}

let pending: Promise<GitHubInventory> | null = null;
export function readGitHubInventory(): Promise<GitHubInventory> {
  pending ??= collectInventory().finally(() => { pending = null; });
  return pending;
}

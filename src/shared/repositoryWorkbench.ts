import type { RepoMetric } from "./contracts";
import { githubNameFromOrigin, type GitHubInventory, type GitHubRepository } from "./githubRepositories";

export type RepositoryScope = "owned" | "shared" | "local";
export interface RepositoryRow {
  id: string;
  name: string;
  fullName: string | null;
  cloud?: GitHubRepository;
  workspaces: RepoMetric[];
  local?: RepoMetric;
  codex?: { tokens: number; cost: number; sessions: number; lastAt: string | null };
}

function codexActivity(workspaces: RepoMetric[]): RepositoryRow["codex"] {
  if (!workspaces.length) return undefined;
  const stats = { tokens: 0, cost: 0, sessions: 0, lastAt: null as string | null };
  for (const repo of workspaces) {
    stats.tokens += repo.tokens.total;
    stats.cost += repo.apiCostUsd;
    stats.sessions += repo.sessionCount;
    if (repo.lastCodexAt && (!stats.lastAt || repo.lastCodexAt > stats.lastAt)) stats.lastAt = repo.lastCodexAt;
  }
  return stats;
}

export function repositoryRows(scope: RepositoryScope, inventory: GitHubInventory | null, locals: RepoMetric[], choices: Record<string, string>): RepositoryRow[] {
  if (scope === "local") {
    return locals.map(local => ({ id: local.id, name: local.name, fullName: local.fullName, workspaces: [local], local, codex: codexActivity([local]) }));
  }
  if (inventory?.status !== "ready") return [];
  const byOrigin = new Map<string, RepoMetric[]>();
  for (const local of locals) {
    const key = githubNameFromOrigin(local.remoteUrl);
    if (!key) continue;
    const group = byOrigin.get(key) ?? [];
    group.push(local);
    byOrigin.set(key, group);
  }

  const rows: RepositoryRow[] = [];
  for (const cloud of inventory.items) {
    const [owner, name] = cloud.nameWithOwner.split("/");
    if ((owner.toLowerCase() === inventory.login.toLowerCase()) !== (scope === "owned")) continue;
    const workspaces = byOrigin.get(cloud.nameWithOwner.toLowerCase()) ?? [];
    // 默认使用最近有提交的工作区，避免多个工作树重复累计相同历史。
    workspaces.sort((a, b) => (b.recentCommits[0]?.authoredAt ?? "").localeCompare(a.recentCommits[0]?.authoredAt ?? "") || a.path.localeCompare(b.path));
    const local = workspaces.find(item => item.id === choices[cloud.id]) ?? workspaces[0];
    rows.push({ id: cloud.id, name, fullName: cloud.nameWithOwner, cloud, workspaces, local, codex: codexActivity(workspaces) });
  }
  return rows;
}

import type { CodeActivity } from "./contracts";

export type RepositoryPeriods = Record<"today" | "sevenDays" | "month", CodeActivity>;
export type GitHubActivity =
  | { status: "ready"; branch: string | null; latest: { hash: string; at: string; summary: string } | null; activity: RepositoryPeriods; asOf: string }
  | { status: "unavailable" };

export interface GitHubRepository {
  id: string;
  nameWithOwner: string;
  visibility: "PUBLIC" | "PRIVATE" | "INTERNAL";
  isFork: boolean;
  isArchived: boolean;
}

export type GitHubInventory =
  | { status: "ready"; login: string; items: GitHubRepository[]; checkedAt: string }
  | { status: "unavailable"; message: string };

/** 仅关联 github.com 上的同一 owner/repo，保留每个本机工作目录。 */
export function githubNameFromOrigin(origin: string | null): string | null {
  if (!origin) return null;
  const scp = /^git@github\.com:(.+)$/i.exec(origin);
  let pathname = scp?.[1];
  if (!pathname) {
    try {
      const url = new URL(origin);
      if (url.hostname.toLowerCase() !== "github.com" || !["https:", "http:", "ssh:", "git:"].includes(url.protocol)) return null;
      pathname = url.pathname.slice(1);
    } catch {
      return null;
    }
  }
  const name = pathname.replace(/\/$/, "").replace(/\.git$/i, "");
  return /^[\w.-]+\/[\w.-]+$/.test(name) ? name.toLowerCase() : null;
}

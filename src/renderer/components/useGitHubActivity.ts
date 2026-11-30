import { useEffect, useState } from "react";
import type { GitHubActivity } from "../../shared/githubRepositories";

const empty: Record<string, GitHubActivity> = {};

export function useGitHubActivity(ids: string[], asOf: string | null) {
  const key = JSON.stringify([asOf, ids]);
  const [result, setResult] = useState({ key: "", items: empty });
  useEffect(() => {
    const [time, queue] = JSON.parse(key) as [string | null, string[]];
    if (!time || !queue.length) return;
    let active = true;
    let next = 0;
    const items: Record<string, GitHubActivity> = {};
    async function worker() {
      while (active && next < queue.length) {
        const id = queue[next++];
        try {
          items[id] = await window.codexCompanion.getGitHubActivity(id, time!);
        } catch {
          items[id] = { status: "unavailable" };
        }
        if (active) setResult({ key, items: { ...items } });
      }
    }
    for (let i = 0; i < Math.min(3, queue.length); i++) void worker();
    return () => { active = false; };
  }, [key]);
  return result.key === key ? result.items : empty;
}

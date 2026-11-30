import { useEffect, useState } from "react";
import type { GitHubInventory } from "../../shared/githubRepositories";

export function useGitHubInventory(refreshKey: number) {
  const [response, setResponse] = useState<{ key: number; data: GitHubInventory } | null>(null);
  useEffect(() => {
    let active = true;
    async function refresh() {
      let data: GitHubInventory;
      try {
        data = await window.codexCompanion.getGitHubInventory();
      } catch {
        data = { status: "unavailable", message: "无法读取 GitHub 仓库，请刷新重试。" };
      }
      if (active) setResponse({ key: refreshKey, data });
    }
    void refresh();
    return () => { active = false; };
  }, [refreshKey]);
  return response?.key === refreshKey ? response.data : null;
}

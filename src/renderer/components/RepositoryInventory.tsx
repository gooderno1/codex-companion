import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { RepoMetric } from "../../shared/contracts";
import { githubNameFromOrigin, type GitHubInventory } from "../../shared/githubRepositories";

type Scope = "owned" | "shared" | "local";

export function RepositoryInventory({ localRepos, renderLocal, refreshKey }: {
  localRepos: RepoMetric[] | undefined;
  renderLocal: (selectedId: string | null) => ReactNode;
  refreshKey: number;
}) {
  const [scope, setScope] = useState<Scope>("owned");
  const [query, setQuery] = useState("");
  const [localId, setLocalId] = useState<string | null>(null);
  const [response, setResponse] = useState<{ key: number; data: GitHubInventory } | null>(null);
  const result = response?.key === refreshKey ? response.data : null;
  useEffect(() => {
    let active = true;
    void window.codexCompanion.getGitHubInventory().then(data => {
      if (active) setResponse({ key: refreshKey, data });
    }).catch(() => {
      if (active) setResponse({ key: refreshKey, data: { status: "unavailable", message: "无法读取 GitHub 仓库，请刷新重试。" } });
    });
    return () => { active = false; };
  }, [refreshKey]);

  const localByName = useMemo(() => {
    const byName = new Map<string, RepoMetric[]>();
    for (const repo of localRepos ?? []) {
      const name = githubNameFromOrigin(repo.remoteUrl);
      if (name) {
        const matches = byName.get(name) ?? [];
        matches.push(repo);
        byName.set(name, matches);
      }
    }
    return byName;
  }, [localRepos]);
  const inventory = result?.status === "ready" ? result : null;
  const isOwned = (name: string) => name.split("/")[0].toLowerCase() === inventory?.login.toLowerCase();
  const owned = inventory?.items.filter(repo => isOwned(repo.nameWithOwner));
  const shared = inventory?.items.filter(repo => !isOwned(repo.nameWithOwner));
  const listed = scope === "owned" ? owned : shared;
  const visible = listed?.filter(repo => repo.nameWithOwner.toLowerCase().includes(query.trim().toLowerCase()));
  const tabs = [
    ["owned", "我的仓库", owned?.length],
    ["shared", "组织与协作", shared?.length],
    ["local", "本机工作区", localRepos?.length]
  ] as const;

  return <div className="repo-inventory-layout">
    <div className="repo-inventory-tabs" aria-label="仓库范围">
      {tabs.map(([key, label, count]) => <button key={key} type="button" aria-pressed={scope === key}
        className={scope === key ? "action-button" : "secondary-button"}
        onClick={() => { setScope(key); setQuery(""); }}>
        {label} {count ?? "—"}
      </button>)}
    </div>
    {scope === "local" ? renderLocal(localId) : <section className="surface-card repo-list-card">
      <div className="section-toolbar">
        <div><h3>{scope === "owned" ? "GitHub 自有仓库" : "GitHub 组织与协作仓库"}</h3>
          {inventory && <p>{inventory.login} · 更新于 {new Date(inventory.checkedAt).toLocaleTimeString("zh-CN")}</p>}
        </div>
        {inventory && <label className="search-box"><span>搜索仓库</span>
          <input value={query} onChange={event => setQuery(event.target.value)} placeholder="所有者或仓库名" /></label>}
      </div>
      {!inventory ? <p role="status">{result?.status === "unavailable" ? result.message : "正在通过 GitHub CLI 读取账号仓库…"}</p> :
        <div className="project-table-wrap"><table className="project-table repo-inventory-table">
          <thead><tr><th>仓库</th><th>可见性</th><th>本机工作区</th></tr></thead>
          <tbody>{visible?.length ? visible.map(repo => {
            const matches = localByName.get(repo.nameWithOwner.toLowerCase());
            return <tr key={repo.id}><td><strong>{repo.nameWithOwner}</strong>
              {repo.isFork && <span className="repo-inline-badge">Fork</span>}
              {repo.isArchived && <span className="repo-inline-badge">已归档</span>}</td>
              <td>{{ PUBLIC: "公开", PRIVATE: "私有", INTERNAL: "内部" }[repo.visibility]}</td>
              <td>{matches?.map(local => <button key={local.id} type="button" className="repo-local-link" title={local.path}
                onClick={() => { setLocalId(local.id); setScope("local"); }}>{matches.length > 1 ? local.path : "查看本机活动"}</button>)
                ?? (localRepos ? "未发现匹配目录" : "等待本机扫描")}</td></tr>;
          }) : <tr><td colSpan={3} className="table-empty">{query ? "没有匹配的仓库" : "当前范围内没有仓库"}</td></tr>}</tbody>
        </table></div>}
    </section>}
  </div>;
}

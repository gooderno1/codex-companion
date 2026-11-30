import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { parseInventory } = require("../dist-electron/main/githubRepositories.js");
const { githubNameFromOrigin } = require("../dist-electron/shared/githubRepositories.js");
const repo = id => ({
  id: String(id), nameWithOwner: `account/project-${id}`,
  visibility: "PRIVATE", isFork: false, isArchived: false
});
const page = (nodes, hasNextPage, totalCount, login = "account") => ({
  data: { viewer: { login, repositories: { nodes, totalCount, pageInfo: { hasNextPage } } } }
});
const first = Array.from({ length: 100 }, (_, i) => repo(i));
const last = [repo(100)];
const read = pages => parseInventory(JSON.stringify(pages));
assert.equal(read([page(first, true, 101), page(last, false, 101)]).items.length, 101);
assert.deepEqual(read([page([], false, 0)]).items, []);
assert.throws(() => read([page(first, true, 101)]));
assert.throws(() => read([page(first, true, 101), page([repo(1)], false, 101)]));
assert.throws(() => read([page(first, true, 101), page(last, false, 101, "other")]));
for (const origin of ["git@github.com:Account/Project.git", "https://github.com/account/project", "ssh://git@github.com/Account/Project.git"]) {
  assert.equal(githubNameFromOrigin(origin), "account/project");
}
for (const origin of [null, "https://another.example/account/project", "file:///account/project", "https://github.com/account/project/issues"]) {
  assert.equal(githubNameFromOrigin(origin), null);
}
console.log("仓库分页、完整性、空账号、账号一致性与本机 origin 匹配通过");

const { repositoryRows } = require("../dist-electron/shared/repositoryWorkbench.js");
const cloudRepo = repo(1);
const inventory = { status: "ready", login: "ACCOUNT", items: [cloudRepo, repo(2), { ...repo(3), nameWithOwner: "org/project-1" }] };
const workspace = (id, date, tokens) => ({
  id, path: id, remoteUrl: "git@github.com:Account/project-1.git",
  recentCommits: [{ authoredAt: date }], tokens: { total: tokens }, apiCostUsd: 1, sessionCount: 1, lastCodexAt: date
});
const older = workspace("older", "2026-11-01", 50);
const newer = workspace("newer", "2026-11-02", 100);
const inputs = [older, newer];
const rows = repositoryRows("owned", inventory, inputs, {});
assert.equal(rows.length, 2);
assert.equal(rows[0].local.id, "newer");
assert.deepEqual(rows[0].codex, { tokens: 150, cost: 2, sessions: 2, lastAt: "2026-11-02" });
assert.equal(rows[1].local, undefined);
assert.equal(rows[1].codex, undefined);
assert.equal(repositoryRows("owned", inventory, inputs, { [cloudRepo.id]: "older" })[0].local.id, "older");
assert.equal(repositoryRows("shared", inventory, inputs, {})[0].local, undefined);
assert.equal(repositoryRows("local", null, inputs, {}).length, 2);
console.log("仓库范围、多个工作树的提交与会话归因、未知值和离线工作区通过");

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

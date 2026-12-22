# DEVELOPMENT LOG

## [2026-12-22] v0.8.13-dev.1 fix(pricing) 收录 GPT-6.2 Cyber

- OpenAI 于 12 月 21 日公布 GPT-6.2 Cyber，面向单独获批的 Daybreak Red API 和 Codex 用户。
- 追加 12 月 22 日价格快照，按精确 ID 收录 API USD 和适用企业 Codex credits。长上下文、缓存写入和准入条件供查阅。
- 「总览」「用量账本」「项目用量详情」和「额度估算」重估用量。合成样例为 100 万输入（80 万缓存读取）及 10 万输出，估值为 USD 29.60／740 credits。
- 会话成本缓存版本为 13，活动索引为 113，原始额度索引为 1。用量核心版本为 v0.2.0-dev.4。
- 验证覆盖 Windows 构建、精确型号与别名、旧缓存重估、历史快照和发布链。Astra Law 新报价已记录，当前缺少该配置在 Codex 的开放与计费依据。 [当次核查](docs/model-pricing-2026-12-22.md)

- 发布验收通过。稳定版提交为 182705574546a54bbdde8ba70c7b7433c056c816，安装包签名状态为 NotSigned。已核对安装包、blockmap、SHA256、latest.yml 和公开稳定更新入口。 [标签 CI](https://github.com/gooderno1/codex-companion/actions/runs/51029464560) · [Windows 打包](https://github.com/gooderno1/codex-companion/actions/runs/51029464557) · [正式 Release](https://github.com/gooderno1/codex-companion/releases/tag/v0.8.12)

## [2026-12-12] v0.8.10-dev.1 fix(pricing) 收录 GPT-6.3 Astra 计费

- 开发原因是 GPT-6.3 Astra 于 12 月 11 日发布并公布双渠道费率。
- 追加 12 月 12 日快照，保留历史价格、生效日期缺口和 GPT-5 退役证据。
- 总览和账本重估派生成本。缓存升级至 12，活动索引升级至 112，原始额度索引为 1。100 万输入中 80 万缓存读取，加 10 万输出，估值为 5.92 USD／148 credits。
- Windows 回归覆盖独立模型匹配、缓存、历史快照和现有发布契约。用量核心为 v0.2.0-dev.4。 [当次核查](docs/model-pricing-2026-12-12.md)

- 发布验收通过。稳定版提交为 5eb75a1356cae13f3574ccc91132063c81ef6fb7，签名状态为 NotSigned。安装包、blockmap、SHA256、latest.yml 及公开稳定更新入口均已核验。[标签 CI](https://github.com/gooderno1/codex-companion/actions/runs/48959787311) · [Windows 打包](https://github.com/gooderno1/codex-companion/actions/runs/48959787336) · [正式 Release](https://github.com/gooderno1/codex-companion/releases/tag/v0.8.9)

## [2026-12-04] v0.8.8-dev.1 fix(pricing) 更新 GPT-5.6 Sol 公开 credits

- GPT-5.6 Sol 和 Daybreak Blue 的 Standard 购买 credits 优惠结束，每百万普通输入／缓存读取／输出由 100／10／500 调至 125／12.5／750。
- 快照记录 Codex 选择器退出、适用例外与计划迁移，保留旧模型标识和旧费率。精确计费切换时刻未知。
- 「总览」「用量账本」及项目用量详情用当前快照重估。合成样例从 78 变为 110 credits，API USD 仍为 4.40。会话成本缓存升至 11，活动索引升至 111，原始额度索引保持 1。
- Windows 验证覆盖构建、定价和缓存重估、历史与发布链回归。用量核心为 v0.2.0-dev.4。
- 开发主线的「额度估算 → 模型计费历史」可查看最新和旧价快照。 [核查记录](docs/model-pricing-2026-12-04.md)
- 发布验收通过。安装包 0.8.7 的签名状态为 NotSigned。安装包、blockmap、SHA256 和 latest.yml 已核对，四项公开下载及稳定更新入口与工作流产物一致。[标签 CI](https://github.com/gooderno1/codex-companion/actions/runs/47307748640) · [Windows 打包](https://github.com/gooderno1/codex-companion/actions/runs/47307748629) · [正式 Release](https://github.com/gooderno1/codex-companion/releases/tag/v0.8.7)

## [2026-12-03] v0.8.6-dev.1 fix(pricing) 核对工作区报价及长上下文缓存写价

- OpenAI 更新 GPT-5.6 Sol 与 Daybreak Blue 的工作区报价。新增单独的 Standard 工作区规则，按 Token 计的工作区 credits 为 125／12.5／750，企业按量 USD 为 5／0.50／30，单位均为每百万 Token。
- GPT-6 Cyber 请求输入超过 272,000 Token 时，30 分钟和 12 小时写入分别为 50 和 100 USD／百万 Token。保留旧快照的未知字段。
- 仪表盘以 12 月 3 日快照刷新目录标记。合成用量的通用估值仍为 4.40 USD 和 78 credits。工作区与公开价的适用范围及未知切换时刻见核查记录。
- Windows 验证覆盖构建、报价范围、旧快照、仪表盘缓存刷新和现有发布回归。当前定价输入和额度索引沿用原口径。用量核心为 v0.2.0-dev.4。
- 开发版保留「额度估算 → 模型计费历史」。选择 GPT-5.6 Sol 或 GPT-6 Cyber 可查看此处的规则变化。 [核查记录](docs/model-pricing-2026-12-03.md)
- 发布验收通过。安装包版本为 0.8.5，签名状态为 NotSigned。安装包、blockmap、SHA256 和 latest.yml 均已核对，四项公开下载和稳定更新入口与打包产物一致。[标签 CI](https://github.com/gooderno1/codex-companion/actions/runs/47077472053) · [Windows 打包](https://github.com/gooderno1/codex-companion/actions/runs/47077472143) · [正式 Release](https://github.com/gooderno1/codex-companion/releases/tag/v0.8.5)

## [2026-12-02] v0.8.4-dev.1 fix(pricing) 同步 GPT-5.6 Sol 促销后费率

- 开发原因为 GPT-5.6 Sol API 促销结束，官方发布后续费率。另记录 Business 席位 Fast 优惠。
- 实现方式为追加 12 月 2 日价格快照，保留 11 月 25 日报价和未知生效时间。同步 Standard、Fast、Batch、Flex 的缓存写入与长短上下文规则。
- 打开「总览」「用量账本」或项目用量详情，成本随当前价格快照重估。合成样例从 3.12 USD 升至 4.40 USD，credits 保持 78。活动成本索引升为 110，原始额度索引维持 1。
- 验证覆盖 Windows 本地构建、价格和缓存重估、Windows 更新元数据及发布链现有回归。用量核心依赖为 v0.2.0-dev.4。
- 主线保留「额度估算」的模型计费历史入口。GPT-5.6 Sol 增加 12 月 2 日的价格和规则差异，通用规则增加 Business Fast 优惠。[官方来源与样例](docs/model-pricing-2026-12-02.md)
- 发布验收通过。Windows 标签 CI 与 Windows 打包成功。安装包为 0.8.3，签名状态为 NotSigned，blockmap 覆盖 103,051,222 个字节。四个公开附件和稳定通道 latest.yml 均与工作流产物一致。 [稳定版](https://github.com/gooderno1/codex-companion/releases/tag/v0.8.3)

## [2026-11-30] v0.8.2-dev.1 chore(repositories): 合入稳定版工作台

- 主线合入 v0.8.1-dev.2 与 dev.3，保留主线已有的模型计费历史。正式安装包从 v0.8.0 稳定基线构建。
- 本地验收运行完整构建、仓库及项目索引回归。使用独立提交接口复核当前窗口和非零历史样本。

- 发布验收：主线和稳定标签 CI 通过，Windows 包与公开更新清单摘要一致。已安装 v0.8.0 通过稳定通道发现 v0.8.1；完整校验记录见 RELEASE_NOTES.md。

## [2026-11-30] v0.8.1-dev.3 feat(repositories): 补齐默认分支代码活动

- 开发原因：账号清单中未关联本机目录的仓库缺少可比较的代码活动。
- 实现方式：通过 gh 分页读取 GitHub 默认分支的提交时间、新增行、删除行和最近提交。每页最多 100 条，续页固定到首个 HEAD，同一 SHA 只计一次。
- 统计范围：今日和本月使用本地日历边界，近 7 日使用滚动 168 小时。已匹配仓库使用所选本机工作区，每行与详情注明来源。Codex 投入按本机归因会话汇总。
- 页面结果：无提交的窗口显示零，分页失败显示未知，刷新可重试。未匹配本机会话的仓库保留未知投入。
- 验证方式：Windows Electron 实测账号工作台并与 GitHub 提交记录对账。自动回归覆盖跨月、固定 HEAD 分页、重复 SHA、空库、读取失败和来源优先级。

## [2026-11-30] v0.8.1-dev.2 fix(repositories): 恢复仓库活动工作台

- 开发原因：v0.8.0 的账号首页只列出仓库信息，查看代码改动与 Codex 投入需要跳到另一个范围。
- 实现方式：自有、协作和本机范围使用同一张活动表。恢复今日、滚动 7 日、自然月改动、累计归因 Token / API 等价成本及最近提交排序，点击行直接查看详情。
- 仓库范围按 github.com origin 匹配，仓库页补充识别 Codex 登记且自身带 .git 的根目录。总览和账本沿用会话与配置目录。云端清单失败时自动显示本机工作台。
- 统计口径：同一远端的多个工作区按各自归因会话合计 Token、成本与会话数。提交改动默认采用最近有提交的工作区，详情可切换，卡片注明当前范围的 Git 覆盖数。未匹配的指标显示未知。例：两个工作区各有 50 / 100 Token，仓库投入为 150，两个工作区共享的提交历史只取选中工作区。
- Windows 验证：真实 GitHub 账号与本机会话快照核对仓库行、改动数、Token 与最近提交，检查 1360 × 900、1080 × 720 窗口、跨工作树投入和断网回退。运行 npm run build、node scripts/verify-github-repositories.mjs 和 node scripts/verify-project-index.mjs。基线为 v0.8.0。

## [2026-11-30] v0.8.1-dev.1 docs(release): 记录仓库页稳定版与旧版检测验收

- 发布原因是让稳定版用户从应用内取得 GitHub 仓库清单修正。main 已合入 ad19b49，正式包以 v0.7.17 为基线，仅移植仓库页变化。
- 主线 CI 增加仓库清单回归，与标签 CI 一致。主线版本递增以区分包含开发中功能的构建和已发布安装包。
- 标签 CI、Windows 打包、四项附件摘要及本机 0.7.17 更新检测均已核验，详情见 RELEASE_NOTES.md。

## [2026-11-30] v0.8.0-dev.2 feat(repositories): 按 GitHub 账号展示仓库

- 开发原因：仓库页原先展示本机扫描和会话发现的工作目录数，无法回答当前账号拥有哪些仓库。
- 实现方式：进入仓库页和手动刷新时通过独立 IPC 调用 gh。每页最多 100 条，按仓库 ID 去重并核对总数。默认展示当前账号拥有的仓库，组织与协作者身份关联的其他仓库可单独查看。
- 当前结果：清单包含私有、公开、Fork 和已归档仓库。GitHub origin 匹配到多个本机工作目录时可分别打开。本机工作区保留独立活动统计，最近提交时间取自 Git 提交记录。
- 异常处理：仓库清单仅驻留内存。缺少 gh、登录失效、查询失败或缺页时提示原因，数量显示为未知，本机活动仍可查看。
- 验证方式：Windows Electron 真实账号实测两个范围均与 GitHub API 一致，验证滚动列表、跳转工作树详情及断网回退。101 条跨页、空账号、重复记录、同名异主机和账号切换使用合成回归。运行 npm run build 和 node scripts/verify-github-repositories.mjs。
- 交付验证：独立目录打包 Windows x64 免安装开发版，启动最终 EXE 并核对仓库页截图。沿用 codex-usage-core v0.2.0-dev.4。

## [2026-11-25] v0.7.18-dev.1 chore(pricing): 同步专用模型历史与稳定版验收

- 开发原因：正式定价发布以 v0.7.15 隔离构建，开发主线需要同时提供相同快照和历史记录。
- 实现结果：保留现有「额度估算 → 模型计费历史」入口，供按模型查看首次收录、价格和规则。五个新型号与稳定版使用相同目录文件。
- 验证：Windows 构建、全部发布回归和差异检查通过。合成历史检查确认五项首次收录均为 11-25。核验正式包版本、公开附件和 stable 更新入口，详见 [发布记录](RELEASE_NOTES.md)。

## [2026-11-18] v0.7.16-dev.2 docs(release): 记录 v0.7.15 正式发布验收

- 开发原因：保存本次 GPT-6.2 定价发布的可复核结果，防止后续重复发版。
- 实现方式：准确标签 CI 与打包成功后核对安装包、blockmap、latest.yml、SHA256 和签名；同标签草稿附件一致后汇齐，发布并匿名下载验证。
- 当前结果：v0.7.15 已为 stable Latest，当前未签名。发布与公开下载证据见 [Release notes](RELEASE_NOTES.md)。桌面历史入口的 25 型号离线验收在开发主线通过。
- 验证方式：本地构建与完整发布回归、标签 CI、打包、四项匿名下载、stable 更新入口及版本信息全部通过；原正式标签不移动。

## [2026-11-18] v0.7.16-dev.1 feat(history): 接入 GPT-6.2 发布与计费记录

- 开发原因：桌面历史入口需要同步最新型号、促销与后台窗口规则。
- 实现方式：合入 v0.7.15 定价快照，保留主线历史视图；为新增规则字段提供中文标签。
- 当前结果：从额度估算进入模型计费历史，可选 25 个型号。Astra / Sol 显示 11-17 发布、11-18 首次收录，并可离线查看新价与未来促销规则。
- 验证方式：Windows 完整构建、价格与历史估算回归；Electron 使用隔离空目录、禁用 HTTP(S) 验证型号切换、发布时间、价格、规则对照与返回。该入口仍属于开发主线，不包含于 v0.7.15 安装包。

## [2026-11-18] v0.7.15-dev.1 feat(pricing): 收录 GPT-6.2 与后台完成窗口规则

- 开发原因：官方 11-17 发布 Astra / Sol，应用尚未计价；后台请求新增条件折扣。
- 实现方式：新增 11-18 快照，保留旧价；独立记录 USD、credits、缓存写入、272000 请求输入阈值、速度和区域条件、未来促销费率，详见[核查记录](docs/model-pricing-2026-11-18.md)。
- 当前结果：账本可估算新型号；额度估算切换 11-18 得新价，切到 11-17 则新型号未定价。历史索引新增发布日与规则记录。派生成本缓存升级至 8 / 108，用户无需清理数据。
- 验证方式：Windows 构建及完整发布回归；合成旧缓存的 Astra / Sol 样例重估为 USD 5.92 / 1.48、credits 148 / 37；按当时价格因精确生效日未知仍为 null。核心包远端已核对，依赖 v0.2.0-dev.4 未变。
- 发布范围：基于 v0.7.13 隔离发布；主线 v0.7.14 桌面历史入口不进入此安装包。后台折扣只记录规则，不把缺请求条件的会话自动打折。

## [2026-11-17] v0.7.14-dev.2 docs(release): 记录 v0.7.13 公开下载验收

- 开发原因：记录价格修复的正式发布结果，便于后续核对与去重。
- 实现方式：核对标签提交、CI、打包与 Release 草稿的文件摘要；按同一标签归并打包产生的重复草稿。
- 当前结果：v0.7.13 已设为 stable Latest，Windows 安装包未签名。完整模型历史入口已在开发主线通过 Electron 离线验证。
- 验证方式：匿名下载四项资产，检查 SHA256、更新元数据、blockmap 和应用版本，详见 [发布记录](./RELEASE_NOTES.md)。

## [2026-11-17] v0.7.14-dev.1 chore(pricing): 同步印度区域规则到桌面计费历史

- 开发原因：开发主线的历史入口随最新计费快照一起维护。
- 实现方式：合入 v0.7.13 的规则快照，保留桌面「额度估算 → 模型计费历史」与 11 月 14 日的记录。
- 当前结果：选择 gpt-6-luna 可查看 11 月 17 日的地区准入记录，展开「上次记录」可看到旧标注。此次调整仅产生一条规则记录。
- 验证方式：构建、定价和历史估算回归，使用隔离空白目录在 Windows Electron 验证页面。

## [2026-11-17] v0.7.13-dev.1 fix(pricing): 修正 Luna 印度区域准入记录

- 开发原因：GPT-6 Luna 的印度区域项目在官方地区表中已移除「需联系销售」的标注。图像输入仍需另行审批。 [OpenAI 区域处理指南](https://developers.openai.com/api/docs/guides/data-residency)
- 实现方式：追加 11 月 17 日快照，保留 11 月 14 日的准入记录。具体生效日未知。
- 当前结果：额度估算可切换两个快照；Standard 按量区域附加费仍为 10%，账本标准估值与 Codex credits 单价沿用上一版。
- 验证方式：定价回归核对新旧快照、逐模型价格和旧缓存失效；额度估算回归覆盖快照重估，发布标签运行完整 CI。

## [2026-11-14] v0.7.12-dev.2 feat(estimation): 在桌面端按模型回顾计费历史

- 开发原因：在查看额度估算时，用户需要直接查到模型的上线时间和历次计费变化。
- 实现方式：从「额度估算 → 模型计费历史」选型号。发布信息复用历史索引，只读 IPC 提供本机 13 份目录快照。标准输入、缓存读和输出分 USD 与 credits 展示；规则按日期列出变化，可展开上次记录。
- 当前结果：23 个型号可离线查阅。Terra 的 API 公告日为 10-26，10-27 首次收录单价。Luna 11-14 的地区条件修订只出现在规则时间线。待生效规则、未知价和历史保留价有独立标注。
- 验证方式：Windows Electron 使用空白用量目录并拦截 HTTP(S)，实测进入新视图、切换型号、核对新旧地区规则、未知积分、返回月度成本。完整构建、额度估算与价格回归通过。本地免安装包已核对 EXE 和 ASAR 版本及渲染资源。

## [2026-11-14] v0.7.12-dev.1 docs(pricing): 建立模型发布与计费历史索引

- 开发原因：价格快照已可切换，模型上线日期和计费规则缺少统一查询入口。
- 实现方式：README 链接到历史索引，按官方渠道回填上线事件，按快照串联逐次核查，项目维护指南要求后续同步更新。
- 当前结果：覆盖 23 个定价型号与 13 份快照。例：Terra 于 10-26 上线，10-27 首次收录，精确计费生效时刻未知。
- 验证方式：检查目录覆盖、首份快照、相对链接，运行项目构建、价格目录回归与 Git 差异检查。

## [2026-11-14] v0.7.11-dev.2 docs(release): 记录正式发布验收

- 开发原因：记录可复核的 Windows 稳定版交付。
- 实现方式：核对同一 tag 的草稿附件，补齐四项公开资产后清理重复草稿。
- 当前结果：发布提交 a8573f550212fc6141258a6e5dfb3cd80fc3ddab 的 [CI](https://github.com/gooderno1/codex-companion/actions/runs/43580255976) 和 [Windows 打包](https://github.com/gooderno1/codex-companion/actions/runs/43580255806) 已通过。[v0.7.11](https://github.com/gooderno1/codex-companion/releases/tag/v0.7.11) 于 2026-11-14T09:26:58Z 成为 stable Latest。
- 验证方式：四项公开下载的 SHA256 与 GitHub 及工作流一致。blockmap 的 4941 块覆盖全部 103039560 字节，stable 更新入口的 latest.yml 匹配。安装包版本为 0.7.11，签名状态为 NotSigned。

## [2026-11-14] v0.7.11-dev.1 fix(pricing): 修订 GPT-6 Luna 区域计费适用条件

- 开发原因：GPT-6 Luna 在澳大利亚、印度和日本限当地项目的 Standard 按量处理。地区准入表中，澳大利亚和日本未列额外条件，印度需联系销售开通。三地的图像支持均需另行批准。现行指南未列出原快照的统一 ZDR 前提。
- 实现方式：新增 11-14 价格快照并保留 11-11 历史记录；新快照逐地区记录官方列出的准入条件，精确生效时间保留为空。
- 当前结果：Codex 账本继续按标准短上下文重估。100 万普通 Luna 输入估值 USD 0.10；适用区域按量附加费时为 USD 0.11。额度估算可切换新旧快照。
- 验证方式：Windows 构建和发布回归，覆盖地区条件、旧快照、过期缓存、历史估值及原始索引复用。

## [2026-11-11] v0.7.10-dev.2 docs(release): 记录正式发布验收

- 开发原因：保存可复核的安装包与公开入口验收结果。
- 实现方式：将同一 tag 的工作流草稿资产汇齐到含安装包的草稿，完整核验后发布，清理重复草稿。
- 当前结果：提交 842b03c8f3a50b7a678853c5ddc68f4a9b27f626 的 [CI](https://github.com/gooderno1/codex-companion/actions/runs/42974538014) 和 [Windows 打包](https://github.com/gooderno1/codex-companion/actions/runs/42974538104) 均通过。[v0.7.10](https://github.com/gooderno1/codex-companion/releases/tag/v0.7.10) 于 2026-11-11T06:48:58Z 成为 stable Latest。
- 验证方式：安装包 ProductVersion 为 0.7.10，Authenticode 为 NotSigned。blockmap v2 的 4937 块覆盖 103039291 字节。四项公开下载的 SHA256 均与工作流及 GitHub digest 一致，stable 更新入口的 latest.yml 匹配。

## [2026-11-11] v0.7.10-dev.1 fix(pricing): 补齐区域处理条件与 Fast 费率

- 开发原因：官方列出 GPT-6 Luna 在澳大利亚、印度和日本的区域按量处理条件，旧目录还遗漏七个已支持模型的 Fast 美元价格。
- 实现方式：保留 11-05 快照并新增 11-11 快照。地区条件限启用 ZDR 的当地项目、Standard 按量、Responses 与 Chat Completions；记录七个精确型号的输入、缓存读与输出价。
- 当前结果：从 Codex 账本可查看标准重估；从额度估算选择价格快照可复核历史。100 万普通 Luna 输入仍为 USD 0.10；只有符合区域条件才对应 USD 0.11。
- 验证方式：Windows 构建与发布回归；合成用例检查旧仪表盘失效、历史目录复用及缺失档位下的标准估值。

## [2026-11-05] v0.7.9-dev.2 docs(release): 记录 Sol 促销期限发布验收

- 开发原因：保留稳定版发布与公开更新入口的可复核记录。
- 实现方式：提交 976e4a2b50ea68969684b51f0c35bc18ce61c1a8 的 CI 41981600819 与 Windows 打包 41981600832 均通过。
- 当前结果：[v0.7.9](https://github.com/gooderno1/codex-companion/releases/tag/v0.7.9) 于 2026-11-05T06:42:01Z 公开为 stable Latest。安装包 ProductVersion 为 0.7.9；Authenticode 为 NotSigned。
- 验证方式：四项资产的工作流文件、GitHub digest 与匿名下载 SHA256 一致；latest.yml 的版本、文件名、大小和 SHA512 与安装包一致。blockmap v2 的 4938 块覆盖全部 103038606 字节。公开 stable 更新入口已核验。
- 安装包 SHA256：7f1774a24112666da69e36c74d7302c024f739c3943b189b4a3def0fb7d4f994。
- 版本范围：dev.2 仅记录验收，不进入安装包；正式 tag 保持不变。

## [2026-11-05] v0.7.9-dev.1 fix(pricing): 按来源记录 GPT-5.6 Sol 促销期限

- 开发原因：API 定价页及模型详情已明确促销至 11 月 30 日；旧快照只记录至少至 11 月 21 日。
- 实现方式：新增 11-05 快照，将 API 日期与 Fast 指南、Codex credits 的 11-21 下限分开记录。到期时刻和后继单价未知，勿按日期推算。
- 当前结果：账本按新快照重估；额度估算可选择旧快照。全部 23 个模型的标准单价与别名保持，核心仍为远程 v0.2.0-dev.4。
- 本地验证：Windows 工作树内完整构建及用量、历史估算、活动、更新器、通知、比较、启动、签名策略回归全部通过。
- 验证样例：100 万输入含 80 万缓存读、10 万输出，Sol 标准估值为 USD 3.12／78 credits。合成测试覆盖旧仪表盘失效、原始索引复用、11-21 和 12-01 的快照／历史估值区别。

## [2026-10-29] v0.7.8-dev.2 docs(release): 记录 Sol 套餐规则发布验收

- 开发原因：补记准确提交、Windows 资产与公开下载验收，供巡检去重及续接。
- 实现方式：v0.7.8 tag 固定 5a8a0565d03c6e3ef31c3265f4df8262454d1f53；CI 40813243469 与 Package Windows 40813248159 均成功。
- 当前结果：Release 427438691 于 2026-10-29T03:43:22Z 公开为 stable Latest；本次重复草稿 427438690 已保全资产并清理。
- 资产结果：安装包版本 0.7.8、Authenticode NotSigned、103035035 bytes，SHA256 08c30b17e1eb6668b67dc1d6bfb6288456416ebcaa7c9fab4a2a748b9efb4d54。
- 验证方式：四项产物、GitHub digest、匿名下载 SHA256 一致；latest.yml、blockmap v2 的 4942 块完整覆盖与 stable 更新入口全部通过。
- 验证方式：实现完整构建及全部发布回归已通过；验收文档 npm run build 与 git diff --check 均通过。
- 版本说明：dev.2 为发布后验收记录，不进入安装包，不移动既有 tag、不重复打包；应用保持 0.7.8，核心保持远程 v0.2.0-dev.4。

## [2026-10-29] v0.7.8-dev.1 fix(pricing): 区分 Sol 套餐与 API 长上下文规则

- 开发原因：官方新增 GPT-6.1 Sol 套餐内用量无长上下文附加费说明，旧快照未区分该计费基础。
- 实现方式：新增 2026-10-29 规则快照，范围仅 Codex / ChatGPT Work 套餐内用量；记录 500K 默认窗口、官方来源、证据哈希与未知生效日。
- 当前结果：API 单次输入 >272K 仍按输入 / 缓存 2 倍、输出 1.5 倍；不推导购买 credits 或其他模型豁免。全部 USD / credits 标准单价及别名不变。
- 缓存与历史：旧快照保留；仪表盘目录版本失效后重新生成，原始索引复用，JSON / SQLite 单价缓存保持 7 / 107。100 万输入含 80 万缓存读、10 万输出仍为 USD 1.48 / 37 credits。
- 核心依赖：保持远程 tag v0.2.0-dev.4；不改共享 session 解析、reset 或规划中的额度估算页面。
- 验证方式：已通过 npm run build、verify:usage、verify:activity、verify:estimation、verify:updater、verify:notifications、verify:comparisons、verify:startup、verify:signing-policy 与 git diff --check。

## [2026-10-27] v0.7.7-dev.2 docs(release): 记录 GPT-6.1 Terra 定价发布验收

- 开发原因：补记准确提交、Windows 资产与公开下载验收，供巡检去重及续接。
- 实现方式：v0.7.7 tag 固定 9a7158e6d21821bbc9def0ee90c3b880ccc5fb6e；CI 40444664550 与 Package Windows 40444668602 均成功。
- 当前结果：Release 425007828 于 2026-10-27T03:35:48Z 公开为 stable Latest；同源重复草稿 425007826 已合并清理。
- 资产结果：安装包版本 0.7.7、Authenticode NotSigned、103024376 bytes，SHA256 837ce9702238704b963a8f2d5b195ecc3eab675835c4b4e63beebf943bd93def。
- 验证方式：四项工作流产物、GitHub digest、匿名下载 SHA256 一致；latest.yml 版本 / 路径 / 大小 / SHA512、blockmap v2 的 4948 块完整覆盖及 stable 更新入口全部通过。
- 验证方式：发布实现完整构建及全部发布相关回归已通过；文档补记 npm run build 与 git diff --check 均通过。
- 版本说明：dev.2 仅为发布后验收记录，不进入安装包、不移动 tag、不重复打包；应用保持 0.7.7，核心保持远程 v0.2.0-dev.4。

## [2026-10-27] v0.7.7-dev.1 fix(pricing): 补齐 GPT-6.1 Terra 定价

- 开发原因：10-26 新发布模型已公开 API 与 Codex 费率，旧目录将其计为未知。
- 实现方式：新增 10-27 快照；输入 / 缓存读 / 输出每百万 USD 1 / 0.05 / 5，credits 25 / 1.25 / 125；记录 Fast、30m / 12h 写入、>272K 长上下文与地区规则。
- 当前结果：100 万输入含 80 万读取、10 万输出为 USD 0.74 / 18.5 credits；旧 Terra 及其他费率不变。未知 Ultrafast / 生效时间不填零、不套用 Sol。
- 缓存结果：会话缓存升为 7，SQLite 升为 107；未变化文件的旧未知成本重估，原始额度索引 1 保持。旧快照与 historical 未知状态保持。
- 核心依赖：已核查远程最新 tag 与当前均为 v0.2.0-dev.4；没有共享解析或 reset 变化。
- 验证方式：已通过 npm run build、verify:usage、verify:activity、verify:estimation、verify:updater、verify:notifications、verify:comparisons、verify:startup、verify:signing-policy 与 git diff --check；v0.7.7 已正式发布并完成公开下载验收。


## [2026-10-24] v0.7.6-dev.2 docs(release): 记录 EU Fast 规则发布验收

- 开发原因：补记准确提交、Windows 资产与公开下载验收，供巡检去重及续接。
- 实现方式：v0.7.6 tag 固定 47fa25871940611d7f045d5da24beda0e86cb218；CI 40058436877 与 Package Windows 40058439031 均成功。
- 当前结果：Release 422491658 于 2026-10-24T03:34:35Z 公开为 stable Latest；同源重复草稿 422491659 已合并清理。
- 资产结果：安装包版本 0.7.6、Authenticode NotSigned、103022458 bytes，SHA256 56d72b364419d8cb12715a29643cc5c016982090352f732f1533bfca626f9ab7。
- 验证方式：四项工作流产物、GitHub digest、匿名下载 SHA256 一致；latest.yml 版本 / 路径 / 大小 / SHA512、blockmap v2 的 4942 块完整覆盖及 stable 更新入口全部通过。
- 验证方式：发布实现完整构建及全部发布相关回归已通过；文档补记 npm run build 与 git diff --check 均通过。
- 版本说明：dev.2 仅为发布后验收记录，不进入安装包、不移动 tag、不重复打包；应用保持 0.7.6，核心保持远程 v0.2.0-dev.4。

## [2026-10-24] v0.7.6-dev.1 fix(pricing): 修正 GPT-6 Sol EU Fast 范围

- 开发原因：三份官方资料一致移除 GPT-6 Sol 的 EU Fast 支持，旧目录仍包含 fast。
- 实现方式：新增 10-24 快照，仅移除该模型 EU fast 并显式记录不可用；保留旧目录、其他地区费率和所有标准价格。
- 当前结果：GPT-6 Sol 100 万输入含 80 万读取、10 万输出仍为 USD 1.56 / 39 credits；历史生效日未知，保持 null。
- 缓存结果：仪表盘按新目录重汇总；金额缓存 6 / SQLite 106 与原始额度索引 1 复用，不增加历史金额。
- 核心依赖：远端最新 tag 与当前依赖为 v0.2.0-dev.4；不改共享解析或 reset。
- 验证方式：已通过 npm run build、verify:usage、verify:activity、verify:estimation、verify:updater、verify:notifications、verify:comparisons、verify:startup、verify:signing-policy 与 git diff --check；v0.7.6 已正式发布并完成公开下载验收。

## [2026-10-21] v0.7.5-dev.2 docs(release): 记录缓存规则发布验收

- 开发原因：补记准确提交、Windows 资产与公开下载验收，供巡检去重及续接。
- 实现方式：v0.7.5 tag 固定 2488aafb8588b7d61a6e2c26ca3594c5ab253226；CI 39538092852 与 Package Windows 39538121039 均成功。
- 当前结果：Release 419112201 于 2026-10-21T03:26:52Z 公开为 stable Latest；本次同源重复草稿 419112205 已合并清理。
- 资产结果：安装包版本 0.7.5、Authenticode NotSigned、103020307 bytes，SHA256 ceb88047368e383498078c55f256547240c44e477721966efa1c73229a8c2614。
- 验证方式：四项产物、GitHub digest、匿名下载 SHA256 一致；latest.yml 的版本 / 路径 / 大小 / SHA512、blockmap 格式 / 块数 / 范围及 stable 更新入口全部通过。
- 验证方式：发布实现完整构建及全部发布相关回归已通过；文档补记 npm run build 与 git diff --check 均通过。
- 版本说明：dev.2 为发布后验收记录，不进入安装包，不移动既有 tag、不重复打包；应用保持 0.7.5，核心保持远程 v0.2.0-dev.4。

## [2026-10-21] v0.7.5-dev.1 fix(pricing): 补齐 12 小时缓存写入规则

- 开发原因：官方 10-20 新增 Responses API 12h 缓存写入，旧目录只有默认 30m 写入价。
- 实现方式：新增 10-21 快照，8 个模型记录 12h 单价及已公布的各档短 / 长上下文价格；保留默认 30m 字段、标准费率、别名和旧快照。
- 实现方式：记录重叠 Token 按最长时长计费一次、30m 升级 12h 重收写入、互斥分项统计规则；可用日不伪装成历史价格生效日。
- 当前结果：6.1 Sol Standard 写入 30m / 12h 为 USD 2.5 / 5 每百万 Token；12000 输入含 4000 读取、3000 写30m、4000 写12h、1000 普通输入，输入成本 USD 0.0299。
- 当前结果：本地缺少写入时长及分项，继续 Standard 快照估值；100 万输入含 80 万读取、10 万输出仍为 USD 1.48 / 37 credits，不自动增加历史金额。
- 缓存结果：普通缓存 6 / SQLite 106 / 原始索引 1 不变；仪表盘按新目录重新汇总，额度估算切快照复用原始索引。
- 核心依赖：已核查远端 tag，保持 @lifeinhand/codex-usage-core@v0.2.0-dev.4；不改解析或 reset。
- 验证方式：已通过 npm run build、verify:usage、verify:activity、verify:estimation、verify:updater、verify:notifications、verify:comparisons、verify:startup、verify:signing-policy 与 git diff --check。
- 发布状态：v0.7.5 已正式发布并完成公开下载验收；来源、边界与未解决证据见 [核查记录](./docs/model-pricing-2026-10-21.md)。

## [2026-10-09] v0.7.4-dev.2 docs(release): 记录 Ultrafast 规则发布验收

- 开发原因：补记准确发布提交、Windows 资产和公开下载结果，支持巡检去重和续接。
- 实现方式：v0.7.4 tag 固定 bda457ec7508d648042bdddcb08f480a1d5e4fd5；CI 37873402354 与 Windows Package 37873422233 均成功。
- 当前结果：Release 407428223 于 2026-10-09T02:16:18Z 公开为 stable Latest；合并同源资产后清理本次重复草稿 407428224，未移动 tag。
- 资产结果：Codex Companion 版本 0.7.4、Authenticode NotSigned；安装包 103017704 bytes，SHA256 06612edaa6d5d7918a578d6961bb480261a7a04bb2aba77ce261748451f451a4。
- 验证方式：四项工作流产物、GitHub digest 和匿名下载 SHA256 一致；latest.yml 的版本 / 路径 / 大小 / SHA512、blockmap 格式 / 块数 / 范围、stable 更新入口和匿名 Latest API 均通过。
- 验证方式：发布实现完整构建与所有发布回归通过；本次文档补记执行 npm run build 与 git diff --check。
- 版本说明：dev.2 仅为发布后文档，不进入安装包 tag，不再次打包；应用保持 0.7.4，共享核心保持远程 v0.2.0-dev.4。

## [2026-10-09] v0.7.4-dev.1 fix(pricing): 补齐 Sol Ultrafast 计费规则

- 开发原因：官方于 10-08 开放 GPT-6.1 Sol Ultrafast，现已公布费率；旧目录仍为 pending。
- 实现方式：新增 10-09 快照，API 与购买 credits 6 倍、订阅内额度 8 倍分字段；记录短 / 长上下文、EU Fast 与地区范围，移除已确认 pending。
- 实现方式：API 可用日期不作为历史费率生效日；旧快照原样保留，Daybreak 弃用后保留旧映射并记录证据缺口。
- 当前结果：22 模型 Standard 费率与别名不变，100 万输入含 80 万缓存、10 万输出仍为 USD 1.48 / 37 credits；明确 Ultrafast 的短上下文情景为 USD 8.88 / 222 credits。应用不自动套倍率。
- 缓存结果：标准金额未变，普通缓存 6 / SQLite 106 不升级；仪表盘拒用旧目录元数据，额度估算切快照只重算派生值并复用原始索引。
- 核心依赖：远端最新与应用均为 @lifeinhand/codex-usage-core@0.2.0-dev.4，不改共享解析 / reset。
- 验证方式：执行 npm run build、verify:usage、verify:activity、verify:estimation、verify:updater、verify:notifications、verify:comparisons、verify:startup、verify:signing-policy 与 git diff --check；全部通过。
- 发布状态：v0.7.4 已正式发布并完成公开下载验收；证据与排除项见 [核查记录](./docs/model-pricing-2026-10-09.md)。

## [2026-10-08] v0.7.3-dev.2 docs(release): 记录 Rosalind 发布验收

- 开发原因：补记正式发布、准确提交与公开下载结果，支持后续去重和审计。
- 实现方式：v0.7.3 tag 固定 a63b05db8332c5495e3d57760a9df8fabdcbdfc5；CI 37717341687 与 Windows Package 37717346449 均成功。
- 当前结果：Release 406341677 于 2026-10-08T02:25:32Z 公开为 stable Latest；合并同源资产后清理同次重复草稿 406341675，未移动 tag。
- 资产结果：产品名 Codex Companion、版本 0.7.3、签名 NotSigned；安装包 103017615 bytes，SHA256 640ced925cf387a7c104c530db37e4d1f04e43ab9af7e5f41808953abdf5ae91。
- 验证方式：四项工作流产物、GitHub digest 与匿名下载 SHA256 全部一致；latest.yml 版本 / 路径 / 大小 / SHA512 匹配，blockmap 压缩格式、块数量与文件范围有效。
- 验证方式：stable 更新入口与匿名 Latest API 指向 v0.7.3；发布实现完整构建和全部回归通过，本次文档补记执行 npm run build 与 git diff --check。
- 版本说明：dev.2 仅为发布后记录，不进入安装包 tag，不重新打包；应用版本保持 0.7.3，核心保持远程 v0.2.0-dev.4。

## [2026-10-08] v0.7.3-dev.1 fix(pricing): 启用已生效的 Rosalind 标准价格

- 开发原因：官方明确 gpt-rosalind-research API 于 10-05 开始计费，现已生效；旧版仍因 future 状态未定价。
- 实现方式：新建 10-08 快照，API USD/M 5 / 0.50 / 25，独立 credits/M 125 / 12.5 / 625，顺序为输入 / 缓存读取 / 输出。写入状态为不适用，未知档位不套倍率。
- 实现方式：缓存 5→6、SQLite 105→106；仪表盘拒用旧快照，额度估算原始索引复用。单模型官方生效日期独立保留，旧快照及目录级历史语义不改写。
- 当前结果：100 万输入含 80 万缓存、10 万输出为 USD 3.90 / 97.5 credits；21 个旧模型标准费率保持不变，无模糊别名。
- 证据边界：独立模型详情返回 404；API Pricing 与 Changelog 共同确认必要费率和日期，Codex Pricing 独立确认 credits。未确认长上下文 / Fast 规则不启用。
- 核心依赖：远端最新 tag 与应用均为 @lifeinhand/codex-usage-core@0.2.0-dev.4；未改共享解析 / reset。
- 验证方式：npm run build、verify:usage、verify:activity、verify:estimation、verify:updater、verify:notifications、verify:comparisons、verify:startup、verify:signing-policy、git diff --check 全部通过。
- 发布状态：v0.7.3 已正式发布并完成公开下载验收；详见 [定价核查](./docs/model-pricing-2026-10-08.md)。



## [2026-09-30] v0.7.2-dev.2 docs(release): 记录 GPT-6.1 Sol 发布验收

- 开发原因：补记正式发布、准确提交与公开下载结果，支持后续去重和审计。
- 实现方式：v0.7.2 tag 固定 aaa6cfbedcad4b38e5d86c6bf7ee4c7fe39d1b79；CI 36671532156 与 Windows Package 36671534421 均成功。
- 当前结果：Release 399733159 于 2026-09-30T05:07:12Z 公开为 stable Latest；合并同源 blockmap 后清理同次重复草稿 399733160，未移动 tag。
- 资产结果：产品名 Codex Companion、版本 0.7.2、签名 NotSigned；安装包 103016185 bytes，SHA256 495b064bc1a492d14b3facb6b7440a4142eff41b14be231f16a96e227cf212b8。
- 验证方式：四项工作流产物、GitHub digest 与匿名下载 SHA256 全部一致；latest.yml 版本 / 路径 / 大小 / SHA512 匹配，blockmap 压缩格式、块数量与文件范围有效。
- 验证方式：stable 更新入口与匿名 Latest API 指向 v0.7.2；公开下载临时断连后有限重试成功。发布实现完整构建和全部回归通过；本次文档补记执行 npm run build 与 git diff --check。
- 版本说明：dev.2 仅为发布后记录，不进入安装包 tag，不重新打包；应用版本保持 0.7.2，核心保持远程 v0.2.0-dev.4。

## [2026-09-30] v0.7.2-dev.1 fix(pricing): 补齐 GPT-6.1 Sol 并区分速度档位计费

- 开发原因：官方新增 GPT-6.1 Sol，并明确 Fast 订阅额度与购买 credits 使用不同倍率；v0.7.1 未收录新模型。
- 实现方式：新增 09-30 快照，API USD/M 为 2 / 0.10 / 10，Codex credits/M 为 50 / 2.5 / 250，顺序为输入 / 缓存读取 / 输出。
- 实现方式：Fast credits 2 倍与订阅额度 2.5 倍分字段；Astra Ultrafast API / credits 6 倍、订阅额度 8 倍仅作为审计规则。EU Sol / Luna 支持 Standard / Flex / Batch。
- 实现方式：会话缓存 4→5、SQLite 104→105，旧未定价金额重估且 Token 不变；额度估算原始索引复用，历史快照不改写。
- 规则边界：严格超过 272000 输入的单请求才适用长上下文；缺少请求档位 / 写入量 / 地区时仍按标准短上下文估值。未来与缺失价格不启用，5.4 / mini 保留旧核实费率。
- 当前结果：100 万输入含 80 万缓存、10 万输出，6.1 Sol 为 USD 1.48 / 37 credits；无模糊别名，既有模型标准价不变。
- 核心依赖：已核查远程最新 v0.2.0-dev.4，保持 @lifeinhand/codex-usage-core 远程 tag；不改共享解析与 reset。
- 验证方式：npm run build、verify:usage、verify:activity、verify:estimation、verify:updater、verify:notifications、verify:comparisons、verify:startup、verify:signing-policy、git diff --check 全部通过；准确 CI / 打包与资产结果见最新发布验收记录。
- 发布状态：v0.7.2 已正式发布并完成公开下载验收；来源与边界见 [本轮核查](./docs/model-pricing-2026-09-30.md)。



## [2026-09-23] v0.7.1-dev.2 docs(release): 记录 GPT-6 Sol / Luna 发布验收

- 开发原因：补记已完成的模型定价 stable Release，确保准确提交、资产和更新入口可审计。
- 实现方式：tag v0.7.1 固定 c31b849811a3510e2307b93860dc0eed6c06e60d；CI 35876369315 与 Windows Package 35876374875 均成功。
- 当前结果：Release 394762398 于 2026-09-23T14:49:56Z 公开为 stable Latest；补齐同源 blockmap 后清理同次重复草稿 394762400，未移动 tag。
- 资产结果：安装包产品名 Codex Companion、版本 0.7.1、签名 NotSigned；103013426 bytes，SHA256 f960984145bfcc3a514eaf62214b2f087d30e1ead847eaf60c692d6b30b1296e。
- 验证方式：四项工作流产物、GitHub digest 和匿名下载 SHA256 一致；latest.yml 版本 / 路径 / 大小 / SHA512、stable 入口和匿名 Latest API 全部匹配。
- 验证方式：发布实现的完整构建和全部 CI 回归通过；本次仅补记文档，执行 npm run build 和 git diff --check。
- 版本说明：dev.2 不进入安装包 tag；不改变应用版本、不再打包，核心继续为远程 v0.2.0-dev.4。

## [2026-09-23] v0.7.1-dev.1 fix(pricing): 补齐 GPT-6 Sol / Luna 并重估旧缓存

- 开发原因：官方新增 GPT-6 Sol / Luna，v0.7.0 仍将其标为未定价；沿用标准短上下文估值边界。
- 实现方式：新增 2026-09-23 价格目录，保留前两版快照及证据；Sol API 2/0.2/10、credits 50/5/250；Luna API 0.1/0.01/0.5、credits 2.5/0.25/12.5，均按每百万普通输入 / 缓存读取 / 输出。
- 实现方式：普通缓存 3→4、账本 SQLite 103→104；仪表盘拒用旧目录。额度估算只重算派生值，不使原始索引失效；旧快照及未知历史生效时间继续保持未定价。
- 规则边界：Codex Fast 2.5 倍、API Fast 2 倍；API 写入 2.5/0.125，Codex 无独立写入收费。严格超过 272000 输入才适用完整请求长上下文倍率；本产品未观测这些请求级维度，不自动应用。
- 当前结果：输入 100 万含 80 万缓存、输出 10 万，Sol USD 1.56 / 39 credits，Luna USD 0.078 / 1.95 credits；不添加模糊别名，旧模型费率不变。
- 核心依赖：远程最新 tag 和应用均为 @lifeinhand/codex-usage-core@0.2.0-dev.4；未修改共享解析或 reset。
- 验证方式：npm run build、verify:usage、verify:activity、verify:estimation、verify:updater、verify:notifications、verify:comparisons、verify:startup、verify:signing-policy、git diff --check 全部通过。SQLite credits 断言采用 1e-12 容差消除浮点舍入误差；合成数据 Token 守恒。
- 发布状态：v0.7.1 已正式发布并完成公开下载验收；详细来源、历史语义及生效边界见 docs/model-pricing-2026-09-23.md。

## [2026-09-21] v0.7.0-dev.3 docs(release): 记录额度估算发布与公开下载验收

- 开发原因：记录用户要求的 v0.7.0 正式 Release 完成状态，确保安装包、更新入口和来源可追溯。
- 实现方式：tag v0.7.0 固定提交 03fa1c33bb6b2d376ac2dc09ca01aaa94ba2df6e；CI 35618501379、Windows Package 35618501782 均成功。
- 当前结果：Release 393073294 于 2026-09-21T15:28:05Z 公开为 stable Latest；同源资产补齐后清理打包工具生成的重复草稿 393073291。
- 安装包结果：103009462 bytes，SHA256 710f4f7a0acea7f6b321e0de9a595a8de49b05cba10944fc9006dc7fe2aedb5e；安装包和主程序产品版本为 0.7.0，签名状态 NotSigned。
- 验证方式：四项工作流产物、GitHub digest 与匿名公开下载哈希一致；latest.yml 的版本 / 路径 / 大小 / SHA512 正确，stable 下载入口及 Latest Release API 指向 v0.7.0。
- 验证方式：直接从正式安装包 ASAR 加载估算服务，在隔离合成数据上验证 Worker、SQLite、Astra 100 万普通输入成本 10 美元及重启零文件重解析；未安装或改写用户现有应用。
- 文档验证：npm run build、git diff --check；本条仅为发布后补记，不进入安装包、不移动 tag，应用版本保持 0.7.0，共享核心保持远程 v0.2.0-dev.4。

## [2026-09-21] v0.7.0-dev.2 chore(release): 准备额度估算正式版本

- 开发原因：用户要求发布额度估算功能以便升级测试。
- 实现方式：合并已通过 CI 的 PR #1，将 package / lock / clientVersion 同步为 0.7.0，更新 README 和 RELEASE_NOTES；共享核心保持远程 tag v0.2.0-dev.4。
- 当前结果：正式版本包含 dev.1 全部功能；沿用现有 GitHub Windows tag 构建与未签名更新链路。
- 验证方式：发布前执行完整构建、额度估算与更新器回归、签名政策及 git diff --check；后续从固定 tag 构建并校验同源安装包、blockmap、latest.yml 与校验文件，发布结果另行补记。

## [2026-09-21] v0.7.0-dev.1 feat(quota): 新增独立额度估算页与历史索引

- 开发原因：用户授权实施已确认的额度估算方案，查看历史月份的标准 API 等价成本及随周窗口变化的满额等价值。
- 实现方式：新增一级“额度估算”，包含按月成本、模型 / 每日明细、周窗口图表及样本计算依据；支持近 6 / 12 个月、全部历史、自定义含首尾日期、价格快照选择、排序、分页和状态恢复。
- 统计定义：按本地自然月汇总；成本公式为 `(input-cached)×输入价 + cached×缓存价 + output×输出价`，单价单位为每百万 Token，reasoning 不重复加入 output。金额是本机已知部分的标准短上下文等价成本，不是订阅实付。
- 价格边界：复用 2026-09-17 / 2026-09-19 快照，未匹配模型保持未定价；未取得官方生效时间时“按当时价格”不返回历史金额，不将核查日当作生效日。Fast、工具、地区、缓存写入及完整上下文成本仍未知。
- 窗口规则：只匹配主池或早期未标识池的 10080 分钟周窗口；Spark 用量排除主池估值但保留在月度统计。5 分钟中位数降噪，重置 / 套餐 / 额度池变化、大于 3 点回落及超过 48h 中断分段。
- 样本条件：每段至少增长 10 个百分点，最多 48h；剔除过期、无效、99% / 100% 截顶及主池未定价 Token 超过 2% 的区间，不跨选择范围或核心已确认边界。
- 估算方式：`B=100×ΣΔC/ΣΔp`；至少 3 段、30 点且 `(P90-P10)/B≤0.5` 才标为中等证据，否则探索性或样本不足。P10–P90 是经验范围，另列 ±2min 对齐敏感性，图表缺口不插值。
- 变化提示：与一周内同套餐同池的前一中等证据窗口比较，最近 3 段的对齐范围均偏离原估值 20% 才提示变化；不能据此认定官方变更套餐。
- 数据实现：后台线程维护独立 SQLite 原始索引及时间索引；按文件 size / mtime 事务更新，重启复用、归档去重。价格更新不使原始索引失效；完整观测指纹缓存共享核心分析，切换价格只重估成本。
- 核心修复：固定远程 tag `codex-usage-core v0.2.0-dev.4`（46f0865），缓存回看时间解析。55,866 条观测的完整结果与 dev.3 相等，核心同机对比从 32.12s 降至 8.31s；dev-ledger v0.14.0-dev.29（8b21c83）同步升级、全流程验证并推送。
- 验证样例：合成 3 段共消耗 90 美元、增长 30 点，估值为 300 美元；100 万输入 / 80 万缓存 / 2 万输出，Astra 标准估值 3.80 美元；reasoning 不重复收费。
- 当前结果：功能完成；官方当前余量、通知和挂件口径不变。真实数据覆盖 550 个文件、9 个月，缓存命中查询 1.24s；重启复用 549 个文件，索引检查 219ms、首次派生查询 17.49s。首次建索引还需读取历史文件。
- 验证方式：npm run build；verify:estimation、verify:usage、verify:activity、verify:notifications、verify:updater；Electron 独立配置实测筛选、双向排序、详情、快照 / 历史口径、状态恢复及 1360×900 / 1080×720 布局；git diff --check。
- 交付边界：个人月度 / 周度结果与截图只保留 local_dev_work，不提交公开仓库；本次为开发版本，尚未正式 Release。

## [2026-09-19] v0.6.3-dev.5 docs(release): 记录模型定价正式发布与公开资产验证

- 开发原因：完成自动计费维护的正式发布验收，保留可审计的准确提交、工作流及下载结果。
- 实现方式：v0.6.3 tag 固定提交 5c821d3b30f99d86edb3473069eff01be1ad914e；CI 35422843063 与 Windows Package 35422864790 均成功。
- 当前结果：v0.6.3 已于 2026-09-19T05:09:23Z 公开为 stable Latest，Release id 391921184；四项资产来自同一次打包，重复草稿 391921182 已清理，未移动 tag。
- 资产结果：安装包产品名 Codex Companion、产品版本 0.6.3、签名 NotSigned；102992327 bytes，SHA256 4991240dcce246dc2a1c9830e906f624c4890debe4cc5b8a161027c4f192dd2a。
- 验证方式：工作流产物、GitHub digest 与四项匿名下载 SHA256 全部一致；latest.yml 的版本、路径、大小、SHA512 匹配，stable 更新入口内容相同。
- 验证方式：开发实现的构建和全部发布专项通过；本次补记仅变更文档，执行 npm run build 和 git diff --check。
- 遗留边界：标准短上下文快照重估不能还原缺失的缓存写入、实际档位、地区及完整请求上下文；Cyber 长上下文来源冲突仍保持 pending，Rosalind 未来 API 价未启用。
- 遗留问题：生产依赖 npm audit --omit=dev 无已知漏洞；完整开发依赖审计存在 4 项既有告警（2 高、1 中、1 低），涉及 xmldom、browserslist、baseline-browser-mapping、joi；本次未扩展为依赖升级。
- 版本说明：dev.5 为发布后资产补记，不在 v0.6.3 安装包的 tag 提交内；不改变应用版本或再次发版。

## [2026-09-19] v0.6.3-dev.4 fix(pricing): 补齐官方模型价格并重估旧缓存

- 开发原因：每日价格任务首次核查发现 v0.6.2 遗漏 GPT-5.6、Daybreak、GPT-5.1 Codex 系列 API 价及 Astra credits；这是应用漏表，不声称官网当日调价。
- 实现方式：提取版本化 JSON 目录，保存 2026-09-17 旧快照和 2026-09-19 新快照；保留官方 URL、证据片段 SHA256、独立 USD / credits、明确别名、促销及待生效条目。
- 标准费率：Sol / Terra / Luna 每百万普通输入、缓存读取、输出分别为 USD 4/0.4/20、2/0.2/12、0.2/0.02/1.2；credits 分别 100/10/500、50/5/300、5/0.5/30。
- 标准费率：Astra 新补 credits 250/25/1250；Cyber / Daybreak Red 为 USD 12.5/1.25/75、credits 312.5/31.25/1875。gpt-5.6 与 Daybreak Blue 明确指向 Sol。
- 旧模型：GPT-5.1 / Codex / Max 为 USD 1.25/0.125/10；Codex Mini 为 0.25/0.025/2；codex-mini-latest 为 1.5/0.375/6。对应 credits 未取得官方证据，保持 null。
- 适用范围：当前界面按核对日标准短上下文快照重估；不把 verifiedAt 当历史 effectiveFrom。未来 2026-10-05 Rosalind API 价不启用；Sol 优惠至少至 2026-11-21 不作为自动涨价时间。
- 排除条件：当前事件缺少 cache_write_tokens、完整请求边界、实际服务档位与地区，继续明确排除这些调整；API Fast 与 Codex Fast 分开保存。Cyber 长上下文来源不一致，仅该维度待核对。
- 实现方式：未知估值返回 null，事件保留 unpriced 状态，汇总仅累计已知部分；会话缓存升级到 3、SQLite 索引自动升级到 103，启动和失败回退均拒用不同价格版本的仪表盘缓存。
- 验证样例：100 万输入含 80 万缓存、10 万输出，Sol 为 USD 3.12 / 78 credits，Astra 为 USD 7.80 / 195 credits；旧索引累计 180 Token 重算 USD 0.0018 / 0.045 credits，Token 不变，下次恢复复用。
- 当前结果：本机最终构建和定价回归通过；仅修改价格、缓存、相关契约及验证，未实现额度估算页面。核心远端最新仍为 @lifeinhand/codex-usage-core@0.2.0-dev.3，本次未修改共享解析或 reset。
- 验证方式：npm run build、verify:usage、verify:activity、verify:updater、verify:notifications、verify:comparisons、verify:startup、verify:signing-policy 与 git diff --check 通过；回归仅使用合成数据。
- 发布状态：v0.6.3 已正式发布；准确 tag、CI 与资产结果见本文件最新发布补记。定时任务检查差异与续接状态只保存在 local_dev_work/model-pricing-watch。

## [2026-09-18] v0.6.3-dev.3 docs(automation): 将每日计费核查迁入项目专用任务

- 开发原因：用户要求定时维护在项目的新任务中运行，避免产品开发对话的无关上下文累积。
- 实现方式：创建本项目的价格维护专用任务，使用独立 worktree，仅传入必要维护规则；将现有 `automation` 的目标迁移到新任务，保持每 24 小时、ACTIVE 和原有计费核查 / 自动 Release 规则。
- 当前结果：只有一个调度；后续检查、发布结果及异常通知均进入专用任务。首次初始化只确认就绪，不提前核查或发布；更新规划文档中的执行位置。
- 验证方式：新任务初始化完成；回读配置逐字确认执行提示、目标任务、状态与间隔；`npm run build`、`git diff --check` 通过。本轮无应用实现或版本变更。

## [2026-09-18] v0.6.3-dev.2 docs(plan): 独立额度估算页与每日计费核查发布

- 开发原因：用户要求额度估算独立成页，并明确由 Codex 每 24 小时核查官网，发现计费更新后主动迭代和 Release。
- 实现方式：修订 `docs/quota-capacity-pricing-research-plan-2026-09-17.md`；一级导航“额度估算”与账本并列，规划月度成本 / 窗口估值、近 6 / 12 个月 / 全部 / 自定义范围、排序、状态保留及按需查询。
- 方案变更：价格随应用 Release 交付，取代独立远程目录下载；目录仍保留版本、来源和历史语义。沿用现有更新检查与安装偏好，升级后重算派生估值，官方余量口径不变。
- 自动化结果：已创建并启用当前任务内“核查模型价格并自动发布”，间隔 24 小时；检查官网与当前应用差异，首次运行也纳入应用已遗漏的模型价格。
- 触发规则：已确认且影响计价的新模型、费率、别名或计费规则触发必要实现、回归、构建、Git 同步与正式发布；仅排版、措辞或抓取时间变化不发布。未来费率不提前生效，未知字段不填 0 或借用相似模型。
- 发布规则：用户已授权例行自动迭代与 Release；核验准确提交 / tag 的 CI、Windows 打包、四项发布资产、版本、哈希与签名状态后公开为 stable。检查已有工作流和草稿以续接，保护未验收功能和无关工作区改动。
- 验证样例：已生效输入价由 4 变为 5 触发一次发布；网页换行不发版；来源冲突保留现值并通知；中断重试接续已有版本而非重复建 tag。
- 通知与隐私：无变化保持安静，成功发布或失败 / 需处理时通知；检查与去重状态仅存于忽略目录，不上传个人用量。本轮只修订页面方案并配置定时任务，未实现页面或立即发版，应用保持 v0.6.2。
- 验证方式：读取自动化配置确认 ACTIVE、每 24 小时和当前任务绑定；`npm run build` 与 `git diff --check` 通过。核心依赖保持 `@lifeinhand/codex-usage-core@0.2.0-dev.3`，本轮未修改核心逻辑。

## [2026-09-17] v0.6.3-dev.1 docs(research): 规划套餐额度估算与模型价格目录更新

- 开发原因：用户要求核实月 / 周限制与 Token 成本的关系，按历史数据估算每月已用成本，并研究周内变化和新模型价格自动更新。
- 研究范围：核对官方套餐、Codex Fast、API 模型价格和缓存计费资料；记录来源与核对日期。未找到固定月度美元预算或包含额度百分比到 credits 总量的完整公开公式，不将 API 标价当作内部成本。
- 实现方式：新增 `docs/quota-capacity-pricing-research-plan-2026-09-17.md`，区分官方余量、按月已记录标准成本、窗口满额等价值及可选月度参考值；保持应用版本 v0.6.2，不修改应用代码和统计契约。
- 计算规则：输入扣除已包含的缓存读 / 写 Token 后分项计价，推理不重复加入输出；历史价格和固定快照重估分开，未知模型显示未定价。合成样例：输入 100 万含缓存读取 80 万、输出 2 万，单价 10 / 1 / 50 美元每百万时为 $3.80。
- 估算规则：同池、同 duration、同 reset 片段使用 `100 × 成本增量 / 已用百分点增量`；实验采用 5 分钟桶、至少 10 个百分点、最长 48 小时、主池未知 Token 不超过 2%。排除跨 reset、迟到旧窗口和 99% / 100% 截顶；共享核心确认的边界不等于用户兑换重置次数。
- 当前结果：模型价格加权可作为额度变化的探索性解释，但不能证明官方采用固定预算；缺少档位、其他设备和完整账户活动时不推断官方调价或缩减。跨月窗口不整体划入首次活动月。
- 产品方案：先交付版本化价格目录与按月已记录成本，再提供分段窗口估值和证据详情；主余量与低额度提醒继续采用官方当前值。价格更新与应用版本解耦，原始计数和派生估值分离，避免每次重估重新解析全部会话。
- 自动更新方案：官方来源差异检测、结构化目录校验、版本发布、客户端更新与离线回退；分别建模 API / credits、档位、缓存、长上下文与生效时间。初期新模型需维护者核验，未知计费维度不自动套用相近模型价格；本轮未创建定时任务。
- 已知问题：现有硬编码目录缺少部分新模型费率，导致已记录成本低估；本轮仅记录，待实施价格目录时修复。历史 Fast 档位和真实套餐变更时间仍不完整。
- 隐私边界：个人月度 / 周度结果、数据副本与复现脚本仅保存在忽略目录 `local_dev_work/quota-research-2026-09-17/`，公开仓库仅提交通用方法和合成样例。
- 验证方式：复用采集器核查计数关系，按月 / 模型交叉汇总；比较 5 / 10 / 15 点阈值、1 / 5 分钟桶、时间对齐偏移及相邻区间预测。`npm run build`（lint、双端类型检查、前后端构建）与 `git diff --check` 通过；核心远端最新 tag 与依赖均为 `@lifeinhand/codex-usage-core@0.2.0-dev.3`。

## [2026-09-17] v0.6.2 release: 发布会话名称、Token 单位与表头排序

- 开发原因：用户要求将已验证的名称、单位和排序改动发布为正式 Release，供升级测试。
- 发布范围：包含 `v0.6.2-dev.1` 与 `v0.6.2-dev.2`，无排除版本；核心包保持 `@lifeinhand/codex-usage-core@0.2.0-dev.3`。
- 实现方式：统一应用 / clientVersion 为 `0.6.2`，同步 README、数据契约、组件映射和 Release notes；由正式 tag 工作流生成安装包、blockmap、latest.yml 和 SHA256 清单。
- 当前结果：`v0.6.2` 已公开为 stable Latest，包含会话名称、Token 自动单位和全量结果表头排序；不修改用量核心和数据库统计口径。
- 验证方式：正式版完整构建、`verify:activity`、`verify:updater`、`verify:signing-policy` 与 `git diff --check` 通过；更新器辅助进程测试在支持 wscript 的非隔离环境补验通过。正式提交 `2466f87` 的 CI run `35224191078` 与 Windows Package run `35224195497` 均成功。
- 资产验证：四项产物均来自同一次 tag 构建；合并并清理此次重复草稿。安装包 `102986627` bytes，SHA256 `21d6aae083677d70feea1a341a8acccd16a19c03d2e862dadb16941461588a91`，产品版本 `0.6.2`，签名状态 `NotSigned`。
- 发布验证：四项公开资产匿名重新下载后哈希一致，latest.yml 的安装包大小 / SHA512 匹配，公开页面及 stable 更新入口通过；初次 Node 下载连接重置，系统 curl 重试成功。


## [2026-09-17] v0.6.2-dev.2 feat(activity): 表头双向排序与完整结果排序

- 开发原因：用户需要点击 Token 等字段升序 / 降序查看，现有详情只能通过下拉框使用固定方向，账本会话表缺少排序入口。
- 设计依据：先编写 `docs/activity-sorting-design-2026-09-17.md`，沿用总览表头的箭头、高亮和新字段首次升序规则。
- 实现方式：增加 `TableSortHeader` 和共享比较器；详情主列表、模型构成、每日用量、账本会话表支持双向排序，表头提供 aria-sort 与下一步操作标签。
- 交互规则：详情主列表默认最近活动降序，模型默认 Token 降序，每日默认日期降序。主列表下拉框与方向按钮同步；项目 / 会话分别保留排序状态，切换对象重置子表排序。
- 排序范围：先对全部筛选结果排序，再每页取 25 条；账本对当前快照全部已加载会话排序，再展示前 8 条。排序回到第一页并保留时间范围、搜索、项目筛选和已选对象。
- 比较规则：使用原始数值 / 时间戳，名称使用中文自然排序；同值按 ID / key 稳定排序，零为有效数值。缺失时间和模型未定价成本始终置后；部分定价合计继续按已知金额排序并保留提示。
- 验证样例：60 条降序输入，升序第一页得到全局最小的 25 条，账本首项来自原第 60 条；万 / 亿显示不参与比较；同值行在切换方向后仍保持稳定键顺序。
- 当前结果：项目、会话和对象子表可直接点击表头双向排列；排序仅发生在渲染端，无新增 IPC、数据库、会话解析或 Git 请求，统计口径不变。
- 验证方式：`npm run build`、`npm run verify:activity`（新增跨页排序、缺失值、稳定顺序、原数组不变检查）、`npm run verify:ledger`、`git diff --check` 通过。
- 验证方式：隔离 Electron 使用真实数据响应固定测试期间数据，验证 31 个项目、494 个会话的跨页 Token 双向排序、搜索与项目筛选保留、选中项保留、汇总不变、子表排序和账本全量排序后取 8 条。所有操作仅首次加载触发 1 次详情 IPC。
- 验证方式：检查 1360 / 1080 窗口截图，表头箭头、工具栏和窄窗口内容正常显示。核心包保持 `@lifeinhand/codex-usage-core@0.2.0-dev.3`。

## [2026-09-17] v0.6.2-dev.1 feat(activity): 显示会话名称并统一 Token 自动单位

- 开发原因：会话只显示 ID，不易识别；历史详情的 Token 长整数与总览的万 / 亿单位不一致。
- 设计依据：先编写 `docs/session-name-token-display-2026-09-17.md`，核对真实名称来源及总览现有单位规则。
- 来源核查：本机 148 条 `threads.name` 与 `session_index.jsonl` 的 `thread_name` 一致；525 条数据库记录中 472 条 `title` 等于首条输入，因此不把 title 当作会话名称。
- 实现方式：新增只读名称采集，优先使用非空 `threads.name`，其次取名称索引中同 ID 最新有效 `thread_name`。索引按 `updated_at` 排序，同时间取靠后行；损坏单行、旧 schema 或数据库暂不可读时仍可回退。
- 数据边界：只读取名称、ID 和名称索引时间，不读取 title 或任务正文；主快照可保存名称，历史 Token SQLite 不新增名称字段。名称在查询 / 刷新时更新，改名不触发 JSONL 重解析。
- 实现方式：账本列表、单次峰值说明、详情列表和对象标题优先显示名称；ID 保留作稳定选择键、辅助信息和详情完整字段。缺名回退 ID，详情支持名称 / ID 搜索与名称排序。
- 实现方式：总览格式化函数移到 `src/shared/tokenFormat.ts`，详情汇总、列表、分项、模型及日用量共用。小于 10,000 显示整数，10,000 起显示万，100,000,000 起显示亿。
- 精度规则：万值原量小于 100,000 时保留 1 位小数，否则 0 位；亿值原量小于 1,000,000,000 时保留 1 位，否则 0 位。会话数、事件数、Git 行数和美元金额不使用 Token 换算。
- 验证样例：12,500 显示 1.3 万；123,456,789 显示 1.2 亿，悬停显示 123,456,789 Token。修改会话名称后再次查询得到新名称，解析文件数保持 0。
- 当前结果：会话名称与 ID 可同时辨识；所有详情层级使用一致的 Token 单位，完整原值仍可查看。同步数据契约、隐私说明、组件映射和页面文档。
- 验证方式：完整构建、`verify:activity`（含名称来源 / 回退 / 改名及单位边界）、`verify:ledger`、`git diff --check`；新增专项随现有详情命令进入 CI。
- 验证方式：真实 Electron 检查名称搜索、对象标题、完整 ID、无名回退、账本辅助 ID、10 处 Token 字段格式与完整数值提示、事件整数和 1360 / 1080 窗口布局；检查并修正汇总数值继承标签字号的问题。

## [2026-09-17] v0.6.1 release: 发布 Codex 项目归因与持久化查询索引

- 开发原因：用户要求将已验证的修复发布为正式 Release，供升级测试。
- 发布范围：包含 `v0.6.1-dev.1`，无排除版本；核心依赖继续固定 `@lifeinhand/codex-usage-core@0.2.0-dev.3`。
- 实现方式：应用和 clientVersion 统一为 `0.6.1`，同步 README、数据契约、组件映射与 Release notes；通过正式 tag 工作流生成同源 Windows 安装包和更新资产。
- 当前结果：发布 Codex 项目身份统一、非 Git 项目支持、独立 SQLite 持久化增量索引、按需 Git 查询和旧缓存迁移。
- 验证方式：正式版完整构建、详情、用量、更新器和签名政策专项通过；正式提交 `a55846d` 的 CI run `35219473329` 与 Windows Package run `35219477013` 均成功。
- 资产验证：四项产物均来自同一次 tag 构建；自动上传产生两份同标签草稿，补齐完整资产后清理本次重复草稿。安装包 `102984092` bytes，SHA256 `872F0C6B695703D1C8883741F557DC36CE99E4A864039867B1081687E50F3EDF`，产品名 / 版本为 `Codex Companion / 0.6.1`，Authenticode 为 `NotSigned`。
- 发布结果：`v0.6.1` 已公开为 stable Latest；四项资产匿名下载哈希与工作流产物一致，安装包 SHA512 / 大小与 latest.yml 匹配，稳定更新入口和公开 Release 页面通过验证。
- 升级注意：首次建立历史索引仍需等待，本机 526 个文件约 25.2 秒；完成后全历史查询约 0.82 秒，重启后约 0.84 秒。安装包保持既有未签名发布方式。

## [2026-09-17] v0.6.1-dev.1 fix(activity): 按 Codex 项目归因并增加持久化查询索引

- 开发原因：v0.6.0 错把 Git 仓库作为项目主表，无 Git 的 Codex 项目无法正确显示；详情只有进程内缓存且阻塞等待所有仓库历史，本机首次查询耗时 31.134 秒。
- 设计依据：先编写 `docs/codex-project-index-plan-2026-09-17.md`；用户已明确 Codex 项目为主、Git 只是可选关联。
- 实现方式：只读 Codex `projects / project_roots / threads.project_id` 和桌面项目字段，合并新旧 ID；以数据库显式归属、桌面归属、明确无项目、旧版 root hint、cwd 最长根路径依次匹配。
- 归因边界：无 Git 项目照常显示；多个 Codex 项目关联同一仓库不合并。相同根目录多个候选、显式已删除项目或无法匹配时保留「无项目 / 未匹配」，不按目录名称猜测。
- 实现方式：总览、会话归因和详情共用项目映射；名称与归属变化无需重解析 JSONL。代码行数和提交不可用时显示「—」，原仓库页保持 Git 视图。
- 缓存迁移：新快照 `projectAttributionVersion=1`；旧项目分组缓存不可返回为当前项目，采集失败回退时也清除旧分组。
- 实现方式：增加 Companion 自有 SQLite 索引，保存文件 size / mtime、结构化会话统计及事件。使用 `events_at` 时间索引和左闭右开查询、WAL 与事务替换；新增 / 变化文件才解析，归档移动 / 截断 / 删除会移除旧事件。
- 索引边界：读取期间变化的文件标记待重读；同目录并发刷新合并；不同 Codex home 独立数据库。索引版本关联 `CODEX_SESSION_CACHE_VERSION`，定价变化可重建；首次可复用版本和文件签名一致的普通缓存。
- 实现方式：详情不再等待 Git 全量采集；选中项目后点击「读取 Git 活动」单独加载，按项目 / 根目录 / 范围缓存 60 秒，重新读取强制跳过缓存。无仓库与读取失败分别显示，不把仓库活动归给单个会话。
- 核心依赖：已核对远程最新 tag，继续固定 `@lifeinhand/codex-usage-core@0.2.0-dev.3`；仅导出现有解析函数和缓存版本供本地索引复用，未修改 Token / reset 算法。
- 验证样例：同一文件先有 100 Token，追加累计 180 后索引合计为 180；右边界事件排除。移动到归档不重复计数，截断及删除移除旧事件。SQL 查询计划命中 `events_at`。
- 验证样例：有 / 无 Git、嵌套根、显式工作树、项目改名 / 重新归属、新旧 ID 迁移、旧版工作目录、同目录歧义、已删除项目和只读数据库边界均有回归。
- 当前结果：本机 526 个文件、493 条有用量会话，识别 30 个 Codex 项目及一个无项目分组。首次索引 25.185 秒；近 7 天 0.216 秒，全历史 0.823 秒，关闭数据库并重建服务后 0.838 秒且复用全部文件。
- 性能边界：首次建立全历史索引仍需等待；常规仪表盘 Git 刷新保留既有路径。实际时间随历史大小和磁盘性能变化。
- 验证方式：完整构建（lint / TypeScript / renderer / main）、`verify:activity`、`verify:usage`、`verify:comparisons`、`verify:ledger`、`git diff --check`；新增项目索引验证随 `verify:activity` 纳入 CI。
- 验证方式：隔离真实 Electron 实例检查项目 / 会话双入口、按需 Git、非 Git 空态、全历史、日期校验、分页、搜索、1080 / 1360 窗口、关闭和焦点恢复。

## [2026-09-17] v0.6.0 release: 发布项目与会话详情及用量修复

- 开发原因：用户要求发布正式 Release，升级后自行测试。
- 发布范围：包含 `v0.5.3-dev.1`、`v0.5.3-dev.2`、`v0.6.0-dev.1`，无排除版本；`0.5.3` 的修复随 `0.6.0` 一起正式发布。
- 实现方式：应用 / clientVersion 统一为 `0.6.0`，更新 README、数据契约、组件映射及 Release notes；核心包继续固定远程 tag `v0.2.0-dev.3`。
- 当前结果：保留已验收的项目与会话历史详情、官方当前余量、窗口与缓存修复、GPT-6 成本和缓存去重计费，正式产物由 tag 工作流构建。
- 验证方式：正式版完整构建与详情、用量、同期、账本、通知、更新器、开机自启、签名政策专项全部通过；发布提交 `4df3796` 的 CI run `35205778399` 和 Windows Package run `35205782744` 均成功。
- 资产验证：使用同一次 tag 构建的安装包、blockmap、latest.yml 与 SHA256 清单；补齐草稿缺少的 blockmap，没有混用本机构建产物。
- 资产验证：安装包大小 `102977525` bytes，产品名 / 版本为 `Codex Companion / 0.6.0`，Authenticode 为 `NotSigned`；SHA256 `5E7B4F4D6106381AB7425A9EBA07D3A1B378F7BC07E5201850719587C916EFD1`，与 GitHub digest、清单及匿名重新下载结果一致。
- 发布结果：`v0.6.0` 已发布为 stable Latest；Release 页面、blockmap、清单及稳定更新入口匿名 HTTP `200`，公开 latest.yml 与构建产物相同并指向 `0.6.0`。本机保留 `0.6.0-dev.1`，供用户自行测试升级。

## [2026-09-17] v0.6.0-dev.1 feat(activity): 项目概览与会话归因增加历史详情

- 开发原因：项目概览仅有当前周期，会话归因首屏只显示 8 条；默认会话文件扫描为 60 天，无法查看更长历史与完整归因。
- 设计依据：先编写 `docs/activity-details-design-2026-09-17.md`，定义入口、布局、时间边界、字段、加载与空态、隐私及验证路径，再修改实现。
- 实现方式：两个模块增加「查看详情」，项目名 / 会话 ID 支持对象直达。原页面筛选保持，详情使用独立大对话框，可关闭、Escape 退出并恢复焦点。
- 实现方式：提供入口周期、近 7 / 30 / 90 天、近一年、全部本地记录及自定义日期。快捷范围按本地自然日包含今天；自定义结束日包含全天，实际事件查询为左闭右开，未来部分截到当前时间。
- 实现方式：新增 `activity:details` IPC、独立 `ActivityDetailsService`、详情契约与渲染组件；按需扫描全部本地 sessions / archived_sessions，主快照维持 60 天范围。
- 缓存边界：详情初次读取已有解析缓存，仅在独立内存维护新缓存，不写回常规磁盘缓存；同配置并发采集合并，采集结果复用 5 分钟，重新读取会检查变化。
- 实现方式：按事件时间重新汇总项目、会话、模型和日用量；跨日会话只计入范围内事件。输入包含缓存、输出包含推理，分项不重复相加。
- 实现方式：项目沿用已有 cwd 到 Git 根目录归因；未归因会话单独保留，项目 / 会话总 Token 守恒。项目可跳转关联会话，支持搜索、排序与每页 25 项分页。
- 实现方式：对象详情显示完整 ID / 路径 / 时间、Token 拆分、模型成本与每日用量；项目另列 HEAD 可达提交的文本增删行，读取失败明确为未知，不把仓库活动硬归到单个会话。
- 数据边界：全部仅指本机保留记录，展示首末可观测时间和扫描文件数；未知模型标为未定价，合计为已知单价部分；不展示对话、工具命令或凭据。
- 核心依赖：开发前核对远端最新 tag 为 `@lifeinhand/codex-usage-core@0.2.0-dev.3`，继续固定该版本；仅增加本应用的采集范围参数与详情映射，不修改解析、Token 增量或 reset 引擎。
- 验证样例：跨日会话范围内两条事件共 `320 Token`，范围外事件排除；右边界事件不计入；未归因另有 `60 Token` 时项目 / 会话合计同为 `380`。旧归档文件默认扫描为 `0` 条，详情扫描可读 `1` 条并复用缓存。
- 验证样例：临时 Git 仓库包含范围前、范围内、右边界各一次提交，详情仅计入 `1` 次提交 / 新增 `1` 行。补测修正了 Git format 参数，失败分支仍保持未知。
- 当前结果：真实历史查询读取 `525` 个文件、`492` 条有用量记录的会话、`18` 个项目分组，覆盖最早 `2026-01-20T06:35:28.585Z`，首次查询约 `20s`；不再局限于最近 60 天。
- 验证方式：完整构建（lint / TypeScript / renderer / main）、`verify:activity`、`verify:usage`、`verify:ledger`、`verify:comparisons` 与空白检查；新增详情回归加入 CI。
- 验证方式：真实 Electron 验收双入口、对象直达、全历史分页、搜索空态、非法日期拒绝、自定义 2026 年 1 月历史、项目到关联会话、关闭与焦点恢复；检查 `1360×900`、`1080×720` 截图。隔离验收资料位于不提交的 `local_dev_work/`。
- 打包验证：完整构建、详情专项与签名政策检查通过；Windows 安装包 `Codex.Companion.Setup.0.6.0-dev.1.exe` 为 `103325106` bytes，SHA256 `DB0B0D5FECBEFD0FD338C588D36B2F597C8450BD8D2129994F8B3C207AA598AE`。
- 安装验证：本机从 `0.5.3-dev.2` 原位升级到 `0.6.0-dev.1`，安装器退出码 `0`；已核对主程序产品版本和安装包内详情 IPC / 全历史查询实现，并重新启动应用。

## [2026-09-17] v0.5.3-dev.2 fix(quota): 根治当前余量被历史窗口和旧缓存覆盖

- 开发原因：`dev.1` 只在历史 reset 已确认后归回迟到观测，确认前仍可能显示 `2%`；圆环和通知还把历史最高消耗作为当前额度。
- 口径确认：用户确认圆环、挂件和低额度提醒采用官方当前余量；接口失败时使用本地最新有效窗口。历史累计用于账本和价值估算，不再覆盖当前值。
- 实现方式：先检查核心远程更新，再在共享核心修正窗口校验、观测归属、reset 确认和去重；本项目固定远程 tag `@lifeinhand/codex-usage-core@0.2.0-dev.3`（`d6affd5`）。另一下游同步为 dev-ledger `0.14.0-dev.28`。
- 实现方式：窗口身份使用 `resetsAt + windowMinutes`；本地候选按额度池与窗口类型隔离，选择最新有效截止时间内的最新观测，允许 `60s` 边界容差，不依赖消耗下降阈值。
- 排除条件：过期、非法百分比、非法时间、非正时长、超前超过 `5min` 的观测或窗口起点均不能作为当前值。官方成功响应的缺失窗口保持未观测，不补历史值。
- 实现方式：当前余量恒为 `100 - 当前 usedPercent`，截止时间也来自当前窗口；当前周历史证据只接受本窗口身份，Token 仍按真实发生时间归属。
- 实现方式：旧窗口迟到不再否定稳定的新窗口；`30min / 6h` 确认条件保留，后续独立 reset 截止前次确认区间，取消跨窗口的 `12h` 相似度去重。
- 实现方式：快照增加 `quotaDisplayVersion=2`；启动与进程内缓存需语义版本匹配、年龄不超过 `60s` 且当前窗口未到期。采集异常清空当前额度并保留历史时间，不伪装成新快照。
- 验证样例：确认前预期 `99%` 的样例从 `2%` 修正为 `99%`；迟到旧窗口导致的 reset `0 -> 1`、`2h` 内连续 reset `1 -> 2` 均通过；新窗口已用 `99%`、迟到旧窗口 `98%` 时仍选新窗口。
- 当前结果：本机隔离采集在 `2026-09-17T05:22Z` 与官方同为已用 `54% / 剩余46%`，截止 `2026-09-23T08:07:10Z`。真实 Electron 页面确认来源文案、当前余量、GPT-6 和非零成本显示正常。
- 验证方式：核心 `npm test`；Companion `npm run build`、`npm run verify:usage`、额度快照、同期、通知、账本专项与 `git diff --check`。覆盖确认前、迟到、乱序、连续 reset、过期、缺失、池隔离、通知、挂件和缓存迁移。
- 验证方式：dev-ledger 完成真实数据构建；升级最终核心后，在脱敏会话和隔离目录执行 `npm run verify`，通过采集、构建、Electron 挂件、Agent / Master 汇总及本地 HTTP 上报。
- 验证方式：Windows 安装包产品版本 `0.5.3-dev.2`，大小 `103292453` bytes，SHA256 `74ED2667E200D0EC72B37B7F710F0FE2D811D14370B7EC44992B951B6A439465`。根因与验收详见 `docs/data-audit/weekly-quota-root-cause-2026-09-17.md`。
- 安装验证：本机原 `v0.5.2` 已原位升级至 `v0.5.3-dev.2`，安装器退出码 `0`，主程序产品版本核对一致。
- 运行验证：安装后重新启动，实际用户目录 `2026-09-17T05:42:51.781Z` 快照为 `live / quotaDisplayVersion=2`，周额度 `used=56 / remaining=44 / quotaSource=official-usage`，当前周 API 等价成本 `$187.559968`；旧 `2%` 未继续显示。
- 遗留边界：所有当前来源不可用时显示未观测；证据缺失时不虚构历史 reset。此开发版未发布为正式 Release。

## [2026-09-17] v0.5.3-dev.1 fix(usage): 修复重置后周余量与 GPT-6 等价成本

- 开发原因：已安装的 `v0.5.2` 在用户重置后仍显示周余量 `2%`，GPT-6 Astra 会话的 API 等价成本为 `0`。
- 开发原因：新周期实际起点为 `2026-09-16T08:07:10Z`；`08:07:20.955Z` 写入的旧窗口 `98%` 观测被按记录时间放进新周期，覆盖了新窗口 `51%` 的高水位。
- 实现方式：先检查核心包远程 HEAD 和全部 tag；最新仍为 `@lifeinhand/codex-usage-core@0.2.0-dev.1`（`644691e`），本次不升级依赖。
- 实现方式：共享核心包已经正确确认 reset；仅修正 Companion 的周期映射。已确认 reset 后，旧截止时间匹配在 `5min` 容差内且更接近旧边界的延迟观测归回旧周期；相同窗口、未确认 reset、5H 和 Token 时间归属维持原规则。
- 实现方式：新旧截止时间相距小于 `5min` 时按距离排除新窗口，距离相同不重分配。原始观测时间和旧周期 reset 证据均保留。
- 实现方式：按 `2026-09-17` 官方 GPT-6 Astra 模型页补充每百万非缓存输入 / 缓存输入 / 输出 `$10 / $1 / $50`；仅接受已知名称及日期快照，未知型号不套用相邻模型单价。
- 实现方式：输入总量已包含缓存，美元及已知 credit 公式统一使用 `max(0, input - cachedInput)` 计算非缓存部分。`100万` 输入含 `80万` 缓存、`10万` 输出的 GPT-6 标准估算为 `$7.80`。
- 实现方式：会话缓存版本从 `1` 升至 `2`，升级后重算未修改文件的派生成本，后续恢复增量复用。新增 `verify:usage` 并加入 CI。
- 当前结果：本机隔离采集快照从周余量 `2% / 成本 $0` 修正为 `49% / $172.577424`（`2026-09-17T04:50:53.864Z`）；额度快照校验通过，周期起止和 Token 归属正确。
- 验证方式：完整构建（lint、TypeScript、renderer 和 main）；`verify:usage` 覆盖双 session 延迟样本、相距 `2min` 的新旧边界、旧周期证据、额度池隔离、同窗口高水位、5H 缺失、模型价格、缓存去重和旧缓存迁移。
- 验证方式：同期、通知、账本和更新器专项校验通过；真实 Electron 总览截图确认周余量 `49%`、GPT-6 模型行和非零成本显示正常；隔离配置与证据保存在 Git 忽略的 `local_dev_work/usage-fix-review/`。
- 验证方式：最终源码再次通过完整构建与用量回归；Windows NSIS 安装包为 `103192265` bytes，产品版本 `0.5.3-dev.1`，SHA256 `3AEDF50341805273B02DF06BD3B52D64BE20F6736D73854B35635653FBD162F2`；签名政策校验和 `git diff --check` 通过。
- 遗留问题：成本为标准单价估算，未还原长上下文、缓存写入和服务档位的请求级调整；GPT-6 Codex credit 未核实，保持未定价。开发安装包需安装后才能替换正在运行的 `v0.5.2`。

## [2026-09-01] v0.5.2 docs(release): 记录正式资产验证

- 开发原因：`v0.5.2` 的正式 CI、Windows Package、Release 发布和匿名下载检查已完成，需要把最终远端构建结果写回仓库。
- 实现方式：记录 main CI run `33499020307`、Windows Package run `33499229682` 和四项正式资产；草稿 Release 已包含安装包、`latest.yml` 和 SHA256 清单，缺少的 blockmap 从同一成功 workflow 的 Actions artifact 补齐，并发布为 Latest。
- 当前结果：正式安装包大小 `102966419` bytes，SHA256 `ABE16CAE18D21B872403B0D77A3659DAB8095473A7F5C5FC2741CCE582D7C163`；blockmap 大小 `108399` bytes；`latest.yml` 大小 `359` bytes，版本、路径、大小和 SHA512 与安装包一致；`SHA256SUMS.txt` 大小 `99` bytes。
- 验证方式：两个正式 GitHub Actions workflow 均成功；安装包实算 SHA256 与 GitHub asset digest、`SHA256SUMS.txt`、匿名重新下载结果四方一致；安装包产品名 / 版本为 `Codex Companion / 0.5.2` 且 Authenticode 为 `NotSigned`；Release 页面及 5 个公开资产 / 更新入口匿名 HTTP 访问均返回 `200`。

## [2026-09-01] v0.5.2 release: 发布总览变化显示切换

- 开发原因：`v0.5.2-dev.1` 已完成零分母具体百分比、绝对变化量、顶部切换、本机偏好迁移和 8 状态视觉验收，需要按用户指令直接发布正式版。
- 实现方式：应用版本与官方只读请求的 `clientVersion` 收敛为 `0.5.2`；README、Roadmap、自动升级规划、数据契约、组件映射和 Release notes 同步正式口径；共享核心包继续固定为 `@lifeinhand/codex-usage-core@0.2.0-dev.1`，不修改 session 解析、额度 reset 引擎或当前值统计。
- 当前结果：正式版保留百分比默认值，并允许用户在顶部切换为真实绝对差值；旧配置自动迁移，选择仅保存在本机。开发提交 `cb48e24` 和 CI run `33498506648` 已通过；本地已生成 `0.5.2` Windows NSIS 安装包。
- 验证方式：正式版完整构建、同期/额度/账本/更新器/通知/开机自启/设计/签名政策专项、依赖审计和空白检查全部通过；本地安装包大小 `103192340` bytes，SHA256 `BFFBA322C0EE552F328CDE6D16396DB9EA893795D74CC1FD5B6F36B2803C7E83`，Authenticode 为 `NotSigned`；blockmap `108681` bytes，`latest.yml` `359` bytes且 SHA512 与安装包实算一致，主程序与安装包产品名 / 版本均为 `Codex Companion / 0.5.2`。

## [2026-09-01] v0.5.2-dev.1 feat(overview): 增加变化百分比与数值切换

- 开发原因：上一周期同期为 `0` 时，顶部四卡只显示“新增”，无法看到用户要求的具体变化百分比；同时缺少绝对变化量观察方式。
- 实现方式：新增共享变化格式模块；百分比使用 `(current - previous) / (previous === 0 ? 1 : abs(previous)) * 100`，大于等于 `10,000%` 时用 `万% / 亿%` 紧凑显示并在悬停提示保留完整值；绝对模式使用真实 `current - previous` 并按 Token / 代码追加 `tok / 行`。顶栏中部新增“变化显示 百分比 / 数值”切换，偏好保存到 `overview.comparisonDisplay`，旧设置默认迁移为 `percentage`，切换不触发数据采集。
- 当前结果：自然时间与计费时间的顶部四卡均可切换显示方式；例如 `6,541 / 0` 显示 `+65.4万%` 或 `+6,541 行`，`125,778,327 / 0` 显示 `+125.8亿%` 或 `+1.3亿 tok`，两期均为零显示 `0.0%` 或“持平”。
- 验证方式：`npm run build`、`npm run verify:comparisons`、`npm run verify:overview`、`npm run verify:quota`、`npm run verify:ledger`、`npm run verify:updater`、`npm run verify:notifications`、`npm run verify:startup`、`npm run verify:design`、`npm run verify:signing-policy`、`npm audit --audit-level=low`、`git diff --check` 全部通过；生成并人工检查自然 / 计费 × 百分比 / 数值 × `1360×900` / `1080×720` 共 8 张真实 Electron 截图，顶部双控件保持单行，变化文案和单位无截断。

## [2026-09-01] v0.5.2-dev.1 docs(plan): 规划变化百分比与绝对值切换

- 开发原因：用户希望上一周期同期为 `0` 时按 `1` 计算具体百分比，并在顶部四卡中切换百分比与绝对变化量；当前阶段明确要求先讨论、不修改应用。
- 实现方式：新增正式规划文档，定义零分母公式、超大百分比紧凑格式、绝对差值单位、顶部工具栏切换位置、本机持久化方案、数据不变项、影响文件和实施顺序。
- 当前结果：推荐只替换百分比公式分母，百分比模式显示 `万% / 亿%` 紧凑值并保留完整提示；绝对值模式显示带符号的 Token 或代码行数差值；切换与“时间视角”并列，默认百分比并跨重启记忆。应用源码、package 版本和 Release 均未修改。
- 验证方式：核对 `v0.5.1` live 快照，确认本月 Token `125,778,327 / 上月同期 0`、今日代码 `6,541 / 昨日同期 0`；检查现有顶部工具栏、四卡、`AppPreferences` 和响应式布局结构；执行 `git diff --check` 验证规划文档空白格式。

## [2026-09-01] v0.5.1 docs(release): 记录正式资产验证

- 开发原因：`v0.5.1` 的正式 CI、Windows Package、Release 发布和匿名下载检查已完成，需要把最终远端构建结果写回仓库。
- 实现方式：记录 main CI run `33492001058`、Windows Package run `33492168620` 和四项正式资产；草稿 Release 初始只有 blockmap 与 SHA256 清单，因此从同一成功 workflow 的 Actions artifact 取回安装包和 `latest.yml`，先确认 artifact blockmap 与草稿 Release digest 一致，再补齐缺失资产并发布为 Latest。
- 当前结果：`v0.5.1` 已发布为 latest Release；正式安装包大小 `102964660` bytes，SHA256 `309D5C6A80A8CC858266DF58665B3E88DD9AE5B235256AF2BEBA676B54B40220`；blockmap 大小 `108430` bytes；`latest.yml` 大小 `359` bytes，版本、路径、大小和 SHA512 与安装包一致；`SHA256SUMS.txt` 大小 `99` bytes。
- 验证方式：两个正式 GitHub Actions workflow 均成功；安装包实算 SHA256 与 GitHub asset digest、`SHA256SUMS.txt`、匿名重新下载结果四方一致；Release 页面、安装包、blockmap、tag `latest.yml`、`SHA256SUMS.txt` 和 `/releases/latest/download/latest.yml` 匿名 HTTP 访问均返回 `200`。

## [2026-09-01] v0.5.1 release: 发布总览上一周期同期对比修复

- 开发原因：`v0.5.1-dev.1` 已完成同进度比较边界、昨日 Git 同期、用户可见文案和 CI 门禁，需要发布给现有 `v0.5.0` 用户。
- 实现方式：应用版本与两个官方只读请求的 `clientVersion` 从 `0.5.1-dev.1` 收敛为 `0.5.1`；README、Roadmap、自动升级规划、数据契约、组件映射和 Release notes 同步正式版口径；核心包继续固定为 `@lifeinhand/codex-usage-core@0.2.0-dev.1`，不修改 session 解析、额度 reset 引擎或当前周期统计。
- 当前结果：正式版资料已收敛；顶部变化百分比按上一周期同期计算，短月按上一周期末封顶，当前周期绝对 Token、额度余量和 reset 证据不变；本地安装包大小 `103165583` bytes，SHA256 `4736D7FCE4A218E5BF13AC73C9C446803E1FF3A04AE8BE5C143103264C774935`，Authenticode 为 `NotSigned`；应用主程序与安装包产品版本均为 `0.5.1`。正式 tag 继续由 GitHub Actions 生成唯一 Release 资产。
- 验证方式：开发提交 CI run `33491602236` 已通过全量构建、更新器、通知、同期边界、开机自启、签名政策和空白门禁；正式版本执行全量构建、同期/额度/账本/更新器/通知/开机自启/设计 token/签名政策专项、零漏洞审计、Windows NSIS 打包与 `git diff --check`；正式 CI、Windows Package、Release 资产和匿名下载结果在发布后记录。

## [2026-09-01] v0.5.1-dev.1 fix(overview): 将顶部变化值改为上一周期同期

- 开发原因：总览页当前日、周和月只累计到快照时刻，却使用完整上一周期作为变化百分比分母，导致周期前半段大多数指标系统性显示下降，无法表达真实趋势。
- 实现方式：新增同进度边界函数，以上一周期起点加当前周期已过时长计算比较终点，并封顶到上一周期末；`overview.previous.yesterday / naturalWeek / month / fiveHour / weekLimit / billingMonth` 改为同期 Token 区间；昨日 Git 改动只采集 `00:00` 到昨日同一时间进度；顶部文案改为“昨日同期 / 上周同期 / 上月同期 / 上个额度周同期 / 上个计费月同期”。
- 实现方式：新增 `verify:comparisons`，覆盖日同期、周同期、短月封顶和负进度保护；CI 增加该门禁。人工截图时发现自然时间截图参数未显式写入路由，顺带修正 `CODEX_COMPANION_OVERVIEW_MODE=natural` 的截图入口，确保自然 / 计费四张证据不再重复截取计费视角。
- 当前结果：例如周三 `10:15` 查看时，本周一至周三 `10:15` 只对比上周一至上周三 `10:15`；`3 月 31 日` 对比 2 月时会封顶到 2 月周期末。`2026-09-01T09:18Z` live 快照中，上周同期结束于 `2026-08-25T09:18Z`，上个额度周同期也结束于 `2026-08-25T09:18Z`，与当前时间进度一致。
- 验证方式：执行 `npm run build`、`npm run verify:comparisons`、`npm run verify:overview`、`npm run verify:quota` 和 `npm run verify:ledger`；重新生成并人工检查自然 / 计费视角各 `1360×900`、`1080×720` 截图，确认“同期”文案无截断或重叠。Electron 截图期间仍有本机 GPU cache 权限告警，但四张目标文件均成功生成并通过页面验收。

## [2026-08-31] v0.5.0 docs(release): 记录正式资产验证

- 开发原因：`v0.5.0` 的正式 CI、Windows Package、Release 发布和匿名下载检查已完成，需要把最终远端构建结果写回仓库。
- 实现方式：记录 main CI run `33387216757`、Windows Package run `33387341753` 和四项正式资产；草稿 Release 初始只有 blockmap 与 SHA256 清单，因此从同一成功 workflow 的 Actions artifact 取回安装包和 `latest.yml`，先确认 artifact blockmap 与草稿 Release digest 一致，再补齐缺失资产并发布为 Latest。
- 当前结果：`v0.5.0` 已发布为 latest Release；正式安装包大小 `102964293` bytes，SHA256 `794D1A47651937526D056EA9DEE68A1AB81F27018711C63AC21E9EC78E43CCFB`；blockmap 大小 `108549` bytes；`latest.yml` 大小 `359` bytes，版本、路径、大小和 SHA512 与安装包一致；`SHA256SUMS.txt` 大小 `99` bytes。
- 验证方式：两个正式 GitHub Actions workflow 均成功；安装包实算 SHA256 与 GitHub asset digest、`SHA256SUMS.txt`、匿名重新下载结果四方一致；Release 页面、安装包、blockmap、tag `latest.yml`、`SHA256SUMS.txt` 和 `/releases/latest/download/latest.yml` 匿名 HTTP 访问均返回 `200`。

## [2026-08-31] v0.5.0 release: 发布可配置的 Windows 开机自启

- 开发原因：`v0.5.0-dev.1` 已完成开机自启设置、Windows 登录启动项同步、旧配置迁移和设置页交互，需要发布给现有 `v0.4.6` 用户。
- 实现方式：应用版本与两个官方读取 `clientVersion` 从 `0.5.0-dev.1` 收敛为 `0.5.0`；README、Roadmap、自动升级规划、数据契约、组件映射和 Release notes 同步正式版口径；CI 增加 `npm run verify:startup`；发布前审计发现 5 类高危传递依赖公告后，将 `brace-expansion / fast-uri / js-yaml / nanoid / undici` 更新到修复版本并重新生成 npm 10 lockfile；正式 tag 继续由 GitHub Actions 生成唯一 Release 资产。
- 当前结果：`v0.5.0` 正式资料已收敛；开机自启默认关闭，仅 Windows 正式安装版可配置，旧用户升级后不会被自动启用；稳定版更新源、自动下载、用户确认安装和未签名边界均未改变。本地安装包大小 `103157875` bytes，SHA256 `72B9C231EB25F8C351C60711B66E903BD5C6D96187145492D190178B0C015201`，Authenticode 为 `NotSigned`；应用主程序与安装包的产品名和产品版本均为 `Codex Companion / 0.5.0`。
- 验证方式：执行 npm 10 `npm ci --dry-run`、全量构建、开机自启/更新器/通知/设计 token/签名政策专项、`npm audit --audit-level=low`、Windows NSIS 打包和 `git diff --check`；正式 CI、Windows Package、Release 资产和匿名下载结果在发布后记录。

## [2026-08-31] v0.5.0-dev.1 feat(startup): 增加可配置的 Windows 开机自启

- 开发原因：用户需要 Codex Companion 随 Windows 登录自动启动，并能在应用内自行启用或关闭。
- 实现方式：在 `AppPreferences` 增加 `startup.launchAtLogin`，默认值为 `false`，旧版 `settings.json` 读取时自动补齐；主进程使用 Electron 登录启动项 API 即时注册或移除开机项，并在每次应用启动时按本地偏好校准；设置保存按“系统状态更新成功后再持久化”执行，本地写入失败时尝试回滚系统状态；仅 Windows 正式安装版开放，开发模式不注册 `electron.exe`；设置页新增“应用启动”卡片，分别展示偏好开关、系统实际状态和不可用原因。
- 当前结果：用户可在设置页配置开机自启；默认不自启，启用后下次登录 Windows 自动启动，关闭后从登录启动项移除；该配置只保存在本机 `userData/settings.json` 和 Windows 登录启动项中，不引入新网络请求。
- 验证方式：执行 `npm run verify:startup`，覆盖默认关闭、旧配置迁移、Windows 安装版启停和开发模式门禁；执行 `npm run verify:updater`、`npm run verify:notifications`、`npm run verify:design` 回归既有设置迁移、通知和设计 token；执行 `npm run build` 验证 lint、TypeScript、渲染端打包和主进程编译；生成并人工查看 `local_dev_work/settings-startup-v0.5.0-dev.1.png`，确认新卡片状态、文案和布局；执行 `git diff --check` 检查空白问题。

## [2026-07-31] v0.4.6 docs(release): 记录正式资产验证

- 开发原因：`v0.4.6` 的正式 CI、Windows Package、Release 发布和匿名下载检查已完成，需要把最终远端构建结果写回仓库。
- 实现方式：记录 main CI run `30610372017`、Windows Package run `30610454292`、正式安装包和更新元数据；electron-builder 的草稿 Release 只上传 blockmap 与 SHA256，因此从同一成功 workflow 的 Actions artifact 取回安装包和 `latest.yml`，先确认 artifact blockmap、SHA256 文件与 Release digest 一致，再补齐缺失资产。
- 当前结果：`v0.4.6` 已发布为 latest Release；正式安装包大小 `102962546` bytes，SHA256 `E78D86C7FD93BF16219494EC24E3E94E7E8F3F9160DBC8A07E6CC373EAD4658B`；blockmap 大小 `108357` bytes；`latest.yml` 大小 `359` bytes，版本、路径、大小和 SHA512 与安装包一致；`SHA256SUMS.txt` 大小 `99` bytes。
- 验证方式：两个正式 GitHub Actions workflow 均成功；安装包实算 SHA256 与 GitHub asset digest、`SHA256SUMS.txt` 三方一致，SHA512 与 `latest.yml` 一致；Release 页面、安装包、blockmap、tag `latest.yml`、`SHA256SUMS.txt` 和 `/releases/latest/download/latest.yml` 匿名 HTTP 访问均返回 `200`。

## [2026-07-31] v0.4.6 release: 发布官方 Usage 当前额度采集

- 开发原因：`v0.4.6-dev.1` 已完成官方 Usage 当前额度、session 回退和自适应窗口接入，需要发布给现有 `v0.4.5` 用户；发布前 GitHub CI 暴露 npm 11 生成的 lockfile 缺少 npm 10 所需可选依赖条目。
- 实现方式：应用版本与两个官方读取 clientVersion 从 `0.4.6-dev.1` 收敛为 `0.4.6`；README、Roadmap、自动升级规划、数据契约、组件映射和 Release notes 同步正式版口径；使用 npm `10.9.4` 重新生成 lockfile，补齐 `@emnapi/core / @emnapi/runtime`，保持远程核心包固定为 `v0.2.0-dev.1`。
- 当前结果：正式版发布资料已收敛；当前额度继续执行官方 Usage 优先、本地 session 回退，官方缺少 5H 时保持未观测。本地安装包大小 `103151447` bytes，SHA256 `80A78B88CAAADE48B19640491B9EFC938986D45E4333B596B318460653817F70`，Authenticode 为 `NotSigned`；正式 tag 由 GitHub Actions 生成唯一 Release 资产。
- 验证方式：执行 npm 10 `npm ci --dry-run`、`npm run build`、额度/更新器/通知/签名政策专项校验、`npm audit --audit-level=low`、`npm run package:win` 与 `git diff --check`；正式 CI、Windows Package、Release 资产和匿名下载结果在发布后记录。

## [2026-07-31] v0.4.6-dev.1 fix(usage): 接入官方 Usage 当前额度并保留本地回退

- 开发原因：Codex 官方额度窗口会动态恢复或缺失；仅依赖 session JSONL 的 `rate_limits` 会受近期是否产生新会话记录影响，导致官方界面已经恢复的当前额度无法及时显示。
- 实现方式：升级远程核心包到 `@lifeinhand/codex-usage-core@0.2.0-dev.1`；主进程优先读取 `https://chatgpt.com/backend-api/wham/usage`，按 `limit_window_seconds / 60` 自适应识别 `300` 分钟 5H 与 `10080` 分钟周窗口；请求失败时继续使用本地 session 快照。访问令牌与账号 ID 只在主进程内存中用于官方鉴权，不持久化、不发送到 renderer、不记录日志。
- 当前结果：官方返回 5H 后应用可在下一次刷新自动显示；官方缺少该窗口时继续明确显示未观测，不使用过期缓存或周窗口补位。当前实测官方 Usage 与 Codex 桌面端均只返回/显示周窗口，周额度为已用 `13%`、剩余 `87%`。
- 验证方式：核心包 fixture 覆盖 `18000 秒 -> 300 分钟` 与 `604800 秒 -> 10080 分钟` 映射；使用本机 Codex 登录态只读请求官方 Usage 成功；执行 `npm run typecheck`、`npm run lint`、`npm run build` 与 `npm run verify:quota`。

## [2026-07-28] v0.4.5 docs(release): 记录正式资产验证

- 开发原因：`v0.4.5` 的正式 CI、Windows Package、Release 发布和匿名下载检查已完成，需要把最终远端构建结果写回仓库。
- 实现方式：记录 CI run `30365661489`、Windows Package run `30365654231`、正式安装包与更新元数据；electron-builder 的草稿 Release 只上传 blockmap，因此从同一成功 workflow 的 Actions artifact 取回安装包和 `latest.yml`，先确认 artifact blockmap SHA256 与 Release digest 一致，再核对安装包 SHA256、清单和元数据后补齐缺失资产。
- 当前结果：`v0.4.5` 已发布为 latest Release；正式安装包大小 `102651361` bytes，SHA256 `D6517CE5BFA79A328F65299D0E2407292335B04227E5661AEB7DE807B0CDD14C`；blockmap 大小 `108043` bytes；`latest.yml` 大小 `359` bytes，版本、路径、大小和 SHA512 与安装包一致；`SHA256SUMS.txt` 大小 `99` bytes。
- 验证方式：两个正式 GitHub Actions workflow 均成功；安装包实算 SHA256 与 GitHub asset digest、`SHA256SUMS.txt` 三方一致；Release 页面、安装包、blockmap、tag `latest.yml`、`SHA256SUMS.txt` 和 `/releases/latest/download/latest.yml` 匿名 HTTP 访问均返回 `200`。

## [2026-07-28] v0.4.5 release: 发布自动下载补强与界面精简

- 开发原因：`v0.4.5-dev.1` 已确认自动检查和自动下载的生产链路，并补齐开关开启后的即时下载行为，需要发布给现有 `v0.4.4` 安装用户。
- 实现方式：应用版本与 app-server `clientVersion` 从 `0.4.5-dev.1` 收敛为 `0.4.5`；README、Roadmap、数据合同、组件映射、自动升级规划和 Release notes 同步正式版口径；正式 tag 继续由 GitHub Actions 生成唯一 Release 资产。
- 当前结果：正式 Windows NSIS 安装版在自动检查开启时按启动约 `15s` 和每 `6h` 调度检查；符合门禁的新版本会自动下载，已发现版本后再打开自动下载也立即开始；更新界面保留状态和操作，移除重复说明小字。
- 验证方式：正式收敛前已通过全量构建、更新器专项、设计 token、签名政策、零漏洞审计、Windows NSIS 打包与 `1360×900` 设置页截图检查；正式版本再次执行相同验证。本地正式安装包大小 `102759963` bytes，SHA256 `5C8FEDAB41481C55F52CA9971D8B49922F7D1FD6CEE466B0C0092A03E132CA16`，Authenticode 为 `NotSigned`，同时生成 `108383` bytes blockmap 和版本、路径、大小、SHA512 完整的 `359` bytes `latest.yml`。
- 遗留问题：安装包仍未签名，Windows SmartScreen 或企业策略可能拦截；普通退出不会安装，仍需用户点击“重启并安装”。

## [2026-07-28] v0.4.5-dev.1 fix: 补强自动下载并精简更新说明

- 开发原因：用户询问自动检查和自动下载是否真实执行，并确认当前更新交互已足够清晰，不再需要解释性小字。
- 实现方式：复核 `UpdateService` 的正式安装版门禁、启动 `15s` 延迟检查、`6h` 周期检查和 `update-available -> downloadUpdate()` 路径；抽取自动下载判定函数，统一校验 `canAutoInstall=true`、`autoDownload=true`、存在可用版本且未忽略该版本；在已经处于 `available` 时开启自动下载，立即承接下载。移除设置卡片标题说明、两个开关说明、未签名说明段、全局更新提示副文案和更新详情安装说明，保留版本、状态、进度、错误、Release notes 与操作按钮。
- 当前结果：自动检查与自动下载在 Windows packaged NSIS、非便携形态下真实执行；开发模式、便携版和其他平台仍输出 `unsupported`。更新界面信息层级更精简，运行风险和未签名边界继续由 README、Release notes 与系统提示承载。
- 验证方式：`npm run build`、`npm run verify:updater`、`npm run verify:design`、`npm run verify:signing-policy`、`npm audit --audit-level=low` 和 `git diff --check` 通过，审计为 `0` 个漏洞；专项校验覆盖允许自动下载、关闭自动下载、忽略当前版本和不支持自动安装四种判定分支。开发态设置页 `1360×900` 截图确认更新卡片无多余说明且无布局溢出；`npm run package:win` 生成 `102759958` bytes 安装包，SHA256 `EBA3B5B79777AE0932FAC2BF45889ED52A0266E117A95184DD3E92747EC0B5C1`，Authenticode 为 `NotSigned`，同时生成 `108038` bytes blockmap 和版本、路径、大小、SHA512 完整的 `377` bytes `latest.yml`。

## [2026-07-28] v0.4.4 docs(release): 记录正式资产验证

- 开发原因：`v0.4.4` 的正式 CI、Windows Package、Release 发布和匿名下载检查已完成，需要把最终远端构建结果写回仓库。
- 实现方式：记录 CI run `30353771174`、Windows Package run `30353774344`、正式安装包与更新元数据；electron-builder 的 draft Release 只出现 blockmap，安装包与 `latest.yml` 仅存在于同一成功 workflow 的 Actions artifact，因此先用 artifact blockmap SHA256 与 Release blockmap digest 确认同源，再核对安装包与 `SHA256SUMS.txt` 后补齐缺失资产。
- 当前结果：`v0.4.4` 已发布为 latest Release；正式安装包大小 `102651500` bytes，SHA256 `576A697EBCEF3DE86842BE649D383FCB2781AAE0449B4662EDF186A515921D9A`；blockmap 大小 `107918` bytes；`latest.yml` 大小 `359` bytes，版本、路径、大小和 SHA512 与安装包一致；`SHA256SUMS.txt` 大小 `99` bytes。
- 验证方式：两个正式 GitHub Actions workflow 均成功；安装包实算 SHA256 与 GitHub asset digest、`SHA256SUMS.txt` 三方一致；Release 页面、安装包、blockmap、tag `latest.yml`、`SHA256SUMS.txt` 和 `/releases/latest/download/latest.yml` 匿名 HTTP 访问均返回 `200`。

## [2026-07-28] v0.4.4 release: 发布升级与通知交互修复

- 开发原因：`v0.4.4-dev.1` 已修复真实升级时前台命令行窗口持续显示和单条通知无法直达对应详情的问题，需要尽快发布补丁版。
- 实现方式：应用版本与 app-server `clientVersion` 从 `0.4.4-dev.1` 收敛为 `0.4.4`；README、Roadmap、数据合同、组件映射、自动升级规划和 Release notes 同步正式版口径；正式 tag 继续由 GitHub Actions 构建唯一 Release 资产。
- 当前结果：`v0.4.4` 起后续自动升级使用无控制台 VBScript 启动器；通知深链接保留目标 key 并无重载定位对应详情；本地正式安装包大小 `102745114` bytes，SHA256 `05E4F31CDC6901606DCBD6873C42C02073C7B15A19D7D405F245EC9365FFFBE2`，Authenticode 为 `NotSigned`。
- 验证方式：正式收敛前已通过全量构建、隐藏 helper 实际进程 smoke、通知跳转专项和真实历史截图、签名政策、零漏洞审计、Windows NSIS 打包与空白检查；`v0.4.4` 再次执行相同验证通过，生成 `108401` bytes blockmap 和版本、路径、大小、SHA512 完整的 `359` bytes `latest.yml`；开发提交 CI run `30353622218` 通过。
- 遗留问题：从 `v0.4.3` 安装本版本时仍由旧版代码发起 helper，因此该次升级仍可能显示一次 PowerShell 窗口；升级到 `v0.4.4` 后才对后续版本生效。

## [2026-07-28] v0.4.4-dev.1 fix: 隐藏升级窗口并直达通知详情

- 开发原因：用户通过 `v0.4.3` 真实升级发现 PowerShell 命令行窗口会持续置于前台直到安装完成；点击 Windows 系统通知或顶部单条通知后只发生主页重载，没有定位到对应通知详情。
- 实现方式：计划任务从直接执行 `powershell.exe` 改为执行无控制台的 `wscript.exe //B //NoLogo`；新增 UTF-16 VBScript 启动器，以 `WScript.Shell.Run(command, 0, True)` 隐藏运行并同步等待 PowerShell worker，保留计划任务存活、handoff 和自删除语义。通知 IPC 新增 `notifications:open`，主进程按 key 构造 `#/notifications?notification=<key>`；已加载主窗口通过 `app:navigate` 只更新 hash，不再 `loadURL` 重载 renderer；通知页从查询参数定位目标分页并选中详情。
- 当前结果：升级 helper 不再创建可见 PowerShell 控制台；Windows 系统通知和顶部单条“查看详情”均携带通知 key 进入对应详情，通知页内“查看关联页面”继续按业务 page 跳转；应用和 app-server 客户端版本更新为 `0.4.4-dev.1`。
- 验证方式：`npm run build`、`npm run verify:notifications`、`npm run verify:updater`、`npm run verify:signing-policy`、`npm audit --audit-level=low` 和 `git diff --check` 通过，审计为 `0` 个漏洞；更新器专项用真实 `wscript.exe` 执行生成的 VBScript 与 PowerShell smoke，子进程 `MainWindowHandle=0`；通知页用本机第 `13` 条历史通知深链接截图，确认落在第 `2 / 2` 页并选中对应右侧详情；`npm run package:win` 生成 `102739390` bytes 安装包，SHA256 `7B8642055BFABD6891D1CC22D0BE5C8D61B1C296F9CF41826D38B28FB92C234F`，Authenticode 为 `NotSigned`。

## [2026-07-28] v0.4.3 docs(release): 记录正式资产验证

- 开发原因：`v0.4.3` 的正式 CI、Windows Package、Release 发布和匿名下载检查已经完成，需要把最终远端构建结果写回仓库。
- 实现方式：记录 CI run `30351709925`、Windows Package run `30351712649`、正式安装包与更新元数据；electron-builder 未把 blockmap 上传到 draft Release 时，只从同一成功 workflow 的 Actions artifact 取回 blockmap，核对安装包哈希与 Release digest 一致后补入 Release。
- 当前结果：`v0.4.3` 已发布为 latest Release；正式安装包大小 `102650354` bytes，SHA256 `3D1DB124F2CAD3FB601286385FAE123026831F5E56401F754F19A0CEAB840F2F`；blockmap 大小 `108119` bytes；`latest.yml` 大小 `359` bytes，版本、路径、大小和 SHA512 与安装包一致；`SHA256SUMS.txt` 大小 `99` bytes。
- 验证方式：两个正式 GitHub Actions workflow 均成功；安装包实算 SHA256 与 GitHub asset digest、`SHA256SUMS.txt` 三方一致；Release 页面、安装包、blockmap、tag `latest.yml`、`SHA256SUMS.txt` 和 `/releases/latest/download/latest.yml` 匿名 HTTP 访问均返回 `200`。
- 遗留问题：真实 `v0.4.2 → v0.4.3` helper 升级闭环仍需在已安装旧版环境中验收。

## [2026-07-28] v0.4.3 release: 发布系统通知跳转修复

- 开发原因：`v0.4.3-dev.1` 已修复 Windows 系统通知无法可靠进入通知页的问题，用户要求修复完成后直接发布版本。
- 实现方式：应用版本与 app-server `clientVersion` 从 `0.4.3-dev.1` 收敛为 `0.4.3`；README、Roadmap、数据合同、组件映射、自动升级规划和 Release notes 同步正式版口径；`v0.4.3` 同时作为首个供已安装 `v0.4.2` 使用外部 helper 升级的连续稳定版。
- 当前结果：Windows 系统通知点击会进入通知页，通知详情仍可继续打开关联业务页面；本地正式安装包大小 `102726983` bytes，SHA256 `ADD43B3018D10F7D6D9C6660D74EB9E76DF4E0B562006B6173919335456EF43A`，Authenticode 为 `NotSigned`；正式 tag 由 GitHub Actions 构建唯一 Release 资产。
- 验证方式：正式收敛前已通过全量构建、通知跳转专项、更新器专项、签名政策、零漏洞审计、Windows NSIS 打包和空白检查；`v0.4.3` 再次执行相同验证通过，生成 `108111` bytes blockmap 和版本、路径、大小、SHA512 完整的 `359` bytes `latest.yml`；开发提交 CI run `30351563693` 通过。
- 遗留问题：真实 `v0.4.2 → v0.4.3` helper 升级闭环需在已安装旧版环境中验收。

## [2026-07-28] v0.4.3-dev.1 fix(notifications): 修复系统通知跳转

- 开发原因：Windows 系统通知点击后没有进入独立通知页；现有回调使用通知记录的关联业务页面，并且 `Notification` 实例只保存在循环局部变量中，后台等待点击期间缺少明确保活。
- 实现方式：新增固定系统通知点击目标 `SYSTEM_NOTIFICATION_CLICK_PAGE=notifications`；主进程用通知 key 保存活动 `Notification` 实例，在点击、关闭或失败后释放；点击事件统一调用 `openPage("notifications")`，继续由通知页详情中的“查看关联页面”使用记录自身的 `page`；新增 `verify:notifications` 并接入 CI，校验目标路由、对象保活和旧错误回调不存在。
- 当前结果：点击 Windows 系统通知会恢复最小化窗口或显示隐藏窗口、聚焦主窗口并进入独立通知页；顶部铃铛和通知页中的关联页面入口行为不变；应用和 app-server 客户端版本更新为 `0.4.3-dev.1`。
- 验证方式：`npm run build`、`npm run verify:notifications`、`npm run verify:updater`、`npm run verify:signing-policy`、`npm audit --audit-level=low` 和 `git diff --check` 通过，依赖审计为 `0` 个漏洞；`npm run package:win` 生成 `Codex.Companion.Setup.0.4.3-dev.1.exe`，大小 `102726377` bytes，SHA256 `870648ADAC761164F87DBCA649AD7920E013F070BF029256995E492786C17CC3`，安装包仍未签名。

## [2026-07-28] v0.4.2 docs(release): 记录正式资产验证

- 开发原因：`v0.4.2` 的正式 tag workflow、Release 发布和匿名下载检查已经完成，需要把最终构建结果写回仓库，替换发布时的待验证状态。
- 实现方式：记录 CI run `30344390143`、Windows Package run `30344392312`、正式安装包与更新元数据；electron-builder 未把 blockmap 上传到 draft Release 时，只从同一成功 workflow 的 Actions artifact 取回对应 blockmap，核对安装包哈希后补入 Release。
- 当前结果：`v0.4.2` 已发布为 latest Release；正式安装包大小 `102650328` bytes，SHA256 `739BAC6C7829566F8196252A1B4A7DDCDAFA4441B502B3175669042EA76853FF`；blockmap 大小 `108025` bytes；`latest.yml` 大小 `359` bytes，版本、路径、大小和 SHA512 与安装包一致；`SHA256SUMS.txt` 大小 `99` bytes。
- 验证方式：两个 GitHub Actions workflow 均成功；安装包实算 SHA256 与 GitHub asset digest、`SHA256SUMS.txt` 三方一致；Release 页面、安装包、blockmap、`latest.yml`、`SHA256SUMS.txt` 和 `/releases/latest/download/latest.yml` 匿名 HTTP 访问均返回 `200`。
- 遗留问题：新 helper 的真实连续版本升级闭环仍需在发布下一稳定版后，以已安装 `v0.4.2` 为旧版验证。

## [2026-07-28] v0.4.2 fix(ci): 补齐 npm 10 可选 peer lockfile

- 开发原因：`v0.4.2-dev.1` 的 GitHub CI 在 Windows runner 的 npm `10.9.8` 上执行 `npm ci` 时，报告 lockfile 缺少 `@emnapi/core@1.11.3` 与 `@emnapi/runtime@1.11.3`；本机 npm 11 的 lockfile 生成结果省略了这两个可选 peer。lockfile 修复后的 runner 又把临时目录 8.3 短路径 `RUNNER~1` 规范化为长路径 `runneradmin`，暴露 updater 测试错误地比较原始路径字符串。
- 实现方式：使用与 CI 一致的 npm `10.9.8` 重新生成 lockfile，显式保留两个 `@emnapi` 可选 peer 及其 `wasi-threads` 依赖，并把 npm 自动规范化为 SSH 的共享核心包 resolved URL 恢复为公开 HTTPS；安装包路径断言改为比较双方 `realpath`，继续验证真实路径 confinement，不依赖短路径表示。
- 当前结果：lockfile 同时满足 npm 10 Windows CI、公开匿名核心包读取和 npm 安全审计要求；失败的首次 tag workflow 在发布资产前取消，`v0.4.2` tag 改由包含本修复的提交重新触发。
- 验证方式：使用 npm `10.9.8` 执行匿名 `npm ci`，再执行构建、更新器专项、零漏洞审计和空白检查。

## [2026-07-28] v0.4.2 release: 发布外部安装 helper 正式版

- 开发原因：`v0.4.2-dev.1` 已完成 LarkSync 式外部安装交接、计划任务 breakaway、安全门禁和 Windows 打包验证，需要发布可供现有用户安装的稳定版，作为后续连续版本真实自动升级验收起点。
- 实现方式：应用版本与 app-server `clientVersion` 从 `0.4.2-dev.1` 收敛为 `0.4.2`；README、Roadmap、数据合同、组件映射、自动升级规划和 Release notes 同步正式版、旧版引导与下一连续版本验收口径；正式 tag 继续由 GitHub Actions 构建唯一 Release 资产。
- 当前结果：`v0.4.2` 成为首个内置外部安装 helper 的正式版；`v0.4.1` 用户仍由旧逻辑尝试本次升级，失败时需要手动安装一次，之后更高稳定版才使用新 helper。本地稳定版安装包大小 `102726036` bytes，SHA256 `FBA1F6FF3DBC4B7382E23A0211C3A17EE3EFC2B4B372A29B7B5C59BD3F7A44FC`，Authenticode 为 `NotSigned`。
- 验证方式：正式收敛前的 `v0.4.2-dev.1` 已通过匿名 `npm ci`、全量构建、Windows NSIS 打包、更新器与签名政策专项、计划任务 smoke test、零漏洞审计和空白检查；`v0.4.2` 再次执行相同全量构建、NSIS 打包、专项校验、审计和空白检查通过；正式 tag 资产由 GitHub Actions 复验。
- 遗留问题：真实 helper 升级闭环需由 `v0.4.2` 升级到下一稳定版验证。

## [2026-07-28] v0.4.2-dev.1 feat(updater): 改用 LarkSync 式外部安装交接

- 开发原因：SignPath Foundation 申请未取得签名项目配置；用户要求不再等待签名，改用 LarkSync 已验证的“主程序退出后由外部 helper 安装”方式继续自动升级。
- 实现方式：保留 `electron-updater` 的固定 GitHub stable feed、版本比较、`latest.yml` SHA512 校验、断点缓存和下载进度；监听 `update-downloaded.downloadedFile`，用户点击“重启并安装”后验证真实路径位于 `LOCALAPPDATA/codex-companion-updater`、文件名精确匹配 `Codex.Companion.Setup.<availableVersion>.exe`，再生成 UTF-8 BOM PowerShell worker，通过当前用户的临时 Windows 计划任务启动，避免应用所在 Job 在退出时连带回收 helper。
- 安装交接：任务创建后立即触发，主程序必须观察到同一 `requestId` 的首个 helper 状态才退出；helper 最多等待旧主进程 `120s`，随后以 `--updated /S --force-run` 运行 NSIS，并在结束时删除临时计划任务。本机交接状态使用 `helper_started / parent_timeout / installer_started / launch_failed / install_succeeded / install_failed`，失败时下次启动只向 renderer 返回脱敏中文错误，不暴露安装路径、脚本或日志。
- 安全边界：renderer 仍不能指定 feed、下载 URL、安装路径或参数；安装动作必须由用户确认；普通退出不安装；安装包仍为 `NotSigned`，SHA512 只能证明文件与同一 Release 元数据一致，不能替代发布者身份。
- 依赖安全：`npm audit` 新发现 builder 工具链、redirect 凭据处理、PostCSS、tar 和 `brace-expansion` 公告；在现有声明范围内把 `electron-builder` 锁定结果更新到 `26.15.3`，并用 `overrides.brace-expansion=5.0.8` 修复剩余传递依赖，没有执行 `--force` 或跨主版本降级；核心包 lockfile 继续使用公开 HTTPS Git URL。
- 当前结果：应用和 app-server 客户端版本更新为 `0.4.2-dev.1`；设置卡、全局提示、确认弹层、README、安全政策、签名政策、Roadmap、数据合同、组件映射和正式规划已同步外部 helper 口径。已安装 `v0.4.1` 仍包含旧交接逻辑，首次切换到 helper 正式版时可能需要手动安装一次。
- 验证方式：匿名 `npm ci`、`npm run build`、`npm run verify:updater`、`npm run verify:signing-policy`、`npm audit --audit-level=low` 和 `git diff --check` 通过，审计为 `0` 个漏洞；`npm run package:win` 生成 `102725900` bytes 的开发安装包，SHA256 为 `BCE4C5CAA751CA6A1B77D8CADC69DCD9635478D0A92322D2C1792F937F49B417`、Authenticode 为 `NotSigned`，包内 `app-update.yml` 固定公开仓库，`latest.yml` 的版本、大小和 SHA512 完整；计划任务 smoke test 使用受控失败安装器得到 `helper_started → install_failed(exitCode=2)`，并确认临时任务已删除。
- 遗留问题：发布首个 helper 正式版后，还需用下一连续稳定版完成真实“检查 → 下载 → 用户确认 → helper → NSIS → 重启 → 数据保留”验收。

## [2026-07-21] v0.4.1 release: 发布临时未签名自动升级引导版

- 开发原因：`v0.4.1-dev.1` 的 SignPath 准入材料和 `v0.4.1-dev.2` 的临时未签名升级已完成本地与 GitHub CI 验证，用户要求先直接上线自动升级，签名获批后再更新可信 publisher 模式。
- 实现方式：应用版本与 app-server `clientVersion` 从 `0.4.1-dev.2` 收敛为 `0.4.1`；README、Roadmap、数据合同、组件映射、自动升级规划和 Release notes 同步正式版、引导安装与下一连续版本验收口径；正式 tag 继续由 GitHub Actions 构建唯一 Release 资产。
- 当前结果：`v0.4.1` 已发布为 GitHub latest Release，作为首个启用临时未签名自动下载和用户确认安装的正式引导版；正式安装包 `Codex.Companion.Setup.0.4.1.exe` 大小 `105461840` bytes，SHA256 `8E0CEB8D03B7767748D5A3B9412D167AEAFCE5024572D391E35C6A07FDE5E289`。`v0.4.0` 用户仍需手动安装本版一次，后续版本可从本版进入应用内升级流程。SignPath 接入点、签名政策和退出时安装门禁保持不变。
- 验证方式：开发提交 GitHub CI run `29812664970`、正式提交 CI run `29812912877` 和 Windows Release run `29812915888` 通过；本地 `npm run package:win`、更新器/签名政策/额度/账本/设计专项校验、无 credential helper 匿名 lockfile 安装、`npm audit --audit-level=low` 和 `git diff --check` 通过；重新下载 4 个远端资产，安装包实际 SHA256 与 `SHA256SUMS.txt`、GitHub asset digest 一致，`latest.yml` 版本/路径/大小/SHA512 正确，Release 页面、tag 资产和 latest metadata 匿名 HTTP 访问均返回 `200`。
- 遗留问题：安装包仍未签名，Windows SmartScreen 或企业策略可能拦截；首次真实自动升级需要下一稳定版，并以已安装 `v0.4.1` 为旧版完成端到端验收。

## [2026-07-21] v0.4.1-dev.2 feat(updater): 开启临时未签名自动升级

- 开发原因：SignPath Foundation 仍在审核，用户确认先上线自动升级、签名获批后再切换可信发布者校验；已发布的 `v0.4.0` 把自动安装门禁编译为关闭状态，不能通过远端配置补开。
- 实现方式：新增纯函数更新政策层，`UpdateState` 增加 `trustMode / canInstallOnQuit`；Windows packaged NSIS 未签名模式输出 `canAutoInstall=true / canInstallOnQuit=false / trustMode=unsigned-temporary`，允许固定 stable Release 自动下载和用户点击“重启并安装”，无论本机偏好如何都强制关闭 `autoInstallOnAppQuit`。设置卡、更新提示和安装弹层明确展示未签名、SmartScreen 与退出时不安装边界；签名模式继续预留 `TRUSTED_WINDOWS_PUBLISHER` 和 publisher 校验切换点。
- 安全边界：更新源仍固定为 `gooderno1/codex-companion` stable Release；renderer 不能指定 feed、下载 URL 或文件路径；`latest.yml` SHA512 只证明下载文件与同一 Release 元数据一致，不能替代发布者身份签名；临时模式不静默重启、不退出时安装，Releases 与 SHA256 继续作为手动兜底。
- 兼容范围：仅 Windows x64 NSIS 安装版；开发模式、便携版、macOS 和 Linux 仍输出 `unsupported`。`v0.4.0 -> v0.4.1` 仍需手动安装一次，真实自动升级验收从首个启用正式版到下一正式版开始。
- 依赖安全：发布前 `npm audit` 新发现 `axios / brace-expansion / js-yaml / tar / shell-quote` 公告；使用 npm `10.9.8` 在现有声明范围内更新传递依赖，并通过 `overrides.shell-quote=1.10.0` 修复 `concurrently@10.0.3` 固定旧版依赖的问题，没有使用 `--force` 或降级主依赖；保留 CI 所需 `@emnapi/core / @emnapi/runtime` 锁文件条目和核心包公开 HTTPS resolved URL。
- 当前结果：本地生成 `Codex.Companion.Setup.0.4.1-dev.2.exe`（`105462389` bytes，SHA256 `F3CBE67D68077BB5348178475AB6611DB5D1ABDED5E4AA7C85DB7D39CD2D551C`）和应用主程序（SHA256 `8527F4835294CA4695A05F913A73459569560449F234BF0BB77BAC15DF5FB122`）；两者 `ProductName=Codex Companion`、版本 `0.4.1-dev.2`、Authenticode `NotSigned`。packaged 设置页在 `1360×900` 下显示自动下载已开启、未签名风险和退出时不安装，无截断或布局溢出。
- 验证方式：执行 `npm run build`、`npm run package:win`、`npm run verify:updater`、`npm run verify:signing-policy`、`npm run verify:quota`、`npm run verify:ledger`、`npm run verify:design`、`npm audit --audit-level=low` 和 `git diff --check`；构建、NSIS、更新策略三模式断言、签名政策、额度/账本/设计校验通过，依赖审计为 `0` 个漏洞；核对包内 `app-update.yml` 固定 owner/repo/provider/channel，`latest.yml` 包含安装包大小和 SHA512。
- 遗留问题：SignPath Foundation 仍待回复；`v0.4.1` 发布后需要用户手动安装一次，再通过更高版本验证自动下载、用户确认安装、重启启动和本机数据保留。Windows 可能因 SmartScreen 或企业策略阻止未签名安装。

## [2026-07-15] v0.4.1-dev.1 chore(security): 补齐 SignPath Foundation 签名准入材料

- 开发原因：SignPath Foundation 免费开源签名申请已提交，需要在审核期间补齐其公开条件要求的 `Code signing policy`、签名角色、MFA、人工审批、产物范围、文件元数据和 Release 页面入口；现有应用主程序仍保留 Electron 的产品名与 `42.7.0` 版本资源，不符合签名产物元数据约束。
- 实现方式：新增 `CODE_SIGNING_POLICY.md`、`CODEOWNERS`、Release 模板和 `verify:signing-policy`；README、隐私/安全关联文档、贡献说明、PR 模板、自动升级规划和 Release notes 同步政策入口；Windows workflow 在每次构建前校验政策合同，在产物生成后校验安装包与主程序产品名，正式 tag 额外校验产品版本，并自动为 Release 正文补 `Code signing policy` 链接。应用版本与 app-server `clientVersion` 更新为 `0.4.1-dev.1`。
- 元数据规则：签名范围只包括正式 `vX.Y.Z` tag 经 GitHub Actions 自动构建的 `Codex Companion.exe` 与 `Codex.Companion.Setup.<version>.exe`；`ProductName=Codex Companion`；稳定构建的 `ProductVersion / FileVersion=X.Y.Z` 并与 `package.json`、tag 一致；第三方二进制不得使用本项目订阅重新签名；每个签名请求必须人工批准。
- 工具链处理：保留 `signAndEditExecutable=false`，避免旧 `winCodeSign` 压缩包中的 macOS 符号链接在普通 Windows 权限下解压失败；改用 `afterPack` 和项目直接依赖的 `resedit@1.7.2` 在签名前以纯 JavaScript 写入主程序版本资源与应用图标，再由 workflow 对最终产物复核。
- 当前结果：本地生成 `Codex.Companion.Setup.0.4.1-dev.1.exe`；应用主程序与安装包的 `ProductName` 均为 `Codex Companion`，`ProductVersion / FileVersion` 均为 `0.4.1-dev.1`。主程序 SHA256 为 `E0AF8EA3FAA4E812E79C17C218F4FCF0550239D438AED7A23C61F4AA57C3D840`，安装包 SHA256 为 `EE93A4ADF5D1593995AE4AE1DE4359CCBFC4CECE14A1AE8A0BF0EC95812029EA`；两者 Authenticode 仍为 `NotSigned`，不会提前打开自动安装。现有 `v0.4.0` GitHub Release 正文已补 `Code signing policy` 链接并明确该资产仍未签名。
- 验证方式：Node `22.23.1` / npm `10.9.8` 下执行 `npm ci`、`npm run package:win`、`npm run verify:signing-policy`、`npm run verify:updater`、`npm audit --audit-level=low` 和 `git diff --check`；打包、政策合同、更新器合同与空白检查通过，依赖审计为 `0` 个漏洞；使用 PowerShell `VersionInfo` 和 `Get-AuthenticodeSignature` 逐项核对应用主程序与安装包。GitHub CI run `29417686697` 通过；手动 Windows Package run `29417705637` 在 GitHub 托管 runner 上完成打包、产物元数据检查和 Actions artifact 上传。
- 遗留问题：SignPath Foundation 仍在审核申请，尚未提供 organization、project、artifact configuration 等接入标识；因此签名请求、SignPath 人工批准步骤、`publisherName` 和 `TRUSTED_WINDOWS_PUBLISHER` 暂未配置，当前自动下载/安装继续关闭。收到批准后还需接通签名 workflow，并完成 `v0.4.0 ->` 首个签名正式版的端到端升级验收。

## [2026-07-15] v0.4.0 release: 发布首个 updater-enabled 公开正式版

- 开发原因：自动升级第一阶段、公开仓库和 Release 资产链路已经完成，需要发布一个内置 updater 的正式安装版，作为后续更高版本升级验收的可靠起点。
- 实现方式：应用版本与 app-server `clientVersion` 从 `0.4.0-dev.1` 收敛为 `0.4.0`；README、Roadmap、数据合同、组件映射、自动升级规划和 Release notes 同步正式版口径；Windows workflow 使用官方 `actions/*@v7`，tag 构建自动创建 draft Release，并上传安装包、`latest.yml`、blockmap 和 SHA256。
- 当前结果：GitHub Actions 正式生成 `Codex.Companion.Setup.0.4.0.exe`，大小 `105455204` bytes，SHA256 为 `E6881551C43BBC9EBAC86BED22474C5E93BE5A24D6962DC1BD1D85825CCF4C86`；`latest.yml` 固定 `version=0.4.0`、安装包路径、大小和 SHA512，Release 已公开并标记为 latest。
- 验证方式：Node `22.23.1` / npm `10.9.8` 下执行 `npm ci`、`npm run package:win`、`npm run verify:updater`、`npm run verify:quota`、`npm run verify:ledger`、`npm run verify:design`、`npm audit --audit-level=low` 和 `git diff --check`；依赖审计为 `0` 个漏洞；main CI 与 tag 发布 workflow 通过；重新下载远端正式安装包后，计算结果与 `SHA256SUMS.txt` 一致，四个 Release 资产匿名 HTTP 访问均返回 `200`。
- 遗留问题：本机与 GitHub Actions 当前均没有 Windows 代码签名证书或签名 Secret，安装包和应用主程序 Authenticode 均为 `NotSigned`；本版本只自动检查并引导手动安装，不后台下载或执行安装包。完整自动安装需要后续可信签名版本，并以 `v0.4.0` 为旧版完成端到端验收。

## [2026-07-15] v0.4.0-dev.1 feat: 公开仓库并完成 Windows 自动升级第一阶段

- 开发原因：用户要求将仓库公开并正式开发自动升级，实施前先完成包含功能与页面的规划；公开后 GitHub CI 还暴露 `package-lock.json` 缺少 `@emnapi/core / @emnapi/runtime`，需要一起恢复公开项目的可构建状态。
- 实现方式：先扫描当前跟踪文件、敏感文件名和完整 Git 历史中的常见 token、私钥与访问密钥模式，未发现命中，并脱敏 4 份历史文档中的开发机绝对路径；建立 `docs/auto-update-development-plan-2026-07-15.md`；仓库切为 public，补齐 description、homepage、topics、Secret Scanning 和 Push Protection；应用升级到 `0.4.0-dev.1`，引入 `electron-updater@6.8.9`，新增 `UpdateService / updateUtils`、更新状态合同、设置迁移、IPC/preload、设置页更新卡片、全局提示、Release 详情/进度弹层和纯文本 Release notes；Windows workflow 增加 tag/版本校验、draft 发布、更新资产检查与 SHA256 上传；CI 增加 updater 专项校验；公开共享核心仓库 `gooderno1/codex-usage-core`，并把依赖固定为匿名可读取的 HTTPS tag；使用与 GitHub Actions 一致的 Node `22.23.1` / npm `10.9.8` 重建锁文件，补齐 `@emnapi/core@1.11.2` 与 `@emnapi/runtime@1.11.2` 传递依赖条目；CI 与 Windows 发布工作流升级到官方最新 `actions/checkout@v7` 和 `actions/setup-node@v7`，消除旧 Node action runtime 告警。
- 适用范围：Windows x64 NSIS 安装版和 GitHub stable Release；`UpdateState.phase` 覆盖 `idle / checking / up-to-date / available / downloading / downloaded / installing / error / unsupported`；不包含 macOS、Linux、便携版、beta/nightly、多通道、强制更新或静默重启。
- 触发条件：自动检查默认开启，首屏加载后约 `15s` 检查，运行期间每 `6h` 检查；更新状态只由主进程维护；自动下载和安装仅在 packaged Windows NSIS、可信 publisher 门禁与用户设置同时满足时启用。
- 排除条件：当前安装包 Authenticode 为 `NotSigned`，所以 `canAutoInstall=false`，只真实检查 GitHub Release 并打开受控 Releases 地址；`v0.3.9` 没有 updater，不能直接自动升级到 `v0.4.0`；首次自动安装验收需要两个连续的 updater-enabled 版本。
- 当前结果：源码、现有 Releases 和最新 `v0.3.9` 安装包已公开；`v0.4.0-dev.1` 已具备更新检查、状态/错误展示、设置持久化、发布元数据与签名门禁；本地 NSIS 产物为 `Codex.Companion.Setup.0.4.0-dev.1.exe`，同时生成 `latest.yml`、blockmap 和包内 `app-update.yml`，安装包 SHA256 为 `C029B7805DFEA6540A2927077ACFE3424E1757641B3F08FA371C4B531E911830`。
- 验证方式：Node `22.23.1` / npm `10.9.8` 下 `npm ci`、`npm run build`、`npm run verify:updater`、`npm run verify:quota`、`npm run verify:ledger` 和 `npm run verify:design` 通过；禁用本机 Git credential helper 后，仍可通过公开 HTTPS tag 完成 `npm ci`；`npm run package:win`、`npm audit --audit-level=low` 和 `git diff --check` 通过；1360×900 开发态与 packaged 设置页人工截图通过；匿名访问两个仓库与 `v0.3.9` Release 资产返回 HTTP 200；packaged 构建真实请求更新 feed，在旧 Release 缺少 `latest.yml` 时按契约显示 `metadata-missing` 并降级到手动下载。
- 遗留问题：可信 Windows 代码签名尚未接入，自动下载/安装保持关闭；需发布首个 updater-enabled 正式版后，再用更高版本完成检查、下载、签名校验、重启安装和用户数据保留的端到端验收。

## [2026-07-15] v0.3.9 release: 内部正式版

- 开发原因：用户要求把已完成的 Codex 额度窗口契约兼容修复发布为正式版；当前最新 Release 为 `v0.3.8`，需要将 `v0.3.9-dev.1` 收敛发布。
- 实现方式：应用版本与 app-server clientVersion 调整为 `0.3.9`；README、数据契约、组件映射和 Release notes 同步正式版口径；继续固定远程核心包 `@lifeinhand/codex-usage-core@0.1.0-dev.11`；发布前在兼容范围内把打包运行时 Electron 解析到 `42.7.0`，并将 `form-data / undici` 更新到无已知审计漏洞版本。
- 当前结果：已生成 `release/Codex Companion Setup 0.3.9.exe`，SHA256 为 `82EFC0E59E841DD5AC23735EA525DBBBDCEFDD53BB7A2AB0F84DD704DD8A3D98`；GitHub Release 使用 tag `v0.3.9`，资产名为 `Codex.Companion.Setup.0.3.9.exe`。
- 验证方式：`npm run package:win`、live 快照刷新、`npm run verify:quota`、`npm run verify:ledger`、`npm run verify:design`、`npm audit --audit-level=low` 和 `git diff --check` 通过；live 快照为 5H 未观测、周额度来源 primary、余量 `93%`、`450` 条观测、`resetCount=0`。`verify:overview` 依赖开发版本后缀推导截图名，不作为正式版门禁。

## [2026-07-15] v0.3.9-dev.1 fix: 按时长识别 Codex 额度窗口

- 开发原因：当前本机 Codex 已从 `primary=300 / secondary=10080` 切换为 `primary=10080 / secondary=null`；旧映射把 7 天 primary 显示成 5H，并让周额度卡、额度通知和快照校验失去真实数据。
- 实现方式：升级远程核心依赖到 `@lifeinhand/codex-usage-core@0.1.0-dev.11`；采集器使用共享 `classifyCodexQuotaWindowDuration` 在每条历史/当前观测的 primary 与 secondary 中按时长选择业务窗口；`LimitWindow` 新增 `sourceSlot`，语义 key 改为 `fiveHour / weekLimit`；app-server clientVersion 更新为 `0.3.9-dev.1`。
- 适用范围：主额度池 `limit_id=codex` 的 `300` 分钟和 `10080` 分钟窗口；历史周额度可来自 secondary，新版周额度可来自 primary。
- 触发条件：`300±60` 分钟识别为 5H，`10080±60` 分钟识别为周额度；当前存在对应时长窗口时生成周期、余量、模型占比、项目活动和低额度提醒。
- 排除条件：没有 `300` 分钟窗口时不使用 primary 兜底，5H 卡输出 `sourceStatus=unobserved / sourceSlot=null / windowMinutes=null`，且不生成 5H 额度通知；不同 `limitId / limitName` 仍不能混入主额度池。
- 关键字段：`overview.limitWindows[0].key=fiveHour`；`overview.limitWindows[1].key=weekLimit`；`sourceSlot` 记录真实接口槽位；周额度周期继续输出到 `windowPeriods.weekLimit`。
- 验证样例：本机 live app-server 返回 `codex.primary.windowDurationMins=10080 / secondary=null`；刷新后应得到 5H 未观测、周额度 `sourceSlot=primary / windowMinutes=10080`，且 `npm run verify:quota` 通过。
- 当前结果：7 天 primary 不再误显示为 5H，周额度卡与通知恢复真实数据；额度卡会直接展示所用槽位或当前契约未提供 5H 的说明。
- 验证方式：执行 `npm run build`、live 快照刷新、`npm run verify:quota`、`npm run verify:ledger`、`npm run verify:design` 和 `git diff --check`。

## [2026-07-13] v0.3.8 release: 内部正式版

- 开发原因：用户要求把已完成的官方赠送重置到期信息能力发布为最新正式版；当前最新 Release 为 `v0.3.7`，需要将 `v0.3.8-dev.1` 收敛发布。
- 实现方式：应用版本与 app-server clientVersion 调整为 `0.3.8`；README、数据契约、组件映射、banked reset 展示方案和 Release notes 同步正式版口径；继续固定远程核心包 `@lifeinhand/codex-usage-core@0.1.0-dev.10`。
- 当前结果：已生成 `release/Codex Companion Setup 0.3.8.exe`，SHA256 为 `AECA0B0B4C216C983EFE93005C18671D94E3DAB465CDFCDC2A4B1A2E8D91F14B`；GitHub Release 使用 tag `v0.3.8`，资产名为 `Codex.Companion.Setup.0.3.8.exe`。
- 验证方式：`npm run package:win`、`npm run verify:ledger`、`npm run verify:design` 和 `git diff --check` 通过；`npm run verify:quota` 因本机旧运行态快照只有 10080 分钟 primary 且缺少 secondary/quotaEvidence 而失败，已作为独立已知边界记录。

## [2026-07-13] v0.3.8-dev.1 feat: 展示官方赠送重置到期时间

- 开发原因：Codex 官方 app-server 已支持返回 `rateLimitResetCredits.credits[]` 逐笔获取和到期信息，应用不应继续把所有到期时间都展示为本地估算。
- 实现方式：依赖升级到 `@lifeinhand/codex-usage-core@0.1.0-dev.10`；共享快照保存官方明细和覆盖完整性；总览优先显示“官方到期”，详情区区分官方、估算和未知；通知里程碑按 `expiresAt / expiryBasis` 使用官方或估算时间，并在正文中明确来源；app-server clientVersion 更新为 `0.3.8-dev.1`；旧版 baseline 由核心包自动迁移。
- 适用范围：`credits=null` 时完整沿用旧估算；官方明细数小于 `availableCount` 时只覆盖已返回条目，剩余库存仍保留估算/未知状态；总数始终以 `availableCount` 为准。
- 验证样例：核心包脱敏响应 `availableCount=2`、官方明细 1 条时，应用摘要显示 1 条官方到期明细并保留另 1 条回退库存，不把明细数组长度误当可用总数。
- 当前结果：支持新旧 Codex 版本平滑升级；官方到期通知不再使用“预计”口径，估算库存仍保持原提示。
- 验证方式：执行 `npm run build`，lint、TypeScript、renderer 和 main build 均通过；`npm run verify:ledger`、`npm run verify:design`、`git diff --check` 通过。`npm run verify:quota` 读取本机旧 `snapshot.json` 时失败，该运行态快照当前把 10080 分钟窗口放在 primary 且缺少 secondary/quotaEvidence，不是本次 banked reset 字段改动造成；需应用下次 live 刷新后再复验。

## [2026-07-03] v0.3.7 release: 内部正式版

- 开发原因：用户要求将刷新历史返回、设置页通知策略移除、GitHub 授权边界、新用户使用路径和 Git 安装指引收敛为内部正式版。
- 实现方式：将应用版本从 `0.3.7-dev.2` 调整为 `0.3.7`；主进程 app-server clientVersion 改为 `0.3.7`；更新 README、Roadmap、数据契约、组件映射、banked reset 展示方案和 Release notes；本次 release 继续固定远程核心包 `@lifeinhand/codex-usage-core@0.1.0-dev.8`。
- 当前结果：发布资料已更新；`release/Codex Companion Setup 0.3.7.exe` 已生成，SHA256 为 `1D900ABBCA8CEFE26D490AD2864E3412BA97BA987FB44D41C47D1C86F0BFA4E0`；已创建 Git tag `v0.3.7` 和 GitHub Release `https://github.com/gooderno1/codex-companion/releases/tag/v0.3.7`，上传资产名为 `Codex.Companion.Setup.0.3.7.exe`。
- 验证方式：执行 `npm run package:win`，通过图标生成、lint、TypeScript、renderer build、main build 和 Windows NSIS 打包；执行 `npm run verify:quota`，确认当前快照 5H 额度余量 `77%`、周额度余量 `39%`；执行 `npm run verify:ledger` 和 `npm run verify:design` 均通过；执行 `git diff --check`，仅有 Windows 换行提示。

## [2026-07-03] v0.3.7-dev.2 feat: 补齐新用户 Git 使用引导

- 开发原因：用户确认当前功能不需要登录 GitHub，但新用户可能没有安装本机 Git，需要明确哪些功能仍可用、哪些能力会降级，以及如何安装 Git。
- 实现方式：将应用版本从 `0.3.7-dev.1` 提升到 `0.3.7-dev.2`；设置页新增 `新用户使用路径`，说明先接通 Codex 数据、按需启用 Git、保存并刷新；新增 `GitInstallGuide`，在设置页和代码仓库页复用；主进程新增受控 `app:open-external` IPC，仅允许打开 `https://git-scm.com/download/win`；首次检测面板和全局数据源提示区区分“未安装 Git”和“未发现仓库”；代码仓库页在未安装 Git 或未发现仓库时显示明确空态和下一步；同步 README、Roadmap、数据契约、组件映射和 banked reset 展示方案版本。
- 适用范围：影响新用户引导、设置页、代码仓库页空态、Git 安装外链和用户可见文档；不改变 Codex 用量、额度、赠送重置、通知规则、Git 扫描口径或 `@lifeinhand/codex-usage-core` 依赖版本。
- 当前结果：本机无 Git 时，应用明确说明 Codex 用量、额度、赠送重置和通知仍可用，代码仓库页、提交数、增删行和仓库归因暂不可用；用户可从设置页或代码仓库页打开 Git for Windows 下载页。
- 验证方式：执行 `npm run build`，通过 lint、TypeScript、renderer build 和 main build；执行 `npm run verify:quota`，确认当前快照 5H 额度余量 `86%`、周额度余量 `40%`；执行 `npm run verify:ledger` 和 `npm run verify:design` 均通过；执行 `git diff --check`，仅有 Windows 换行提示；使用 Electron 截图生成 `local_dev_work/settings-1360x900-dev2.png` 和 `local_dev_work/repositories-1360x900-dev2.png`，确认设置页新用户使用路径和仓库页正常布局；使用受控 `PATH` 调用编译后的 `readGitIntegrationStatus()`，确认缺少 `git` 命令时返回 `available=false`；截图时仍输出本机 GPU cache 权限告警，但应用启动、截图和退出正常。

## [2026-07-02] v0.3.7-dev.1 fix: 修正刷新历史返回和设置页授权口径

- 开发原因：用户反馈刷新历史页面无法返回；通知策略在固定一次性提醒规则下已经没有明确用户价值；GitHub 未登录时设置页缺少后续授权引导说明。
- 实现方式：将应用版本从 `0.3.6` 提升到 `0.3.7-dev.1`；刷新历史页工具栏新增 `返回设置` 按钮，左侧设置入口在刷新历史页保持高亮；移除设置页 `通知策略` 卡片、保存入口和渲染层相关样式；底层 `notifications.deliveryMode` 仅保留旧配置兼容；Git 与授权区改为明确说明当前不检测 GitHub 登录、不请求 GitHub token，后续接入 GitHub PR、Issue 或云端同步能力时再提供登录检测和授权引导；同步 README、Roadmap、数据契约、组件映射和 banked reset 展示方案版本。
- 适用范围：影响设置页、刷新历史页、Git 与授权说明和用户可见文档；不改变通知候选生成规则、应用内通知历史、系统通知发送、Codex session 采集、Git 本地扫描或 `@lifeinhand/codex-usage-core` 依赖版本。
- 当前结果：刷新历史页可直接返回设置；设置页不再出现通知策略选项；Git 与授权区清楚表达当前阶段无需 GitHub 授权且后续云端能力会补授权引导。
- 验证方式：执行 `npm run build`，通过 lint、TypeScript、renderer build 和 main build；执行 `npm run verify:quota`，确认当前快照 5H 额度余量 `97%`、周额度余量 `42%`；执行 `npm run verify:ledger` 和 `npm run verify:design` 均通过；执行 `git diff --check`，仅有 Windows 换行提示；使用 Electron 截图生成 `local_dev_work/settings-1360x900-dev1.png` 和 `local_dev_work/refresh-history-1360x900-dev1.png`，确认设置页已移除通知策略卡、GitHub 授权边界文案可见，刷新历史页有 `返回设置` 按钮且左侧设置入口高亮；截图时仍输出本机 GPU cache 权限告警，但应用启动、截图和退出正常。

## [2026-07-02] v0.3.6 release: 内部正式版

- 开发原因：用户要求将 `v0.3.6-dev.1` 至 `v0.3.6-dev.3` 的图标、设置页、刷新历史、赠送重置归因和过期时间文案改动收敛为内部正式版。
- 实现方式：将应用版本从 `0.3.6-dev.3` 调整为 `0.3.6`；主进程 app-server clientVersion 改为 `0.3.6`；更新 README、Roadmap、数据契约、组件映射、banked reset 展示方案和 Release notes；本次 release 继续固定远程核心包 `@lifeinhand/codex-usage-core@0.1.0-dev.8`。
- 当前结果：发布资料已更新；`release/Codex Companion Setup 0.3.6.exe` 已生成，SHA256 为 `836B5B37E7B91FFDF96388DC50D758613EADFA236869448C57BD0555317ACB88`；已创建 Git tag `v0.3.6` 和 GitHub Release `https://github.com/gooderno1/codex-companion/releases/tag/v0.3.6`，上传资产名为 `Codex.Companion.Setup.0.3.6.exe`。
- 验证方式：执行 `npm run package:win`，通过图标生成、lint、TypeScript、renderer build、main build 和 Windows NSIS 打包；执行 `npm run verify:quota`，确认当前快照 5H 额度余量 `55%`、周额度余量 `43%`；执行 `npm run verify:ledger` 和 `npm run verify:design` 均通过；执行 `git diff --check`，仅有 Windows 换行提示。

## [2026-07-02] v0.3.6-dev.3 fix: 明确赠送重置预计过期文案

- 开发原因：用户反馈总览核心位置显示的是预期过期时间，但用户可见文案没有明确写明这是“过期时间”，容易把过期时间、保守提醒时间和建议使用时间混在一起。
- 实现方式：将应用版本从 `0.3.6-dev.2` 提升到 `0.3.6-dev.3`；总览页 `BankedResetCreditStrip` 普通态改为同时显示“最早预计过期”和“建议 ... 前使用”；展开详情卡主标题改为 `预计过期 ...`，次级行改为 `建议 ... 前使用`；同步更新 README、Roadmap、数据契约、组件映射和 banked reset 展示方案。
- 适用范围：仅影响 `overview.bankedResetCredits` 的用户可见文案和 clientVersion；不修改 `@lifeinhand/codex-usage-core` 依赖版本、赠送重置归因、通知候选、额度 reset 检测、Token 聚合或刷新历史。
- 当前结果：已知过期时间的赠送重置会在总览普通态显示类似 `最早预计过期 07/14 08:00；建议 07/13 08:00 前使用`；首次观测前已有且无法反推的 credit 继续显示“过期时间无法反推，建议尽快使用”。
- 验证方式：执行 `npm run build`，通过 lint、TypeScript、renderer build 和 main build；执行 `npm run verify:quota`，确认当前快照 5H 额度余量 `59%`、周额度余量 `44%`；执行 `npm run verify:ledger` 和 `npm run verify:design` 均通过；执行 `git diff --check`，仅有 Windows 换行提示；尝试执行 `npm run capture:overview` 时 Electron 启动阶段仍输出本机 GPU cache 权限告警，脚本内部 `spawnSync node.exe` 超时，未生成本轮总览截图。

## [2026-07-02] v0.3.6-dev.2 fix: 对齐赠送重置假定和观测延续口径

- 开发原因：用户确认本项目此前在 `2026-07-02 04:58:24` 前已经准确观测到第三次 banked reset credit；第一次首次观测前已有 credit 无法反推真实时间，本轮按用户确认假定为 `2026-06-14`；`2026-06-11` launch free reset 已使用，不应继续强制匹配。
- 实现方式：将应用版本从 `0.3.6-dev.1` 提升到 `0.3.6-dev.2`；把远程核心包升级到 `@lifeinhand/codex-usage-core@0.1.0-dev.8`；移除桌面端对 `2026-06-11` public seed 的 `matchByDefault=true` 覆盖；向核心包传入 `initialGrantSeeds`：`2026-06-14T00:00:00.000Z` 的 `assumed-grant` 和 `2026-07-01T19:58:24.705Z` 的 `observed-grant`；采集时把上一轮 `activeCredits[]` 作为 `activeCreditBaseline` 传给核心包，避免滚动历史裁剪后丢失已经识别出的观测新增。
- 适用范围：仅影响 `overview.bankedResetCredits` 的逐条获取时间、预计过期时间、保守提醒时间和通知候选；普通 5H / 周额度 reset 检测、Token 聚合、Git 归因和刷新历史页面不变。
- 触发条件：首次库存匹配时，`2026-06-14` 假定 seed 与 `2026-06-30` public seed 在有效期内参与归因；如果保留有 `2 -> 3` 差分，则第三次按差分观测输出；如果滚动历史已裁剪该差分，则通过 `activeCreditBaseline` 或 `2026-07-01T19:58:24.705Z` 初始 observed seed 恢复该明细。
- 排除条件：`2026-06-11` launch free reset 不再参与默认匹配；没有 seed、baseline 或相邻差分支撑的库存仍显示为首次观测前已有且无法反推。
- 当前结果：当前 3 次赠送重置的目标归因为 1 条 `2026-06-14 -> 2026-07-14` 的 `assumed-grant`、1 条 `2026-06-30 -> 2026-07-30` 的 `public-grant`、1 条 `2026-07-01T19:58:24.705Z -> 2026-07-31T19:58:24.705Z` 的 `observed-grant`；总览页会把 `assumed-grant` 标注为按确认口径假定。
- 验证方式：执行 `npm run build`，通过 lint、TypeScript、renderer build 和 main build；执行 `npm run verify:quota`，确认当前快照 5H 额度余量 `70%`、周额度余量 `46%`；执行 `npm run verify:ledger` 和 `npm run verify:design` 均通过；使用临时 userData 调用编译后的 `DashboardService.getSnapshot(true, "manual")`，确认 live 读取 `availableCount=3`，三条 active 明细分别为 `2026-06-14 assumed-grant`、`2026-06-30 public-grant`、`2026-07-01T19:58:24.705Z observed-grant`；执行 `git diff --check`，仅有 Windows 换行提示。

## [2026-07-02] v0.3.6-dev.1 fix: 修正图标、重置口径和设置页结构

- 开发原因：用户反馈应用图标仍不像软件设定图标；3 次赠送重置里不应多次显示无法确认时间；设置页分栏重排观感不自然，应该回到以前单列配置流，完整刷新历史放到独立页面分页查看。
- 实现方式：将应用版本提升到 `0.3.6-dev.1`；新增 `scripts/generate-app-icon.mjs` 生成 `build/app-icon.ico` 和预览 PNG；`electron-builder` Windows 配置、主窗口和托盘统一优先使用该 `.ico`，缺失时才回退运行时品牌 PNG；调用 `@lifeinhand/codex-usage-core@0.1.0-dev.7` 时显式把 `2026-06-11` Codex banking 上线 free reset 的公开 seed `matchByDefault` 打开，保留 `2026-06-30` 补偿 seed，并把未匹配 seed 的首次已有 credit 展示为“无法反推”；通知服务允许“未知待确认”和“已知过期里程碑”同时生成且各自一次性去重；渲染层新增 `refresh-history` 页面，支持刷新来源筛选和每页 `12` 条分页；设置页回到单列卡片流，只保留最近 `5` 条刷新摘要和“查看全部”入口；同步更新 README、Roadmap、数据契约、组件映射和 banked reset 展示方案。
- 当前结果：Windows 安装包、主窗口和托盘图标均使用本项目自定义 BrandMark 图标资产；隔离采集下当前 3 次赠送重置识别为 `existing-at-first-observation=1`、`public-grant=2`，其中公开 seed 分别估算为 `2026-07-11` 和 `2026-07-30` 过期；设置页恢复单列，刷新历史可在独立页面分页查看。
- 验证方式：执行 `git pull --rebase`，确认远端已最新；执行 `git ls-remote --tags https://github.com/gooderno1/codex-usage-core.git`，确认核心包最新 tag 仍为 `v0.1.0-dev.7`；执行 `npm run build`，通过 lint、TypeScript、renderer build 和 main build；执行 `npm run verify:quota`，确认当前快照 5H 额度余量 `91%`、周额度余量 `49%`；执行 `npm run verify:ledger` 和 `npm run verify:design` 均通过；执行隔离 `DashboardService.getSnapshot(true, "manual")`，确认 `available=3` 且 basis 计数为 `1` 个首次观测前未知、`2` 个公开发放估算；执行通知服务合成验证，确认同一快照下候选 key 为 `banked-reset:expiration:7d:2026-07-11T00:00:00.000Z` 和 `banked-reset:unknown:1:2026-07-01T20:43:24.280Z`，首次发送 `2` 条、第二次发送 `0` 条；使用 Electron 生成 `local_dev_work/settings-1360x900-v0.3.6-dev1.png` 和 `local_dev_work/refresh-history-1360x900-v0.3.6-dev1.png`，确认设置页单列和刷新历史分页页正常；执行 `npm run package:win` 成功生成 `release/Codex Companion Setup 0.3.6-dev.1.exe`，打包日志未再出现默认 Electron 图标提示；Electron 截图时仍输出本机 GPU cache 权限告警，但应用启动、截图和退出正常。
- 遗留问题：当前机器仍有已安装的旧版 `Codex Companion.exe` 后台运行，会继续写入全局 `%APPDATA%/codex-companion/snapshot.json`；本轮验证使用临时 userData 隔离新版采集结果，后续安装 `v0.3.6-dev.1` 后全局快照会按新口径刷新。

## [2026-07-02] v0.3.5 release: 内部正式版

- 开发原因：用户要求将通知页、设置页重排、Git 本机状态、托盘品牌图标和一次性通知里程碑收敛为正式内部版本；最新 GitHub Release 仍为 `v0.3.4`，需要把 `v0.3.5-dev.1` 至 `v0.3.5-dev.2` 发布为 `v0.3.5`。
- 实现方式：将应用版本从 `0.3.5-dev.2` 调整为 `0.3.5`；主进程 app-server clientVersion 改为 `0.3.5`；更新 README、Roadmap、数据契约、组件映射和 Release notes；本次 release 继续固定远程核心包 `@lifeinhand/codex-usage-core@0.1.0-dev.7`。
- 当前结果：发布资料已更新；`release/Codex Companion Setup 0.3.5.exe` 已生成，SHA256 为 `E2E37C9B6A714FD92C8147C2B58D13BF904952A91EF8790D48BD69FDC8351202`；已创建 Git tag `v0.3.5` 和 GitHub Release `https://github.com/gooderno1/codex-companion/releases/tag/v0.3.5`，上传资产名为 `Codex.Companion.Setup.0.3.5.exe`。
- 验证方式：执行 `npm run package:win`，通过 lint、TypeScript、renderer build、main build 和 Windows NSIS 打包；执行 `npm run verify:quota`，确认当前快照 5H 额度余量 `26%`、周额度余量 `52%`，两个窗口当前均未识别新的 reset；执行 `npm run verify:ledger` 和 `npm run verify:design` 均通过；执行合成快照验证，确认赠送重置生成 `5` 个过期里程碑候选，首次发送 `6` 条、第二次发送 `0` 条，同一 5H 周期 `10%` danger 首次发送 `1` 条、重复发送 `0` 条；使用 Electron 生成 `local_dev_work/settings-1360x900-dev2.png`，确认设置页通知策略文案、Git 状态和版本号正常；执行 `git diff --check`，仅有 Windows 换行提示；执行 `gh release view v0.3.5`，确认 release 资产已上传且 digest 与本地 SHA256 一致。

## [2026-07-02] v0.3.5-dev.2 fix: 通知改为一次性里程碑提醒

- 开发原因：用户反馈赠送重置过期提醒不应按冷却期重复提醒，而应在过期前固定时间点各提醒一次；额度提醒也应在对应额度阈值到达时提醒一次。
- 实现方式：将应用版本提升到 `v0.3.5-dev.2`；移除 `DashboardNotificationService` 中的 `12h / 24h` 冷却重复提醒逻辑；同一通知 key 已存在时只更新标题和正文，不更新最近触发时间、不重置未读状态、不重复触发系统通知；赠送重置可估算过期时间时按 `banked-reset:expiration:<milestone>:<estimatedExpiresAt>` 生成稳定 key，其中 `milestone` 为 `7d / 3d / 1d / 12h / 1h / expired`；无法反推过期时间的赠送重置仍只生成一次待确认提醒；5H / 周额度继续按额度窗口、周期起止和阈值生成 key，`20%` warning 与 `10%` danger 在同一周期内各只提醒一次；同步更新 README、Roadmap、数据契约、组件映射和设置页通知策略文案。
- 触发条件：赠送重置预计过期前 `7 天 / 3 天 / 1 天 / 12 小时 / 1 小时` 各生成一次提醒；如果应用首次观测时已经过估算过期时间，只生成一次 `expired` 补偿提醒；额度窗口 `remainingPercent <= 20%` 生成一次 warning，`remainingPercent <= 10%` 生成一次 danger，均限定在当前额度周期 key 内。
- 当前结果：通知策略从“冷却后可重复提醒”改为“固定里程碑一次性提醒”；设置页显示默认均衡策略为“记录全部里程碑提醒，每个过期里程碑和额度阈值只提醒一次”。
- 验证方式：执行 `npm run build`，通过 lint、TypeScript、renderer build 和 main build；执行合成快照验证，确认赠送重置候选 key 包含 `7d / 3d / 1d / 12h / 1h` 五个里程碑，首次 `takeUnsentNotifications` 返回 `6` 条，第二次返回 `0` 条；同一 5H 周期 `20%` warning 首次生成一次，切到 `10%` danger 后生成一次，重复 danger 返回 `0` 条；执行 `npm run verify:quota`，确认当前快照 5H 额度余量 `30%`、周额度余量 `52%`；执行 `npm run verify:ledger` 和 `npm run verify:design` 均通过；使用 Electron 生成 `local_dev_work/settings-1360x900-dev2.png`，确认设置页通知策略文案和版本号正常；截图时 Electron 仍输出本机 GPU cache 权限告警，但应用启动、截图和退出正常。

## [2026-07-02] v0.3.5-dev.1 feat: 重设计通知与设置页

- 开发原因：用户反馈通知过于频繁、只有顶部下拉没有独立通知页、设置页刷新历史过重、Git 登录授权入口不清晰，以及 Windows 托盘图标虽然可见但不是应用品牌图标。
- 实现方式：将应用版本提升到 `v0.3.5-dev.1`；共享合同新增 `notifications` 路由、`NotificationPreferences.deliveryMode` 和 `GitIntegrationStatus`；设置存储为旧 `settings.json` 自动补齐默认 `balanced` 通知模式；主进程通知服务新增 `balanced / important / quiet / off` 四种模式，默认同一提醒 `12h` 冷却，`important` 模式 `24h` 冷却，`quiet` 只进应用内历史，`off` 不生成新提醒；赠送重置通知 key 改为按状态、数量和估算时间生成，并在读取旧 `notification-state.json` 时按标题、正文、类别、级别和页面合并重复历史；新增 `git:status` IPC 读取本机 `git --version / user.name / user.email`，明确当前不需要 GitHub token；渲染层新增通知页，支持筛选、分页、详情侧栏、查看关联页面和标记已读；设置页重排为数据源、通知策略、计费口径、Git 与授权、刷新历史摘要和本机数据边界；托盘 PNG 生成逻辑改为复用 `BrandMark` 的蓝青品牌几何。
- 触发条件：提醒仍只在 `generatedFrom=live` 快照后检查；额度提醒仍限 5H / 周额度剩余 `<=20%` 或 `<=10%`；赠送重置提醒仍限预计过期、到达保守使用时间、24 小时内到达保守使用时间或首次观测前已有 credit 无法反推；重复提醒未过冷却期时只更新标题正文，不更新最近触发时间、不重置未读、不弹系统通知。
- 当前结果：通知页真实运行态中旧重复的 `赠送重置过期时间待确认` 已合并为 1 条；顶部铃铛仍显示未读数，通知页展示完整详情；设置页可查看通知模式和本机 Git 身份，刷新历史只显示最近 5 条摘要；Windows 托盘图标使用与左侧品牌一致的自定义几何。
- 验证方式：执行 `npm run build`，通过 lint、TypeScript、renderer build 和 main build；执行 `npm run verify:quota`，确认当前快照 5H 额度余量 `42%`、周额度余量 `54%`；执行 `npm run verify:ledger` 和 `npm run verify:design` 均通过；使用编译后的 `DashboardNotificationService` 临时目录验证 `balanced` 模式首次系统通知 `1` 条、第二次 `0` 条，`quiet` 模式系统通知 `0` 条但入库 `1` 条；使用旧重复通知状态验证读取后合并为 `1` 条，后续同候选不再重复弹系统通知，并迁移到稳定 key；执行编译后的 `readGitIntegrationStatus()`，确认本机 Git 可用且当前不需要 GitHub token；使用 Electron 生成 `local_dev_work/notifications-1360x900-dev1.png`、`local_dev_work/notifications-1080x720-dev1.png`、`local_dev_work/settings-1360x900-dev1.png`、`local_dev_work/settings-1080x720-dev1.png`，确认通知页、设置页布局正常；截图时 Electron 仍输出本机 GPU cache 权限告警，但应用启动、截图和退出正常。

## [2026-07-02] v0.3.4 release: 内部正式版

- 开发原因：用户要求将应用内提醒中心、通知详情和 Windows 托盘图标修复发布为正式内部版本；最新 GitHub Release 仍为 `v0.3.3`，需要把 `v0.3.4-dev.1` 收敛为 `v0.3.4`。
- 实现方式：将应用版本从 `0.3.4-dev.1` 调整为 `0.3.4`；主进程 app-server clientVersion 改为 `0.3.4`；更新 README、Roadmap、数据契约、组件映射和 Release notes；本次 release 继续固定远程核心包 `@lifeinhand/codex-usage-core@0.1.0-dev.7`。
- 当前结果：发布资料已更新；`release/Codex Companion Setup 0.3.4.exe` 已生成，SHA256 为 `41A3FA074814B108B0720F38131A495404E69CB60CD309489031732690F46FE9`；已创建 Git tag `v0.3.4` 和 GitHub Release `https://github.com/gooderno1/codex-companion/releases/tag/v0.3.4`，上传资产名为 `Codex.Companion.Setup.0.3.4.exe`。
- 验证方式：执行 `npm run build`，通过 lint、TypeScript、renderer build 和 main build；执行 `npm run verify:quota`，确认当前快照 5H 额度余量 `55%`、周额度余量 `56%`，两个窗口当前均未识别新的 reset；执行 `npm run verify:ledger`，确认账本页一致性通过；使用临时目录实例化 `DashboardNotificationService`，确认候选数 `1`、入库数 `1`、未读数 `1 -> 0`，且首条通知包含标题、正文、类别和级别；执行 `npm run package:win`，确认生成 `Codex Companion Setup 0.3.4.exe`；执行 `git diff --check`，仅有 Windows 换行提示；执行 `gh release view v0.3.4`，确认 release 资产已上传且 digest 与本地 SHA256 一致。

## [2026-07-02] v0.3.4-dev.1 fix: 补齐提醒中心并修复托盘图标

- 开发原因：用户反馈 `v0.3.3` 只有系统通知，应用内部没有提醒列表和通知详情；同时 Windows 托盘区域看不到应用图标，显示为空白。
- 实现方式：将应用版本提升到 `v0.3.4-dev.1`；扩展共享合同，新增 `DashboardNotificationEntry`、通知类别和级别；`DashboardNotificationService` 将 `notification-state.json` 从单纯系统弹窗去重扩展为应用内通知历史，保存标题、正文、页面、类别、级别、创建时间、最近触发时间、系统通知时间和已读时间，并兼容读取旧版 `sent` 结构；主进程新增 `notifications:get / notifications:mark-read / notifications:updated` IPC；渲染层顶栏新增 `NotificationCenter`，显示未读数、通知详情、触发时间、查看页面和标记已读；托盘图标从 SVG DataURL 改为主进程运行时生成 PNG buffer，避免 Windows 托盘对 SVG 原生图像支持不稳定导致空白。
- 触发条件：应用内提醒继续沿用 `v0.3.3` 的 live 快照候选规则；同一 credit 同一状态或同一额度周期阈值只生成一条通知，重复刷新只更新最近触发时间；系统通知不可用时仍保留应用内通知详情。
- 当前结果：顶栏铃铛显示未读数，点击后可查看提醒正文和来源类别；当前本机快照生成 1 条 `banked-reset`、`warning` 提醒，标记已读后未读数从 `1` 变为 `0`；托盘图标改为 32px PNG 蓝青渐变图标，不再依赖 SVG DataURL。
- 验证方式：执行 `npm run build`，通过 lint、TypeScript、renderer build 和 main build；执行 `npm run verify:quota`，确认当前快照 5H 额度余量 `61%`、周额度余量 `57%`；执行 `npm run verify:ledger`，确认账本页一致性通过；使用临时目录实例化 `DashboardNotificationService`，确认候选数 `1`、入库数 `1`、未读数 `1 -> 0`，且首条通知包含标题、正文、类别和级别；使用 Electron 截图命令生成 `local_dev_work/overview-notification-center-v0.3.4-dev1.png`，确认顶栏铃铛、未读数和详情弹层布局正常；截图时 Electron 仍输出本机 GPU cache 权限告警，但应用启动、截图和退出正常。

## [2026-07-02] v0.3.3 release: 内部正式版

- 开发原因：用户要求将已完成的系统通知开发版发布为正式内部版本；最新 GitHub Release 仍为 `v0.3.2`，需要把 `v0.3.3-dev.1` 收敛为 `v0.3.3`。
- 实现方式：将应用版本从 `0.3.3-dev.1` 调整为 `0.3.3`；主进程 app-server clientVersion 改为 `0.3.3`；更新 README、Roadmap、数据契约、组件映射和 Release notes；本次 release 继续固定远程核心包 `@lifeinhand/codex-usage-core@0.1.0-dev.7`。
- 当前结果：发布资料已更新；`release/Codex Companion Setup 0.3.3.exe` 已生成，SHA256 为 `0F36A84D68F96BE1A62BA6139128C17873191F3623DD8CC0B56CEB9A1D89798D`；已创建 Git tag `v0.3.3` 和 GitHub Release `https://github.com/gooderno1/codex-companion/releases/tag/v0.3.3`，上传资产名为 `Codex.Companion.Setup.0.3.3.exe`。
- 验证方式：执行 `npm run build`，通过 lint、TypeScript、renderer build 和 main build；执行 `npm run verify:quota`，确认当前快照 5H 额度余量 `72%`、周额度余量 `59%`，两个窗口当前均未识别新的 reset；执行 `npm run verify:ledger`，确认账本页一致性通过；执行编译后的 `buildDashboardNotificationCandidates(snapshot)` 只读检查，确认当前候选为 `banked-reset:unknown`，不会触发低额度候选；执行 `npm run package:win`，确认生成 `Codex Companion Setup 0.3.3.exe`；执行 `git diff --check`，仅有 Windows 换行提示；执行 `gh release view v0.3.3`，确认 release 资产已上传且 digest 与本地 SHA256 一致。

## [2026-07-02] v0.3.3-dev.1 feat: 增加本机系统通知

- 开发原因：用户要求先确认项目最新进展，并增加类似赠送重置次数到期、额度不足的通知能力；当前最新正式进展已同步到 `v0.3.2`，重点是赠送重置次数的公开发放估算和保守过期提醒。
- 实现方式：将应用版本提升到 `v0.3.3-dev.1`；新增 `DashboardNotificationService`，在主进程处理 live `DashboardSnapshot` 后生成系统通知候选；通知只消费 `overview.bankedResetCredits`、`windowPeriods.fiveHour / weekLimit` 和 `limitWindows[0..1]`，不修改 `codex-usage-core` reset engine；通过 Electron `Notification` 发出系统通知，点击通知打开总览页；新增 `%APPDATA%/codex-companion/notification-state.json` 保存已发送提醒 key、标题、正文和发送时间，避免 5 分钟自动刷新重复弹出同一提醒；设置页数据边界新增通知去重文件。
- 触发条件：赠送重置预计已过期、已到 `safeEstimatedExpiresAt`、距离 `safeEstimatedExpiresAt` 不超过 `24h`，或 `estimateBasis=existing-at-first-observation` 无法反推真实过期时间时提醒；`5H 额度` 或 `周额度` 当前周期余量 `remainingPercent <= 20%` 时提醒，`<= 10%` 时使用更高优先级提醒。
- 排除条件：仅 live 快照触发；截图模式、缓存快照和 pending 快照不触发；`sourceStatus=pending / unobserved` 的赠送重置不提醒；非 `observed` 的额度窗口不提醒；可观测月额度暂不提醒，因为当前月额度字段仍未稳定观测。
- 当前结果：后台刷新、启动刷新和手动刷新后都会进入通知判断；当前本机快照只生成 1 条赠送重置候选，内容为 `2` 次赠送重置早于首次观测、过期时间无法反推，低额度提醒不会触发，因为当前 5H 余量 `78%`、周额度余量 `60%`。
- 验证方式：执行 `git pull --rebase`，确认本项目远端已是最新；执行 `git ls-remote --tags https://github.com/gooderno1/codex-usage-core.git`，确认远程核心包最新 tag 仍为 `v0.1.0-dev.7`，本项目继续固定该版本；执行 `npm run build`，通过 lint、TypeScript、renderer build 和 main build；执行 `npm run verify:quota`，确认 5H / 周额度快照校验通过；执行编译后的 `buildDashboardNotificationCandidates(snapshot)` 只读检查，确认当前候选为 `banked-reset:unknown`，不会触发低额度候选；执行 `git diff --check`，仅有 Windows 换行提示；使用 Electron 截图命令生成 `local_dev_work/settings-notifications-v0.3.3-dev1.png` 和 `local_dev_work/settings-notifications-full-v0.3.3-dev1.png`，确认设置页主体加载正常。

## [2026-07-02] v0.3.2 release: 内部正式版

- 开发原因：用户要求确认 `codex-companion` 是否已经 release；核查 Git tag 和 GitHub Release 后确认最新正式版仍停在 `v0.3.1`，需要把 `v0.3.2-dev.1` 至 `v0.3.2-dev.2` 收敛为内部正式版。
- 实现方式：将应用版本从 `0.3.2-dev.2` 调整为 `0.3.2`；更新 README、Roadmap、数据契约、组件映射、banked reset 展示方案和 Release notes；主进程 app-server clientVersion 改为 `0.3.2`；本次 release 继续固定远程核心包 `@lifeinhand/codex-usage-core@0.1.0-dev.7`。
- 当前结果：发布资料已更新；`release/Codex Companion Setup 0.3.2.exe` 已生成，SHA256 为 `E0A202A0EFAC21B969357F270016A2F813D4D1954A7B8975F99137E96C8C04F3`；已创建 Git tag `v0.3.2` 和 GitHub Release `https://github.com/gooderno1/codex-companion/releases/tag/v0.3.2`，上传资产名为 `Codex.Companion.Setup.0.3.2.exe`。
- 验证方式：执行 `npm run build`，通过 lint、TypeScript、renderer build 和 main build；执行 `npm run verify:quota`，确认当前快照 5H 额度余量 `87%`、周额度余量 `61%`，两个窗口当前均未识别新的 reset；执行 `npm run verify:ledger`，确认账本页一致性通过；调用编译后的 `DashboardService.getSnapshot(true, "manual")`，确认 `bankedResetCredits.sourceStatus=observed`、`availableCount=3`、`activeCreditCount=3`，且 active 明细不再包含 `2026-06-11` public grant；执行 `npm run package:win`，确认生成 `Codex Companion Setup 0.3.2.exe`；执行 `git diff --check`，仅有 Windows 换行提示；执行 `gh release view v0.3.2`，确认 release 资产已上传且 digest 与本地 SHA256 一致。

## [2026-07-02] v0.3.2-dev.2 fix: 避免默认匹配已用 launch reset

- 开发原因：用户确认当前 `rateLimitResetCredits.availableCount=3` 是正确的，但 `2026-06-11` banking 上线赠送的 launch free reset 很可能已经使用；当前 3 次应优先按后续公开补偿和本地观测新增来解释。
- 实现方式：将应用版本从 `v0.3.2-dev.1` 提升到 `v0.3.2-dev.2`；把 `@lifeinhand/codex-usage-core` 升级到远程 Git tag `v0.1.0-dev.7`；同步 README、Roadmap、数据合同、组件映射和 banked reset 展示方案，明确 `2026-06-11` seed 默认不再自动匹配当前库存。
- 适用范围：仅影响首次观测前已有的赠送重置归因；后续 `availableCount` 增加仍按本地观测时间推断获取和过期。
- 当前结果：live 快照确认当前 `availableCount=3`，且 active 明细不再包含 `2026-06-11`；三条分别为 1 条 `existing-at-first-observation`、1 条 `2026-06-30 -> 2026-07-30` 的 `public-grant`、1 条 `2026-07-01T19:58:24.705Z -> 2026-07-31T19:58:24.705Z` 的 `observed-grant`。
- 验证方式：执行 `npm run build`，通过 lint、TypeScript、renderer build 和 main build；执行 `npm run verify:quota`，确认额度快照校验通过；执行 `npm run verify:ledger`，确认账本页一致性通过；调用编译后的 `DashboardService.getSnapshot(true, "manual")`，确认 `bankedResetCredits.availableCount=3` 且无 `2026-06-11` active 明细；执行 `git diff --check`，仅有 Windows 换行提示。

## [2026-07-02] v0.3.2-dev.1 feat: 用公开发放时间展示赠送重置

- 开发原因：用户指出 banked reset credit 的过期时间可以按公开 `30` 天有效期推断，当前本机可用的 `2` 次也可先对应公开发放事件；总览页不应把这两次都展示为无法反推。
- 实现方式：将应用版本从 `v0.3.1` 提升到 `v0.3.2-dev.1`；把 `@lifeinhand/codex-usage-core` 升级到远程 Git tag `v0.1.0-dev.6`；共享快照合同新增 `estimateBasis=public-grant`；总览页获取时间对 `public-grant` 标注“公开发放估算”，预计过期时间标注“按公开发放时间 + 30 天估算”；文档同步记录两个默认 seed：`2026-06-11` Codex banking 上线 free reset 和 `2026-06-30` 异常消耗修复补偿 reset。
- 适用范围：仅适用于核心包从 Codex app-server 只读 `rateLimitResetCredits.availableCount` 推断出的 banked reset credit；本项目仍不调用 `account/rateLimitResetCredit/consume`，不会消耗赠送重置。
- 触发条件：首次观测已有库存且核心包匹配到仍在有效期内的公开 seed 时，页面展示公开发放获取时间、预计过期时间和提前 `1d` 的保守提醒；后续可用次数增加仍按本地观测时间推断。
- 排除条件：未匹配公开 seed 的首次已有库存继续展示为“早于首次观测获得 / 建议尽快使用”；页面不展示账号、邮箱、余额、原始 app-server 响应、token 或私有路径。
- 当前结果：总览页会把当前 `availableCount=2` 的两条赠送重置显示为公开发放估算：`2026-06-11 -> 2026-07-11`、`2026-06-30 -> 2026-07-30`，并分别提前到 `2026-07-10`、`2026-07-29` 作为保守使用提醒。
- 验证方式：执行 `npm run build`，通过 lint、TypeScript、renderer build 和 main build；执行 `npm run verify:quota`，确认额度快照校验通过；执行 `npm run verify:ledger`，确认账本页一致性通过；调用编译后的 `DashboardService.getSnapshot(true, "manual")`，确认 `bankedResetCredits.availableCount=2` 且两条 `activeCredits[].estimateBasis` 均为 `public-grant`，获取时间分别为 `2026-06-11T00:00:00.000Z` 和 `2026-06-30T00:00:00.000Z`；执行 `git diff --check`，仅有 Windows 换行提示。

## [2026-07-02] v0.3.1 release: 内部正式版

- 开发原因：用户询问 `codex-companion` 是否已经发布，核查 GitHub Release 后确认 `v0.3.1` 尚未发布，需要把 `v0.3.1-dev.1` 至 `v0.3.1-dev.10` 收敛为内部正式版。
- 实现方式：将应用版本从 `0.3.1-dev.10` 调整为 `0.3.1`；更新 README、Roadmap、数据契约、组件映射和 Release notes；本次 release 明确包含换机数据源接线、首次自动检测、共享 `codex-usage-core@0.1.0-dev.5`、稳定 reset 规则、重置命名纠正和赠送重置次数展示。
- 当前结果：发布资料已更新；`release/Codex Companion Setup 0.3.1.exe` 已生成，SHA256 为 `3225464BF7BF1EA650AD71F6EFFBAF663DEA99F6728C4E33E546B2400EE2853C`；已创建 Git tag `v0.3.1` 和 GitHub Release `https://github.com/gooderno1/codex-companion/releases/tag/v0.3.1`，上传资产名为 `Codex.Companion.Setup.0.3.1.exe`。
- 验证方式：执行 `npm run build`，通过 lint、TypeScript、renderer build 和 main build；执行 `npm run verify:quota`，确认当前快照 5H 额度余量 `31%`、周额度余量 `76%` 且 5H 额度识别 `1` 次 reset；执行 `npm run verify:ledger`，确认账本页一致性通过；调用编译后的 `DashboardService.getSnapshot(true, "manual")`，确认 `bankedResetCredits.sourceStatus=observed`、`availableCount=2`、`activeCreditCount=2`；执行 `npm run package:win`，确认生成 `Codex Companion Setup 0.3.1.exe`；执行 `git diff --check`，仅有 Windows 换行提示；执行 `gh release view v0.3.1`，确认 release 资产已上传且 digest 与本地 SHA256 一致。

## [2026-07-01] v0.3.1-dev.10 feat: 展示赠送重置逐个明细

- 开发原因：用户确认需要在 `codex-companion` 中展示每个赠送重置次数的获取时间和预期过期时间，并要求总览页放在顶部四卡与 `5H / 周额度` 圆环之间；普通态只显示一行状态，点击后展开逐个明细。
- 实现方式：将应用版本从 `v0.3.1-dev.9` 提升到 `v0.3.1-dev.10`；把 `@lifeinhand/codex-usage-core` 升级到远程 Git tag `v0.1.0-dev.5`；扩展 `DashboardSnapshot.overview.bankedResetCredits` 合同，保存脱敏观测历史、推断事件和 `activeCredits[]`；主进程通过 `readCodexAccountRateLimits()` 只读读取 `account/rateLimits/read`，合并上一轮快照观测后调用 `analyzeBankedResetCreditObservations()`；总览页新增 `BankedResetCreditStrip`，普通态显示可用次数和最早保守使用时间，展开后显示每个 credit 的获取时间、预计过期时间和保守提醒时间。
- 适用范围：仅适用于 Codex app-server 暴露的 `rateLimitResetCredits.availableCount`；本项目不调用 `account/rateLimitResetCredit/consume`，不会消耗可用赠送重置。
- 显示边界：`estimatedExpiresAt` 按推断获取时间加 `30d` 估算；`safeEstimatedExpiresAt` 默认提前 `1d`，页面优先展示；首次采样前已有的 credit 无法反推真实获取和过期时间，显示为“早于首次观测获得 / 建议尽快使用”。
- 当前结果：总览页顶部四卡与额度圆环之间会展示赠送重置状态行，并支持展开查看逐个明细；输出仍不包含账号、邮箱、余额、原始 app-server 响应、原始 Codex session 正文、用户输入或模型输出。
- 验证方式：执行 `npm run build`，通过 lint、TypeScript、renderer build 和 main build；执行 `npm run verify:quota`，确认 5H 与周额度快照仍通过；执行 `npm run verify:ledger`，确认账本页一致性通过；调用编译后的 `DashboardService.getSnapshot(true, "manual")` 生成 live 快照，确认 `overview.bankedResetCredits.availableCount=2` 且输出 2 条 `existing-at-first-observation` active 明细；执行 `git diff --check`，仅有 Windows 换行提示。

## [2026-07-01] v0.3.1-dev.9 docs: 规划 banked reset 展示

- 开发原因：`codex-usage-core v0.1.0-dev.4` 已能通过 Codex app-server 只读读取 `rateLimitResetCredits.availableCount`，桌面端需要跟进依赖版本；但用户要求两个下游项目的参数显示方式先写文档确认，再分别修改 UI。
- 实现方式：将应用版本从 `v0.3.1-dev.8` 提升到 `v0.3.1-dev.9`；把 `@lifeinhand/codex-usage-core` 升级为远程 Git tag：`git+https://github.com/gooderno1/codex-usage-core.git#v0.1.0-dev.4`；新增 `docs/banked-reset-display-plan-2026-07-01.md`，规划总览页和账本页展示 `availableCount`、推断获得/使用/过期候选和估算过期时间；同步更新数据合同、组件映射和迁移规划中的核心包版本。
- 适用范围：本轮只做依赖升级和展示方案文档，不修改 `DashboardSnapshot` 合同、采集器、IPC、React 页面或校验脚本。
- 显示边界：后续 UI 不应把 banked reset credit 与普通 `quotaEvidence.resetCount` 混用；`estimatedExpiresAt` 只能显示为估算过期时间；不得展示账号 ID、邮箱、原始 app-server 响应、余额字段或 token。
- 当前结果：项目依赖已锁定到 `codex-usage-core v0.1.0-dev.4`；展示方案等待用户确认后再实施。
- 验证方式：执行 `npm run build`，通过 lint、TypeScript、renderer build 和 main build；执行 `npm run verify:quota`，确认 5H 额度和周额度仍按现有 reset 字段校验；执行 `npm run verify:ledger`，确认账本页一致性通过；待最终提交前执行 `git diff --check`。

## [2026-07-01] v0.3.1-dev.8 fix: 纠正额度重置命名

- 开发原因：上一轮“充值次数”来自用户笔误，Codex 本地数据中没有独立官方充值次数字段；桌面端继续展示 `rechargeCount / rechargeEvents` 会误导为真实充值数据。
- 实现方式：将应用版本从 `v0.3.1-dev.7` 提升到 `v0.3.1-dev.8`；把 `@lifeinhand/codex-usage-core` 升级为远程 Git tag：`git+https://github.com/gooderno1/codex-usage-core.git#v0.1.0-dev.3`；删除共享快照契约中的 `QuotaRechargeEvent`、`quotaEvidence.rechargeCount / rechargeEvents`；保留 `resetCount / resetEvents / usageSegments`，其中 `usageSegments` 继续承载窗口起点、过期时间和 reset 前后使用区间；总览和账本可见文案改回“重置次数”。
- 适用范围：仅适用于本地 Codex `rate_limits` 已观测到的 5H / 周额度窗口 reset；不推断未暴露的月额度、账户余额或真实充值记录。
- 触发条件：重置事件沿用核心包稳定确认口径，即 `resets_at` 后移、`used_percent` 下降不少于默认 `5%`，并通过高水位、边界贴近或稳定边界回看证据及后续稳定窗口确认。
- 排除条件：低用量滑动窗口漂移、缺少稳定确认、时间或窗口字段不可解析时，核心包不会输出 `resetEvents`。
- 关键字段：`quotaEvidence.resetCount` 表示稳定确认的重置次数；`resetEvents[].afterWindowResetsAt` 表示重置后窗口过期时间；`usageSegments[].startedByResetAt / closedByResetAt` 表示用量段由哪次 reset 开启或截止。
- 当前结果：`DashboardSnapshot.overview.windowPeriods.*.quotaEvidence` 与账本周期只暴露 reset 字段；输出仍不包含原始 Codex session 正文、用户输入、模型输出或私有仓库源码。
- 验证方式：执行 `npm run build`，通过 lint、TypeScript、renderer build 和 main build；调用编译后的 `DashboardService.getSnapshot(true, "manual")` 刷新 live 快照，确认 `weekLimit.quotaEvidence.resetCount=0`，且不再包含 `rechargeCount / rechargeEvents`；执行 `npm run verify:quota`，确认 5H / 周额度均按 `resetCount / resetEvents` 校验；执行 `npm run verify:ledger`；执行 `git diff --check`，仅有 Windows 换行提示。

## [2026-07-01] v0.3.1-dev.7 feat: 同步额度充值跟踪核心包

- 开发原因：`codex-usage-core v0.1.0-dev.2` 新增 Codex 额度充值次数、充值过期时间和使用区间输出，桌面端需要同步依赖并透出到 `quotaEvidence`。
- 实现方式：将应用版本从 `v0.3.1-dev.6` 提升到 `v0.3.1-dev.7`；把 `@lifeinhand/codex-usage-core` 升级为远程 Git tag：`git+https://github.com/gooderno1/codex-usage-core.git#v0.1.0-dev.2`；扩展共享快照契约，新增 `QuotaRechargeEvent`、`quotaEvidence.rechargeCount / rechargeEvents`，并保留旧 `resetCount / resetEvents`；周额度重置感知归桶继续使用核心包 reset 事件，只把核心包返回的 recharge 事件按 reset 事件映射进对应周期；总览和账本可见文案从“重置次数”调整为“充值次数”。
- 适用范围：仅适用于本地 Codex `rate_limits` 已观测到的 5H / 周额度窗口；不推断未暴露的月额度或账户余额。
- 触发条件：充值事件沿用核心包稳定确认口径，即 `resets_at` 后移、`used_percent` 下降不少于默认 `5%`，并通过高水位、边界贴近或稳定边界回看证据及后续稳定窗口确认。
- 排除条件：低用量滑动窗口漂移、缺少稳定确认、时间或窗口字段不可解析时，核心包不会输出 `rechargeEvents`，本项目也不会在下游补造事件。
- 关键字段：`quotaEvidence.rechargeEvents[].expiresAt` 表示充值后额度窗口过期时间，`windowStartedAt` 表示充值后窗口起点，`previousUsageStartedAt / previousUsageEndedAt / previousUsedPercent` 表示充值前一轮使用区间。
- 验证样例：核心包脱敏样例 `2026-06-01 65% -> 2026-06-02 2%` 输出 `rechargeCount=1`、`expiresAt=2026-06-09T00:00:00.000Z`；本项目校验脚本新增 `rechargeCount / rechargeEvents` 数组和时间字段断言。
- 当前结果：`DashboardSnapshot.overview.windowPeriods.*.quotaEvidence` 与账本周期都可携带充值事件；总览额度卡和周额度账本显示充值次数；输出仍不包含原始 Codex session 正文、用户输入、模型输出或私有仓库源码。
- 验证方式：执行 `npm run build`，通过 lint、TypeScript、renderer build 和 main build；调用编译后的 `DashboardService.getSnapshot(true, "manual")` 刷新 live 快照，确认 `weekLimit.quotaEvidence.rechargeCount=0` 且 `rechargeEvents` 为数组；执行 `npm run verify:quota`，确认 5H / 周额度均包含 `rechargeCount / rechargeEvents` 校验，当前 5H 与周额度充值次数均为 `0`；执行 `npm run verify:ledger`；执行 `git diff --check`，仅有 Windows 换行提示。

## [2026-07-01] v0.3.1-dev.6 chore: 改用远程 Codex 用量核心包

- 开发原因：用户要求下游项目不要使用本地 `file:../codex-usage-core` 依赖，避免换设备后无法同步开发。
- 实现方式：将应用版本从 `v0.3.1-dev.5` 提升到 `v0.3.1-dev.6`；把 `@lifeinhand/codex-usage-core` 依赖切换为远程 Git tag：`git+https://github.com/gooderno1/codex-usage-core.git#v0.1.0-dev.1`；更新 `AGENTS.md`、数据契约和组件映射，明确后续使用远程 tag 或正式包版本，不使用本地 `file:` 依赖。
- 当前结果：其他设备执行 `npm install` 时会从 GitHub 拉取 `codex-usage-core` 对应 tag，不依赖相邻本地目录。
- 验证方式：执行 `npm run build`，包含 lint、typecheck、renderer build 和 main build；执行 `npm run verify:quota`，确认 5H 与周额度快照校验通过；执行 `npm run verify:ledger`，确认账本页一致性校验通过；执行 `git diff --check`，仅有 Windows 换行提示，无空白错误。

## [2026-07-01] v0.3.1-dev.5 refactor: 接入 Codex 用量核心包

- 开发原因：按 `codex-usage-core` 迁移规划推进实施，避免 `codex-companion` 与 `dev-ledger` 各自维护分叉版 Codex 额度 reset 检测规则。
- 实现方式：将应用版本从 `v0.3.1-dev.4` 提升到 `v0.3.1-dev.5`；新增本地依赖 `@lifeinhand/codex-usage-core@0.1.0-dev.1`；`dashboardCollector` 删除本地 reset 候选、稳定确认、漂移排除和去重实现，改为调用核心包 `analyzeQuotaObservations`，本项目继续保留周期边界归一化、快照存储和 UI 映射；`AGENTS.md` 增加核心包最新性检查和共享规则优先落核心包的要求；数据契约和组件映射记录当前核心包版本。
- 当前结果：Codex 周额度 reset 规则由共享核心包提供；本项目仍输出原有 `quotaEvidence.resetEvents / usageSegments` 快照结构，页面展示口径不变。
- 验证方式：执行 `npm run typecheck`；执行 `npm run build`；调用编译后的 `DashboardService.getSnapshot(true, "manual")` 在 `local_dev_work/live-check-core-dev5` 生成临时 live 快照，确认当前周仍为 `2026-06-30T03:22:09.000Z - 2026-07-07T03:22:09.000Z`，上一周期保留 `stabilized-boundary-drop` reset event；执行 `npm run verify:quota -- --snapshot local_dev_work\live-check-core-dev5\snapshot.json`；执行 `npm run verify:quota`；执行 `npm run verify:ledger`。

## [2026-07-01] v0.3.1-dev.4 docs: 规划 Codex 用量核心包迁移

- 开发原因：用户希望 `codex-companion` 与 `dev-ledger` 不再分别维护 Codex 用量、额度周期和 reset 检测逻辑，而是通过共享核心包同步规则更新。
- 实现方式：将应用版本从 `v0.3.1-dev.3` 提升到 `v0.3.1-dev.4`；新增 `docs/codex-usage-core-migration-plan-2026-07-01.md`，明确 `codex-usage-core` 的目标路径、远端仓库、职责边界、实施顺序、两个下游项目集成方式和三份 `AGENTS.md` 的协作规则改造。
- 当前结果：迁移方案已形成正式规划；本轮只做文档和版本记录，不创建核心包仓库，不修改 `dev-ledger`，也不改 `codex-companion` 运行时代码。
- 验证方式：执行 `git diff --check`。

## [2026-06-30] v0.3.1-dev.3 feat: 增加首次加载自动检测流程

- 开发原因：用户指出仅提供手动配置还不够，合理流程应先自动检测默认 Codex 数据目录和常见 Git 仓库目录；检测成功就直接使用默认配置，检测失败再提示手动选取。同时首次载入可能需要较长时间，应有明确的首次扫描流程说明。
- 实现方式：将应用版本从 `v0.3.1-dev.2` 提升到 `v0.3.1-dev.3`；新增 `DataSourceStatusPanel` 和 `FirstLoadPanel`，在 pending 快照阶段展示 `正在首次自动检测本机数据源`，说明首次扫描会解析 Codex 会话并遍历 Git 仓库；设置页 Codex 数据目录和仓库根目录区新增 `检测中 / 已检测到 / 未检测到` 状态标签；主界面数据源提示改为区分 Codex 未检测到和 Git 仓库未检测到；更新 README、组件映射和接线方案文档，明确自动检测成功使用默认路径、失败后引导手动选择。
- 当前结果：首次启动或无缓存启动时，用户能看到默认路径自动检测和首次扫描说明；后台采集完成后，默认路径命中则显示已检测到，未命中则提示打开设置手动选择对应目录；不会在 pending 阶段过早显示手动配置失败提示。
- 验证方式：执行 `npm run build`；使用 `CODEX_COMPANION_CAPTURE_PAGE=settings` 和 `CODEX_COMPANION_CAPTURE_PATH=local_dev_work\settings-auto-detect-dev2.png` 启动 Electron 捕获设置页截图，确认检测状态标签显示正常；执行 `git diff --check`，仅出现 Windows 换行转换提示。
- 遗留问题：还没有独立的全屏首次启动向导；当前先用自动检测面板、设置页状态标签和主界面提示完成轻量闭环。

## [2026-06-30] v0.3.1-dev.2 feat: 补齐换机数据源接线

- 开发原因：内测安装后暴露出产品过度依赖当前开发者本机默认路径的问题；安装包没有携带个人 Codex 数据，但新电脑缺少明确的 Codex 数据目录和 Git 仓库目录接线方法，容易让用户误以为软件是为单台机器量身定做。
- 实现方式：新增 `docs/setup-portability-solution-2026-06-30.md`，说明问题判断、目标、实施方案和后续首次启动向导建议；将应用版本从 `v0.3.1-dev.1` 提升到 `v0.3.1-dev.2`；`AppPreferences` 新增 `codexHome`，`SettingsStore` 默认使用 `CODEX_HOME || ~/.codex` 并自动迁移旧配置；`collectCodexData` 支持从偏好传入 Codex home；设置页新增 `Codex 数据目录` 配置区，支持手动输入、选择目录、恢复默认、保存并刷新；仓库根目录区补充恢复默认目录；主界面在 Codex 或 Git 数据未接通时显示数据源设置提示；后续 Windows 打包目标只保留 `nsis` 安装版，不再生成便携版。
- 当前结果：换电脑或首次安装后，用户可以在应用内完成 Codex 数据目录和 Git 仓库根目录接线；路径配置只写入本机 Electron `userData/settings.json`，不随安装包分发，也不会上传；保存数据源后会立即刷新快照，便于确认是否接通。
- 验证方式：执行 `npm run build`，通过 lint、TypeScript 类型检查、renderer build 和 main build；使用 `CODEX_COMPANION_CAPTURE_PAGE=settings` 和 `CODEX_COMPANION_CAPTURE_PATH=local_dev_work\settings-auto-detect-dev2.png` 启动 Electron 捕获设置页截图，确认 Codex 数据目录和仓库根目录配置区显示正常，检测标签显示 `已检测到`，按钮不重叠，路径不溢出；执行 `npm run package:win`，确认只生成 `Codex Companion Setup 0.3.1-dev.2.exe` 安装版；执行 `git diff --check`。
- 遗留问题：真正的首次启动向导、脱敏诊断摘要、打开数据目录、应用图标和代码签名仍需后续单独实现。

## [2026-06-30] v0.3.1-dev.1 fix: 识别稳定边界回看周重置

- 开发原因：用户要求跟进 `dev-ledger` 最新额度重置规则；旧规则依赖相邻观测直接下降或新窗口起点贴近当前观测，可能漏掉相邻观测同为 `0%`、但 `24h` 内旧窗口存在更高水位的新稳定周窗口。
- 实现方式：将应用版本从 `v0.3.0` 提升到 `v0.3.1-dev.1`；周额度 `comparisonScope=timeline` 新增 `24h` 稳定边界回看候选，旧窗口高点比当前观测高至少 `5` 个百分点且新窗口起点比旧窗口起点后移超过 `15min` 时，生成 `stabilized-boundary-drop` 证据；候选仍必须等待 `30min` 并在后续 `6h` 内看到同一边界稳定观测，确认窗口内边界漂移超过 `15min` 时排除；同一新窗口起点在 `15min` 容差内只保留最早确认事件；`QuotaResetEvent.evidence` 新增 `stabilizedBoundaryEvidence / lookbackWindowMs / lookbackObservedAt`，校验脚本接受高水位、边界贴近或稳定边界回看三类证据。
- 当前结果：本项目可识别 `2026-06-30T03:56:42.332Z` 这类稳定边界回看周重置；本机 live 快照中当前周已切到 `2026-06-30T03:22:09.000Z - 2026-07-07T03:22:09.000Z`，账本上一周期保留 `stabilized-boundary-drop` 事件，旧高点 `15%`、新点 `0%`、回看高点观测时间 `2026-06-29T18:16:43.673Z`、稳定确认观测 `173` 次；数据契约、总览 UI Contract、账本 UI Contract、组件映射和额度快照校验规则已同步。
- 验证方式：执行 `npm run typecheck`；执行 `npm run build`；调用编译后的 `DashboardService.getSnapshot(true, "manual")` 在 `local_dev_work/live-check-dev13` 生成临时 live 快照，确认 `overview.windowPeriods.weekLimit.startAt=2026-06-30T03:22:09.000Z`、`endAt=2026-07-07T03:22:09.000Z`；读取 `ledger.weeklyPeriods`，确认上一周期包含 `stabilized-boundary-drop` reset event；执行 `npm run verify:quota -- --snapshot local_dev_work\live-check-dev13\snapshot.json`；执行 `npm run verify:quota`；执行 `npm run verify:ledger`。

## [2026-06-30] v0.3.0 release: 内部正式版

- 开发原因：用户确认先在 private 仓库内部发布正式版并创建 GitHub Release，用于内测 Windows 安装包、便携包和主要产品链路，再决定公开发布节奏。
- 实现方式：将应用版本从 `v0.3.0-dev.10` 收敛为正式版 `v0.3.0`；更新 `package.json`、`package-lock.json`、README、Roadmap 和 Release notes；Release notes 明确本次包含 `v0.1.0-dev.1`、`v0.2.0-dev.1`、`v0.2.1-dev.1`、`v0.2.2-dev.1` 至 `v0.2.2-dev.79`、`v0.3.0-dev.1` 至 `v0.3.0-dev.10`，且没有排除开发版本；保留 private 内测、未签名、无自动更新和挂件暂未开放等边界说明；由于本地 Windows 权限无法解压 `winCodeSign` 中的符号链接，内部版临时设置 `win.signAndEditExecutable=false`，避免打包阶段依赖 exe 资源编辑和签名工具。
- 当前结果：项目已具备 `v0.3.0` 内部正式版发布资料；后续通过 `npm run package:win` 生成 Windows 安装包和便携包，并用 Git tag `v0.3.0` 创建 private GitHub Release。
- 验证方式：执行 `npm run build`；执行 `npm run package:win`；执行 `git diff --check`；检查 `release/` 产物，确认生成 `Codex Companion 0.3.0.exe` 和 `Codex Companion Setup 0.3.0.exe`；计算 SHA256：便携版 `952367D606DB43E7D39F317087843CB5341DB7142961988A7EAD7CDAF6FA8382`，安装版 `5378481B308C3126C31BFB35C2D9FB66D5CF662D1F465FB8552C95A9F2A01FF9`；最后用 GitHub Release 上传。
- 遗留问题：GitHub 仓库仍为 private，Release 资产只对有读权限的成员可见；Windows 包尚未代码签名且暂未编辑 exe 图标资源；公开发布前仍需补公开仓库元信息、截图、校验信息和更多自动化测试。

## [2026-06-30] v0.3.0-dev.10 feat: 完善公开开源使用闭环

- 开发原因：用户要求先整理详细的项目完善规划文档，再按文档推进公开开源前的可用性完善；当前项目功能和界面较完整，但 README、Release、CI、协作文件和仓库根目录配置仍不足以支撑外部用户直接使用。
- 实现方式：将项目版本从 `v0.3.0-dev.9` 提升到 `v0.3.0-dev.10`；新增 `docs/open-source-readiness-plan-2026-06-30.md`，明确普通用户、贡献者、维护者的完善目标、实施顺序、发布前检查清单和后续路线；重写 README，补充下载入口、首次配置、排障路径、隐私边界和挂件暂未开放状态；新增 GitHub CI、Windows 打包 workflow、PR 模板、`SECURITY.md` 和 `CODE_OF_CONDUCT.md`；更新贡献指南、Roadmap、Release notes、隐私说明、数据契约和组件映射；设置页新增仓库根目录配置区，主进程通过受控 IPC 调用系统目录选择器，`SettingsStore` 对仓库根目录执行去空、去重和空列表回退默认发现路径。
- 当前结果：公开项目信息入口、贡献流程、自动化构建和 Windows 打包骨架已经齐备；普通用户可在设置页维护 Git 仓库根目录，保存后立即刷新仓库扫描；README 与实现保持一致，不再把当前被禁用的桌面挂件描述成公开可用能力；仓库路径配置仍只保存在本机 Electron `userData/settings.json`，不改变本项目 local-first 隐私边界。
- 验证方式：执行 `npm run build`，通过 lint、TypeScript 类型检查、renderer build 和 main build；执行 `git diff --check`，通过，仅出现 Windows 换行转换提示；使用 `CODEX_COMPANION_CAPTURE_PAGE=settings` 和 `CODEX_COMPANION_CAPTURE_PATH=local_dev_work\settings-open-source-dev10.png` 启动 Electron 捕获设置页截图，确认新增仓库根目录区加载正常、路径文本不溢出、按钮不重叠。
- 遗留问题：GitHub 仓库公开可见性、正式 Release 资产、代码签名、自动更新和桌面挂件重新开放仍需维护者后续单独确认；collector 层自动化测试和脱敏 sample data 仍待补齐。

## [2026-06-30] v0.3.0-dev.9 fix: 对齐周额度重置确认规则

- 开发原因：用户要求参考 `dev-ledger` 最新实现，完善 Codex 额度重置规则和检测标准；旧实现主要按同 session 高水位下降识别，可能漏掉跨 session 的低用量周重置，也可能把低用量滑动窗口误判为重置。
- 实现方式：将项目版本从 `v0.3.0-dev.8` 提升到 `v0.3.0-dev.9`；`5 小时额度` 保持同 session 普通窗口分段累计；`周额度` 改为同一额度池全局时间线比较，并在 `resets_at` 后移超过 `60s`、`used_percent` 下降至少 `5` 个百分点后，要求具备 `used_percent >= 50` 高水位证据或新窗口起点贴近观测时间 `5min` 内的边界证据；候选必须等待 `30min`，并在 `6h` 确认窗口内看到同一边界稳定观测，若边界漂移超过 `15min` 则排除；确认后的周 reset 会作为新计费周边界，旧周期提前截止，新周期从 `afterWindowResetsAt - windowMinutes` 开始。
- 当前结果：`QuotaResetEvent` 增加 `evidence / confirmation / boundaryAt` 等证据字段；`dashboardCollector` 对周额度启用重置感知分桶，防止把确认重置前后的周额度百分比累加进同一个计费周；`LimitWindow.resetsAt` 跟随当前 `PeriodMetric.endAt`，避免原始滑动窗口漂移导致重置时间和周期范围不一致；`verify:quota` 在快照存在 `resetEvents[]` 时会校验证据、确认状态和至少 `5` 个百分点下降；账本页周额度说明、数据契约、总览 UI Contract、账本 UI Contract、组件映射和开发规划已同步口径。
- 验证方式：执行 `npm run typecheck`；执行 `npm run build`；调用编译后的 `DashboardService.getSnapshot(true, "manual")` 在 `local_dev_work/live-check-dev9` 生成临时 live 快照，确认 `limitWindows[1].resetsAt` 与当前周 `PeriodMetric.endAt` 同为 `2026-07-06T01:01:36.000Z`；执行 `npm run verify:quota -- --snapshot local_dev_work\live-check-dev9\snapshot.json`；执行 `npm run verify:quota`；执行 `npm run verify:ledger`；执行 `git diff --check`，仅有 Windows 换行提示。参考样例来自 `dev-ledger`：`2026-06-29` 的 `10% -> 0%` 低用量跨 session 周重置通过 `stable-window-boundary` 确认；`2026-06-24` 的多次低用量滑动窗口因确认窗口内边界漂移超过 `15min` 被排除。

## [2026-06-30] v0.3.0-dev.8 fix: 美化趋势放大态明细带

- 开发原因：用户反馈 `Token 走势拆解` 放大态虽然已按上下结构落地，但上方明细带与设计图仍有差距，主要是字体大小、日期位置和右侧表格视觉密度不协调。
- 实现方式：将项目版本从 `v0.3.0-dev.7` 提升到 `v0.3.0-dev.8`；仅调整放大态样式，把上方明细带固定为更稳定的信息面板；左侧日期和三项摘要使用等高浅底卡片；右侧明细表放大字号、增加表头和单元格内边距，并保持 `曲线 / 数值 / 占比` 三列。
- 当前结果：放大态明细区的日期、摘要和表格在同一视觉高度内对齐，表格文字不再过小，曲线图区仍位于明细带下方且不被遮挡；非放大态布局和数据口径不变。
- 验证方式：执行 `npm run typecheck`；执行 `npm run verify:ledger`；执行 `npm run build`；生成并人工检查 `local_dev_work/ledger-expanded-detail-1360x900-dev8.png`；执行 `git diff --check`。

## [2026-06-30] v0.3.0-dev.7 fix: 落地趋势明细二次设计

- 开发原因：用户确认放大态按新版设计图修改，并要求非放大态按口头方案处理：去掉顶部 `缓存输入占比` 摘要，只把 `会话` 和 `API 等价成本` 放到日期右侧。
- 实现方式：将项目版本从 `v0.3.0-dev.6` 提升到 `v0.3.0-dev.7`；`TrendDetailPanel` 新增 `showCacheSummary` 开关，非放大态隐藏顶部缓存占比摘要；放大态保留三项摘要并收紧右侧明细表列宽与行高，确保 `曲线 / 数值 / 占比` 三列表头和六条曲线行完整可见。
- 当前结果：非放大态右侧明细顶部只保留日期、会话和 API 等价成本，避免日期右侧空白和三指标拥挤；放大态上方明细带按设计保留缓存占比，并修正表格表头和占比列呈现。
- 验证方式：执行 `npm run typecheck`；执行 `npm run verify:ledger`；执行 `npm run build`；生成并人工检查 `local_dev_work/ledger-nonexpanded-detail-1360x900-dev7.png` 和 `local_dev_work/ledger-expanded-detail-1360x900-dev7.png`；执行 `git diff --check`。

## [2026-06-30] v0.3.0-dev.6 fix: 调整趋势放大态为上下明细结构

- 开发原因：用户确认不再继续出图，要求放大态改为上方明细、下方曲线的上下结构，默认隐藏上方明细，点击日期后展开；非放大态只需小范围优化右侧明细排版。
- 实现方式：将项目版本从 `v0.3.0-dev.5` 提升到 `v0.3.0-dev.6`；放大态 `TokenTrendExpandedView` 改为先渲染当前粒度明细、再渲染曲线图，`detail-open` 使用两行 grid；移除放大态右上绝对定位浮层；趋势横轴日期改为可点击按钮并复用已有点位选择逻辑；非放大态右侧明细把日期和指标改为上下排列，`会话 / API 等价成本` 两列显示，`缓存输入占比` 独占一行。
- 当前结果：放大态默认仍隐藏明细，用户点击曲线点位或横轴日期后，上方明细展开且不会遮挡曲线；非放大态明细信息不再强行挤在日期右侧，右栏留白利用更均衡。
- 验证方式：执行 `npm run typecheck`；执行 `npm run verify:ledger`；执行 `npm run build`；生成并人工检查 `local_dev_work/ledger-nonexpanded-detail-1360x900-dev6.png` 和 `local_dev_work/ledger-expanded-detail-1360x900-dev6.png`；执行 `git diff --check`。

## [2026-06-30] v0.3.0-dev.5 feat: 收起趋势粒度明细并优化布局

- 开发原因：用户反馈 `Token 走势拆解` 未放大模式下右侧细粒度明细占用空间，日期下方范围重复且意义不大；放大模式下右侧明细面板存在大量空白，需要重新设计图表与明细的显示关系。
- 实现方式：将项目版本从 `v0.3.0-dev.4` 提升到 `v0.3.0-dev.5`；新增 `isTrendDetailOpen` 状态，默认隐藏当前粒度明细；点击曲线点位时自动展开明细，卡片和放大层头部提供 `明细 / 隐藏` 切换；未展开时图表区域占满趋势卡或放大层主体；明细面板移除日期下方的重复日期范围，把 `会话 / API 等价成本 / 缓存输入占比` 移到日期右侧；放大模式明细同样可收起，收起后大图占满宽度，展开时以右上浮层展示紧凑明细，避免切出整列空白。
- 当前结果：默认账本页优先展示完整趋势图；用户需要查看具体日期或小时数据时，点击点位或 `明细` 按钮即可展开，展开后也可再次隐藏；放大视图隐藏明细时为全幅曲线，展开明细时曲线仍保持主体宽度。
- 验证方式：执行 `npm run typecheck`；执行 `npm run verify:ledger`；执行 `npm run build`；生成并人工检查 `local_dev_work/ledger-1360x900-dev5-final.png` 和 `local_dev_work/ledger-expanded-detail-cdp-direct-1360x900-dev5.png`；执行 `git diff --check`。

## [2026-06-30] v0.3.0-dev.4 fix: 修正刷新状态与趋势曲线辨识度

- 开发原因：用户反馈手动刷新后仍一直显示 `数据过期`，并指出 `Token 走势拆解` 多条曲线颜色过于接近，难以区分不同输入输出类型。
- 实现方式：将项目版本从 `v0.3.0-dev.3` 提升到 `v0.3.0-dev.4`；调整 `collectCodexData` 的 `sourceStatus` 判定，有可解析 token 事件时即标记为 `已观测`，不再因最新 token 事件超过 `45` 分钟而降级为 `数据过期`；超过 `45` 分钟的最近活动只写入 `sourceHealth.notes` 和刷新反馈里的 `最新观测` 信息；将挂件中的 `最近刷新` 改为 `最近观测`；把趋势曲线色板改为蓝、紫、橙、青、绿、玫红六个差异更大的颜色；同步更新数据合同、UI Contract、组件映射和页面设计规格。
- 当前结果：刷新成功但最近没有新 Codex token 事件时，顶部状态显示 `已观测`，刷新反馈继续说明最新观测时间；趋势图默认可见曲线之间的色相差异更明显。
- 验证方式：执行 `npm run typecheck`；执行 `npm run verify:ledger`；执行 `npm run build`；使用编译后的 `DashboardService.getSnapshot(true, "manual")` 验证 `sourceStatus=observed`；执行 `npm run capture:overview`、`npm run verify:quota`、`npm run verify:overview`；生成并人工检查 `local_dev_work/ledger-1360x900-dev4.png`；执行 `git diff --check`。

## [2026-06-29] v0.3.0-dev.3 feat: 实现趋势平滑曲线与放大查看

- 开发原因：用户确认按上一轮规划实施，要求把 `Token 走势拆解` 的直线折线改为更自然的曲线，并增加可全截面看图的放大功能。
- 实现方式：将项目版本从 `v0.3.0-dev.2` 提升到 `v0.3.0-dev.3`；把趋势交互状态上提到 `LedgerPage`，由原卡片和放大层共享 `trendPeriod / visibleTrendSeries / selectedTrendBucketKey`；新增受约束的 Catmull-Rom 到 cubic Bezier 平滑 SVG path，保留真实点位和命中区；新增 `放大查看` 图标按钮、主内容区覆盖层、大尺寸趋势图、右侧当前粒度表、关闭按钮和 `Esc` 关闭；同步更新图标、样式、账本校验脚本、设计计划、UI Contract、组件映射和页面设计规格。
- 当前结果：`Token 走势拆解` 默认卡片已经使用平滑曲线；用户点击 `放大查看` 后可在主内容区覆盖层中查看大图和当前粒度表，切换粒度、显示 / 隐藏曲线、点击点位都会同步回原卡片；统计口径仍只来自 `snapshot.ledger.trend`。
- 验证方式：执行 `npm run typecheck`；执行 `npm run verify:ledger`；执行 `npm run build`；生成并人工检查 `local_dev_work/ledger-1360x900-dev3.png`、`local_dev_work/ledger-1080x720-dev3.png` 和 `local_dev_work/ledger-expanded-1360x900-dev3.png`；执行 `git diff --check`。

## [2026-06-29] v0.3.0-dev.2 docs: 设计趋势平滑曲线与放大视图

- 开发原因：用户反馈当前 `Token 走势拆解` 折线视觉生硬，并要求先设计放大功能，使曲线图能在更大截面中阅读当前粒度表和多曲线变化。
- 实现方式：将项目版本从 `v0.3.0-dev.1` 提升到 `v0.3.0-dev.2`；更新账本页正式规划、UI Contract、模块合同、组件映射和页面设计规格；明确后续把直线折线改为穿过真实桶点的平滑 SVG 曲线；设计 `放大查看` 图标入口、主内容区覆盖层、大尺寸曲线区、右侧当前粒度表、状态同步和关闭行为；本轮只做设计与口径记录，不改渲染实现。
- 当前结果：下一轮实现已有明确边界：平滑只改变连接形态，不改变 `snapshot.ledger.trend` 桶数据；放大层只复用现有 `日 / 周 / 月`、曲线显隐和选中点位状态，不新增数据源、统计口径或隐私字段。
- 验证方式：执行 `npm run verify:ledger`；执行 `git diff --check`。

## [2026-06-29] v0.3.0-dev.1 feat: 升级账本页趋势为多曲线交互

- 开发原因：用户确认版本应按开发阶段合理提升，并建议 `Token 走势拆解` 改用曲线图，以兼容 `日 / 周 / 月` 粒度、同时展示多种输入输出曲线，并支持点击显示或隐藏曲线。
- 实现方式：将项目版本从 `v0.2.2-dev.79` 提升到 `v0.3.0-dev.1`；重构 `TokenTrendCard` 为本地 SVG 多曲线图，恢复 `日 / 周 / 月` 切换；新增 `总 Token / 输入总量 / 原始输入 / 缓存输入 / 输出 / 推理 Token` 曲线定义和图例显隐状态；点击曲线点位后，右侧显示当前小时或日期的粒度表，列出曲线数值、占比、会话、API 等价成本和缓存输入占比；同步更新账本页 UI Contract、模块合同、组件映射、页面设计规格和账本页校验脚本。
- 当前结果：`Token 走势拆解` 不再局限于周视图和单序列柱图；用户可在日、周、月之间切换，用多曲线比较输入输出变化，并通过图例控制曲线显隐。
- 验证方式：执行 `npm run typecheck`；执行 `npm run verify:ledger`；执行 `npm run build`；生成并人工检查账本页截图；执行 `git diff --check`。

## [2026-06-29] v0.2.2-dev.79 fix: 简化账本页 Token 走势拆解

- 开发原因：用户反馈 `Codex 账本` 中 `Token 走势拆解` 信息过密，在当前窗口大小下横轴 / 纵轴 / 分层比例同时出现导致阅读复杂且比例不明确。
- 实现方式：将 `TokenTrendCard` 从多纵轴堆叠柱改为 `总量走势 + 选中日期拆解`：主图固定展示周视图日期粒度的 `总 Token` 单序列柱图，默认选中窗口内峰值日期；右侧明细用横向构成条展示 `原始输入 / 缓存输入 / 输出`，并把 `推理 Token` 作为输出子集标记，同时列出输入总量、缓存占比、输出、推理 Token、会话和 API 等价成本；移除当前不可有效使用的横轴 / 纵轴选择器；同步调整账本页网格比例、趋势卡高度和明细行高；更新账本页 UI Contract、模块合同、组件映射、页面设计规格和账本页校验脚本。
- 当前结果：趋势卡主图只负责看最近 7 个自然日总量变化，构成拆解集中在选中日期明细中，1360x900 与 1080x720 截图下不再出现趋势明细裁剪或核心文字重叠。
- 验证方式：执行 `npm run verify:ledger`；执行 `npm run typecheck`；执行 `npm run build`；生成并人工检查 `local_dev_work/ledger-1360x900-dev79.png` 与 `local_dev_work/ledger-1080x720-dev79.png`；执行 `git diff --check`。

## [2026-06-29] v0.2.2-dev.78 fix: 临时化刷新反馈并补设置页刷新历史

- 开发原因：用户确认项目继续作为独立应用维护，并指出刷新反馈常驻横条冗余、计费项目概览缺少月周期、总览默认视角应切到计费时间，同时需要确认当前数据是否独立统计。
- 实现方式：将总览默认视角改为 `计费时间`；把刷新反馈条改为仅在刷新中和完成/失败后约 `5s` 临时显示；为 `sourceHealth.refresh` 增加 `trigger`，新增 `sourceHealth.refreshHistory` 记录最近 `30` 次手动、自动、启动和后台刷新；设置页正式接入左下角入口，支持计费月起始日保存并刷新、刷新历史查看和数据边界说明；项目概览计费时间新增 `计费月`，并让 Git 采集器按 `billingMonthStartDay` 采集真实计费月代码活动；同步更新数据契约、组件映射、总览 UI Contract、页面设计规格、README 和隐私说明。
- 当前结果：刷新横条不再常驻；长期刷新记录迁移到设置页；计费时间下项目概览支持 `5H / 周额度 / 计费月`；应用明确独立读取 Codex 与 Git 数据，不使用 DevLedger 运行结果。
- 验证方式：执行 `npm run build`；用编译后的 `DashboardService.getSnapshot(true, "manual")` 与 `"auto"` 验证刷新历史来源；执行 `npm run capture:overview`；生成并目视检查 `local_dev_work/settings-1360x900-dev78.png`；执行 `npm run verify:overview`、`npm run verify:design`、`npm run verify:quota`、`git diff --check`，均通过。

## [2026-06-29] v0.2.2-dev.77 fix: 修正刷新反馈并接入 Codex 增量采集

- 开发原因：用户反馈点击刷新后长时间没有可见变化，需要确认刷新是否生效，并要求刷新时必须有反馈、Codex 会话采集必须增量化，避免每次重复解析大量本地 JSONL。
- 实现方式：为 `DashboardSnapshot.sourceHealth` 增加 `refresh` 反馈字段，记录刷新起止、总耗时、Codex/Git 分段耗时、新解析文件数、缓存复用数和清理数；新增 `CodexSessionCacheStore`，在 `%APPDATA%/codex-companion/codex-session-cache.json` 保存 JSONL 文件签名与解析后的聚合结果，采集器按 `size + mtimeMs` 复用未变化文件；渲染层新增顶部刷新反馈条，手动刷新时按钮显示 `采集中` 并禁用重复点击，完成后展示真实快照来源、耗时和缓存命中摘要；同步更新数据契约、组件映射、总览页 UI Contract、页面设计规格、README 和隐私说明。
- 当前结果：刷新链路仍统一走主进程 `DashboardSnapshot`，但用户可以看到读取缓存、增量采集、后台刷新完成或失败的明确反馈；Codex 会话第二次刷新可复用未变化文件，避免重复解析最近 60 天全部会话。
- 验证方式：执行 `npm run typecheck`；执行 `npm run build:main`；用编译后的 `DashboardService.getSnapshot(true)` 连续刷新两次，第一次解析 `377` 个 Codex JSONL、耗时约 `15.3s`，第二次解析 `0` 个、复用 `377` 个、总耗时约 `5.9s`；执行 `npm run capture:overview` 并目视检查 `1360 x 900` 与 `1080 x 720` 截图；执行 `npm run verify:overview`；执行 `npm run build`；执行 `npm run verify:design`；执行 `npm run verify:quota`；执行 `git diff --check`。

## [2026-06-05] v0.2.2-dev.76 fix: 收敛账本页走势周期并增强分层可读性

- 开发原因：用户复核第二页左上角 `Token 走势拆解` 后指出两类问题：分层展示肉眼不明显，且 `日 / 月` 视角当前显示异常；需要先按约定的数据口径和页面原则收敛可用状态，而不是继续暴露未确认视角。
- 实现方式：在渲染层保留 `DashboardSnapshot.ledger.trend` 的日/月数据合同，但把 `Token 走势拆解` 的 `日 / 月` 标签置为禁用态，当前只允许 `周`；同时给非零 token 分层设置最小视觉高度，并为堆叠段增加分隔线，tooltip 继续展示真实 token、占比、会话和 API 等价成本；同步更新账本页 UI Contract、模块合同、组件映射和页面设计规格。
- 当前结果：第二页左上角不再能切到当前有问题的 `日 / 月` 视角；周视角下 `原始输入 / 缓存输入 / 输出` 的分层即使比例差距较大也能被识别，统计口径不因视觉最小高度而改变。
- 验证方式：执行 `npm run verify:ledger`；执行 `npm run build`；生成并人工检查 `local_dev_work/ledger-1360x900-dev76.png`；执行 `git diff --check`。

## [2026-06-05] v0.2.2-dev.75 fix: 修正账本页密度并降低启动采集卡顿

- 开发原因：提交第二、第三页前复核发现第二页实现与设计图仍有密度偏差，尤其是图表区域过空、表格可见行数不足；同时用户反馈程序打开后非常卡，需按既定“先查数据链路再改实现”的方式定位并修复。
- 实现方式：压缩账本页三段布局比例、卡片内边距、图表柱区和表格行高，让 `周额度账本 / 模型贡献 / 会话归因` 更接近设计图的一屏阅读密度；启动性能方面，主进程改为打开时优先显示缓存快照，实时采集延迟到启动后后台执行，自动刷新从 `60s` 放宽到 `5min`，渲染层不再因缓存快照自动触发强制刷新；同时停用当前 UI 不使用的仓库文件体量扫描，避免每次刷新对全部 tracked files 做 `stat`。
- 当前结果：第二页实现更接近 `v0.3.15` 设计图的层级和密度；程序启动不再立即阻塞在完整 Codex + Git 重采集上，手动刷新和后台更新仍保留；第三页合同状态同步更新为已实现，第二第三页未提交改动准备进入统一提交。
- 验证方式：执行 `npm run typecheck`；执行 `npm run verify:ledger`；执行 `npm run build`；重新生成并人工检查 `local_dev_work/ledger-1360x900-dev75.png` 与 `local_dev_work/repositories-1360x900-dev75.png`；执行 `git diff --check`。

## [2026-06-04] v0.2.2-dev.74 feat: 落地 Codex 账本页新版设计

- 开发原因：用户要求把第二页已确认的 `v0.3.15` 设计图真正落到项目中，并确保实现继续遵守前面约定的数据边界、模块命名、周期语义和排序规则。
- 实现方式：扩展 `DashboardSnapshot.ledger.weeklyPeriods / trend / analysis`，由 `dashboardCollector` 基于真实 `CodexTokenEvent` 生成小时、日期、周段桶以及 `近7天 / 近30天 / 累计` 分析周期；在渲染层把第二页重构为 `Token 走势拆解 / 周期洞察 / 周额度账本 / 模型贡献 / 会话归因`，移除旧的重复额度三卡，并为模型贡献改成表头排序；同步新增 `npm run verify:ledger` 固化设计图、合同、采集器和页面实现的一致性检查。
- 当前结果：第二页已经按设计图落地为真实数据驱动页面；`Token 走势拆解` 支持局部 `日 / 周 / 月`、横轴和纵轴切换，`周期洞察` 与 `模型贡献` 各自支持 `近7天 / 近30天 / 累计`，周额度账本展示日期区间、累计已用、API 等价成本和满额周折算，会话归因仍只展示聚合字段。
- 验证方式：执行 `npm run verify:ledger`；执行 `npm run build`；生成并人工检查 `local_dev_work/ledger-1360x900-dev74.png`；执行 `git diff --check`。

## [2026-06-04] v0.2.2-dev.73 feat: 落地代码仓库页正式实现

- 开发原因：第三页 `代码仓库` 已完成设计收敛，但应用内仍停留在旧的仓库卡片流实现，和合同中的“同步 Git 仓库快照 + 顶部四卡 + 左侧可排序表 + 右侧联动详情”差距较大；需要按前面确认的方法把设计正式落实到项目中，并补齐可验证路径。
- 实现方式：先对齐共享数据合同与采集链路，给 `RepoMetric` 补入 `fullName / lastSyncedAt`，并把仓库汇总中的“近 7 日改动”改成真实滚动 7 天；随后重写渲染层第三页，收回顶栏中部占位文案，改成搜索栏、四张摘要卡、可点击表头排序的仓库详情表、右侧已选仓库详情与专用页脚；同时扩展主进程初始路由能力并新增 `capture:repositories` 截图脚本，用于生成第三页真实 Electron 截图做设计核验。
- 当前结果：第三页现在已经和合同对齐到同一套产品壳层与信息结构，不再展示目录视角、扫描目录、文件体量和本地工作区状态；仓库列表默认按最近提交倒序，可点击表头切换排序，右侧详情改为同步 Git 活动、Codex 投入概览和极简最近提交；数据口径也同步切到“定时同步 Git 快照”视角。
- 验证方式：执行 `npm run build`；执行 `git diff --check`；执行 `npm run capture:repositories` 生成真实 Electron 截图；人工比对实现图与 [docs/assets/design/v0.3.11/repositories-page.png](./docs/assets/design/v0.3.11/repositories-page.png) 的壳层、模块层级和关键信息结构。

## [2026-06-04] v0.2.2-dev.72 docs: 将账本页新命名与周期正式落图

- 开发原因：用户确认第二页的新命名和新周期规则后，要求把这些内容真正落到第二页设计图，而不是继续只停留在合同文字里。
- 实现方式：在保持第一页真实壳层、第二页三段堆叠图和表头排序规则不变的前提下，重出新版账本页状态图；同步让状态图引用切到 `docs/assets/design/v0.3.15/ledger-page.png`，并把 `Token 走势拆解 / 周期洞察 / 模型贡献` 以及 `近7天 / 近30天 / 累计` 写进总页面设计规格与账本页规划文档。
- 当前结果：第二页新的正式图片稿已经不再沿用旧标题，也不再让右侧两个模块继续跟左侧图表共用 `日 / 周 / 月`；当前图上已经能直接看到三处新命名和两个独立周期切换。
- 验证方式：执行 `npm run build`；人工核对新版账本页设计图；执行 `git diff --check`。

## [2026-06-04] v0.2.2-dev.71 docs: 收回第三页为同步 Git 仓库视角

- 开发原因：用户继续审第三页设计后指出三个核心偏差：页面对象不应再写成本地仓库，而应基于定时同步的 Git 信息；`目录视角 / 扫描目录` 没有实际价值；侧栏中还出现了重复的 `设置` 入口。
- 实现方式：回查第一页真实壳层和第三页 `v0.3.10` 状态图，确认偏差集中在数据对象定义、顶栏中部控件和侧栏导航；随后把总页面设计规格升级到 `v0.3.15`，明确第三页改为“定时同步 Git 仓库快照”视角，移除目录相关控件、去掉主导航内重复 `设置`，并同步修订第三页 UI Contract 的字段、页脚数据来源和右侧详情结构；最后按新合同重出 `docs/assets/design/v0.3.11/repositories-page.png`。
- 当前结果：第三页设计现在不再依赖本地目录语义；顶栏中部被收回为空白节奏，内容首行只保留仓库搜索和排序提示；左侧主导航只剩三页主入口，`设置` 只保留左下角一处；右侧详情也不再展示本地工作区状态，而是回到同步 Git 活动、Codex 投入和最近提交这几类更可信的信息。
- 验证方式：执行 `npm run build`；执行 `git diff --check`；人工比对第一页真实截图与第三页新图的侧栏、顶栏和内容首行结构。

## [2026-06-04] v0.2.2-dev.70 docs: 将账本页新命名与周期落到设计图

- 开发原因：用户确认第二页的新命名和周期语义后，要求不再只停留在合同文字里，而要真正落到第二页设计图上。
- 实现方式：延续上一轮已经确认的壳层、图表结构和表头排序规则，继续更新第二页规划文档、总页面设计规格和状态图版本号；随后重出新版账本页状态图，把 `Token 走势拆解 / 周期洞察 / 模型贡献` 三个名称，以及 `近7天 / 近30天 / 累计` 的右侧双模块周期切换直接落到图面。
- 当前结果：第二页最新状态图不再只是布局骨架图；新命名和新周期已经进入正式图片稿，右侧两个模块也不再和左侧走势图共用 `日 / 周 / 月`。
- 验证方式：执行 `npm run build`；人工核对新版账本页设计图是否使用新名称与 `近7天 / 近30天 / 累计`；执行 `git diff --check`。

## [2026-06-04] v0.2.2-dev.69 docs: 调整账本页模块命名与周期口径

- 开发原因：用户继续审第二页设计，认为 `Token 构成与强度 / 强度摘要 / 模型构成` 这三组名称都偏硬，且右侧两个模块虽然明显受周期影响，但继续跟左侧图表共用 `日 / 周 / 月` 并不合适；同时用户明确质疑 `全部` 这种周期文案是否边界太模糊。
- 实现方式：更新第二页规划文档、第二页 UI Contract、第二页模块合同与总页面设计规格，把三个模块统一重命名为 `Token 走势拆解 / 周期洞察 / 模型贡献`；同时把周期规则拆成两套：趋势图保留 `日 / 周 / 月`，右侧两个模块统一改为 `近7天 / 近30天 / 累计`，并在文档里明确不使用 `全部`。
- 当前结果：第二页当前合同已经不再把所有模块硬绑在同一套周期语义上；现在图表负责看走势，右侧两个模块负责看滚动周期聚合，页面解释更顺；当前 `v0.3.13` 图片保留为布局骨架图，下一轮重画时再把新名称和新周期文案落进去。
- 验证方式：执行 `npm run build`；执行 `git diff --check`。

## [2026-06-04] v0.2.2-dev.68 fix: 项目概览改为表头排序

- 开发原因：用户指出总览页项目概览右上角排序按钮不够美观和实用，期望默认按最新项目活动展示，并通过点击表头字段完成排序，第一次正序、第二次倒序。
- 实现方式：先更新总览页 UI Contract、组件映射、分区审计、比例测量和目标审计，明确排序入口归入表头；随后在 `OverviewPage` 中把排序状态改为 `key + direction`，默认 `recent / desc`，新增 `ProjectSortHeader`，让所有表头字段可点击排序，并移除右上角 chip 排序栏；同步增强 `verify:overview` 静态断言。
- 当前结果：项目概览默认按最近活动倒序展示；用户可点击 `项目 / Token / API 等价成本 / 代码行数 / 提交 / 会话 / 最近活动` 表头进行正序 / 倒序切换，项目概览标题区更简洁。
- 验证方式：执行 `npm run build`；逐张生成 `dev68` 自然/计费四张真实 Electron 截图；执行 `npm run verify:overview` 时被既有 5H 额度快照校验假设阻断，当前快照中 `resetsAt` 表现为最近重置点而非周期终点；执行 `git diff --check`。

## [2026-06-04] v0.2.2-dev.67 docs: 按模块合同重画账本页设计图

- 开发原因：用户确认第二页应先按细化后的模块合同重画设计图，并进一步明确 `Token 构成与强度`、`强度摘要` 与 `模型构成` 需要严格体现模块级 `日 / 周 / 月`、固定六项摘要和表头排序，而不是继续沿用上一版状态图里的顶栏时间切换和按钮式排序。
- 实现方式：先核对第一页 `dev61` 真实截图与第二页 `v0.3.7` 旧图的冲突点，随后修订第二页规划文档、第二页 UI Contract 与总页面设计规格，把 `模型构成` 排序统一收敛到表头，升级总规格到 `v0.3.13`；最后按这些规则重出新版账本页状态图并保存到 `docs/assets/design/v0.3.13/ledger-page.png`。
- 当前结果：第二页最新状态图已经从“方向图”收紧为“按模块合同出图”的版本；页面顶栏不再承载 `日 / 周 / 月`，强度摘要统一为 `窗口累计 / 窗口均值 / 峰值位置 / 峰值用量 / 单次峰值 / 缓存输入占比` 六项，模型构成也不再保留额外排序按钮。
- 验证方式：执行 `npm run build`；人工核对新版账本页设计图是否移除了顶栏 `日 / 周 / 月` 与模型构成按钮式排序；执行 `git diff --check`。

## [2026-06-04] v0.2.2-dev.66 fix: 项目概览改为表头排序

- 开发原因：用户指出总览页项目概览右上角排序按钮不够美观和实用，期望默认按最新项目活动展示，并通过点击表头字段完成排序，第一次正序、第二次倒序。
- 实现方式：先更新总览页 UI Contract、组件映射、分区审计、比例测量和目标审计，明确排序入口归入表头；随后在 `OverviewPage` 中把排序状态改为 `key + direction`，默认 `recent / desc`，新增 `ProjectSortHeader`，让所有表头字段可点击排序，并移除右上角 chip 排序栏；同步增强 `verify:overview` 静态断言。
- 当前结果：项目概览默认按最近活动倒序展示；用户可点击 `项目 / Token / API 等价成本 / 代码行数 / 提交 / 会话 / 最近活动` 表头进行正序 / 倒序切换，项目概览标题区更简洁。
- 验证方式：执行 `npm run build`；执行 `npm run capture:overview` 生成 `dev66` 自然/计费四张真实 Electron 截图；执行 `npm run verify:overview`；执行 `git diff --check`。

## [2026-06-04] v0.2.2-dev.65 docs: 协调代码仓库页壳层与第一页一致性

- 开发原因：用户指出第三页当前设计图的左侧边栏和顶部工具栏风格与第一页实际落地界面不一致；继续沿用这版壳层会让第三页看起来像另一套产品，而不是同一个桌面应用内的页面。
- 实现方式：先对照 `local_dev_work/overview-1360x900-dev57.png` 与 `docs/assets/design/v0.3.9/repositories-page.png`，确认冲突点主要集中在左侧品牌区、导航激活态、底部设置区，以及顶部工具栏的结构和控件风格；随后把 `docs/page-design-spec-v0.3.md` 升级到 `v0.3.12`，明确第三页必须直接复用第一页真实左栏与三列顶栏，中部只保留目录视角切换，搜索框下移到内容区；同步更新 `docs/ui-contract/repositories-v0.1.md` 的壳层基准与页面结构，并重出新设计图到 `docs/assets/design/v0.3.10/repositories-page.png`。
- 当前结果：第三页新的壳层约束已经收紧为“左栏逐项对齐第一页、顶栏逐项对齐第一页”；第三页顶部不再使用独立的按钮风格筛选条，搜索和目录过滤回到内容区，右上只保留第一页同风格的 `状态 / 刷新 / 快照`；这样第三页在视觉上会回到与第一页同一套产品语言。
- 验证方式：人工比对第一页真实截图与第三页新图的左栏品牌块、导航激活态、底部设置区、顶栏三列结构和右上操作区；执行 `npm run build`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.64 docs: 抽离账本页强度模块独立合同

- 开发原因：第二页 `Token 构成与强度` 与 `强度摘要` 已经从方向讨论进入细节确认阶段，继续只写在页级规格里不利于逐项确认；同时用户补充了“列表不要额外放排序按钮，优先用点表头正序 / 倒序”的交互偏好，需要沉淀成统一规则。
- 实现方式：新增 `docs/ui-contract/ledger-intensity-modules-v0.1.md`，单独收纳第二页强度模块的时间范围、横轴、纵轴、token 关系、图表堆叠方式、tooltip、强度摘要公式和模型构成排序交互；并把这份模块合同回链到第二页规划文档、第二页 UI Contract 与总页面设计规格中，升级总规格到 `v0.3.11`。
- 当前结果：第二页现在不仅有页级合同，还有针对 `Token 构成与强度 / 强度摘要 / 模型构成` 的独立模块合同；后续继续重画第二页设计图时，可以直接按模块合同核对，不需要再从整页规格里翻找散落规则。
- 验证方式：执行 `npm run build`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.63 docs: 细化账本页强度模块与摘要模块口径

- 开发原因：用户认为第二页新图的 `Token 构成与强度` 与 `强度摘要` 方向正确，但交互和数据口径尚未设计完，例如 `日 / 周 / 月` 影响范围、横轴 / 纵轴可选项、token 关系、tooltip、堆叠方式、左右纵轴和摘要指标计算规则都还不够明确，现阶段直接固化设计图风险较高。
- 实现方式：重新核对 `codexCollector` 的 `TokenBreakdown`、`dashboardCollector` 的事件聚合与 `dev-ledger` 对 `cachedInputTokens / inputTokens / outputTokens / reasoningTokens` 的使用方式，明确 `输入总量` 与 `缓存输入`、`输出` 与 `推理 Token` 的包含关系；随后把这些结论回写到 `docs/ledger-page-design-plan-2026-06-04.md`、`docs/ui-contract/ledger-v0.1.md` 与 `docs/page-design-spec-v0.3.md` 第 3 节，补齐模块级时间范围、横纵轴、堆叠逻辑、tooltip 和强度摘要公式。
- 当前结果：第二页的两个核心模块现在已经从“示意图概念”升级为可执行设计合同；明确了 `日 / 周 / 月` 只作为局部分析状态、`强度摘要` 只跟随时间范围不跟随纵轴漂移、`总 Token` 不再错误地把 `缓存输入` 和 `推理 Token` 当成独立并列段堆叠；当前 `v0.3.7` 账本页图因此应视为阶段图，待这些规则确认后再决定是否重出页面设计图。
- 验证方式：执行 `npm run build`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.62 docs: 精修代码仓库页排序与右侧详情

- 开发原因：用户继续细化第三页设计，要求左侧仓库详情不要再用一排排序按钮，而要改成点击列表头部排序；同时指出右侧新增的一行投入信息比较生硬，希望重做得更自然；另外质疑“最近提交”是否展示过多，需要重新判断其页面价值。
- 实现方式：更新 `docs/page-design-spec-v0.3.md` 到 `v0.3.9`，把第三页排序交互改成“默认按最近提交倒序，点击表头字段切换排序并支持正序 / 倒序”；将右侧投入摘要明确收敛为独立的 `Codex 投入概览` 小分区或 `2 x 2` 紧凑矩阵；同时弱化 `最近提交`，移出顶部四卡，并把详情中的提交展示压缩为最新 `2-3` 条或“最近一次提交 + 查看全部”；同步更新 `docs/ui-contract/repositories-v0.1.md`，并重出新设计图到 `docs/assets/design/v0.3.9/repositories-page.png`。
- 当前结果：第三页新版设计已经把左表排序交互融入表头本身，默认排序语义更自然；顶部第四卡由 `最近提交` 改为 `关联仓库`；右侧 `Codex 投入概览` 从生硬横排改成独立的视觉分区；`最近提交` 保留为“新鲜度证明”和上下文补充，但不再抢主视觉。
- 验证方式：人工核对新版设计图是否体现表头排序、`关联仓库` 替代顶部最近提交、右侧 `Codex 投入概览` 分区，以及最近提交的降级处理；执行 `npm run build`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.61 fix: 默认计费月与自然月对齐

- 开发原因：用户从套餐信息确认当前月度计费从每月 `1` 日开始；此前计费时间下顶部 `本月 Token` 因未直接观测月额度窗口而显示 `未观测`，但 Token 计费月时间窗口已经可以按套餐起始日明确计算。
- 实现方式：在文档和实现中统一口径：计费月 Token 默认从每月 `1` 日 00:00 起算，月层面默认与自然月一致；为 `AppPreferences` 增加 `billingMonthStartDay`，新增 `startOfBillingMonth`，并让 `dashboardCollector` 产出 `billingMonth / previousBillingMonth` 周期，同时保留 `可观测月额度` 只来自 Codex `rate_limits` 的边界。
- 当前结果：计费时间下顶部 `本月 Token` 默认展示与自然月一致的本月 Token，不再显示 `未观测`；后续设置页可以直接接入 `billingMonthStartDay` 让用户选择每月第几天作为计费月起始日。
- 验证方式：执行 `npm run build`；执行 `npm run capture:overview` 生成 `dev61` 自然/计费四张真实 Electron 截图；执行 `npm run verify:overview`；执行 `git diff --check`。

## [2026-06-04] v0.2.2-dev.60 docs: 为代码仓库页补回仓库级投入信息

- 开发原因：用户认可第三页整体结构，但希望再补一些“项目对应的 Token 消耗和对应成本”等信息，并明确要求参考 `dev-ledger` 的 Git 页展示方式。
- 实现方式：先核对 `src/shared/contracts.ts`、`src/renderer/App.tsx` 和 `dev-ledger/src/main.js`，确认当前第三页数据层已有 `repo.tokens.total` 与 `repo.apiCostUsd`，但尚无稳定的仓库级 `30 天成本 / 30 天 Token` 合同；随后把 `docs/page-design-spec-v0.3.md` 升级到 `v0.3.8`，将第三页调整为“顶部四卡仍讲工程活跃，中部左表增加 `Codex 投入` 列，右侧详情补 `累计 Token / 累计 API 成本 / 关联会话 / 最近 Codex 活动`”，并同步更新 `docs/ui-contract/repositories-v0.1.md`；最后按新口径重出设计图并保存到 `docs/assets/design/v0.3.8/repositories-page.png`。
- 当前结果：第三页现在既保留了 `扫描目录 + 活跃度 + 左表右详情` 的主结构，又补回了仓库级 Codex 投入信息；其中 Token / 成本只出现在中部工作台，不抬成首屏主卡，且文档明确当前仍只允许使用累计口径，不伪造 `30 天成本` 等合同外字段。
- 验证方式：人工对照 `dev-ledger` Git 页与新设计图，确认 Token / 成本回到左表和右侧详情而非顶部主卡；执行 `npm run build`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.59 fix: 默认计费月与自然月对齐

- 开发原因：用户从套餐信息确认当前月度计费从每月 `1` 日开始；此前应用因 Codex 原始 `rate_limits` 未暴露月额度窗口，计费时间下顶部 `本月 Token` 显示 `未观测`，但月 Token 时间窗口可以按用户确认的套餐起始日计算。
- 实现方式：先更新数据契约、UI Contract、组件映射、额度审计、分区审计、比例测量和目标审计，明确计费月 Token 默认每月 `1` 日起算且不等同于月额度；随后为 `AppPreferences` 增加 `billingMonthStartDay`，默认值为 `1`，新增 `startOfBillingMonth` 工具，并让 `dashboardCollector` 生成 `billingMonth / previousBillingMonth` 周期；同步增强 `verify:overview` 对计费月起始日和聚合字段的静态检查。
- 当前结果：计费时间下顶部 `本月 Token` 默认与自然月一致，不再显示 `未观测`；`可观测月额度` 仍保持未观测，避免把 Token 时间窗口伪装成真实月额度。后续设置页可直接接入 `billingMonthStartDay`。
- 验证方式：执行 `npm run build`；执行 `npm run capture:overview` 生成 `dev59` 自然/计费四张真实 Electron 截图；执行 `npm run verify:overview`；执行 `git diff --check`。

## [2026-06-04] v0.2.2-dev.58 docs: 重构账本页首屏为强度与周期细账

- 开发原因：用户明确指出 `5H / 周额度` 的限额表达已经在第一页稳定落地，第二页不应再用同样的三张大卡重复首屏；同时第二页应补入类似 `dev-ledger` Codex 页 `Token 构成与强度` 的核心模块，并把 `7 日均值`、`峰值时段`、`峰值日`、`单次峰值` 这类真实高价值信号纳入主结构。
- 实现方式：重新核对 `src/main/collectors/codexCollector.ts`、`src/main/collectors/dashboardCollector.ts`、`src/shared/contracts.ts` 与 `dev-ledger` 数据契约，确认当前底层事件已具备 `timestamp + input / cachedInput / output / reasoningOutput / total`，可以合法支持 `日 / 周 / 月`、`横轴` 和 `纵轴` 切换；随后重写第二页规划文档、`docs/ui-contract/ledger-v0.1.md` 与 `docs/page-design-spec-v0.3.md` 第 3 节，把第二页首屏改成 `Token 构成与强度 + 强度摘要`，并把第一页壳层基线同步切到最新 `dev57` 实际截图。
- 当前结果：第二页设计原则已从“额度三卡 + 账本 + 模型 + 会话”更新为“强度主图 + 峰值摘要 + 周额度账本 + 模型构成 + 会话归因”；页面明确支持 `总 Token / 输入 / 缓存输入 / 缓存输入占比 / 输出 / 推理 Token` 的纵轴口径，且不再重复展示固定月额度或 `剩余 Token` 这类无稳定来源字段。
- 验证方式：执行 `npm run build`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.57 fix: 精修顶部四卡图标和状态标签

- 开发原因：继续按用户对总览页顶部四张指标卡的视觉反馈修正；当前图标、文字和字体方向已正确，但图标与右侧三行文字关系还可更统一，且四卡重复显示正常态 `已观测` 与顶栏全局状态冗余。
- 实现方式：先更新 UI Contract、组件映射、分区审计、比例测量和目标审计，明确正常 `已观测` 不在单卡重复展示、异常态仍显示；随后让 `MetricCard` 仅在 `sourceStatus !== "observed"` 时渲染状态标签，并将图标盒调整为 `64px - 72px`、收紧图标与文字组间距；同步更新 `verify:overview` 静态断言和版本号。
- 当前结果：自然时间四张指标卡不再显示重复 `已观测`，顶部工具栏仍展示全局状态；计费月等异常态仍可在单卡右上角显示；图标高度更接近右侧标题、主数字和说明三行文字总高度，视觉组关系更紧凑。
- 验证方式：执行 `npm run build`；执行 `npm run capture:overview` 生成 `dev57` 自然/计费四张真实 Electron 截图；人工查看 `local_dev_work/overview-1360x900-dev57.png`；执行 `npm run verify:overview`；执行 `git diff --check`。

## [2026-06-04] v0.2.2-dev.56 docs: 重修账本页设计基线与第二页设计图

- 开发原因：第一页已经基本落地，第二页 `Codex 账本` 不应继续沿用第一页旧设计稿做壳层参考；同时旧账本页初稿含有 `剩余 Token`、伪模型名、`上上周` 相对命名、用户/状态/平均响应时长等不符合当前真实数据边界的内容，需要先在设计阶段纠偏。
- 实现方式：先以 `local_dev_work/overview-1360x900-dev53.png` 与计费态实际截图固定统一应用壳层，再对照 `src/shared/contracts.ts`、当前 `%APPDATA%/codex-companion/snapshot.json` 和 `dev-ledger/public/dashboard-data.local.json` 梳理账本页可展示字段；新增 `docs/ledger-page-design-plan-2026-06-04.md` 与 `docs/ui-contract/ledger-v0.1.md`，重写 `docs/page-design-spec-v0.3.md` 第 3 节及 `v0.3.5` 状态图说明，生成新版账本页设计图 `docs/assets/design/v0.3.5/ledger-page.png`，并同步更新路线图与版本号。
- 当前结果：第二页正式设计基线已切换为第一页真实截图；账本页顶部保留 `5 小时额度 / 周额度 / 可观测月额度` 三张卡，但不再展示 `剩余 Token`；中部主表改为按日期区间阅读的 `周额度账本`，允许体现 `117%` 这类累计已用和 `重置 1 次` 等真实周期特征；模型构成改为真实模型标签；会话归因删去无稳定来源的伪字段。
- 验证方式：执行 `npm run build`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.55 docs: 重构代码仓库页设计稿

- 开发原因：第一页已经完成大体落地，第二页也已按真实数据边界重做设计；第三页 `代码仓库页` 仍停留在旧 `v0.3` 初稿。用户要求先沿用前两页的修正方法，重新讨论第三页的主对象、顶部摘要、左中右结构，以及扫描目录和远端信息的作用。
- 实现方式：先对照第一页实际截图 `local_dev_work/overview-1360x900-dev53.png`、现有仓库采集链路和旧版第三页设计图，更新 `docs/page-design-spec-v0.3.md` 到 `v0.3.6`；新增 `docs/ui-contract/repositories-v0.1.md` 固化第三页的壳层基准、数据边界、页面结构、修正原则和后续实施顺序；随后使用 `imagegen` 重出第三页设计图并落盘到 `docs/assets/design/v0.3.6/repositories-page.png`。
- 当前结果：第三页正式收敛为 `扫描目录筛选 + 四张摘要卡 + 可排序 Git 仓库详情表 + 单仓库详情 + 紧凑页脚说明`；首屏移除了 `归因 Token`、`文件体量` 和独立 `GitHub 远端` 大卡；页面主对象统一为本地 Git 仓库，和当前采集模型一致。
- 验证方式：人工核对新设计图与第一页已落地壳层的一致性；执行 `npm run build`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.54 fix: 修正主额度池与昨日代码对比口径

- 开发原因：继续按用户对总览页数据的反馈修正两个问题；当前 5H 额度会被更新时间更新的模型额度池 `codex_bengalfox` 覆盖，导致主额度余量显示错误；顶部 `今日代码改动` 的 `较昨日` 没有读取昨日自然日 Git 行数，导致昨日有数据时仍可能显示 `新增`。
- 实现方式：先更新数据契约、UI Contract、组件映射、额度审计、分区审计、比例测量和目标审计，明确可见 `5H / 周额度` 优先主额度池 `limit_id=codex`，且 `quotaEvidence` 只混合同一额度池样本；随后让 `codexCollector` 保留 `limitId / limitName` 并按主池优先选择快照，让 `dashboardCollector` 过滤异池观测点并把昨日 Git 聚合传入 `previous.yesterday`，让 `gitCollector` 与共享契约补充 `activity.yesterday`；同步增强 `verify:overview` 回归检查。
- 当前结果：当前 live 快照显示 5H 额度周期余量 `78%`、周额度周期余量 `88%`，均来自主额度池；顶部 `今日代码改动` 使用今日 `7383` 行与昨日 `5219` 行计算，截图中显示 `较昨日 +41.5%`。
- 验证方式：执行 `npm run build`；执行 `npm run capture:overview` 生成 `dev54` 自然/计费四张真实 Electron 截图；人工查看 `local_dev_work/overview-1360x900-dev54.png`；执行 `npm run verify:quota`；执行 `npm run verify:overview`；执行 `git diff --check`，仅有 Windows 换行提示。

## [2026-06-04] v0.2.2-dev.53 fix: 修正额度剩余量和截图验收口径

- 开发原因：继续按用户对 `dev52` 的反馈修正总览页；周额度圆环仍使用最近原始 `rate_limits` 余量，可能显示 `100%`，但同一周额度周期的累计 `quotaEvidence.usedPercent` 已经消耗到 `6%+`；顶部四卡图标仍偏小，额度圆环内部文案层级也需要按设计调整。
- 实现方式：先对照 `dev-ledger` 已生成的前几周计费周摘要，更新数据契约、UI Contract、组件映射、分区审计、比例测量、设计 token、目标审计和数据审计；随后将 Codex session 扫描窗口扩展到近 `60` 天，`LimitWindow.usedPercent / remainingPercent` 优先使用当前周期 `quotaEvidence` 显示口径，最近原始 `rate_limits` 仅作降级；同步更新 `verify:quota` 断言、顶部四卡图标尺寸、额度圆环内 `剩余量` 与百分比位置，并要求截图前必须强制生成 `live` 快照。
- 当前结果：周额度圆环和 `verify:quota` 已统一到周期累计余量；当前本机快照显示周额度 `周期余量 91% / 周期累计 9%`；顶部四卡图标最小尺寸提升到 `52px`；截图流程不再允许旧缓存生成当前版本验收图。
- 验证方式：执行 `npm run build`；执行 `npm run capture:overview` 生成 `dev53` 自然/计费四张当前版本截图；执行 `npm run verify:quota`；执行 `npm run verify:overview`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.52 fix: 修正总览页实时刷新与顶部细节

- 开发原因：继续按用户对 `dev51` 的反馈修正总览页；当前页面运行后不会实时更新数据，顶部四卡的 `数据过期` 等状态标签单独占一行，四卡内容左对齐且图标比例不够自适应，顶栏时间视角仍有偏左感。
- 实现方式：先更新 UI Contract、组件映射、分区审计、比例测量、设计 token 文档和目标审计，明确实时刷新广播、四卡右上角状态、内容居中、图标自适应和顶栏三列居中的规则；随后在主进程新增 `dashboard:updated` 广播和 `60s` 自动刷新，预加载层与共享契约暴露 `onDashboardUpdated`，渲染端订阅后静默替换快照；样式层将顶栏改为三列布局，四卡状态固定右上角、内容组居中、指标图标使用 `clamp()` 自适应；同步增强 `verify:overview` 对刷新链路和样式关键不变量的检查。
- 当前结果：启动后台采集、手动刷新、托盘刷新和周期刷新都会统一广播最新快照；页面不再只依赖启动读取一次；顶部四卡状态标签不再占底行，文字和图标关系更接近设计稿，时间视角在顶栏中段居中。
- 验证方式：执行 `npm run build`；执行 `npm run capture:overview` 生成 `dev52` 自然/计费四张当前版本截图；执行 `npm run verify:overview`；执行 `npm run verify:design`；执行 `npm run verify:quota`；执行 `git diff --check` 检查空白问题，仅有 Windows 换行提示。

## [2026-06-04] v0.2.2-dev.51 fix: 精修总览页品牌、额度说明和色阶

- 开发原因：继续按用户对 `dev50` 截图的反馈精修总览页；左侧品牌图标和标题仍有轻微错位，额度卡底部说明占用额外行高，时间视角需要更明确的一行容器，整体字体颜色和状态色阶还需更贴近设计稿。
- 实现方式：先更新 UI Contract、组件映射、设计 token 文档、设计到产品流程、分区审计和视觉测量，明确本轮细节约束；随后将图标资产抽到 `src/renderer/icons.tsx`，调整品牌图标基线、顶栏 `topbar-mode-switch`、额度证据行和颜色 token；同步增强 `verify:overview` 对图标模块与当前结构的检查。
- 当前结果：品牌区图标与标题顶线更接近；额度卡不再渲染独立底部说明行，观测证据并入 `Top 3 模型占比` 标题行；时间视角由单一 inline 容器承载；文字色阶、主蓝、状态色和左侧激活底色进一步收敛。
- 验证方式：执行 `npm run build`；执行 `npm run capture:overview` 生成 `dev51` 自然/计费四张当前版本截图；执行 `npm run verify:overview`；执行 `npm run verify:design`；执行 `npm run verify:quota`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.50 test: 补齐总览页自然/计费双状态截图

- 开发原因：继续补强“按设计稿对照”和“额度数据正确”的证据链；此前 `capture:overview` 只生成默认自然时间截图，无法证明计费时间状态在真实 Electron 中可达，也无法覆盖计费月未观测状态、计费项目周期切换等 UI 回归。
- 实现方式：主进程截图入口新增 `CODEX_COMPANION_OVERVIEW_MODE=billing` 支持，渲染层从 hash 查询参数读取初始 `overviewMode`；`capture:overview` 改为生成自然时间与计费时间各 `1360 x 900`、`1080 x 720` 的四张截图；`verify:overview` 要求四张当前版本截图均存在，并检查截图入口相关实现标记；同步更新 UI Contract、设计流程、分区审计、视觉测量和目标审计。
- 当前结果：页面级验收不再只证明自然时间默认态，计费时间真实页面也纳入截图证据；普通用户默认进入自然时间不变。本轮不改变统计口径、额度计算、默认页面状态或用户手动切换行为。
- 验证方式：执行 `npm run build`；执行 `npm run capture:overview` 生成 `dev50` 自然/计费四张当前版本截图；执行 `npm run verify:overview`；执行 `npm run verify:design`；执行 `npm run verify:quota`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.49 fix: 修正顶部四卡逐卡状态

- 开发原因：继续复核自然时间 / 计费时间切换的数据状态；计费时间下 `billingMonth` 尚未稳定观测时，`本月 Token` 主值会显示 `未观测`，但顶部四卡状态仍统一沿用全局 `sourceHealth.sourceStatus`，可能错误显示 `已观测`。
- 实现方式：先更新 UI Contract、组件映射、分区审计和视觉测量，明确顶部四卡状态必须跟随单卡数据可观测性；随后为 `OverviewMetricCardData` 增加 `sourceStatus`，让 `MetricCard` 使用 `card.sourceStatus` 渲染；当 `billingMonth` 缺失时将计费时间下 `本月 Token` 状态设为 `unobserved`；同步增强 `verify:overview` 静态检查。
- 当前结果：计费时间下未观测的计费月指标不会再显示全局 `已观测`，避免状态和主值互相矛盾；默认自然时间截图布局不变。本轮不改变 Token、额度、成本、Git 聚合、卡片字段或项目概览。
- 验证方式：执行 `npm run build`；执行 `npm run capture:overview` 生成 `dev49` 当前版本截图；执行 `npm run verify:overview`；执行 `npm run verify:design`；执行 `npm run verify:quota`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.48 fix: 修正总览页顶栏时间视角位置

- 开发原因：继续按设计稿分区对照总览页；`dev47` 中 `时间视角 / 自然时间 / 计费时间` 虽然保持单行，但因顶栏使用 `space-between`，控件被推到右侧操作区附近，不符合设计稿“左侧页面识别 / 中部页面控制 / 右侧数据操作”的壳层结构。
- 实现方式：先更新 UI Contract、组件映射、分区审计和视觉测量，明确时间视角应处于顶栏中部；随后将 `.topbar` 改为左侧标题组固定/可收缩宽度、时间视角紧随标题组、右侧操作区 `margin-left: auto` 贴右；同步提升版本号和目标审计截图引用。
- 当前结果：顶部时间视角从右侧操作区旁边回到顶栏中部，仍保持无边框单行文本切换；右侧状态、刷新和快照继续贴右且快照只出现一次。本轮不改变顶部四卡、额度卡、项目概览、设计 token 或任何数据口径。
- 验证方式：执行 `npm run build`；执行 `npm run capture:overview` 生成 `dev48` 当前版本截图；执行 `npm run verify:overview`；执行 `npm run verify:design`；执行 `npm run verify:quota`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.47 fix: 收敛总览页视觉细节

- 开发原因：继续按设计稿对照总览页；当前页面整体方向已接近，但左侧品牌图标与标题存在轻微基线错位，额度卡底部说明重复具体额度窗口名称，顶栏时间视角需要更强单行保护，颜色和文字色阶仍比设计稿偏重。
- 实现方式：先更新 `docs/ui-contract/overview-v0.1.md`、设计 token 文档、设计流程和分区审计，明确品牌基线、额度短句、时间视角 inline-flex 和新色阶；随后调整 `design-tokens.ts`、`styles.css`、品牌 SVG 色值和 `dashboardCollector` 额度注记；同步更新 token 校验和版本号。
- 当前结果：左侧品牌块更接近设计稿顶线对齐；额度注记统一为 `圆环=最近余量；右侧=当前周期累计。`；时间视角保持单行文本切换；整体配色从偏蓝白浮层收敛为更克制的浅蓝白、石墨文字和轻描边。
- 验证方式：执行 `npm run build`；执行 `npm run capture:overview` 生成 `dev47` 当前版本截图；执行 `npm run verify:overview`；执行 `npm run verify:design`；执行 `npm run verify:quota`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.46 test: 增强总览页目标不变量验收

- 开发原因：继续推进“认真对照并争取全部改完”的目标；现有 `verify:overview` 已检查截图和基础文档，但对挂件隐藏、真实 `rate_limits` 采集、连续 token 增量、额度周期证据和近期 UI 细节仍是间接证据，后续容易回退。
- 实现方式：扩展 `scripts/verify-overview-readiness.mjs`，将 `src/main/index.ts`、`codexCollector.ts`、`dashboardCollector.ts`、`docs/data-contract-v0.2.md` 纳入检查，断言 `WIDGET_DISABLED`、`rate_limits`、`total_token_usage`、`quotaEvidence`、`estimatedValueBasisUsedPercent`、`formatQuotaPeriodRange` 和 `tok` 等关键标记；同时增强主进程截图钩子，在 `capturePage()` 触发 `UnknownVizError` 时通过短延迟进行内部重试；同步更新设计流程、分区审计、比例测量、目标审计和版本号。
- 当前结果：页面级验收从“交付物齐套”增强为“交付物齐套 + 原目标关键不变量未回退”；本轮不修改 UI、采集逻辑、额度算法或图标实现。
- 验证方式：执行 `npm run build`；执行 `npm run capture:overview` 生成 `dev46` 当前版本截图；执行 `npm run verify:overview`；执行 `npm run verify:design`；执行 `npm run verify:quota`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.45 docs: 刷新总览页目标审计运行态证据

- 开发原因：继续推进“额度数据接入真实数据”和“认真对照并争取全部改完”的目标；目标完成度审计中的 5H / 周额度运行态摘要仍停留在旧快照，与当前 `snapshot.json` 和 `npm run verify:quota` 输出不一致。
- 实现方式：只读取当前运行态聚合字段，刷新目标审计中的额度周期、Token、API 等价成本、代码行数、会话数、观测证据、圆环余量、价值折算和 sourceHealth 摘要；同步更新分区审计、比例测量和版本号。
- 当前结果：目标审计证据与当前运行态快照保持一致；本轮不改变 UI、额度计算、Token 增量、Git 聚合或图标资产。
- 验证方式：执行 `npm run build`；执行 `npm run capture:overview` 生成 `dev45` 当前版本截图；执行 `npm run verify:overview`；执行 `npm run verify:design`；执行 `npm run verify:quota`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.44 fix: 优化额度周期范围文案

- 开发原因：继续按区块对照总览页设计稿；当前周额度窗口的周期文案会显示成 `周期 09:02 - 09:02`，真实周期边界正确，但前端文案容易被误解为零长度周期。
- 实现方式：更新 UI Contract、组件映射、分区审计、比例测量和目标审计，明确额度周期范围按跨度自适应显示；新增 `formatQuotaPeriodRange`，同日短周期显示 `HH:mm - HH:mm`，跨日短周期显示 `MM/DD HH:mm - MM/DD HH:mm`，周额度等多日周期显示 `MM/DD - MM/DD`；同步提升版本号。
- 当前结果：额度卡保留重置时间和周期范围同一行展示，周额度不再显示两个相同时间点；不改变额度周期计算、Token、成本、代码行数、会话数、圆环余量、观测证据或模型占比。
- 验证方式：执行 `npm run build`；执行 `npm run capture:overview` 生成 `dev44` 当前版本截图；执行 `npm run verify:overview`；执行 `npm run verify:design`；执行 `npm run verify:quota`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.43 fix: 补齐额度 Token 明细单位

- 开发原因：继续按区块对照总览页设计稿；中部额度卡右侧 `Token 用量` 在设计稿中带 `tok` 后缀，当前实现只显示紧凑数字，扫读时不如设计稿明确。
- 实现方式：先更新 UI Contract 和分区审计，明确 `tok` 后缀只用于额度卡右侧 `Token 用量` 明细；随后调整 `QuotaWindowCard` 的 Token 明细值，保留既有 `万 / 亿` 自动单位；同步修正截图自动化，截图模式下禁用硬件加速，主进程捕获失败时非零退出，`capture:overview` 删除旧截图后重试并验证输出非空；同步更新比例测量、目标审计和版本号。
- 当前结果：额度卡右侧 Token 明细更接近设计稿表达；顶部四卡、项目概览表、模型占比、Token 计算、成本折算、额度周期和 Git 统计均不改变。
- 验证方式：执行 `npm run build`；执行 `npm run capture:overview` 生成 `dev43` 当前版本截图；执行 `npm run verify:overview`；执行 `npm run verify:design`；执行 `npm run verify:quota`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.42 fix: 修正顶部四卡新增说明

- 开发原因：继续按区块对照总览页设计稿；当前截图中 `今日代码改动` 在上一周期为 `0`、当前有代码改动时显示 `数据待补齐`，这不是数据缺失，而是百分比分母为 `0`，会误导用户以为 Git 数据未接入。
- 实现方式：更新 UI Contract、分区审计、比例测量和目标审计，明确上一周期为 `0` 且当前大于 `0` 时显示 `较上一周期 新增`；调整 `describeDelta` 和正向色彩判定，让 `新增` 使用正向变化样式；修正真实 Electron 截图钩子，确保 `capturePage()` 偶发失败时也会退出，并给 `capture:overview` 增加单视口超时；同步提升版本号。
- 当前结果：顶部四卡可以区分真实缺数据与新增场景；不伪造 `+100%` 或无限百分比，不改变 Token、代码改动、额度数据或项目聚合口径。
- 验证方式：执行 `npm run build`；执行 `npm run capture:overview` 生成 `dev42` 当前版本截图；执行 `npm run verify:overview`；执行 `npm run verify:design`；执行 `npm run verify:quota`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.41 test: 绑定总览页当前版本截图

- 开发原因：继续推进“认真对照设计稿并争取全部改完”的目标；上一轮 `verify:overview` 已提供页面级验收入口，但仍静态依赖 `dev36` 真实截图，不能证明当前开发版本的视觉证据仍然新鲜。
- 实现方式：新增 `scripts/capture-overview-screenshots.mjs` 和 `npm run capture:overview`，按当前 `package.json` 版本生成 `1360 x 900` 与 `1080 x 720` 总览页真实 Electron 截图；更新 `verify:overview`，从当前版本推导截图后缀并要求对应截图、审计文档和目标审计同步引用；同步更新设计流程、分区审计、比例测量、目标审计和版本号。
- 当前结果：总览页页面级验收不再沿用历史截图；后续版本号提升后，如果没有重新生成当前版本截图，`npm run verify:overview` 会失败。本轮不修改 UI、额度数据、项目聚合或设计 token。
- 验证方式：执行 `npm run build`；执行 `npm run capture:overview`；执行 `npm run verify:overview`；执行 `npm run verify:design`；执行 `npm run verify:quota`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.40 test: 增加总览页级验收命令

- 开发原因：继续推进“认真对照并争取全部改完”的目标；现有 `verify:design`、`verify:quota`、真实截图和分区审计证据分散，缺少一条总览页级命令确认设计图、文档、截图、图标组件、token 和额度真实数据证据齐套。
- 实现方式：新增 `scripts/verify-overview-readiness.mjs` 和 `npm run verify:overview`；脚本检查总览页交付文件、关键文档内容、实现标记、最新截图，并串联执行 `verify-design-tokens` 与 `verify-quota-snapshot`；同步更新设计到产品流程、目标完成度审计和版本号。
- 当前结果：总览页具备页面级可执行验收入口；本轮不修改 UI、数据采集、额度计算或项目聚合逻辑。
- 验证方式：执行 `npm run verify:overview`；执行 `npm run verify:design`；执行 `npm run verify:quota`；执行 `npm run build`；本轮不修改 UI，不生成新截图；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.39 test: 增加设计 token 校验

- 开发原因：继续推进“按流程从设计图过渡到实际产品”的目标；虽然运行时已有 `src/renderer/design-tokens.ts`，但缺少正式 token 文档和可执行校验，后续配色、圆角和核心间距容易在页面迭代中漂移。
- 实现方式：新增 `scripts/verify-design-tokens.mjs` 和 `npm run verify:design`，校验 `styles.css` 中全局 token 引用都已在 `design-tokens.ts` 定义，并锁定关键色阶、圆角和间距；新增 `docs/design-tokens-v0.1.md`，同步更新设计流程、组件映射和目标完成度审计。
- 当前结果：总览页设计 token 从“运行时已有”补齐为“文档化 + 可执行校验”的正式交付物；组件局部变量如 `--quota-progress` 明确不纳入全局 token。
- 验证方式：执行 `npm run verify:design`，确认全局 token 引用和关键视觉变量通过；执行 `npm run verify:quota`；执行 `npm run build`；本轮不修改 UI，不生成新截图；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.38 docs: 刷新总览页目标审计证据

- 开发原因：继续推进“认真对照并争取全部改完”的目标；目标完成度审计虽然已引用 `verify:quota`，但截图和部分运行态摘要仍停留在 `dev25/dev28`，与当前实现证据不一致。
- 实现方式：更新 `docs/goal-audit/overview-goal-completion-audit-v0.1.md`，将实现截图改为 `dev36` 最新 UI 截图，并用当前运行态快照刷新 5H / 周额度周期、Token、观测证据和周额度价值折算摘要；同步提升开发版本号。
- 当前结果：目标审计中的设计证据、额度证据和验证记录与当前实现保持一致；本轮不修改 UI、数据采集、额度计算或项目聚合逻辑。
- 验证方式：执行 `npm run verify:quota`，确认额度快照校验通过；执行 `npm run build`；本轮不修改 UI，不生成新截图；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.37 test: 增加额度快照校验命令

- 开发原因：继续推进“额度数据接入真实数据”的目标；现有额度审计已证明当前实现参考 `dev-ledger` 接入了真实 `rate_limits` 和周期 token 增量，但缺少可重复执行的本地校验命令，后续容易只靠人工读快照判断是否回退。
- 实现方式：新增 `scripts/verify-quota-snapshot.mjs`，提供 `npm run verify:quota`；脚本默认读取运行态 `snapshot.json`，只校验聚合字段，不读取或输出原始会话正文；同步更新数据契约、额度审计和目标完成度审计。
- 当前结果：可以自动断言 5H / 周额度窗口来源、窗口长度、圆环余量、周期边界、`quotaEvidence` 观测证据和价值折算分母，防止额度数据回退到静态或错误口径。
- 验证方式：执行 `npm run verify:quota`，确认 5H / 周额度窗口、周期边界、观测证据和价值折算分母通过；执行 `npm run build`；本轮未修改 UI，不生成新截图；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.36 fix: 对齐项目概览默认周期

- 开发原因：继续对照 `v0.3.3` 自然时间总览页设计稿与 `dev35` 截图，设计稿中项目概览二级周期默认高亮 `周`，当前实现首次进入总览页默认高亮 `日`，导致首屏项目概览更偏当天明细而不是周期概览。
- 实现方式：更新 UI Contract、组件映射和区块审计，明确自然时间默认 `周`、计费时间默认 `周额度`；将 `OverviewPage` 的项目概览默认周期状态从 `day / fiveHour` 改为 `week / weekLimit`。
- 当前结果：项目概览首次进入时更接近设计稿默认高亮和概览口径；未改变项目数据聚合、排序、字段、表格结构或项目保留规则。
- 验证方式：执行 `npm run build`；生成并人工查看 `local_dev_work/overview-1360x900-dev36.png` 与 `local_dev_work/overview-1080x720-dev36.png`，确认自然时间下项目概览默认高亮 `周` 且小窗口仍完整显示；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.35 fix: 顶栏状态胶囊改为文字-only

- 开发原因：继续对照 `v0.3.3` 总览页设计稿与 `dev34` 截图，设计稿右上角状态胶囊只显示 `已观测` 文本，当前实现额外显示状态图标，视觉上更像操作按钮且宽度偏大。
- 实现方式：更新组件映射、UI Contract 和区块审计，明确顶栏状态胶囊文字-only；移除顶栏状态胶囊中的图标渲染，但保留 `status` 图标资产供后续其他场景使用。
- 当前结果：顶部工具栏状态胶囊更接近设计稿；未改变状态枚举、状态文案、刷新按钮、快照时间或数据源判断。
- 验证方式：执行 `npm run build`；生成并人工查看 `local_dev_work/overview-1360x900-dev35.png` 与 `local_dev_work/overview-1080x720-dev35.png`，确认顶栏状态胶囊文字化且时间视角仍单行；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.34 fix: 将总览页数据来源归入项目概览卡

- 开发原因：继续对照 `v0.3.3` 总览页设计稿与 `dev33` 截图，设计稿中的数据来源说明和 `session / archived / 仓库` chips 归属于项目概览卡底部，当前实现放在项目卡外，视觉归属弱于设计稿。
- 实现方式：更新组件映射、UI Contract 和区块审计，明确总览页页脚数据来源归入项目概览卡底部；抽出 `FooterNote` 组件复用同一份 `snapshot.sourceHealth` 与 `snapshot.pricingMeta`，总览页在项目卡内部渲染，账本页和代码仓库页继续在页面底部复用。
- 当前结果：总览页底部可信度信息更接近设计稿的卡片归属；未改变 session / archived / 仓库数量、定价来源文案、项目表数据或任何统计口径。
- 验证方式：执行 `npm run build`；生成并人工查看 `local_dev_work/overview-1360x900-dev34.png` 与 `local_dev_work/overview-1080x720-dev34.png`，确认总览页页脚已归入项目概览卡且小窗口仍完整显示；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.33 fix: 补齐项目概览表格列线

- 开发原因：继续对照 `v0.3.3` 总览页设计稿与 `dev32` 截图，项目概览表格缺少设计稿中的轻量纵向列线，列边界主要依赖空白，账本感和扫读性弱于设计稿。
- 实现方式：更新组件映射、UI Contract 和区块审计，明确项目概览表格保留浅色横向和纵向网格线；仅在 `.project-card` 内为项目概览表格追加弱纵向列线，避免影响会话表或其他页面表格。
- 当前结果：项目概览区更接近设计稿的账本表格结构；未改变项目数据、排序、滚动、项目图标或任何统计口径。
- 验证方式：执行 `npm run build`；生成并人工查看 `local_dev_work/overview-1360x900-dev33.png` 与 `local_dev_work/overview-1080x720-dev33.png`，确认项目表格列线生效且小窗口仍完整显示；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.32 fix: 左侧导航收敛为单行结构

- 开发原因：继续对照 `v0.3.3` 总览页设计稿与 `dev31` 截图，发现左侧导航仍显示二级说明文案，视觉密度高于设计稿，也让导航区承担了不必要的信息摘要职责。
- 实现方式：更新组件映射、UI Contract 和区块审计，明确左侧导航只显示图标和主标签；移除 `NAV_ITEMS.detail` 与设置入口二级说明，并将导航主标签调整为单行居中显示。
- 当前结果：`总览 / Codex 账本 / 代码仓库 / 设置` 更接近设计稿的单行导航结构；未改变路由、页面标题、副标题、图标资产或任何数据口径。
- 验证方式：执行 `npm run build`；生成并人工查看 `local_dev_work/overview-1360x900-dev32.png` 与 `local_dev_work/overview-1080x720-dev32.png`，确认左侧导航单行化生效且小窗口仍完整显示；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.31 fix: 修正额度价值折算分母

- 开发原因：继续对照 `dev-ledger` 的额度口径时发现，`v0.2.2-dev.30` 快照中周额度最近一次原始 `used_percent` 为 `1%`，但当前周额度周期累计 `quotaEvidence.usedPercent` 为 `28%`；旧的套餐价值折算使用最近一次百分比作为分母，会把 `$897.86` API 等价成本放大为约 `$89786.35`，不符合周期累计口径。
- 实现方式：更新数据契约、UI Contract 和额度审计文档，明确圆环余量继续使用最近一次 `rate_limits`，但价值折算必须使用当前周期累计已用百分比；`PeriodMetric.quotaEvidence` 补充 `resetEvents / usageSegments`，`LimitWindow` 增加 `estimatedValueBasisUsedPercent`，并让 `estimatedFullValueUsd / estimatedRemainingValueUsd` 优先使用周期证据分母。
- 当前结果：额度卡可见 UI 不增加复杂字段，仍保持圆环=最近余量、右侧=当前周期累计；数据层和挂件摘要中的套餐价值折算不再混用最近一次百分比。
- 验证方式：执行 `npm run typecheck` 与 `npm run build`；生成并人工查看 `local_dev_work/overview-1360x900-dev31.png` 与 `local_dev_work/overview-1080x720-dev31.png`；读取运行态 `snapshot.json` 聚合摘要，确认周额度 `usedPercent=1%` 继续用于圆环、`estimatedValueBasisUsedPercent=28%` 用于价值折算，`estimatedFullValueUsd` 从错误量级收敛到约 `$3310.09`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.30 fix: 微调顶部四卡内部视觉权重

- 开发原因：`v0.2.2-dev.29` 已确认顶部四卡高度不应继续整体拉高，下一步应进入卡片内部标注；当前图标、标题和主数字视觉权重仍可更接近设计稿。
- 实现方式：更新视觉比例测量、UI Contract、组件映射和分区审计，明确本轮只做四卡内部视觉权重微调；将指标图标块从 `42px` 调到 `44px`，SVG 从 `24px` 调到 `25px`，标题权重提升到 `700`，主数字字号从 `30px` 提升到 `31px`。
- 当前结果：顶部四卡内部视觉锚点更强，仍不改变四卡字段、单位、状态标签、时间视角或任何统计口径。
- 验证方式：执行 `npm run build`；生成并人工查看 `local_dev_work/overview-1360x900-dev30.png` 与 `local_dev_work/overview-1080x720-dev30.png`，确认顶部四卡内部微调未引入换行或页面级溢出；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.29 docs: 复测顶部四卡精修效果

- 开发原因：`v0.2.2-dev.28` 已实现顶部四卡舒展度修正，但视觉比例测量文档仍以 `dev25` 为主要当前实现基线，需要补齐 `dev28` 截图后的实际比例复测，避免后续继续盲目拉高四卡。
- 实现方式：更新 `docs/design-review/overview-visual-measurement-v0.1.md`，补充 `dev28` 的区块比例复测；同步更新分区审计和目标完成度审计，明确顶部四卡已从约 `14.6%` 提升到约 `15.3%`，下一步若继续精修应进入卡片内部标注而不是继续增高区块；提升开发版本号。
- 当前结果：总览页视觉测量闭环更完整，后续精修边界更清晰；本轮不修改运行代码。
- 验证方式：执行 `npm run build`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.28 fix: 增加顶部四卡舒展度

- 开发原因：根据 `v0.2.2-dev.27` 的视觉比例测量，当前顶部四卡高度约 `14.6%`，低于设计稿约 `16.0%`，状态标签与主数字区域的间隔仍偏紧，需要做局部精修。
- 实现方式：先更新 UI Contract、分区审计、比例测量和组件映射，明确本轮只调整 `MetricCard` 自身，不全局拉大间距；随后将指标卡改为内容区与底部状态区两行布局，增加最小高度、内部行距和状态标签底部对齐。
- 当前结果：顶部四卡更接近设计稿的舒展比例，状态标签与主数字 / 变化说明之间留白更明确；四卡字段、数据口径、图标体系和额度真实数据逻辑均未改变。
- 验证方式：执行 `npm run build`；生成并人工查看 `local_dev_work/overview-1360x900-dev28.png` 与 `local_dev_work/overview-1080x720-dev28.png`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.27 docs: 增加总览页视觉比例测量

- 开发原因：继续推进“按区块对照设计稿”的目标，上一轮完成度审计仍偏结论化，缺少设计稿和当前截图之间的可量化比例依据，后续容易再次回到主观判断。
- 实现方式：新增 `docs/design-review/overview-visual-measurement-v0.1.md`，记录设计稿、`1360 x 900` 和 `1080 x 720` 实现截图的尺寸、主要区块比例、当前达标项和后续可精修项；同步在分区审计和目标完成度审计中引用该测量入口；提升开发版本号。
- 当前结果：总览页从“分区审计”进一步补齐为“分区审计 + 比例测量”，明确当前左侧边栏、顶部工具栏、额度卡和小窗口完整性接近设计稿，后续若继续精修应优先处理顶部四卡高度和内部留白。
- 验证方式：执行 `npm run build`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.26 docs: 增加总览页目标完成度审计

- 开发原因：继续推进总览页设计稿落地目标，需要按原始目标逐项核对当前证据，避免只凭“已做很多轮修改”判断完成；同时分区审计和数据契约的版本标头仍停留在旧实现，容易误导后续接手。
- 实现方式：新增 `docs/goal-audit/overview-goal-completion-audit-v0.1.md`，按分区设计对照、文档先行流程、图标资产、真实额度数据、`dev-ledger` 参考和可交付状态逐项列出证据；同步更新分区审计实现基准、数据契约版本和审计入口；提升开发版本号。
- 当前结果：总览页当前状态被明确记录为“达到文档化产品设计目标，可进入用户图审确认；不声明像素级完全一致”。本轮不修改运行逻辑。
- 验证方式：执行 `npm run build`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.25 fix: 收敛总览页品牌对齐、额度卡行高和色阶

- 开发原因：继续根据总览页设计稿和用户反馈修正细节，当前左侧品牌图标与标题仍有轻微错位，额度卡周期范围单独占行导致高度偏大，时间视角需要更强单行约束，整体文字色阶与设计稿仍有差距。
- 实现方式：先更新 UI Contract、组件映射和分区审计，明确品牌文字基线补偿、额度周期与重置时间合并展示、顶部时间视角桌面单行和颜色 token 层级；随后调整 `BrandMark` 所在品牌组样式、`QuotaWindowCard` 周期文案结构、顶部工具栏 nowrap 约束、设计 token、卡片阴影、文字色阶和顶部四卡数字字体。
- 当前结果：总览页在不改变真实额度、Token、项目概览和定价口径的前提下，左侧品牌组更接近设计稿，额度卡不再因周期范围额外多占一行，时间视角在桌面宽度保持单行，正文 / 辅助 / 弱辅助文字层级更清晰。
- 验证方式：执行 `npm run build`；生成并人工查看 `local_dev_work/overview-1360x900-dev25.png` 与 `local_dev_work/overview-1080x720-dev25.png`；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.24 docs: 增加总览页 Token 与额度数据审计

- 开发原因：继续复核总览页真实额度数据时，发现顶部自然日 Token 与当前 5H 额度窗口 Token 差距较大，需要确认是否存在“今日首个 `total_token_usage` 累计快照被误计为今日增量”的风险。
- 实现方式：新增 `docs/data-audit/overview-token-quota-audit-v0.1.md`，只读取 `token_count` 数值字段和时间戳进行聚合审计，不输出原始会话正文、用户输入、模型回复或路径明细；对比错误的窗口内差值方法和当前完整 session 连续差值方法；同步更新数据契约和分区审计入口。
- 当前结果：审计确认当前实现没有把今日首个 `total_token_usage` 累计快照直接计为自然日增量；自然日 Token 与 5H Token 的差异主要来自自然时间周期和当前额度周期不同，本轮不修改运行代码。
- 验证方式：执行只读 Node 聚合审计脚本；执行 `npm run build` 验证文档与版本号更新后工程仍可构建；执行 `git diff --check` 检查空白问题。

## [2026-06-04] v0.2.2-dev.23 fix: 展示额度周期起止时间

- 开发原因：继续复核真实额度数据时，发现顶部自然日 Token 与当前 5H 额度窗口 Token 差距较大；代码已按 `total_token_usage` 差值计算增量，差异主要来自自然日统计与当前额度窗口起止不同。如果总览页不展示额度周期范围，用户容易误判为额度数据错误。
- 实现方式：更新 UI Contract、数据契约、组件映射和分区审计，明确额度卡圆环下方展示当前额度周期起止；`QuotaWindowCard` 使用 `period.startAt / period.endAt` 渲染 `周期 HH:mm - HH:mm`，不改变 token 增量、额度余量、重置识别和周期聚合逻辑。
- 当前结果：5H / 周额度卡在重置时间下方展示当前周期范围，能够解释右侧周期累计 Token 与顶部自然时间累计 Token 的口径差异；底部注记仍保持短句化。
- 验证方式：执行 `npm run build`；生成并人工查看 `local_dev_work/overview-1360x900-dev23.png` 与 `local_dev_work/overview-1080x720-dev23.png`；读取运行态 `snapshot.json` 确认 `fiveHour.startAt/endAt` 与 `weekLimit.startAt/endAt` 已用于界面展示。

## [2026-06-04] v0.2.2-dev.22 fix: 调整项目概览标题区层级

- 开发原因：继续按设计稿分区对照总览页，发现底部项目概览区的 `日 / 周 / 月` 二级周期切换被放在右上角并与排序按钮堆叠；设计稿中周期切换应紧跟 `项目概览` 标题，排序按钮才位于右侧操作区。
- 实现方式：更新 UI Contract、组件映射和分区审计，明确项目概览标题组为 `项目概览 + 二级周期切换`，排序切换独立靠右；调整 `OverviewPage` 结构，将周期 `TextTabs` 移入标题组，将排序 `TextTabs` 保留在右侧；补充标题组和右侧工具区样式。
- 当前结果：项目概览区层级更接近设计稿，左侧显示 `项目概览 日/周/月`，右侧只显示排序按钮；不改变项目表数据口径、排序逻辑和滚动容器。
- 验证方式：执行 `npm run build`；生成并人工查看 `local_dev_work/overview-1360x900-dev22.png` 与 `local_dev_work/overview-1080x720-dev22.png`，确认项目概览标题区在两种窗口下均稳定显示且页面无溢出。

## [2026-06-04] v0.2.2-dev.21 fix: 收敛左侧导航图标体系

- 开发原因：继续按设计稿分区对照总览页，`v0.2.2-dev.20` 的左侧导航仍存在图标语义和视觉容器差异：总览使用网格图标，代码仓库使用立方体图标，且导航图标额外套了白色胶囊，和设计稿的简洁左栏不一致。
- 实现方式：更新 UI Contract、组件映射和分区审计，明确左侧导航固定使用 `首页 / 文档账本 / 代码方块 / 齿轮` 四类本项目自定义内联 SVG；将 `overview` 改为首页图标，`ledger` 改为账本文档图标，`repo` 改为代码方块图标；移除导航图标自身的白色胶囊背景，保留整行浅蓝底作为当前页激活态。
- 当前结果：左侧导航图标语义更贴近设计稿，当前页激活态更轻，仍不使用官方或第三方品牌图标；总览页其他数据口径和额度逻辑未改变。
- 验证方式：执行 `npm run build`；生成并人工查看 `local_dev_work/overview-1360x900-dev21.png` 与 `local_dev_work/overview-1080x720-dev21.png`，确认左侧导航图标、设置入口和整体页面在两种窗口下均稳定显示。

## [2026-06-04] v0.2.2-dev.20 fix: 修正额度圆环口径并补充项目图标

- 开发原因：继续按设计稿分区审计总览页，发现额度卡中心显示 `剩余量`，但圆环弧线仍使用已用百分比，导致 `99% / 100% 剩余` 时视觉上只显示极小一段进度；同时项目概览缺少设计稿中的项目小图标，扫读性不足。
- 实现方式：更新 UI Contract、组件映射、数据契约和分区审计，明确额度圆环中心和弧线都表达最近余量；将 `QuotaWindowCard` 的圆环进度改为 `remainingPercent`，并为 5H / 周额度分别使用蓝色 / 绿色强调；将 Token 图标改为数据栈形态，代码指标图标改为绿色强调；项目列新增按项目名稳定映射颜色的自定义小图标。
- 当前结果：额度圆环不再与中心剩余百分比反向表达；周额度窗口与设计稿一样使用绿色区分；项目概览表具备项目图标和项目名组合，且仍保留全部本地项目。
- 验证方式：执行 `npm run build`；生成并人工查看 `local_dev_work/overview-1360x900-dev20.png` 与 `local_dev_work/overview-1080x720-dev20.png`；读取运行态 `snapshot.json` 摘要确认 `fiveHourRemaining=100 / fiveHourUsed=0`、`weekRemaining=99 / weekUsed=1`、`repoCount=5`、`dayRows=5`、`fiveHourRows=5`。

## [2026-06-04] v0.2.2-dev.19 fix: 收敛总览页视觉细节并保留全部项目

- 开发原因：继续按设计稿和用户反馈复核总览页，发现左侧品牌区图标与标题视觉间距仍不够贴近设计稿，额度卡底部证据文案比契约多写 `额度观测`，时间视角需要强制保持单行，项目表表头和文字层级也仍有细节偏差；同时 `v0.2.2-dev.18` 项目概览只显示当前有活动项目，不符合可滚动查看所有项目的口径。
- 实现方式：更新 UI Contract、组件映射、数据契约和分区审计，补充组件级配色、品牌对齐、单行时间切换、额度卡底部单行证据和项目概览保留全部项目规则；移除 `buildProjectOverviewPeriod` 对无活动项目的过滤；调整品牌区间距和字号、浅色 token、卡片阴影、顶部时间切换 nowrap、额度证据文案、项目表表头大小写和表格文字层级。
- 当前结果：总览页品牌组更接近设计稿，`时间视角 / 自然时间 / 计费时间` 保持单行，额度卡底部显示 `观测 N 次 · 重置 N 次` 且未额外占高，项目表头恢复 `Token` 等正常大小写；自然日和 5H 项目概览均保留全部 5 个本地项目，无活动项目显示 0 / `--`。
- 验证方式：执行 `npm run build`；生成并人工查看 `local_dev_work/overview-1360x900-dev19-ui.png` 与 `local_dev_work/overview-1080x720-dev19-ui.png`；读取运行态 `snapshot.json` 聚合摘要确认 `repoCount=5`、`dayRows=5`、`fiveHourRows=5`。

## [2026-06-04] v0.2.2-dev.18 fix: 收敛额度卡底部说明文案

- 开发原因：`v0.2.2-dev.17` 已将额度观测次数和重置次数展示到总览页，但额度卡底部口径说明仍直接暴露 `rate_limits` 字段名，偏技术化且与设计稿中短句注记风格不一致。
- 实现方式：更新 UI Contract、数据契约、组件映射和分区审计文档，明确总览页额度注记只使用短句，不展开原始字段名和计算公式；将 5H / 周额度卡底部说明分别收敛为 `圆环=最近余量；右侧=当前 5H 周期累计。` 与 `圆环=最近余量；右侧=当前周额度周期累计。`，保留 `额度观测 N 次 · 重置 N 次` 证据展示。
- 当前结果：额度卡底部说明更适合总览页快速阅读，同时仍保留真实额度数据的观测依据；额度计算、圆环余量和右侧周期累计口径均未改变。
- 验证方式：执行 `npm run build` 验证 lint、TypeScript、渲染端打包和主进程编译；生成并人工查看 `local_dev_work/overview-1360x900-dev18.png` 与 `local_dev_work/overview-1080x720-dev18.png`，确认短句注记和观测证据均可见且页面无溢出。

## [2026-06-04] v0.2.2-dev.17 fix: 展示额度周期观测证据

- 开发原因：继续复核额度卡真实数据口径时，确认本项目已经参考 `dev-ledger` 实现了 `rate_limits` 周期边界、重置识别和累计高水位逻辑，但前端额度卡没有展示观测点和重置次数，用户难以判断额度数据为什么可信。
- 实现方式：扩展 `PeriodMetric`，新增 `quotaEvidence` 字段，透出当前额度周期的 `usedPercent / remainingPercent / maxObservedUsedPercent / lastObservedAt / resetCount / observations`；`buildQuotaCyclePeriodMetric` 将已有 `QuotaCycleMetric` 证据写入共享快照；`QuotaWindowCard` 底部注记新增 `额度观测 N 次 · 重置 N 次`；同步更新数据契约、UI Contract、组件映射和分区审计文档。
- 当前结果：5H 与周额度卡继续使用最近 `rate_limits` 余量作为圆环中心，右侧继续使用当前额度周期累计 Token、成本、代码和会话；底部新增观测次数与重置次数，增强额度数据可信度解释。
- 验证方式：执行 `npm run build` 验证 lint、TypeScript、渲染端打包和主进程编译；生成并人工查看 `local_dev_work/overview-1360x900-dev17.png` 与 `local_dev_work/overview-1080x720-dev17.png`，确认新增证据不造成溢出；读取运行态 `snapshot.json` 确认 `fiveHour/weekLimit.quotaEvidence` 已写入观测次数和重置次数。

## [2026-06-04] v0.2.2-dev.16 fix: 收敛左侧品牌标识尺寸与形态

- 开发原因：继续按设计稿分区对照总览页，`v0.2.2-dev.15` 的左侧品牌图标仍带圆角容器和较多内部留白，视觉尺寸明显小于设计稿中的蓝色几何标识，导致品牌区和设计稿仍有差距。
- 实现方式：更新分区审计、UI Contract 和组件映射，明确品牌图标必须是本项目非官方自定义资产，不使用 OpenAI / Codex 官方 logo；将 `BrandMark` 改为更大的蓝色几何 C 形内联 SVG；调整品牌区图标占位从 `52px` 到 `64px`，移除图标外层圆角容器视觉。
- 当前结果：左侧品牌区的图标尺寸、标题起点和整体视觉重心更接近设计稿；导航项、设置入口、挂件隐藏策略和额度真实数据逻辑均未改变。
- 验证方式：执行 `npm run build` 验证 lint、TypeScript、渲染端打包和主进程编译；生成并人工查看 `local_dev_work/overview-1360x900-dev16.png` 与 `local_dev_work/overview-1080x720-dev16.png`，确认品牌区未错位且两种视口均完整显示。

## [2026-06-04] v0.2.2-dev.15 fix: 增加总览页尺寸标注并修正项目区标题

- 开发原因：继续推进总览页与 `v0.3.3` 设计稿的分区对照，`v0.2.2-dev.14` 已解决壳层和顶部工具栏问题，但仍缺少区块尺寸标注基线；同时项目区主标题仍使用“当前周期内的项目消耗与工程活动”，不符合用户确认的“直接项目概览”和设计稿标题。
- 实现方式：在分区审计文档中新增 `dev.15` 尺寸标注基线，按左侧导航、顶部工具栏、顶部四卡、额度卡、项目概览和页脚记录设计稿与实现截图的比例差异；更新 UI Contract 与组件映射，明确项目区主标题只使用 `项目概览`，顶部四卡不得过度压缩；渲染层移除项目区“项目消耗”主标题，样式层轻微增加顶部四卡最小高度和区块间距；同步更新版本号。
- 当前结果：总览页项目区标题与设计稿和用户口径一致；顶部四卡留白更接近设计稿；尺寸对照从主观截图观察升级为可继续迭代的区块比例记录。
- 验证方式：执行 `npm run build` 验证 lint、TypeScript、渲染端打包和主进程编译；生成并人工查看 `local_dev_work/overview-1360x900-dev15.png` 与 `local_dev_work/overview-1080x720-dev15.png`，确认两种视口均完整显示且没有页面级溢出。
- 遗留问题：额度卡高度受真实模型名、Token 数量和本地数据状态影响，当前不通过假数据或硬压内容凑齐设计稿；若继续精修，应基于真实数据样本继续标注额度卡内部行高和模型条布局。

## [2026-06-04] v0.2.2-dev.14 fix: 收敛总览页壳层结构与卡片视觉

- 开发原因：继续对照 `v0.3.3` 总览页设计稿，发现 `v0.2.2-dev.13` 仍存在顶部工具栏层级过高、额外 `桌面总控台` 眉标、右侧工作区外层浮层感过强、卡片渐变和阴影偏重等结构性差异。
- 实现方式：更新总览页分区审计、UI Contract 和组件映射，明确顶部标题与副标题横向组合、禁止额外眉标、右侧主工作区外层不做强浮层；渲染层移除顶部眉标；样式层去掉应用外边距和左右间隔，弱化主工作区、顶部四卡、额度卡和项目概览的渐变、圆角与阴影；同步调整设计 token 与版本号。
- 当前结果：总览页顶部工具栏高度更接近设计稿，右侧内容区更像白底工作区而不是独立大卡片，顶部四卡和中部额度卡的底色、描边和阴影更贴近确认设计图；真实额度周期数据逻辑保持不变。
- 验证方式：执行 `npm run build` 验证 lint、TypeScript、渲染端打包和主进程编译；生成并人工查看 `local_dev_work/overview-1360x900-dev14.png` 与 `local_dev_work/overview-1080x720-dev14.png`，确认两种视口均完整显示且没有页面级溢出。
- 遗留问题：当前真实数据只命中一个项目时，项目概览表比设计稿更空，这是数据状态差异；若继续追求像素级一致，需要进入区块尺寸标注阶段。

## [2026-06-04] v0.2.2-dev.13 fix: 精修总览页区块布局与数据来源展示

- 开发原因：继续按设计稿分区对照总览页，发现顶部四张指标卡仍偏离设计图的左图标、右内容、底部状态结构；额度卡数据行缺少对应小图标；页脚缺少清晰的数据来源与扫描范围提示，影响后续从设计图稳定过渡到产品实现。
- 实现方式：更新总览页 UI Contract、组件映射和分区审计文档，明确顶部指标卡不得重复周期标签，统一为大图标左置、标题数值右置、状态标签底置；为额度卡右侧 `Token / 成本 / 代码 / 会话` 四项补充小图标；补充页脚数据来源文案和 `session / archived / 仓库` 扫描计数胶囊；同步调整渲染组件、样式 token 使用和版本号。
- 当前结果：总览页顶部四卡、额度卡和页脚更接近确认设计图的区块结构；页面继续保持挂件隐藏、额度周期真实数据和小视口不溢出的既有结果。
- 验证方式：执行 `npm run build` 验证 lint、TypeScript、渲染端打包和主进程编译；生成并人工查看 `local_dev_work/overview-1360x900-dev13.png` 与 `local_dev_work/overview-1080x720-dev13.png`，确认标准视口与较小视口均未出现页面级溢出。

## [2026-06-04] v0.2.2-dev.12 fix: 分区对照总览页并接入额度周期真实数据

- 开发原因：用户指出总览页与设计稿仍有较多细节差距，要求按页面区块逐块对照设计图，必要时补充图标资产，并修正额度卡中明显不正确的数据口径；额度真实数据参考 `dev-ledger` 项目的 Codex 采集逻辑。
- 实现方式：新增 `docs/design-review/overview-block-audit-v0.1.md`，按左侧导航、顶部工具栏、顶部四卡、额度卡和项目概览拆分设计对照；更新 UI Contract、组件映射、数据契约和设计到实现流程，明确分区审计、指标图标和额度周期口径；渲染层为顶部四卡补充自定义 SVG 指标图标，为额度卡标题补充小图标；数据层将 Codex token 增量改为优先使用同一 session 内 `total_token_usage` 累计快照差值，并保留无 token 增量的 `rate_limits` 观测点；仪表盘聚合层按 `rate_limits.resets_at + window_minutes` 构建当前 5H / 周额度周期，额度卡圆环使用最近剩余百分比，右侧 Token、成本、会话和模型占比使用当前额度周期真实增量。
- 当前结果：总览页对照方式从整页主观观察升级为分区审计；顶部四卡更接近设计稿的信息层级；额度卡不再把普通时间窗口估算误当成额度周期数据；本地快照中 `windowPeriods.fiveHour/weekLimit` 已输出真实周期边界、Token、成本、模型占比和最新剩余百分比。
- 验证方式：执行 `npm run build` 验证 lint、TypeScript、渲染端打包和主进程编译；使用真实 Electron 截图钩子生成 `1360 x 900` 与 `1080 x 720` 截图并人工对照；读取本地 `snapshot.json` 摘要核对 5H / 周额度周期 start/end、Token、成本、剩余百分比和 Top 模型输出。

## [2026-06-04] v0.2.2-dev.11 fix: 精修总览页品牌区标题与配色细节

- 开发原因：用户反馈总览页已经接近设计，但左侧品牌区图标和标题错位，额度卡重复显示 `额度窗口` 占用一行，顶部 `时间视角` 不应拆成两行，且配色细节仍需按设计图沉淀为文档后再实现。
- 实现方式：更新 `docs/ui-contract/overview-v0.1.md`，新增总览页视觉细节约束，明确颜色、文字、阴影、品牌区、顶部时间切换和额度卡标题规则；调整 `src/renderer/design-tokens.ts` 的浅蓝白背景、主文字、辅助文字、主蓝、青色、边线和阴影 token；将左侧品牌区改为图标与 `Codex Companion` 顶线对齐，说明文字放在标题下方；移除 `QuotaWindowCard` 中重复的 `额度窗口` 辅助行；将顶部 `时间视角 / 自然时间 / 计费时间` 改为单行 flex 展示；同步更新组件映射与版本号。
- 当前结果：品牌区更接近设计图结构，额度卡标题不再多占一行，时间视角切换在同一行内，整体配色更接近设计图的深墨文字、白色卡片、浅蓝描边和轻阴影风格。
- 验证方式：执行 `npm run build` 验证 lint、TypeScript、渲染端打包和主进程编译；使用真实 Electron 截图钩子生成 `1360 x 900` 与 `1080 x 720` 截图并人工对照，两个视口均完整显示且本轮细节点已生效。

## [2026-06-03] v0.2.2-dev.10 fix: 建立真实截图验收并修正总览页溢出

- 开发原因：用户指出挂件应继续隐藏、当前配色和设计稿仍有偏差，且总览页即使全屏也存在内容超出屏幕的问题；同时要求完善页面完善流程，让后续页面能一次性按设计落地。
- 实现方式：保留挂件禁用策略，并在主进程增加仅由环境变量触发的真实 Electron 窗口截图钩子；修正 Vite 生产构建资源路径为相对路径，避免截图和生产启动时出现空白页；将总览页样式按确认设计稿收敛为蓝白浅色、紧凑侧栏和顶部工具栏、三段式视口布局；压缩顶部四卡、中部额度卡和项目表密度；额度卡右侧保留 `Token 用量 / API 等价成本 / 代码行数 / 会话数` 四项核心数据，状态统一放到右上角徽标；项目概览改为占用剩余视口并只在表格内部滚动；同步更新 UI Contract、组件映射和设计到实现工作流，明确 `1360 x 900` 与 `1080 x 720` 真实截图不通过不得提交。
- 当前结果：挂件仍不会创建或显示；总览页在标准窗口和最小窗口下完整显示左侧导航、顶部工具栏、顶部四卡、两张额度卡、项目概览和页脚；配色和卡片密度更接近已确认设计图；后续页面已有可执行的截图验收门禁。
- 验证方式：执行 `npm run build` 验证 lint、TypeScript、渲染端打包和主进程编译；使用 `CODEX_COMPANION_CAPTURE_PATH`、`CODEX_COMPANION_WINDOW_WIDTH`、`CODEX_COMPANION_WINDOW_HEIGHT` 生成 `1360 x 900` 与 `1080 x 720` 真实 Electron 截图并人工查看，两种视口均未出现页面级溢出。

## [2026-06-03] v0.2.2-dev.9 fix: 优化首屏加载与总览页缩放口径

- 开发原因：用户反馈每次启动都需要等待较久才加载数据，且总览页显示不全不应依赖滚轮解决；同时指出额度剩余百分比可能不对，需要认真核对数据来源。
- 实现方式：新增 `pending` 快照状态，`DashboardService.getSnapshot(false)` 优先返回内存缓存、磁盘缓存或轻量采集中快照，真实 Codex / Git 采集转为后台刷新；主进程启动阶段不再 `await loadSnapshot(true)` 阻塞启动；渲染层首屏完成后静默调用 `refreshDashboard()` 替换为 live 快照；为采集过程增加并发保护，避免重复扫描本机 Codex session 与 Git 仓库；额度解析兼容 `used_percent / usedPercent`、`window_minutes / windowDurationMins`、`resets_at / resetsAt`，并按 `剩余百分比 = 100 - used_percent` 展示；总览页应用壳层改为基于桌面基准尺寸的内部缩放，收紧项目表、额度环和模型条比例；同步更新 `overview` UI Contract 与设计交付流程中的加载、缩放和视口约束。
- 当前结果：首屏不再必须等待完整采集才能显示；后台刷新会在 live 数据准备好后替换快照；额度剩余百分比口径回到原始字段语义；总览页在标准桌面窗口下按比例缩放，而不是依赖整体页面滚动。
- 验证方式：执行 `npm run build` 验证 lint、TypeScript、渲染端打包和主进程编译；执行 `npm start` 启动 Electron 运行态验证；用只输出字段摘要的本地脚本检查最新 rate_limits 字段位置与数值，不输出会话正文。
- 遗留问题：本轮尝试截图时系统前台被其他全屏窗口占用，截图未能捕获 Codex Companion 窗口，因此视觉对齐仍缺少可信截图基线；下一步应优先接入自动窗口截图或 Playwright/Electron 截图验证。

## [2026-06-03] v0.2.2-dev.8 fix: 收敛总览页尺寸与配色并暂时隐藏挂件

- 开发原因：用户指出挂件当前应先隐藏，且总览页配色、整体尺寸和区块间距与确认设计图不符，页面在全屏下仍出现超出屏幕范围的问题；同时要求把页面完善流程补强，减少后续返工。
- 实现方式：在 `src/main/index.ts` 中新增挂件禁用开关，停止创建挂件窗口、隐藏托盘中的挂件入口，并将显示/隐藏挂件 IPC 降级为无操作；同步下调主窗口默认尺寸与最小尺寸；在 `src/renderer/design-tokens.ts`、`src/renderer/styles.css` 和 `src/renderer/App.tsx` 中将配色切回设计图确认过的蓝白系，统一应用图标样式，压缩应用壳层、卡片和额度模块的留白，并引入 `page-viewport` 让滚动只发生在内容区内部；更新 `docs/design-to-product-workflow-v0.1.md` 与 `docs/ui-contract/overview-v0.1.md`，新增设计对照、标准视口和全屏校验规则。
- 当前结果：挂件已从当前产品流中临时隐藏；总览页的配色、图标和密度更接近确认图，主页面改为内容区内部滚动，避免整体壳层被撑出屏幕；后续页面落地必须经过设计对照与视口校验。
- 验证方式：已检查当前仓库状态并同步远端；执行 `npm run build` 验证 lint、TypeScript、渲染端打包和主进程编译；执行 `npm start` 启动 Electron 运行态验证；执行 `git diff --check` 检查空白问题。
- 遗留问题：当前环境仍缺少页面级自动截图基线，本轮已把这项检查写进流程，但具体截图用例仍待补充。

## [2026-06-03] v0.2.2-dev.7 feat: 完成总览页首版落地与统一壳层重构

- 开发原因：在总览页设计图、规格文档和 `ui-contract` 确认后，用户要求开始第一个页面的实际落地，并达到可直接测试的水准。
- 实现方式：扩展 `DashboardSnapshot.overview` 数据契约，补充自然时间与额度窗口的对比口径、模型窗口和项目概览聚合；为 Git 采集新增 `fiveHour / weekLimit` 自定义活动窗口；新增 `src/renderer/design-tokens.ts` 统一页面 token；重写 `src/renderer/App.tsx` 与 `src/renderer/styles.css`，落地统一左侧导航、顶部工具栏、顶部四卡、中部 `5H / 周额度窗口`、底部项目概览表，并保留账本页、代码仓库页和挂件的可用状态；新增 `docs/component-map.md` 固化总览页组件映射。
- 当前结果：总览页已按当前确认口径完成首版实现，`自然时间 / 计费时间` 切换、顶部四卡、额度卡和项目概览均可运行；主页面不再暴露挂件按钮，左侧保留固定 `设置` 入口且默认关闭挂件策略继续生效。
- 验证方式：已检查当前仓库状态；执行 `npm run build` 验证 lint、TypeScript、渲染端打包和主进程编译；执行 `npm start` 启动 Electron 运行态验证；执行 `git diff --check` 检查空白问题。
- 遗留问题：当前环境未直接提供 Electron 视觉截图链路，因此本轮完成了构建与启动验证，但总览页页面级截图基线仍待补充。

## [2026-06-03] v0.2.2-dev.6 docs: 完善交付流程并新增总览页 UI Contract

- 开发原因：用户要求把设计交付流程完善到文档里，并开始最终确认第一个页面，避免继续停留在图片与口头解释阶段。
- 实现方式：扩充 `docs/design-to-product-workflow-v0.1.md`，补充目录约定、每页交付清单、三道确认门和当前项目建议；新增 `docs/ui-contract/overview-v0.1.md`，将总览页沉淀为可直接指导开发的最终确认稿；同步更新 `docs/page-design-spec-v0.3.md` 与 `ROADMAP.md` 的当前生效入口和推进状态。
- 当前结果：项目已有更完整的设计交付流程；总览页已进入 Gate B，也就是规格确认阶段，后续可以基于 `ui-contract` 直接进入 token、组件映射和实际开发。
- 验证方式：已检查当前仓库状态；执行 `npm run build` 验证 lint、TypeScript、渲染端打包和主进程编译；执行 `git diff --check` 检查空白问题。

## [2026-06-03] v0.2.2-dev.5 docs: 修正总览页规格并补充设计交付流程

- 开发原因：用户指出当前文档仍错误描述了 `自然时间 / 计费时间` 与顶部四卡的关系，并要求先把文档改正确，同时补一套能够让设计图稳定过渡到真实产品的流程方案。
- 实现方式：直接修正 `docs/page-design-spec-v0.3.md` 的当前生效范围与总览页第 2 节，明确 `自然时间 / 计费时间` 只改变统计口径，不改变顶部四卡字段；将旧设计图章节明确降为历史归档；新增 `docs/design-to-product-workflow-v0.1.md`，基于 Figma Dev Mode、Variables、Code Connect、W3C Design Tokens、Storybook 与 Playwright 的官方资料整理本项目的设计交付流程。
- 当前结果：总览页当前生效规格已与最新口径对齐；项目已有一份可直接复用的“设计图到产品实现”工作流文档，后续页面可以按同一方法进入实际开发。
- 验证方式：已检查当前仓库状态；执行 `git pull --rebase origin main` 同步远端；执行 `npm run build` 验证 lint、TypeScript、渲染端打包和主进程编译；执行 `git diff --check` 检查空白问题。

## [2026-06-03] v0.2.2-dev.4 docs: 重出总览页自然时间与计费时间设计图

- 开发原因：用户要求恢复页级 `自然时间 / 计费时间` 视角，并进一步收敛顶部四卡、中部额度卡与底部项目表的展示方式。
- 实现方式：更新 `docs/page-design-spec-v0.3.md`，追加 `v0.3.3` 总览页覆盖规格；使用内置 `image_gen` 重出两张总览页设计图，分别对应 `自然时间` 和 `计费时间`；将图片保存到 `docs/assets/design/v0.3.3/`；文档中记录图片索引与人工观察。
- 当前结果：总览页已形成 `v0.3.3` 双状态设计稿，顶部四卡不再重复数字，中部固定为 `5H / 周额度窗口`，底部改为带滚动的 `项目概览`。
- 验证方式：已检查当前仓库状态；人工查看两张生成图；执行 `npm run build` 验证 lint、TypeScript、渲染端打包和主进程编译；执行 `git diff --check` 检查空白问题。

## [2026-06-03] v0.2.2-dev.3 docs: 根据反馈生成总览页 v0.3.2 设计图

- 开发原因：用户基于 `S1-S5` 对总览页双状态图提出反馈，要求设置放到最底部、去除快照重复、补充图标体系、时间视角去掉外框、顶部指标卡保持稳定、中部按 5H 和周期用量拆分、底部改为项目周期消耗排行。
- 实现方式：更新 `docs/page-design-spec-v0.3.md`，追加 `v0.3.2` 总览页覆盖规格；使用内置 `image_gen` 生成图标体系稿和总览页月视角稿，保存到 `docs/assets/design/v0.3.2/`；文档中记录图像索引、人工观察和图标一致性风险。
- 当前结果：总览页进入 `v0.3.2` 图像确认阶段，已具备图标体系方向稿和新版月视角总览图；日视角与周视角待月视角方向确认后再补图。
- 验证方式：已检查当前仓库状态；人工查看两张生成图；执行 `npm run build` 验证 lint、TypeScript、渲染端打包和主进程编译；执行 `git diff --check` 检查空白问题。

## [2026-06-03] v0.2.2-dev.2 docs: 生成总览页双状态设计图

- 开发原因：用户反馈文字确认效率低，建议直接出图确认；本轮按图优先方式为总览页生成可确认设计图。
- 实现方式：使用内置 `image_gen` 基于 `v0.3.1` 总览页规格生成两张状态图，分别对应 `自然时间` 和 `计费窗口`；将图片保存到 `docs/assets/design/v0.3.1/`；更新 `docs/page-design-spec-v0.3.md`，加入图片索引、当前观察和 `S1-S5` 图像确认方式。
- 当前结果：总览页已有两张可供确认的新版设计图；后续根据用户对 `S1-S5` 的反馈决定保留、重出或局部调整。
- 验证方式：已检查当前仓库状态；人工查看两张生成图；执行 `npm run build` 验证 lint、TypeScript、渲染端打包和主进程编译；执行 `git diff --check` 检查空白问题。

## [2026-06-03] v0.2.2-dev.1 docs: 修订应用壳层与总览页设计草案

- 开发原因：用户指出三张设计图的左侧边栏和顶部工具栏不一致，且总览页存在设置入口缺失、时间口径切换、额度余量、数据可信度和仓库活跃口径未明确的问题；本轮先完善第一个页面，不进入实际页面开发。
- 实现方式：更新 `docs/page-design-spec-v0.3.md`，补充全局应用壳层规范，固定左侧导航、顶部工具栏和设置入口；修订总览页结构，加入自然时间 / 计费窗口切换，明确额度只能展示剩余百分比、恢复时间和观测状态；将数据可信度从大面板降级为状态标签与底部说明，并建议右侧大面板改为模型用量分析；将仓库活跃拆分为 Codex 投入与 Git 产出两条口径。
- 当前结果：总览页进入 `v0.3.1` 设计讨论稿状态，旧总览页设计图需要按新规格重出；Codex 账本页和代码仓库页暂未二次修订。
- 验证方式：已检查当前仓库状态；执行 `npm run build` 验证 lint、TypeScript、渲染端打包和主进程编译；执行 `git diff --check` 检查空白问题。

## [2026-06-03] v0.2.1-dev.1 docs: 补充页面设计规格并默认关闭挂件

- 开发原因：用户反馈当前应用视觉还不够成熟，要求先暂停实际页面开发，改为先明确各页面展示内容、布局、尺寸和位置，并生成设计图供确认；同时要求桌面挂件先默认关闭。
- 实现方式：将挂件默认配置 `visible` 改为 `false`；新增 `docs/page-design-spec-v0.3.md`，规划总览页、Codex 账本页、代码仓库页的内容结构、布局尺寸、展示方式和设计图提示词；使用 imagegen 生成三张页面设计图并保存到 `docs/assets/design/v0.3/`；更新 `ROADMAP.md`，将下一阶段调整为先确认设计图再开发页面。
- 当前结果：新用户首次启动时不再默认显示挂件；页面改造进入设计确认阶段，实际页面实现暂不推进。
- 验证方式：已检查当前仓库状态；后续执行 `npm run build` 和 `git diff --check` 验证代码与文档变更。

## [2026-06-02] v0.2.0-dev.1 feat: 完成首版可运行 Codex Companion 桌面实现

- 开发原因：用户要求按照既有规划正式进入实施阶段，从空仓库落地首版桌面应用、数据采集、三页界面和桌面挂件。
- 实现方式：建立 `Electron + React + TypeScript + Vite` 项目骨架；实现主进程窗口管理、挂件预设与本地设置持久化；实现 Codex session / `rate_limits` 解析、Git 仓库扫描与代码活动聚合；实现总览页、账本页、代码仓库页、顶部挂件与极简胶囊；补充 `README`、隐私说明、路线图、贡献指南、Issue 模板和 `docs/data-contract-v0.2.md`；同步回写规划状态。
- 当前结果：仓库已具备可构建、可启动的首版桌面应用，能够基于本机 Codex 与 Git 数据展示额度、Token、成本价值和仓库归因；项目对外文档已明确非官方定位与 local-first 隐私边界。
- 验证方式：执行 `git pull --rebase origin main`、`npm run typecheck`、`npm run lint`、`npm run build` 与 `npm start` 启动验证；运行期曾发现 Electron 入口路径错误，已修正为 `dist-electron/main/index.js` 后重新确认主窗口正常拉起。

## [2026-06-02] v0.1.0-dev.1 docs: 初始化 Codex Companion 项目规划

- 开发原因：用户已创建 `gooderno1/codex-companion` 仓库，并要求在本地 `MyCode` 目录下建立项目文件夹，参考 DevLedger 的协作规范先写项目 `AGENTS.md`，第一步先撰写项目开发规划文件。
- 实现方式：克隆远端仓库到本地 `codex-companion` 目录；新增 `AGENTS.md`，将 DevLedger 的协作规范调整为 Codex 专用桌面应用语境；新增 `docs/project-development-plan-2026-06-02.md`，明确产品定位、页面规划、挂件规划、数据架构、技术路线、隐私边界和阶段实施顺序。
- 当前结果：项目已有初始协作规范、开发记录和第一版正式规划文档，尚未进入桌面应用代码实现。
- 验证方式：已执行 `git status`、`git ls-remote`、仓库克隆、初始文件检查和 `git diff --check`；本轮尚未建立构建脚本，因此未执行构建。

# RELEASE NOTES

## Code signing policy

Windows 正式发布的签名范围、角色、人工审批、元数据和验证规则见 [CODE_SIGNING_POLICY.md](./CODE_SIGNING_POLICY.md)。当前定价发布仍为未签名版本；固定 stable Release 自动下载和用户确认安装继续开放，普通退出不安装。如后续取得可用签名，再切换为可信 publisher 校验。

## [2026-12-22] v0.8.12 GPT-6.2 Cyber 定价

- 基于 v0.8.9，包含 v0.8.11-dev.1 的价格收录与 v0.8.12-dev.1 的历史索引修正。v0.8.11 候选未公开。桌面模型计费历史入口留在开发主线验收。
- 每百万普通输入／缓存读取／输出为 API Standard USD 40／2／200，适用企业 Codex Standard 为 1000／50／5000 credits。总览、用量账本、项目详情和额度估算可按当前快照重估已有用量。
- 随应用保留旧价格快照。新版目录列明 API 缓存写入、长上下文和企业价卡的适用条件。精确计费起点仍未知。
- Windows 验证覆盖构建、定价与缓存回归、标签 CI、安装包及稳定更新附件。安装沿用现行未签名策略，由用户确认。 [核查和适用范围](docs/model-pricing-2026-12-22.md)

- 发布验收通过。稳定版提交为 182705574546a54bbdde8ba70c7b7433c056c816，安装包签名状态为 NotSigned。已核对安装包、blockmap、SHA256、latest.yml 和公开稳定更新入口。 [标签 CI](https://github.com/gooderno1/codex-companion/actions/runs/51029464560) · [Windows 打包](https://github.com/gooderno1/codex-companion/actions/runs/51029464557) · [正式 Release](https://github.com/gooderno1/codex-companion/releases/tag/v0.8.12)

## [2026-12-12] v0.8.9 GPT-6.3 Astra 定价

- 基于 v0.8.7，包含 v0.8.9-dev.1。桌面模型计费历史入口留在开发主线。
- 总览、用量账本、项目详情和额度估算中的当前快照可估算 GPT-6.3 Astra。每百万普通输入／缓存读取／输出为 API Standard USD 8／0.40／40，Codex Standard 200／10／1000 credits。升级后已有记录可自动重估。
- 历史费率快照和官方规则可查阅。Windows 安装沿用现行未签名策略，由用户确认。 [核查和适用范围](docs/model-pricing-2026-12-12.md)

- 发布验收通过。稳定版提交为 5eb75a1356cae13f3574ccc91132063c81ef6fb7，签名状态为 NotSigned。安装包、blockmap、SHA256、latest.yml 及公开稳定更新入口均已核验。[标签 CI](https://github.com/gooderno1/codex-companion/actions/runs/48959787311) · [Windows 打包](https://github.com/gooderno1/codex-companion/actions/runs/48959787336) · [正式 Release](https://github.com/gooderno1/codex-companion/releases/tag/v0.8.9)

## [2026-12-04] v0.8.7 GPT-5.6 Sol 公开 credits

- 基于 v0.8.5，包含 v0.8.7-dev.1 定价更新。桌面模型历史入口继续在开发主线验收。
- GPT-5.6 Sol 及 Daybreak Blue 的公开 Codex Standard 估值更新为每百万 Token 125／12.5／750 credits。已有用量会自动重估，原始记录与旧价快照保留。
- 记录 Sol 和 Terra 的 Codex 退出阶段、迁移计划与例外。API USD 价格保持。
- 验证覆盖本地构建、价格与缓存回归、标签 CI、Windows 打包和更新附件。安装沿用未签名策略，由用户确认。[官方依据](docs/model-pricing-2026-12-04.md)
- 发布验收通过。安装包 0.8.7 的签名状态为 NotSigned。安装包、blockmap、SHA256 和 latest.yml 已核对，四项公开下载及稳定更新入口与工作流产物一致。[标签 CI](https://github.com/gooderno1/codex-companion/actions/runs/47307748640) · [Windows 打包](https://github.com/gooderno1/codex-companion/actions/runs/47307748629) · [正式 Release](https://github.com/gooderno1/codex-companion/releases/tag/v0.8.7)

## [2026-12-03] v0.8.5 工作区价卡与缓存写价

- 基于 v0.8.3，包含 v0.8.5-dev.1 定价更新。桌面模型历史入口继续在开发主线验收。
- GPT-5.6 Sol 和 Daybreak Blue 的工作区 Standard 价卡更新。公开 Codex credits 仍列 100／10／500，现行通用估值沿用公开目录。
- GPT-6 Cyber 长上下文 30 分钟／12 小时 API 缓存写价为每百万 Token 50／100 USD。保留旧快照和工作区适用条件。
- 验证覆盖本地构建、价格和历史回归、标签 CI、打包和更新附件。安装包沿用未签名策略，由用户确认安装。[官方依据](docs/model-pricing-2026-12-03.md)
- 发布验收通过。安装包版本为 0.8.5，签名状态为 NotSigned。安装包、blockmap、SHA256 和 latest.yml 均已核对，四项公开下载和稳定更新入口与打包产物一致。[标签 CI](https://github.com/gooderno1/codex-companion/actions/runs/47077472053) · [Windows 打包](https://github.com/gooderno1/codex-companion/actions/runs/47077472143) · [正式 Release](https://github.com/gooderno1/codex-companion/releases/tag/v0.8.5)

## [2026-12-02] v0.8.3 模型计费更新

- 基于 v0.8.1，包含 v0.8.3-dev.1 的定价修正。v0.8.2-dev.1 的桌面历史界面留在开发主线。
- GPT-5.6 Sol API Standard 每百万普通输入／缓存读取／输出由 USD 4／0.40／20 更新为 5／0.50／30。更新缓存写入报价，保留历次快照。
- 「总览」「用量账本」及项目用量详情会自动重估已有记录，无需手动清理缓存。Codex 标准 credits 为 100／10／500。
- 记录 ChatGPT Business Standard 和 Premium 席位截至 12 月 31 日的 Fast 优惠。工作区的实际扣费按适用订阅执行。
- 发布验证覆盖本地构建、价格与重估回归、标签 CI、Windows 打包和 stable 更新附件。安装沿用现行未签名策略，由用户确认。[费率和适用规则](docs/model-pricing-2026-12-02.md)
- Windows 标签 CI 与 Windows 打包成功。安装包为 0.8.3，签名状态为 NotSigned，blockmap 覆盖 103,051,222 个字节。四个公开附件和稳定通道 latest.yml 均与工作流产物一致。 [标签 CI](https://github.com/gooderno1/codex-companion/actions/runs/46852978579) · [Windows 打包](https://github.com/gooderno1/codex-companion/actions/runs/46852978547) · [正式 Release](https://github.com/gooderno1/codex-companion/releases/tag/v0.8.3)

## [2026-11-30] v0.8.1 仓库活动工作台

- 基于 v0.8.0，包含 v0.8.1-dev.2 和 v0.8.1-dev.3 的仓库页修正。
- 打开「代码仓库」即可在同一工作台查看今日、近 7 日、本月代码改动和 Codex 投入，选择一行可查看各时段提交数、新增行、删除行及最近提交。
- 关联本机工作区的仓库标为「本机 Git」，其余仓库读取 GitHub 默认分支并标明分支名。无提交显示零，读取失败显示未知。
- Token、API 等价成本和会话数来自本机 Codex 会话。多个工作树按会话归因汇总投入，代码改动采用所选工作区。
- 已完成 Windows 桌面工作台实测、仓库采集回归和构建。GitHub 数据需要本机 gh 登录。沿用现有设置和未签名 Windows 安装包，由用户确认安装。

### v0.8.1 发布验收

- 主线合入 a2baafb，稳定标签指向 e108d73。[主线 CI](https://github.com/gooderno1/codex-companion/actions/runs/46412462626)、[标签 CI](https://github.com/gooderno1/codex-companion/actions/runs/46412503550) 和 [Windows 打包](https://github.com/gooderno1/codex-companion/actions/runs/46412503503) 均通过。
- [稳定版 v0.8.1](https://github.com/gooderno1/codex-companion/releases/tag/v0.8.1) 已设为 Latest。四项附件与工作流产物的 SHA256 相符，公开 latest.yml 的安装包路径、大小和 SHA512 已核验。
- Windows 安装包共 103050008 字节，差分映射的 4945 块覆盖完整安装包。产品版本 0.8.1，签名状态 NotSigned，SHA256 为 `8e8a0a88a4cb7bc387994c7e7c7669d104ac91d8a33e5da94e22a4f017f368b9`。
- Windows 已安装的 v0.8.0 在「设置 → 应用更新」显示可用版本 v0.8.1，按已有偏好开始下载。安装交由用户确认。

## [2026-11-30] v0.8.0 代码仓库页

- 包含 v0.8.0-dev.2 仓库页修正和 v0.8.0-dev.3 稳定版打包，基于 v0.7.17 稳定版。独立开发的 LifeHub 设备账本和主线的模型计费历史页面保留在各自开发分支与主线。
- 「代码仓库」默认通过已登录的 GitHub CLI 展示当前账号拥有的公开、私有、Fork 和已归档仓库。「组织与协作」可查看其他关联仓库。
- 本机工作区通过 GitHub origin 关联仓库，可分别查看多个工作树的提交、改动与 Codex 活动。账号清单读取失败时仍可查看本机活动。
- 查看云端清单需安装 gh 并登录 github.com。升级沿用现有配置，安装包保持现行未签名策略，安装需要用户确认。
- 仓库分页、空账号、跨主机关联和断网降级已由回归或 Windows 桌面实测覆盖。

### 正式发布验收

- 稳定标签指向 eb61835。[标签 CI](https://github.com/gooderno1/codex-companion/actions/runs/46403858345) 与 [Windows 打包](https://github.com/gooderno1/codex-companion/actions/runs/46403858282) 均通过。[v0.8.0](https://github.com/gooderno1/codex-companion/releases/tag/v0.8.0) 已设为 Latest。
- 四项公开附件的 SHA256 与工作流产物一致。latest.yml 的安装包路径、字节数与 SHA512 相符，blockmap 的 4935 块合计覆盖 103046238 字节。
- Windows 安装包版本 0.8.0，签名状态 NotSigned。SHA256 为 `59de82d9b509bbc19f24d4eb375d3952735324592d51e78d7c57f98ac5596b19`。
- 从 Windows 实际安装的 0.7.17 打开「设置 → 应用更新」，稳定通道显示可用版本 v0.8.0，并按已有偏好开始下载。

## [2026-11-25] v0.7.17 release: 补齐 Rosalind、Cyber 与 Astra Law 计费

- 包含 v0.7.17-dev.1，基于 v0.7.15 稳定版。开发主线的桌面历史入口保留在 v0.7.16 开发迭代。
- 新增五个精确模型 ID 的 API USD 和 Codex credits 标准价。按 11-25 快照重估已记录的用量，旧快照仍可选择；升级无需手动清理缓存。
- 缓存读写、长上下文和促销按官方证据记录。已知未知项及合成验证样例见 [11-25 核查记录](docs/model-pricing-2026-11-25.md)。
- 本地构建、价格与缓存回归、历史估算和现有发布检查通过。

### 正式发布验收

- 发布提交 `ccd01644b5cbf22ef18f94cc969fdd7ab4ea8e46` 的 [CI](https://github.com/gooderno1/codex-companion/actions/runs/45587512168) 与 [Windows 打包](https://github.com/gooderno1/codex-companion/actions/runs/45587512200) 通过。[v0.7.17](https://github.com/gooderno1/codex-companion/releases/tag/v0.7.17) 于 2026-11-25T09:46:10Z 成为 stable Latest。
- 四项附件从公开入口下载后均与工作流产物的 SHA256 一致。latest.yml 的版本、路径、大小和 SHA512 匹配。blockmap 4942 块覆盖全部 103043318 字节。
- 安装包版本 0.7.17，Authenticode 为 `NotSigned`。安装包 SHA256 为 `556a50f6a967ab1335b7a1326d1ac6b5587acd1470ab30278d157209c1fb23a0`。

## [2026-11-18] v0.7.15 release: GPT-6.2 价格与后台完成窗口

- 包含 v0.7.15-dev.1；基于 v0.7.13 稳定版，主线 v0.7.14-dev.1 / dev.2 的桌面历史入口与开发记录留在开发主线。
- Astra / Sol 每百万普通输入、缓存读、输出分别为 USD 8 / 0.40 / 40 与 2 / 0.10 / 10；Codex credits 分别为 200 / 10 / 1000 与 50 / 2.5 / 250。
- 新增速度、缓存写入、长上下文、区域条件及后台窗口规则记录。Ultrafast API / 购买 credits 现行 3 倍至太平洋时间 2027-02-28，后续 6 倍仅记为未来规则；套餐内现行为 6 倍。
- 账本升级后重估旧缓存；额度估算可选择新旧快照。缺生效日和请求配置证据时不推定历史价格或后台折扣。无需手动清缓存。
- 验证：Windows 构建、定价 / 缓存 / 历史估算和现有发布回归。正式标签 CI、打包与公开附件另记录验收。当前仍为未签名版本。
- [完整核查、适用条件与官方来源](docs/model-pricing-2026-11-18.md)。

### 正式发布验收

- 发布提交 a7cbcf13578453a69957c6f315fa4b79365957b5 的 [CI](https://github.com/gooderno1/codex-companion/actions/runs/44276688218) 和 [Windows 打包](https://github.com/gooderno1/codex-companion/actions/runs/44276688123) 均通过。[v0.7.15](https://github.com/gooderno1/codex-companion/releases/tag/v0.7.15) 于 2026-11-18T09:35:57Z 成为 stable Latest。
- 四项匿名下载与工作流、GitHub 附件的 SHA256 一致；latest.yml 的版本、路径、SHA512 与文件大小匹配，stable 更新入口验证通过。
- 安装包版本 0.7.15，签名状态 NotSigned；blockmap 4941 块覆盖全部 103041369 字节。
- 安装包 SHA256：f266aabad77b89b9255fd3ca82c253bf0246e317c74a3998f1e3fa801bff7dab。
- v0.7.16-dev.1 的桌面历史入口同步、中文规则与 v0.7.16-dev.2 验收文档不包含在此稳定安装包中。

## [2026-11-17] v0.7.13 release: GPT-6 Luna 印度区域准入规则

包含 v0.7.13-dev.1。GPT-6 Luna 的印度区域项目在官方地区表中已移除「需联系销售」的标注。图像输入仍需另行审批。 [OpenAI 区域处理指南](https://developers.openai.com/api/docs/guides/data-residency)

- 印度当地项目的 Standard 按量处理仍收取 10% 区域附加费。API USD 和 Codex credits 单价均沿用上一版。
- 升级后可在额度估算选择 11 月 14 日快照重估用量。旧准入条件保存在随包快照与模型计费历史索引中。11 月 17 日为核对日，实际变更日期未知。
- 发布验证覆盖构建、定价与缓存、历史估算、更新与签名策略。v0.7.12-dev.2 桌面历史入口留在开发主线。

### 正式发布验收

- 发布提交 `cdde0fbc930d3af3f570d6d3622973df050fe2d8` 的 [CI](https://github.com/gooderno1/codex-companion/actions/runs/44056037045) 与 [Windows 打包](https://github.com/gooderno1/codex-companion/actions/runs/44056036987) 均通过。[v0.7.13 正式版](https://github.com/gooderno1/codex-companion/releases/tag/v0.7.13) 于 2026-11-17T09:33:47Z 公开。
- 安装包版本为 0.7.13，Authenticode 状态为 NotSigned，SHA256 为 `e6967ca7bbe8592d5c0e0ef634e588e18abbe1dd44d159d0cafb9204ba4f23db`。
- 四项公开下载与工作流的 SHA256 均匹配。blockmap 共 4939 块，覆盖完整安装包的 103039748 字节。stable 更新入口返回相同的 latest.yml。

## [2026-11-14] v0.7.11 release: GPT-6 Luna 区域计费适用条件

包含 v0.7.11-dev.1。GPT-6 Luna 在澳大利亚、印度和日本限当地项目的 Standard 按量处理。地区准入表中，澳大利亚和日本未列额外条件，印度需联系销售开通。三地的图像支持均需另行批准。现行指南未列出原快照的统一 ZDR 前提。[官方区域指南](https://developers.openai.com/api/docs/guides/data-residency)

区域处理附加费仍为 10%。账本按标准价重估；额度估算可选择 11-11 或 11-14 快照。升级无需清理缓存。

Windows 本地构建、定价、历史估算和现有发布回归均通过。

### 正式发布验收

- 发布提交 a8573f550212fc6141258a6e5dfb3cd80fc3ddab 的 [CI](https://github.com/gooderno1/codex-companion/actions/runs/43580255976) 和 [Windows 打包](https://github.com/gooderno1/codex-companion/actions/runs/43580255806) 已通过。[v0.7.11](https://github.com/gooderno1/codex-companion/releases/tag/v0.7.11) 于 2026-11-14T09:26:58Z 成为 stable Latest。
- 四项公开下载的 SHA256 与 GitHub 及工作流一致。blockmap 的 4941 块覆盖全部 103039560 字节，stable 更新入口的 latest.yml 匹配。安装包版本为 0.7.11，签名状态为 NotSigned。
- 安装包 SHA256 为 9be5170bb9811f656026bdd95d9db764251cb07d7d145e4767bcc2b5a64ee465。
- v0.7.11-dev.2 仅记录验收，未进入安装包。

## [2026-11-11] v0.7.10 release: Luna 区域处理与 API Fast 价格

- 包含 v0.7.10-dev.1。新增 GPT-6 Luna 在澳大利亚、印度和日本的 Standard 按量处理条件，补齐七个已支持模型的 API Fast 费率。详见[定价核查与费率表](./docs/model-pricing-2026-11-11.md)。
- 升级后账本按 11-11 标准快照重估，额度估算仍可选 11-05 等旧快照。无需清理个人数据。

- Windows 本地完整构建及用量、历史估算、活动、更新器、通知、比较、启动与签名策略回归通过。

### 正式发布验收

- 提交 842b03c8f3a50b7a678853c5ddc68f4a9b27f626 的 [CI](https://github.com/gooderno1/codex-companion/actions/runs/42974538014) 和 [Windows 打包](https://github.com/gooderno1/codex-companion/actions/runs/42974538104) 均通过。[v0.7.10](https://github.com/gooderno1/codex-companion/releases/tag/v0.7.10) 于 2026-11-11T06:48:58Z 成为 stable Latest。
- 安装包 ProductVersion 为 0.7.10，Authenticode 为 NotSigned。blockmap v2 的 4937 块覆盖 103039291 字节。四项公开下载的 SHA256 均与工作流及 GitHub digest 一致，stable 更新入口的 latest.yml 匹配。
- 安装包 SHA256 为 26463d7b47c3c5131543eb333a1ced96584a6cafe1361a8a0cbba16802d65e95。
- v0.7.10-dev.2 仅记录验收结果，未进入安装包。

## [2026-11-05] v0.7.9 release: GPT-5.6 Sol API 促销期限

- 本地验证：Windows 工作树内完整构建及用量、历史估算、活动、更新器、通知、比较、启动、签名策略回归全部通过。
- 包含 v0.7.9-dev.1，基于 v0.7.8 及其验收文档。
- API 总表和模型详情将促销期限写为 11 月 30 日。Codex credits 和 API Fast 专页仍只承诺至少至 11 月 21 日。未公布后继费率。
- 升级后账本采用 11-05 标准快照；无需清理个人数据。额度估算可选择旧快照，已保存的历史费率不被覆盖。详见[定价核查](./docs/model-pricing-2026-11-05.md)。

### 正式发布验收

- 提交 976e4a2b50ea68969684b51f0c35bc18ce61c1a8 的 CI 41981600819 与 Windows 打包 41981600832 均通过。
- [v0.7.9](https://github.com/gooderno1/codex-companion/releases/tag/v0.7.9) 于 2026-11-05T06:42:01Z 公开为 stable Latest。安装包 ProductVersion 为 0.7.9；Authenticode 为 NotSigned。
- 四项资产的工作流文件、GitHub digest 与匿名下载 SHA256 一致；latest.yml 的版本、文件名、大小和 SHA512 与安装包一致。blockmap v2 的 4938 块覆盖全部 103038606 字节。公开 stable 更新入口已核验。
- Codex.Companion.Setup.0.7.9.exe：103038606 bytes；SHA256 7f1774a24112666da69e36c74d7302c024f739c3943b189b4a3def0fb7d4f994。
- Codex.Companion.Setup.0.7.9.exe.blockmap：108529 bytes；SHA256 01b25045cd26abe46bc4c5b10649e67e503aefb4919bad9684fc6b7c3b263749。
- latest.yml：359 bytes；SHA256 776bfc011abe128883583afcba66814136d132c83beb09cfcbd453a8809c2536。
- SHA256SUMS.txt：99 bytes；SHA256 f2dc7f52992cbe9c80cd2ab85fe9682b1176b45720714302a8b6b644c3aaadb5。
- v0.7.9-dev.2 只补记验收，不进入安装包。

## [2026-10-29] v0.7.8 release: Sol 套餐长上下文规则

### Release 范围

- 包含 v0.7.8-dev.1，基于已验收 v0.7.7 与 v0.7.7-dev.2 验收文档；核心保持远程 v0.2.0-dev.4。
- 新增 GPT-6.1 Sol 套餐内用量免长上下文附加费的审计规则，范围仅 Codex / ChatGPT Work。
- 保留 API >272K 输入请求的加价规则；500K 默认窗口不作为计费阈值。USD / credits 单价、别名与 Standard 估值不变。
- 保留旧快照与未知生效日期，目录更新自动重建仪表盘；无需清理个人数据。沿用未签名发布。详见 [核查记录](./docs/model-pricing-2026-10-29.md)。

### 验证结果

- 完整构建、规则 / 缓存 / 历史重估及全部现有发布相关验证通过；CI 与 Windows 产物验收在公开前完成。
- 合成样例仍为 USD 1.48 / 37 credits（100 万输入含 80 万缓存读、10 万输出）。

### 正式发布验收

- 提交 5a8a0565d03c6e3ef31c3265f4df8262454d1f53 的 CI 40813243469 与 Package Windows 40813248159 均成功。
- 安装包 ProductName 为 Codex Companion，ProductVersion 为 0.7.8，Authenticode 为 NotSigned。
- 四项产物、GitHub digest、匿名下载 SHA256 一致；latest.yml 版本 / 路径 / 大小 / SHA512、blockmap v2 的 4942 块完整覆盖与 stable 更新入口通过。
- Codex.Companion.Setup.0.7.8.exe：103035035 bytes；SHA256 08c30b17e1eb6668b67dc1d6bfb6288456416ebcaa7c9fab4a2a748b9efb4d54。
- Codex.Companion.Setup.0.7.8.exe.blockmap：108641 bytes；SHA256 138ebd078b1488bbb5d7809ffddce3e7efffb7b00cb831110853a24bd33d02aa。
- latest.yml：359 bytes；SHA256 7bcdff83ad773eb998fa1fdc01bb236bd788bd948ec98413b290cb4c9941cc53。
- SHA256SUMS.txt：99 bytes；SHA256 f66fa83c9184bb128923415edf08d93cb115aa1e754dcf14e88d7f7ebde4443c。
- Release 427438691 于 2026-10-29T03:43:22Z 公开为 stable Latest；本次重复草稿 427438690 的资产核对保全后已清理。
- v0.7.8-dev.2 仅补记验收，不进入安装包、不移动 tag、不重新打包。

## [2026-10-27] v0.7.7 release: GPT-6.1 Terra 定价

### Release 范围

- 包含 v0.7.7-dev.1，基于已验收 v0.7.6 与 v0.7.6-dev.2 发布文档；无未验收功能混入。核心保持远程 v0.2.0-dev.4。

### 主要变更与升级

- 新增 GPT-6.1 Terra Standard：每百万输入 / 缓存读 / 输出 USD 1 / 0.05 / 5，Codex credits 25 / 1.25 / 125。
- 保留 Fast、缓存写入、长上下文和地区规则供审计；实际界面仍为标准短上下文快照重估。
- 升级自动重估旧未知金额，无需清理个人数据。旧价格快照、其他模型与历史生效时间语义保持；沿用未签名发布。详见 [核查记录](./docs/model-pricing-2026-10-27.md)。

### 验证结果

- 合成样例：100 万输入含 80 万缓存读、10 万输出为 USD 0.74 / 18.5 credits。
- 完整构建、定价 / JSON 缓存 / SQLite / 历史重估与全部现有发布验证通过；准确 CI 与产物结果见下方正式发布验收。

### 正式发布验收

- 提交 9a7158e6d21821bbc9def0ee90c3b880ccc5fb6e 的 CI 40444664550、Windows Package 40444668602 均成功。
- 安装包 ProductName 为 Codex Companion，ProductVersion 为 0.7.7，Authenticode 为 NotSigned。
- 四项工作流产物、GitHub digest、匿名下载 SHA256 一致；latest.yml 版本 / 路径 / 大小 / SHA512、blockmap 完整范围和 stable 更新入口通过。
- Codex.Companion.Setup.0.7.7.exe：103024376 bytes；SHA256 837ce9702238704b963a8f2d5b195ecc3eab675835c4b4e63beebf943bd93def。
- Codex.Companion.Setup.0.7.7.exe.blockmap：108781 bytes；SHA256 8edd2779b61bfa5d0360e1aeb5236af966c1618cb765618836dd911ba33c3a40。
- latest.yml：359 bytes；SHA256 24e14a934582e700697feb687223e3a21463e25d06e24226516faf1790163c5a。
- SHA256SUMS.txt：99 bytes；SHA256 c55372fe2222f1ec21ffdccffc08ff8c8402a18d1ed31c678302612a2bf66c54。
- Release 425007828 于 2026-10-27T03:35:48Z 公开为 stable Latest；同次重复草稿 425007826 已清理。
- v0.7.7-dev.2 仅补记验收，不进入安装包、不移动 tag、不重新打包。

## [2026-10-24] v0.7.6 release: GPT-6 Sol EU Fast 范围修正

### Release 范围

- 包含 v0.7.6-dev.1，基于已验收 v0.7.5 与发布验收文档；无未验收功能混入，共享核心保持远程 v0.2.0-dev.4。
- v0.7.5-dev.2 验收文档随源码保留，不修改原正式 tag。

### 主要变更与升级

- 按三份官方资料修正 GPT-6 Sol 不支持 EU Fast；EU Standard / Flex / Batch、6.1 Sol / Luna EU Fast 保持。
- 标准 API USD、Codex credits、其他地区 Fast 单价和历史估值不变。旧快照保留，核对日不充当历史生效日。
- 无需清理个人数据；沿用未签名发布与用户确认安装。详见 [定价核查](./docs/model-pricing-2026-10-24.md)。

### 验证结果

- 完整构建、定价 / 缓存 / 历史快照回归和现有发布验证均通过；准确 CI 与产物结果见下方正式发布验收。
- 合成样例：GPT-6 Sol 100 万输入含 80 万缓存读取、10 万输出，新旧快照均为 USD 1.56 / 39 credits。

### 正式发布验收

- 提交 47fa25871940611d7f045d5da24beda0e86cb218 的 CI 40058436877、Windows Package 40058439031 均成功。
- 安装包 ProductName 为 Codex Companion，ProductVersion 为 0.7.6，Authenticode 为 NotSigned。
- 四项工作流产物、GitHub digest、匿名下载 SHA256 一致；latest.yml 版本 / 路径 / 大小 / SHA512、blockmap 完整范围和 stable 更新入口通过。
- Codex.Companion.Setup.0.7.6.exe：103022458 bytes；SHA256 56d72b364419d8cb12715a29643cc5c016982090352f732f1533bfca626f9ab7。
- Codex.Companion.Setup.0.7.6.exe.blockmap：108618 bytes；SHA256 0671d4bff6e38ac353bea61ffadb9fa1479ebf5a87a19413a8ddbe4bdb1e4eb9。
- latest.yml：359 bytes；SHA256 61d046fdb718749642f79a77af79c4d321c879a4cf3f1534e5ef68a167ed284d。
- SHA256SUMS.txt：99 bytes；SHA256 5256a78c5218b408976366ffb4e4a74578c9b6eb28fb4f78ac33522d33e10d8e。
- Release 422491658 于 2026-10-24T03:34:35Z 公开为 stable Latest；同次重复草稿 422491659 已清理。
- v0.7.6-dev.2 仅补记验收，不进入安装包、不移动 tag、不重新打包。

## [2026-10-21] v0.7.5 release: 12 小时缓存写入规则

### Release 范围

- 包含 v0.7.5-dev.1；基于已验收 v0.7.4 与发布验收文档，核心保持远程 v0.2.0-dev.4。
- v0.7.4-dev.2 发布验收文档随源码保留，本轮无未验收功能。

### 主要变更与边界

- 新增 8 个现有模型的 12h 缓存写入审计价格：为普通输入 2.5 倍；默认 30m 仍为 1.25 倍。记录已公布的服务档位、长上下文、重叠写入与升级规则。
- 6.1 Sol Standard 12h 写入 USD 5/M，Fast USD 10/M，Ultrafast USD 30/M；对应长上下文为 USD 10 / 20 / 60。
- 标准输入、缓存读取、输出及 Codex credits 不变；本地数据缺少写入时长与分项，不自动增加历史估值。
- 旧快照和历史未定价边界保留；普通金额缓存与原始索引复用，无需删除会话数据。

### 验证与升级

- 完整构建、定价 / 历史 / 缓存回归及现有发布验证全部通过，准确 CI 和资产结果见下方正式发布验收。
- 合成样例：6.1 Sol 12000 输入含 4000 读取、3000 写30m、4000 写12h及1000普通输入，输入费用 USD 0.0299；原标准样例仍为 USD 1.48 / 37 credits。
- 沿用未签名发布；用户点击“重启并安装”后才安装。来源及证据缺口见 [定价核查](./docs/model-pricing-2026-10-21.md)。

### 正式发布验收

- 提交 2488aafb8588b7d61a6e2c26ca3594c5ab253226 的 CI 39538092852、Windows Package 39538121039 均成功。
- 安装包 ProductName 为 Codex Companion，ProductVersion 为 0.7.5，Authenticode 为 NotSigned。
- 四项工作流产物、GitHub digest、匿名下载 SHA256 一致；latest.yml 版本 / 路径 / 大小 / SHA512、blockmap 完整范围和 stable 更新入口通过。
- Codex.Companion.Setup.0.7.5.exe：103020307 bytes；SHA256 ceb88047368e383498078c55f256547240c44e477721966efa1c73229a8c2614。
- Codex.Companion.Setup.0.7.5.exe.blockmap：108473 bytes；SHA256 30f9533695412d90d7d2895a78c85ac56be0c09e23c181151f0b06ea853c2326。
- latest.yml：359 bytes；SHA256 11a6ece88cae174cebe2068db230c774876187d2169de761e59c095bdcb33c23。
- SHA256SUMS.txt：99 bytes；SHA256 5e0e6a77dfbd2c97583f383efa1a0f0c9634d2313306d6ccba73739ebbd8774d。
- Release 419112201 于 2026-10-21T03:26:52Z 公开为 stable Latest；同次重复草稿 419112205 已清理。
- v0.7.5-dev.2 仅补记验收，不进入安装包、不移动 tag、不重新打包。

## [2026-10-09] v0.7.4 release: Sol Ultrafast 计费规则

### Release 范围

- 包含 v0.7.4-dev.1，基于已验收 v0.7.3 及发布记录；无未验收功能混入，核心保持远程 v0.2.0-dev.4。

### 主要变更与边界

- 补齐 GPT-6.1 Sol Ultrafast：API 与购买 credits 为 Standard 6 倍，订阅内额度消耗为 8 倍。API 短上下文输入 / 缓存读取 / 写入 / 输出为 USD 12 / 0.60 / 15 / 60 每百万 Token。
- 更新 6.1 Sol / 6 Sol / 6 Luna 的 EU Fast 范围，以及 6.1 Sol Ultrafast 的 US / EU / global 支持；保留旧目录和来源。
- 22 模型 Standard 单价不变；应用继续按 Standard 重估，不把未知历史档位套成 Ultrafast，也不把可用日期当作价格历史。
- 普通缓存与账本金额复用；新旧快照估值相同，额度估算原始索引不重建，无需删除 Codex 数据。

### 验证与升级

- 完整构建、定价 / 历史快照 / 缓存复用及现有发布回归全部通过，准确 CI 和资产结果见下方正式发布验收。
- 合成样例：100 万输入含 80 万缓存、10 万输出，Standard 仍为 USD 1.48 / 37 credits，已知短上下文 Ultrafast 情景为 USD 8.88 / 222 credits。
- 沿用未签名发布；点击“重启并安装”才安装。详见 [定价核查](./docs/model-pricing-2026-10-09.md)。

### 正式发布验收

- 提交 bda457ec7508d648042bdddcb08f480a1d5e4fd5 的 CI 37873402354、Windows Package 37873422233 均成功。
- 安装包 ProductName 为 Codex Companion，ProductVersion 为 0.7.4，Authenticode 为 NotSigned。
- 四项工作流产物、GitHub digest 与匿名下载 SHA256 一致；latest.yml 版本 / 路径 / 大小 / SHA512、blockmap 格式与范围、stable 更新入口及匿名 Latest API 均通过核验。
- Codex.Companion.Setup.0.7.4.exe：103017704 bytes；SHA256 06612edaa6d5d7918a578d6961bb480261a7a04bb2aba77ce261748451f451a4。
- Codex.Companion.Setup.0.7.4.exe.blockmap：108551 bytes；SHA256 51da8b10a0675e4647df5ca5238001fe8ed6a81fdb84b221dccc6af24d37fd9b。
- latest.yml：359 bytes；SHA256 c981359b99e713174dddb8e912121bddd478096b091a85b2355cd8bdaf4aaabd。
- SHA256SUMS.txt：99 bytes；SHA256 b4e451e8b0182c0c842ded9ceddb8ab482149f879e93c7e7b4e20be38c286bd4。
- Release 407428223 于 2026-10-09T02:16:18Z 公开为 stable Latest；同次重复草稿 407428224 已清理。
- v0.7.4-dev.2 仅补记发布结果，不进入安装包、不移动 tag、不重新打包。

## [2026-10-08] v0.7.3 release: Rosalind 模型价格

### Release 范围

- 包含 v0.7.3-dev.1；基于已验收 v0.7.2 及发布记录，无未验收功能混入，共享核心保持 v0.2.0-dev.4。

### 主要变更

- 支持 gpt-rosalind-research：每百万输入 / 缓存读取 / 输出，API USD 5 / 0.50 / 25，Codex credits 125 / 12.5 / 625。
- API 官方开始日期为 2026-10-05；本次核对后移出待启用项，不改写旧快照。
- 升级后重估普通缓存与账本中的未定价结果，额度估算原始索引继续复用。

### 验证与升级

- 完整构建、定价 / 缓存 / 历史重估、更新器、通知、同期、自启、签名政策和 git diff --check 全部通过；准确 CI / Windows 打包与资产结果见下方正式发布验收。
- 合成样例：100 万输入含 80 万缓存、10 万输出，USD 3.90 / 97.5 credits。
- 无需删除 Codex 数据；旧缓存首次重估后恢复复用，旧模型标准价格不变。
- 金额为 Standard 快照重估；不将 API 生效日期套入 credits 或整个目录，historical 模式继续保留证据边界。
- 沿用未签名发布，点击“重启并安装”才安装；详细来源见 [核查记录](./docs/model-pricing-2026-10-08.md)。

### 正式发布验收

- 提交 a63b05db8332c5495e3d57760a9df8fabdcbdfc5 的 CI 37717341687、Windows Package 37717346449 均成功。
- 安装包 ProductName 为 Codex Companion，ProductVersion 为 0.7.3，Authenticode 为 NotSigned。
- 四项工作流产物、GitHub digest 与匿名下载 SHA256 全部一致；latest.yml 的版本 / 路径 / 大小 / SHA512、blockmap 格式与范围、stable 入口及匿名 Latest API 均通过核验。
- Codex.Companion.Setup.0.7.3.exe：103017615 bytes；SHA256 640ced925cf387a7c104c530db37e4d1f04e43ab9af7e5f41808953abdf5ae91。
- Codex.Companion.Setup.0.7.3.exe.blockmap：108478 bytes；SHA256 60d3ae11f6dce3635bb4037313789642fb9a825199e1f6c21a51bd23fa0f734a。
- latest.yml：359 bytes；SHA256 2ec6a287beb9b0ee1d8f327a2138c0fa1e285b7dd49c0680c4653c8374a9b9b0。
- SHA256SUMS.txt：99 bytes；SHA256 009bf60561dafa2bb158b7679da3d8b108e52e25d6d0e825dce1f545c1d5ae23。
- Release 406341677 于 2026-10-08T02:25:32Z 公开为 stable Latest；同次重复草稿 406341675 已清理。
- 发布后记录 v0.7.3-dev.2 未进入安装包，仅补记结果，不移动 tag 或重新打包。

## [2026-09-30] v0.7.2 release: GPT-6.1 Sol 模型价格

### Release 范围

- 包含 v0.7.2-dev.1，基于已验收 v0.7.1 及其发布记录，无未验收功能混入。共享核心保持 v0.2.0-dev.4。

### 主要变更

- 新增 GPT-6.1 Sol 标准价：每百万输入 / 缓存读取 / 输出，API USD 2 / 0.10 / 10，Codex credits 50 / 2.5 / 250。
- 区分 Fast 购买 credits 的 2 倍与订阅内额度的 2.5 倍；补充 Astra Ultrafast 6 倍费用 / 8 倍订阅额度的规则证据，估值仍采用 Standard。
- 自动重估普通缓存与账本中的旧未定价用量；额度估算可选择 09-30 快照，旧快照和原始索引保留。

### 验证与升级

- 完整构建、定价 / 缓存迁移 / 额度估算、更新器、通知、同期、自启、签名政策与 git diff --check 全部通过；准确 CI / Windows 打包和四项资产结果见下方正式发布验收。
- 合成样例：100 万输入含 80 万缓存、10 万输出，USD 1.48 / 37 credits；旧模型标准费率不变。
- 无需删除 Codex 数据；首次重估后恢复缓存复用。历史生效价未知时仍显示未定价。
- Fast / Ultrafast、缓存写入、长上下文与地区附加费仍不计入估值。Rosalind 未来 API 价与缺失的 Ultrafast 费率不提前启用。
- 沿用未签名发布，安装仍需用户点击“重启并安装”。详见 [定价核查](./docs/model-pricing-2026-09-30.md)。

### 正式发布验收

- 提交 aaa6cfbedcad4b38e5d86c6bf7ee4c7fe39d1b79 的 CI 36671532156、Windows Package 36671534421 均成功。
- 安装包 ProductName 为 Codex Companion，ProductVersion 为 0.7.2，Authenticode 为 NotSigned。
- 四项工作流产物、GitHub digest 与匿名下载 SHA256 全部一致；latest.yml 的版本 / 路径 / 大小 / SHA512、blockmap 格式与范围、stable 入口及匿名 Latest API 均通过核验。
- Codex.Companion.Setup.0.7.2.exe：103016185 bytes；SHA256 495b064bc1a492d14b3facb6b7440a4142eff41b14be231f16a96e227cf212b8。
- Codex.Companion.Setup.0.7.2.exe.blockmap：108610 bytes；SHA256 dd656fa398003a4938565ab102e1f11fd6ae4f000bf8565a2f6a1e46862c5374。
- latest.yml：359 bytes；SHA256 fe1a44c85e59543565eacc2ea9f02d4873b21d225c27fab302cd620947841cb7。
- SHA256SUMS.txt：99 bytes；SHA256 a4861f7cbb8a9c31e1d2409e607c1be7607b3bf9f52a6c04948f73a43937ad54。
- Release 399733159 于 2026-09-30T05:07:12Z 公开为 stable Latest；同次重复草稿 399733160 已清理。
- 发布后记录 v0.7.2-dev.2 未进入安装包，仅补记结果，不移动 tag 或重新打包。

## [2026-09-23] v0.7.1 release: GPT-6 Sol / Luna 模型价格

### Release 范围

- 包含 v0.7.1-dev.1；基于已验收 v0.7.0，无排除开发版本。共享核心保持 v0.2.0-dev.4。

### 主要变更

- 支持 GPT-6 Sol / Luna 的独立 API USD 与 Codex credits 标准价；旧模型和 Daybreak 别名保持原值。
- Sol 每百万输入 / 缓存 / 输出：USD 2/0.2/10，credits 50/5/250；Luna：USD 0.1/0.01/0.5，credits 2.5/0.25/12.5。
- 升级后自动重估普通缓存和账本历史索引；额度估算可选择 09-23 新快照，旧快照保留。

### 验证与升级

- npm run build、定价 / 用量 / 普通缓存 / SQLite / 额度估算、更新器、通知、同期、开机自启、签名政策及 git diff --check 全部通过；准确 CI / 打包与资产结果见下方正式发布验收。
- 合成样例：100 万输入含 80 万缓存、10 万输出，Sol USD 1.56 / 39 credits，Luna USD 0.078 / 1.95 credits。
- 无需删除 Codex 数据；旧缓存首次重估后恢复复用。金额为标准短上下文快照估值，历史生效价未知时仍为未定价。
- 未来 Rosalind API 价格、Cyber 长上下文待核对项不提前启用。Fast、API 缓存写入、长上下文和地区调整仍不纳入估值。
- 沿用未签名发布；用户点击“重启并安装”才安装。来源和详细边界见 [定价核查](./docs/model-pricing-2026-09-23.md)。

### 正式发布验收

- 提交 c31b849811a3510e2307b93860dc0eed6c06e60d 的 CI 35876369315、Windows Package 35876374875 均成功。
- 安装包 ProductName 为 Codex Companion，ProductVersion 为 0.7.1，Authenticode 为 NotSigned。
- 四项工作流产物、GitHub digest 与匿名公开下载 SHA256 全部一致；latest.yml 的版本 / 路径 / 大小 / SHA512 正确，stable 更新入口与匿名 Latest API 指向本版本。
- Codex.Companion.Setup.0.7.1.exe：103013426 bytes；SHA256 f960984145bfcc3a514eaf62214b2f087d30e1ead847eaf60c692d6b30b1296e。
- Codex.Companion.Setup.0.7.1.exe.blockmap：108654 bytes；SHA256 d8bd8725e99b7c1bd3c51f606f367c641ba4a482ad18b01e711405fe30ea49e0。
- latest.yml：359 bytes；SHA256 127e3d4a3e6f227186baaf4bda20a3d618991fb40ba704ca494adc297d02f9d6。
- SHA256SUMS.txt：99 bytes；SHA256 889df78e5acca9161c07b990fbc0a838978665f1d7475941fb986829827b533a。
- Release 394762398 于 2026-09-23T14:49:56Z 公开为 stable Latest，同次重复草稿 394762400 已清理。
- 发布后记录 v0.7.1-dev.2 未进入安装包：仅补记发布结果，不移动 tag 或重新打包。

## [2026-09-21] v0.7.0 release: 独立额度估算与历史成本详情

### Release 范围

- 包含 v0.7.0-dev.1 的全部功能及 v0.7.0-dev.2 的发布准备；未排除开发版本。
- 合入 PR #1；共享核心固定远程 tag @lifeinhand/codex-usage-core@0.2.0-dev.4，模型价格继续使用 2026-09-19 快照。

### 主要变更与修复

- 新增一级“额度估算”，提供月度标准 API 等价成本、模型与每日用量详情，以及周窗口满额等价值和计算依据。
- 支持近 6 / 12 个月、全部历史、自定义日期、价格快照切换、表头升降序、分页与页面状态恢复；Token 与总览统一换算为万 / 亿。
- 周窗口按实际比例增量分段估算，展示样本门槛、经验 P10–P90、时间对齐敏感性及剔除原因；不把估值当作官方套餐预算。
- 后台线程与独立 SQLite 原始索引支持增量更新、归档去重和跨重启复用；价格变化只重算估值。
- 共享核心复用历史回看中的时间解析，固定 55,866 条真实观测的完整结果与旧版一致；官方当前余量、通知及挂件口径保持不变。

### 验证结果

- 开发版本完整构建与 CI 35617828487 通过；覆盖估算、定价、用量、当前额度、历史详情、更新器、通知、同期、开机自启和签名政策。
- Electron 真实数据通过日期筛选、排序、详情、价格口径切换、状态恢复及两种窗口尺寸检查；550 个文件的缓存命中查询约 1.24s，重启首次派生分析约 17.49s。
- 正式 tag 固定提交 03fa1c33bb6b2d376ac2dc09ca01aaa94ba2df6e；CI 35618501379 与 Windows Package 35618501782 均成功。
- 安装包和应用主程序 ProductName 为 Codex Companion、ProductVersion 为 0.7.0，Authenticode 为 NotSigned；安装包内 ASAR 的 Worker、SQLite、价格资源及重启索引复用验证通过。
- 四项工作流产物、GitHub digest 与匿名公开下载 SHA256 全部一致；latest.yml 版本 / 路径 / 大小 / SHA512、stable 更新入口与 Latest Release API 一致。

### Release 资产校验

- Codex.Companion.Setup.0.7.0.exe：103009462 bytes；SHA256 710f4f7a0acea7f6b321e0de9a595a8de49b05cba10944fc9006dc7fe2aedb5e。
- Codex.Companion.Setup.0.7.0.exe.blockmap：108248 bytes；SHA256 f545a246d2716722d34cbc6d7b829711c2ba472e28e009ab1fdbe5ea1ccbbd5e。
- latest.yml：359 bytes；SHA256 aa9f13bbb9e651045ad93935352fdd52abedc5960ac77bffbb6c99f565f0cb00。
- SHA256SUMS.txt：99 bytes；SHA256 261534877a176753fec7329dc9c4c9f2a794ee6bea669074f9034577a610f532。
- v0.7.0 于 2026-09-21T15:28:05Z 公开为 stable Latest，Release id 393073294；同次构建的资产补齐后清理重复草稿 393073291。
- 发布后补记 v0.7.0-dev.3 不在安装包 tag 中：仅记录发布验收，没有移动 tag 或再次打包。

### 升级注意事项

- 升级后从左侧进入“额度估算”；首次建立历史索引需要额外时间，期间可以切换其他页面。无需删除 Codex 数据或清理原有缓存。
- 所有金额是本机可见用量的标准短上下文等价成本，不是订阅实付；账户、其他设备、Fast、工具等覆盖可能不完整。
- 当前缺少可靠历史生效价格，“按当时价格”会显示未定价；使用“固定快照重估”可比较各月成本。
- 沿用未签名发布方式；应用内点击“重启并安装”才会安装，普通退出不安装。

## [2026-09-19] v0.6.3 release: 补齐模型价格并重估历史成本

### Release 范围

- 包含 v0.6.3-dev.1～dev.4；dev.1～dev.3 为研究、规划和定时任务迁移文档，dev.4 为本次定价修复；未排除开发版本。
- 不包含仍在规划中的额度估算页面；核心继续固定 @lifeinhand/codex-usage-core@0.2.0-dev.3。

### 主要变更与修复

- 补齐 GPT-5.6 Sol / Terra / Luna / Cyber 与 Daybreak 的标准 API 和 credits 价格；补齐 Astra 标准 credits。
- 补齐 GPT-5.1 / Codex / Max / Mini、codex-mini-latest 的标准 API 价；缺乏证据的 credits 保持未定价。
- 官方 gpt-5.6 和 Daybreak 别名明确登记；未知型号不套用相似价格。
- 保留历史价格快照及公开来源证据；升级后重算会话缓存与 SQLite 历史索引，旧价格仪表盘缓存不能继续复用。
- API 与 credits 分开核对；未来费率不提前启用，促销保证日期不当作自动涨价日期。

### 验证结果

- npm run build 与定价、用量、历史详情 / SQLite、更新器、通知、同期、开机自启、签名政策回归通过；git diff --check 通过。
- 合成样例：100 万输入含 80 万缓存、10 万输出，Sol 为 USD 3.12 / 78 credits，Astra 为 USD 7.80 / 195 credits；旧文件重估后 Token 总量守恒。
- 正式提交 5c821d3 的 CI 35422843063 与 Windows Package 35422864790 均成功；安装包产品名 / 版本正确，Authenticode 为 NotSigned。
- 四项工作流产物、GitHub digest、匿名公开下载的 SHA256 全部一致；latest.yml 版本、路径、大小、SHA512 及 stable 更新入口匹配。

### Release 资产校验

- Codex.Companion.Setup.0.6.3.exe：102992327 bytes；SHA256 4991240dcce246dc2a1c9830e906f624c4890debe4cc5b8a161027c4f192dd2a。
- Codex.Companion.Setup.0.6.3.exe.blockmap：108435 bytes；SHA256 e5aa1b8c2347e1eeab5d6cbb10e44456ae38b4a7de20cffdecfd3ae8991dd984。
- latest.yml：359 bytes；SHA256 42a52643ea10a58bf6ec5094cf2f88ffec8afbf3c138b45808f9c7cbca8ba15c。
- SHA256SUMS.txt：99 bytes；SHA256 fb68a7caa7428688f68c5e0d4f5dd22bbb24609b9eebe6ec593a8959a242d661。

- v0.6.3 已公开为 stable Latest，Release id 391921184；补齐同源资产后清理本次重复草稿 391921182。
- 发布后记录 v0.6.3-dev.5 未包含在安装包中：仅补记发布结果，未改 tag 或重新打包。
- 生产依赖审计无已知漏洞；开发依赖审计有 4 项既有告警（2 高、1 中、1 低），本次未升级依赖。

### 升级注意事项与证据边界

- 无需删除 Codex 数据或手工清缓存；首次刷新需重算派生成本，之后恢复增量复用。
- 当前金额为 2026-09-19 标准短上下文快照重估，不是历史账单；缺少请求级字段时不含缓存写入、长上下文、服务档位或地区调整。
- Rosalind API 的 2026-10-05 未来价格不启用；Cyber 长上下文来源不一致，保持待核对。
- 沿用未签名发布方式；用户点击“重启并安装”后才安装，普通退出不安装。
- 详细费率、官方来源、历史语义与回归路径见 [定价核查记录](./docs/model-pricing-2026-09-19.md)。

## [2026-09-17] v0.6.2 release: 会话名称、Token 单位与表头排序

### Release 范围

- 包含 `v0.6.2-dev.1`、`v0.6.2-dev.2`；未排除开发版本。
- 共享核心继续固定 `@lifeinhand/codex-usage-core@0.2.0-dev.3`。

### 主要变更与修复

- 会话列表、详情和峰值说明优先显示 Codex 自动生成或用户修改的名称，保留 ID 供定位；支持名称 / ID 搜索，无名称时回退 ID。
- 名称读取优先使用 `threads.name`，其次使用 `session_index.jsonl.thread_name`；不把任务正文当作名称，不改写 Codex 数据库。
- 详情 Token 与总览统一：小于 10,000 显示整数，10,000 起显示万，100,000,000 起显示亿；悬停查看完整数值。会话数、事件数和金额保持原单位。
- 项目 / 会话详情、模型构成、每日用量和账本会话表支持点击表头升序 / 降序，箭头与高亮显示当前方向。
- 排序比较原始数值；先对全部筛选结果排序再分页，账本先排序已加载会话再取前 8 条，避免只排序当前页。
- 排序保留筛选和选中对象，仅在界面执行，不触发额外数据库、会话解析或 Git 查询。

### 验证结果

- 两个开发版本完整构建与详情 / 名称 / Token 单位 / 排序 / 账本回归通过；开发提交 `9d63815` 的 CI run `35223577118` 成功。
- 真实 Electron 验证 31 个项目、494 个会话的跨页排序、筛选及选中保留、子表和账本排序；整个排序测试仅首次加载触发 1 次详情 IPC。
- 真实界面检查名称搜索、无名回退、完整 ID、Token 精确值提示和 1360 / 1080 窗口布局。
- 正式提交 `2466f87` 的 CI run `35224191078` 与 Windows Package run `35224195497` 成功；正式版完整构建、详情 / 名称 / 排序、更新器和签名政策检查通过。

### Release 资产校验

- 四项正式资产来自同一次 tag 构建 `35224195497`。上传产生两份同标签草稿，已将同源 blockmap 补入完整草稿，并清理本次重复草稿。
- 安装包产品名 / 版本为 `Codex Companion / 0.6.2`，Authenticode 为 `NotSigned`。
- latest.yml 的版本、路径、大小与安装包 SHA512 一致；四项资产的 GitHub digest、工作流产物和匿名下载 SHA256 全部一致。
- `Codex.Companion.Setup.0.6.2.exe`：`102986627` bytes；SHA256 `21d6aae083677d70feea1a341a8acccd16a19c03d2e862dadb16941461588a91`。
- `Codex.Companion.Setup.0.6.2.exe.blockmap`：`108556` bytes；SHA256 `7444ffe2e6b83616b682901a3bf9fb7fda1419960e8e0312b0a45f138049f4dc`。
- `latest.yml`：`359` bytes；SHA256 `be157e2aa452c04ddefabf54569eb1deb0ffb57f997834728bbd360fb8088b59`。
- `SHA256SUMS.txt`：`99` bytes；SHA256 `b45b29ae3d9b5c90c31252c5b7acf9be1dee7805a68f8a1f8881c479b81551df`。
- `v0.6.2` 已公开为 stable Latest；Release 页面和稳定更新入口验证通过。匿名下载首次连接重置，使用系统 curl 重试后全部通过。

### 升级注意事项

- 可从 `v0.6.1` 或 `v0.6.2-dev.*` 升级，保留本机设置与历史索引，无需删除 Codex 数据或清理缓存。
- 升级后刷新数据可读取名称；旧记录没有名称元数据时继续显示 ID。
- API 等价成本仍为标准单价估算，不是账单实付；本次不改变 Token、余量或 reset 统计口径。
- 安装包沿用既有未签名发布方式；应用下载完成后点击「重启并安装」，普通退出不安装。

## [2026-09-17] v0.6.1 release: 修正 Codex 项目归因并加速历史详情查询

### Release 范围

- 包含 `v0.6.1-dev.1`；未排除开发版本。
- 共享核心继续固定 `@lifeinhand/codex-usage-core@0.2.0-dev.3`，本次不修改 Token / reset 算法。

### 主要变更与修复

- 项目概览、会话归因和详情统一对应 Codex 保存的项目，Git 为可选关联；无 Git 项目也可完整查看会话用量。
- 合并 Codex 新旧项目 ID，识别显式归属、工作树、嵌套根目录与项目改名；歧义、无项目和已删除项目的会话保留独立分组，不按 Git 仓库猜测。
- 新增本地 SQLite 持久化索引，仅解析新增或变化文件；时间范围查询命中索引，关闭应用后也可复用。
- 修复归档移动、截断和删除文件后的索引更新；升级时使旧版仓库项目分组缓存失效。
- Git 活动改为选中项目后点击「读取 Git 活动」单独查询，不再阻塞项目和会话列表；无 Git 的代码指标显示「—」。

### 验证结果

- 开发提交 `1c99b20` 的 GitHub CI run `35211450617` 成功；完整构建及项目归属、SQLite 索引、用量、同期、账本回归通过。
- 正式提交 `a55846d` 的 CI run `35219473329` 和 Windows Package run `35219477013` 成功；本地正式版构建、详情、用量、更新器和签名政策检查通过。
- 真实 Electron 验证双入口、非 Git 项目、按需 Git、旧日期、分页搜索、窄窗口、关闭及焦点恢复。
- 本机 526 个文件的历史查询：首次建立索引约 25.2 秒；近 7 天约 0.22 秒，全历史约 0.82 秒，重建服务后约 0.84 秒。结果随历史量和磁盘性能变化。
- 索引样例：累计 100 Token 的文件追加到 180 后总量仍为 180；归档不重复计数，截断和删除移除旧事件；查询计划命中事件时间索引。

### Release 资产校验

- 四项正式资产来自同一次 tag 构建 `35219477013`；上传时生成两份同标签草稿，已将缺失资产补入同一草稿，未混用本机构建产物。
- 安装包 `Codex.Companion.Setup.0.6.1.exe`：`102984092` bytes，SHA256 `872F0C6B695703D1C8883741F557DC36CE99E4A864039867B1081687E50F3EDF`；与 GitHub digest 和 SHA256 清单一致。产品名 / 版本为 `Codex Companion / 0.6.1`，Authenticode 为 `NotSigned`。
- blockmap：`108515` bytes，SHA256 `0346BA743D296E02DE8F3B6CC7788EDA1FE0D937F96317908A3C2CFCEE139586`。
- latest.yml：`359` bytes，SHA256 `663F147AB94A52A50879DD9195A1E173B724DEDE8F6C32F28614FD74583DC965`；版本、路径、大小、SHA512 与安装包一致。
- SHA256SUMS.txt：`99` bytes，SHA256 `766E1A5897A23D3F93117A39C522E4B30E59BFB98D0F88FF978E635DF9AA0E74`。
- `v0.6.1` 已公开发布为 stable Latest；四项资产匿名重新下载后的哈希与工作流产物全部一致，Release 页面可访问，稳定更新入口 latest.yml 与 tag 产物一致。

### 升级注意事项

- `0.6.0` 和 `0.6.1-dev.1` 可升级到 `0.6.1`；保留本机设置，不需要删除 Codex 数据或手工清理缓存。
- 第一次打开历史详情仍需要建立索引，请等待完成；后续查询和重启复用索引。常规仪表盘 Git 刷新保留既有路径，上述耗时只针对详情查询。
- 索引仅保存在 Companion 用户数据目录，不改写 Codex 数据库，不保存对话正文。
- 安装包仍未签名；下载完成后点击「重启并安装」，普通退出不安装。

## [2026-09-17] v0.6.0 release: 项目与会话历史详情、当前余量和 GPT-6 成本修复

### Release 范围

- 包含 `v0.5.3-dev.1`、`v0.5.3-dev.2`、`v0.6.0-dev.1`；未排除开发版本。
- 三个开发版本合并进入 `v0.6.0`，不单独发布 `v0.5.3`。
- 共享核心固定为 `@lifeinhand/codex-usage-core@0.2.0-dev.3`。

### 主要变更

- 项目概览和会话归因新增「查看详情」，点击项目名 / 会话 ID 可直接查看对象。
- 详情支持近 7 / 30 / 90 天、近一年、全部本地记录和自定义日期；提供搜索、排序、分页及项目关联会话。
- 查看完整路径与时间、Token 拆分、模型构成、每日用量；项目补充 Git 提交、文本增删行和净增行。
- 详情按事件时间重算范围统计，跨日会话不会带入范围外用量；全部历史仅限本机保留记录，不展示对话正文。

### 修复内容

- 圆环、挂件与低额度提醒使用官方当前余量；接口失败时仅回退有效本地窗口。历史最高消耗不再覆盖当前值。
- 修复重置确认前、旧窗口迟到、连续重置及启动 / 失败回退缓存导致的余量错误；缺失数据保持未观测。
- 增加 GPT-6 Astra 标准 API 等价成本，修正缓存输入重复计费，并自动重算旧成本缓存。

### 验证结果

- 开发版完整构建、详情 / 用量 / 同期 / 账本专项通过，开发提交 `2188127` 的 CI run `35202062493` 成功。
- 真实 Electron 验证两个入口、对象直达、搜索分页、自定义旧日期、关联会话、关闭与焦点恢复，以及 `1360×900 / 1080×720` 布局。
- 本机历史详情读到 525 个文件、492 条会话，最早记录为 2026 年 1 月；首次查询约 20 秒。
- 正式发布提交 `4df3796` 的 CI run `35205778399` 与 Windows Package run `35205782744` 均成功；正式版完整构建和详情、用量、同期、账本、通知、更新器、开机自启、签名政策专项通过。

### Release 资产校验

- 四项正式资产来自同一次 tag 构建；草稿缺少的 blockmap 已从该工作流 artifact 补齐，没有混用本机构建产物。
- 安装包 `Codex.Companion.Setup.0.6.0.exe`：`102977525` bytes，SHA256 `5E7B4F4D6106381AB7425A9EBA07D3A1B378F7BC07E5201850719587C916EFD1`；与 GitHub digest、SHA256 清单、匿名重新下载结果一致。产品名 / 版本为 `Codex Companion / 0.6.0`，Authenticode 为 `NotSigned`。
- blockmap：`108483` bytes，SHA256 `21BB8D1C7B128679743B41E4EE8EB1E3846FE2EAFA41138E5B5C7C53CBC885F2`。
- latest.yml：`359` bytes，SHA256 `1041AA59EBE76EC2628A3082AB72BFF21C3A181F27C892D6321BD16D832CD761`；版本、路径、大小、SHA512 均与安装包一致。
- SHA256SUMS.txt：`99` bytes，SHA256 `BC16127DC5D12D346D55B534EE9C9B56C760CDDFEDAF940C3D60CD4B9B4822F8`。
- `v0.6.0` 已公开发布为 Latest；Release 页面、blockmap、清单和稳定更新入口匿名访问均返回 `200`，公开 latest.yml 与构建产物相同。

### 升级注意事项

- `0.5.2` 与 `0.6.0-dev.1` 均可升级到 `0.6.0`；保留本机设置，首次刷新自动迁移缓存，无需手工删除数据。
- 全部历史首次查询可能需要等待，后续在五分钟内复用采集结果；可点击「重新读取」刷新。
- API 等价成本是已知标准单价估算，不是实际账单；未知模型明确标记未定价，GPT-6 Codex credit 保持未定价。
- 安装包仍未签名。应用下载完成后由用户点击「重启并安装」，普通退出不安装。

## [2026-09-01] v0.5.2 release: 增加总览变化显示切换

### Release 范围

包含开发版本：

- `v0.5.2-dev.1`

未排除开发版本：无。

### 主要变更

- 百分比模式在上一周期同期为 `0` 时，仅把计算分母替换为 `1`，不再用“新增”隐藏具体变化；两期均为零显示 `0.0%`。
- 超大百分比在卡片内紧凑显示为 `万% / 亿%`，悬停提示和无障碍标签保留完整百分比。
- 顶栏中部新增“变化显示 百分比 / 数值”切换；数值模式使用真实 `current - previous`，Token 与代码分别追加 `tok / 行`。
- 变化显示偏好保存在本机 `settings.json` 的 `overview.comparisonDisplay`；旧设置自动迁移为百分比，切换不触发 Codex / Git 数据刷新。
- 总览截图验收扩展为自然 / 计费 × 百分比 / 数值 × 两种窗口尺寸共 8 种状态。

### 验证结果

- `npm run build`、`npm run verify:comparisons`、`npm run verify:overview`、`npm run verify:quota`、`npm run verify:ledger`、更新器/通知/开机自启/设计 token/签名政策专项和 `git diff --check`：通过。
- `npm audit --audit-level=low`：通过，未发现已知漏洞。
- 专项样例：`6,541 / 0` 显示 `+65.4万%` 或 `+6,541 行`；`125,778,327 / 0` 显示 `+125.8亿%` 或 `+1.3亿 tok`，完整提示保留未压缩值。
- 人工检查 8 张真实 Electron 截图，顶部双控件在 `1360×900` 与 `1080×720` 下保持单行，变化文案、单位、卡片和项目区无截断。
- 开发提交 CI run `33498506648` 成功，包含变化显示专项门禁。
- 本地正式安装包 `Codex.Companion.Setup.0.5.2.exe` 大小 `103192340` bytes，SHA256 `BFFBA322C0EE552F328CDE6D16396DB9EA893795D74CC1FD5B6F36B2803C7E83`，Authenticode 为 `NotSigned`；blockmap 大小 `108681` bytes，`latest.yml` 大小 `359` bytes且版本、路径、大小和 SHA512 与安装包实算结果一致；应用主程序与安装包的 `ProductName=Codex Companion`、`ProductVersion=0.5.2`。

### Release 资产校验

- main CI run `33499020307` 与 Windows Package run `33499229682` 均成功；开发提交 CI run `33498506648` 也已通过变化显示专项门禁。
- 正式安装包 `Codex.Companion.Setup.0.5.2.exe` 大小 `102966419` bytes，SHA256 为 `ABE16CAE18D21B872403B0D77A3659DAB8095473A7F5C5FC2741CCE582D7C163`；实算结果与 GitHub asset digest、`SHA256SUMS.txt` 和匿名重新下载结果一致，产品名与产品版本为 `Codex Companion / 0.5.2`，Authenticode 为 `NotSigned`。
- blockmap 大小 `108399` bytes，SHA256 为 `20427827C6B524268CF7EB46546EF0AB8E0F7C136FB0EF9BCAA8D0719E6D253F`；草稿 Release 初始缺少 blockmap，因此从同一成功 Windows Package run 的 Actions artifact 补齐，没有混用本机构建产物。
- `latest.yml` 大小 `359` bytes，SHA256 为 `4D9647AD5AECD111F84C48552ADAE5BAC3CCB7D8A6A97D4D5EE92D45D8078928`，`version=0.5.2`，安装包路径、大小和 SHA512 完整；`SHA256SUMS.txt` 大小 `99` bytes，SHA256 为 `CE04F135502A419000AC9BAF1421E03ABCE25164F934662BFDDC63F106453C9C`。
- `v0.5.2` 已发布为 Latest；Release 页面、安装包、blockmap、tag `latest.yml`、`SHA256SUMS.txt` 和 `/releases/latest/download/latest.yml` 匿名访问均返回 HTTP `200`。

### 升级注意事项

- 本次只改变总览顶部四卡的变化说明和本机显示偏好，不改变当前值、同期边界、Codex Token 增量、额度余量、reset 识别或 `codex-usage-core` 版本。
- 旧设置在首次读取时自动补为百分比，无需手动迁移；之后的选择会跨重启保留。
- 安装包仍未签名，Windows SmartScreen 或企业策略可能拦截；普通退出不会安装更新，下载完成后仍需点击“重启并安装”。

## [2026-09-01] v0.5.1 release: 修正总览上一周期同期对比

### Release 范围

包含开发版本：

- `v0.5.1-dev.1`

### 主要变更

- 今日、自然周、自然月、额度周和计费月的变化百分比统一改为上一周期相同时间进度，不再用未结束的当前周期对比完整上一周期。
- 上一周期比较终点按“上一周期起点 + 当前周期已过时长”计算，并封顶到上一周期末；月份天数不同时不会跨出上一月。
- 今日代码改动改为对比昨日同一时刻的 Git `changedLines`，与 Token 卡保持相同口径。
- 顶部四卡文案明确显示“昨日同期 / 上周同期 / 上月同期 / 上个额度周同期 / 上个计费月同期”。
- 新增同期边界专项校验并接入 CI；修正自然时间截图入口，确保自然 / 计费视角验收证据互不混淆。

### 验证结果

- `npm run build`、`npm run verify:comparisons`、`npm run verify:overview`、`npm run verify:quota`、`npm run verify:ledger`、更新器/通知/开机自启/设计 token/签名政策专项和 `git diff --check`：通过。
- `npm audit --audit-level=low`：通过，未发现已知漏洞。
- `2026-09-01T09:18Z` live 快照确认：上周同期和上个额度周同期均结束于 `2026-08-25T09:18Z`，与当前周期时间进度一致。
- 人工检查自然 / 计费视角各 `1360×900`、`1080×720` 截图，“同期”文案无截断、重叠或异常换行。
- 开发提交 CI run `33491602236` 成功，包含同期边界专项门禁。
- 本地正式安装包 `Codex.Companion.Setup.0.5.1.exe` 大小 `103165583` bytes，SHA256 `4736D7FCE4A218E5BF13AC73C9C446803E1FF3A04AE8BE5C143103264C774935`，Authenticode 为 `NotSigned`；blockmap 大小 `108748` bytes，`latest.yml` 大小 `359` bytes且版本、路径、大小和 SHA512 完整；应用主程序与安装包的 `ProductName=Codex Companion`、`ProductVersion=0.5.1`。

### Release 资产校验

- main CI run `33492001058` 与 Windows Package run `33492168620` 均成功；CI 已包含同期边界专项门禁。
- 正式安装包 `Codex.Companion.Setup.0.5.1.exe` 大小 `102964660` bytes，SHA256 为 `309D5C6A80A8CC858266DF58665B3E88DD9AE5B235256AF2BEBA676B54B40220`；实算结果与 GitHub asset digest、`SHA256SUMS.txt` 和匿名重新下载结果一致，产品名与产品版本为 `Codex Companion / 0.5.1`，Authenticode 为 `NotSigned`。
- blockmap 大小 `108430` bytes，SHA256 为 `0B7D97BFB2DCBB572D1BDEEF4A341F5F64A035E39F447EC4874E45ECF07024A4`；草稿 Release 初始缺少安装包和 `latest.yml`，发布流程从同一成功 Windows Package run 的 Actions artifact 取回，并先确认 artifact blockmap 与草稿 Release digest 一致，没有混用本机构建产物。
- `latest.yml` 大小 `359` bytes，SHA256 为 `1A3DD760EB212CC52B8007A34A6A896A87849C19D07FDB95DCD8072AE5ECBACB`，`version=0.5.1`，安装包路径、大小和 SHA512 完整；`SHA256SUMS.txt` 大小 `99` bytes，SHA256 为 `B1F21FE1D352084CC4F2C58D267F80189A0E0B81DD2E2528E83B90383A1BFE3C`。
- Release 页面、安装包、blockmap、tag `latest.yml`、`SHA256SUMS.txt` 和 `/releases/latest/download/latest.yml` 匿名访问均返回 HTTP `200`。

### 升级注意事项

- 本次只修正总览变化百分比的比较区间和文案，不改变当前周期 Token 总量、额度余量、reset 识别或 `codex-usage-core` 版本。
- 安装包仍未签名，Windows SmartScreen 或企业策略可能拦截。
- 普通退出不会安装更新；下载完成后仍需点击“重启并安装”。

## [2026-08-31] v0.5.0 release: 发布可配置的 Windows 开机自启

### Release 范围

包含开发版本：

- `v0.5.0-dev.1`

### 主要变更

- 设置页新增“应用启动”卡片，用户可启用或关闭“开机自启”，并查看 Windows 登录启动项的实际状态。
- 开机自启默认关闭；仅 Windows 正式安装版开放，源码开发模式和非 Windows 平台不会注册启动项。
- 保存时先调用 Electron 登录启动项 API 并确认系统状态，再写入本机 `userData/settings.json`；配置写入失败时尝试回滚系统状态。
- 应用每次启动都会按 `startup.launchAtLogin` 重新校准登录启动项；旧版设置文件自动补齐默认值 `false`。
- CI 增加开机自启专项校验，覆盖默认关闭、旧配置迁移、正式安装版启停和开发模式门禁。
- 发布前更新受安全公告影响的传递依赖：`brace-expansion 5.0.9`、`fast-uri 3.1.6`、`js-yaml 4.3.2`、`nanoid 3.3.18`、`undici 7.29.0`，并将审计恢复为零漏洞。

### 验证结果

- `npm run build`、`npm run verify:startup`、`npm run verify:updater`、`npm run verify:notifications`、`npm run verify:design`、`npm run verify:signing-policy` 和 `git diff --check`：通过。
- `npm audit --audit-level=low`：通过，未发现已知漏洞。
- 使用 Node 22 对齐的 npm `10.9.4` 执行 `npm ci --dry-run` 和干净安装均通过。
- Electron 设置页截图确认“应用启动”卡片的状态、不可用原因和开关布局无溢出。
- 本地正式安装包 `Codex.Companion.Setup.0.5.0.exe` 大小 `103157875` bytes，SHA256 `72B9C231EB25F8C351C60711B66E903BD5C6D96187145492D190178B0C015201`，Authenticode 为 `NotSigned`；blockmap 大小 `108734` bytes，`latest.yml` 大小 `359` bytes且版本、路径、大小和 SHA512 完整；应用主程序与安装包的 `ProductName=Codex Companion`、`ProductVersion=0.5.0`。

### Release 资产校验

- main CI run `33387216757` 与 Windows Package run `33387341753` 均成功；CI 已包含开机自启专项门禁。
- 正式安装包 `Codex.Companion.Setup.0.5.0.exe` 大小 `102964293` bytes，SHA256 为 `794D1A47651937526D056EA9DEE68A1AB81F27018711C63AC21E9EC78E43CCFB`；实算结果与 GitHub asset digest、`SHA256SUMS.txt` 和匿名重新下载结果一致，产品名与产品版本为 `Codex Companion / 0.5.0`，Authenticode 为 `NotSigned`。
- blockmap 大小 `108549` bytes，SHA256 为 `A069658F3B74790ECE153214CC223970346E6D0202D18B3FC2CAF75506EF923B`；草稿 Release 初始缺少安装包和 `latest.yml`，发布流程从同一成功 Windows Package run 的 Actions artifact 取回，并先确认 artifact blockmap 与草稿 Release digest 一致，没有混用本机构建产物。
- `latest.yml` 大小 `359` bytes，SHA256 为 `E320D5CA657E3208B562CA6C031E7ED64EFA5B378B18EA836297986AD542FBDF`，`version=0.5.0`，安装包路径、大小和 SHA512 完整；`SHA256SUMS.txt` 大小 `99` bytes，SHA256 为 `038EB97A823C3A827C0EEFAF97B84D3191B89F4FAD0C0CCD7C0651EBE0247E5E`。
- Release 页面、安装包、blockmap、tag `latest.yml`、`SHA256SUMS.txt` 和 `/releases/latest/download/latest.yml` 匿名访问均返回 HTTP `200`。

### 升级注意事项

- 从旧版本升级后默认保持不开机自启；如需启用，请在设置页手动打开“开机自启”。
- 开机自启只在 Windows 正式安装版生效，源码开发模式显示“当前不可用”。
- 安装包仍未签名，Windows SmartScreen 或企业策略可能拦截。
- 普通退出不会安装更新；下载完成后仍需点击“重启并安装”。

## [2026-07-31] v0.4.6 release: 接入官方 Usage 当前额度

### Release 范围

包含开发版本：

- `v0.4.6-dev.1`

### 主要变更

- 当前额度优先读取 Codex 官方桌面端同源的 `https://chatgpt.com/backend-api/wham/usage`，不再依赖近期 session 是否产生新的 `rate_limits` 记录。
- 升级远程核心包到 `@lifeinhand/codex-usage-core@0.2.0-dev.1`；按 `limit_window_seconds / 60` 自适应识别 `300` 分钟 5H 与 `10080` 分钟周窗口。
- 官方 Usage 请求失败时回退本地 session；官方响应缺少某个窗口时保持“未观测”，不使用过期缓存或其他窗口补位。
- 访问令牌与账号 ID 只在主进程内存中用于 Codex 官方鉴权，不写入设置、快照或日志，不传给 renderer。
- 左侧状态文案更新为“本机数据 · 官方额度只读”，README、隐私说明、数据契约和组件映射同步新来源口径。

### 验证结果

- 核心包 fixture 覆盖 `18000 秒 -> 300 分钟` 与 `604800 秒 -> 10080 分钟`。
- 本机只读请求官方 Usage 成功；发布前实测官方当前只返回周窗口，Codex 桌面端同样只显示周额度，5H 保持未观测符合官方当前数据。
- `npm run build`、`npm run verify:quota`、`npm run verify:updater`、`npm run verify:notifications`、`npm run verify:signing-policy`、`npm audit --audit-level=low` 和 `git diff --check`：通过。
- 使用 Node 22 对齐的 npm 10 lockfile 执行 `npm ci --dry-run` 通过，修复开发提交在 GitHub CI 中缺少 `@emnapi/core / @emnapi/runtime` 可选依赖条目的安装失败。
- 本地正式安装包 `Codex.Companion.Setup.0.4.6.exe` 大小 `103151447` bytes，SHA256 `80A78B88CAAADE48B19640491B9EFC938986D45E4333B596B318460653817F70`，Authenticode 为 `NotSigned`；blockmap 大小 `108652` bytes，`latest.yml` 大小 `359` bytes且版本、路径、大小和 SHA512 完整。

### Release 资产校验

- main CI run `30610372017` 与 Windows Package run `30610454292` 均成功。
- 正式安装包 `Codex.Companion.Setup.0.4.6.exe` 大小 `102962546` bytes，SHA256 为 `E78D86C7FD93BF16219494EC24E3E94E7E8F3F9160DBC8A07E6CC373EAD4658B`；实算结果与 GitHub asset digest、`SHA256SUMS.txt` 一致。
- blockmap 大小 `108357` bytes，SHA256 为 `B16C0EC484979744E59D64A733EF0306F3498F899A929FB636F3934C5F45BD62`；草稿 Release 初始缺少安装包和 `latest.yml`，发布流程从同一成功 Windows Package run 的 Actions artifact 取回，并先确认 artifact blockmap 与 Release blockmap digest 一致，没有混用本机构建产物。
- `latest.yml` 大小 `359` bytes，`version=0.4.6`，安装包路径、大小和 SHA512 完整；`SHA256SUMS.txt` 大小 `99` bytes。
- Release 页面、安装包、blockmap、tag `latest.yml`、`SHA256SUMS.txt` 和 `/releases/latest/download/latest.yml` 匿名访问均返回 HTTP `200`；匿名重新下载的安装包 SHA256 与正式 checksum 一致。

### 升级注意事项

- 官方额度查询需要本机 Codex 保持有效 ChatGPT 登录状态；请求失败时应用自动回退本地 session 数据。
- 安装包仍未签名，Windows SmartScreen 或企业策略可能拦截。
- 普通退出不会安装；下载完成后仍需点击“重启并安装”。

## [2026-07-28] v0.4.5 release: 补强自动下载并精简更新界面

### Release 范围

包含开发版本：

- `v0.4.5-dev.1`

本次不改变更新源、安装 helper、签名门禁或退出安装策略，只补齐自动下载开关的即时行为并精简已清晰交互中的说明文字。

### 主要变更

- 确认自动检查已在正式 Windows NSIS 安装版实装：启动约 `15s` 后检查，开关开启时每 `6h` 检查一次。
- 发现未忽略的新版本且自动下载开启时，继续自动开始下载。
- 已经发现新版本后才打开“自动下载”，现在也会立即开始下载，无需等待下一次检查。
- 设置页更新卡片、全局更新提示和详情弹层移除重复解释性小字，保留版本、状态、进度、错误、Release notes 和操作按钮。

### 验证结果

- `npm run build`、`npm run verify:updater`、`npm run verify:design`、`npm run verify:signing-policy` 和 `git diff --check`：通过。
- 更新器专项覆盖允许自动下载、关闭自动下载、忽略当前版本和不支持自动安装四种判定分支。
- 开发态设置页 `1360×900` 截图检查：说明文字已移除，无截断或布局溢出。
- `npm audit --audit-level=low`：通过，`0` 个已知漏洞。
- 本地正式安装包大小 `102759963` bytes，SHA256 `5C8FEDAB41481C55F52CA9971D8B49922F7D1FD6CEE466B0C0092A03E132CA16`，Authenticode 为 `NotSigned`；同时生成 `108383` bytes blockmap 和版本、路径、大小、SHA512 完整的 `359` bytes `latest.yml`。

### Release 资产校验

- 正式 CI run `30365661489` 与 Windows Package run `30365654231` 均成功。
- 正式安装包 `Codex.Companion.Setup.0.4.5.exe` 大小 `102651361` bytes，SHA256 为 `D6517CE5BFA79A328F65299D0E2407292335B04227E5661AEB7DE807B0CDD14C`；实算结果与 GitHub asset digest、`SHA256SUMS.txt` 一致。
- blockmap 大小 `108043` bytes；草稿 Release 初始缺少安装包与 `latest.yml`，发布流程从同一成功 Windows Package run 的 Actions artifact 取回，先核对 artifact blockmap 与 Release blockmap digest 一致，再补齐缺失资产，没有混用本机构建产物。
- `latest.yml` 大小 `359` bytes，`version=0.4.5`，安装包路径、大小与 SHA512 完整；`SHA256SUMS.txt` 大小 `99` bytes。
- Release 页面、安装包、blockmap、tag `latest.yml`、`SHA256SUMS.txt` 和 `/releases/latest/download/latest.yml` 匿名 HTTP 访问均返回 `200`。

### 升级注意事项

- 自动检查和自动下载只在 Windows packaged NSIS、非便携形态下执行；开发模式、便携版和其他平台仍使用 Releases 手动安装。
- 安装包仍未签名，Windows SmartScreen 或企业策略可能拦截。
- 普通退出不会安装；下载完成后仍需点击“重启并安装”。

## [2026-07-28] v0.4.4 release: 隐藏升级窗口并直达通知详情

### Release 范围

包含开发版本：

- `v0.4.4-dev.1`

本次修复 `v0.4.3` 真实升级和通知交互中暴露的两个问题，不改变通知生成规则、额度阈值、数据源或自动升级下载校验。

### 主要变更

- Windows 计划任务不再直接执行 `powershell.exe`，改为无控制台的 `wscript.exe //B //NoLogo` 执行 UTF-16 VBScript 启动器。
- VBScript 通过 `WScript.Shell.Run(command, 0, True)` 隐藏运行并等待 PowerShell worker，安装期间不再持续显示前台命令行窗口，同时保持 handoff、计划任务存活与安装完成自删除。
- 系统通知和顶部单条“查看详情”通过 `notifications:open` 携带通知 key，进入 `#/notifications?notification=<key>`。
- 已加载的主窗口通过 `app:navigate` 更新 hash，不再用 `loadURL` 重载 renderer；通知页会定位目标分页并选中对应右侧详情。
- 通知页里的“查看关联页面”仍按通知记录的业务 `page` 打开总览或账本等关联页面。

### 验证结果

- `npm run build`、`npm run verify:notifications`、`npm run verify:updater`、`npm run verify:signing-policy` 和 `git diff --check`：通过。
- 更新器专项实际调用 `wscript.exe` 运行生成的 VBScript 与 PowerShell smoke，子进程 `MainWindowHandle=0`。
- 通知深链接使用本机第 `13` 条历史通知截图验证，页面进入第 `2 / 2` 页并选中对应详情。
- `npm audit --audit-level=low`：通过，`0` 个已知漏洞。
- `npm run package:win`：正式版安装包大小 `102745114` bytes，SHA256 `05E4F31CDC6901606DCBD6873C42C02073C7B15A19D7D405F245EC9365FFFBE2`，Authenticode 为 `NotSigned`；同时生成 `108401` bytes blockmap 和 `359` bytes `latest.yml`。
- 开发提交 CI run `30353622218`：构建、通知跳转、隐藏 helper、签名政策和空白检查全部通过。

### Release 资产校验

- 正式 CI run `30353771174` 与 Windows Package run `30353774344` 均成功。
- 正式安装包 `Codex.Companion.Setup.0.4.4.exe` 大小 `102651500` bytes，SHA256 为 `576A697EBCEF3DE86842BE649D383FCB2781AAE0449B4662EDF186A515921D9A`；实算结果与 GitHub asset digest、`SHA256SUMS.txt` 一致。
- blockmap 大小 `107918` bytes；draft Release 初始缺少安装包与 `latest.yml`，发布流程从同一成功 Windows Package run 的 Actions artifact 取回，先核对 artifact blockmap 与 Release blockmap digest 一致，再补齐缺失资产，没有混用本机构建产物。
- `latest.yml` 大小 `359` bytes，`version=0.4.4`，安装包路径、大小与 SHA512 完整；`SHA256SUMS.txt` 大小 `99` bytes。
- Release 页面、安装包、blockmap、tag `latest.yml`、`SHA256SUMS.txt` 和 `/releases/latest/download/latest.yml` 匿名 HTTP 访问均返回 `200`。

### 升级注意事项

- 从 `v0.4.3` 升级本版时，旧版 helper 仍可能显示一次命令行窗口；安装完成并运行 `v0.4.4` 后，后续升级才使用本次隐藏启动修复。
- 安装包仍未签名，Windows SmartScreen 或企业策略可能拦截。

## [2026-07-28] v0.4.3 release: 修复系统通知跳转

### Release 范围

包含开发版本：

- `v0.4.3-dev.1`

本次只修复 Windows 系统通知的点击路由与回调生命周期，并增加对应自动校验；不改变通知生成规则、额度阈值、已读状态或数据采集口径。

### 主要变更

- Windows 系统通知点击后统一唤起主窗口并进入独立通知页，不再直接跳到额度或总览等关联业务页面。
- 主进程按通知 key 保活活动 `Notification` 实例，直到用户点击、关闭或系统报告失败，避免后台等待期间点击回调失效。
- 通知记录自身的 `page` 字段继续保留，只供通知页详情里的“查看关联页面”使用。
- 新增 `npm run verify:notifications` 并接入 CI，固定验证通知页目标、对象保活和旧错误回调不存在。

### 验证结果

- `npm run build`、`npm run verify:notifications`、`npm run verify:updater`、`npm run verify:signing-policy` 和 `git diff --check`：通过。
- `npm audit --audit-level=low`：通过，`0` 个已知漏洞。
- `npm run package:win`：正式版验证通过；本地安装包大小 `102726983` bytes，SHA256 `ADD43B3018D10F7D6D9C6660D74EB9E76DF4E0B562006B6173919335456EF43A`，Authenticode 为 `NotSigned`，同时生成 `108111` bytes blockmap 和 `359` bytes `latest.yml`。
- 开发提交 CI run `30351563693`：构建、通知跳转、更新器、签名政策和空白检查全部通过。

### Release 资产校验

- 正式 CI run `30351709925` 与 Windows Package run `30351712649` 均成功。
- 正式安装包 `Codex.Companion.Setup.0.4.3.exe` 大小 `102650354` bytes，SHA256 为 `3D1DB124F2CAD3FB601286385FAE123026831F5E56401F754F19A0CEAB840F2F`；实算结果与 GitHub asset digest、`SHA256SUMS.txt` 一致。
- blockmap 大小 `108119` bytes；electron-builder 未将其上传至 draft Release，发布流程只从同一成功 Windows Package run 的 Actions artifact 取回并补入，没有混用本机构建产物。
- `latest.yml` 大小 `359` bytes，`version=0.4.3`，安装包路径、大小与 SHA512 完整；`SHA256SUMS.txt` 大小 `99` bytes。
- Release 页面、安装包、blockmap、tag `latest.yml`、`SHA256SUMS.txt` 和 `/releases/latest/download/latest.yml` 匿名 HTTP 访问均返回 `200`。

### 升级注意事项

- 已安装 `v0.4.2` 会检测到本版，并使用外部 helper 执行用户确认后的升级；这也是新 helper 的首个连续稳定版验收机会。
- 已安装 `v0.4.1` 仍携带旧升级逻辑；如果升级失败，请从 Releases 手动安装本版。
- 安装包仍未签名，Windows SmartScreen 或企业策略可能拦截。

## [2026-07-28] v0.4.2 release: LarkSync 式外部安装 helper

### Release 范围

包含开发版本：

- `v0.4.2-dev.1`

本次包含外部 Windows helper、安装包路径门禁、交接状态、用户可见文案、依赖安全更新和相关文档；没有排除已完成的开发版本。

### 主要变更

- 保留 `electron-updater` 的固定 GitHub stable feed、版本比较、`latest.yml` SHA512 校验、缓存复用和下载进度。
- 不再调用 `electron-updater.quitAndInstall()`；下载完成后只在主进程保存 `downloadedFile`，renderer 无法读取或修改安装路径。
- 用户点击“重启并安装”后，验证安装包真实路径必须位于 `LOCALAPPDATA/codex-companion-updater`，文件名必须为 `Codex.Companion.Setup.<version>.exe`。
- 通过当前用户的临时 Windows 计划任务启动 PowerShell helper，确认相同 `requestId` 已接手后才退出主程序；helper 等待旧 PID 退出，再以 `--updated /S --force-run` 运行 NSIS。
- helper 记录 `helper_started / parent_timeout / installer_started / launch_failed / install_succeeded / install_failed`，安装结束时删除临时任务；失败状态在下次启动转成脱敏中文错误。

### 安全与降级

- 安装动作仍要求用户明确确认，普通退出不会安装或重启。
- 安装包仍未签名，Windows SmartScreen 或企业策略可能拦截；SHA512 不能替代 Authenticode 发布者身份。
- renderer 不能指定 feed、下载 URL、安装路径、任务名、PowerShell 脚本或 NSIS 参数。
- 用户级 Task Scheduler 被策略禁用、helper 启动超时或安装失败时，应用保留 Releases 手动安装兜底。

### 验证结果

- `npm run package:win`：通过，生成 Windows NSIS 安装包、`latest.yml`、blockmap 和包内 `app-update.yml`。
- `npm run build`、`npm run verify:updater`、`npm run verify:signing-policy`、`git diff --check`：通过。
- 匿名 `npm ci` 与 `npm audit --audit-level=low`：通过，`0` 个已知漏洞。
- 计划任务 smoke test：受控假安装器得到 `helper_started → install_failed(exitCode=2)`，任务结束后查询确认已删除。
- 本地稳定版安装包大小 `102726036` bytes，SHA256 `FBA1F6FF3DBC4B7382E23A0211C3A17EE3EFC2B4B372A29B7B5C59BD3F7A44FC`，Authenticode 为 `NotSigned`；远端正式资产以 tag workflow 构建结果为准。

### Release 资产校验

- GitHub CI run `30344390143` 与 Windows Package run `30344392312` 均成功。
- 正式安装包 `Codex.Companion.Setup.0.4.2.exe` 大小 `102650328` bytes，SHA256 为 `739BAC6C7829566F8196252A1B4A7DDCDAFA4441B502B3175669042EA76853FF`；实算结果与 GitHub asset digest、`SHA256SUMS.txt` 一致。
- blockmap 大小 `108025` bytes；electron-builder 未将其上传至 draft Release，发布流程只从同一成功 Windows Package run 的 Actions artifact 取回并补入，没有混用本机构建产物。
- `latest.yml` 大小 `359` bytes，`version=0.4.2`，安装包路径、大小与 SHA512 完整；`SHA256SUMS.txt` 大小 `99` bytes。
- Release 页面、安装包、blockmap、`latest.yml`、`SHA256SUMS.txt` 和 `/releases/latest/download/latest.yml` 匿名 HTTP 访问均返回 `200`。

### 升级注意事项

- `v0.4.1` 内置的仍是旧安装逻辑，不能从远端获得新 helper；如果 `v0.4.1 → v0.4.2` 的旧链路未能完成，请从 Releases 手动安装 `v0.4.2` 一次。
- 从 `v0.4.2` 升级到后续更高稳定版时，才会使用本次新增的外部 helper。
- 本机 `settings.json`、额度快照、增量缓存、通知历史和赠送重置 baseline 不会被安装流程清空。
- 本版本只提供 Windows x64 NSIS 安装版。

### 已知边界

- 首次真实新 helper 端到端验收需要下一稳定版，以已安装 `v0.4.2` 为旧版执行。
- Task Scheduler 被企业策略禁用时不能自动安装，需要使用 Releases 手动升级。

## [2026-07-21] v0.4.1 release: 临时未签名自动升级引导版

### Release 范围

包含开发版本：

- `v0.4.1-dev.1`
- `v0.4.1-dev.2`

本次包含 SignPath Foundation 签名准入材料、Windows 资源元数据恢复、临时未签名更新政策、依赖安全补丁和相关文档；没有排除已完成的开发版本。

### 主要变更

- Windows packaged NSIS 安装版允许自动下载稳定版更新，并在下载完成后提供“重启并安装”。
- `UpdateState` 新增 `trustMode / canInstallOnQuit`，明确区分 `unsigned-temporary / trusted-publisher / unsupported`。
- 未签名模式强制 `canInstallOnQuit=false`；即使本机设置残留为真，也不会在退出应用时自动执行安装。
- 设置页、全局更新提示和安装弹层明确展示当前未签名、Windows SmartScreen 可能拦截及退出时不安装。
- 保留固定 GitHub owner/repo/provider/stable channel、纯文本 Release notes、受控 Releases URL 和更新错误脱敏。
- 修复发布门禁新发现的 `axios / brace-expansion / js-yaml / tar / shell-quote` 依赖公告；使用 `shell-quote@1.10.0` override，依赖审计恢复为 `0`。

### 安全与降级

- `latest.yml` SHA512 用于确认下载文件与同一 Release 元数据一致，不能替代 Authenticode 发布者身份签名。
- 安装只在用户点击“重启并安装”后触发；不做静默重启、退出时安装或强制更新。
- Windows 仍可能显示未知发布者或 SmartScreen 提示，企业策略也可能直接阻止未签名应用。
- 用户可随时关闭自动下载或改用 Releases 手动下载并核对 `SHA256SUMS.txt`。

### 验证结果

- `npm run package:win`：通过，生成 Windows NSIS 安装包、`latest.yml`、blockmap 和包内 `app-update.yml`。
- `npm run build`、`npm run verify:updater`、`npm run verify:signing-policy`、`npm run verify:quota`、`npm run verify:ledger`、`npm run verify:design`：通过。
- 使用无 Git credential helper 的隔离目录执行 npm `10.9.8` `ci --ignore-scripts`：通过，公开 HTTPS tag 依赖可匿名安装。
- `npm audit --audit-level=low`：通过，`0` 个已知漏洞。
- packaged 设置页 `1360×900` 人工检查：自动下载、未签名风险和退出时不安装文案可见，无截断或布局溢出。

### Release 资产校验

- GitHub Actions 正式构建：`Codex.Companion.Setup.0.4.1.exe`，大小 `105461840` bytes，SHA256 为 `8E0CEB8D03B7767748D5A3B9412D167AEAFCE5024572D391E35C6A07FDE5E289`。
- 重新下载后的安装包 SHA256 与 `SHA256SUMS.txt`、GitHub asset digest 一致。
- Release 页面、安装包、blockmap、`latest.yml`、`SHA256SUMS.txt` 和 `/releases/latest/download/latest.yml` 匿名 HTTP 访问均返回 `200`。

### 升级注意事项

- `v0.4.0` 的自动安装门禁已编译关闭，不能被远程打开；因此 `v0.4.0 -> v0.4.1` 仍需从 Releases 手动安装一次。
- 从 `v0.4.1` 开始，后续更高稳定版才可以执行首次真实的“检查 -> 自动下载 -> 用户确认 -> 重启安装”验收。
- 现有 `settings.json`、额度快照、增量缓存、通知历史和赠送重置 baseline 无需清空。
- 本版本只提供 Windows x64 NSIS 安装版，不提供便携版、macOS 或 Linux 自动升级。

### 已知边界

- 安装包和应用主程序 Authenticode 仍为 `NotSigned`；SignPath Foundation 申请尚在审核。
- `latest.yml` 与 Release 位于同一 GitHub 发布信任域，仓库账号或发布工作流失陷时哈希本身不能提供独立发布者身份保证。
- 完整自动升级端到端结果要在下一正式版发布后，以已安装 `v0.4.1` 为旧版验证。

## [2026-07-15] v0.4.0 release: 首个 updater-enabled 公开正式版

### Release 范围

包含开发版本：

- `v0.4.0-dev.1`

本次同时包含仓库公开审计、共享核心仓库公开、公开 HTTPS tag 依赖和 GitHub Actions 运行时升级等发布收敛改动；没有排除已完成的开发版本。

### 主要变更

- 新增主进程 `UpdateService`，统一维护检查中、已是最新、发现版本、下载中、已下载、安装中、错误和不支持等状态。
- 启动约 `15s` 后检查稳定版，自动检查开启时每 `6h` 检查；手动检查始终可用。
- 设置页新增“应用更新”卡片，展示当前/可用版本、最近检查时间、更新说明、自动检查设置和 Releases 入口。
- 新版本出现时提供全局提示、更新详情、下载进度和安装确认交互；Release notes 先在主进程清洗为受限长度纯文本。
- GitHub Release workflow 校验正式 tag 与应用版本，构建 Windows NSIS 安装包，并生成 `latest.yml`、blockmap 和 SHA256。
- `codex-companion` 与 `codex-usage-core` 均已公开；核心依赖固定到匿名可读取的 HTTPS Git tag `v0.1.0-dev.11`。

### 安全与降级

- 更新源固定为 `gooderno1/codex-companion` 的公开 stable Release，renderer 不能指定任意 feed、下载地址或本机路径。
- 更新错误转换为稳定错误码和脱敏中文摘要，不暴露请求头、token、本机下载路径或堆栈。
- 当前没有可信 Windows 代码签名，`canAutoInstall=false`；应用只检查更新并引导手动安装，不后台下载或执行未签名安装包。
- `v0.3.9` 没有内置 updater，首次升级到 `v0.4.0` 需要手动下载安装。

### 验证结果

- `npm run package:win`：通过，生成安装包、`latest.yml`、blockmap 和包内 `app-update.yml`。
- `npm run verify:updater`、`npm run verify:quota`、`npm run verify:ledger`、`npm run verify:design`：通过。
- `npm audit --audit-level=low`：通过，`0` 个已知漏洞。
- GitHub CI：匿名安装公开核心依赖、构建、更新器合同和空白检查通过。
- 1360×900 开发态与 packaged 设置页已完成视觉检查。

### Release 资产校验

- GitHub Actions 正式构建：`Codex.Companion.Setup.0.4.0.exe`，大小 `105455204` bytes，SHA256 为 `E6881551C43BBC9EBAC86BED22474C5E93BE5A24D6962DC1BD1D85825CCF4C86`。
- `SHA256SUMS.txt` 与重新下载后的安装包哈希一致；公开下载应继续以该文件为准。

### 升级注意事项

- 现有 `settings.json`、额度快照、增量缓存、通知历史和赠送重置 baseline 无需清空。
- 本版本只提供 Windows x64 NSIS 安装版，不提供便携版、macOS 或 Linux 自动升级。
- 后续接入可信 publisher 后，将以 `v0.4.0` 为旧版完成检查、下载、签名校验、重启安装和用户数据保留验收。

### 已知边界

- 安装包和应用主程序 Authenticode 状态为 `NotSigned`，Windows 可能显示安全提示。
- 自动下载、退出时安装和“重启并安装”保持关闭，直到可信签名门禁和连续版本端到端验收通过。

## [2026-07-15] v0.3.9 release: 内部正式版

### Release 范围

本次 Release 作为 private 仓库内部正式版，用于内测验证，不等同于公开发布。

包含开发版本：

- `v0.3.9-dev.1`

未排除开发版本：无。发布收敛阶段额外应用兼容范围内的依赖安全补丁。

### 主要变更

- 升级 `@lifeinhand/codex-usage-core` 到 `v0.1.0-dev.11`。
- 不再把 `primary / secondary` 槽位名固定解释为 5H / 周额度，而是按 `windowDurationMins` 识别业务窗口。
- 当前 Codex 只返回 `primary=10080 / secondary=null` 时，周额度继续正常展示并记录真实来源槽位 `primary`。
- 当前契约没有 300 分钟窗口时，5H 卡明确显示未观测，不用 10080 分钟周额度兜底，也不生成错误的 5H 通知。
- 历史周额度可从旧版 secondary 连续迁移到新版 primary 的同一业务时间线。
- 发布打包解析到 Electron `42.7.0`、`form-data 4.0.6`、`undici 7.28.0 / 6.27.0`，消除发布前审计发现的可修复依赖漏洞。

### 修复内容

- 修复 10080 分钟 primary 被误显示成 5H 额度的问题。
- 修复 secondary 缺失后周额度卡、额度通知和快照校验失去真实数据的问题。
- 修复槽位契约迁移可能造成跨窗口 reset / banked reset 使用误判的问题；核心包要求前后窗口时长一致。

### 验证结果

- `npm run package:win`：通过，完成图标生成、lint、TypeScript、renderer build、main build 和 Windows NSIS 打包。
- `npm run verify:quota`：通过；live 快照为 5H 未观测、周额度来源 `primary`、窗口 `10080` 分钟、余量 `93%`、`450` 条观测、`resetCount=0`。
- `npm run verify:ledger`：通过。
- `npm run verify:design`：通过。
- `npm audit --audit-level=low`：通过，`0` 个已知漏洞。
- `git diff --check`：通过，仅有 Windows 换行转换提示。
- `npm run verify:overview`：该脚本依赖 `-dev.N` 推导截图后缀，不适用于正式版本号；本次不作为 Release 门禁，额度、账本和设计专项校验已覆盖本轮改动。

### Release 资产校验

- `Codex Companion Setup 0.3.9.exe`：`SHA256 82EFC0E59E841DD5AC23735EA525DBBBDCEFDD53BB7A2AB0F84DD704DD8A3D98`；大小 `106362044` bytes（约 `101.43 MiB`）；GitHub 资产名为 `Codex.Companion.Setup.0.3.9.exe`。

### 升级注意事项

- 应用版本号从开发版 `0.3.9-dev.1` 切换为正式版 `0.3.9`。
- 继续固定远程 Git tag `gooderno1/codex-usage-core#v0.1.0-dev.11`。
- 现有本机设置、历史快照和赠送重置 baseline 无需清空；刷新后会按窗口时长生成新的语义字段。
- 当前看不到 5H 卡数据代表 Codex 当前契约未提供 300 分钟窗口，不代表采集失败。
- 本版本只提供 Windows NSIS 安装包，不提供便携版 exe。

### 已知边界

- 本 Release 创建时 GitHub 仓库为 private；仓库已于 2026-07-15 切换为 public，该安装包现可公开下载。
- Windows 包尚未配置可信代码签名，内测安装时可能出现系统安全提示。
- 暂未提供自动更新。
- 总览截图验收脚本目前只支持开发版本后缀，正式版本需沿用开发版截图证据或后续扩展脚本。

## [2026-07-13] v0.3.8 release: 内部正式版

### Release 范围

本次 Release 作为 private 仓库内部正式版，用于内测验证，不等同于公开发布。

包含开发版本：

- `v0.3.8-dev.1`

未排除开发版本：无。

### 主要变更

- 升级 `@lifeinhand/codex-usage-core` 到 `v0.1.0-dev.10`。
- 接入 Codex app-server `rateLimitResetCredits.credits[]` 官方逐笔获取时间、到期时间、状态和展示信息。
- 总览优先显示“官方到期”；官方明细缺失或被截断时继续使用原有估算，并明确区分来源。
- `availableCount` 保持为权威可用总数，不用可能被截断的明细数组长度覆盖。
- 赠送重置通知优先使用官方到期时间；估算库存继续使用原有一次性里程碑提醒。
- 旧版 `activeCredits[]` baseline 可自动迁移，无需清空本地快照或历史。

### 修复内容

- 修复 Codex 已提供官方到期信息后，应用仍把所有赠送重置统一标记为“预计过期”的问题。
- 修复部分官方明细可能被误解为完整库存的问题。
- 修复升级后旧 baseline 缺少 `expiryBasis` 时无法稳定区分估算和未知状态的问题。

### 验证结果

- `npm run package:win`：通过，完成图标生成、lint、TypeScript、renderer build、main build 和 Windows NSIS 打包。
- `npm run verify:ledger`：通过。
- `npm run verify:design`：通过。
- `git diff --check`：通过，仅有 Windows 换行转换提示。
- `npm run verify:quota`：本机旧运行态快照未通过；当前快照只包含 `10080` 分钟 primary 窗口并缺少 secondary/quotaEvidence，属于既有额度窗口契约兼容问题，不影响本次 banked reset 官方到期明细解析。

### Release 资产校验

- `Codex Companion Setup 0.3.8.exe`：`SHA256 AECA0B0B4C216C983EFE93005C18671D94E3DAB465CDFCDC2A4B1A2E8D91F14B`；GitHub 资产名为 `Codex.Companion.Setup.0.3.8.exe`。

### 升级注意事项

- 应用版本号从开发版 `0.3.8-dev.1` 切换为正式版 `0.3.8`。
- 继续使用远程 Git tag `gooderno1/codex-usage-core#v0.1.0-dev.10`。
- 本机 Codex 版本只返回 `availableCount` 时，应用会继续使用估算；Codex 返回 `credits[]` 后自动切换到官方时间。
- 本版本只提供 Windows NSIS 安装包，不提供便携版 exe。

### 已知边界

- 当前 GitHub 仓库仍为 private，Release 资产只对有仓库读权限的成员可见。
- Windows 包尚未配置可信代码签名，内测安装时可能出现系统安全提示。
- 暂未提供自动更新。
- 当前 live 额度窗口可能只有周级 primary、没有 secondary；旧额度快照校验仍需后续单独兼容。
- `npm audit` 当前报告 `3` 个上游依赖漏洞（`2 high / 1 critical`），本次未扩大范围升级依赖树。

## [2026-07-03] v0.3.7 release: 内部正式版

### Release 范围

本次 Release 作为 private 仓库内部正式版，用于内测验证，不等同于公开发布。

包含开发版本：

- `v0.3.7-dev.1`
- `v0.3.7-dev.2`

未排除开发版本：无。

### 主要变更

- 刷新历史页新增 `返回设置` 按钮，左侧设置入口在刷新历史页保持高亮。
- 设置页移除通知策略卡片；当前提醒按固定一次性规则生成，旧 `notifications.deliveryMode` 仅保留兼容。
- Git 与授权区明确当前不检测 GitHub 登录、不请求 GitHub token；后续接入 GitHub PR、Issue 或云端同步能力时再提供授权引导。
- 设置页新增 `新用户使用路径`，说明先接通 Codex 数据、按需启用 Git、保存并刷新。
- 本机未安装 Git 时，明确 Codex 用量、额度、赠送重置和通知仍可用，代码仓库页、提交数、增删行和仓库归因降级为不可用。
- 设置页和代码仓库页新增 Git for Windows 安装指引，并提供下载入口。
- 新增受控外部链接 IPC，仅允许打开 `https://git-scm.com/download/win`。
- README、Roadmap、数据契约、组件映射和 banked reset 展示方案已同步正式版口径。

### 修复内容

- 修复刷新历史页进入后缺少返回入口的问题。
- 修复固定一次性通知规则下设置页仍展示通知策略选项的问题。
- 修复 GitHub 授权边界说明不够清晰的问题。
- 修复新用户缺少本机 Git 时无法判断哪些功能仍可用的问题。
- 修复代码仓库页在未安装 Git 或未发现仓库时只呈现弱空态的问题。

### 验证结果

- `npm run package:win`：通过，内部包含图标生成、lint、TypeScript 类型检查、renderer build、main build 和 Windows NSIS 打包。
- `npm run verify:quota`：通过，当前快照中 5H 额度余量 `77%`、周额度余量 `39%`，两个窗口当前均未识别新的 reset。
- `npm run verify:ledger`：通过，账本页设计图、数据合同、采集器和页面实现关键内容一致。
- `npm run verify:design`：通过，设计 token 校验通过。
- `git diff --check`：通过，仅出现 Windows 换行转换提示。

### Release 资产校验

- `Codex Companion Setup 0.3.7.exe`：`SHA256 1D900ABBCA8CEFE26D490AD2864E3412BA97BA987FB44D41C47D1C86F0BFA4E0`；GitHub 资产名为 `Codex.Companion.Setup.0.3.7.exe`

### 升级注意事项

- 应用版本号从开发版 `0.3.7-dev.2` 切换为正式版 `0.3.7`。
- 当前继续依赖远程 Git tag `gooderno1/codex-usage-core#v0.1.0-dev.8`。
- 当前版本无需 GitHub 登录；GitHub 云端数据仍不读取。
- 本机 Git 不是查看 Codex 用量的前置条件，但代码仓库统计需要本机 `git` 命令。
- 本版本只提供 Windows NSIS 安装包，不提供便携版 exe。
- API 等价成本和 Codex credits 仍为估算，不代表官方账单。

### 已知边界

- 当前 GitHub 仓库仍为 private，Release 资产只对有仓库读权限的成员可见。
- Windows 包尚未配置代码签名，内测安装时可能出现系统安全提示。
- 暂未提供自动更新。
- `npm audit` 仍存在上游依赖漏洞提示，未在本次 release 中升级依赖树。

## [2026-07-02] v0.3.6 release: 内部正式版

### Release 范围

本次 Release 作为 private 仓库内部正式版，用于内测验证，不等同于公开发布。

包含开发版本：

- `v0.3.6-dev.1`
- `v0.3.6-dev.2`
- `v0.3.6-dev.3`

未排除开发版本：无。

### 主要变更

- Windows 应用安装包、主窗口和托盘统一使用项目自定义 BrandMark 图标资产。
- 设置页恢复单列卡片流，减少分栏重排带来的割裂感。
- 完整刷新历史转入独立页面分页查看；设置页只保留最近摘要入口。
- 升级 `@lifeinhand/codex-usage-core@0.1.0-dev.8`，桌面端继续使用远程 Git tag 依赖，不使用本地 `file:` 依赖。
- 赠送重置当前 3 次库存按确认口径展示：`2026-06-14` 假定初始 credit、`2026-06-30` 公开补偿 credit、`2026-07-01T19:58:24.705Z` 本地观测新增 credit。
- 采集时把上一轮 `activeCredits[]` 作为核心包 `activeCreditBaseline` 传入，避免滚动历史裁剪后丢失已经识别出的观测新增。
- 总览页赠送重置普通态明确显示“最早预计过期”和“建议 ... 前使用”；展开详情卡主标题直接标注“预计过期”。
- README、Roadmap、数据契约、组件映射和 banked reset 展示方案已同步正式版口径。

### 修复内容

- 修复 Windows 托盘和安装包图标与应用品牌图标不一致的问题。
- 修复设置页分栏结构不符合当前轻量配置流的问题。
- 修复刷新历史在设置页展示过多的问题。
- 修复 `2026-06-11` launch free reset 被误归因到当前库存的问题；该次已按用户确认视为已使用，不再默认匹配。
- 修复赠送重置第三次观测新增在滚动历史裁剪后可能丢失的问题。
- 修复总览核心位置只显示日期或“最早建议”导致用户无法判断该时间是否为预计过期时间的问题。

### 验证结果

- `npm run package:win`：通过，内部包含图标生成、lint、TypeScript 类型检查、renderer build、main build 和 Windows NSIS 打包。
- `npm run verify:quota`：通过，当前快照中 5H 额度余量 `55%`、周额度余量 `43%`，两个窗口当前均未识别新的 reset。
- `npm run verify:ledger`：通过，账本页设计图、数据合同、采集器和页面实现关键内容一致。
- `npm run verify:design`：通过，设计 token 校验通过。
- `git diff --check`：通过，仅出现 Windows 换行转换提示。

### Release 资产校验

- `Codex Companion Setup 0.3.6.exe`：`SHA256 836B5B37E7B91FFDF96388DC50D758613EADFA236869448C57BD0555317ACB88`；GitHub 资产名为 `Codex.Companion.Setup.0.3.6.exe`

### 升级注意事项

- 应用版本号从开发版 `0.3.6-dev.3` 切换为正式版 `0.3.6`。
- 当前依赖远程 Git tag `gooderno1/codex-usage-core#v0.1.0-dev.8`。
- 当前赠送重置口径默认排除已使用的 `2026-06-11` seed；首次未知 credit 按 `2026-06-14` 假定。
- 当前版本只读取本机 Git 命令和全局身份配置，不请求 GitHub token，不读取 GitHub 云端元数据。
- 本版本只提供 Windows NSIS 安装包，不提供便携版 exe。
- API 等价成本和 Codex credits 仍为估算，不代表官方账单。

### 已知边界

- 当前 GitHub 仓库仍为 private，Release 资产只对有仓库读权限的成员可见。
- Windows 包尚未配置代码签名，内测安装时可能出现系统安全提示。
- 暂未提供自动更新。
- `npm audit` 仍存在上游依赖漏洞提示，未在本次 release 中升级依赖树。

## [2026-07-02] v0.3.5 release: 内部正式版

### Release 范围

本次 Release 作为 private 仓库内部正式版，用于内测验证，不等同于公开发布。

包含开发版本：

- `v0.3.5-dev.1`
- `v0.3.5-dev.2`

未排除开发版本：无。

### 主要变更

- 新增独立通知页，支持全部 / 未读 / 已读筛选、赠送重置 / 额度筛选、分页、详情侧栏、查看关联页面和标记已读。
- 顶部铃铛继续保留快速通知摘要，通知详情和完整历史转入通知页查看。
- 通知频率从冷却重复提醒改为固定里程碑一次性提醒：赠送重置按预计过期前 `7d / 3d / 1d / 12h / 1h` 各提醒一次；额度按当前额度周期 `20% / 10%` 阈值各提醒一次。
- 设置页重新组织为数据源、通知策略、计费口径、Git 与授权、刷新历史摘要和本机数据边界。
- 设置页新增本机 Git 状态展示，读取 `git --version / user.name / user.email`，明确当前版本不需要 GitHub token。
- Windows 托盘图标改为按应用 `BrandMark` 几何生成的运行时 PNG，保持与应用品牌图形一致。
- README、Roadmap、数据契约和组件映射已同步通知页、一次性通知里程碑、Git 本机状态和设置页结构。

### 修复内容

- 修复通知按冷却期重复出现的问题；同一通知 key 已存在时不再更新最近触发时间、不重置未读状态、不重复触发系统通知。
- 修复旧 `notification-state.json` 中相同标题、正文、类别、级别和页面的重复提醒会铺满通知页的问题；读取时会按内容合并。
- 修复 Windows 托盘图标虽然可见但与应用品牌图标不一致的问题。
- 修复设置页刷新历史占用过多主要配置空间的问题；设置页只显示最近 5 条摘要。

### 验证结果

- `npm run package:win`：通过，内部包含 `npm run build`，覆盖 lint、TypeScript 类型检查、renderer build、main build 和 Windows NSIS 打包。
- `npm run verify:quota`：通过，当前快照中 5H 额度余量 `26%`、周额度余量 `52%`，两个窗口当前均未识别新的 reset。
- `npm run verify:ledger`：通过，账本页设计图、数据合同、采集器和页面实现关键内容一致。
- `npm run verify:design`：通过，设计 token 校验通过。
- 一次性通知规则合成快照检查：通过，赠送重置生成 `5` 个过期里程碑候选，首次发送 `6` 条、第二次发送 `0` 条；同一 5H 周期 `10%` danger 首次发送 `1` 条、重复发送 `0` 条。
- Electron 设置页截图检查：通过，`local_dev_work/settings-1360x900-dev2.png` 显示通知策略文案、Git 状态和版本号正常。
- `git diff --check`：通过，仅出现 Windows 换行转换提示。

### Release 资产校验

- `Codex Companion Setup 0.3.5.exe`：`SHA256 E2E37C9B6A714FD92C8147C2B58D13BF904952A91EF8790D48BD69FDC8351202`；GitHub 资产名为 `Codex.Companion.Setup.0.3.5.exe`

### 升级注意事项

- 应用版本号从开发版 `0.3.5-dev.2` 切换为正式版 `0.3.5`。
- 当前继续依赖远程 Git tag `gooderno1/codex-usage-core#v0.1.0-dev.7`。
- `settings.json` 会自动补齐 `notifications.deliveryMode=balanced`。
- `notification-state.json` 会继续保留历史通知，并按内容合并重复项；已读状态和系统通知时间保留在本机。
- 当前版本只读取本机 Git 命令和全局身份配置，不请求 GitHub token，不读取 GitHub 云端元数据。
- 本版本只提供 Windows NSIS 安装包，不提供便携版 exe。
- API 等价成本和 Codex credits 仍为估算，不代表官方账单。

### 已知边界

- 当前 GitHub 仓库仍为 private，Release 资产只对有仓库读权限的成员可见。
- Windows 包尚未配置代码签名，内测安装时可能出现系统安全提示。
- Windows 安装包可执行文件资源图标仍未单独配置；运行时托盘图标已使用应用品牌 PNG。
- 暂未提供自动更新。
- `npm audit` 仍存在上游依赖漏洞提示，未在本次 release 中升级依赖树。

## [2026-07-02] v0.3.4 release: 内部正式版

### Release 范围

本次 Release 作为 private 仓库内部正式版，用于内测验证，不等同于公开发布。

包含开发版本：

- `v0.3.4-dev.1`

未排除开发版本：无。

### 主要变更

- 顶栏新增应用内提醒中心，铃铛显示未读数，点击后可查看提醒标题、正文、类别、级别和触发时间。
- 应用内提醒支持查看对应页面和标记已读；系统通知不可用时仍保留应用内通知详情。
- `notification-state.json` 从单纯系统弹窗去重扩展为通知历史，保存创建时间、最近触发时间、系统通知时间和已读时间，并兼容旧版 `sent` 状态结构。
- Windows 托盘图标从 SVG DataURL 改为主进程运行时生成 PNG `nativeImage`，避免托盘区域显示空白。
- README、隐私说明、数据契约、组件映射和 Roadmap 已同步应用内提醒中心、通知状态和托盘图标边界。

### 修复内容

- 修复 `v0.3.3` 只有系统通知、应用内部无法查看提醒详情的问题。
- 修复 Windows 托盘图标在部分环境下显示为空白的问题。

### 验证结果

- `npm run build`：通过，覆盖 lint、TypeScript 类型检查、renderer build 和 main build。
- `npm run verify:quota`：通过，当前快照中 5H 额度余量 `55%`、周额度余量 `56%`，两个窗口当前均未识别新的 reset。
- `npm run verify:ledger`：通过，账本页设计图、数据合同、采集器和页面实现关键内容一致。
- 通知状态临时目录检查：通过，候选数 `1`、入库数 `1`、未读数 `1 -> 0`，首条通知包含标题、正文、类别和级别。
- `npm run package:win`：通过，生成 `Codex Companion Setup 0.3.4.exe` 安装包。
- `git diff --check`：通过，仅出现 Windows 换行转换提示。

### Release 资产校验

- `Codex Companion Setup 0.3.4.exe`：`SHA256 41A3FA074814B108B0720F38131A495404E69CB60CD309489031732690F46FE9`；GitHub 资产名为 `Codex.Companion.Setup.0.3.4.exe`

### 升级注意事项

- 应用版本号从开发版 `0.3.4-dev.1` 切换为正式版 `0.3.4`。
- 当前继续依赖远程 Git tag `gooderno1/codex-usage-core#v0.1.0-dev.7`。
- `notification-state.json` 会自动兼容旧版 `sent` 结构；旧系统通知记录会作为未读应用内提醒导入。
- 应用内提醒和系统通知只使用聚合后的额度余量、赠送重置估算时间和本机快照状态；不展示账号、邮箱、原始 app-server 响应、原始 JSONL、用户输入正文或模型输出正文。
- 本版本只提供 Windows NSIS 安装包，不提供便携版 exe。
- API 等价成本和 Codex credits 仍为估算，不代表官方账单。

### 已知边界

- 当前 GitHub 仓库仍为 private，Release 资产只对有仓库读权限的成员可见。
- Windows 包尚未配置代码签名，内测安装时可能出现系统安全提示。
- 暂未提供自动更新。
- `npm audit` 仍存在上游依赖漏洞提示，未在本次 release 中升级依赖树。

## [2026-07-02] v0.3.3 release: 内部正式版

### Release 范围

本次 Release 作为 private 仓库内部正式版，用于内测验证，不等同于公开发布。

包含开发版本：

- `v0.3.3-dev.1`

未排除开发版本：无。

### 主要变更

- 新增本机系统通知能力，覆盖启动刷新、后台自动刷新和手动刷新后的 live 快照。
- 赠送重置次数支持系统提醒：预计已过期、到达保守提醒时间、距离保守提醒时间不超过 `24h`，或首次观测前已有而无法反推真实过期时间时提醒。
- 5H / 周额度支持低余量提醒：当前周期剩余量 `<=20%` 时提醒，`<=10%` 时使用更高优先级提醒。
- 新增本机 `notification-state.json` 去重状态，避免 5 分钟自动刷新重复弹出同一提醒。
- 设置页数据边界新增通知去重文件说明；README、隐私说明、数据契约、组件映射和 Roadmap 已同步系统通知边界。

### 修复内容

- 将首次观测前已有赠送重置从精确到期提醒分支中排除，避免在无法反推过期时间时显示“预计过期时间待确认”的错误语义。
- 系统通知在截图模式、缓存快照和 pending 快照下不触发，避免自动截图和缓存回退制造误提醒。

### 验证结果

- `npm run build`：通过，覆盖 lint、TypeScript 类型检查、renderer build 和 main build。
- `npm run verify:quota`：通过，当前快照中 5H 额度余量 `72%`、周额度余量 `59%`，两个窗口当前均未识别新的 reset。
- `npm run verify:ledger`：通过，账本页设计图、数据合同、采集器和页面实现关键内容一致。
- 通知候选只读检查：通过，当前本机快照只生成 `banked-reset:unknown` 候选；低额度候选未触发。
- `npm run package:win`：通过，生成 `Codex Companion Setup 0.3.3.exe` 安装包。
- `git diff --check`：通过，仅出现 Windows 换行转换提示。

### Release 资产校验

- `Codex Companion Setup 0.3.3.exe`：`SHA256 0F36A84D68F96BE1A62BA6139128C17873191F3623DD8CC0B56CEB9A1D89798D`；GitHub 资产名为 `Codex.Companion.Setup.0.3.3.exe`

### 升级注意事项

- 应用版本号从开发版 `0.3.3-dev.1` 切换为正式版 `0.3.3`。
- 当前继续依赖远程 Git tag `gooderno1/codex-usage-core#v0.1.0-dev.7`。
- 系统通知只使用聚合后的额度余量、赠送重置估算时间和本机快照状态；不展示账号、邮箱、原始 app-server 响应、原始 JSONL、用户输入正文或模型输出正文。
- 本版本只提供 Windows NSIS 安装包，不提供便携版 exe。
- API 等价成本和 Codex credits 仍为估算，不代表官方账单。

### 已知边界

- 当前 GitHub 仓库仍为 private，Release 资产只对有仓库读权限的成员可见。
- Windows 包尚未配置代码签名，内测安装时可能出现系统安全提示。
- 暂未提供自动更新。
- `npm audit` 仍存在上游依赖漏洞提示，未在本次 release 中升级依赖树。

## [2026-07-02] v0.3.2 release: 内部正式版

### Release 范围

本次 Release 作为 private 仓库内部正式版，用于内测验证，不等同于公开发布。

包含开发版本：

- `v0.3.2-dev.1`
- `v0.3.2-dev.2`

未排除开发版本：无。

### 主要变更

- 升级共享核心包到 `@lifeinhand/codex-usage-core@0.1.0-dev.7`。
- 赠送重置次数支持按公开发放事件 seed 推断获取时间、预计过期时间和提前 `1` 天的保守提醒时间。
- 默认保留 `2026-06-30` 异常消耗修复补偿 reset 作为公开发放估算。
- `2026-06-11` Codex banking 上线 free reset 仍记录为已知公开 seed，但默认不再自动归因到当前库存，避免把已用早期 reset 误显示为仍可用。
- 总览页继续在顶部指标卡和 5H / 周额度圆环之间展示赠送重置次数，普通态显示当前可用次数和最早保守提醒时间，展开态显示逐条获取、预计过期和保守提醒时间。

### 修复内容

- 修正首次观测前已有库存会默认匹配 `2026-06-11` launch free reset 的问题。
- 修正当前 `availableCount=3` 时的展示归因：1 条首次观测前已有库存、1 条 `2026-06-30` 公开补偿估算、1 条 `2026-07-01` 本地观测新增。
- 修正文档中对公开 seed 默认匹配范围的说明，明确 6 月 11 日 seed 需要调用方显式启用才会参与自动匹配。

### 验证结果

- `npm run build`：通过，覆盖 lint、TypeScript 类型检查、renderer build 和 main build。
- `npm run verify:quota`：通过，当前快照中 5H 额度余量 `87%`、周额度余量 `61%`，两个窗口当前均未识别新的 reset。
- `npm run verify:ledger`：通过，账本页设计图、数据合同、采集器和页面实现关键内容一致。
- live 快照读取：通过，`bankedResetCredits.sourceStatus=observed`、`availableCount=3`、`activeCreditCount=3`；active 明细不再包含 `2026-06-11` public grant。
- `npm run package:win`：通过，生成 `Codex Companion Setup 0.3.2.exe` 安装包。
- `git diff --check`：通过，仅出现 Windows 换行转换提示。

### Release 资产校验

- `Codex Companion Setup 0.3.2.exe`：`SHA256 E0A202A0EFAC21B969357F270016A2F813D4D1954A7B8975F99137E96C8C04F3`；GitHub 资产名为 `Codex.Companion.Setup.0.3.2.exe`

### 升级注意事项

- 应用版本号从开发版 `0.3.2-dev.2` 切换为正式版 `0.3.2`。
- 当前继续依赖远程 Git tag `gooderno1/codex-usage-core#v0.1.0-dev.7`。
- 赠送重置次数来自 Codex app-server 只读 `rateLimitResetCredits.availableCount` 观测；本项目不调用消耗接口，不会使用或扣减 credit。
- 首次观测前已存在但未匹配公开 seed 的 credit 无法反推真实获取时间和过期时间，页面只展示保守估算并建议尽快使用。
- 本版本只提供 Windows NSIS 安装包，不提供便携版 exe。
- API 等价成本和 Codex credits 仍为估算，不代表官方账单。

### 已知边界

- 当前 GitHub 仓库仍为 private，Release 资产只对有仓库读权限的成员可见。
- Windows 包尚未配置代码签名，内测安装时可能出现系统安全提示。
- 暂未提供自动更新。
- `npm audit` 仍存在上游依赖漏洞提示，未在本次 release 中升级依赖树。

## [2026-07-02] v0.3.1 release: 内部正式版

### Release 范围

本次 Release 作为 private 仓库内部正式版，用于内测验证，不等同于公开发布。

包含开发版本：

- `v0.3.1-dev.1` 至 `v0.3.1-dev.10`

未排除开发版本：无。

### 主要变更

- 补齐换电脑后的数据源接线，设置页支持维护 Codex 数据目录和本地 Git 仓库根目录。
- 新增首次加载自动检测流程，默认路径命中时直接开始扫描，未命中时引导用户进入设置页补齐路径。
- 接入远程共享核心包 `@lifeinhand/codex-usage-core@0.1.0-dev.5`，避免在桌面端长期维护分叉版 reset engine。
- 同步周额度稳定边界回看、低用量滑动窗口排除和 reset 事件归桶规则。
- 纠正“充值次数”误导性命名，总览页和账本页继续使用“重置次数”描述 5H / 周额度窗口 reset。
- 新增 Codex 赠送重置次数展示，总览页在顶部指标卡和 5H / 周额度圆环之间展示当前可用次数、最早保守提醒时间，并支持展开查看每个 credit 的观测获取时间、预计过期时间和保守提醒时间。
- 更新 README、Roadmap、数据契约和组件映射，明确 `v0.3.1` 的当前能力、依赖版本和展示边界。

### 修复内容

- 修正稳定周额度边界已经切换但低用量样本无法识别 reset 的问题。
- 修正换机后只能依赖开发者本机默认路径的问题。
- 修正本项目曾短暂展示 `rechargeCount / rechargeEvents` 容易被误解为官方充值记录的问题。
- 修正下游依赖曾使用本地 `file:` 核心包路径的问题，当前锁定远程 Git tag。
- 对首次采样前已存在的赠送重置次数明确标记为“早于首次观测获得”，避免伪造精确获取时间。

### 验证结果

- `npm run build`：通过，覆盖 lint、TypeScript 类型检查、renderer build 和 main build。
- `npm run verify:quota`：通过，当前快照中 5H 额度余量 `31%`、周额度余量 `76%`，5H 额度已识别 `1` 次 reset。
- `npm run verify:ledger`：通过，账本页设计图、数据合同、采集器和页面实现关键内容一致。
- live 快照读取：通过，`bankedResetCredits.sourceStatus=observed`、`availableCount=2`、`activeCreditCount=2`。
- `npm run package:win`：通过，生成 `Codex Companion Setup 0.3.1.exe` 安装包；当前版本按 `v0.3.1-dev.2` 后续约定只发布 NSIS 安装版，不再生成便携版。
- `git diff --check`：通过，仅出现 Windows 换行转换提示。

### Release 资产校验

- `Codex Companion Setup 0.3.1.exe`：`SHA256 3225464BF7BF1EA650AD71F6EFFBAF663DEA99F6728C4E33E546B2400EE2853C`；GitHub 资产名为 `Codex.Companion.Setup.0.3.1.exe`

### 升级注意事项

- 应用版本号从开发版 `0.3.1-dev.10` 切换为正式版 `0.3.1`。
- 当前继续依赖远程 Git tag `gooderno1/codex-usage-core#v0.1.0-dev.5`。
- 赠送重置次数来自 Codex app-server 只读 `rateLimitResetCredits.availableCount` 观测；本项目不调用消耗接口，不会使用或扣减 credit。
- 首次观测前已存在的 credit 无法反推真实获取时间和过期时间，页面只展示保守估算并建议尽快使用。
- 本版本只提供 Windows NSIS 安装包，不再提供便携版 exe。
- API 等价成本和 Codex credits 仍为估算，不代表官方账单。

### 已知边界

- 当前 GitHub 仓库仍为 private，Release 资产只对有仓库读权限的成员可见。
- Windows 包尚未配置代码签名，内测安装时可能出现系统安全提示。
- 暂未提供自动更新。
- `npm audit` 仍存在上游依赖漏洞提示，未在本次 release 中升级依赖树。

## [2026-06-30] v0.3.0 release: 内部正式版

### Release 范围

本次 Release 作为 private 仓库内部正式版，用于内测验证，不等同于公开发布。

包含开发版本：

- `v0.1.0-dev.1`
- `v0.2.0-dev.1`
- `v0.2.1-dev.1`
- `v0.2.2-dev.1` 至 `v0.2.2-dev.79`
- `v0.3.0-dev.1` 至 `v0.3.0-dev.10`

未排除开发版本：无。

### 主要变更

- 完成 Electron 桌面壳、总览页、Codex 账本页、代码仓库页和设置页。
- 接入本机 Codex `sessions` / `archived_sessions` JSONL 解析。
- 支持 `token_count`、模型、API 等价成本、Codex credits 估算和 `rate_limits` 额度快照。
- 支持 5 小时额度窗口、周额度窗口、计费月 Token 和可观测月额度状态。
- 支持账本页多曲线 Token 走势、点位明细、放大查看、周额度账本、模型贡献和会话归因。
- 支持 Codex session 增量缓存，复用未变化 JSONL 解析结果。
- 支持本机 Git 仓库扫描、代码改动统计、仓库归因和仓库详情页。
- 设置页支持计费月起始日、仓库根目录、刷新历史和数据边界查看。
- 补齐 README、隐私说明、贡献指南、公开开源完善规划、CI、Windows 打包 workflow、PR 模板、安全策略和行为准则。

### 修复内容

- 修正刷新完成但最近无新 token 事件时误显示 `数据过期` 的问题。
- 修正周额度重置识别规则，避免低用量滑动窗口被误判为周重置。
- 修正周额度周期边界和重置时间展示不一致的问题。
- 修正总览页、账本页和仓库页多轮设计对齐中的文字溢出、布局密度和状态表达问题。
- 修正 README 中桌面挂件状态说明，当前内部正式版仍禁用挂件公开入口。

### 验证结果

- `npm run build`：通过，覆盖 lint、TypeScript 类型检查、renderer build 和 main build。
- `git diff --check`：通过，仅出现 Windows 换行转换提示。
- 设置页 Electron 截图检查：已验证仓库根目录配置区正常显示，路径文本不溢出，按钮不重叠。
- Release 打包命令：本次发布前执行 `npm run package:win`，确认 Windows 安装包与便携包可生成。

### Release 资产校验

- `Codex Companion 0.3.0.exe`：`SHA256 952367D606DB43E7D39F317087843CB5341DB7142961988A7EAD7CDAF6FA8382`
- `Codex Companion Setup 0.3.0.exe`：`SHA256 5378481B308C3126C31BFB35C2D9FB66D5CF662D1F465FB8552C95A9F2A01FF9`

### 升级注意事项

- 应用版本号从开发版 `0.3.0-dev.10` 切换为正式版 `0.3.0`。
- 仓库根目录现在可以在设置页维护；保存后会写入 Electron `userData/settings.json`。
- 如果用户清空仓库根目录列表并保存，应用会回退到默认自动发现路径。
- API 等价成本和 Codex credits 仍为估算，不代表官方账单。
- 月额度仍依赖 Codex 原始 `rate_limits` 是否暴露月级字段；没有字段时会显示未观测。

### 已知边界

- 当前 GitHub 仓库仍为 private，Release 资产只对有仓库读权限的成员可见。
- Windows 包尚未配置代码签名，内测安装时可能出现系统安全提示。
- 为规避本地 Windows 权限无法解压 `winCodeSign` 符号链接的问题，内部版暂时关闭 Windows exe 资源编辑与签名，因此仍使用默认 Electron 图标。
- 桌面挂件代码仍保留，但公开入口暂时禁用，后续单独验证后再开放。
- 暂未提供自动更新。
- collector 层自动化测试和脱敏 sample data 仍待补齐。

# 隐私说明

`Codex Companion` 采用 local-first 设计，不要求单独注册账号，也不上传原始 Codex session 文件。当前额度查询会复用本机 Codex 登录状态访问 Codex 官方 Usage 接口。

## 本地读取的内容

- `~/.codex/sessions` 与 `~/.codex/archived_sessions` 中的 JSONL 会话记录
- `token_count`、`turn_context.model`、`cwd`、`rate_limits` 等统计相关字段
- `~/.codex/auth.json` 中的访问令牌与账号 ID；仅在主进程内存中用于官方 Usage 请求鉴权
- Codex 保存的本地项目名称、根目录、项目迁移 ID 和会话项目归属；只读 state SQLite 的项目表及归属字段，和桌面状态文件的项目相关字段
- Codex 自动生成或用户修改的会话名称：只读 `threads.id / name` 和 `session_index.jsonl` 的 `id / thread_name / updated_at`；不使用可能包含初始任务正文的 `threads.title`。名称显示在本地列表和详情中，可随主快照保存；不写入历史 Token 索引。
- 本地 Git 仓库的提交历史、增删行统计、远端地址与默认分支

## 本地存储的内容

- 应用配置：Codex 数据目录、仓库根目录、计费月起始日、挂件预设、透明度、点击穿透、隐私模式、挂件位置
- 聚合快照：最近一次成功采集得到的仪表板数据
- 刷新历史：最近若干次手动、自动或启动刷新结果，只包含触发来源、耗时、快照来源和聚合文件数量
- 历史详情索引：Companion 用户数据目录中的 `activity-index-*.sqlite`（及 SQLite 临时 WAL / SHM 文件），保存文件签名、会话统计、Token 事件及模型成本，不保存原始对话；首次生成后跨重启复用，版本变化自动重建。
- 额度估算索引：`quota-estimation-*.sqlite` 及 WAL / SHM 文件，保存文件路径 / 签名、会话 ID、事件时间、模型、原始 Token 计数和结构化额度观测；不保存任务名称、项目路径、正文、凭据或派生成本。数据仅用于本地按月估值和窗口证据计算，价格切换不改写原始记录。
- 额度估算页面偏好：本地存储保存视图、日期范围、价格快照及排序；不上传筛选、用量、模型或额度信息。页面不新增联网请求，价格随应用 Release 交付。
- 增量缓存：每个 Codex JSONL 文件的路径、`size`、`mtimeMs` 与解析后的统计结果，用于避免重复解析；不保存原始 JSONL 行、用户输入正文或模型输出正文
- 通知状态：`notification-state.json` 保存提醒 key、标题、正文、类别、级别、触发时间、系统通知时间和已读时间，用于应用内提醒中心展示详情，并避免自动刷新时重复提醒
- 更新设置：`settings.json` 保存是否自动检查、是否自动下载、忽略版本和退出安装选择；不保存 GitHub token、下载请求头或安装包本机路径

默认存储位置为 Electron `userData` 目录，例如 Windows 下通常位于：

`%APPDATA%\\codex-companion`

## 不会做的事情

- 不上传原始 Codex session 文件
- 不上传仓库源码
- 不向本项目或第三方服务器上传仓库名、路径、模型明细或成本数据
- 首版不请求 GitHub token
- 应用内提醒和系统通知不展示账号、邮箱、原始 app-server 响应、原始会话正文、用户输入正文或模型输出正文

## GitHub 仓库清单

进入「代码仓库」或在该页手动刷新时，主进程通过本机 gh 向 github.com 查询账号和仓库清单。凭据由 CLI 管理。查询字段为登录名、仓库 ID、完整名称、可见性、Fork 和归档标记，以及分页信息。本机 origin 与工作目录在设备内匹配。工作台为当前范围内未匹配的仓库向 github.com 请求默认分支、最新提交标题、提交标识、提交时间与增删行；按仓库 ID 和时间范围分页查询，不发送本机路径、会话或用量。仓库清单和云端活动仅在内存中使用。

## Codex 官方用量网络边界

- 当前额度只读请求固定发往 `https://chatgpt.com/backend-api/wham/usage`，与 Codex 官方桌面端当前用量页面同源。
- 请求携带本机 Codex 访问令牌和账号 ID 进行鉴权；两者只在主进程内存中使用，不写入设置、缓存或快照，不传给 renderer，也不记录到日志。
- 请求不携带原始 session、仓库源码、仓库路径、模型明细或成本数据；响应只规范化保存额度窗口、重置时间、credits 和附加额度池等聚合字段。
- 官方请求失败时回退本地 session `rate_limits`；官方响应缺少 5H 或周窗口时保持“未观测”，不使用过期值补齐。

## 应用更新网络边界

- Windows 安装版只访问公开的 `github.com/gooderno1/codex-companion/releases` 与对应 Release 资产。
- 更新检查会产生普通 HTTPS 请求，但不会附带 GitHub token，也不会上传 Codex session、仓库名、路径、模型、额度、通知历史或本机 Git 身份。
- Release notes 在主进程转换为受限长度纯文本后才发送到 renderer，不直接渲染远端 HTML。
- 可信 Windows 代码签名启用前，生产构建只检查更新并引导手动下载，不后台执行未签名安装包。

## 数据目录配置

- 设置页中的 `Codex 数据目录` 和 `仓库根目录` 只调用本机系统目录选择器。
- 选择结果只写入 Electron `userData/settings.json`。
- Codex 数据目录用于读取本机 `sessions`、`archived_sessions`、`rate_limits` 和官方 Usage 鉴权所需的 `auth.json`。
- 仓库根目录用于扫描本机 Git 仓库和代码仓库页。项目概览与会话归因以 Codex 保存的项目清单为准，非 Git 项目同样显示。
- 不会把 Codex 数据目录、仓库根目录、仓库名、远端地址或扫描结果上传到云端。

## 价格与价值估算

- API 等价成本基于公开 API 定价估算，不代表真实扣费
- Codex credits 估算基于公开 rate card，仅用于价值折算与趋势感知

## 用户可见边界

- 若官方 Usage 与本地 `rate_limits` 都没有对应窗口，额度卡片会显示 `未观测` 或 `待刷新`
- 若最近会话数据已过期，对应状态会显示 `数据过期`

# 2026-12-12 模型计费核查

OpenAI 于 2026-12-11 发布 `gpt-6.3-astra` API，并开始向符合资格的 Work 与 Codex 用户分批开放。12 月 12 日的快照首次收录独立型号。官方未给出 API 和购买 credits 的精确计费起点，历史精确模式保留未知。

| 计费范围 | 普通输入 | 缓存读取 | 输出 | 缓存写入 30 分钟 | 缓存写入 12 小时 |
| --- | ---: | ---: | ---: | ---: | ---: |
| API Standard 短上下文 | 8 | 0.40 | 40 | 10 | 20 |
| API Standard 长上下文 | 16 | 0.80 | 60 | 20 | 40 |
| API Fast 短上下文 | 16 | 0.80 | 80 | 20 | 40 |
| API Fast 长上下文 | 32 | 1.60 | 120 | 40 | 80 |
| API Batch 短上下文 | 4 | 0.20 | 20 | 5 | 10 |
| API Batch 长上下文 | 8 | 0.40 | 30 | 10 | 20 |
| Codex Standard credits | 200 | 10 | 1000 | 不单列 | 不单列 |

API 为 USD／百万 Token，Codex 为 credits／百万 Token。API 单次请求的输入超过 272,000 Token 时，长上下文价适用于整次请求。API 和 Codex Fast 均为各自 Standard 的 2 倍，适用的 Business 席位截至 12 月 31 日沿用 Standard 扣减。API Flex 与 Ultrafast 不支持，Codex Ultrafast 未列支持。两份 API 总表重排了 Batch、Flex 和 Ultrafast，GPT-6.2 Ultrafast 既有三倍促销及次年六倍接续规则一致。

- API 与 Codex 的 GPT-6.3 Astra 音频按输入 Token 结算。Codex 价表注明每秒音频计 20 输入 Token，视频抽帧按图像输入计，无单列视频费用。API 音频价为每百万输入／缓存读取 USD 8／0.40。应用按已采集输入 Token 估值。
- 合格 Responses 后台请求的 2 小时和 8 小时完成窗口分别按 Standard 的 70% 与 60% 计价。API 数据驻留和 FedRAMP 同时适用时 GPT-6.3 Astra 合计附加费为 10%。端点费、后台折扣及分档价格供核对。
- Healthcare 配置为独立 API ID。Codex 适用性和 credits 缺证据，目录保持未定价。Private Inference 的 40% 附加费仍限 Alpha，精确适用型号、叠加与生效时间待官方确认。
- GPT-5 系列 API 按既定公告下线。保留 GPT-5 历史价格以及独立的 GPT-5-Codex 型号。未发现其他应用支持的 Standard 或 credits 单价变化。
- 合成样例为 100 万输入（80 万为缓存读取）和 10 万输出。GPT-6.3 Astra 估值为 5.92 USD／148 credits。旧快照无该型号。新快照刷新派生成本，原始额度索引沿用版本 1。

[API 定价](https://developers.openai.com/api/docs/pricing) · [Platform 定价](https://platform.openai.com/docs/pricing) · [模型详情](https://developers.openai.com/api/docs/models/gpt-6.3-astra) · [API 发布日志](https://developers.openai.com/api/docs/changelog) · [Codex 价表](https://learn.chatgpt.com/docs/pricing) · [Codex Speed](https://learn.chatgpt.com/docs/agent-configuration/speed) · [Work/Codex 发布日志](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) · [API 退役表](https://developers.openai.com/api/docs/deprecations)

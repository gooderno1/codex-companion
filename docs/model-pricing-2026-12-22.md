# 2026-12-22 模型计费核查

OpenAI 于 2026-12-21 公布 GPT-6.2 Cyber。API 发布记录确认精确 ID gpt-6.2-cyber。API 与 Codex 的受限开放已获官方确认，适用该版本的独立审批。项目价格快照于 12 月 22 日首次收录，费率实际起始时刻未知。

| 标准档计费范围 | 普通输入 | 缓存读取 | 输出 | 30 分钟缓存写入 | 12 小时缓存写入 |
| --- | ---: | ---: | ---: | ---: | ---: |
| API 短上下文（USD／百万 Token） | 40 | 2 | 200 | 50 | 100 |
| API 长上下文（USD／百万 Token） | 80 | 4 | 300 | 100 | 200 |
| Codex 企业 credits／百万 Token | 1000 | 50 | 5000 | 不单列 | 不单列 |
| Codex 企业 USD 按量／百万 Token | 40 | 2 | 200 | 不单列 | 不单列 |

- API 单次请求的输入（含缓存读取）超过 272,000 Token 时，长上下文价适用于整次请求。API 两份总表和型号详情均列 Standard，未列该型号的 Fast、Ultrafast、Batch 或 Flex 价。Codex 企业价卡明确仅支持 Standard。
- 企业价卡只适用于可使用该型号的 Codex 工作区。按 ChatGPT 登录的企业 Codex 沿用相应价卡，API key 走 API 规则。保留 GPT-6 Cyber、GPT-5.6 Cyber 和当前 Daybreak Red 别名映射。
- 合成样例为 100 万输入（80 万为缓存读取）和 10 万输出。当前短上下文快照估值为 USD 29.60／740 credits。旧快照和按当时价格口径仍将缺少生效证据的成本标为未知。
- GPT-6.3 Astra Law 已有独立 API 价表。Standard 短上下文每百万普通输入／缓存读取／输出为 USD 8／0.40／40，30 分钟／12 小时缓存写入为 USD 10／20；长上下文对应 USD 16／0.80／60 和写入 USD 20／40。
- Astra Law 的已公布优惠适用至 2027 年 3 月 31 日。企业费率卡列 ChatGPT Enterprise 的报价及准入条件。当前公开资料仍缺少该配置在 Codex 的开放和计费确认，API 独立详情与费率精确起始日也未核实。估值继续保留未知，已确认的报价留待核对。

[API 定价](https://developers.openai.com/api/docs/pricing#cyber-models) · [Platform 定价](https://platform.openai.com/docs/pricing#cyber-models) · [型号详情](https://developers.openai.com/api/docs/models/gpt-6.2-cyber) · [API 发布日志](https://developers.openai.com/api/docs/changelog) · [官方发布](https://openai.com/index/introducing-gpt-6-2-cyber/) · [企业 credits](https://help.openai.com/en/articles/11481834-chatgpt-rate-card-for-enterprise-and-edu-credit-based-pricing) · [企业 USD](https://help.openai.com/en/articles/20001415-chatgpt-rate-card-for-enterprise-usd-pricing) · [Astra Law API 价表](https://developers.openai.com/api/docs/pricing#legal-model-configurations)

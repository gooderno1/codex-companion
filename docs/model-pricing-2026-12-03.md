# 2026-12-03 OpenAI 模型计费核查

## GPT-5.6 Sol 与 Daybreak Blue 的工作区报价

下表依次列每百万普通输入、缓存读取和输出 Token 的 Standard 价格。支持 GPT-5.6 Sol 的 Daybreak Blue 使用同一对应工作区价；应用保持原有模型别名。

| 计费口径 | 12 月 2 日 | 12 月 3 日 |
| --- | --- | --- |
| API USD | 5／0.50／30 | 5／0.50／30 |
| Business、Enterprise、Edu 按 Token 计的工作区 credits | 100／10／500 | 125／12.5／750 |
| Enterprise 合同按 Token 计的 USD | 4／0.40／20 | 5／0.50／30 |
| 公开 Codex credits 价表 | 100／10／500 | 100／10／500 |

公开价表和工作区价卡列出不同的 credits，公开文档也指向工作区专用价卡。本次只记录工作区价卡，通用估值继续使用公开价，实际账单以适用工作区协议为准。工作区新价的精确生效时刻未知。Business Standard 和 Premium 支持的 Fast 优惠仍截至 12 月 31 日，按各自的 Standard 速率扣减。[公开 Codex 价表](https://learn.chatgpt.com/docs/pricing) · [工作区 credits 价卡](https://help.openai.com/en/articles/11481834-chatgpt-rate-card-business-enterpriseedu-credit-based-pricing) · [Enterprise USD 价卡](https://help.openai.com/en/articles/20001415-chatgpt-rate-card-enterprise-token-based-pricing) · [Business 限额](https://help.openai.com/en/articles/12003714-chatgpt-business-models-and-limits)

## GPT-6 Cyber API Standard 缓存写入

输入超过 272,000 Token 时适用长上下文。单位为 USD／百万 Token。

| 上下文 | 普通输入 | 缓存读取 | 输出 | 30 分钟写入 | 12 小时写入 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 短上下文 | 20 | 2 | 100 | 25 | 50 |
| 长上下文 | 40 | 4 | 150 | 50 | 100 |

此前快照缺少长上下文两项缓存写价，本次补齐。生效时刻未知。Codex 标准 credits 保持 500／50／2500，Codex 登录用量的缓存写入按相应价卡规则处理。[API 价表](https://developers.openai.com/api/docs/pricing) · [Platform 价表](https://platform.openai.com/docs/pricing) · [模型详情](https://developers.openai.com/api/docs/models/gpt-6-cyber)

## 应用验算

含 80 万缓存读取的 100 万输入 Token 加 10 万输出 Token，GPT-5.6 Sol 的通用标准估值保持 4.40 USD、78 credits。同样的用量按工作区新价卡手算为 110 credits。应用刷新仪表盘价格目录，历史快照仍可查阅，工作区价和请求级写入价不用于推定历史实际扣费。[模型计费历史](model-pricing-history.md)

# 2026-12-02 OpenAI 模型计费核查

## GPT-5.6 Sol API 促销后报价

两份官方 API 价表与模型详情均列出现行报价。11 月 25 日快照保留原促销报价，官方此前标明促销至 11 月 30 日。本次在 12 月 2 日核对到新价，精确生效时刻和时区仍未知。

每列单位为 USD／百万 Token。输入指普通输入，缓存写入按选用时长计价。

| API 档位与上下文 | 普通输入 | 缓存读 | 输出 | 30 分钟缓存写 | 12 小时缓存写 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Standard 短上下文（原促销） | 4 | 0.40 | 20 | 5 | 10 |
| Standard 短上下文（当前） | 5 | 0.50 | 30 | 6.25 | 12.50 |
| Standard 长上下文 | 10 | 1 | 45 | 12.50 | 25 |
| Fast（Priority）短上下文 | 10 | 1 | 60 | 12.50 | 25 |
| Fast（Priority）长上下文 | 20 | 2 | 90 | 25 | 50 |
| Batch／Flex 短上下文 | 2.50 | 0.25 | 15 | 3.125 | 6.25 |
| Batch／Flex 长上下文 | 5 | 0.50 | 22.50 | 6.25 | 12.50 |

输入超过 272,000 Token 时，普通输入和缓存读写按 2 倍，输出按 1.5 倍对整次请求计价。API Fast 为 Standard 2 倍，Batch 和 Flex 各为 0.5 倍。精确 ID 为 `gpt-5.6-sol`，保留已核实的 `gpt-5.6` 和 `gpt-daybreak-blue-latest` 映射。API Ultrafast 仍无可核实的本型号价格。[API 价表](https://developers.openai.com/api/docs/pricing) · [Platform 价表](https://platform.openai.com/docs/pricing) · [模型详情](https://developers.openai.com/api/docs/models/gpt-5.6-sol) · [API Fast 指南](https://developers.openai.com/api/docs/guides/fast-mode)

以 ChatGPT 登录时，Codex 标准积分价按同一顺序仍为 100／10／500 credits。Enterprise Work/Codex 的按量 USD 价卡在核对时仍列 4／0.40／20，实际企业用量按协议计费。[Codex 定价](https://learn.chatgpt.com/docs/pricing) · [Enterprise USD 价卡](https://help.openai.com/en/articles/20001415-chatgpt-rate-card-enterprise-token-based-pricing)

## Business 席位 Fast 优惠

ChatGPT Business Standard 和 Premium 席位在 Work 与 Codex 使用支持 Fast 的模型，至 2026 年 12 月 31 日按同模型 Standard 速度的比率消耗套餐内额度或工作区 credits。官方说明优惠结束后恢复通常费率，未给出本优惠的首日、精确截止时刻或时区。Fast 通用档位及其他方案继续按各自规则。应用保留这条有条件的历史记录。[Business 席位模型与限额](https://help.openai.com/en/articles/12003714-chatgpt-business-models-and-limits) · [企业 credit 价卡](https://help.openai.com/en/articles/11481834-chatgpt-rate-card-business-enterpriseedu-credit-based-pricing) · [Work 与 Codex 帮助](https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex) · [通用速度规则](https://learn.chatgpt.com/docs/agent-configuration/speed)

## 应用行为

总览、账本和项目用量的成本以当前 Standard 短上下文单价重估。样例输入 100 万 Token（含 80 万缓存读取），输出 10 万 Token，API 等价成本从 3.12 升至 4.40 USD，Codex 仍为 78 credits。档位、地区、席位条件和缓存写入等规则只用于追溯，应用尚无逐次真实扣费数据。会话和活动成本缓存会自动刷新，原始用量与额度索引继续使用原数据。[历史索引](model-pricing-history.md)

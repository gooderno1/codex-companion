# 2026-12-04 OpenAI 模型计费核查

## GPT-5.6 Sol 与 Daybreak Blue 标准 credits

公开 Codex 定价页与工作区价卡现均列出每百万普通输入、缓存读取、输出分别为 **125／12.5／750 credits**。此前公开价为 100／10／500。官方说明购买 credits 的优惠至少持续到 11 月 21 日，现已结束。12 月 4 日为本项目核对日，精确生效时刻未知。过去实付应依当时适用报价核对。[公开 Codex 价表](https://learn.chatgpt.com/docs/pricing#token-rates) · [工作区 credits 价卡](https://help.openai.com/en/articles/11481834-chatgpt-rate-card-business-enterpriseedu-credit-based-pricing)

API USD Standard 短上下文仍为 5／0.50／30，适用的 Enterprise 按量 USD 价亦保持。普通 API 速度档位、长上下文与缓存读写率均维持原值。其他 Codex 模型的公开标准 credits 保持原值。[API 价表](https://developers.openai.com/api/docs/pricing) · [Platform 价表](https://platform.openai.com/docs/pricing) · [Enterprise USD 价卡](https://help.openai.com/en/articles/20001415-chatgpt-rate-card-enterprise-token-based-pricing)

## Codex 型号退出

多数用户的模型选择器于 12 月 2 日移除 GPT-5.6 Sol 和 Terra。官方计划从 12 月 23 日起在受影响会话的下一条消息时迁移，Sol 转至 GPT-6.2 Sol，Terra 转至 GPT-6.1 Terra。Daybreak Blue 的 Sol 和 UAE 推理驻留工作区的 Terra 有例外。通用速度价表未列出退出型号的现行 Fast 倍率，保留之前核实的规则供追溯。应用按照记录的模型和别名估值，迁移日期只作规则记录。[Codex 模型目录](https://learn.chatgpt.com/docs/models#gpt-56-sol-and-terra-retirement) · [官方型号发布记录](https://help.openai.com/en/articles/9624314-model-release-notes) · [速度](https://learn.chatgpt.com/docs/agent-configuration/speed)

## 应用验算

100 万输入 Token（其中 80 万为缓存读取）和 10 万输出 Token，当前快照估值从 78 变为 110 credits，API 等价保持 4.40 USD。旧快照保留 78 credits 的复算依据。旧仪表盘和会话／活动派生成本重新计算，原始 Token 和额度记录保留。

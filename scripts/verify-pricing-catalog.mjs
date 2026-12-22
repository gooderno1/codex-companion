import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const require = createRequire(import.meta.url);
const { estimateApiCostUsd, estimateCodexCredits, resolvePricingRate, PRICING_CATALOG_VERSION, PRICING_CATALOG_HISTORY } = require("../dist-electron/main/collectors/pricing.js");
const { DashboardService } = require("../dist-electron/main/collectors/dashboardCollector.js");
const catalog = JSON.parse(readFileSync(new URL("../src/main/collectors/pricing-catalogs/2026-12-12.json", import.meta.url)));
const december3 = PRICING_CATALOG_HISTORY.find(entry => entry.catalogVersion === "2026-12-03");
const december2 = PRICING_CATALOG_HISTORY.find(entry => entry.catalogVersion === "2026-12-02");
const november25 = PRICING_CATALOG_HISTORY.find(entry => entry.catalogVersion === "2026-11-25");
const sample = { input: 1000000, cachedInput: 800000, output: 100000, reasoningOutput: 50000, total: 1100000 };
for (const [model,usd,credits] of [
  ["gpt-6.1-terra",.74,18.5],["gpt-rosalind-research",3.9,97.5],["gpt-6.1-sol",1.48,37],["gpt-6.1-sol-2026-09-30",1.48,37],["gpt-6-sol",1.56,39],["gpt-6-luna",.078,1.95],["gpt-6-sol-2026-09-23",1.56,39],["gpt-6-astra",7.8,195],["gpt-5.6-sol",4.4,110],["gpt-5.6",4.4,110],
  ["gpt-5.6-terra",1.76,44],["gpt-5.6-luna",.176,4.4],
  ["gpt-daybreak-blue-latest",4.4,110],["gpt-5.6-cyber",11,275],["gpt-daybreak-red-latest",11,275]
]) {
  assert.ok(Math.abs(estimateApiCostUsd(model,sample)-usd)<1e-10,model);
  assert.ok(Math.abs(estimateCodexCredits(model,sample)-credits)<1e-10,model);
}
for (const model of ["gpt-6.1-terra-pro","gpt-6.1-terra-mini","gpt-6.1","gpt-6.1-sol-pro","gpt-rosalind","gpt-rosalind-research-pro","gpt-6","gpt-6-terra","gpt-6-sol-pro","gpt-6-luna-pro","gpt-5.6-pro","gpt-5.6-cyber-pro","gpt-daybreak-red-latest-2026-09-19","toString","__proto__"]) {
  assert.equal(resolvePricingRate(model),null,model);
  assert.equal(estimateApiCostUsd(model,sample),null);
  assert.equal(estimateCodexCredits(model,sample),null);
}
assert.equal(catalog.pending.some(x=>x.modelId==="gpt-rosalind-research"),false);
assert.equal(catalog.rules["gpt-rosalind-research"].apiEffectiveFrom,"2026-10-05");
assert.equal(catalog.rules["gpt-rosalind-research"].cacheWriteStatus,"not-applicable");
assert.equal(catalog.rules["gpt-rosalind-research"].apiFastMultiplier,null);
assert.equal(catalog.rules["gpt-rosalind-research"].longContext,null);
assert.equal(catalog.effectiveFrom,null,"首次核对日期不能伪装成历史生效日");
assert.equal(catalog.rules["gpt-6-astra"].apiFastMultiplier,2);
assert.equal(catalog.rules["gpt-6-astra"].codexFastMultiplier,2);
assert.equal(catalog.rules["gpt-6-astra"].longContext.threshold,272000);
assert.equal(catalog.rules["gpt-6-astra"].longContext.scope,"request");
assert.equal(catalog.rules["gpt-5.6-cyber"].longContext,null);
for (const source of catalog.sources) assert.equal(source.evidenceHash,createHash("sha256").update(source.evidence).digest("hex"));
const cache = {generatedAt:new Date().toISOString(),quotaDisplayVersion:2,projectAttributionVersion:1,pricingCatalogVersion:PRICING_CATALOG_VERSION,overview:{limitWindows:[]}};
assert.equal(await new DashboardService({}, {read:async()=>({...cache,pricingCatalogVersion:"old"})}).getCachedSnapshot(),null);
assert.equal(await new DashboardService({}, {read:async()=>({...cache,pricingCatalogVersion:undefined})}).getCachedSnapshot(),null);
assert.equal(PRICING_CATALOG_HISTORY[0].rates["gpt-6-astra"].inputCreditsPerMillion,null);
for (const [model,cost] of [["gpt-5.1",1.35],["gpt-5.1-codex",1.35],["gpt-5.1-codex-max",1.35],["gpt-5.1-codex-mini",.27],["codex-mini-latest",1.2]]) {
  assert.ok(Math.abs(estimateApiCostUsd(model,sample)-cost)<1e-10,model);
  assert.equal(estimateCodexCredits(model,sample),null,"旧 API 模型不能猜测 credits");
}
// 注入采集配置失败，验证失败回退也不会返回旧价格；不读取真实用户会话。
const old = {...cache,pricingCatalogVersion:"old",sourceHealth:{refreshHistory:[]}};
const service = new DashboardService({read:async()=>({get codexHome(){throw new Error("synthetic collection failure");}})},{read:async()=>old});
await assert.rejects(service.getSnapshot(true),/synthetic collection failure/);

assert.equal(PRICING_CATALOG_VERSION,"2026-12-22");
assert.equal(PRICING_CATALOG_HISTORY.find(c=>c.catalogVersion==="2026-09-19").rates["gpt-6-sol"],undefined);
for (const model of ["gpt-6.1-sol","gpt-6-sol","gpt-6-luna"]) {
  assert.equal(catalog.rules[model].apiFastMultiplier,2);
  assert.equal(catalog.rules[model].codexFastMultiplier,2);
  assert.equal(catalog.rules[model].longContext.threshold,272000);
  assert.equal(catalog.rules[model].longContext.scope,"request");
}
assert.equal(catalog.billingRules.codexCacheWriteCharge,"no-separate-charge");

const priorCatalog = PRICING_CATALOG_HISTORY.find(c=>c.catalogVersion==="2026-09-23");
for(const [model,rate] of Object.entries(priorCatalog.rates)) assert.deepEqual(model === "gpt-5.6-sol" ? november25.rates[model] : catalog.rates[model],rate,"既有模型价格保持不变");
assert.deepEqual(catalog.aliases,priorCatalog.aliases,"不能把旧别名迁到新一代模型");
console.log("定价目录回归通过：独立 USD/credits、精确别名、未知/未来价格、促销历史语义、来源哈希与启动/失败旧缓存拒用。");

assert.equal(priorCatalog.rates["gpt-6.1-sol"],undefined);
assert.equal(priorCatalog.rules["gpt-6-astra"].codexFastMultiplier,2.5,"旧快照不改写");
for(const model of ["gpt-6-astra","gpt-6.1-sol","gpt-6-sol","gpt-6-luna","gpt-5.6-sol","gpt-5.6-terra","gpt-5.6-luna","gpt-5.5"]) {
  assert.equal(catalog.rules[model].codexFastMultiplier,2);
  assert.equal(catalog.rules[model].codexFastSubscriptionMultiplier,2.5);
}
assert.equal(catalog.rules["gpt-6-astra"].apiUltrafastMultiplier,6);
assert.equal(catalog.rules["gpt-6-astra"].codexUltrafastMultiplier,6);
assert.equal(catalog.rules["gpt-6-astra"].codexUltrafastSubscriptionMultiplier,8);
assert.equal(catalog.rules["gpt-6.1-sol"].apiUltrafastMultiplier,6);
assert.equal(catalog.rules["gpt-5.6-sol"].apiUltrafastMultiplier,undefined);
assert.equal(catalog.rules["gpt-6.1-sol"].cacheWriteUsdPerMillion,2.5);
assert.equal(catalog.rules["gpt-6.1-sol"].apiBatchMultiplier,.5);
assert.equal(catalog.rules["gpt-6.1-sol"].apiFlexMultiplier,.5);
assert.equal(catalog.rules["gpt-6.1-sol"].euFastAvailable,true);
assert.deepEqual(catalog.rules["gpt-6-luna"].euDataResidencyServiceTiers,["standard","flex","batch","fast"]);
assert.equal(estimateApiCostUsd("gpt-6.1-sol",{...sample,cachedInput:1000000,output:0}),.1,"全缓存按新模型 5% 费率");
assert.equal(estimateCodexCredits("gpt-6.1-sol",{...sample,cachedInput:1000000,output:0}),2.5);

const september30 = PRICING_CATALOG_HISTORY.find(c=>c.catalogVersion==="2026-09-30");
for(const [model,rate] of Object.entries(september30.rates)) assert.deepEqual(model === "gpt-5.6-sol" ? november25.rates[model] : catalog.rates[model],rate);
assert.equal(september30.rates["gpt-rosalind-research"],undefined);
assert.equal(september30.pending.find(p=>p.modelId==="gpt-rosalind-research").status,"future","旧目录审计状态不改写");
assert.equal(catalog.rules["gpt-rosalind-research"].codexEffectiveFrom,null,"API 生效日不套用到 credits");
assert.equal(estimateApiCostUsd("gpt-rosalind-research",{...sample,input:1000000,cachedInput:1000000,output:0}),.5);
assert.equal(estimateCodexCredits("gpt-rosalind-research",{...sample,input:1000000,cachedInput:1000000,output:0}),12.5);

const october8 = PRICING_CATALOG_HISTORY.find(c=>c.catalogVersion==="2026-10-08");
for(const [model,rate] of Object.entries(october8.rates)) assert.deepEqual(model === "gpt-5.6-sol" ? november25.rates[model] : catalog.rates[model],rate,"既有模型金额保持");
assert.deepEqual(catalog.aliases,october8.aliases,"弃用公告不能擅自迁移别名");
assert.ok(october8.pending.some(p=>p.modelId==="gpt-6.1-sol" && p.dimension==="ultrafast"));
assert.equal(october8.rules["gpt-6.1-sol"].euFastAvailable,false);
assert.equal(catalog.pending.some(p=>p.modelId==="gpt-6.1-sol" && p.dimension==="ultrafast"),false);
const sol = catalog.rules["gpt-6.1-sol"];
assert.equal(sol.codexUltrafastMultiplier,6);
assert.equal(sol.codexUltrafastSubscriptionMultiplier,8);
assert.deepEqual(sol.ultrafastProcessingRegions,["us","eu","global"]);
assert.equal(sol.apiUltrafastEffectiveFrom,null,"可用日期不等于完整价格历史");
assert.ok(Math.abs(estimateApiCostUsd("gpt-6.1-sol",sample)-1.48)<1e-10,"未知档位不能自动乘 Ultrafast");
assert.equal(estimateCodexCredits("gpt-6.1-sol",sample),37,"订阅8倍不能应用到标准credits");
assert.ok(Math.abs(estimateApiCostUsd("gpt-6.1-sol",sample)*sol.apiUltrafastMultiplier-8.88)<1e-10);
assert.equal(estimateCodexCredits("gpt-6.1-sol",sample)*sol.codexUltrafastMultiplier,222);

const october9 = PRICING_CATALOG_HISTORY.find(c=>c.catalogVersion==="2026-10-09");
for(const [model,rate] of Object.entries(october9.rates)) assert.deepEqual(model === "gpt-5.6-sol" ? november25.rates[model] : catalog.rates[model],rate,"既有模型金额保持");
assert.deepEqual(catalog.aliases,october9.aliases);
assert.equal(october9.billingRules.apiCacheWriteLifetimes,undefined,"旧目录不能补写新规则");
for(const [model,rate]of Object.entries({"gpt-6-astra":25,"gpt-6.1-sol":5,"gpt-6-sol":5,"gpt-6-luna":.25,"gpt-5.6-sol":12.5,"gpt-5.6-terra":5,"gpt-5.6-luna":.5,"gpt-5.6-cyber":31.25})){
 assert.equal(catalog.rules[model].cacheWrite12hUsdPerMillion,rate,model);
 assert.equal(catalog.rules[model].cacheWriteUsdPerMillion,model === "gpt-5.6-sol" ? 6.25 : october9.rules[model].cacheWriteUsdPerMillion,"原字段仍为默认30m");
 assert.equal(october9.rules[model].cacheWrite12hUsdPerMillion,undefined);
}
const ttl=catalog.billingRules.apiCacheWriteLifetimes;
assert.equal(ttl.defaultTtl,"30m");
assert.equal(ttl.availableFrom,"2026-10-20");
assert.equal(ttl.effectiveFrom,null,"公告可用日不是完整历史价格生效时间");
assert.equal(catalog.rules["gpt-rosalind-research"].cacheWrite12hUsdPerMillion,undefined);
assert.equal(catalog.rules["gpt-5.5"].cacheWrite12hUsdPerMillion,undefined);
assert.equal(resolvePricingRate("gpt-rosalind-discovery-pro"),null);
assert.equal(catalog.rules["gpt-5.6-cyber"].cacheWrite12hPricesByTier.standard.longContextUsdPerMillion,null);
assert.equal(catalog.rules["gpt-5.6-cyber"].cacheWrite12hPricesByTier.fast,undefined);
assert.deepEqual(sol.cacheWrite12hPricesByTier.ultrafast,{shortContextUsdPerMillion:30,longContextUsdPerMillion:60});
assert.deepEqual(sol.cacheWrite12hPricesByTier.fast,{shortContextUsdPerMillion:10,longContextUsdPerMillion:20});
// 官方混合时长样例：12000总输入=1000普通+4000读取+3000写30m+4000写12h；写入替代普通输入。
const mixed=(1000*2+4000*.1+3000*sol.cacheWriteUsdPerMillion+4000*sol.cacheWrite12hUsdPerMillion)/1e6;
assert.ok(Math.abs(mixed-.0299)<1e-12);
assert.equal((2000*sol.cacheWrite12hUsdPerMillion+3000*sol.cacheWriteUsdPerMillion)/1e6,.0175,"12h 2000后30m 5000，重叠不重复计价");
assert.equal(5000*sol.cacheWrite12hUsdPerMillion/1e6,.025,"后续12h覆盖完整前缀，不能再加30m");
assert.equal((2000*.1+3000*sol.cacheWriteUsdPerMillion)/1e6,.0077,"有效12h部分按读取，剩余按30m写入");
assert.ok(Math.abs(estimateApiCostUsd("gpt-6.1-sol",sample)-1.48)<1e-10);
assert.equal(estimateCodexCredits("gpt-6.1-sol",sample),37);
console.log("12h缓存规则回归通过：显式价格、混合与重叠样例、历史边界、旧快照不改写。");

const october21 = PRICING_CATALOG_HISTORY.find(c=>c.catalogVersion==="2026-10-21");
for(const [model,rate] of Object.entries(october21.rates)) assert.deepEqual(model === "gpt-5.6-sol" ? november25.rates[model] : catalog.rates[model],rate,"既有模型金额保持");
assert.deepEqual(catalog.aliases,october21.aliases);
assert.deepEqual(catalog.rules["gpt-6-sol"].euDataResidencyServiceTiers,["standard","flex","batch"]);
assert.equal(catalog.rules["gpt-6-sol"].euFastAvailable,false);
assert.equal(catalog.rules["gpt-6-sol"].euFastEffectiveFrom,null);
assert.deepEqual(october21.rules["gpt-6-sol"].euDataResidencyServiceTiers,["standard","flex","batch","fast"],"旧快照保留当时地区规则");
assert.equal(catalog.rules["gpt-6-sol"].apiFastMultiplier,2,"EU限制不取消其他地区Fast费率");
assert.ok(Math.abs(estimateApiCostUsd("gpt-6-sol",sample)-1.56)<1e-10);
assert.equal(estimateCodexCredits("gpt-6-sol",sample),39);
console.log("EU Fast 规则回归通过：精确模型、地区范围、旧快照与标准估值保持。");

const october24 = PRICING_CATALOG_HISTORY.find(c=>c.catalogVersion==="2026-10-24");
assert.equal(october24.rates["gpt-6.1-terra"],undefined);
for(const [model,rate] of Object.entries(october24.rates)) assert.deepEqual(model === "gpt-5.6-sol" ? november25.rates[model] : catalog.rates[model],rate);
assert.deepEqual(catalog.aliases,october24.aliases);
assert.equal(estimateApiCostUsd("gpt-6.1-terra",{...sample,cachedInput:1000000,output:0}),.05);
assert.equal(estimateCodexCredits("gpt-6.1-terra",{...sample,cachedInput:1000000,output:0}),1.25);
const terra=catalog.rules["gpt-6.1-terra"];
assert.equal(terra.apiFastMultiplier,2); assert.equal(terra.codexFastMultiplier,2);
assert.equal(terra.codexFastSubscriptionMultiplier,2.5);
assert.equal(terra.cacheWriteUsdPerMillion,1.25); assert.equal(terra.cacheWrite12hUsdPerMillion,2.5);
assert.deepEqual(terra.cacheWrite12hPricesByTier.fast,{shortContextUsdPerMillion:5,longContextUsdPerMillion:10});
assert.equal(terra.longContext.threshold,272000); assert.equal(terra.longContext.scope,"request");
assert.equal(terra.apiEffectiveFrom,null); assert.equal(terra.codexEffectiveFrom,null);
assert.equal(terra.apiUltrafastMultiplier,null);
console.log("Terra 回归通过：独立模型、缓存读写与档位、旧目录及未知历史边界。");

const october27 = PRICING_CATALOG_HISTORY.find(c => c.catalogVersion === "2026-10-27");
for (const [model, rate] of Object.entries(october27.rates)) assert.deepEqual(model === "gpt-5.6-sol" ? november25.rates[model] : catalog.rates[model], rate);
assert.deepEqual(catalog.aliases, october27.aliases);
assert.equal(october27.rules["gpt-6.1-sol"].codexSubscriptionLongContext, undefined, "旧规则快照不改写");
assert.deepEqual(catalog.rules["gpt-6.1-sol"].longContext, october27.rules["gpt-6.1-sol"].longContext, "API >272K 加价保持");
assert.deepEqual(catalog.rules["gpt-6.1-sol"].codexSubscriptionLongContext, {
  billingBasis: "included-subscription-usage", surfaces: ["codex", "chatgpt-work"],
  surcharge: "none", verifiedAt: "2026-10-29", effectiveFrom: null,
  application: "audit-only-not-a-subscription-token-price"
});
assert.equal(catalog.rules["gpt-6.1-sol"].codexDefaultContextWindowTokens, 500000);
assert.equal(catalog.rules["gpt-6.1-sol"].longContext.inputMultiplier, 2);
assert.equal(catalog.rules["gpt-6.1-sol"].longContext.cacheMultiplier, 2);
assert.equal(catalog.rules["gpt-6.1-sol"].longContext.outputMultiplier, 1.5);
for (const [model, rule] of Object.entries(PRICING_CATALOG_HISTORY.find(c=>c.catalogVersion==="2026-10-29").rules)) {
  if (model !== "gpt-6.1-sol") assert.deepEqual(rule, october27.rules[model], "不能将套餐豁免推广到其他模型");
}
assert.equal(await new DashboardService({}, {read: async () => ({...cache, pricingCatalogVersion: "2026-10-27"})}).getCachedSnapshot(), null, "旧目录仪表盘重新生成");
console.log("套餐长上下文规则通过：明确计费基础、API 规则保留、500K 默认窗口与 272K 阈值分离、费率及历史语义不变。");

const october29 = PRICING_CATALOG_HISTORY.find(c => c.catalogVersion === "2026-10-29");
const promotion = catalog.rules["gpt-5.6-sol"].promotion;
assert.equal(promotion.api.untilDate, "2026-11-30");
assert.equal(promotion.api.expiresAt, null, "日期没有时区或精确截止时刻");
assert.equal(november25.rules["gpt-5.6-sol"].promotion.api.successorRates, null);
assert.deepEqual(promotion.api.successorRates, {input: 5, cachedInput: .5, output: 30});
assert.equal(promotion.api.successorObservedAt, "2026-12-02");
assert.equal(promotion.api.successorEffectiveFrom, null);
assert.equal(promotion.codexCredits.atLeastThrough, "2026-11-21");
assert.equal(promotion.apiFastGuide.atLeastThrough, "2026-11-21");
assert.deepEqual(october29.rules["gpt-5.6-sol"].promotion, {atLeastThrough:"2026-11-21", expiresAt:null});
for (const [model, rate] of Object.entries(october29.rates)) assert.deepEqual(model === "gpt-5.6-sol" ? november25.rates[model] : catalog.rates[model], rate);
assert.deepEqual(catalog.aliases, october29.aliases);
assert.equal(await new DashboardService({}, {read: async () => ({...cache, pricingCatalogVersion: october29.catalogVersion})}).getCachedSnapshot(), null);

const november5 = PRICING_CATALOG_HISTORY.find(c => c.catalogVersion === "2026-11-05");
const regional = catalog.rules["gpt-6-luna"].regionalStandardProcessing;
assert.deepEqual(regional.regions, ["AU", "IN", "JP"]);
assert.deepEqual(regional.serviceTiers, ["standard"]);
const november11 = PRICING_CATALOG_HISTORY.find(c => c.catalogVersion === "2026-11-11");
assert.equal(november11.rules["gpt-6-luna"].regionalStandardProcessing.requiredRetention, "zero-data-retention");
assert.equal(regional.requiredRetention, undefined);
assert.deepEqual(regional.additionalAccessRequirementByRegion, {AU: "none-listed", IN: "none-listed", JP: "none-listed"});
const november14 = PRICING_CATALOG_HISTORY.find(c => c.catalogVersion === "2026-11-14");
assert.equal(november14.rules["gpt-6-luna"].regionalStandardProcessing.additionalAccessRequirementByRegion.IN, "contact-sales");
for (const [model, rate] of Object.entries(november14.rates)) assert.deepEqual(model === "gpt-5.6-sol" ? november25.rates[model] : catalog.rates[model], rate);
assert.equal(await new DashboardService({}, {read: async () => ({...cache, pricingCatalogVersion: november14.catalogVersion})}).getCachedSnapshot(), null);
assert.equal(regional.imageInputRequiresApproval, true);
for (const [model, rate] of Object.entries(november11.rates)) assert.deepEqual(model === "gpt-5.6-sol" ? november25.rates[model] : catalog.rates[model], rate);
assert.equal(await new DashboardService({}, {read: async () => ({...cache, pricingCatalogVersion: november11.catalogVersion})}).getCachedSnapshot(), null);
assert.deepEqual(regional.endpoints, ["/v1/responses", "/v1/chat/completions"]);
assert.equal(regional.hostedTools, false);
assert.equal(regional.effectiveFrom, null);
assert.equal(november5.rules["gpt-6-luna"].regionalStandardProcessing, undefined);
for (const [model, rate] of Object.entries(november5.rates)) assert.deepEqual(model === "gpt-5.6-sol" ? november25.rates[model] : catalog.rates[model], rate);
assert.deepEqual(catalog.aliases, november5.aliases);
for (const [id, [input, cachedInput, output]] of Object.entries({
  "gpt-5.5": [
    12.5,
    1.25,
    75
  ],
  "gpt-5.4": [
    5,
    0.5,
    30
  ],
  "gpt-5.4-mini": [
    1.5,
    0.15,
    9
  ],
  "gpt-5.2": [
    3.5,
    0.35,
    28
  ],
  "gpt-5.1": [
    2.5,
    0.25,
    20
  ],
  "gpt-5": [
    2.5,
    0.25,
    20
  ],
  "gpt-5.3-codex": [
    3.5,
    0.35,
    28
  ]
})) {
  assert.deepEqual(catalog.rules[id].apiFastShortContextUsdPerMillion, {input, cachedInput, output});
  assert.equal(november5.rules[id]?.apiFastShortContextUsdPerMillion, undefined);
}
assert.equal(catalog.rules["gpt-5.2-codex"]?.apiFastShortContextUsdPerMillion, undefined);
assert.equal(await new DashboardService({}, {read: async () => ({...cache, pricingCatalogVersion: november5.catalogVersion})}).getCachedSnapshot(), null);

const november17 = PRICING_CATALOG_HISTORY.find(c => c.catalogVersion === "2026-11-17");
for (const [model, usd, credits, cached, write30m, write12h] of [
  ["gpt-6.2-astra", 5.92, 148, .4, 10, 20],
  ["gpt-6.2-sol", 1.48, 37, .1, 2.5, 5]
]) {
  assert.ok(Math.abs(estimateApiCostUsd(model, sample) - usd) < 1e-10);
  assert.ok(Math.abs(estimateCodexCredits(model, sample) - credits) < 1e-10);
  assert.equal(estimateApiCostUsd(model, {...sample, cachedInput: 1000000, output: 0}), cached);
  assert.equal(november17.rates[model], undefined);
  assert.equal(resolvePricingRate(model + "-pro"), null);
  assert.equal(resolvePricingRate(model + "-mini"), null);
  const rule = catalog.rules[model];
  assert.equal(rule.cacheWriteUsdPerMillion, write30m);
  assert.equal(rule.cacheWrite12hUsdPerMillion, write12h);
  assert.equal(rule.apiFlexMultiplier, null);
  assert.equal(rule.apiFastMultiplier, 2);
  assert.equal(rule.codexFastSubscriptionMultiplier, 2);
  assert.equal(rule.apiUltrafastMultiplier, 3);
  assert.equal(rule.codexUltrafastMultiplier, 3);
  assert.equal(rule.codexUltrafastSubscriptionMultiplier, 6);
  assert.equal(rule.ultrafastPromotion.successor.fromDate, "2027-03-01");
  assert.equal(rule.ultrafastPromotion.successor.apiMultiplier, 6);
  assert.equal(rule.ultrafastPromotion.timeZone, "America/Los_Angeles");
  assert.equal(rule.apiEffectiveFrom, null);
  assert.equal(rule.codexEffectiveFrom, null);
  assert.equal(rule.longContext.threshold, 272000);
  assert.equal(rule.longContext.scope, "request");
  assert.equal(rule.cacheWrite12hPricesByTier.ultrafast.shortContextUsdPerMillion, write12h * 3);
  assert.equal(rule.cacheWrite12hPricesByTier.ultrafast.longContextUsdPerMillion, write12h * 6);
  assert.equal(rule.apiTopLevelInstructions.chargeMode, "uncached-input-every-request");
}
assert.equal(resolvePricingRate("gpt-6.2"), null);
assert.equal(resolvePricingRate("gpt-6.2-astra-healthcare"), null);
for (const model of ["gpt-6.2-astra", "gpt-6.2-sol", "gpt-6.1-terra", "gpt-6-luna"]) {
  const rule = catalog.rules[model].apiBackgroundCompletionWindows;
  assert.deepEqual(rule.multipliers, {"2h": .7, "8h": .6});
  assert.equal(rule.defaultWindowMultiplier, 1);
  assert.deepEqual(rule.serviceTiers, ["default", "auto-when-standard"]);
  assert.equal(rule.ordinaryStandardCanReuseDiscountedCache, false);
  assert.equal(november17.rules[model]?.apiBackgroundCompletionWindows, undefined);
}
assert.equal(catalog.rules["gpt-6.1-sol"].apiBackgroundCompletionWindows, undefined);
assert.equal(await new DashboardService({}, {read: async () => ({...cache, pricingCatalogVersion: "2026-11-17"})}).getCachedSnapshot(), null);
console.log("GPT-6.2 新型号、分档促销、后台窗口、未知变体、旧快照及缓存回归通过。");

const november18 = PRICING_CATALOG_HISTORY.find(c => c.catalogVersion === "2026-11-18");
for (const [id, rate] of Object.entries(november18.rates)) assert.deepEqual(id === "gpt-5.6-sol" ? november25.rates[id] : catalog.rates[id], rate, id);
assert.deepEqual(catalog.aliases, november18.aliases);
for (const [id, usd, credits] of [
  ["gpt-6-rosalind", 7.8, 195],
  ["gpt-rosalind-discovery", 3.9, 97.5],
  ["gpt-6-cyber", 15.6, 390],
  ["gpt-6-astra-law", 7.8, 195],
  ["gpt-6.2-astra-law", 5.92, 148]
]) {
  assert.equal(november18.rates[id], undefined);
  assert.ok(Math.abs(estimateApiCostUsd(id, sample) - usd) < 1e-10, id);
  assert.equal(estimateCodexCredits(id, sample), credits, id);
  assert.equal(catalog.rules[id].apiEffectiveFrom, null);
  assert.equal(catalog.rules[id].codexEffectiveFrom, null);
}
assert.equal(catalog.rules["gpt-6-cyber"].longContext.threshold, 272000);
assert.equal(december2.rules["gpt-6-cyber"].apiStandardLongContextUsdPerMillion.cacheWrite12h, null);
assert.equal(catalog.rules["gpt-6-rosalind"].promotion.codexCredits.successorRates, null);
assert.equal(await new DashboardService({}, {read: async () => ({...cache, pricingCatalogVersion: "2026-11-18"})}).getCachedSnapshot(), null);
console.log("专用型号标准估值、未知字段、历史快照与旧仪表盘缓存回归通过。");

const solId = "gpt-5.6-sol";
const oldSolRate = november25.rates[solId];
assert.deepEqual(oldSolRate, {
  inputUsdPerMillion: 4, cachedInputUsdPerMillion: .4, outputUsdPerMillion: 20,
  inputCreditsPerMillion: 100, cachedInputCreditsPerMillion: 10, outputCreditsPerMillion: 500
});
assert.deepEqual(december2.rates[solId], {
  ...oldSolRate, inputUsdPerMillion: 5, cachedInputUsdPerMillion: .5, outputUsdPerMillion: 30
});
const solRule = catalog.rules[solId];
assert.equal(november25.rules[solId].cacheWriteUsdPerMillion, 5);
assert.equal(november25.rules[solId].cacheWrite12hUsdPerMillion, 10);
assert.deepEqual(solRule.longContext, november25.rules[solId].longContext);
for (const [tier, multiplier, short12h, long12h] of [
  ["standard", 1, 12.5, 25], ["batch", .5, 6.25, 12.5],
  ["flex", .5, 6.25, 12.5], ["fast", 2, 25, 50]
]) {
  assert.deepEqual(solRule.cacheWrite12hPricesByTier[tier], {
    shortContextUsdPerMillion: short12h, longContextUsdPerMillion: long12h
  });
  assert.equal(solRule.cacheWrite12hUsdPerMillion * multiplier, short12h);
}
assert.equal(solRule.apiFastMultiplier, 2);
assert.equal(solRule.apiBatchMultiplier, .5);
assert.equal(solRule.apiFlexMultiplier, .5);
assert.deepEqual(catalog.aliases, november25.aliases);
for (const [model, rate] of Object.entries(november25.rates)) {
  if (model !== solId) assert.deepEqual(catalog.rates[model], rate, model);
}
for (const [model, rule] of Object.entries(november25.rules)) {
  if (model !== solId) assert.deepEqual(december2.rules[model], rule, model);
}
const {businessFastPromotion, ...priorBillingRules} = catalog.billingRules;
assert.deepEqual(priorBillingRules, november25.billingRules);
assert.deepEqual(businessFastPromotion, {
  plan: "chatgpt-business", seats: ["standard", "premium"], surfaces: ["codex", "chatgpt-work"],
  billingBasis: ["included-usage", "workspace-credits"], supportedModelsOnly: true, multiplier: 1,
  untilDate: "2026-12-31", expiresAt: null, effectiveFrom: null, application: "audit-only"
});
assert.equal(await new DashboardService({}, {
  read: async () => ({...cache, pricingCatalogVersion: november25.catalogVersion})
}).getCachedSnapshot(), null);
console.log("GPT-5.6 Sol 促销后报价、Business Fast 优惠范围、旧快照与缓存版本回归通过。");

assert.deepEqual(december3.rates, december2.rates);
assert.deepEqual(catalog.aliases, december2.aliases);
assert.deepEqual(catalog.pending, december2.pending);
assert.deepEqual(catalog.billingRules, december2.billingRules);
assert.deepEqual(catalog.rules["gpt-6-cyber"], {
  ...december2.rules["gpt-6-cyber"],
  apiStandardLongContextUsdPerMillion: {input: 40, cachedInput: 4, output: 150, cacheWrite30m: 50, cacheWrite12h: 100}
});
const {workspaceStandardPricing, ...priorSolRules} = december3.rules[solId];
assert.deepEqual(priorSolRules, december2.rules[solId]);
assert.deepEqual(workspaceStandardPricing, {
  appliesToAliases: ["gpt-daybreak-blue-latest"],
  surfaces: ["codex", "chatgpt-work"],
  workspaceCreditsPerMillion: {
    plans: ["business", "enterprise", "edu"], billingBasis: "token-based-workspace-credits", input: 125, cachedInput: 12.5, output: 750
  },
  enterpriseUsdPerMillion: {
    plans: ["enterprise"], billingBasis: "token-based-enterprise-usd", input: 5, cachedInput: .5, output: 30
  },
  publishedCodexCreditsPerMillion: {input: 100, cachedInput: 10, output: 500},
  effectiveFrom: null, verifiedAt: "2026-12-03", application: "audit-only-workspace-rate-card"
});
for (const [model, rules] of Object.entries(december2.rules)) {
  if (model !== solId && model !== "gpt-6-cyber") assert.deepEqual(december3.rules[model], rules, model);
}
assert.equal(await new DashboardService({}, {
  read: async () => ({...cache, pricingCatalogVersion: december2.catalogVersion})
}).getCachedSnapshot(), null, "旧仪表盘快照需刷新价格目录标记");
console.log("工作区价卡、Cyber 长上下文缓存写价及旧快照回归通过。");

const december4 = PRICING_CATALOG_HISTORY.find(entry => entry.catalogVersion === "2026-12-04");
const newSolCredits = {input: 125, cachedInput: 12.5, output: 750};
assert.deepEqual(december4.rates, {
  ...december3.rates,
  [solId]: {...december3.rates[solId], inputCreditsPerMillion: 125, cachedInputCreditsPerMillion: 12.5, outputCreditsPerMillion: 750}
});
assert.deepEqual(december4.rules[solId].promotion.codexCredits, {
  atLeastThrough: "2026-11-21", billingBasis: "purchased-credits", status: "ended", expiresAt: null,
  successorEffectiveFrom: null, successorObservedAt: "2026-12-04", successorRates: newSolCredits
});
assert.deepEqual(december4.rules[solId].workspaceStandardPricing, {
  ...workspaceStandardPricing, verifiedAt: "2026-12-04", publishedCodexCreditsPerMillion: newSolCredits
});
for (const [model, replacementModel, exception] of [
  [solId, "gpt-6.2-sol", "daybreak-blue"],
  ["gpt-5.6-terra", "gpt-6.1-terra", "uae-inference-residency"]
]) {
  const {codexPickerRetirement, promotion, workspaceStandardPricing, ...currentRules} = december4.rules[model];
  const {promotion: priorPromotion, workspaceStandardPricing: priorWorkspace, ...previousRules} = december3.rules[model];
  assert.deepEqual(currentRules, previousRules);
  assert.deepEqual(codexPickerRetirement, {
    pickerRemovalDate: "2026-12-02", affectedUsers: "most-users", threadMigrationFrom: "2026-12-23",
    replacementModel, exception, application: "audit-only"
  });
  if (model === solId) assert.deepEqual(promotion.api, priorPromotion.api);
  else assert.equal(workspaceStandardPricing, priorWorkspace);
  assert.equal(december3.rules[model].codexPickerRetirement, undefined);
}
for (const [model, rule] of Object.entries(december3.rules)) {
  if (model !== solId && model !== "gpt-5.6-terra") assert.deepEqual(december4.rules[model], rule, model);
}
assert.equal(resolvePricingRate("gpt-daybreak-blue-latest"), resolvePricingRate(solId));
assert.equal(december4.effectiveFrom, null);
assert.equal(await new DashboardService({}, {
  read: async () => ({...cache, pricingCatalogVersion: december3.catalogVersion})
}).getCachedSnapshot(), null, "旧仪表盘快照需重估 credits");
console.log("公开 credits 调整、历史促销、确切模型归属与旧缓存重估回归通过。");

const astra63 = "gpt-6.3-astra";
assert.equal(december4.rates[astra63], undefined);
assert.equal(estimateApiCostUsd(astra63, sample), 5.92);
assert.equal(estimateCodexCredits(astra63, sample), 148);
assert.equal(resolvePricingRate("gpt-6.3-astra-healthcare"), null);
assert.equal(resolvePricingRate("gpt-6.3"), null);
assert.equal(catalog.rules[astra63].apiEffectiveFrom, null);
assert.equal(catalog.rules[astra63].codexEffectiveFrom, null);
assert.equal(catalog.rules[astra63].longContext.threshold, 272000);
assert.equal(catalog.rules[astra63].cacheWrite12hPricesByTier.fast.longContextUsdPerMillion, 80);
assert.equal(catalog.rules[astra63].apiFlexAvailable, false);
assert.equal(catalog.rules[astra63].apiUltrafastAvailable, false);
assert.equal(await new DashboardService({}, {read:async()=>({...cache,pricingCatalogVersion:"2026-12-04"})}).getCachedSnapshot(),null);

assert.deepEqual(Object.fromEntries(Object.entries(catalog.rates).filter(([id]) => id !== astra63)), december4.rates);
assert.deepEqual(catalog.aliases, december4.aliases);
assert.deepEqual(catalog.rules[astra63].apiBackgroundCompletionWindows.multipliers, {"2h":.7,"8h":.6});
const {priceEstimation} = require("../dist-electron/main/quotaEstimationPricing.js");
const astraObservedAt = "2026-12-12T09:42:18Z";
assert.equal(priceEstimation(astra63,sample,astraObservedAt,PRICING_CATALOG_VERSION,"snapshot"),5.92);
assert.equal(priceEstimation(astra63,sample,astraObservedAt,"2026-12-04","snapshot"),null);
assert.equal(priceEstimation(astra63,sample,astraObservedAt,PRICING_CATALOG_VERSION,"historical"),null);
console.log("GPT-6.3 Astra 定价、派生缓存、上下文规则和历史回归通过。");

const currentCatalog = PRICING_CATALOG_HISTORY.at(-1);
const cyber62 = "gpt-6.2-cyber";
const law63 = "gpt-6.3-astra-law";
assert.equal(currentCatalog.catalogVersion, PRICING_CATALOG_VERSION);
assert.equal(currentCatalog.effectiveFrom, null);
assert.deepEqual(Object.fromEntries(Object.entries(currentCatalog.rates).filter(([id]) => id !== cyber62)), catalog.rates);
assert.deepEqual(Object.fromEntries(Object.entries(currentCatalog.rules).filter(([id]) => id !== cyber62)), catalog.rules);
assert.deepEqual(currentCatalog.aliases, catalog.aliases);
assert.deepEqual(currentCatalog.billingRules, catalog.billingRules);
assert.equal(resolvePricingRate("gpt-daybreak-red-latest"), resolvePricingRate("gpt-5.6-cyber"));
assert.equal(resolvePricingRate(law63), null);
assert.equal(currentCatalog.pending.find(item => item.modelId === law63).application, "audit-only");
assert.equal(estimateApiCostUsd(cyber62, sample), 29.6);
assert.equal(estimateCodexCredits(cyber62, sample), 740);
assert.equal(estimateApiCostUsd(cyber62, {...sample, cachedInput:1000000, output:0}), 2);
assert.equal(estimateCodexCredits(cyber62, {...sample, cachedInput:1000000, output:0}), 50);
const cyberRule = currentCatalog.rules[cyber62];
assert.equal(cyberRule.apiEffectiveFrom, null);
assert.equal(cyberRule.codexEffectiveFrom, null);
assert.equal(cyberRule.longContext.threshold, 272000);
assert.deepEqual(cyberRule.apiStandardLongContextUsdPerMillion,{input:80,cachedInput:4,output:300,cacheWrite30m:100,cacheWrite12h:200});
assert.equal(cyberRule.codexFastAvailable, false);
assert.equal(cyberRule.codexUltrafastAvailable, false);
for (const source of currentCatalog.sources) assert.equal(source.evidenceHash,createHash("sha256").update(source.evidence).digest("hex"));
const cyberObservedAt = "2026-12-22T09:54:50Z";
assert.equal(priceEstimation(cyber62,sample,cyberObservedAt,PRICING_CATALOG_VERSION,"snapshot"),29.6);
assert.equal(priceEstimation(cyber62,sample,cyberObservedAt,catalog.catalogVersion,"snapshot"),null);
assert.equal(priceEstimation(cyber62,sample,cyberObservedAt,PRICING_CATALOG_VERSION,"historical"),null);
assert.equal(await new DashboardService({}, {read:async()=>({...cache,pricingCatalogVersion:catalog.catalogVersion})}).getCachedSnapshot(),null);
console.log("GPT-6.2 Cyber 费率、旧别名、历史快照和估值缓存回归通过。");

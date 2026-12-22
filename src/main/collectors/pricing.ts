import type { PricingHistorySnapshot } from "../../shared/modelPricingHistory";
import type { TokenBreakdown } from "../../shared/contracts";
import catalog from "./pricing-catalogs/2026-12-22.json";
import december12Catalog from "./pricing-catalogs/2026-12-12.json";
import december4Catalog from "./pricing-catalogs/2026-12-04.json";
import december3Catalog from "./pricing-catalogs/2026-12-03.json";
import december2Catalog from "./pricing-catalogs/2026-12-02.json";
import november25Catalog from "./pricing-catalogs/2026-11-25.json";
import november18Catalog from "./pricing-catalogs/2026-11-18.json";
import november17Catalog from "./pricing-catalogs/2026-11-17.json";
import november14Catalog from "./pricing-catalogs/2026-11-14.json";
import november11Catalog from "./pricing-catalogs/2026-11-11.json";
import november5Catalog from "./pricing-catalogs/2026-11-05.json";
import october29Catalog from "./pricing-catalogs/2026-10-29.json";
import october27Catalog from "./pricing-catalogs/2026-10-27.json";
import october24Catalog from "./pricing-catalogs/2026-10-24.json";
import october21Catalog from "./pricing-catalogs/2026-10-21.json";
import october9Catalog from "./pricing-catalogs/2026-10-09.json";
import october8Catalog from "./pricing-catalogs/2026-10-08.json";
import september30Catalog from "./pricing-catalogs/2026-09-30.json";
import solCatalog from "./pricing-catalogs/2026-09-23.json";
import septemberCatalog from "./pricing-catalogs/2026-09-19.json";
import previousCatalog from "./pricing-catalogs/2026-09-17.json";

export interface PricingRate {
  inputUsdPerMillion: number;
  cachedInputUsdPerMillion: number;
  outputUsdPerMillion: number;
  inputCreditsPerMillion: number | null;
  cachedInputCreditsPerMillion: number | null;
  outputCreditsPerMillion: number | null;
}

const RATE_TABLE: Record<string, PricingRate> = catalog.rates;
const ALIASES: Record<string, string> = catalog.aliases;
export const PRICING_CATALOG_VERSION = catalog.catalogVersion;
// 随应用保留旧快照供审计；当前界面仅按当前快照重估。
export const PRICING_CATALOG_HISTORY = [previousCatalog, septemberCatalog, solCatalog, september30Catalog, october8Catalog, october9Catalog, october21Catalog, october24Catalog, october27Catalog, october29Catalog, november5Catalog, november11Catalog, november14Catalog, november17Catalog, november18Catalog, november25Catalog, december2Catalog, december3Catalog, december4Catalog, december12Catalog, catalog] as const;

export function pricingHistorySnapshots(): PricingHistorySnapshot[] {
  return PRICING_CATALOG_HISTORY.map(catalog => ({
    date: catalog.catalogVersion,
    rates: catalog.rates,
    rules: "rules" in catalog ? catalog.rules : {},
    aliases: "aliases" in catalog ? catalog.aliases : {},
    billingRules: "billingRules" in catalog ? catalog.billingRules : {},
    pending: "pending" in catalog ? catalog.pending : []
  }));
}

export const API_RATE_SOURCE =
  "OpenAI API 标准短上下文价快照重估（developers.openai.com/api/docs/pricing；2026-12-22；不含缓存写入、长上下文、服务档位与地区调整；非历史账单）";
export const CODEX_RATE_SOURCE =
  "OpenAI Codex 标准 credits 快照重估（learn.chatgpt.com/docs/pricing 和企业价卡；2026-12-22；旧模型保留各自已核实的历史 rate card；非套餐实付）";

function normalizeModel(model: string): string {
  return model.trim().toLowerCase().replace(/\s+/g, "-");
}

export function resolvePricingRate(model: string): PricingRate | null {
  const name = normalizeModel(model);
  const normalized = Object.hasOwn(ALIASES, name) ? ALIASES[name] : name;
  if (Object.hasOwn(RATE_TABLE, normalized)) {
    return RATE_TABLE[normalized];
  }

  // 只接受已知模型的日期快照，避免新型号、mini 或 pro 被套用到其他模型。
  const baseModel = normalized.replace(/-\d{4}-\d{2}-\d{2}$/, "");
  return Object.hasOwn(RATE_TABLE, baseModel) ? RATE_TABLE[baseModel] : null;
}

export function estimateApiCostUsd(
  model: string,
  tokens: TokenBreakdown
): number | null {
  const rate = resolvePricingRate(model);
  if (!rate) {
    return null;
  }

  return (
    (Math.max(0, tokens.input - tokens.cachedInput) / 1_000_000) * rate.inputUsdPerMillion +
    (tokens.cachedInput / 1_000_000) * rate.cachedInputUsdPerMillion +
    (tokens.output / 1_000_000) * rate.outputUsdPerMillion
  );
}

export function estimateCodexCredits(
  model: string,
  tokens: TokenBreakdown
): number | null {
  const rate = resolvePricingRate(model);
  if (
    !rate ||
    rate.inputCreditsPerMillion === null ||
    rate.cachedInputCreditsPerMillion === null ||
    rate.outputCreditsPerMillion === null
  ) {
    return null;
  }

  return (
    (Math.max(0, tokens.input - tokens.cachedInput) / 1_000_000) * rate.inputCreditsPerMillion +
    (tokens.cachedInput / 1_000_000) * rate.cachedInputCreditsPerMillion +
    (tokens.output / 1_000_000) * rate.outputCreditsPerMillion
  );
}

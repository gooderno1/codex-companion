import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";

import type { SourceStatus, TokenBreakdown } from "../../shared/contracts";
import { walkFiles } from "../utils/fs";
import { subtractDays } from "../utils/time";
import { estimateApiCostUsd, estimateCodexCredits } from "./pricing";
import { emptyTokens, roundTo, sumTokens } from "./metrics";

const CODEX_HISTORY_LOOKBACK_DAYS = 60;
const PRIMARY_CODEX_LIMIT_ID = "codex";
// 缓存包含派生成本；更新定价或成本公式时必须使旧缓存失效。
export const CODEX_SESSION_CACHE_VERSION = 11;

export interface ObservedLimitWindow {
  observedAt?: string;
  usedPercent: number | null;
  windowMinutes: number | null;
  resetsAt: string | null;
}

export interface LatestRateSnapshot {
  observedAt: string;
  primary: ObservedLimitWindow | null;
  secondary: ObservedLimitWindow | null;
  planType: string | null;
  limitId: string | null;
  limitName: string | null;
}

export interface QuotaObservation {
  timestamp: string;
  sessionId: string;
  rateLimits: LatestRateSnapshot;
}

export interface CodexTokenEvent {
  sessionId: string;
  timestamp: string;
  cwd: string | null;
  model: string;
  tokens: TokenBreakdown;
  apiCostUsd: number;
  creditsEstimate: number;
  apiPricingStatus?: "priced" | "unpriced";
  creditPricingStatus?: "priced" | "unpriced";
}

export interface CodexSessionSummary {
  sessionId: string;
  cwd: string | null;
  startedAt: string | null;
  lastEventAt: string | null;
  tokens: TokenBreakdown;
  apiCostUsd: number;
  creditsEstimate: number;
  dominantModel: string;
}

export interface CollectedCodexData {
  codexHome: string;
  sessionFilesScanned: number;
  archivedFilesScanned: number;
  events: CodexTokenEvent[];
  sessions: CodexSessionSummary[];
  latestRateSnapshot: LatestRateSnapshot | null;
  quotaObservations: QuotaObservation[];
  lastObservedAt: string | null;
  sourceStatus: SourceStatus;
  cacheStats: CodexCollectionCacheStats;
  notes: string[];
}

export interface SessionParseResult {
  events: CodexTokenEvent[];
  session: CodexSessionSummary | null;
  latestRateSnapshot: LatestRateSnapshot | null;
  quotaObservations: QuotaObservation[];
}

export interface CodexSessionCacheEntry {
  size: number;
  mtimeMs: number;
  result: SessionParseResult;
}

export interface CodexSessionCache {
  version: typeof CODEX_SESSION_CACHE_VERSION;
  entries: Record<string, CodexSessionCacheEntry>;
}

export interface CodexSessionCacheStoreLike {
  read(): Promise<CodexSessionCache | null>;
  write(cache: CodexSessionCache): Promise<void>;
}

export interface CodexCollectionCacheStats {
  totalFiles: number;
  parsedFiles: number;
  reusedFiles: number;
  prunedFiles: number;
}

interface CollectCodexDataOptions {
  /** 详情按需查询本地全部文件；不改变默认仪表盘扫描范围。 */
  allHistory?: boolean;
  sessionCacheStore?: CodexSessionCacheStoreLike;
  codexHome?: string;
}

interface SessionFileInfo {
  filePath: string;
  size: number;
  mtimeMs: number;
}

function resolveCodexHome(configuredCodexHome?: string): string {
  return path.resolve(
    configuredCodexHome?.trim() || process.env.CODEX_HOME || path.join(os.homedir(), ".codex")
  );
}

function parseTokenBreakdown(payload: Record<string, unknown> | undefined): TokenBreakdown {
  return {
    input: Number(payload?.input_tokens ?? 0),
    cachedInput: Number(payload?.cached_input_tokens ?? 0),
    output: Number(payload?.output_tokens ?? 0),
    reasoningOutput: Number(payload?.reasoning_output_tokens ?? 0),
    total: Number(payload?.total_tokens ?? 0)
  };
}

function diffTokenBreakdown(current: TokenBreakdown, previous: TokenBreakdown): TokenBreakdown {
  return {
    input: Math.max(0, current.input - previous.input),
    cachedInput: Math.max(0, current.cachedInput - previous.cachedInput),
    output: Math.max(0, current.output - previous.output),
    reasoningOutput: Math.max(0, current.reasoningOutput - previous.reasoningOutput),
    total: Math.max(0, current.total - previous.total)
  };
}

function extractApproxDate(filePath: string): Date | null {
  const folderMatch = filePath.match(
    /[\\/]sessions[\\/](\d{4})[\\/](\d{2})[\\/](\d{2})[\\/]/
  );
  if (folderMatch) {
    return new Date(
      Number(folderMatch[1]),
      Number(folderMatch[2]) - 1,
      Number(folderMatch[3]),
      0,
      0,
      0,
      0
    );
  }

  const fileMatch = filePath.match(/rollout-(\d{4})-(\d{2})-(\d{2})T/);
  if (fileMatch) {
    return new Date(
      Number(fileMatch[1]),
      Number(fileMatch[2]) - 1,
      Number(fileMatch[3]),
      0,
      0,
      0,
      0
    );
  }

  return null;
}

function shouldIncludeFile(filePath: string, cutoff: Date): boolean {
  if (!filePath.endsWith(".jsonl")) {
    return false;
  }

  const approximateDate = extractApproxDate(filePath);
  if (!approximateDate) {
    return true;
  }

  return approximateDate >= cutoff;
}

async function readSessionFileInfo(filePath: string): Promise<SessionFileInfo | null> {
  try {
    const fileStat = await stat(filePath);
    return {
      filePath,
      size: fileStat.size,
      mtimeMs: fileStat.mtimeMs
    };
  } catch {
    return null;
  }
}

function usableCacheEntries(
  cache: CodexSessionCache | null
): Record<string, CodexSessionCacheEntry> {
  if (cache?.version !== CODEX_SESSION_CACHE_VERSION || !cache.entries) {
    return {};
  }

  return cache.entries;
}

function compareIso(left: string | null, right: string | null): number {
  if (!left && !right) {
    return 0;
  }

  if (!left) {
    return -1;
  }

  if (!right) {
    return 1;
  }

  return new Date(left).getTime() - new Date(right).getTime();
}

function quotaSnapshotPriority(snapshot: LatestRateSnapshot): number {
  if (snapshot.limitId === PRIMARY_CODEX_LIMIT_ID) {
    return 2;
  }

  if (!snapshot.limitId) {
    return 1;
  }

  return 0;
}

function compareRateSnapshotPriority(
  left: LatestRateSnapshot,
  right: LatestRateSnapshot
): number {
  const priorityDelta =
    quotaSnapshotPriority(left) - quotaSnapshotPriority(right);
  if (priorityDelta !== 0) {
    return priorityDelta;
  }

  return compareIso(left.observedAt, right.observedAt);
}

function normalizeRateSnapshot(
  timestamp: string,
  rateLimits: Record<string, unknown> | undefined
): LatestRateSnapshot | null {
  if (!rateLimits) {
    return null;
  }

  const primary = rateLimits.primary as Record<string, unknown> | undefined;
  const secondary = rateLimits.secondary as Record<string, unknown> | undefined;
  const readNumber = (
    payload: Record<string, unknown>,
    snakeKey: string,
    camelKey: string
  ): number | null => {
    const value = payload[snakeKey] ?? payload[camelKey];
    return typeof value === "number" ? value : null;
  };
  const readReset = (payload: Record<string, unknown>): string | null => {
    const value = payload.resets_at ?? payload.resetsAt;
    if (typeof value === "number") {
      return new Date(value * 1000).toISOString();
    }

    if (typeof value === "string") {
      return value;
    }

    return null;
  };
  const readString = (
    payload: Record<string, unknown>,
    snakeKey: string,
    camelKey: string
  ): string | null => {
    const value = payload[snakeKey] ?? payload[camelKey];
    return typeof value === "string" && value.trim() ? value : null;
  };

  if (!primary && !secondary) {
    return null;
  }

  return {
    observedAt: timestamp,
    primary: primary
      ? {
          usedPercent: readNumber(primary, "used_percent", "usedPercent"),
          windowMinutes: readNumber(
            primary,
            "window_minutes",
            "windowDurationMins"
          ),
          resetsAt: readReset(primary)
        }
      : null,
    secondary: secondary
      ? {
          usedPercent: readNumber(secondary, "used_percent", "usedPercent"),
          windowMinutes: readNumber(
            secondary,
            "window_minutes",
            "windowDurationMins"
          ),
          resetsAt: readReset(secondary)
        }
      : null,
    planType:
      typeof rateLimits.plan_type === "string" ? rateLimits.plan_type : null,
    limitId: readString(rateLimits, "limit_id", "limitId"),
    limitName: readString(rateLimits, "limit_name", "limitName")
  };
}

export async function parseSessionFile(filePath: string): Promise<SessionParseResult> {
  const fileName = path.basename(filePath, ".jsonl");
  const events: CodexTokenEvent[] = [];
  const quotaObservations: QuotaObservation[] = [];
  let sessionId = fileName;
  let cwd: string | null = null;
  let startedAt: string | null = null;
  let lastEventAt: string | null = null;
  let currentModel = "unknown";
  let tokens = emptyTokens();
  let apiCostUsd = 0;
  let creditsEstimate = 0;
  let latestRateSnapshot: LatestRateSnapshot | null = null;
  const modelTokenTotals = new Map<string, number>();
  let previousTotalUsage = emptyTokens();

  const stream = createReadStream(filePath, { encoding: "utf8" });
  const reader = readline.createInterface({
    input: stream,
    crlfDelay: Number.POSITIVE_INFINITY
  });

  for await (const line of reader) {
    if (!line.trim()) {
      continue;
    }

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(line) as Record<string, unknown>;
    } catch {
      continue;
    }

    const type = parsed.type;
    const payload = parsed.payload as Record<string, unknown> | undefined;

    if (type === "session_meta" && payload) {
      sessionId =
        typeof payload.id === "string" && payload.id.trim()
          ? payload.id
          : sessionId;
      cwd = typeof payload.cwd === "string" ? payload.cwd : cwd;
      startedAt = typeof payload.timestamp === "string" ? payload.timestamp : startedAt;
      continue;
    }

    if (type === "turn_context" && payload) {
      currentModel = typeof payload.model === "string" ? payload.model : currentModel;
      cwd = typeof payload.cwd === "string" ? payload.cwd : cwd;
      continue;
    }

    if (type !== "event_msg" || !payload || payload.type !== "token_count") {
      continue;
    }

    const timestamp =
      typeof parsed.timestamp === "string" ? parsed.timestamp : startedAt;
    if (!timestamp) {
      continue;
    }

    const snapshot = normalizeRateSnapshot(
      timestamp,
      payload.rate_limits as Record<string, unknown> | undefined
    );
    if (snapshot) {
      quotaObservations.push({ timestamp, sessionId, rateLimits: snapshot });
      if (
        !latestRateSnapshot ||
        compareRateSnapshotPriority(snapshot, latestRateSnapshot) > 0
      ) {
        latestRateSnapshot = snapshot;
      }
    }

    const info = payload.info as Record<string, unknown> | undefined;
    const totalUsage = info?.total_token_usage as Record<string, unknown> | undefined;
    const lastUsage = info?.last_token_usage as Record<string, unknown> | undefined;
    const tokenBreakdown = totalUsage
      ? diffTokenBreakdown(parseTokenBreakdown(totalUsage), previousTotalUsage)
      : parseTokenBreakdown(lastUsage);

    if (totalUsage) {
      previousTotalUsage = parseTokenBreakdown(totalUsage);
    }

    if (tokenBreakdown.total <= 0) {
      continue;
    }

    const model = currentModel;
    const apiEstimate = estimateApiCostUsd(model, tokenBreakdown);
    const creditEstimate = estimateCodexCredits(model, tokenBreakdown);
    // 数值只累计已知部分；未知价格由独立状态表示，不是免费。
    const eventApiCost = roundTo(apiEstimate ?? 0, 6);
    const eventCredits = roundTo(creditEstimate ?? 0, 6);
    events.push({
      sessionId,
      timestamp,
      cwd,
      model,
      tokens: tokenBreakdown,
      apiCostUsd: eventApiCost,
      creditsEstimate: eventCredits,
      apiPricingStatus: apiEstimate === null ? "unpriced" : "priced",
      creditPricingStatus: creditEstimate === null ? "unpriced" : "priced"
    });

    tokens = sumTokens(tokens, tokenBreakdown);
    apiCostUsd += eventApiCost;
    creditsEstimate += eventCredits;
    lastEventAt = timestamp;
    modelTokenTotals.set(
      model,
      (modelTokenTotals.get(model) ?? 0) + tokenBreakdown.total
    );
  }

  stream.close();

  if (events.length === 0 && !startedAt) {
    return {
      events,
      session: null,
      latestRateSnapshot,
      quotaObservations
    };
  }

  let dominantModel = "unknown";
  let maxTokens = -1;
  for (const [model, totalTokens] of modelTokenTotals.entries()) {
    if (totalTokens > maxTokens) {
      dominantModel = model;
      maxTokens = totalTokens;
    }
  }

  return {
    events,
    session: {
      sessionId,
      cwd,
      startedAt,
      lastEventAt,
      tokens,
      apiCostUsd: roundTo(apiCostUsd, 6),
      creditsEstimate: roundTo(creditsEstimate, 6),
      dominantModel
    },
    latestRateSnapshot,
    quotaObservations
  };
}

function inferSourceStatus(
  fileCount: number,
  eventCount: number
): SourceStatus {
  if (eventCount === 0) {
    return fileCount > 0 ? "pending" : "unobserved";
  }

  return "observed";
}

function observationAgeMinutes(lastObservedAt: string | null, now: Date) {
  if (!lastObservedAt) {
    return null;
  }

  const observedAtMs = new Date(lastObservedAt).getTime();
  if (Number.isNaN(observedAtMs)) {
    return null;
  }

  return (now.getTime() - observedAtMs) / 60_000;
}

export async function collectCodexData(
  now = new Date(),
  options: CollectCodexDataOptions = {}
): Promise<CollectedCodexData> {
  const codexHome = resolveCodexHome(options.codexHome);
  const sessionsRoot = path.join(codexHome, "sessions");
  const archivedRoot = path.join(codexHome, "archived_sessions");
  const cutoff = options.allHistory ? new Date(0) : subtractDays(now, CODEX_HISTORY_LOOKBACK_DAYS);
  const ignoreDirectories = new Set<string>([
    ".git",
    "node_modules",
    ".next",
    "dist",
    "coverage"
  ]);

  const [sessionFiles, archivedFiles] = await Promise.all([
    walkFiles(sessionsRoot, {
      maxDepth: 4,
      include: (filePath) => shouldIncludeFile(filePath, cutoff),
      ignoreDirectories
    }),
    walkFiles(archivedRoot, {
      maxDepth: 1,
      include: (filePath) => shouldIncludeFile(filePath, cutoff),
      ignoreDirectories
    })
  ]);

  const selectedFiles = [...sessionFiles, ...archivedFiles];
  const selectedFileInfos = (
    await Promise.all(selectedFiles.map((filePath) => readSessionFileInfo(filePath)))
  ).filter((item): item is SessionFileInfo => Boolean(item));
  const cacheEntries = usableCacheEntries(
    options.sessionCacheStore ? await options.sessionCacheStore.read() : null
  );
  const nextCacheEntries: Record<string, CodexSessionCacheEntry> = {};
  let parsedFiles = 0;
  let reusedFiles = 0;
  let cacheWriteFailed = false;

  const results = await Promise.all(
    selectedFileInfos.map(async (fileInfo) => {
      const cached = cacheEntries[fileInfo.filePath];
      if (
        cached &&
        cached.size === fileInfo.size &&
        cached.mtimeMs === fileInfo.mtimeMs
      ) {
        reusedFiles += 1;
        nextCacheEntries[fileInfo.filePath] = cached;
        return cached.result;
      }

      const result = await parseSessionFile(fileInfo.filePath);
      parsedFiles += 1;
      nextCacheEntries[fileInfo.filePath] = {
        size: fileInfo.size,
        mtimeMs: fileInfo.mtimeMs,
        result
      };
      return result;
    })
  );
  const prunedFiles = Math.max(
    0,
    Object.keys(cacheEntries).length - Object.keys(nextCacheEntries).length
  );

  const shouldWriteCache =
    parsedFiles > 0 || prunedFiles > 0 || Object.keys(cacheEntries).length === 0;

  if (options.sessionCacheStore && shouldWriteCache) {
    try {
      await options.sessionCacheStore.write({
        version: CODEX_SESSION_CACHE_VERSION,
        entries: nextCacheEntries
      });
    } catch {
      cacheWriteFailed = true;
    }
  }

  const events: CodexTokenEvent[] = [];
  const sessions: CodexSessionSummary[] = [];
  const quotaObservations: QuotaObservation[] = [];
  let latestRateSnapshot: LatestRateSnapshot | null = null;
  let lastObservedAt: string | null = null;

  for (const result of results) {
    events.push(...result.events);
    quotaObservations.push(...result.quotaObservations);
    if (result.session) {
      sessions.push(result.session);
      if (compareIso(result.session.lastEventAt, lastObservedAt) > 0) {
        lastObservedAt = result.session.lastEventAt;
      }
    }

    if (
      result.latestRateSnapshot &&
      (!latestRateSnapshot ||
        compareRateSnapshotPriority(
          result.latestRateSnapshot,
          latestRateSnapshot
        ) > 0)
    ) {
      latestRateSnapshot = result.latestRateSnapshot;
    }
  }

  const notes: string[] = [];
  const sourceStatus = inferSourceStatus(
    selectedFiles.length,
    events.length
  );
  const lastObservationAgeMinutes = observationAgeMinutes(lastObservedAt, now);

  if (sourceStatus === "unobserved") {
    notes.push("未找到可解析的 Codex 会话文件。");
  }

  if (sourceStatus === "pending") {
    notes.push("已发现会话文件，但最近窗口内没有可用 token_count 记录。");
  }

  if (
    sourceStatus === "observed" &&
    lastObservedAt &&
    lastObservationAgeMinutes !== null &&
    lastObservationAgeMinutes > 45
  ) {
    notes.push(`刷新已完成；最新可观测 token 事件停留在 ${lastObservedAt}。`);
  }

  if (!latestRateSnapshot) {
    notes.push("当前未观测到可用的 rate_limits 快照，月额度卡片将保持未观测状态。");
  }

  if (cacheWriteFailed) {
    notes.push("Codex 增量缓存写入失败，本次数据已刷新，但下次可能需要重新解析会话文件。");
  }

  return {
    codexHome,
    sessionFilesScanned: sessionFiles.length,
    archivedFilesScanned: archivedFiles.length,
    events,
    sessions,
    latestRateSnapshot,
    quotaObservations,
    lastObservedAt,
    sourceStatus,
    cacheStats: {
      totalFiles: selectedFileInfos.length,
      parsedFiles,
      reusedFiles,
      prunedFiles
    },
    notes
  };
}

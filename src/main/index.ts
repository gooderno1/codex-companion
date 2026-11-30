import {
  app,
  BrowserWindow,
  dialog,
  ipcMain,
  Menu,
  nativeImage,
  Notification,
  screen,
  shell,
  Tray
} from "electron";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { deflateSync } from "node:zlib";

import type {
  AppPage,
  AppPreferences,
  DashboardNotificationEntry,
  DashboardSnapshot,
  RefreshTrigger,
  StartupPreferences,
  StartupState,
  UpdateState,
  WidgetPreferences
} from "../shared/contracts";
import { pricingHistorySnapshots } from "./collectors/pricing";
import { DashboardService } from "./collectors/dashboardCollector";
import {
  applyLaunchAtLoginPreference,
  readLaunchAtLoginState
} from "./launchAtLogin";
import { CodexSessionCacheStore } from "./state/codexSessionCacheStore";
import {
  DashboardNotificationService,
  SYSTEM_NOTIFICATION_CLICK_PAGE
} from "./notifications";
import { SettingsStore } from "./state/settingsStore";
import { ActivityDetailsService } from "./activityDetailsService";
import { QuotaEstimationService } from "./quotaEstimationService";
import { SnapshotStore } from "./state/snapshotStore";
import { UpdateService } from "./updateService";
import { readGitIntegrationStatus } from "./utils/git";
import { readGitHubActivity } from "./githubActivity";
import { readGitHubInventory } from "./githubRepositories";

let mainWindow: BrowserWindow | null = null;
let widgetWindow: BrowserWindow | null = null;
let tray: Tray | null = null;
let isQuitting = false;
let dashboardService: DashboardService;
let activityDetailsService: ActivityDetailsService;
let quotaEstimationService: QuotaEstimationService;
let dashboardNotificationService: DashboardNotificationService | null = null;
let updateService: UpdateService | null = null;
let currentPreferences: AppPreferences | null = null;
let startupState: StartupState | null = null;
let latestSnapshot: DashboardSnapshot | null = null;
let persistBoundsTimer: NodeJS.Timeout | null = null;
const WIDGET_DISABLED = true;
const DASHBOARD_REFRESH_INTERVAL_MS = 5 * 60_000;
const STARTUP_BACKGROUND_REFRESH_DELAY_MS = 15_000;
let dashboardRefreshTimer: NodeJS.Timeout | null = null;
let dashboardRefreshTask: Promise<DashboardSnapshot> | null = null;
let startupRefreshTimer: NodeJS.Timeout | null = null;
const activeSystemNotifications = new Map<string, Notification>();

const preloadPath = path.join(__dirname, "preload.js");
const ALLOWED_EXTERNAL_URLS = new Set(["https://git-scm.com/download/win"]);

if (process.platform === "win32") {
  app.setAppUserModelId("com.gooderno1.codex-companion");
}

if (process.env.CODEX_COMPANION_CAPTURE_PATH) {
  app.disableHardwareAcceleration();
}

function isDevelopment() {
  return Boolean(process.env.VITE_DEV_SERVER_URL);
}

function numberFromEnv(name: string, fallback: number): number {
  const value = Number(process.env[name]);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

function delay(ms: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function resolveRendererRoute(page: AppPage, notificationKey?: string): string {
  const overviewMode = process.env.CODEX_COMPANION_OVERVIEW_MODE;
  const comparisonDisplay = process.env.CODEX_COMPANION_COMPARISON_DISPLAY;
  const overviewParams = new URLSearchParams();
  if (page === "overview" && (overviewMode === "natural" || overviewMode === "billing")) {
    overviewParams.set("overviewMode", overviewMode);
  }
  if (
    page === "overview" &&
    (comparisonDisplay === "percentage" || comparisonDisplay === "absolute")
  ) {
    overviewParams.set("comparisonDisplay", comparisonDisplay);
  }
  const overviewQuery = overviewParams.size > 0 ? `?${overviewParams.toString()}` : "";
  const notificationQuery =
    page === "notifications" && notificationKey
      ? `?notification=${encodeURIComponent(notificationKey)}`
      : "";
  return `#/${page}${notificationQuery || overviewQuery}`;
}

function startupErrorState(error: unknown): StartupState {
  const current = readLaunchAtLoginState(app);
  return {
    ...current,
    message: `开机自启同步失败：${error instanceof Error ? error.message : String(error)}`
  };
}

function syncLaunchAtLoginPreference(enabled: boolean): StartupState {
  try {
    return applyLaunchAtLoginPreference(app, enabled);
  } catch (error) {
    if (!app.isPackaged || process.platform !== "win32") {
      return readLaunchAtLoginState(app);
    }
    console.error(
      `开机自启同步失败：${error instanceof Error ? error.message : String(error)}`
    );
    return startupErrorState(error);
  }
}

function resolveRendererUrl(page: AppPage, notificationKey?: string): string {
  const route = resolveRendererRoute(page, notificationKey);
  if (process.env.VITE_DEV_SERVER_URL) {
    return `${process.env.VITE_DEV_SERVER_URL}/${route}`;
  }

  const indexPath = path.join(app.getAppPath(), "dist", "index.html");
  return `${pathToFileURL(indexPath).toString()}${route}`;
}

function resolveInitialPage(): AppPage {
  const capturePage = process.env.CODEX_COMPANION_CAPTURE_PAGE;
  if (
    capturePage === "overview" ||
    capturePage === "ledger" ||
    capturePage === "quota-estimation" ||
    capturePage === "repositories" ||
    capturePage === "notifications" ||
    capturePage === "refresh-history" ||
    capturePage === "settings" ||
    capturePage === "widget"
  ) {
    return capturePage;
  }

  return "overview";
}

function resolveInitialNotificationKey(page: AppPage): string | undefined {
  if (page !== "notifications") {
    return undefined;
  }
  const key = process.env.CODEX_COMPANION_CAPTURE_NOTIFICATION_KEY;
  return key && key.length <= 512 ? key : undefined;
}

function scheduleMainWindowCapture() {
  const capturePath = process.env.CODEX_COMPANION_CAPTURE_PATH;
  if (!capturePath || !mainWindow) {
    return;
  }

  const delayMs = numberFromEnv("CODEX_COMPANION_CAPTURE_DELAY_MS", 5000);
  mainWindow.webContents.once("did-finish-load", () => {
    setTimeout(() => {
      void (async () => {
        let captureFailed = false;
        try {
          if (!mainWindow) {
            throw new Error("主窗口不存在");
          }

          const snapshot = await refreshDashboardAndBroadcast();
          if (snapshot.generatedFrom !== "live") {
            throw new Error("截图前数据采集未生成 live 快照，已拒绝使用缓存截图");
          }
          await delay(1_000);

          let lastCaptureError: unknown = null;
          let image: Electron.NativeImage | null = null;
          for (let attempt = 1; attempt <= 3; attempt += 1) {
            try {
              await delay(attempt * 750);
              const bounds = mainWindow.getBounds();
              image = await mainWindow.capturePage({
                x: 0,
                y: 0,
                width: bounds.width,
                height: bounds.height
              });
              break;
            } catch (error) {
              lastCaptureError = error;
              await delay(750);
            }
          }

          if (!image) {
            throw lastCaptureError ?? new Error("截图结果为空");
          }

          await writeFile(capturePath, image.toPNG());
        } catch (error) {
          captureFailed = true;
          console.error(
            `截图失败：${error instanceof Error ? error.message : String(error)}`
          );
        } finally {
          isQuitting = true;
          app.exit(captureFailed ? 1 : 0);
        }
      })();
    }, delayMs);
  });
}

function crc32(buffer: Buffer): number {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }

  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type: string, data: Buffer): Buffer {
  const typeBuffer = Buffer.from(type, "ascii");
  const lengthBuffer = Buffer.alloc(4);
  lengthBuffer.writeUInt32BE(data.length, 0);
  const crcBuffer = Buffer.alloc(4);
  crcBuffer.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])), 0);
  return Buffer.concat([lengthBuffer, typeBuffer, data, crcBuffer]);
}

function setPixel(
  pixels: Buffer,
  size: number,
  x: number,
  y: number,
  color: [number, number, number, number]
) {
  if (x < 0 || y < 0 || x >= size || y >= size) {
    return;
  }

  const index = (y * size + x) * 4;
  pixels[index] = color[0];
  pixels[index + 1] = color[1];
  pixels[index + 2] = color[2];
  pixels[index + 3] = color[3];
}

function distanceToSegment(
  x: number,
  y: number,
  startX: number,
  startY: number,
  endX: number,
  endY: number
) {
  const dx = endX - startX;
  const dy = endY - startY;
  const lengthSquared = dx * dx + dy * dy;
  const t =
    lengthSquared === 0
      ? 0
      : Math.max(
          0,
          Math.min(1, ((x - startX) * dx + (y - startY) * dy) / lengthSquared)
        );
  const projectedX = startX + t * dx;
  const projectedY = startY + t * dy;
  return Math.hypot(x - projectedX, y - projectedY);
}

function scaledPoint(size: number, x: number, y: number): [number, number] {
  return [(x / 64) * size, (y / 64) * size];
}

function drawStroke(
  pixels: Buffer,
  size: number,
  points: Array<[number, number]>,
  width: number,
  color: [number, number, number, number]
) {
  const radius = width / 2;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const px = x + 0.5;
      const py = y + 0.5;
      const nearPoint = points.some(
        ([pointX, pointY]) => Math.hypot(px - pointX, py - pointY) <= radius
      );
      const nearSegment = points.slice(0, -1).some((point, index) => {
        const next = points[index + 1];
        return distanceToSegment(px, py, point[0], point[1], next[0], next[1]) <= radius;
      });

      if (nearPoint || nearSegment) {
        setPixel(pixels, size, x, y, color);
      }
    }
  }
}

function drawCircle(
  pixels: Buffer,
  size: number,
  centerX: number,
  centerY: number,
  radius: number,
  fill: [number, number, number, number],
  stroke?: [number, number, number, number],
  strokeWidth = 0
) {
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const distance = Math.hypot(x + 0.5 - centerX, y + 0.5 - centerY);
      if (distance <= radius) {
        setPixel(pixels, size, x, y, fill);
      }
      if (stroke && distance >= radius - strokeWidth && distance <= radius) {
        setPixel(pixels, size, x, y, stroke);
      }
    }
  }
}

function createTrayPngBuffer(size = 32): Buffer {
  const pixels = Buffer.alloc(size * size * 4);
  const blue: [number, number, number, number] = [37, 99, 235, 255];
  const teal: [number, number, number, number] = [6, 182, 212, 255];
  const white: [number, number, number, number] = [255, 255, 255, 255];
  const ink: [number, number, number, number] = [17, 24, 39, 255];
  const strokeWide = Math.max(2, size * 0.078);
  const strokeMid = Math.max(2, size * 0.07);

  drawStroke(
    pixels,
    size,
    [
      scaledPoint(size, 43, 8),
      scaledPoint(size, 55, 15),
      scaledPoint(size, 55, 26)
    ],
    strokeWide,
    teal
  );
  drawStroke(
    pixels,
    size,
    [
      scaledPoint(size, 43, 56),
      scaledPoint(size, 22, 56),
      scaledPoint(size, 8, 48),
      scaledPoint(size, 8, 16),
      scaledPoint(size, 22, 8),
      scaledPoint(size, 43, 8)
    ],
    strokeWide,
    blue
  );
  drawStroke(
    pixels,
    size,
    [
      scaledPoint(size, 39, 22),
      scaledPoint(size, 31, 18),
      scaledPoint(size, 22, 23),
      scaledPoint(size, 22, 41),
      scaledPoint(size, 31, 46),
      scaledPoint(size, 39, 42)
    ],
    strokeMid,
    teal
  );
  drawCircle(pixels, size, ...scaledPoint(size, 55, 28), size * 0.07, white, teal, size * 0.035);
  drawCircle(pixels, size, ...scaledPoint(size, 44, 8), size * 0.062, white, blue, size * 0.03);
  drawCircle(pixels, size, ...scaledPoint(size, 44, 56), size * 0.062, white, blue, size * 0.03);
  drawCircle(pixels, size, ...scaledPoint(size, 31, 32), size * 0.055, ink);

  const scanlines = Buffer.alloc(size * (size * 4 + 1));
  for (let y = 0; y < size; y += 1) {
    const sourceStart = y * size * 4;
    const targetStart = y * (size * 4 + 1);
    scanlines[targetStart] = 0;
    pixels.copy(scanlines, targetStart + 1, sourceStart, sourceStart + size * 4);
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", deflateSync(scanlines)),
    pngChunk("IEND", Buffer.alloc(0))
  ]);
}

function resolveAppIconPath() {
  return app.isPackaged
    ? path.join(process.resourcesPath, "app-icon.ico")
    : path.join(app.getAppPath(), "build", "app-icon.ico");
}

function createAppIcon() {
  const icon = nativeImage.createFromPath(resolveAppIconPath());
  if (!icon.isEmpty()) {
    icon.setTemplateImage(false);
    return icon;
  }

  const fallbackIcon = nativeImage.createFromBuffer(createTrayPngBuffer(32));
  fallbackIcon.setTemplateImage(false);
  return fallbackIcon;
}

function createTrayIcon() {
  const icon = createAppIcon();
  icon.setTemplateImage(false);
  return icon;
}

function defaultWidgetBounds(preferences: WidgetPreferences) {
  const display = screen.getPrimaryDisplay().workArea;
  const size =
    preferences.preset === "mini-capsule"
      ? { width: 360, height: 78 }
      : { width: 720, height: 108 };

  return {
    x: Math.round(display.x + (display.width - size.width) / 2),
    y: display.y + 24,
    width: size.width,
    height: size.height
  };
}

function normalizeWidgetBounds(
  preferences: WidgetPreferences,
  existingBounds?: Electron.Rectangle | null
) {
  const fallback = defaultWidgetBounds(preferences);
  const base =
    preferences.bounds ??
    existingBounds ?? {
      x: fallback.x,
      y: fallback.y,
      width: fallback.width,
      height: fallback.height
    };

  const width = preferences.preset === "mini-capsule" ? 360 : 720;
  const height = preferences.preset === "mini-capsule" ? 78 : 108;

  return {
    x: base.x,
    y: base.y,
    width,
    height
  };
}

async function broadcastPreferences(preferences: AppPreferences) {
  currentPreferences = preferences;
  mainWindow?.webContents.send("preferences:updated", preferences);
  if (!WIDGET_DISABLED) {
    widgetWindow?.webContents.send("preferences:updated", preferences);
  }
  refreshTrayMenu();
}

async function applyWidgetPreferences(preferences: AppPreferences) {
  if (WIDGET_DISABLED) {
    const next = await dashboardService.updateWidgetPreferences({ visible: false });
    await broadcastPreferences(next);
    return;
  }

  if (!widgetWindow) {
    return;
  }

  const bounds = normalizeWidgetBounds(
    preferences.widget,
    widgetWindow.getBounds()
  );

  const currentBounds = widgetWindow.getBounds();
  if (
    currentBounds.x !== bounds.x ||
    currentBounds.y !== bounds.y ||
    currentBounds.width !== bounds.width ||
    currentBounds.height !== bounds.height
  ) {
    widgetWindow.setBounds(bounds);
  }

  widgetWindow.setOpacity(
    Math.max(0.4, Math.min(1, preferences.widget.opacity))
  );
  widgetWindow.setIgnoreMouseEvents(preferences.widget.clickThrough, {
    forward: true
  });

  if (preferences.widget.visible) {
    widgetWindow.showInactive();
  } else {
    widgetWindow.hide();
  }

  await broadcastPreferences(preferences);
}

function sendDashboardUpdate(
  targetWindow: BrowserWindow | null,
  snapshot: DashboardSnapshot
) {
  if (!targetWindow || targetWindow.webContents.isDestroyed()) {
    return;
  }

  targetWindow.webContents.send("dashboard:updated", snapshot);
}

function sendNotificationsUpdate(
  targetWindow: BrowserWindow | null,
  notifications: DashboardNotificationEntry[]
) {
  if (!targetWindow || targetWindow.webContents.isDestroyed()) {
    return;
  }

  targetWindow.webContents.send("notifications:updated", notifications);
}

function broadcastUpdateState(state: UpdateState) {
  if (mainWindow && !mainWindow.webContents.isDestroyed()) {
    mainWindow.webContents.send("updates:state-changed", state);
  }
  if (!WIDGET_DISABLED && widgetWindow && !widgetWindow.webContents.isDestroyed()) {
    widgetWindow.webContents.send("updates:state-changed", state);
  }
}

async function broadcastDashboardNotifications() {
  if (!dashboardNotificationService) {
    return [];
  }

  const notifications = await dashboardNotificationService.getNotifications();
  sendNotificationsUpdate(mainWindow, notifications);
  if (!WIDGET_DISABLED) {
    sendNotificationsUpdate(widgetWindow, notifications);
  }
  return notifications;
}

function broadcastDashboardSnapshot(snapshot: DashboardSnapshot) {
  latestSnapshot = snapshot;
  sendDashboardUpdate(mainWindow, snapshot);
  if (!WIDGET_DISABLED) {
    sendDashboardUpdate(widgetWindow, snapshot);
  }
  refreshTrayMenu();
  void showDashboardNotifications(snapshot);
}

async function showDashboardNotifications(snapshot: DashboardSnapshot) {
  if (
    !dashboardNotificationService ||
    process.env.CODEX_COMPANION_CAPTURE_PATH
  ) {
    return;
  }

  try {
    const notifications =
      await dashboardNotificationService.takeUnsentNotifications(
        snapshot,
        currentPreferences?.notifications
      );
    await broadcastDashboardNotifications();

    if (!Notification.isSupported()) {
      return;
    }

    for (const item of notifications) {
      activeSystemNotifications.get(item.key)?.close();
      const notification = new Notification({
        title: item.title,
        body: item.body,
        silent: false
      });
      const releaseNotification = () => {
        if (activeSystemNotifications.get(item.key) === notification) {
          activeSystemNotifications.delete(item.key);
        }
      };
      activeSystemNotifications.set(item.key, notification);
      notification.once("click", () => {
        releaseNotification();
        void openNotification(item.key);
      });
      notification.once("close", releaseNotification);
      notification.once("failed", releaseNotification);
      notification.show();
    }
  } catch (error) {
    console.error(
      `系统通知失败：${error instanceof Error ? error.message : String(error)}`
    );
  }
}

function refreshDashboardAndBroadcast(
  trigger: RefreshTrigger = "manual"
): Promise<DashboardSnapshot> {
  if (dashboardRefreshTask) {
    return dashboardRefreshTask;
  }

  dashboardRefreshTask = dashboardService
    .getSnapshot(true, trigger)
    .then((snapshot) => {
      broadcastDashboardSnapshot(snapshot);
      return snapshot;
    })
    .finally(() => {
      dashboardRefreshTask = null;
    });

  return dashboardRefreshTask;
}

function startDashboardAutoRefresh() {
  if (dashboardRefreshTimer) {
    clearInterval(dashboardRefreshTimer);
  }

  dashboardRefreshTimer = setInterval(() => {
    void refreshDashboardAndBroadcast("auto").catch((error) => {
      console.error(
        `自动刷新失败：${error instanceof Error ? error.message : String(error)}`
      );
    });
  }, DASHBOARD_REFRESH_INTERVAL_MS);
}

function stopDashboardAutoRefresh() {
  if (!dashboardRefreshTimer) {
    return;
  }

  clearInterval(dashboardRefreshTimer);
  dashboardRefreshTimer = null;
}

function scheduleStartupBackgroundRefresh() {
  if (startupRefreshTimer) {
    clearTimeout(startupRefreshTimer);
  }

  startupRefreshTimer = setTimeout(() => {
    startupRefreshTimer = null;
    void refreshDashboardAndBroadcast("startup").catch((error) => {
      console.error(
        `启动后台刷新失败：${error instanceof Error ? error.message : String(error)}`
      );
    });
  }, STARTUP_BACKGROUND_REFRESH_DELAY_MS);
}

async function loadSnapshot(force = false) {
  latestSnapshot = await dashboardService.getSnapshot(force);
  if (!force && latestSnapshot.generatedFrom === "pending") {
    const backgroundRefresh = dashboardService.refreshSnapshotInBackground("startup");
    if (backgroundRefresh) {
      void backgroundRefresh
        .then((snapshot) => {
          broadcastDashboardSnapshot(snapshot);
        })
        .catch((error) => {
          console.error(
            `后台刷新失败：${error instanceof Error ? error.message : String(error)}`
          );
        });
    }
  }
  refreshTrayMenu();
  return latestSnapshot;
}

function refreshTrayMenu() {
  if (!tray || !currentPreferences) {
    return;
  }

  const summary =
    latestSnapshot?.widget.metrics
      .map((metric) => `${metric.label} ${metric.value}`)
      .join(" | ") ?? "等待首个快照";

  tray.setToolTip(`Codex Companion\n${summary}`);

  const menu = Menu.buildFromTemplate([
    {
      label: "打开主界面",
      click: async () => {
        await openPage("overview");
      }
    },
    ...(WIDGET_DISABLED
      ? []
      : [
          {
            label: "显示挂件",
            type: "checkbox" as const,
            checked: currentPreferences.widget.visible,
            click: async () => {
              const next = await dashboardService.updateWidgetPreferences({
                visible: !currentPreferences?.widget.visible
              });
              await applyWidgetPreferences(next);
            }
          },
          {
            label: "锁定位置",
            type: "checkbox" as const,
            checked: currentPreferences.widget.locked,
            click: async () => {
              const next = await dashboardService.updateWidgetPreferences({
                locked: !currentPreferences?.widget.locked
              });
              await applyWidgetPreferences(next);
            }
          },
          {
            label: "点击穿透",
            type: "checkbox" as const,
            checked: currentPreferences.widget.clickThrough,
            click: async () => {
              const next = await dashboardService.updateWidgetPreferences({
                clickThrough: !currentPreferences?.widget.clickThrough
              });
              await applyWidgetPreferences(next);
            }
          },
          {
            label: "隐私模式",
            type: "checkbox" as const,
            checked: currentPreferences.widget.privacyMode,
            click: async () => {
              const next = await dashboardService.updateWidgetPreferences({
                privacyMode: !currentPreferences?.widget.privacyMode
              });
              await applyWidgetPreferences(next);
            }
          },
          {
            label:
              currentPreferences.widget.preset === "signal-bar"
                ? "切换到极简胶囊"
                : "切换到顶部信号条",
            click: async () => {
              const next = await dashboardService.updateWidgetPreferences({
                preset:
                  currentPreferences?.widget.preset === "signal-bar"
                    ? "mini-capsule"
                    : "signal-bar"
              });
              await applyWidgetPreferences(next);
            }
          }
        ]),
    { type: "separator" },
    {
      label: "刷新数据",
      click: async () => {
        await refreshDashboardAndBroadcast("manual");
      }
    },
    {
      label: "退出",
      click: () => {
        isQuitting = true;
        app.quit();
      }
    }
  ]);

  tray.setContextMenu(menu);
}

async function openPage(page: AppPage, notificationKey?: string) {
  if (page === "widget") {
    return;
  }

  if (!mainWindow) {
    return;
  }

  const route = resolveRendererRoute(page, notificationKey);
  if (
    mainWindow.webContents.getURL() &&
    !mainWindow.webContents.isLoadingMainFrame()
  ) {
    mainWindow.webContents.send("app:navigate", route);
  } else {
    await mainWindow.loadURL(resolveRendererUrl(page, notificationKey));
  }
  if (mainWindow.isMinimized()) {
    mainWindow.restore();
  }
  mainWindow.show();
  mainWindow.focus();
}

async function openNotification(key: string) {
  if (typeof key !== "string" || key.length === 0 || key.length > 512) {
    throw new Error("通知标识不受支持");
  }
  await openPage(SYSTEM_NOTIFICATION_CLICK_PAGE, key);
}

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: numberFromEnv("CODEX_COMPANION_WINDOW_WIDTH", 1360),
    height: numberFromEnv("CODEX_COMPANION_WINDOW_HEIGHT", 900),
    minWidth: 1080,
    minHeight: 720,
    title: "Codex Companion",
    icon: createAppIcon(),
    backgroundColor: "#F5FAFF",
    autoHideMenuBar: true,
    webPreferences: {
      preload: preloadPath,
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  scheduleMainWindowCapture();
  const initialPage = resolveInitialPage();
  void mainWindow.loadURL(
    resolveRendererUrl(initialPage, resolveInitialNotificationKey(initialPage))
  );

  mainWindow.on("close", (event) => {
    if (isQuitting) {
      return;
    }

    event.preventDefault();
    mainWindow?.hide();
  });
}

function schedulePersistWidgetBounds() {
  if (!widgetWindow) {
    return;
  }

  if (persistBoundsTimer) {
    clearTimeout(persistBoundsTimer);
  }

  persistBoundsTimer = setTimeout(async () => {
    if (!widgetWindow) {
      return;
    }

    const bounds = widgetWindow.getBounds();
    const next = await dashboardService.updateWidgetPreferences({ bounds });
    await broadcastPreferences(next);
  }, 250);
}

function createWidgetWindow(preferences: AppPreferences) {
  widgetWindow = new BrowserWindow({
    ...normalizeWidgetBounds(preferences.widget),
    frame: false,
    transparent: true,
    resizable: false,
    hasShadow: false,
    skipTaskbar: true,
    alwaysOnTop: true,
    title: "Codex Companion Widget",
    backgroundColor: "#00000000",
    webPreferences: {
      preload: preloadPath,
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  widgetWindow.setAlwaysOnTop(true, "screen-saver");
  widgetWindow.setVisibleOnAllWorkspaces(true, {
    visibleOnFullScreen: true
  });
  void widgetWindow.loadURL(resolveRendererUrl("widget"));

  widgetWindow.on("move", () => {
    if (!currentPreferences?.widget.locked) {
      schedulePersistWidgetBounds();
    }
  });

  widgetWindow.on("closed", () => {
    widgetWindow = null;
  });
}

function registerIpcHandlers() {
  ipcMain.handle("dashboard:get", async (_event, force?: boolean) =>
    force ? refreshDashboardAndBroadcast("manual") : loadSnapshot(false)
  );
  ipcMain.handle("dashboard:refresh", async () => refreshDashboardAndBroadcast("manual"));
  ipcMain.handle("notifications:get", async () =>
    dashboardNotificationService?.getNotifications() ?? []
  );
  ipcMain.handle("notifications:mark-read", async (_event, keys?: string[]) => {
    const notifications =
      (await dashboardNotificationService?.markNotificationsRead(keys)) ?? [];
    await broadcastDashboardNotifications();
    return notifications;
  });
  ipcMain.handle("notifications:open", async (_event, key: string) => {
    await openNotification(key);
  });
  ipcMain.handle("git:status", async () => readGitIntegrationStatus());
  ipcMain.handle("github:activity", (_event, id: string, asOf: string) => readGitHubActivity(id, asOf));
  ipcMain.handle("github:inventory", () => readGitHubInventory());
  ipcMain.handle("updates:get-state", async () => updateService?.getState());
  ipcMain.handle("updates:check", async () => updateService?.checkForUpdates());
  ipcMain.handle("updates:download", async () => updateService?.downloadUpdate());
  ipcMain.handle("updates:install", async () => {
    isQuitting = true;
    stopDashboardAutoRefresh();
    if (!(await updateService?.quitAndInstall())) {
      isQuitting = false;
      startDashboardAutoRefresh();
      return;
    }
  });
  ipcMain.handle("updates:set-preferences", async (_event, patch) => {
    const next = await dashboardService.updateUpdatePreferences(patch);
    currentPreferences = next;
    updateService?.setPreferences(next.updates);
    await broadcastPreferences(next);
    return next;
  });
  ipcMain.handle("updates:open-release", async () => {
    const target = updateService?.getReleaseUrl();
    if (!target) {
      return;
    }
    await shell.openExternal(target);
  });
  ipcMain.handle("startup:get-state", async () => {
    startupState = readLaunchAtLoginState(app);
    return startupState;
  });
  ipcMain.handle(
    "startup:set-preferences",
    async (_event, patch: Partial<StartupPreferences>) => {
      if (typeof patch.launchAtLogin !== "boolean") {
        throw new Error("开机自启设置必须是布尔值。");
      }

      const previousPreferences = await dashboardService.getPreferences();
      const previousSystemState = readLaunchAtLoginState(app);
      const nextState = applyLaunchAtLoginPreference(app, patch.launchAtLogin);
      let next: AppPreferences;
      try {
        next = await dashboardService.updateStartupPreferences(patch);
      } catch (error) {
        try {
          applyLaunchAtLoginPreference(app, previousSystemState.enabled);
        } catch (rollbackError) {
          console.error(
            `开机自启回滚失败：${rollbackError instanceof Error ? rollbackError.message : String(rollbackError)}`
          );
        }
        currentPreferences = previousPreferences;
        throw error;
      }
      currentPreferences = next;
      startupState = nextState;
      await broadcastPreferences(next);
      return next;
    }
  );
  ipcMain.handle("preferences:get", async () => dashboardService.getPreferences());
  ipcMain.handle("activity:code", (_event, request) => activityDetailsService.queryCode(request));
  ipcMain.handle("activity:details", (_event, request) => activityDetailsService.query(request));
  ipcMain.handle("pricing:history", pricingHistorySnapshots);
  ipcMain.handle("quota:estimation", (_event, request) => quotaEstimationService.query(request));
  ipcMain.handle(
    "preferences:update",
    async (_event, patch: Partial<AppPreferences>) => {
      if (patch.startup) {
        throw new Error("请使用开机自启专用设置接口更新启动配置。");
      }
      const next = await dashboardService.updatePreferences(patch);
      currentPreferences = next;
      updateService?.setPreferences(next.updates);
      await broadcastPreferences(next);
      return next;
    }
  );
  ipcMain.handle(
    "widget:update-preferences",
    async (_event, patch: Partial<WidgetPreferences>) => {
      const next = await dashboardService.updateWidgetPreferences(patch);
      await applyWidgetPreferences(next);
      return next;
    }
  );
  ipcMain.handle("app:open-page", async (_event, page: AppPage) => {
    await openPage(page);
  });
  ipcMain.handle("app:open-external", async (_event, url: string) => {
    if (!ALLOWED_EXTERNAL_URLS.has(url)) {
      throw new Error("不允许打开未登记的外部链接。");
    }
    await shell.openExternal(url);
  });
  ipcMain.handle("app:select-directory", async () => {
    const options = {
      title: "选择 Git 仓库根目录",
      properties: ["openDirectory", "createDirectory"]
    } satisfies Electron.OpenDialogOptions;
    const result = (mainWindow
      ? await dialog.showOpenDialog(mainWindow, options)
      : await dialog.showOpenDialog(options)) as
      | string[]
      | { canceled: boolean; filePaths: string[] };

    if (Array.isArray(result)) {
      return result[0] ?? null;
    }

    return result.canceled ? null : result.filePaths[0] ?? null;
  });
  ipcMain.handle("widget:show", async () => {
    if (WIDGET_DISABLED) {
      return dashboardService.getPreferences();
    }
    const next = await dashboardService.updateWidgetPreferences({ visible: true });
    await applyWidgetPreferences(next);
    return next;
  });
  ipcMain.handle("widget:hide", async () => {
    if (WIDGET_DISABLED) {
      return dashboardService.getPreferences();
    }
    const next = await dashboardService.updateWidgetPreferences({ visible: false });
    await applyWidgetPreferences(next);
    return next;
  });
}

async function bootstrap() {
  const userDataPath = app.getPath("userData");
  const settingsStore = new SettingsStore(userDataPath);
  const snapshotStore = new SnapshotStore(userDataPath);
  const codexSessionCacheStore = new CodexSessionCacheStore(userDataPath);
  activityDetailsService = new ActivityDetailsService(settingsStore, codexSessionCacheStore);
  quotaEstimationService = new QuotaEstimationService(settingsStore, codexSessionCacheStore.storageDirectory);
  dashboardService = new DashboardService(
    settingsStore,
    snapshotStore,
    codexSessionCacheStore
  );
  dashboardNotificationService = new DashboardNotificationService(userDataPath);
  currentPreferences = await dashboardService.getPreferences();
  startupState = syncLaunchAtLoginPreference(
    currentPreferences.startup.launchAtLogin
  );
  updateService = new UpdateService({
    preferences: currentPreferences.updates,
    onStateChanged: broadcastUpdateState
  });

  createMainWindow();
  if (!WIDGET_DISABLED) {
    createWidgetWindow(currentPreferences);
  }

  tray = new Tray(createTrayIcon());
  tray.on("double-click", () => {
    void openPage("overview");
  });

  registerIpcHandlers();
  updateService.start();
  await applyWidgetPreferences(currentPreferences);
  void broadcastDashboardNotifications();
  void loadSnapshot(false);
  scheduleStartupBackgroundRefresh();
  startDashboardAutoRefresh();

  if (isDevelopment()) {
    mainWindow?.webContents.openDevTools({ mode: "detach" });
  }
}

app.whenReady().then(() => {
  void bootstrap();
});

app.on("before-quit", () => {
  isQuitting = true;
  quotaEstimationService?.close();
  updateService?.stop();
  stopDashboardAutoRefresh();
});

app.on("activate", () => {
  if (mainWindow) {
    mainWindow.show();
    return;
  }

  void bootstrap();
});

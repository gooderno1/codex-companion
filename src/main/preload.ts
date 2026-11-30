import { contextBridge, ipcRenderer } from "electron";

import type { CodexCompanionApi } from "../shared/contracts";

const api: CodexCompanionApi = {
  getPricingHistory: () => ipcRenderer.invoke("pricing:history"),
  getQuotaEstimation: (request) => ipcRenderer.invoke("quota:estimation", request),
  getActivityCode: (request) => ipcRenderer.invoke("activity:code", request),
  getActivityDetails: (request) => ipcRenderer.invoke("activity:details", request),
  getDashboard: (force) => ipcRenderer.invoke("dashboard:get", force),
  getNotifications: () => ipcRenderer.invoke("notifications:get"),
  markNotificationsRead: (keys) => ipcRenderer.invoke("notifications:mark-read", keys),
  getGitIntegrationStatus: () => ipcRenderer.invoke("git:status"),
  getGitHubActivity: (id, asOf) => ipcRenderer.invoke("github:activity", id, asOf),
  getGitHubInventory: () => ipcRenderer.invoke("github:inventory"),
  getUpdateState: () => ipcRenderer.invoke("updates:get-state"),
  checkForUpdates: () => ipcRenderer.invoke("updates:check"),
  downloadUpdate: () => ipcRenderer.invoke("updates:download"),
  installUpdate: () => ipcRenderer.invoke("updates:install"),
  setUpdatePreferences: (patch) =>
    ipcRenderer.invoke("updates:set-preferences", patch),
  openUpdateRelease: () => ipcRenderer.invoke("updates:open-release"),
  getStartupState: () => ipcRenderer.invoke("startup:get-state"),
  setStartupPreferences: (patch) =>
    ipcRenderer.invoke("startup:set-preferences", patch),
  getPreferences: () => ipcRenderer.invoke("preferences:get"),
  updatePreferences: (patch) => ipcRenderer.invoke("preferences:update", patch),
  refreshDashboard: () => ipcRenderer.invoke("dashboard:refresh"),
  updateWidgetPreferences: (patch) =>
    ipcRenderer.invoke("widget:update-preferences", patch),
  onPreferencesUpdated: (listener) => {
    const subscription = (
      _event: Electron.IpcRendererEvent,
      preferences: Parameters<typeof listener>[0]
    ) => {
      listener(preferences);
    };

    ipcRenderer.on("preferences:updated", subscription);
    return () => {
      ipcRenderer.removeListener("preferences:updated", subscription);
    };
  },
  onDashboardUpdated: (listener) => {
    const subscription = (
      _event: Electron.IpcRendererEvent,
      snapshot: Parameters<typeof listener>[0]
    ) => {
      listener(snapshot);
    };

    ipcRenderer.on("dashboard:updated", subscription);
    return () => {
      ipcRenderer.removeListener("dashboard:updated", subscription);
    };
  },
  onNotificationsUpdated: (listener) => {
    const subscription = (
      _event: Electron.IpcRendererEvent,
      notifications: Parameters<typeof listener>[0]
    ) => {
      listener(notifications);
    };

    ipcRenderer.on("notifications:updated", subscription);
    return () => {
      ipcRenderer.removeListener("notifications:updated", subscription);
    };
  },
  onUpdateStateChanged: (listener) => {
    const subscription = (
      _event: Electron.IpcRendererEvent,
      state: Parameters<typeof listener>[0]
    ) => {
      listener(state);
    };

    ipcRenderer.on("updates:state-changed", subscription);
    return () => {
      ipcRenderer.removeListener("updates:state-changed", subscription);
    };
  },
  onNavigate: (listener) => {
    const subscription = (
      _event: Electron.IpcRendererEvent,
      route: Parameters<typeof listener>[0]
    ) => {
      listener(route);
    };

    ipcRenderer.on("app:navigate", subscription);
    return () => {
      ipcRenderer.removeListener("app:navigate", subscription);
    };
  },
  openPage: (page) => ipcRenderer.invoke("app:open-page", page),
  openNotification: (key) => ipcRenderer.invoke("notifications:open", key),
  openExternal: (url) => ipcRenderer.invoke("app:open-external", url),
  selectDirectory: () => ipcRenderer.invoke("app:select-directory"),
  showWidget: () => ipcRenderer.invoke("widget:show"),
  hideWidget: () => ipcRenderer.invoke("widget:hide")
};

contextBridge.exposeInMainWorld("codexCompanion", api);

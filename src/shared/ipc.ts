import type {
  AgentSummary,
  AppSettings,
  Attachment,
  CancelRunInput,
  CancelRunResult,
  ConversationSummary,
  ExportInput,
  GatewayStatus,
  ModelChoice,
  SendMessageInput,
} from "./types.js";
import type { LocalModelsState, LocalModelSelection } from "./local-models.js";
import type {StockState,StockSettings,PriceBar} from "./stocks.js";

export type SaveSettingsResult = {
  settings: AppSettings;
  orientError?: string;
};

export type ToolsStatus = {
  toolsEnabled: boolean | null;
};

export type SetupStatus = {
  ollamaReachable: boolean;
  configuredModel?: string;
};

export type LogEntry = {
  ts: string;
  level: "debug" | "info" | "warn" | "error";
  scope: string;
  message: string;
  data?: unknown;
};

export type UpdateCheckResult = {
  ok: boolean;
  version?: string;
  current?: string;
  reason?: string;
};

export type OpenClawDesktopApi = {
  getStockState(): Promise<StockState>;
  saveStockSettings(input: StockSettings): Promise<StockState>;
  collectStocks(): Promise<StockState>;
  cancelStockCollection(): Promise<void>;
  getStockBars(symbol: string): Promise<PriceBar[]>;
  exportStocks(symbol?: string): Promise<{path: string;rows:number}|null>;
  openStockFolder(): Promise<string>;
  getLocalModels(): Promise<LocalModelsState>;
  setLocalModel(input: LocalModelSelection): Promise<{ model: string; contextWindow: number }>;
  getSetupStatus(): Promise<SetupStatus>;
  getSettings(): Promise<AppSettings>;
  saveSettings(settings: AppSettings): Promise<SaveSettingsResult>;
  getToolsStatus(): Promise<ToolsStatus>;
  getStatus(): Promise<GatewayStatus>;
  startGateway(): Promise<GatewayStatus>;
  stopGateway(): Promise<GatewayStatus>;
  restartGateway(): Promise<GatewayStatus>;
  connectGateway(): Promise<GatewayStatus>;
  listAgents(): Promise<AgentSummary[]>;
  listModels(): Promise<ModelChoice[]>;
  listConversations(agentId?: string): Promise<ConversationSummary[]>;
  createConversation(agentId: string): Promise<ConversationSummary>;
  renameConversation(key: string, title: string): Promise<void>;
  deleteConversation(key: string): Promise<void>;
  loadHistory(sessionKey: string, limit?: number): Promise<unknown>;
  sendMessage(input: SendMessageInput): Promise<{ runId: string }>;
  cancelRun(input: CancelRunInput): Promise<CancelRunResult>;
  translatePath(windowsPath: string): Promise<string>;
  chooseFileAccessPaths(): Promise<string[]>;
  chooseAttachmentFiles(): Promise<Attachment[]>;
  orientOpenClaw(paths: string[]): Promise<void>;
  exportConversation(input: ExportInput): Promise<string | null>;
  resolveDroppedFiles(files: File[]): Promise<Attachment[]>;
  dictate(): Promise<string>;
  tailLogs(limit?: number): Promise<LogEntry[]>;
  openLogsFolder(): Promise<void>;
  openLogFile(): Promise<string>;
  getLogsPath(): Promise<{ file: string; folder: string }>;
  runDiagnostics(): Promise<LogEntry[]>;
  checkForUpdates(): Promise<UpdateCheckResult>;
  on<T>(channel: string, handler: (payload: T) => void): () => void;
};

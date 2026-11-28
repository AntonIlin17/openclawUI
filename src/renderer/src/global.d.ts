import type { OpenClawDesktopApi } from "../../shared/ipc";

declare global {
  interface Window {
    openclaw: OpenClawDesktopApi;
  }
}

export {};

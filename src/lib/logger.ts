import { useEffect } from "react";

/**
 * Lightweight browser logger that forwards errors to the server-side logger.
 * Avoid importing server code into the client bundle.
 */
const LOG_ENDPOINT = "/api/log";

function send(level: string, message: string, extra: Record<string, unknown> = {}) {
  // fire-and-forget; never throw from logger
  void fetch(LOG_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ level, msg: message, source: "client", ts: new Date().toISOString(), ...extra }),
    keepalive: true,
  }).catch(() => {});
}

export const logger = {
  debug: (msg: string, extra?: Record<string, unknown>) => send("debug", msg, extra),
  info: (msg: string, extra?: Record<string, unknown>) => send("info", msg, extra),
  warn: (msg: string, extra?: Record<string, unknown>) => send("warn", msg, extra),
  error: (msg: string, extra?: Record<string, unknown>) => send("error", msg, extra),
};

export function useLogger() {
  useEffect(() => {
    const onError = (event: ErrorEvent) => {
      logger.error(event.message, { stack: event.error?.stack });
    };
    const onRejection = (event: PromiseRejectionEvent) => {
      logger.error(String(event.reason), {
        stack: event.reason instanceof Error ? event.reason.stack : undefined,
      });
    };
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);
}

// Auto-capture global errors on import
if (typeof window !== "undefined") {
  window.addEventListener("error", (event) => {
    logger.error(event.message, { stack: event.error?.stack });
  });
  window.addEventListener("unhandledrejection", (event) => {
    logger.error(String(event.reason), {
      stack: event.reason instanceof Error ? event.reason.stack : undefined,
    });
  });
}

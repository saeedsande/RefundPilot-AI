export interface LogEntry {
  timestamp: string;
  message: string;
}

export const logs: LogEntry[] = [];

export function addLog(message: string) {
  logs.unshift({
    timestamp: new Date().toLocaleTimeString(),
    message,
  });
}

export function getLogs() {
  return logs;
}

export function clearLogs() {
  logs.length = 0;
}
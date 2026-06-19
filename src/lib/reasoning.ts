export const reasoningLogs: string[] = [];

export function addReasoningLog(message: string) {
  reasoningLogs.push(
    `[${new Date().toLocaleTimeString()}] ${message}`
  );

  if (reasoningLogs.length > 50) {
    reasoningLogs.shift();
  }
}
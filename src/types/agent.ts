export interface AgentLog {
  timestamp: string;
  step: string;
  status: "success" | "failed" | "info";
}

export interface RefundDecision {
  approved: boolean;
  reason: string;
}
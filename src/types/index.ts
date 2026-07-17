// ============================================================
// SentinelAI — Shared Type Definitions
// ============================================================
// These types are the authoritative source.
// App.tsx re-imports them; do not duplicate here.

export type Page =
  | "login"
  | "dashboard"
  | "ai-investigation"
  | "cases"
  | "crime-map"
  | "network"
  | "analytics"
  | "reports"
  | "evidence"
  | "settings";

export type Theme = "dark" | "light" | "system";

export type Lang = "EN" | "KN";

export type SeverityLevel = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

export type CaseStatus = "ACTIVE" | "REVIEW" | "CLOSED";

export type ReportStatus = "FINAL" | "DRAFT" | "REVIEW";

export interface Case {
  id: string;
  title: string;
  type: string;
  status: CaseStatus;
  priority: SeverityLevel;
  assigned: string;
  updated: string;
  aiScore: number;
}

export interface Report {
  id: string;
  title: string;
  type: string;
  status: ReportStatus;
  date: string;
  author: string;
}

export interface NetworkNode {
  id: string;
  x: number;
  y: number;
  label: string;
  sub: string;
  type: string;
  risk: string;
}

export interface NetworkEdge {
  from: string;
  to: string;
  label: string;
}

export interface TacticalAlert {
  id: string;
  title: string;
  detail: string;
  severity: SeverityLevel;
  time: string;
}

export interface Officer {
  name: string;
  id: string;
  role: string;
  status: "Online" | "Away" | "Offline";
  rank: string;
}

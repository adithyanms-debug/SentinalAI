// ============================================================
// SentinelAI — Application Constants
// ============================================================

export const APP_NAME = "SentinelAI Command Center";
export const APP_VERSION = "4.2.1-SECURE";
export const APP_BUILD = "2026.07.10.stable";
export const ORGANIZATION = "Karnataka State Crime Records Bureau";
export const JURISDICTION = "Bengaluru Central · Karnataka State Police";
export const PROTOCOL = "KSP-SOP-2.4";
export const SUPPORT_EMAIL = "support@sentinelai.ksp.gov.in";

// ── Navigation ──────────────────────────────────────────────
export const NAV_ITEMS = [
  { id: "dashboard",        label: "Dashboard",           labelKN: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್" },
  { id: "ai-investigation", label: "AI Investigation",    labelKN: "AI ತನಿಖೆ" },
  { id: "cases",            label: "Cases",               labelKN: "ಪ್ರಕರಣಗಳು" },
  { id: "crime-map",        label: "Crime Map",           labelKN: "ಅಪರಾಧ ನಕ್ಷೆ" },
  { id: "network",          label: "Network Analysis",    labelKN: "ನೆಟ್‌ವರ್ಕ್ ವಿಶ್ಲೇಷಣೆ" },
  { id: "analytics",        label: "Analytics",           labelKN: "ವಿಶ್ಲೇಷಣೆ" },
  { id: "reports",          label: "Reports",             labelKN: "ವರದಿಗಳು" },
  { id: "evidence",         label: "Evidence Repository", labelKN: "ಸಾಕ್ಷ್ಯ ಭಂಡಾರ" },
] as const;

// ── Severity colours ────────────────────────────────────────
export const SEVERITY_COLORS: Record<string, string> = {
  CRITICAL: "text-red-400 bg-red-500/10 border-red-500/30",
  HIGH:     "text-amber-400 bg-amber-500/10 border-amber-500/30",
  MEDIUM:   "text-blue-400 bg-blue-500/10 border-blue-500/30",
  LOW:      "text-slate-400 bg-slate-500/10 border-slate-500/30",
  ACTIVE:   "text-green-400 bg-green-500/10 border-green-500/30",
  CLOSED:   "text-slate-400 bg-slate-500/10 border-slate-500/30",
  REVIEW:   "text-amber-400 bg-amber-500/10 border-amber-500/30",
  DRAFT:    "text-blue-400 bg-blue-500/10 border-blue-500/30",
  FINAL:    "text-green-400 bg-green-500/10 border-green-500/30",
  ONLINE:   "text-green-400 bg-green-500/10 border-green-500/30",
};

// ── Design tokens ───────────────────────────────────────────
export const COLORS = {
  base:     "#0b0e13",
  surface:  "#111827",
  elevated: "#1a2232",
  blue:     "#3b82f6",
  purple:   "#8b5cf6",
  green:    "#22c55e",
  red:      "#ef4444",
  amber:    "#f59e0b",
  cyan:     "#06b6d4",
} as const;

// ── Role / Permission definitions ───────────────────────────
export const PERMISSIONS = [
  "Case Management",
  "AI Investigation",
  "Evidence Access",
  "Network Analysis",
  "Report Generation",
  "Evidence Upload",
  "Admin View",
] as const;

export const RANKS = [
  "Director General of Police",
  "Inspector General",
  "Deputy Inspector General",
  "Superintendent of Police",
  "Deputy Superintendent",
  "Inspector",
  "Sub-Inspector",
  "Assistant Sub-Inspector",
  "Head Constable",
  "Constable",
] as const;

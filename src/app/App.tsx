// ============================================================
// SentinelAI — Unified Enterprise Design System
// AI-Powered Crime Intelligence & Investigation Platform
// ============================================================

import { useState, useEffect, useRef, useCallback } from "react";
import { Toaster, toast } from "sonner";
import {
  LayoutDashboard, Brain, Folder, Map, Network, BarChart3, FileText,
  Settings, Bell, Search, Shield, Plus, AlertTriangle, Activity,
  Lock, Eye, Zap, Filter, RefreshCw, Clock, CheckCircle, Terminal,
  MapPin, TrendingUp, TrendingDown, ChevronDown, User, Globe,
  Database, Flag, AlertCircle, Radio, Target, Layers, Download,
  MoreHorizontal, X, ExternalLink, UserCheck, Building, Car,
  Fingerprint, Star, ArrowUpRight, ArrowDownRight, Cpu, Wifi, Server,
  GitBranch, Share2, Edit, Send, Mic, Paperclip, Code, ChevronRight,
  ChevronLeft, BarChart2, List, Bookmark, Archive, Tag, MessageSquare,
  Info, LogOut, ScanLine, Users, UserX, Navigation, ZoomIn, ZoomOut,
  Maximize2, RotateCcw, Phone, Hash, Calendar, Crosshair, Circle,
  TriangleAlert, Siren, FileSearch, Sparkles, Bot, MonitorCheck,
  ShieldCheck, ShieldAlert, Gauge, Antenna, Laptop,
  Layers2, FolderOpen, Printer, Share, Copy, ChevronUp, Table2,
  Keyboard, Sun, Moon, Monitor, Volume2, VolumeX, HelpCircle,
  BookOpen, Mail, AlertOctagon, Command, ArrowRight
} from "lucide-react";
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis
} from "recharts";

// ============================================================
// TYPES
// ============================================================

type Page =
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

// ============================================================
// MOCK DATA
// ============================================================

const crimeVolumeData = [
  { month: "JAN", incidents: 312, resolved: 241, predicted: 320 },
  { month: "FEB", incidents: 289, resolved: 198, predicted: 295 },
  { month: "MAR", incidents: 341, resolved: 267, predicted: 350 },
  { month: "APR", incidents: 298, resolved: 225, predicted: 305 },
  { month: "MAY", incidents: 378, resolved: 289, predicted: 370 },
  { month: "JUN", incidents: 421, resolved: 312, predicted: 415 },
  { month: "JUL", incidents: 387, resolved: 298, predicted: 392 },
  { month: "AUG", incidents: 445, resolved: 334, predicted: 440 },
  { month: "SEP", incidents: 398, resolved: 310, predicted: 405 },
  { month: "OCT", incidents: 467, resolved: 341, predicted: 460 },
  { month: "NOV", incidents: 423, resolved: 325, predicted: 430 },
  { month: "DEC", incidents: 389, resolved: 298, predicted: 395 },
];

const categoryData = [
  { name: "Financial Fraud", value: 34, color: "#3b82f6" },
  { name: "Organized Crime", value: 22, color: "#8b5cf6" },
  { name: "Cybercrime", value: 18, color: "#06b6d4" },
  { name: "Drug Trafficking", value: 14, color: "#f59e0b" },
  { name: "Other", value: 12, color: "#64748b" },
];

const activityLog = [
  { time: "16:42:01", type: "INFO", msg: "Sync: Hubballi-Dharwad Node" },
  { time: "16:38:54", type: "WARN", msg: "Auth: Failed attempt from 10.4.x.x" },
  { time: "16:35:18", type: "INFO", msg: "AI: Prediction Model Refreshed" },
  { time: "16:18:22", type: "INFO", msg: "Sync: Bengaluru Central Node" },
  { time: "16:10:05", type: "ALERT", msg: "AWPR: Flagged transaction cluster" },
];

const cases = [
  {
    id: "FIR-2026-0142",
    title: "Bengaluru Crypto Exchange Fraud",
    type: "Financial Fraud",
    status: "ACTIVE",
    priority: "CRITICAL",
    assigned: "Insp. Vikram Singh",
    updated: "2h ago",
    aiScore: 94,
  },
  {
    id: "FIR-2025-8821",
    title: "AWPR Organized Transaction Ring",
    type: "Organized Crime",
    status: "ACTIVE",
    priority: "HIGH",
    assigned: "SI Kavya Rao",
    updated: "4h ago",
    aiScore: 87,
  },
  {
    id: "FIR-2025-7734",
    title: "Coffee Fraud – Chikkamagaluru District",
    type: "Agricultural Fraud",
    status: "REVIEW",
    priority: "MEDIUM",
    assigned: "Insp. Rajan Pillai",
    updated: "1d ago",
    aiScore: 71,
  },
  {
    id: "FIR-2025-6612",
    title: "Staged Vehicle Theft Ring KA-01",
    type: "Vehicle Crime",
    status: "CLOSED",
    priority: "HIGH",
    assigned: "SI Priya Menon",
    updated: "3d ago",
    aiScore: 88,
  },
  {
    id: "FIR-2025-5501",
    title: "Dark Web Narcotics Supply Chain",
    type: "Drug Trafficking",
    status: "ACTIVE",
    priority: "CRITICAL",
    assigned: "Insp. Arjun Das",
    updated: "30m ago",
    aiScore: 96,
  },
];

const tacticalAlerts = [
  {
    id: "ALT-001",
    title: "Stolen Vehicle Match",
    detail: "KA 01 MX 8821 — Black SUV spotted Whitefield",
    severity: "HIGH",
    time: "3m ago",
  },
  {
    id: "ALT-002",
    title: "AWPR Blockchain Flag",
    detail: "Suspicious cluster: 3 wallets ₹42L movement",
    severity: "CRITICAL",
    time: "7m ago",
  },
  {
    id: "ALT-003",
    title: "Network Anomaly Detected",
    detail: "Entity ENTITY_009_PR — behavioral deviation",
    severity: "MEDIUM",
    time: "12m ago",
  },
];

const commandLog = [
  {
    time: "16:44:12",
    user: "Vikram Singh",
    action: "Initiated AI investigation on FIR-2026-0142",
  },
  {
    time: "16:41:07",
    user: "System",
    action: "Auto-flagged transaction cluster FIN_CLU_9821",
  },
  {
    time: "16:38:53",
    user: "Kavya Rao",
    action: "Linked FIR-2025-8821 to Project Orion network",
  },
  {
    time: "16:30:01",
    user: "System",
    action: "AI model v4.2 prediction refresh complete",
  },
];

const networkNodes = [
  { id: "n1", x: 50, y: 35, label: "Karthik S.", sub: "ENTITY_009_PR", type: "primary", risk: "critical" },
  { id: "n2", x: 25, y: 65, label: "KA 01 MX 8821", sub: "Black SUV", type: "vehicle", risk: "high" },
  { id: "n3", x: 72, y: 58, label: "Std. Account", sub: "AC: 009XXX", type: "account", risk: "high" },
  { id: "n4", x: 38, y: 80, label: "IMEI_9281...", sub: "Active Device", type: "device", risk: "medium" },
  { id: "n5", x: 65, y: 78, label: "Project Orion", sub: "Network Hub", type: "network", risk: "critical" },
  { id: "n6", x: 15, y: 42, label: "Wallet 0x4a2", sub: "Crypto", type: "financial", risk: "high" },
];

const networkEdges = [
  { from: "n1", to: "n2", label: "Registered" },
  { from: "n1", to: "n3", label: "Financial Transfer" },
  { from: "n1", to: "n5", label: "AI Linked" },
  { from: "n3", to: "n4", label: "IMEI Linked" },
  { from: "n1", to: "n6", label: "Crypto Link" },
];

const reportsList = [
  { id: "RPT-2026-088", title: "Monthly Crime Intelligence — June 2026", type: "Intelligence", status: "FINAL", date: "2026-07-01", author: "Insp. Vikram Singh" },
  { id: "RPT-2026-087", title: "FIR-2026-0142 Investigation Brief", type: "Case Brief", status: "DRAFT", date: "2026-06-28", author: "Insp. Vikram Singh" },
  { id: "RPT-2026-086", title: "Project Orion Network Analysis", type: "Network Report", status: "FINAL", date: "2026-06-25", author: "SI Kavya Rao" },
  { id: "RPT-2026-085", title: "Q2 Crime Analytics Summary", type: "Analytics", status: "FINAL", date: "2026-06-20", author: "Analyst Team" },
  { id: "RPT-2026-084", title: "AWPR Transaction Pattern Report", type: "Financial", status: "REVIEW", date: "2026-06-18", author: "SI Priya Menon" },
];

// ============================================================
// DESIGN SYSTEM — PRIMITIVE COMPONENTS
// ============================================================

function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(" ");
}

const severityColors: Record<string, string> = {
  CRITICAL: "text-red-400 bg-red-500/10 border-red-500/30",
  HIGH: "text-amber-400 bg-amber-500/10 border-amber-500/30",
  MEDIUM: "text-blue-400 bg-blue-500/10 border-blue-500/30",
  LOW: "text-slate-400 bg-slate-500/10 border-slate-500/30",
  ACTIVE: "text-green-400 bg-green-500/10 border-green-500/30",
  CLOSED: "text-slate-400 bg-slate-500/10 border-slate-500/30",
  REVIEW: "text-amber-400 bg-amber-500/10 border-amber-500/30",
  DRAFT: "text-blue-400 bg-blue-500/10 border-blue-500/30",
  FINAL: "text-green-400 bg-green-500/10 border-green-500/30",
  ONLINE: "text-green-400 bg-green-500/10 border-green-500/30",
};

function Badge({ label, variant = "MEDIUM" }: { label: string; variant?: string }) {
  return (
    <span className={cn(
      "inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider border font-mono",
      severityColors[variant] || severityColors.MEDIUM
    )}>
      {label}
    </span>
  );
}

function SeverityDot({ level }: { level: string }) {
  const colors: Record<string, string> = {
    CRITICAL: "bg-red-500",
    HIGH: "bg-amber-500",
    MEDIUM: "bg-blue-500",
    LOW: "bg-slate-500",
  };
  return <span className={cn("inline-block w-1.5 h-1.5 rounded-full shrink-0", colors[level] || "bg-slate-500")} />;
}

function Btn({
  children, variant = "primary", size = "sm", onClick, className, disabled, icon
}: {
  children?: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "danger" | "ai";
  size?: "xs" | "sm" | "md";
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  icon?: React.ReactNode;
}) {
  const base = "inline-flex items-center gap-1.5 font-medium rounded transition-all duration-150 cursor-pointer select-none shrink-0";
  const sizes = {
    xs: "px-2.5 py-1 text-[11px]",
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
  };
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-500 text-white border border-blue-500/50",
    secondary: "bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10",
    ghost: "hover:bg-white/5 text-slate-400 hover:text-slate-200 border border-transparent",
    danger: "bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30",
    ai: "bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/30",
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(base, sizes[size], variants[variant], disabled && "opacity-40 cursor-not-allowed", className)}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
}

function Card({ children, className, noPad }: { children: React.ReactNode; className?: string; noPad?: boolean }) {
  return (
    <div className={cn(
      "bg-card border border-border rounded-lg",
      !noPad && "p-4",
      className
    )}>
      {children}
    </div>
  );
}

function CardHeader({ title, subtitle, action, icon }: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between mb-4">
      <div className="flex items-center gap-2.5">
        {icon && <div className="text-slate-400">{icon}</div>}
        <div>
          <div className="text-sm font-semibold text-slate-100">{title}</div>
          {subtitle && <div className="text-[11px] text-slate-500 mt-0.5">{subtitle}</div>}
        </div>
      </div>
      {action && <div className="flex items-center gap-2 shrink-0">{action}</div>}
    </div>
  );
}

function StatCard({
  label, value, sub, delta, deltaDir, color, icon
}: {
  label: string; value: string; sub?: string;
  delta?: string; deltaDir?: "up" | "down";
  color?: string; icon?: React.ReactNode;
}) {
  return (
    <Card className="flex-1 min-w-0">
      <div className="flex items-start justify-between mb-2">
        <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">{label}</div>
        {icon && <div className="text-slate-600">{icon}</div>}
      </div>
      <div className={cn("text-2xl font-bold tabular-nums", color || "text-slate-100")}>{value}</div>
      <div className="flex items-center gap-2 mt-1.5">
        {sub && <span className="text-[11px] text-slate-500">{sub}</span>}
        {delta && (
          <span className={cn(
            "inline-flex items-center gap-0.5 text-[10px] font-semibold",
            deltaDir === "up" ? "text-red-400" : "text-green-400"
          )}>
            {deltaDir === "up" ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
            {delta}
          </span>
        )}
      </div>
    </Card>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.12em] mb-2">{children}</div>
  );
}

function Input({
  placeholder, value, onChange, icon, className, type = "text"
}: {
  placeholder?: string; value?: string; onChange?: (v: string) => void;
  icon?: React.ReactNode; className?: string; type?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      {icon && (
        <div className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">{icon}</div>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className={cn(
          "w-full bg-input-background border border-border rounded text-sm text-slate-200 placeholder:text-slate-600",
          "focus:outline-none focus:border-blue-500/50 transition-colors",
          "py-2 pr-3",
          icon ? "pl-8" : "pl-3"
        )}
      />
    </div>
  );
}

// ============================================================
// AI COMPONENTS
// ============================================================

function AIBadge({ score, size = "sm" }: { score: number; size?: "sm" | "md" }) {
  const color = score >= 90 ? "text-purple-300" : score >= 70 ? "text-blue-300" : "text-slate-400";
  return (
    <span className={cn(
      "inline-flex items-center gap-1 font-mono font-medium border rounded",
      "bg-purple-500/10 border-purple-500/20 text-purple-300",
      size === "sm" ? "text-[10px] px-1.5 py-0.5" : "text-xs px-2 py-1"
    )}>
      <Sparkles size={size === "sm" ? 9 : 11} />
      {score}%
    </span>
  );
}

function AIPanel({ children, title, icon }: { children: React.ReactNode; title: string; icon?: React.ReactNode }) {
  return (
    <div className="bg-purple-950/20 border border-purple-500/20 rounded-lg p-4">
      <div className="flex items-center gap-2 mb-3">
        <div className="text-purple-400">{icon || <Bot size={14} />}</div>
        <span className="text-[11px] font-bold text-purple-300 uppercase tracking-wider">{title}</span>
      </div>
      {children}
    </div>
  );
}

function ConfidenceBar({ label, value, color = "#8b5cf6" }: { label: string; value: number; color?: string }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <span className="text-[11px] text-slate-400">{label}</span>
        <span className="text-[11px] font-mono font-semibold text-slate-300">{value}%</span>
      </div>
      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${value}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}

// ============================================================
// SHELL — SIDEBAR
// ============================================================

const navItems: { id: Page; label: string; labelKN: string; icon: any }[] = [
  { id: "dashboard",        label: "Dashboard",           labelKN: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",         icon: LayoutDashboard },
  { id: "ai-investigation", label: "AI Investigation",    labelKN: "AI ತನಿಖೆ",              icon: Brain },
  { id: "cases",            label: "Cases",               labelKN: "ಪ್ರಕರಣಗಳು",             icon: Folder },
  { id: "crime-map",        label: "Crime Map",           labelKN: "ಅಪರಾಧ ನಕ್ಷೆ",           icon: Map },
  { id: "network",          label: "Network Analysis",    labelKN: "ನೆಟ್‌ವರ್ಕ್ ವಿಶ್ಲೇಷಣೆ", icon: Network },
  { id: "analytics",        label: "Analytics",           labelKN: "ವಿಶ್ಲೇಷಣೆ",             icon: BarChart3 },
  { id: "reports",          label: "Reports",             labelKN: "ವರದಿಗಳು",               icon: FileText },
  { id: "evidence",         label: "Evidence Repository", labelKN: "ಸಾಕ್ಷ್ಯ ಭಂಡಾರ",         icon: Archive },
];

function Sidebar({ page, onNavigate, lang }: { page: Page; onNavigate: (p: Page) => void; lang?: "EN" | "KN" }) {
  return (
    <aside className="w-[216px] shrink-0 h-full flex flex-col bg-[#0b0e13] border-r border-white/[0.06]">
      {/* Logo */}
      <div className="px-4 py-4 border-b border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-blue-600 rounded-md flex items-center justify-center shrink-0">
            <Shield size={15} className="text-white" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-100 leading-tight">SentinelAI</div>
            <div className="text-[9px] font-semibold text-slate-600 uppercase tracking-[0.15em] leading-tight">
              Command Center
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {navItems.map(({ id, label, labelKN, icon: Icon }) => {
          const active = page === id;
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={cn(
                "w-full flex items-center gap-2.5 px-2.5 py-2 rounded text-[13px] font-medium transition-all duration-100 text-left group",
                active
                  ? "bg-blue-600/15 text-blue-400 border-l-2 border-blue-500 pl-[9px]"
                  : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200 border-l-2 border-transparent"
              )}
            >
              <Icon size={15} className={active ? "text-blue-400" : "text-slate-500 group-hover:text-slate-300"} />
              {lang === "KN" ? labelKN : label}
            </button>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="px-2 pb-3 space-y-1 border-t border-white/[0.06] pt-3">
        <button
          onClick={() => onNavigate("ai-investigation")}
          className="w-full flex items-center justify-center gap-1.5 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white text-[12px] font-semibold transition-colors"
        >
          <Plus size={13} />
          {lang === "KN" ? "ಹೊಸ ತನಿಖೆ" : "New Investigation"}
        </button>
        <button
          onClick={() => onNavigate("settings")}
          className={cn(
            "w-full flex items-center gap-2.5 px-2.5 py-2 rounded text-[13px] transition-colors group border-l-2",
            page === "settings"
              ? "bg-blue-600/15 text-blue-400 border-blue-500"
              : "text-slate-500 hover:bg-white/[0.04] hover:text-slate-300 border-transparent"
          )}
        >
          <Settings size={14} className={page === "settings" ? "text-blue-400" : "text-slate-500 group-hover:text-slate-300"} />
          {lang === "KN" ? "ಸೆಟ್ಟಿಂಗ್‌ಗಳು" : "Settings"}
        </button>
      </div>
    </aside>
  );
}

// ============================================================
// SHELL — TOP NAVIGATION
// ============================================================

function TopNav({ page, onNavigate, onLogout, onMyProfile, onHelp, onCommandPalette, lang, onLangChange }: {
  page: Page;
  onNavigate: (p: Page) => void;
  onLogout: () => void;
  onMyProfile?: () => void;
  onHelp?: () => void;
  onCommandPalette?: () => void;
  lang?: "EN" | "KN";
  onLangChange?: (l: "EN" | "KN") => void;
}) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen,   setNotifOpen]   = useState(false);
  const [briefOpen,   setBriefOpen]   = useState(false);
  const [notifTab,    setNotifTab]    = useState<"all" | "cases" | "evidence" | "ai" | "system">("all");

  const closeAll = () => { setProfileOpen(false); setNotifOpen(false); setBriefOpen(false); };

  const notifications = [
    { id: 1, title: "AWPR Blockchain Flag",   detail: "Cluster FIN_CLU_9821 — ₹42L movement detected",    time: "3m",  sev: "CRITICAL" },
    { id: 2, title: "Stolen Vehicle Match",   detail: "KA 01 MX 8821 spotted at Whitefield checkpoint",   time: "7m",  sev: "HIGH" },
    { id: 3, title: "AI Model Refreshed",     detail: "Prediction model v4.2.1 updated successfully",     time: "14m", sev: "MEDIUM" },
    { id: 4, title: "New Case Assignment",    detail: "FIR-2026-0198 assigned to Insp. Vikram Singh",     time: "32m", sev: "LOW" },
    { id: 5, title: "Authentication Alert",   detail: "Failed login attempt from 10.4.x.x — logged",      time: "1h",  sev: "HIGH" },
  ];

  return (
    <header className="h-[48px] shrink-0 flex items-center gap-4 px-4 border-b border-white/[0.07] bg-[#0d1117] relative z-30">

      {/* Global search — clicking opens the command palette */}
      <button
        onClick={onCommandPalette}
        className="flex-1 min-w-0 flex items-center gap-2.5 bg-[#0b0e13] border border-white/[0.08] rounded px-2.5 py-[5px] text-left hover:border-white/[0.16] hover:bg-[#0d1520] transition-colors group"
      >
        <Search size={12} className="text-slate-500 shrink-0 group-hover:text-slate-400 transition-colors" />
        <span className="flex-1 text-[12px] text-slate-600 group-hover:text-slate-500 transition-colors">
          Search investigations, FIRs, suspects, evidence...
        </span>
        <kbd className="hidden sm:flex items-center gap-0.5 text-[9px] font-mono text-slate-600 border border-white/[0.08] px-1.5 py-0.5 rounded shrink-0">
          <Command size={9} />K
        </kbd>
      </button>

      {/* Right-side controls */}
      <div className="flex items-center gap-1.5 shrink-0">

        {/* Language toggle */}
        <div className="flex items-center rounded border border-white/[0.08] overflow-hidden text-[10px] font-bold">
          <button onClick={() => onLangChange?.("EN")} className={cn("px-2 py-[5px] transition-colors border-r border-white/[0.08]", lang === "EN" ? "bg-blue-600/20 text-blue-400" : "text-slate-600 hover:text-slate-300 hover:bg-white/5")}>EN</button>
          <button onClick={() => onLangChange?.("KN")} className={cn("px-2 py-[5px] transition-colors", lang === "KN" ? "bg-blue-600/20 text-blue-400" : "text-slate-600 hover:text-slate-300 hover:bg-white/5")}>ಕನ್ನಡ</button>
        </div>

        {/* Divider */}
        <div className="h-4 w-px bg-white/[0.08]" />

        {/* Generate Brief dropdown */}
        <div className="relative">
          <Btn variant="secondary" size="xs" icon={<Sparkles size={11} />}
            onClick={() => { setBriefOpen(p => !p); setNotifOpen(false); setProfileOpen(false); }}>
            Generate Brief
          </Btn>
          {briefOpen && (
            <div className="absolute right-0 top-full mt-1 w-64 bg-[#1a2232] border border-white/[0.1] rounded-lg shadow-2xl z-50">
              <div className="px-4 py-2.5 border-b border-white/[0.08]">
                <div className="text-[11px] font-bold text-slate-200">Intelligence Brief</div>
                <div className="text-[10px] text-slate-500">Select a template to generate</div>
              </div>
              <div className="py-1">
                {[
                  { icon: FileText,  label: "Daily Situation Report" },
                  { icon: Brain,     label: "AI Investigation Summary" },
                  { icon: BarChart3, label: "Analytics Overview" },
                  { icon: Network,   label: "Network Intelligence Report" },
                  { icon: Target,    label: "Hotspot Assessment" },
                ].map(({ icon: Icon, label }) => (
                  <button key={label} onClick={closeAll}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-[12px] text-slate-400 hover:bg-white/[0.05] hover:text-slate-200 transition-colors text-left">
                    <Icon size={12} className="text-slate-500 shrink-0" />
                    {label}
                  </button>
                ))}
              </div>
              <div className="px-3 pb-3 pt-1 border-t border-white/[0.06]">
                <Btn variant="primary" size="sm" className="w-full justify-center" icon={<Download size={11} />} onClick={closeAll}>
                  Export as PDF
                </Btn>
              </div>
            </div>
          )}
        </div>

        {/* Open Investigation */}
        <Btn variant="primary" size="xs" icon={<Radio size={11} />}
          onClick={() => onNavigate("ai-investigation")}>
          Open Investigation
        </Btn>

        {/* Notifications */}
        <div className="relative">
          <button onClick={() => { setNotifOpen(p => !p); setBriefOpen(false); setProfileOpen(false); }}
            className="relative p-1.5 rounded text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-colors">
            <Bell size={15} />
            <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-red-500 rounded-full flex items-center justify-center text-[8px] font-bold text-white">
              {notifications.length}
            </span>
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-full mt-1 w-96 bg-[#111827] border border-white/[0.1] rounded-xl shadow-2xl z-50 overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <Bell size={13} className="text-slate-400" />
                  <span className="text-[13px] font-bold text-slate-100">Notification Center</span>
                  <span className="px-1.5 py-0.5 rounded-full bg-red-500/20 text-red-400 text-[9px] font-bold">{notifications.length}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => { toast.success("All notifications marked as read"); }}
                    className="text-[10px] text-blue-400 hover:text-blue-300 transition-colors font-medium">Mark all read</button>
                  <button onClick={closeAll} className="p-1 rounded text-slate-600 hover:text-slate-300 hover:bg-white/5 transition-colors"><X size={12} /></button>
                </div>
              </div>

              {/* Search */}
              <div className="px-3 py-2 border-b border-white/[0.06]">
                <div className="flex items-center gap-2 bg-white/[0.04] border border-white/[0.06] rounded px-2.5 py-1.5">
                  <Search size={11} className="text-slate-500 shrink-0" />
                  <input placeholder="Search notifications..." className="flex-1 bg-transparent text-[11px] text-slate-300 placeholder:text-slate-600 focus:outline-none" />
                </div>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-white/[0.06] px-2 overflow-x-auto">
                {([
                  { id: "all",      label: "All",      count: notifications.length },
                  { id: "cases",    label: "Cases",    count: 1 },
                  { id: "ai",       label: "AI Alerts", count: 2 },
                  { id: "system",   label: "System",   count: 1 },
                  { id: "evidence", label: "Evidence", count: 0 },
                ] as const).map(t => (
                  <button key={t.id} onClick={() => setNotifTab(t.id)}
                    className={cn("flex items-center gap-1.5 px-3 py-2 text-[10px] font-semibold whitespace-nowrap border-b-2 -mb-px transition-colors",
                      notifTab === t.id ? "text-blue-400 border-blue-500" : "text-slate-600 border-transparent hover:text-slate-400"
                    )}>
                    {t.label}
                    {t.count > 0 && <span className="px-1 py-0.5 rounded-full bg-white/10 text-[9px]">{t.count}</span>}
                  </button>
                ))}
              </div>

              {/* List */}
              <div className="max-h-[280px] overflow-y-auto divide-y divide-white/[0.04]">
                {notifications
                  .filter(n => {
                    if (notifTab === "all") return true;
                    if (notifTab === "cases") return n.sev === "LOW";
                    if (notifTab === "ai") return n.sev === "MEDIUM" || n.title.includes("AI");
                    if (notifTab === "system") return n.title.includes("Auth");
                    if (notifTab === "evidence") return false;
                    return true;
                  })
                  .map((n) => (
                    <div key={n.id} onClick={closeAll}
                      className="flex items-start gap-3 px-4 py-3 hover:bg-white/[0.025] transition-colors cursor-pointer group">
                      <div className="mt-0.5 shrink-0">
                        <SeverityDot level={n.sev} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-[11px] font-semibold text-slate-200 leading-snug">{n.title}</div>
                          <span className="text-[9px] text-slate-600 font-mono shrink-0 mt-0.5">{n.time}m ago</span>
                        </div>
                        <div className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">{n.detail}</div>
                      </div>
                    </div>
                  ))}
                {notifTab === "evidence" && (
                  <div className="py-10 text-center text-[11px] text-slate-600">
                    No evidence notifications
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="px-4 py-2.5 border-t border-white/[0.06] flex items-center justify-between">
                <button onClick={() => { closeAll(); toast.info("Notification history — available in production"); }}
                  className="text-[11px] text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1">
                  View all notifications <ArrowRight size={10} />
                </button>
                <button onClick={() => { closeAll(); onNavigate("settings"); }}
                  className="text-[10px] text-slate-600 hover:text-slate-400 transition-colors flex items-center gap-1">
                  <Settings size={10} /> Notification Settings
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="h-4 w-px bg-white/[0.08]" />

        {/* Profile dropdown */}
        <div className="relative">
          <button onClick={() => { setProfileOpen(p => !p); setNotifOpen(false); setBriefOpen(false); }}
            className="flex items-center gap-2 rounded px-1.5 py-1 hover:bg-white/5 transition-colors">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shrink-0">
              <span className="text-[9px] font-bold text-white">VS</span>
            </div>
            <span className="hidden xl:block text-[11px] font-medium text-slate-300">Vikram Singh</span>
            <ChevronDown size={11} className={cn("text-slate-600 transition-transform duration-150", profileOpen && "rotate-180")} />
          </button>
          {profileOpen && (
            <div className="absolute right-0 top-full mt-1 w-52 bg-[#1a2232] border border-white/[0.1] rounded-lg shadow-2xl z-50">
              <div className="px-4 py-3 border-b border-white/[0.08]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shrink-0">
                    <span className="text-[10px] font-bold text-white">VS</span>
                  </div>
                  <div>
                    <div className="text-[12px] font-semibold text-slate-100">Insp. Vikram Singh</div>
                    <div className="text-[10px] text-slate-500">IPS-001 · Bengaluru Central</div>
                  </div>
                </div>
              </div>
              <div className="py-1">
                {[
                  { icon: User,     label: "My Profile",  action: () => { closeAll(); onMyProfile?.(); } },
                  { icon: Settings, label: "Settings",    action: () => { closeAll(); onNavigate("settings"); } },
                  { icon: Info,     label: "Help Center", action: () => { closeAll(); onHelp?.(); } },
                ].map(({ icon: Icon, label, action }) => (
                  <button key={label} onClick={action}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-[12px] text-slate-400 hover:bg-white/[0.05] hover:text-slate-200 transition-colors">
                    <Icon size={12} className="text-slate-500 shrink-0" />
                    {label}
                  </button>
                ))}
              </div>
              <div className="border-t border-white/[0.08] py-1">
                <button onClick={() => { closeAll(); onLogout(); }}
                  className="w-full flex items-center gap-2.5 px-4 py-2 text-[12px] text-red-400/80 hover:bg-red-500/[0.06] hover:text-red-400 transition-colors">
                  <LogOut size={12} className="shrink-0" />
                  Log Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Click-outside overlay */}
      {(profileOpen || notifOpen || briefOpen) && (
        <div className="fixed inset-0 z-20" onClick={closeAll} />
      )}
    </header>
  );
}

// ============================================================
// SHELL — STATUS FOOTER
// ============================================================

function StatusFooter() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <footer className="h-[30px] shrink-0 flex items-center justify-between px-5 border-t border-white/[0.06] bg-[#0b0e13] text-[10px] font-mono select-none">
      <div className="flex items-center gap-4 text-slate-600">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse inline-block" />
          <span className="text-green-500 font-semibold">System Operational</span>
        </span>
        <span className="text-slate-700">·</span>
        <span className="flex items-center gap-1 text-slate-600">
          <RefreshCw size={9} />
          Synced 2m ago
        </span>
        <span className="text-slate-700">·</span>
        <span className="flex items-center gap-1 text-slate-600">
          <Globe size={9} />
          Bengaluru Central
        </span>
      </div>
      <div className="flex items-center gap-4 text-slate-600">
        <span>{time.toLocaleTimeString()}</span>
        <span className="text-slate-700">·</span>
        <span className="flex items-center gap-1.5 text-green-500/80 font-semibold">
          <Lock size={9} />
          Secure Session
        </span>
      </div>
    </footer>
  );
}

// ============================================================
// PAGE — LOGIN (Secure Command Gateway)
// ============================================================

function LoginPage({ onLogin, onBack }: { onLogin: () => void; onBack?: () => void }) {
  const [officerId, setOfficerId] = useState("");
  const [encKey, setEncKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 1400);
  };

  return (
    <div className="h-full w-full flex flex-col bg-[#0b0e13]">
      {/* Header bar */}
      <div className="h-10 flex items-center justify-between px-6 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <Shield size={13} className="text-blue-500" />
          <span className="text-[11px] font-bold text-slate-300">SentinelAI</span>
          <span className="text-[10px] text-slate-600 ml-2">· v4.2.1-SECURE</span>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded border border-amber-500/20 bg-amber-500/5">
          <TriangleAlert size={10} className="text-amber-500" />
          <span className="text-[10px] font-semibold text-amber-400 uppercase tracking-wider">Authorized Personnel Only</span>
        </div>
        <div className="flex items-center gap-4">
          {onBack && (
            <button onClick={onBack} className="flex items-center gap-1 text-[10px] text-slate-600 hover:text-slate-400 transition-colors">
              <ChevronLeft size={10} />
              Back to Portal
            </button>
          )}
          <span className="text-[10px] font-mono text-slate-600">
            {time.toLocaleTimeString()} · Bengaluru Node · KSP-SOP-2.4
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 grid grid-cols-2 gap-0">
        {/* Left: System Status */}
        <div className="flex flex-col justify-center px-16 py-10 border-r border-white/[0.06]">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
                <Shield size={18} className="text-white" />
              </div>
              <div>
                <div className="text-xl font-bold text-slate-100">SentinelAI Portal</div>
                <div className="text-[11px] text-slate-500">Accessing Karnataka State Police Intelligence Network.</div>
              </div>
            </div>
            <p className="text-[12px] text-slate-500 leading-relaxed">
              All actions are logged and audited in real-time under KSP-SOP 2.4.
            </p>
          </div>

          {/* Status grid */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { label: "System Status", value: "OPERATIONAL", color: "text-green-400", dot: "bg-green-500" },
              { label: "AI Engine", value: "ACTIVE (V4.2.1)", color: "text-green-400", dot: "bg-green-500" },
              { label: "Database", value: "CONNECTED", color: "text-green-400", dot: "bg-green-500" },
              { label: "Audit Log", value: "STREAMING", color: "text-green-400", dot: "bg-green-500" },
            ].map((s) => (
              <div key={s.label} className="bg-[#111827] border border-white/[0.07] rounded-lg p-3">
                <div className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-1.5">{s.label}</div>
                <div className="flex items-center gap-1.5">
                  <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", s.dot)} />
                  <span className={cn("text-[12px] font-bold font-mono", s.color)}>{s.value}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Activity log */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Recent Activity Log</div>
              <div className="flex items-center gap-1">
                <div className="w-1 h-1 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[9px] text-red-400 font-semibold">LIVE</span>
              </div>
            </div>
            <div className="space-y-1.5">
              {activityLog.map((entry, i) => (
                <div key={i} className="flex items-start gap-2 text-[10px] font-mono">
                  <span className="text-slate-600 shrink-0">{entry.time}</span>
                  <span className={cn(
                    "shrink-0 font-bold",
                    entry.type === "ALERT" ? "text-red-400" :
                    entry.type === "WARN" ? "text-amber-400" : "text-slate-500"
                  )}>[{entry.type}]</span>
                  <span className="text-slate-400">{entry.msg}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Login Form */}
        <div className="flex items-center justify-center px-16 py-10">
          <div className="w-full max-w-sm">
            <div className="bg-[#111827] border border-white/[0.08] rounded-xl p-7">
              <div className="mb-6">
                <div className="text-base font-bold text-slate-100 mb-1">Officer Sign-In</div>
                <div className="text-[12px] text-slate-500">Sign in to access your secure workspace.</div>
              </div>

              <div className="space-y-4 mb-5">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Officer ID
                  </label>
                  <Input
                    placeholder="SDP-XXXX-2024"
                    value={officerId}
                    onChange={setOfficerId}
                    icon={<User size={12} />}
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Password</label>
                    <button className="text-[10px] text-blue-400 hover:text-blue-300 transition-colors">Forgot Password?</button>
                  </div>
                  <Input
                    placeholder="••••••••••••"
                    type="password"
                    value={encKey}
                    onChange={setEncKey}
                    icon={<Lock size={12} />}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="remember" className="w-3 h-3 rounded border border-white/20 bg-[#0d1117] accent-blue-500 cursor-pointer" />
                  <label htmlFor="remember" className="text-[11px] text-slate-500 cursor-pointer select-none">Remember this device</label>
                </div>
              </div>

              {/* Security indicators */}
              <div className="grid grid-cols-2 gap-2 mb-5">
                {[
                  { icon: ShieldCheck, label: "JWT Protected", ok: true },
                  { icon: MonitorCheck, label: "MAC Enabled", ok: true },
                  { icon: Lock, label: "Encrypted", ok: true },
                  { icon: Activity, label: "Audit Logger", ok: true },
                ].map(({ icon: Icon, label, ok }) => (
                  <div key={label} className="flex items-center gap-1.5 text-[10px] text-slate-400">
                    <CheckCircle size={11} className={ok ? "text-green-500" : "text-slate-600"} />
                    {label}
                  </div>
                ))}
              </div>

              <button
                onClick={handleLogin}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold rounded-lg transition-colors disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <RefreshCw size={13} className="animate-spin" />
                    Logging in...
                  </>
                ) : (
                  <>
                    <Lock size={13} />
                    Log In
                  </>
                )}
              </button>

              <div className="mt-3 text-center text-[10px] text-slate-600 font-mono">
                Secure Session 201-773-SOP-20
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="h-9 flex items-center justify-between px-6 border-t border-white/[0.06] text-[10px] font-mono text-slate-700">
        <span>V.4.2.1-SECURE · Official Portal: Karnataka State Police</span>
        <div className="flex items-center gap-5">
          <button className="hover:text-slate-500 transition-colors">Security Protocols</button>
          <button className="hover:text-slate-500 transition-colors">KSP Intranet</button>
          <button className="hover:text-slate-500 transition-colors">Support Desk</button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// PAGE — DASHBOARD (Operational Command Center)
// ============================================================

function DashboardPage() {
  return (
    <div className="flex flex-col h-full overflow-auto gap-4 p-5">
      {/* KPI Row */}
      <div className="flex gap-3 shrink-0">
        <StatCard
          label="Active Investigations"
          value="1,284"
          sub="Bengaluru District"
          delta="+3.2%"
          deltaDir="up"
          color="text-slate-100"
          icon={<Folder size={14} />}
        />
        <StatCard
          label="Critical Alerts"
          value="47"
          sub="12 unreviewed"
          delta="+8"
          deltaDir="up"
          color="text-red-400"
          icon={<AlertTriangle size={14} />}
        />
        <StatCard
          label="AI Insights"
          value="84"
          sub="Generated today"
          delta="+12"
          deltaDir="down"
          color="text-purple-400"
          icon={<Brain size={14} />}
        />
        <StatCard
          label="Reports"
          value="23"
          sub="6 pending review"
          delta="-2"
          deltaDir="down"
          color="text-blue-400"
          icon={<FileText size={14} />}
        />
      </div>

      {/* Main area */}
      <div className="flex gap-3 flex-1 min-h-0">
        {/* Map + Bottom panels (left column) */}
        <div className="flex flex-col flex-1 min-w-0 gap-3">
          {/* Map */}
          <Card noPad className="flex-1 min-h-0 relative overflow-hidden">
            <div className="absolute inset-0 flex flex-col">
              {/* Map header */}
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.06] bg-[#0d1117]/60 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <MapPin size={12} className="text-blue-400" />
                  <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">Karnataka Jurisdiction Overview</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge label="LIVE" variant="ACTIVE" />
                  <div className="flex items-center gap-1">
                    {[ZoomIn, ZoomOut, Maximize2, RotateCcw, Layers].map((Icon, i) => (
                      <button key={i} className="p-1 rounded text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-colors">
                        <Icon size={12} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Map canvas */}
              <div className="flex-1 relative bg-[#0a1220]">
                <TacticalMapSVG />
                {/* Overlays */}
                <div className="absolute top-3 right-3 flex flex-col gap-1.5">
                  {[
                    { label: "Crime Zones", color: "bg-red-500/70", active: true },
                    { label: "Patrol Units", color: "bg-blue-500/70", active: true },
                    { label: "Predictions", color: "bg-purple-500/70", active: true },
                  ].map((l) => (
                    <div key={l.label} className="flex items-center gap-1.5 bg-[#0d1117]/80 rounded px-2 py-1 backdrop-blur-sm">
                      <span className={cn("w-2 h-2 rounded-full", l.color)} />
                      <span className="text-[10px] text-slate-400">{l.label}</span>
                    </div>
                  ))}
                </div>
                {/* Scale */}
                <div className="absolute bottom-2 left-3 flex items-center gap-1.5 text-[9px] text-slate-600 font-mono">
                  <span className="w-12 h-px bg-slate-600 block" />
                  10 km
                </div>
                {/* Coordinates */}
                <div className="absolute bottom-2 right-3 font-mono text-[9px] text-slate-600">
                  12.9716° N · 77.5946° E
                </div>
              </div>
            </div>
          </Card>

          {/* Bottom row: tables + chart */}
          <div className="flex gap-3 h-48 shrink-0">
            {/* High Priority Cases */}
            <Card className="flex-1 min-w-0 !p-0 overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-3 py-2.5 border-b border-white/[0.06]">
                <div className="flex items-center gap-1.5">
                  <Flag size={12} className="text-red-400" />
                  <span className="text-[11px] font-semibold text-slate-300">High Priority Cases</span>
                </div>
                <Btn variant="ghost" size="xs">View All</Btn>
              </div>
              <div className="flex-1 overflow-y-auto">
                {cases.slice(0, 3).map((c) => (
                  <div key={c.id} className="flex items-center gap-2 px-3 py-2 border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                    <SeverityDot level={c.priority} />
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-mono text-blue-400 truncate">{c.id}</div>
                      <div className="text-[11px] text-slate-400 truncate">{c.title}</div>
                    </div>
                    <Badge label={c.priority} variant={c.priority} />
                  </div>
                ))}
              </div>
            </Card>

            {/* Crime Volume */}
            <Card className="w-52 shrink-0 !p-3 flex flex-col">
              <div className="flex items-center gap-1.5 mb-2">
                <TrendingUp size={12} className="text-blue-400" />
                <span className="text-[11px] font-semibold text-slate-300">Crime Volume</span>
              </div>
              <div className="text-xl font-bold text-slate-100 font-mono">4,281</div>
              <div className="text-[10px] text-red-400 mb-2">▲ 2.4% this month</div>
              <div className="flex-1">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={crimeVolumeData.slice(-6)}>
                    <defs>
                      <linearGradient id="cvGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="incidents" stroke="#3b82f6" fill="url(#cvGrad)" strokeWidth={1.5} dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Tactical Alerts */}
            <Card className="flex-1 min-w-0 !p-0 overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-3 py-2.5 border-b border-white/[0.06]">
                <div className="flex items-center gap-1.5">
                  <Siren size={12} className="text-amber-400" />
                  <span className="text-[11px] font-semibold text-slate-300">Tactical Alerts</span>
                </div>
                <div className="w-4 h-4 rounded-full bg-red-500 flex items-center justify-center">
                  <span className="text-[8px] font-bold text-white">{tacticalAlerts.length}</span>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto">
                {tacticalAlerts.map((a) => (
                  <div key={a.id} className="px-3 py-2 border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <SeverityDot level={a.severity} />
                      <span className="text-[11px] font-semibold text-slate-300">{a.title}</span>
                      <span className="ml-auto text-[10px] text-slate-600 font-mono">{a.time}</span>
                    </div>
                    <div className="text-[10px] text-slate-500 pl-3">{a.detail}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Right: AI Analysis + Command Log */}
        <div className="w-[300px] shrink-0 flex flex-col gap-3">
          {/* AI Panel */}
          <Card className="shrink-0">
            {/* Panel header with confidence score prominently */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Sparkles size={13} className="text-purple-400" />
                <div>
                  <div className="text-[12px] font-bold text-slate-100">AI Analysis</div>
                  <div className="text-[10px] text-slate-600">Real-time Intelligence · SENTINEL v4.2</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold font-mono text-purple-400 leading-tight">98%</div>
                <div className="text-[9px] text-slate-600">Confidence</div>
              </div>
            </div>

            <AIPanel title="Key Findings" icon={<Brain size={12} />}>
              <div className="space-y-2 text-[11px] text-slate-300 leading-relaxed">
                <div className="flex items-start gap-1.5 pb-2 border-b border-white/5">
                  <SeverityDot level="CRITICAL" />
                  <p><span className="text-purple-300 font-semibold">AWPR Watch:</span> Staged smurfing across 3 wallets. Orion network link confirmed.</p>
                </div>
                <div className="flex items-start gap-1.5">
                  <SeverityDot level="HIGH" />
                  <p><span className="text-blue-300 font-semibold">Behavioural:</span> ENTITY_009_PR ↔ FIN_CLU_9821 correlation at 98.4%.</p>
                </div>
              </div>
            </AIPanel>

            <div className="mt-3 space-y-1.5">
              <SectionLabel>Flagged Evidence</SectionLabel>
              {[
                { id: "AWPR-WATCH-021", label: "Financial match alert", conf: 94 },
                { id: "BEHAVIORAL-0090", label: "Pattern deviation flag", conf: 87 },
              ].map((e) => (
                <div key={e.id} className="flex items-center gap-2 p-2 rounded bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.05] transition-colors cursor-pointer">
                  <ScanLine size={11} className="text-slate-500 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] font-mono text-blue-400">{e.id}</div>
                    <div className="text-[10px] text-slate-500">{e.label}</div>
                  </div>
                  <AIBadge score={e.conf} />
                </div>
              ))}
            </div>

            <Btn variant="ai" size="sm" className="w-full mt-3 justify-center" icon={<Zap size={11} />}>
              Deploy Intel Brief
            </Btn>
          </Card>

          {/* Command Log — flex-1 gives it the remaining height */}
          <Card className="flex-1 min-h-0 !p-0 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-3 py-2.5 border-b border-white/[0.06]">
              <div className="flex items-center gap-1.5">
                <Terminal size={12} className="text-slate-400" />
                <span className="text-[11px] font-semibold text-slate-300">Command Log</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] font-mono text-slate-600">LIVE</span>
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {[...commandLog, ...commandLog.slice(0, 2)].map((entry, i) => (
                <div key={i} className="text-[10px] font-mono space-y-0.5 pb-2 border-b border-white/[0.04] last:border-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-slate-600 shrink-0">{entry.time}</span>
                    <span className="text-blue-400 font-semibold truncate">{entry.user}</span>
                  </div>
                  <div className="text-slate-400 pl-1 leading-relaxed">{entry.action}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Tactical Map SVG Component
function TacticalMapSVG() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-60" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
      {/* Grid */}
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(59,130,246,0.08)" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="800" height="400" fill="url(#grid)" />

      {/* Road network */}
      <g stroke="rgba(148,163,184,0.2)" strokeWidth="1.5" fill="none">
        <path d="M 0 200 Q 200 180 400 200 Q 600 220 800 200" />
        <path d="M 400 0 Q 380 200 400 400" />
        <path d="M 100 50 L 300 180 L 500 220 L 700 350" />
        <path d="M 0 300 L 200 280 L 400 300 L 800 320" />
        <path d="M 200 0 L 220 400" />
        <path d="M 600 0 L 580 400" />
      </g>

      {/* Crime heat zones */}
      <circle cx="300" cy="210" r="60" fill="rgba(239,68,68,0.12)" />
      <circle cx="300" cy="210" r="35" fill="rgba(239,68,68,0.18)" />
      <circle cx="560" cy="170" r="45" fill="rgba(239,68,68,0.10)" />
      <circle cx="560" cy="170" r="25" fill="rgba(239,68,68,0.16)" />
      <circle cx="180" cy="290" r="30" fill="rgba(239,68,68,0.10)" />
      <circle cx="420" cy="130" r="25" fill="rgba(245,158,11,0.15)" />

      {/* AI prediction zones */}
      <circle cx="650" cy="270" r="40" fill="rgba(139,92,246,0.08)" stroke="rgba(139,92,246,0.2)" strokeWidth="1" strokeDasharray="4 2" />
      <circle cx="200" cy="150" r="30" fill="rgba(139,92,246,0.06)" stroke="rgba(139,92,246,0.15)" strokeWidth="1" strokeDasharray="4 2" />

      {/* Location markers */}
      <circle cx="300" cy="210" r="5" fill="#ef4444" />
      <circle cx="300" cy="210" r="9" fill="none" stroke="#ef4444" strokeWidth="1" opacity="0.5" />
      <circle cx="560" cy="170" r="4" fill="#ef4444" />
      <circle cx="180" cy="290" r="4" fill="#f59e0b" />
      <circle cx="420" cy="130" r="4" fill="#f59e0b" />
      <circle cx="650" cy="270" r="4" fill="#8b5cf6" />
      <circle cx="700" cy="100" r="3" fill="#22c55e" />
      <circle cx="450" cy="320" r="3" fill="#22c55e" />
      <circle cx="150" cy="80" r="3" fill="#22c55e" />

      {/* Labels */}
      <text x="295" y="235" fontSize="8" fill="rgba(239,68,68,0.8)" fontFamily="monospace">ZONE-A</text>
      <text x="555" y="193" fontSize="8" fill="rgba(239,68,68,0.8)" fontFamily="monospace">ZONE-B</text>
      <text x="350" y="215" fontSize="9" fill="rgba(148,163,184,0.4)" fontFamily="monospace">Bengaluru</text>
      <text x="640" y="290" fontSize="8" fill="rgba(139,92,246,0.7)" fontFamily="monospace">PRED-01</text>
    </svg>
  );
}

// ============================================================
// PAGE — AI INVESTIGATION WORKSPACE
// ============================================================

function AIInvestigationPage() {
  const [tab, setTab] = useState<"chat" | "timeline" | "evidence" | "reports">("chat");
  const [input, setInput] = useState("");

  const tabs = ["chat", "timeline", "evidence", "reports"] as const;

  const messages = [
    {
      role: "user",
      content: "Cross reference the financial activity of suspect \"Black Stag\" across 7 days of the previous week.",
      time: "09:24:12",
    },
    {
      role: "ai",
      content: "Analysis complete. Found 4 high-value digital transactions flagged within 72 hours. All transactions routed through 3 intermediary accounts (FIN_ACC_4421, FIN_ACC_8832, FIN_ACC_0091) before reaching primary wallet. Pattern consistent with Staged Smurfing.\n\nNOT CONFIRMED: A direct link to Project Orion has not yet been verified through legal intercept.",
      time: "09:24:18",
      findings: [{ label: "AWPR Blockchain Flag", id: "FIN_CLU_9821", conf: 94 }],
    },
    {
      role: "user",
      content: "What was the total exposure amount and which accounts were involved?",
      time: "09:25:44",
    },
    {
      role: "ai",
      content: "Total financial exposure: ₹1.2 Crore across 8 transactions. ₹42L flagged for immediate review.\n\nPrimary accounts: HDFC-XXX-4421, Kotak-XXX-8832. Secondary: SBI-XXX-0091 (dormant 6mo). Confidence correlation: 98.4%.",
      time: "09:25:51",
    },
  ];

  return (
    <div className="flex h-full overflow-hidden gap-0">
      {/* Left: Document panel */}
      <div className="w-[280px] shrink-0 flex flex-col border-r border-white/[0.06] bg-[#0d1117]">
        <div className="px-4 py-3 border-b border-white/[0.06]">
          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Investigation</div>
          <div className="text-sm font-bold text-slate-100">FIR-2026-0142</div>
          <div className="text-[11px] text-slate-500">Bengaluru Crypto Exchange Fraud</div>
          <div className="flex items-center gap-1.5 mt-2">
            <Badge label="ACTIVE" variant="ACTIVE" />
            <Badge label="CRITICAL" variant="CRITICAL" />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex px-2 py-1.5 gap-0.5 border-b border-white/[0.06]">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "flex-1 py-1 text-[10px] font-semibold rounded capitalize transition-colors",
                tab === t ? "bg-blue-600/20 text-blue-400" : "text-slate-600 hover:text-slate-400"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {tab === "chat" && (
            <>
              {[
                { icon: Users, label: "Karthik S.", sub: "ENTITY_009_PR · Primary Suspect", color: "text-red-400" },
                { icon: Car, label: "KA 01 MX 8821", sub: "Black SUV · Registered Asset", color: "text-amber-400" },
                { icon: Database, label: "FIN_CLU_9821", sub: "Transaction Cluster", color: "text-blue-400" },
                { icon: Network, label: "Project Orion", sub: "Criminal Network Hub", color: "text-purple-400" },
              ].map(({ icon: Icon, label, sub, color }) => (
                <button key={label} className="w-full flex items-center gap-2.5 p-2 rounded bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.06] transition-colors text-left">
                  <div className={cn("shrink-0", color)}><Icon size={13} /></div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-slate-300 truncate">{label}</div>
                    <div className="text-[10px] text-slate-600 truncate">{sub}</div>
                  </div>
                </button>
              ))}
            </>
          )}
          {tab === "timeline" && (
            <div className="space-y-3">
              {[
                { date: "2024-01-12", event: "Initial FIR registered", type: "info" },
                { date: "2024-02-04", event: "AI linked to Project Orion network", type: "ai" },
                { date: "2024-02-18", event: "Financial cluster FIN_CLU_9821 flagged", type: "alert" },
                { date: "2024-03-01", event: "AWPR Blockchain evidence secured", type: "evidence" },
                { date: "2024-03-28", event: "Case escalated to CRITICAL", type: "alert" },
              ].map((e, i) => (
                <div key={i} className="flex gap-2.5">
                  <div className="flex flex-col items-center">
                    <div className={cn("w-2 h-2 rounded-full shrink-0 mt-0.5",
                      e.type === "alert" ? "bg-red-500" : e.type === "ai" ? "bg-purple-500" : e.type === "evidence" ? "bg-amber-500" : "bg-blue-500"
                    )} />
                    {i < 4 && <div className="w-px flex-1 bg-white/[0.06] my-1" />}
                  </div>
                  <div className="pb-2">
                    <div className="text-[10px] font-mono text-slate-600">{e.date}</div>
                    <div className="text-[11px] text-slate-300">{e.event}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {tab === "evidence" && (
            <div className="space-y-2">
              {[
                { id: "EVD-001", type: "Financial Record", status: "Verified" },
                { id: "EVD-002", type: "CCTV Footage", status: "Pending" },
                { id: "EVD-003", type: "Call Records", status: "Verified" },
                { id: "EVD-004", type: "Crypto Ledger", status: "AI Analyzed" },
              ].map((e) => (
                <div key={e.id} className="p-2 rounded bg-white/[0.03] border border-white/[0.05]">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-[10px] font-mono text-blue-400">{e.id}</span>
                    <Badge label={e.status} variant={e.status === "Verified" ? "ACTIVE" : e.status === "AI Analyzed" ? "MEDIUM" : "REVIEW"} />
                  </div>
                  <div className="text-[11px] text-slate-400">{e.type}</div>
                </div>
              ))}
            </div>
          )}
          {tab === "reports" && (
            <div className="space-y-2">
              {reportsList.slice(0, 3).map((r) => (
                <div key={r.id} className="p-2 rounded bg-white/[0.03] border border-white/[0.05] cursor-pointer hover:bg-white/[0.05] transition-colors">
                  <div className="text-[10px] font-mono text-blue-400">{r.id}</div>
                  <div className="text-[11px] text-slate-300 mt-0.5 leading-snug">{r.title}</div>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="text-[10px] text-slate-600">{r.date}</span>
                    <Badge label={r.status} variant={r.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Center: Chat interface */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#0d1117]">
        {/* Chat toolbar */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.06] shrink-0">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <Bot size={12} className="text-purple-400" />
            <span>SentinelAI v4.2</span>
            <span className="text-slate-700">·</span>
            <span className="font-mono text-slate-600">FIR-2026-0142</span>
            <span className="text-slate-700">·</span>
            <div className="flex items-center gap-1 text-green-500">
              <div className="w-1 h-1 rounded-full bg-green-500" />
              <span className="text-[10px] font-semibold">Context Active</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <Btn variant="ghost" size="xs" icon={<Mic size={11} />}>Voice</Btn>
            <Btn variant="ghost" size="xs" icon={<Share size={11} />}>Save</Btn>
            <Btn variant="secondary" size="xs" icon={<Download size={11} />}>Export PDF</Btn>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={cn("flex gap-3", m.role === "user" ? "justify-end" : "justify-start")}>
              {m.role === "ai" && (
                <div className="w-7 h-7 rounded-full bg-purple-600/30 border border-purple-500/30 flex items-center justify-center shrink-0 mt-0.5">
                  <Bot size={13} className="text-purple-400" />
                </div>
              )}
              <div className={cn("max-w-[75%]", m.role === "user" ? "items-end" : "items-start", "flex flex-col gap-1.5")}>
                <div className={cn(
                  "rounded-lg px-4 py-2.5 text-[12px] leading-relaxed whitespace-pre-line",
                  m.role === "user"
                    ? "bg-blue-600/20 border border-blue-500/20 text-slate-200"
                    : "bg-[#111827] border border-white/[0.07] text-slate-300"
                )}>
                  {m.content}
                  {m.findings && (
                    <div className="mt-2.5 pt-2.5 border-t border-white/[0.08] space-y-1.5">
                      {m.findings.map((f) => (
                        <div key={f.id} className="flex items-center gap-2 p-1.5 rounded bg-purple-500/10 border border-purple-500/20">
                          <ScanLine size={10} className="text-purple-400" />
                          <span className="text-[10px] font-mono text-purple-300">{f.id}</span>
                          <span className="text-[10px] text-slate-500">{f.label}</span>
                          <AIBadge score={f.conf} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="text-[9px] text-slate-600 font-mono px-1">{m.time}</div>
              </div>
              {m.role === "user" && (
                <div className="w-7 h-7 rounded-full bg-blue-600/30 border border-blue-500/30 flex items-center justify-center shrink-0 mt-0.5">
                  <User size={13} className="text-blue-400" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-white/[0.06]">
          <div className="flex items-end gap-2 bg-[#111827] border border-white/[0.08] rounded-lg px-3 py-2.5">
            <div className="flex-1">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask SentinelAI about this case... Press ⌘↵ to send"
                className="w-full bg-transparent text-[12px] text-slate-300 placeholder:text-slate-600 focus:outline-none resize-none"
              />
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button className="p-1.5 text-slate-600 hover:text-slate-400 transition-colors"><Mic size={13} /></button>
              <button className="p-1.5 text-slate-600 hover:text-slate-400 transition-colors"><Paperclip size={13} /></button>
              <button className="p-1.5 rounded bg-blue-600 text-white hover:bg-blue-500 transition-colors">
                <Send size={13} />
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between mt-1.5 px-1">
            <div className="text-[10px] text-slate-600 font-mono">SentinelAI v4.2 · Analyzing FIR-2026-0142</div>
            <div className="text-[10px] text-slate-600">Contextual memory: 4 sessions</div>
          </div>
        </div>
      </div>

      {/* Right: Summary panel */}
      <div className="w-[280px] shrink-0 flex flex-col border-l border-white/[0.06] overflow-y-auto">
        {/* Explainable AI header */}
        <div className="p-4 border-b border-white/[0.06]">
          <div className="flex items-center gap-1.5 mb-3">
            <Sparkles size={12} className="text-purple-400" />
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Explainable AI</span>
          </div>

          {/* Confidence */}
          <div className="p-2.5 rounded bg-purple-500/[0.08] border border-purple-500/20 mb-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-semibold text-purple-300 uppercase tracking-wider">Confidence Score</span>
              <span className="text-base font-bold text-purple-300 font-mono">94%</span>
            </div>
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-purple-500" style={{ width: "94%" }} />
            </div>
            <div className="text-[10px] text-slate-500 mt-1.5">Based on 847 correlated data points</div>
          </div>

          {/* Reasoning Summary */}
          <div className="mb-3">
            <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">Reasoning Summary</div>
            <div className="text-[11px] text-slate-400 leading-relaxed bg-white/[0.02] border border-white/[0.05] rounded p-2.5">
              Staged smurfing pattern identified across 3 wallet clusters. Transaction velocity and dormant account reactivation consistent with money laundering typology ML-47B.
            </div>
          </div>

          {/* Evidence Sources */}
          <div>
            <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">Evidence Sources</div>
            <div className="space-y-1.5">
              {[
                { id: "FIN_CLU_9821", type: "Financial cluster", weight: 38 },
                { id: "ENTITY_009_PR", type: "Behavioral pattern", weight: 31 },
                { id: "AWPR_TXN_441", type: "Blockchain record", weight: 25 },
              ].map((s) => (
                <div key={s.id} className="flex items-center gap-2">
                  <div className="h-1 flex-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-blue-500/60" style={{ width: `${s.weight + 20}%` }} />
                  </div>
                  <span className="text-[9px] font-mono text-slate-600 w-8 text-right shrink-0">{s.weight}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Counters */}
          <div className="grid grid-cols-2 gap-2 mt-3">
            <div className="p-2 rounded bg-[#111827] border border-white/[0.07] text-center">
              <div className="text-base font-bold font-mono text-amber-400">12</div>
              <div className="text-[10px] text-slate-600">Suspects</div>
            </div>
            <div className="p-2 rounded bg-[#111827] border border-white/[0.07] text-center">
              <div className="text-base font-bold font-mono text-blue-400">8</div>
              <div className="text-[10px] text-slate-600">Evidence</div>
            </div>
          </div>
        </div>

        <div className="p-4 border-b border-white/[0.06] space-y-2">
          <SectionLabel>Priority Actions</SectionLabel>
          {[
            { icon: FileSearch, text: "Request financial intercept warrant", priority: "HIGH" },
            { icon: UserCheck, text: "Verify Karthik S. biometric match", priority: "CRITICAL" },
            { icon: Network, text: "Expand Project Orion network trace", priority: "MEDIUM" },
          ].map(({ icon: Icon, text, priority }) => (
            <div key={text} className="flex items-start gap-2 p-2 rounded bg-white/[0.03] border border-white/[0.05]">
              <Icon size={11} className="text-slate-500 shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <div className="text-[11px] text-slate-300 leading-snug">{text}</div>
              </div>
              <SeverityDot level={priority} />
            </div>
          ))}
        </div>

        <div className="p-4 space-y-2">
          <SectionLabel>Linked FIRs</SectionLabel>
          {["FIR_2024_009", "FIR_2023_881"].map((fir) => (
            <div key={fir} className="flex items-center gap-2 p-2 rounded bg-white/[0.03] border border-white/[0.05]">
              <Folder size={11} className="text-blue-400 shrink-0" />
              <span className="text-[11px] font-mono text-blue-400">{fir}</span>
              <ExternalLink size={10} className="text-slate-600 ml-auto" />
            </div>
          ))}
        </div>

        <div className="p-4 pt-0">
          <Btn variant="ai" size="sm" className="w-full justify-center" icon={<Sparkles size={11} />}>
            Generate Intel Brief
          </Btn>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// PAGE — CASE MANAGEMENT
// ============================================================

function CasesPage() {
  const [selected, setSelected] = useState(cases[0]);
  const [filterStatus, setFilterStatus] = useState("ALL");

  const filtered = filterStatus === "ALL" ? cases : cases.filter((c) => c.status === filterStatus);

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left: Case list */}
      <div className="w-[360px] shrink-0 flex flex-col border-r border-white/[0.06]">
        {/* Search + filters */}
        <div className="p-3 border-b border-white/[0.06] space-y-2">
          <Input
            placeholder="Search cases, FIR numbers..."
            icon={<Search size={12} />}
          />
          <div className="flex gap-1.5 flex-wrap">
            {["ALL", "ACTIVE", "REVIEW", "CLOSED"].map((s) => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={cn(
                  "px-2.5 py-1 rounded text-[10px] font-semibold transition-colors border",
                  filterStatus === s
                    ? "bg-blue-600/20 text-blue-400 border-blue-500/30"
                    : "text-slate-500 border-white/[0.06] hover:border-white/10 hover:text-slate-400"
                )}
              >
                {s}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-1">
              <button className="p-1 rounded text-slate-600 hover:text-slate-400 hover:bg-white/5 transition-colors">
                <Filter size={12} />
              </button>
              <button className="p-1 rounded text-slate-600 hover:text-slate-400 hover:bg-white/5 transition-colors">
                <Download size={12} />
              </button>
            </div>
          </div>
        </div>

        {/* Case count */}
        <div className="px-3 py-2 border-b border-white/[0.06] flex items-center justify-between">
          <span className="text-[11px] text-slate-500">{filtered.length} cases</span>
          <span className="text-[10px] text-slate-600">Sorted by priority</span>
        </div>

        {/* Cases */}
        <div className="flex-1 overflow-y-auto divide-y divide-white/[0.04]">
          {filtered.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelected(c)}
              className={cn(
                "w-full text-left px-3 py-3 hover:bg-white/[0.03] transition-colors",
                selected?.id === c.id && "bg-blue-600/10 border-l-2 border-blue-500"
              )}
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <span className="text-[10px] font-mono text-blue-400">{c.id}</span>
                <div className="flex items-center gap-1 shrink-0">
                  <Badge label={c.priority} variant={c.priority} />
                </div>
              </div>
              <div className="text-[12px] font-semibold text-slate-200 leading-snug mb-1">{c.title}</div>
              <div className="flex items-center gap-2 text-[10px] text-slate-500">
                <span>{c.type}</span>
                <span>·</span>
                <span>{c.assigned}</span>
                <span className="ml-auto">{c.updated}</span>
              </div>
              <div className="flex items-center gap-2 mt-1.5">
                <Badge label={c.status} variant={c.status} />
                <AIBadge score={c.aiScore} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right: Case detail */}
      {selected && (
        <div className="flex-1 flex flex-col overflow-hidden min-w-0">
          {/* Header */}
          <div className="px-5 py-4 border-b border-white/[0.06] flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[12px] font-mono text-blue-400">{selected.id}</span>
                <Badge label={selected.status} variant={selected.status} />
                <Badge label={selected.priority} variant={selected.priority} />
              </div>
              <h2 className="text-base font-bold text-slate-100">{selected.title}</h2>
              <div className="text-[11px] text-slate-500 mt-0.5">
                {selected.type} · Assigned to {selected.assigned} · Last updated {selected.updated}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Btn variant="ai" size="sm" icon={<Sparkles size={11} />}>AI Analyze</Btn>
              <Btn variant="primary" size="sm" icon={<Edit size={11} />}>Edit Case</Btn>
              <Btn variant="ghost" size="sm" icon={<MoreHorizontal size={11} />} />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="grid grid-cols-3 gap-4 p-5">
              {/* Case Info */}
              <div className="col-span-2 space-y-4">
                {/* AI Summary */}
                <AIPanel title="AI Case Summary" icon={<Brain size={12} />}>
                  <p className="text-[12px] text-slate-300 leading-relaxed">
                    Large-scale cryptocurrency laundering operation identified across multiple digital wallets.
                    Pattern analysis confirms staged smurfing behavior with ₹1.2 Crore total exposure.
                    High conviction link to Project Orion criminal network detected at 98.4% confidence.
                  </p>
                  <div className="mt-3 space-y-1.5">
                    <ConfidenceBar label="Network Correlation" value={98} />
                    <ConfidenceBar label="Financial Pattern Match" value={94} />
                    <ConfidenceBar label="Identity Confidence" value={87} />
                  </div>
                </AIPanel>

                {/* Suspects table */}
                <Card noPad>
                  <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
                    <div className="flex items-center gap-1.5">
                      <Users size={13} className="text-slate-400" />
                      <span className="text-[12px] font-semibold text-slate-300">Suspects & Entities</span>
                    </div>
                    <Btn variant="ghost" size="xs" icon={<Plus size={10} />}>Add Entity</Btn>
                  </div>
                  <div className="divide-y divide-white/[0.04]">
                    {[
                      { name: "Karthik S.", id: "ENTITY_009_PR", role: "Primary Suspect", risk: "CRITICAL" },
                      { name: "Ananya M.", id: "ENTITY_012_SC", role: "Secondary Contact", risk: "HIGH" },
                      { name: "Account AC-8821", id: "FIN_ACC_8821", role: "Financial Account", risk: "HIGH" },
                    ].map((s) => (
                      <div key={s.id} className="flex items-center gap-3 px-4 py-2.5">
                        <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                          <User size={13} className="text-slate-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-[12px] font-semibold text-slate-200">{s.name}</div>
                          <div className="text-[10px] font-mono text-slate-500">{s.id} · {s.role}</div>
                        </div>
                        <Badge label={s.risk} variant={s.risk} />
                        <button className="text-slate-600 hover:text-slate-400 transition-colors">
                          <ExternalLink size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Evidence */}
                <Card noPad>
                  <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
                    <div className="flex items-center gap-1.5">
                      <Archive size={13} className="text-slate-400" />
                      <span className="text-[12px] font-semibold text-slate-300">Evidence Repository</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge label="8 items" variant="MEDIUM" />
                      <Btn variant="ghost" size="xs" icon={<Plus size={10} />}>Add</Btn>
                    </div>
                  </div>
                  <div className="divide-y divide-white/[0.04]">
                    {[
                      { id: "EVD-001", type: "Financial Ledger", format: "PDF", size: "2.4 MB", status: "Verified" },
                      { id: "EVD-002", type: "CCTV Footage", format: "MP4", size: "128 MB", status: "Pending" },
                      { id: "EVD-003", type: "Blockchain Records", format: "JSON", size: "840 KB", status: "AI Analyzed" },
                    ].map((e) => (
                      <div key={e.id} className="flex items-center gap-3 px-4 py-2.5">
                        <FileText size={13} className="text-slate-500 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-mono text-blue-400">{e.id}</span>
                            <span className="text-[11px] text-slate-300">{e.type}</span>
                          </div>
                          <div className="text-[10px] text-slate-600">{e.format} · {e.size}</div>
                        </div>
                        <Badge label={e.status} variant={e.status === "Verified" ? "ACTIVE" : e.status === "AI Analyzed" ? "MEDIUM" : "REVIEW"} />
                        <button className="text-slate-600 hover:text-slate-400 transition-colors"><Download size={12} /></button>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Right sidebar */}
              <div className="space-y-3">
                {/* Key metrics */}
                <Card>
                  <SectionLabel>Case Metrics</SectionLabel>
                  <div className="space-y-3">
                    {[
                      { label: "AI Confidence", value: `${selected.aiScore}%`, color: "text-purple-400" },
                      { label: "Financial Exposure", value: "₹1.2Cr", color: "text-red-400" },
                      { label: "Suspects", value: "12", color: "text-amber-400" },
                      { label: "Evidence Items", value: "8", color: "text-blue-400" },
                      { label: "Linked FIRs", value: "3", color: "text-slate-300" },
                    ].map(({ label, value, color }) => (
                      <div key={label} className="flex items-center justify-between">
                        <span className="text-[11px] text-slate-500">{label}</span>
                        <span className={cn("text-[13px] font-bold font-mono", color)}>{value}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Actions */}
                <Card>
                  <SectionLabel>Quick Actions</SectionLabel>
                  <div className="space-y-1.5">
                    {[
                      { icon: Brain, label: "AI Investigation", variant: "ai" as const },
                      { icon: Network, label: "Network Map", variant: "secondary" as const },
                      { icon: FileText, label: "Generate Report", variant: "secondary" as const },
                      { icon: Share2, label: "Share Case", variant: "secondary" as const },
                    ].map(({ icon: Icon, label, variant }) => (
                      <Btn key={label} variant={variant} size="sm" className="w-full justify-start" icon={<Icon size={11} />}>
                        {label}
                      </Btn>
                    ))}
                  </div>
                </Card>

                {/* Case status history */}
                <Card>
                  <SectionLabel>Status History</SectionLabel>
                  <div className="space-y-2">
                    {[
                      { status: "CRITICAL escalation", time: "2h ago" },
                      { status: "Evidence added (3)", time: "1d ago" },
                      { status: "AI analysis run", time: "2d ago" },
                    ].map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-[10px]">
                        <div className="w-1 h-1 rounded-full bg-slate-600 shrink-0" />
                        <span className="text-slate-400 flex-1">{h.status}</span>
                        <span className="text-slate-600">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// PAGE — CRIME MAP
// ============================================================

function CrimeMapPage() {
  const [selectedEntity, setSelectedEntity] = useState<string | null>("Cyber Fraud Syndicate Node");

  return (
    <div className="flex h-full overflow-hidden relative">
      {/* Full-screen map */}
      <div className="flex-1 relative bg-[#0a1220] overflow-hidden">
        {/* Map toolbar */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          <div className="bg-[#0d1117]/90 border border-white/[0.08] rounded-lg p-2 backdrop-blur-sm">
            <div className="flex flex-col gap-1">
              {[ZoomIn, ZoomOut, Maximize2, RotateCcw].map((Icon, i) => (
                <button key={i} className="p-1.5 rounded text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-colors">
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </div>
          <div className="bg-[#0d1117]/90 border border-white/[0.08] rounded-lg p-2 backdrop-blur-sm">
            <div className="flex flex-col gap-1">
              {[Layers, Navigation, Crosshair, Target].map((Icon, i) => (
                <button key={i} className="p-1.5 rounded text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-colors">
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Search overlay */}
        <div className="absolute top-3 left-16 right-[296px] z-10">
          <div className="bg-[#0d1117]/90 border border-white/[0.08] rounded-lg backdrop-blur-sm flex items-center">
            <Search size={13} className="ml-3 text-slate-500 shrink-0" />
            <input
              placeholder="Search map — locations, suspects, FIRs..."
              className="flex-1 bg-transparent px-2.5 py-2.5 text-[12px] text-slate-300 placeholder:text-slate-600 focus:outline-none"
            />
            <div className="flex items-center gap-1 pr-2">
              <Badge label="LIVE" variant="ACTIVE" />
            </div>
          </div>
        </div>

        {/* Filter bar */}
        <div className="absolute top-14 left-16 right-[296px] z-10">
          <div className="flex items-center gap-2">
            {[
              { label: "Crime Incidents", color: "bg-red-500" },
              { label: "Patrol Coverage", color: "bg-blue-500" },
              { label: "AI Predictions", color: "bg-purple-500" },
              { label: "High Risk Zones", color: "bg-amber-500" },
            ].map((f) => (
              <button key={f.label} className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0d1117]/90 border border-white/[0.08] backdrop-blur-sm text-[10px] text-slate-400 hover:text-slate-200 transition-colors">
                <span className={cn("w-2 h-2 rounded-full", f.color)} />
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* SVG Map */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="mapgrid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(59,130,246,0.06)" strokeWidth="0.5" />
            </pattern>
            <radialGradient id="heatRed" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="heatAmber" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="heatPurple" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="900" height="600" fill="url(#mapgrid)" />

          {/* Roads */}
          <g stroke="rgba(148,163,184,0.15)" strokeWidth="2" fill="none">
            <path d="M 0 300 Q 250 280 450 300 Q 650 320 900 300" />
            <path d="M 450 0 Q 430 300 450 600" />
            <path d="M 100 80 L 350 250 L 600 320 L 850 480" />
            <path d="M 0 450 L 900 420" />
            <path d="M 250 0 L 270 600" />
            <path d="M 700 0 L 680 600" />
            <path d="M 0 150 L 900 180" />
          </g>

          {/* Heat zones */}
          <ellipse cx="380" cy="310" rx="90" ry="70" fill="url(#heatRed)" />
          <ellipse cx="620" cy="240" rx="70" ry="55" fill="url(#heatRed)" />
          <ellipse cx="200" cy="420" rx="55" ry="45" fill="url(#heatAmber)" />
          <ellipse cx="500" cy="150" rx="60" ry="50" fill="url(#heatAmber)" />
          <ellipse cx="720" cy="380" rx="80" ry="60" fill="url(#heatPurple)" />

          {/* Crime markers */}
          {[
            { x: 380, y: 310, color: "#ef4444", size: 7 },
            { x: 620, y: 240, color: "#ef4444", size: 6 },
            { x: 200, y: 420, color: "#f59e0b", size: 5 },
            { x: 500, y: 150, color: "#f59e0b", size: 5 },
            { x: 720, y: 380, color: "#8b5cf6", size: 6 },
            { x: 140, y: 200, color: "#ef4444", size: 4 },
            { x: 560, y: 480, color: "#ef4444", size: 4 },
            { x: 800, y: 150, color: "#f59e0b", size: 4 },
            { x: 320, y: 180, color: "#ef4444", size: 5 },
          ].map((m, i) => (
            <g key={i}>
              <circle cx={m.x} cy={m.y} r={m.size + 6} fill={m.color} opacity="0.12" />
              <circle cx={m.x} cy={m.y} r={m.size} fill={m.color} opacity="0.8" />
            </g>
          ))}

          {/* Cyber fraud syndicate node — highlighted */}
          <circle cx="720" cy="380" r="16" fill="rgba(139,92,246,0.2)" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="4 2" />
          <circle cx="720" cy="380" r="6" fill="#8b5cf6" />
          <text x="735" y="374" fontSize="9" fill="#a78bfa" fontFamily="monospace">Cyber Fraud</text>
          <text x="735" y="384" fontSize="9" fill="#a78bfa" fontFamily="monospace">Syndicate Node</text>

          {/* Bengaluru label */}
          <text x="440" y="315" fontSize="14" fill="rgba(148,163,184,0.25)" fontFamily="sans-serif" fontWeight="bold">Bengaluru</text>

          {/* Scale */}
          <line x1="20" y1="580" x2="90" y2="580" stroke="rgba(148,163,184,0.3)" strokeWidth="1" />
          <text x="20" y="575" fontSize="9" fill="rgba(148,163,184,0.4)" fontFamily="monospace">0</text>
          <text x="80" y="575" fontSize="9" fill="rgba(148,163,184,0.4)" fontFamily="monospace">15km</text>
        </svg>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-[#0d1117]/90 border border-white/[0.08] rounded-lg p-3 backdrop-blur-sm">
          <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-2">Legend</div>
          <div className="space-y-1.5">
            {[
              { color: "bg-red-500", label: "Active Crime Incident" },
              { color: "bg-amber-500", label: "High Risk Zone" },
              { color: "bg-purple-500", label: "AI Flagged Network" },
              { color: "bg-green-500", label: "Patrol Unit" },
            ].map((l) => (
              <div key={l.label} className="flex items-center gap-2 text-[10px] text-slate-400">
                <span className={cn("w-2 h-2 rounded-full shrink-0", l.color)} />
                {l.label}
              </div>
            ))}
          </div>
        </div>

        {/* Coord display */}
        <div className="absolute bottom-4 right-[296px] text-[9px] font-mono text-slate-700">
          12.9716° N · 77.5946° E · Zoom: 12
        </div>
      </div>

      {/* Right: Entity panel */}
      <div className="w-72 shrink-0 border-l border-white/[0.06] bg-[#0d1117] overflow-y-auto flex flex-col">
        <div className="p-4 border-b border-white/[0.06]">
          <div className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-3">Selected Entity</div>
          {selectedEntity ? (
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-bold text-slate-100">{selectedEntity}</div>
                <Badge label="CRITICAL" variant="CRITICAL" />
              </div>
              <div className="text-[11px] font-mono text-slate-500 mb-3">NODE_9821 · Bengaluru South</div>

              <AIPanel title="AI Risk Assessment" icon={<ShieldAlert size={12} />}>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Patterns detected match "Staged Smurfing" behavior across multiple digital wallets. High conviction link to Project Orion.
                </p>
                <div className="mt-2.5 space-y-1">
                  <ConfidenceBar label="Confidence Score" value={98} color="#8b5cf6" />
                </div>
              </AIPanel>
            </div>
          ) : (
            <div className="text-[11px] text-slate-600 text-center py-6">
              Click a map marker to view entity details
            </div>
          )}
        </div>

        {selectedEntity && (
          <>
            <div className="p-4 border-b border-white/[0.06]">
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-[#111827] border border-white/[0.07] rounded p-3">
                  <div className="text-[10px] text-slate-500 mb-1">Linked FIRs</div>
                  <div className="text-sm font-bold font-mono text-slate-200">4</div>
                  <div className="text-[10px] text-blue-400 font-mono mt-0.5">FIR_2024_009</div>
                </div>
                <div className="bg-[#111827] border border-white/[0.07] rounded p-3">
                  <div className="text-[10px] text-slate-500 mb-1">Total Exposure</div>
                  <div className="text-sm font-bold font-mono text-red-400">₹1.2M</div>
                  <div className="text-[10px] text-amber-400 mt-0.5">₹420k Flagged</div>
                </div>
              </div>
            </div>

            <div className="p-4 border-b border-white/[0.06]">
              <SectionLabel>Associated Assets</SectionLabel>
              <div className="space-y-1.5">
                {[
                  { icon: Car, label: "KA 01 MX 8821", status: "Registered" },
                  { icon: Phone, label: "IMEI_9281...", status: "Active" },
                  { icon: Database, label: "Wallet 0x4a2f...", status: "Flagged" },
                ].map(({ icon: Icon, label, status }) => (
                  <div key={label} className="flex items-center gap-2 p-2 rounded bg-white/[0.03] border border-white/[0.05]">
                    <Icon size={11} className="text-slate-500 shrink-0" />
                    <span className="text-[11px] text-slate-300 flex-1">{label}</span>
                    <span className={cn("text-[10px] font-semibold", status === "Flagged" ? "text-red-400" : status === "Active" ? "text-green-400" : "text-slate-500")}>
                      {status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4">
              <Btn variant="ai" size="sm" className="w-full justify-center" icon={<Network size={11} />}>
                Find Hidden Links
              </Btn>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ============================================================
// PAGE — NETWORK ANALYSIS
// ============================================================

function NetworkAnalysisPage() {
  const [selected, setSelected] = useState(networkNodes[0]);

  const nodeTypeColor: Record<string, string> = {
    primary: "#ef4444",
    vehicle: "#f59e0b",
    account: "#3b82f6",
    device: "#22c55e",
    network: "#8b5cf6",
    financial: "#06b6d4",
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* Graph canvas */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Filters */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/[0.06] bg-[#0d1117]">
          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Filters:</span>
          {["Entity Type: All", "Relationship: Any", "Risk Level: Critical"].map((f) => (
            <button key={f} className="flex items-center gap-1 px-2.5 py-1 rounded bg-white/[0.04] border border-white/[0.08] text-[10px] text-slate-400 hover:border-white/15 transition-colors">
              {f}
              <ChevronDown size={10} />
            </button>
          ))}
          <Btn variant="secondary" size="xs" icon={<Filter size={10} />}>Advanced</Btn>
          <div className="ml-auto flex items-center gap-2">
            {[ZoomIn, ZoomOut, Maximize2, RotateCcw, Layers, GitBranch, Share2].map((Icon, i) => (
              <button key={i} className="p-1.5 rounded text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-colors">
                <Icon size={13} />
              </button>
            ))}
          </div>
        </div>

        {/* Graph area */}
        <div className="flex-1 relative bg-[#0a1220] overflow-hidden">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
            <defs>
              <pattern id="ngrid" width="5" height="5" patternUnits="userSpaceOnUse">
                <circle cx="0" cy="0" r="0.15" fill="rgba(59,130,246,0.15)" />
              </pattern>
              <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="rgba(100,116,139,0.4)" />
              </marker>
            </defs>
            <rect width="100" height="100" fill="url(#ngrid)" />

            {/* Edges */}
            {networkEdges.map((edge, i) => {
              const from = networkNodes.find((n) => n.id === edge.from)!;
              const to = networkNodes.find((n) => n.id === edge.to)!;
              const mx = (from.x + to.x) / 2;
              const my = (from.y + to.y) / 2;
              const isDashed = edge.label === "AI Linked";
              return (
                <g key={i}>
                  <line
                    x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                    stroke={isDashed ? "rgba(139,92,246,0.4)" : "rgba(100,116,139,0.25)"}
                    strokeWidth="0.4"
                    strokeDasharray={isDashed ? "1 0.8" : undefined}
                    markerEnd="url(#arrow)"
                  />
                  <text x={mx} y={my - 0.8} fontSize="2" fill="rgba(148,163,184,0.5)" textAnchor="middle"
                    fontFamily="monospace">{edge.label}</text>
                </g>
              );
            })}

            {/* Nodes */}
            {networkNodes.map((node) => {
              const color = nodeTypeColor[node.type] || "#94a3b8";
              const isSelected = selected?.id === node.id;
              const size = node.type === "primary" ? 4 : 3;
              return (
                <g key={node.id} onClick={() => setSelected(node)} style={{ cursor: "pointer" }}>
                  {isSelected && (
                    <circle cx={node.x} cy={node.y} r={size + 4} fill={color} opacity="0.12" />
                  )}
                  <circle cx={node.x} cy={node.y} r={size + 2} fill={color} opacity="0.12" />
                  <circle cx={node.x} cy={node.y} r={size} fill={color} opacity={isSelected ? 1 : 0.8} />
                  {node.risk === "critical" && (
                    <text x={node.x + size - 1} y={node.y - size + 1} fontSize="3" fill="#ef4444">⚠</text>
                  )}
                  <text x={node.x} y={node.y + size + 3} fontSize="2.5" fill="rgba(226,232,240,0.8)"
                    textAnchor="middle" fontFamily="sans-serif" fontWeight="600">{node.label}</text>
                  <text x={node.x} y={node.y + size + 5.5} fontSize="2" fill="rgba(148,163,184,0.5)"
                    textAnchor="middle" fontFamily="monospace">{node.sub}</text>
                </g>
              );
            })}
          </svg>

          {/* Controls overlay */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            <div className="bg-[#0d1117]/90 border border-white/[0.08] rounded-lg p-2 backdrop-blur-sm">
              {[ZoomIn, ZoomOut, Maximize2, RotateCcw].map((Icon, i) => (
                <button key={i} className="block p-1.5 text-slate-500 hover:text-slate-300 transition-colors">
                  <Icon size={13} />
                </button>
              ))}
            </div>
            <div className="bg-[#0d1117]/90 border border-white/[0.08] rounded-lg p-2 backdrop-blur-sm">
              {[Layers, GitBranch, Share2, Target].map((Icon, i) => (
                <button key={i} className="block p-1.5 text-slate-500 hover:text-slate-300 transition-colors">
                  <Icon size={13} />
                </button>
              ))}
            </div>
          </div>

          {/* Node type legend */}
          <div className="absolute bottom-4 left-4 bg-[#0d1117]/90 border border-white/[0.08] rounded-lg p-3 backdrop-blur-sm">
            <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-2">Entity Types</div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
              {Object.entries(nodeTypeColor).map(([type, color]) => (
                <div key={type} className="flex items-center gap-1.5 text-[10px] text-slate-500 capitalize">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: color }} />
                  {type}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="h-24 border-t border-white/[0.06] bg-[#0d1117] px-5 py-3 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <RotateCcw size={12} className="text-slate-500" />
              <span className="text-[11px] font-semibold text-slate-300">Network Evolution Timeline</span>
            </div>
            <span className="text-[10px] font-mono text-slate-600 border border-white/[0.08] px-2 py-0.5 rounded">
              2024-01-12 — 2024-03-28
            </span>
          </div>
          <div className="flex-1 relative">
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-white/[0.08]" />
            <div className="flex justify-between items-center h-full relative">
              {["JAN 2024", "FEB 2024", "MAR 2024", "APR 2024"].map((m, i) => (
                <div key={m} className="flex flex-col items-center gap-1">
                  <div className={cn(
                    "w-2.5 h-2.5 rounded-full border-2",
                    i === 0 ? "bg-blue-500 border-blue-500" :
                    i === 2 ? "bg-red-500 border-red-500" :
                    i === 3 ? "bg-red-600 border-red-600" :
                    "bg-slate-600 border-slate-600"
                  )} />
                  <span className="text-[9px] font-mono text-slate-600">{m}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right: Intelligence Profile */}
      <div className="w-[280px] shrink-0 border-l border-white/[0.06] bg-[#0d1117] overflow-y-auto flex flex-col">
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
          <span className="text-[12px] font-bold text-slate-300">Intelligence Profile</span>
          <button className="text-slate-600 hover:text-slate-400 transition-colors">
            <ChevronRight size={14} />
          </button>
        </div>

        {selected && (
          <div className="flex-1 overflow-y-auto">
            {/* Entity header */}
            <div className="px-4 py-4 border-b border-white/[0.06]">
              <div className="flex items-start gap-3">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-sm shrink-0"
                  style={{ backgroundColor: nodeTypeColor[selected.type] + "33", border: `1px solid ${nodeTypeColor[selected.type]}44` }}
                >
                  {selected.label.charAt(0)}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <div className="text-sm font-bold text-slate-100">{selected.label}</div>
                    <Badge label={selected.risk.toUpperCase()} variant={selected.risk.toUpperCase()} />
                  </div>
                  <div className="text-[10px] font-mono text-slate-500 mt-0.5">{selected.sub}</div>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="text-[10px] text-slate-600">AKA: "The Ghost"</span>
                    <span className="text-[10px] text-slate-600">AKA: "KS-V3"</span>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Risk Assessment */}
            <div className="p-4 border-b border-white/[0.06]">
              <AIPanel title="AI Risk Assessment" icon={<Brain size={12} />}>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Patterns detected match "Staged Smurfing" behavior across multiple digital wallets.
                  High conviction link to Project Orion.
                </p>
                <div className="mt-2.5">
                  <ConfidenceBar label="Confidence Score" value={98} color="#8b5cf6" />
                </div>
              </AIPanel>
            </div>

            {/* Stats */}
            <div className="p-4 border-b border-white/[0.06]">
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-[#111827] border border-white/[0.07] rounded p-3">
                  <div className="text-[10px] text-slate-500 mb-1">Linked FIRs</div>
                  <div className="text-sm font-bold font-mono text-slate-200">FIR_2024_009</div>
                  <div className="text-[10px] font-mono text-slate-600">FIR_2023_881</div>
                </div>
                <div className="bg-[#111827] border border-white/[0.07] rounded p-3">
                  <div className="text-[10px] text-slate-500 mb-1">Total Exposure</div>
                  <div className="text-sm font-bold font-mono text-red-400">$1.2M</div>
                  <div className="text-[10px] text-amber-400">$420k Flagged</div>
                </div>
              </div>
            </div>

            {/* Associated assets */}
            <div className="p-4 border-b border-white/[0.06]">
              <SectionLabel>Associated Assets</SectionLabel>
              <div className="space-y-1.5">
                {[
                  { icon: Car, label: "KA 01 MX 8821", status: "Registered" },
                  { icon: Phone, label: "IMEI_9281...", status: "Active" },
                ].map(({ icon: Icon, label, status }) => (
                  <div key={label} className="flex items-center gap-2 p-2 rounded bg-white/[0.03] border border-white/[0.05]">
                    <Icon size={11} className="text-slate-500 shrink-0" />
                    <span className="text-[11px] text-slate-300 flex-1">{label}</span>
                    <span className={cn("text-[10px]", status === "Registered" ? "text-slate-500" : "text-green-400")}>
                      {status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4">
              <Btn variant="ai" size="sm" className="w-full justify-center" icon={<Network size={11} />}>
                Find Hidden Financial Links
              </Btn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// PAGE — CRIME ANALYTICS
// ============================================================

const CHART_COLORS = ["#3b82f6", "#22c55e", "#f59e0b", "#8b5cf6", "#ef4444"];

function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("Last 12 Months");

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#1a2232] border border-white/[0.1] rounded-lg px-3 py-2 text-[11px]">
          <div className="text-slate-400 mb-1 font-semibold">{label}</div>
          {payload.map((p: any, i: number) => (
            <div key={i} className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
              <span className="text-slate-400">{p.name}:</span>
              <span className="font-mono font-semibold text-slate-200">{p.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col h-full overflow-auto p-5 gap-4">
      {/* Header actions */}
      <div className="flex items-center gap-2 shrink-0">
        <Btn variant="primary" size="sm" icon={<Download size={11} />}>Export Report</Btn>
        <Btn variant="secondary" size="sm" icon={<Sparkles size={11} />}>Generate Analysis Brief</Btn>
        <Btn variant="secondary" size="sm" icon={<RefreshCw size={11} />}>Schedule Report</Btn>
        <div className="ml-auto flex items-center gap-2">
          <div className="flex items-center gap-1">
            {["Last 7 Days", "Last 30 Days", "Last 12 Months", "Custom"].map((r) => (
              <button
                key={r}
                onClick={() => setTimeRange(r)}
                className={cn(
                  "px-2.5 py-1 rounded text-[10px] font-semibold transition-colors",
                  timeRange === r ? "bg-blue-600/20 text-blue-400 border border-blue-500/30" : "text-slate-500 hover:text-slate-300"
                )}
              >
                {r}
              </button>
            ))}
          </div>
          <Btn variant="ghost" size="xs" icon={<Filter size={11} />}>More Filters</Btn>
        </div>
      </div>

      {/* KPI Row */}
      <div className="flex gap-3 shrink-0">
        {[
          { label: "Total Incidents", value: "14,281", delta: "+8.2%", dir: "up" as const, sub: "YTD recorded", color: "text-slate-100" },
          { label: "Resolution Rate", value: "82%", delta: "+3.1%", dir: "down" as const, sub: "improved", color: "text-green-400" },
          { label: "Under Surveillance", value: "1,248", delta: "+12", dir: "up" as const, sub: "active entities", color: "text-amber-400" },
          { label: "Cases Opened", value: "746", delta: "-5.2%", dir: "down" as const, sub: "this month", color: "text-blue-400" },
          { label: "Avg. Case Age", value: "12d", delta: "-1.4d", dir: "down" as const, sub: "resolution time", color: "text-slate-100" },
          { label: "AI Accuracy", value: "96.7%", delta: "+0.8%", dir: "down" as const, sub: "model performance", color: "text-purple-400" },
        ].map((k) => (
          <StatCard key={k.label} {...k} deltaDir={k.dir} />
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-3 gap-3 shrink-0" style={{ height: 240 }}>
        {/* Crime Volume */}
        <Card className="col-span-2 !p-0 overflow-hidden flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
            <div className="flex items-center gap-2">
              <BarChart2 size={13} className="text-blue-400" />
              <span className="text-[12px] font-semibold text-slate-300">Crime Volume & Forecasting</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                <span className="w-3 h-0.5 bg-blue-500 inline-block rounded" /> Actual
                <span className="w-3 h-0.5 bg-green-500 inline-block rounded" /> Resolved
                <span className="w-3 h-0.5 bg-purple-500 inline-block rounded border-t border-dashed border-purple-500 bg-transparent" /> AI Forecast
              </div>
            </div>
          </div>
          <div className="flex-1 p-3">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={crimeVolumeData} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="incGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="resGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 10, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748b", fontSize: 10, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: "rgba(255,255,255,0.08)" }} />
                <Area type="monotone" dataKey="incidents" name="Incidents" stroke="#3b82f6" fill="url(#incGrad)" strokeWidth={1.5} dot={false} />
                <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#22c55e" fill="url(#resGrad)" strokeWidth={1.5} dot={false} />
                <Line type="monotone" dataKey="predicted" name="AI Forecast" stroke="#8b5cf6" strokeWidth={1.5} strokeDasharray="4 2" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Category breakdown */}
        <Card className="!p-0 overflow-hidden flex flex-col">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06]">
            <Target size={13} className="text-purple-400" />
            <span className="text-[12px] font-semibold text-slate-300">Crime Category</span>
          </div>
          <div className="flex-1 flex items-center justify-between px-4 gap-2">
            <div style={{ width: 110, height: 110 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} innerRadius={30} outerRadius={50} paddingAngle={2} dataKey="value" stroke="none">
                    {categoryData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} opacity={0.85} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-1.5">
              {categoryData.map((c) => (
                <div key={c.name} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: c.color }} />
                  <span className="text-[10px] text-slate-400 flex-1 truncate">{c.name}</span>
                  <span className="text-[10px] font-mono font-semibold text-slate-300">{c.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-3 gap-3 shrink-0" style={{ height: 200 }}>
        {/* Monthly bar */}
        <Card className="col-span-2 !p-0 overflow-hidden flex flex-col">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06]">
            <BarChart3 size={13} className="text-amber-400" />
            <span className="text-[12px] font-semibold text-slate-300">Monthly Incident Distribution</span>
          </div>
          <div className="flex-1 p-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={crimeVolumeData} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 10, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748b", fontSize: 10, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                <Bar dataKey="incidents" name="Incidents" fill="#3b82f6" radius={[2, 2, 0, 0]} opacity={0.8} />
                <Bar dataKey="resolved" name="Resolved" fill="#22c55e" radius={[2, 2, 0, 0]} opacity={0.8} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Strategic Intel */}
        <Card className="overflow-hidden flex flex-col">
          <CardHeader title="Strategic Intelligence" icon={<Brain size={13} className="text-purple-400" />} />
          <div className="flex-1 overflow-y-auto space-y-2">
            <AIPanel title="AI Forecast" icon={<Sparkles size={11} />}>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Crime complexity in the digital sector has increased by 34% in Q2. Organized networks adapting faster — recommend expanding monitoring perimeter.
              </p>
            </AIPanel>
            <div className="space-y-1.5">
              {[
                { label: "Hotspot Accuracy", value: 94 },
                { label: "Pattern Detection", value: 89 },
              ].map((m) => (
                <ConfidenceBar key={m.label} label={m.label} value={m.value} />
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

// ============================================================
// PAGE — REPORTS WORKSPACE
// ============================================================

function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState(reportsList[0]);

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left: Report list */}
      <div className="w-[300px] shrink-0 flex flex-col border-r border-white/[0.06]">
        {/* Header */}
        <div className="px-4 py-3 border-b border-white/[0.06]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Reports</span>
            <Btn variant="primary" size="xs" icon={<Plus size={10} />}>New</Btn>
          </div>
          <Input placeholder="Search reports..." icon={<Search size={12} />} />
        </div>

        {/* Filters */}
        <div className="flex gap-1 px-3 py-2 border-b border-white/[0.06]">
          {["All", "Draft", "Review", "Final"].map((f) => (
            <button
              key={f}
              className="flex-1 py-1 text-[10px] font-semibold rounded text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-colors"
            >
              {f}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto divide-y divide-white/[0.04]">
          {reportsList.map((r) => (
            <button
              key={r.id}
              onClick={() => setSelectedReport(r)}
              className={cn(
                "w-full text-left px-4 py-3 hover:bg-white/[0.03] transition-colors",
                selectedReport?.id === r.id && "bg-blue-600/10 border-l-2 border-blue-500"
              )}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono text-blue-400">{r.id}</span>
                <Badge label={r.status} variant={r.status} />
              </div>
              <div className="text-[12px] font-semibold text-slate-200 leading-snug mb-1">{r.title}</div>
              <div className="text-[10px] text-slate-500">{r.type} · {r.date}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Center: Document viewer */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.06]">
          <div className="flex items-center gap-2">
            <Btn variant="secondary" size="xs" icon={<Printer size={11} />}>Print</Btn>
            <Btn variant="secondary" size="xs" icon={<Share size={11} />}>Share</Btn>
            <Btn variant="secondary" size="xs" icon={<Download size={11} />}>Export PDF</Btn>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-500">Page 1 of 4</span>
            {[ChevronLeft, ChevronRight].map((Icon, i) => (
              <button key={i} className="p-1 rounded text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-colors">
                <Icon size={13} />
              </button>
            ))}
            <Btn variant="primary" size="xs" icon={<Edit size={11} />}>Edit</Btn>
          </div>
        </div>

        {/* Document area */}
        <div className="flex-1 overflow-y-auto bg-[#0d1117] p-8">
          <div className="max-w-2xl mx-auto">
            {/* Document header */}
            <div className="border-b border-white/[0.08] pb-6 mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Shield size={14} className="text-blue-500" />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">SentinelAI · Command Center</span>
                <span className="ml-auto text-[10px] font-mono text-slate-600">{selectedReport.id}</span>
              </div>
              <h1 className="text-xl font-bold text-slate-100 mb-2 leading-tight">{selectedReport.title}</h1>
              <div className="flex items-center gap-4 text-[11px] text-slate-500">
                <span>Author: {selectedReport.author}</span>
                <span>Date: {selectedReport.date}</span>
                <span>Type: {selectedReport.type}</span>
                <Badge label={selectedReport.status} variant={selectedReport.status} />
              </div>
            </div>

            {/* Executive Summary */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="h-px flex-1 bg-white/[0.06]" />
                <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Executive Summary</span>
                <div className="h-px flex-1 bg-white/[0.06]" />
              </div>
              <p className="text-[13px] text-slate-300 leading-relaxed">
                This report documents a large-scale cryptocurrency laundering operation identified across multiple
                digital wallets in the Bengaluru jurisdiction. AI-powered pattern analysis confirms staged smurfing
                behavior with a total financial exposure of ₹1.2 Crore. High conviction links to the Project Orion
                criminal network have been established with 98.4% confidence.
              </p>
            </div>

            {/* Incident Overview */}
            <div className="mb-6">
              <h2 className="text-sm font-bold text-slate-200 mb-3 flex items-center gap-2">
                <span className="text-blue-500 font-mono">01.</span>
                Incident Overview
              </h2>
              <p className="text-[12px] text-slate-400 leading-relaxed mb-3">
                Karnataka State Police surveillance units detected highly coordinated multi-layered financial activity
                beginning January 2024. Initial AWPR alerts flagged 3 sequential transactions across dormant accounts
                totalling ₹12.4 Lakhs before the pattern was escalated.
              </p>
              <div className="bg-[#111827] border border-white/[0.07] rounded-lg p-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  {[
                    { label: "Transactions Flagged", value: "47" },
                    { label: "Accounts Involved", value: "12" },
                    { label: "Total Exposure", value: "₹1.2Cr" },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <div className="text-lg font-bold font-mono text-slate-100">{value}</div>
                      <div className="text-[10px] text-slate-500">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Chronological Timeline */}
            <div className="mb-6">
              <h2 className="text-sm font-bold text-slate-200 mb-3 flex items-center gap-2">
                <span className="text-blue-500 font-mono">02.</span>
                Chronological Timeline
              </h2>
              <div className="space-y-3">
                {[
                  { date: "2024-01-12", event: "First suspicious transaction flagged via AWPR" },
                  { date: "2024-01-28", event: "AI pattern analysis initiated on FIN_CLU_9821" },
                  { date: "2024-02-14", event: "Cross-reference with Project Orion network confirmed" },
                  { date: "2024-03-01", event: "Financial intercept warrant approved by judiciary" },
                ].map((t, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="text-[11px] font-mono text-slate-500 shrink-0 w-24">{t.date}</div>
                    <div className="flex items-start gap-2 flex-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                      <div className="text-[12px] text-slate-300 leading-relaxed">{t.event}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Analysis Block */}
            <div className="mb-6">
              <h2 className="text-sm font-bold text-slate-200 mb-3 flex items-center gap-2">
                <span className="text-purple-400 font-mono">AI.</span>
                AI Intelligence Assessment
              </h2>
              <AIPanel title="Sentinel AI Analysis — FIR-2026-0142" icon={<Sparkles size={12} />}>
                <p className="text-[12px] text-slate-300 leading-relaxed">
                  Machine learning models have identified behavioral patterns consistent with "Staged Smurfing" —
                  a sophisticated money laundering technique utilizing micro-transactions across multiple dormant
                  accounts to avoid detection thresholds. The 98.4% confidence score is based on 847 correlated
                  data points across financial, behavioral, and network intelligence sources.
                </p>
                <div className="mt-3 space-y-1.5">
                  <ConfidenceBar label="Pattern Confidence" value={98} color="#8b5cf6" />
                  <ConfidenceBar label="Network Attribution" value={94} color="#3b82f6" />
                  <ConfidenceBar label="Identity Verification" value={87} color="#06b6d4" />
                </div>
              </AIPanel>
            </div>
          </div>
        </div>
      </div>

      {/* Right: AI assistance panel */}
      <div className="w-[260px] shrink-0 border-l border-white/[0.06] overflow-y-auto flex flex-col">
        <div className="px-4 py-3 border-b border-white/[0.06]">
          <div className="flex items-center gap-2 mb-1">
            <Bot size={13} className="text-purple-400" />
            <span className="text-[12px] font-bold text-slate-300">AI Report Assistant</span>
          </div>
          <div className="text-[10px] text-slate-500">Analyze, summarize, or improve this report</div>
        </div>

        <div className="p-4 border-b border-white/[0.06] space-y-2">
          {[
            { icon: Sparkles, label: "Summarize for Court", variant: "ai" as const },
            { icon: Brain, label: "Find Inconsistencies", variant: "secondary" as const },
            { icon: Share2, label: "Cross-reference Cases", variant: "secondary" as const },
            { icon: FileText, label: "Export as Brief", variant: "secondary" as const },
          ].map(({ icon: Icon, label, variant }) => (
            <Btn key={label} variant={variant} size="sm" className="w-full justify-start" icon={<Icon size={11} />}>
              {label}
            </Btn>
          ))}
        </div>

        <div className="p-4 border-b border-white/[0.06]">
          <SectionLabel>Report Metadata</SectionLabel>
          <div className="space-y-2">
            {[
              { label: "Status", value: selectedReport?.status || "—" },
              { label: "Author", value: selectedReport?.author || "—" },
              { label: "Date", value: selectedReport?.date || "—" },
              { label: "Type", value: selectedReport?.type || "—" },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-[10px] text-slate-600">{label}</span>
                <span className="text-[10px] font-semibold text-slate-400">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 border-b border-white/[0.06]">
          <SectionLabel>Authentication</SectionLabel>
          <div className="space-y-1.5">
            {[
              { icon: ShieldCheck, label: "Digital Signature", ok: true },
              { icon: CheckCircle, label: "Chain of Custody", ok: true },
              { icon: Lock, label: "Encrypted at Rest", ok: true },
            ].map(({ icon: Icon, label, ok }) => (
              <div key={label} className="flex items-center gap-2 text-[11px]">
                <Icon size={11} className={ok ? "text-green-500" : "text-slate-600"} />
                <span className="text-slate-400">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 flex-1">
          <SectionLabel>History Log</SectionLabel>
          <div className="space-y-2">
            {[
              { action: "Created", by: "Vikram Singh", time: "3d ago" },
              { action: "AI analyzed", by: "SentinelAI", time: "2d ago" },
              { action: "Under review", by: "Kavya Rao", time: "1d ago" },
            ].map((h, i) => (
              <div key={i} className="text-[10px]">
                <span className="text-slate-500 font-semibold">{h.action}</span>
                <span className="text-slate-600"> · {h.by} · {h.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// PAGE — PUBLIC LANDING (National Intelligence Portal)
// ============================================================

function LandingPage({ onLogin }: { onLogin: () => void }) {
  const [time, setTime] = useState(new Date());
  const [overviewOpen, setOverviewOpen] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const modules = [
    {
      id: "dashboard",
      label: "Command Center",
      icon: LayoutDashboard,
      tag: "ACTIVE",
      desc: "Real-time monitoring and multi-agency operational response oversight.",
      color: "text-blue-400",
    },
    {
      id: "ai-investigation",
      label: "AI Investigation",
      icon: Brain,
      tag: "ACTIVE",
      desc: "Neural pattern matching and automated investigation correlation.",
      color: "text-purple-400",
    },
    {
      id: "crime-map",
      label: "Crime Geometry",
      icon: Map,
      tag: "ACTIVE",
      desc: "Geospatial analysis, pattern mapping and jurisdiction visualization.",
      color: "text-green-400",
    },
    {
      id: "network",
      label: "Nexus Analysis",
      icon: Network,
      tag: "ACTIVE",
      desc: "Criminal network mapping and relational intelligence correlation.",
      color: "text-amber-400",
    },
  ];

  const capabilities = [
    { icon: Database, label: "Crime Database", sub: "Unified records & FIR index" },
    { icon: Brain, label: "AI Analysis", sub: "Automated intelligence" },
    { icon: Search, label: "Investigation Search", sub: "Cross-case query engine" },
    { icon: GitBranch, label: "Evidence Correlation", sub: "Digital chain of custody" },
    { icon: Shield, label: "Decision Support", sub: "Commander-grade insights" },
  ];

  return (
    <div className="h-full flex flex-col bg-[#0b0e13] overflow-y-auto">
      {/* Top bar */}
      <header className="shrink-0 h-11 flex items-center justify-between px-8 border-b border-white/[0.06] sticky top-0 bg-[#0b0e13]/95 backdrop-blur-sm z-20">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
            <Shield size={12} className="text-white" />
          </div>
          <div>
            <span className="text-[12px] font-bold text-slate-200">SentinelAI</span>
            <span className="text-[10px] text-slate-600 ml-1.5">Karnataka SCRB Intelligence Platform</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded border border-red-500/20 bg-red-500/5">
          <AlertTriangle size={10} className="text-red-400" />
          <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider">Restricted Access Only</span>
        </div>
        <button
          onClick={onLogin}
          className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-[12px] font-bold rounded transition-colors"
        >
          <Lock size={11} />
          Officer Login
        </button>
      </header>

      {/* Status ticker */}
      <div className="shrink-0 h-8 bg-[#0d1117] border-b border-white/[0.06] flex items-center px-8 gap-6 overflow-hidden">
        <div className="flex items-center gap-2 text-[10px] font-mono text-slate-600">
          <span className="text-slate-500">JURISDICTION: AI FIR</span>
          <span className="font-bold text-slate-400">14.7</span>
          <span className="mx-1 text-white/10">|</span>
          <span className="text-slate-500">DATABASE:</span>
          <span className="flex items-center gap-1 text-green-500 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
            CONNECTED
          </span>
          <span className="mx-1 text-white/10">|</span>
          <span className="text-slate-500">AI ENGINE: v4.2.1-SECURE</span>
          <span className="mx-1 text-white/10">|</span>
          <span className="text-slate-500">{time.toLocaleTimeString()} IST</span>
        </div>
      </div>

      {/* Hero section */}
      <section className="shrink-0 flex items-center px-20 py-20 gap-16 bg-[#0b0e13] border-b border-white/[0.06]">
        {/* Left */}
        <div className="flex-1 max-w-xl">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest border border-blue-500/30 px-2 py-0.5 rounded bg-blue-500/5">
              Karnataka State Police · Intelligence Network
            </span>
          </div>
          <h1 className="text-4xl font-black text-slate-100 leading-tight mb-4">
            National Intelligence &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Operational Decision Support
            </span>
          </h1>
          <p className="text-[14px] text-slate-400 leading-relaxed mb-8">
            Multi-grade analytical environment for case synthesis, criminal network mapping, and predictive spatial intelligence.
            Secure data interchange for law enforcement operations.
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={onLogin}
              className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-[13px] font-bold rounded-lg transition-colors"
            >
              <Lock size={13} />
              Launch Platform
            </button>
            <button
              onClick={() => setOverviewOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/8 text-slate-300 text-[13px] font-bold rounded-lg border border-white/10 transition-colors"
            >
              <Info size={13} />
              Platform Overview
            </button>
          </div>
        </div>

        {/* Right: Platform preview */}
        <div className="flex-1 max-w-lg relative">
          <div className="bg-[#111827] border border-white/[0.08] rounded-xl overflow-hidden">
            {/* Fake browser chrome */}
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/[0.06]">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
              </div>
              <div className="flex-1 mx-3 bg-[#0d1117] rounded px-3 py-1 text-[10px] font-mono text-slate-600">
                sentinel.ksp.gov.in/command-center
              </div>
            </div>
            {/* Mini dashboard preview */}
            <div className="p-4 space-y-3">
              <div className="flex gap-2">
                {[
                  { label: "Active Cases", value: "1,284", color: "text-slate-100" },
                  { label: "AI Alerts", value: "47", color: "text-red-400" },
                  { label: "AI Insights", value: "84", color: "text-purple-400" },
                ].map((k) => (
                  <div key={k.label} className="flex-1 bg-[#0d1117] rounded p-2.5 border border-white/[0.06]">
                    <div className="text-[9px] text-slate-600 mb-1">{k.label}</div>
                    <div className={cn("text-base font-bold font-mono", k.color)}>{k.value}</div>
                  </div>
                ))}
              </div>
              {/* Mini chart */}
              <div className="bg-[#0d1117] rounded p-3 border border-white/[0.06]" style={{ height: 80 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={crimeVolumeData.slice(-8)}>
                    <defs>
                      <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="incidents" stroke="#3b82f6" fill="url(#heroGrad)" strokeWidth={1.5} dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex gap-2">
                <div className="flex-1 bg-purple-500/10 border border-purple-500/20 rounded p-2">
                  <div className="text-[9px] text-purple-400 mb-1 font-semibold">AI ANALYSIS</div>
                  <div className="text-[10px] text-slate-400">Pattern match detected in FIN_CLU_9821</div>
                </div>
                <div className="flex-1 bg-[#0d1117] border border-white/[0.06] rounded p-2">
                  <div className="text-[9px] text-slate-600 mb-1">SYNC</div>
                  <div className="flex items-center gap-1 text-[10px] text-green-400 font-mono font-semibold">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    LIVE
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Glow */}
          <div className="absolute -inset-8 bg-blue-600/5 rounded-full blur-3xl pointer-events-none -z-10" />
        </div>
      </section>

      {/* Capability strip */}
      <section className="shrink-0 py-6 px-20 border-b border-white/[0.06] bg-[#0d1117]">
        <div className="flex items-center justify-around">
          {capabilities.map(({ icon: Icon, label, sub }) => (
            <div key={label} className="flex flex-col items-center gap-2 text-center">
              <div className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center">
                <Icon size={16} className="text-slate-400" />
              </div>
              <div>
                <div className="text-[11px] font-semibold text-slate-300">{label}</div>
                <div className="text-[9px] text-slate-600">{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Operational Modules */}
      <section className="shrink-0 px-20 py-12 border-b border-white/[0.06]">
        <div className="flex items-end justify-between mb-6">
          <div>
            <div className="text-[11px] font-bold text-slate-600 uppercase tracking-widest mb-1">Operational Modules</div>
            <h2 className="text-lg font-bold text-slate-100">Direct access to core intelligence subsystems.</h2>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-600">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            SYSTEM LOAD: 23%
          </div>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {modules.map(({ id, label, icon: Icon, tag, desc, color }) => (
            <div key={id} className="bg-[#111827] border border-white/[0.07] rounded-xl p-5 hover:border-white/15 transition-colors group cursor-pointer"
              onClick={onLogin}>
              <div className="flex items-start justify-between mb-4">
                <div className={cn("w-9 h-9 rounded-lg bg-white/[0.04] flex items-center justify-center", color)}>
                  <Icon size={16} />
                </div>
                <Badge label={tag} variant="ACTIVE" />
              </div>
              <div className="text-[13px] font-bold text-slate-200 mb-1.5">{label}</div>
              <div className="text-[11px] text-slate-500 leading-relaxed mb-4">{desc}</div>
              <button className="flex items-center gap-1.5 text-[11px] font-semibold text-blue-400 hover:text-blue-300 transition-colors">
                ACCESS MODULE <ArrowUpRight size={11} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Data Sovereignty */}
      <section className="shrink-0 px-20 py-12 border-b border-white/[0.06]">
        <div className="grid grid-cols-2 gap-12">
          {/* Left */}
          <div>
            <div className="text-[11px] font-bold text-slate-600 uppercase tracking-widest mb-2">Data Sovereignty & Compliance</div>
            <p className="text-[13px] text-slate-400 leading-relaxed mb-5">
              The portal operates under strict regulatory frameworks for public safety data handling and investigative privilege.
            </p>
            <div className="flex items-center gap-4">
              {[
                { icon: ShieldCheck, label: "CAFR Compliant" },
                { icon: Lock, label: "FPR Certified" },
                { icon: Database, label: "Data Localisation" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 px-3 py-2 rounded bg-white/[0.03] border border-white/[0.06] text-[11px] text-slate-400">
                  <Icon size={13} className="text-green-500 shrink-0" />
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Activity log */}
          <div>
            <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-3 flex items-center gap-2">
              Live Audit Stream
              <span className="flex items-center gap-1 text-green-500">
                <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
                <span>LIVE</span>
              </span>
            </div>
            <div className="bg-[#0d1117] border border-white/[0.06] rounded-lg overflow-hidden">
              {[
                { time: "04:25:20 IST", type: "INFO",  detail: "Session initialized — Bengaluru Central node" },
                { time: "04:15:45 IST", type: "WARN",  detail: "Authentication failure from 10.4.82.201 — logged" },
                { time: "04:07:34 IST", type: "INFO",  detail: "AI prediction model v4.2.1 refreshed successfully" },
                { time: "03:58:12 IST", type: "INFO",  detail: "Database sync complete — 14,281 records updated" },
              ].map((l, i) => (
                <div key={i} className={cn("flex items-center gap-3 px-4 py-2 text-[10px] font-mono", i % 2 === 0 ? "bg-white/[0.02]" : "")}>
                  <span className="text-slate-600 shrink-0 w-24">{l.time}</span>
                  <span className={cn("shrink-0 font-bold w-10", l.type === "WARN" ? "text-amber-400" : "text-blue-400")}>[{l.type}]</span>
                  <span className="text-slate-500">{l.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="shrink-0 px-20 py-8">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center">
                <Shield size={10} className="text-white" />
              </div>
              <span className="text-[11px] font-bold text-slate-400">SentinelAI — Karnataka SCRB</span>
            </div>
            <p className="text-[10px] text-slate-600 max-w-xs leading-relaxed">
              SentinelAI Distributed Government. This system is for authorized personnel only. All activities are logged
              and legally monitored; unauthorized access is prohibited by federal law.
            </p>
            <div className="text-[10px] font-mono text-slate-700 mt-3">© 2026 SentinelAI · KSP-SOP-2.4</div>
          </div>
          <div className="grid grid-cols-2 gap-x-16 gap-y-1 text-[11px]">
            <div>
              <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-2">Internal</div>
              {["System Status", "AI Model", "Secure Session", "Jurisdiction Map"].map((l) => (
                <div key={l} className="text-slate-600 hover:text-slate-400 cursor-pointer transition-colors py-0.5">{l}</div>
              ))}
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-2">Documentation</div>
              {["Operational Manual", "Security Protocol", "API Specification", "Support Desk"].map((l) => (
                <div key={l} className="text-slate-600 hover:text-slate-400 cursor-pointer transition-colors py-0.5">{l}</div>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Platform Overview modal */}
      {overviewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-6">
          <div className="w-full max-w-2xl bg-[#111827] border border-white/[0.1] rounded-xl shadow-2xl overflow-hidden">
            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 bg-blue-600 rounded-md flex items-center justify-center">
                  <Shield size={14} className="text-white" />
                </div>
                <div>
                  <div className="text-[13px] font-bold text-slate-100">SentinelAI — Platform Overview</div>
                  <div className="text-[10px] text-slate-500">AI-Powered Crime Intelligence Platform · Karnataka SCRB</div>
                </div>
              </div>
              <button onClick={() => setOverviewOpen(false)} className="p-1.5 rounded text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-colors">
                <X size={16} />
              </button>
            </div>
            {/* Module grid */}
            <div className="p-6">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-4">System Modules</div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: LayoutDashboard, label: "Command Center",       desc: "Real-time operational dashboard with KPI monitoring, tactical alerts, and AI analysis panel.",       color: "text-blue-400"   },
                  { icon: Brain,           label: "AI Investigation",     desc: "Natural language investigation workspace with voice, context-aware AI, and explainable reasoning.",  color: "text-purple-400" },
                  { icon: Folder,          label: "Case Management",      desc: "Manage active FIRs, suspects, evidence, and full case lifecycle with AI confidence scoring.",       color: "text-amber-400"  },
                  { icon: Map,             label: "Crime Intelligence Map", desc: "Geospatial crime hotspot detection, predictive heatmaps, and entity location intelligence.",    color: "text-green-400"  },
                  { icon: Network,         label: "Network Analysis",     desc: "Criminal network graph visualization with relationship mapping and link analysis.",                 color: "text-cyan-400"   },
                  { icon: BarChart3,       label: "Crime Analytics",      desc: "Strategic trend analysis, predictive forecasting, and category-level crime intelligence.",          color: "text-orange-400" },
                  { icon: FileText,        label: "Reports Workspace",    desc: "AI-assisted report generation with PDF export and digital chain-of-custody documentation.",        color: "text-blue-300"   },
                  { icon: Archive,         label: "Evidence Repository",  desc: "Secure evidence management with audit trail, AI analysis, and chain-of-custody tracking.",        color: "text-rose-400"   },
                ].map(({ icon: Icon, label, desc, color }) => (
                  <div key={label} className="flex items-start gap-3 p-3.5 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] transition-colors">
                    <div className={cn("shrink-0 mt-0.5", color)}><Icon size={15} /></div>
                    <div>
                      <div className="text-[12px] font-semibold text-slate-200 mb-0.5">{label}</div>
                      <div className="text-[10px] text-slate-500 leading-relaxed">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between pt-4 border-t border-white/[0.06]">
                <div className="text-[11px] text-slate-500">v4.2.1 · Karnataka State Police · SCRB</div>
                <button
                  onClick={() => { setOverviewOpen(false); onLogin(); }}
                  className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-[12px] font-bold rounded-lg transition-colors"
                >
                  <Lock size={12} />
                  Launch Platform
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// PAGE — EVIDENCE REPOSITORY
// ============================================================

const evidenceItems = [
  { id: "EVD-2026-0841", caseId: "FIR-2026-0142", title: "Crypto Transaction Ledger", type: "Financial Record", format: "JSON", size: "840 KB", status: "AI Analyzed", custody: "Verified", added: "2026-06-28", aiScore: 96, tags: ["crypto", "financial"] },
  { id: "EVD-2026-0840", caseId: "FIR-2026-0142", title: "CCTV Footage – MG Road ATM", type: "Video", format: "MP4", size: "2.1 GB", status: "Under Review", custody: "Pending", added: "2026-06-27", aiScore: 72, tags: ["cctv", "visual"] },
  { id: "EVD-2026-0839", caseId: "FIR-2025-8821", title: "AWPR Blockchain Hash Records", type: "Digital Evidence", format: "PDF", size: "1.2 MB", status: "Verified", custody: "Verified", added: "2026-06-26", aiScore: 91, tags: ["blockchain", "awpr"] },
  { id: "EVD-2026-0838", caseId: "FIR-2025-8821", title: "Call Detail Records – IMEI 9281", type: "Telecom Record", format: "XLSX", size: "340 KB", status: "Verified", custody: "Verified", added: "2026-06-25", aiScore: 88, tags: ["cdr", "telecom"] },
  { id: "EVD-2026-0837", caseId: "FIR-2025-5501", title: "Dark Web Marketplace Screenshots", type: "Digital Evidence", format: "PNG", size: "18.4 MB", status: "AI Analyzed", custody: "Verified", added: "2026-06-24", aiScore: 84, tags: ["darkweb", "visual"] },
  { id: "EVD-2026-0836", caseId: "FIR-2026-0142", title: "Bank Statement – SBI XXX-4421", type: "Financial Record", format: "PDF", size: "2.8 MB", status: "Verified", custody: "Chain OK", added: "2026-06-23", aiScore: 93, tags: ["bank", "financial"] },
  { id: "EVD-2026-0835", caseId: "FIR-2025-7734", title: "Soil Sample Lab Report", type: "Forensic Report", format: "PDF", size: "560 KB", status: "Under Review", custody: "Pending", added: "2026-06-22", aiScore: 65, tags: ["forensic", "lab"] },
  { id: "EVD-2026-0834", caseId: "FIR-2025-5501", title: "Seized Laptop Forensic Image", type: "Digital Forensics", format: "IMG", size: "128 GB", status: "AI Analyzed", custody: "Verified", added: "2026-06-21", aiScore: 79, tags: ["forensic", "digital"] },
];

const evidenceTypeIcon: Record<string, React.ReactNode> = {
  "Financial Record": <Database size={14} />,
  "Video": <Eye size={14} />,
  "Digital Evidence": <ScanLine size={14} />,
  "Telecom Record": <Phone size={14} />,
  "Forensic Report": <FileSearch size={14} />,
  "Digital Forensics": <Laptop size={14} />,
};

function EvidenceRepositoryPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [selected, setSelected] = useState(evidenceItems[0]);
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [filterType, setFilterType] = useState("ALL");

  const filtered = evidenceItems.filter((e) => {
    const statusOk = filterStatus === "ALL" || e.status === filterStatus;
    const typeOk = filterType === "ALL" || e.type === filterType;
    return statusOk && typeOk;
  });

  const statusMap: Record<string, string> = {
    "Verified": "ACTIVE",
    "AI Analyzed": "MEDIUM",
    "Under Review": "REVIEW",
    "Pending": "LOW",
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left: filters + list */}
      <div className="w-[380px] shrink-0 flex flex-col border-r border-white/[0.06]">
        {/* Search + toolbar */}
        <div className="p-3 border-b border-white/[0.06] space-y-2">
          <div className="flex items-center gap-2">
            <Input placeholder="Search evidence, IDs, cases..." icon={<Search size={12} />} className="flex-1" />
            <Btn variant="primary" size="xs" icon={<Plus size={11} />}>Upload</Btn>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setViewMode("list")}
              className={cn("p-1.5 rounded transition-colors", viewMode === "list" ? "bg-blue-600/20 text-blue-400" : "text-slate-600 hover:text-slate-400")}
            >
              <List size={13} />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={cn("p-1.5 rounded transition-colors", viewMode === "grid" ? "bg-blue-600/20 text-blue-400" : "text-slate-600 hover:text-slate-400")}
            >
              <Layers2 size={13} />
            </button>
            <div className="mx-1 h-4 w-px bg-white/[0.08]" />
            {["ALL", "Verified", "AI Analyzed", "Under Review"].map((s) => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={cn(
                  "px-2 py-0.5 rounded text-[10px] font-semibold transition-colors border",
                  filterStatus === s
                    ? "bg-blue-600/20 text-blue-400 border-blue-500/30"
                    : "text-slate-600 border-transparent hover:text-slate-400"
                )}
              >
                {s === "ALL" ? "All" : s}
              </button>
            ))}
          </div>
        </div>

        {/* Stats strip */}
        <div className="flex px-3 py-2 gap-3 border-b border-white/[0.06]">
          {[
            { label: "Total", value: evidenceItems.length, color: "text-slate-300" },
            { label: "Verified", value: evidenceItems.filter(e => e.status === "Verified").length, color: "text-green-400" },
            { label: "AI Analyzed", value: evidenceItems.filter(e => e.status === "AI Analyzed").length, color: "text-purple-400" },
            { label: "Pending", value: evidenceItems.filter(e => e.status === "Under Review").length, color: "text-amber-400" },
          ].map(({ label, value, color }) => (
            <div key={label} className="text-center">
              <div className={cn("text-sm font-bold font-mono", color)}>{value}</div>
              <div className="text-[9px] text-slate-600">{label}</div>
            </div>
          ))}
          <div className="ml-auto flex items-center gap-1">
            <Btn variant="ghost" size="xs" icon={<Filter size={10} />} />
            <Btn variant="ghost" size="xs" icon={<Download size={10} />} />
          </div>
        </div>

        {/* Evidence list */}
        <div className="flex-1 overflow-y-auto divide-y divide-white/[0.04]">
          {filtered.map((e) => (
            <div
              key={e.id}
              onClick={() => setSelected(e)}
              className={cn(
                "group w-full text-left px-3 py-3 hover:bg-white/[0.03] transition-colors cursor-pointer relative",
                selected?.id === e.id && "bg-blue-600/10 border-l-2 border-blue-500"
              )}
            >
              <div className="flex items-start gap-2.5">
                <div className="text-slate-500 mt-0.5 shrink-0">
                  {evidenceTypeIcon[e.type] || <FileText size={14} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] font-mono text-blue-400 shrink-0">{e.id}</span>
                    <Badge label={e.status === "Verified" ? "VERIFIED" : e.status === "AI Analyzed" ? "AI" : e.status === "Under Review" ? "REVIEW" : "PENDING"}
                      variant={statusMap[e.status] || "LOW"} />
                  </div>
                  <div className="text-[12px] font-semibold text-slate-200 truncate">{e.title}</div>
                  <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-500">
                    <span className="font-mono">{e.caseId}</span>
                    <span>·</span>
                    <span>{e.format}</span>
                    <span>·</span>
                    <span>{e.size}</span>
                    <span className="ml-auto">{e.added}</span>
                  </div>
                  {/* Hover action row */}
                  <div className="flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {[
                      { icon: Eye, label: "Preview" },
                      { icon: Download, label: "Download" },
                      { icon: GitBranch, label: "Custody" },
                      { icon: FolderOpen, label: "Open Case" },
                    ].map(({ icon: Icon, label }) => (
                      <button
                        key={label}
                        onClick={(ev) => ev.stopPropagation()}
                        className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-semibold text-slate-500 hover:text-slate-300 hover:bg-white/[0.06] border border-transparent hover:border-white/[0.08] transition-all"
                      >
                        <Icon size={9} />
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Evidence detail */}
      {selected && (
        <div className="flex-1 flex flex-col overflow-hidden min-w-0">
          {/* Header */}
          <div className="px-5 py-4 border-b border-white/[0.06] flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[12px] font-mono text-blue-400">{selected.id}</span>
                <Badge label={selected.status === "Verified" ? "VERIFIED" : selected.status.toUpperCase()} variant={statusMap[selected.status] || "LOW"} />
                <Badge label={`Custody: ${selected.custody}`} variant={selected.custody === "Verified" || selected.custody === "Chain OK" ? "ACTIVE" : "REVIEW"} />
              </div>
              <h2 className="text-base font-bold text-slate-100">{selected.title}</h2>
              <div className="text-[11px] text-slate-500 mt-0.5">
                {selected.type} · {selected.format} · {selected.size} · Case {selected.caseId}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Btn variant="ai" size="sm" icon={<Sparkles size={11} />}>AI Analyze</Btn>
              <Btn variant="secondary" size="sm" icon={<Download size={11} />}>Download</Btn>
              <Btn variant="ghost" size="sm" icon={<MoreHorizontal size={11} />} />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            <div className="grid grid-cols-3 gap-4">
              {/* Main info */}
              <div className="col-span-2 space-y-4">
                {/* AI Analysis */}
                <AIPanel title="AI Evidence Analysis" icon={<Brain size={12} />}>
                  <p className="text-[12px] text-slate-300 leading-relaxed mb-3">
                    Evidence item analyzed across {selected.tags.join(", ")} correlation vectors.
                    Pattern confidence score: {selected.aiScore}%. Recommended for
                    {selected.aiScore >= 90 ? " immediate court submission." : selected.aiScore >= 75 ? " further cross-referencing." : " additional review before submission."}
                  </p>
                  <div className="space-y-1.5">
                    <ConfidenceBar label="Evidence Confidence" value={selected.aiScore} />
                    <ConfidenceBar label="Chain of Custody Integrity" value={selected.custody === "Verified" ? 100 : 72} color="#22c55e" />
                    <ConfidenceBar label="Cross-Case Relevance" value={Math.round(selected.aiScore * 0.85)} color="#06b6d4" />
                  </div>
                </AIPanel>

                {/* Chain of Custody */}
                <Card noPad>
                  <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
                    <div className="flex items-center gap-1.5">
                      <GitBranch size={13} className="text-slate-400" />
                      <span className="text-[12px] font-semibold text-slate-300">Chain of Custody</span>
                    </div>
                    <Badge label="VERIFIED" variant="ACTIVE" />
                  </div>
                  <div className="divide-y divide-white/[0.04]">
                    {[
                      { action: "Evidence collected", officer: "Insp. Vikram Singh", date: selected.added, hash: "sha256:4a2f..." },
                      { action: "Digital signature applied", officer: "System", date: selected.added, hash: "sha256:8c1e..." },
                      { action: "Uploaded to repository", officer: "SI Kavya Rao", date: selected.added, hash: "sha256:2d9a..." },
                      { action: "AI analysis complete", officer: "SentinelAI v4.2", date: "2026-06-29", hash: "sha256:7f3b..." },
                    ].map((c, i) => (
                      <div key={i} className="flex items-center gap-3 px-4 py-2.5">
                        <CheckCircle size={12} className="text-green-500 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-[11px] font-semibold text-slate-300">{c.action}</div>
                          <div className="text-[10px] text-slate-500">{c.officer} · {c.date}</div>
                        </div>
                        <div className="text-[9px] font-mono text-slate-600 shrink-0">{c.hash}</div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Linked Cases */}
                <Card>
                  <CardHeader title="Linked Cases" icon={<Folder size={13} className="text-blue-400" />} />
                  <div className="space-y-2">
                    {cases.filter(c => c.id === selected.caseId || Math.random() > 0.7).slice(0, 2).map((c) => (
                      <div key={c.id} className="flex items-center gap-3 p-2.5 rounded bg-white/[0.03] border border-white/[0.05]">
                        <Folder size={12} className="text-blue-400 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-[11px] font-mono text-blue-400">{c.id}</div>
                          <div className="text-[11px] text-slate-400 truncate">{c.title}</div>
                        </div>
                        <Badge label={c.priority} variant={c.priority} />
                        <ExternalLink size={11} className="text-slate-600" />
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Sidebar info */}
              <div className="space-y-3">
                <Card>
                  <SectionLabel>Evidence Details</SectionLabel>
                  <div className="space-y-2.5">
                    {[
                      { label: "Evidence ID", value: selected.id },
                      { label: "Type", value: selected.type },
                      { label: "Format", value: selected.format },
                      { label: "File Size", value: selected.size },
                      { label: "Case Reference", value: selected.caseId },
                      { label: "Date Added", value: selected.added },
                    ].map(({ label, value }) => (
                      <div key={label}>
                        <div className="text-[10px] text-slate-600 mb-0.5">{label}</div>
                        <div className="text-[11px] font-semibold text-slate-300 font-mono">{value}</div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card>
                  <SectionLabel>AI Score</SectionLabel>
                  <div className="text-2xl font-bold font-mono text-purple-400 mb-1">{selected.aiScore}%</div>
                  <div className="text-[10px] text-slate-500">Confidence score based on cross-analysis</div>
                </Card>

                <Card>
                  <SectionLabel>Tags</SectionLabel>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.tags.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.06] text-[10px] text-slate-400 font-mono">
                        #{t}
                      </span>
                    ))}
                  </div>
                </Card>

                <Card>
                  <SectionLabel>Actions</SectionLabel>
                  <div className="space-y-1.5">
                    {[
                      { icon: Download, label: "Download Evidence" },
                      { icon: Share2, label: "Share with Team" },
                      { icon: Printer, label: "Print Chain of Custody" },
                      { icon: Archive, label: "Archive Item" },
                    ].map(({ icon: Icon, label }) => (
                      <Btn key={label} variant="secondary" size="xs" className="w-full justify-start" icon={<Icon size={11} />}>
                        {label}
                      </Btn>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// PAGE — SETTINGS
// ============================================================

function SettingsPage({ theme, onThemeChange, lang, onLangChange }: {
  theme?: Theme; onThemeChange?: (t: Theme) => void;
  lang?: Lang;   onLangChange?:  (l: Lang)  => void;
}) {
  const [activeSection, setActiveSection] = useState("general");
  const [notifPrefs, setNotifPrefs] = useState({ email: true, push: true, desktop: true, critical: true, daily: false, sound: false, mute: false, autoClear: true });
  const [access, setAccess] = useState({ compact: false, highContrast: false, reducedMotion: false });
  const [general, setGeneral] = useState({ autoRefresh: true, timeFormat24: true, rememberFilters: true, confirmActions: true });
  const [defaultPage, setDefaultPage] = useState<Page>("dashboard");

  const sections = [
    { id: "general",       label: "General",             icon: Settings,   group: "Account" },
    { id: "appearance",    label: "Appearance",          icon: Sun,        group: "Account" },
    { id: "language",      label: "Language",            icon: Globe,      group: "Account" },
    { id: "notifications", label: "Notifications",       icon: Bell,       group: "Account" },
    { id: "accessibility", label: "Accessibility",       icon: Monitor,    group: "Account" },
    { id: "security",      label: "Security & Access",   icon: Shield,     group: "Platform" },
    { id: "ai-engine",     label: "AI Engine",           icon: Brain,      group: "Platform" },
    { id: "system",        label: "System Configuration",icon: Cpu,        group: "Platform" },
    { id: "users",         label: "User Administration", icon: Users,      group: "Platform" },
    { id: "audit",         label: "Audit Logs",          icon: Terminal,   group: "Platform" },
    { id: "integrations",  label: "Integrations",        icon: Network,    group: "Platform" },
    { id: "about",         label: "About SentinelAI",    icon: Info,       group: "Platform" },
  ];

  function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
    return (
      <button onClick={onToggle}
        className={cn("relative w-9 h-5 rounded-full transition-colors shrink-0", on ? "bg-blue-600" : "bg-white/10")}>
        <div className={cn("absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all", on ? "left-[18px]" : "left-0.5")} />
      </button>
    );
  }

  function SettingRow({ label, sub, children }: { label: string; sub?: string; children: React.ReactNode }) {
    return (
      <div className="flex items-center justify-between py-3 border-b border-white/[0.04] last:border-0">
        <div>
          <div className="text-[12px] font-medium text-slate-300">{label}</div>
          {sub && <div className="text-[10px] text-slate-600 mt-0.5">{sub}</div>}
        </div>
        {children}
      </div>
    );
  }

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left settings nav */}
      <div className="w-[220px] shrink-0 flex flex-col border-r border-white/[0.06]">
        <div className="px-4 py-3 border-b border-white/[0.06]">
          <div className="text-[11px] font-bold text-slate-300">Settings</div>
          <div className="text-[10px] text-slate-600 mt-0.5">SentinelAI Configuration</div>
        </div>
        <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-0.5">
          {["Account", "Platform"].map(group => (
            <div key={group} className="mb-3">
              <div className="text-[9px] font-bold text-slate-600 uppercase tracking-[0.12em] px-2.5 mb-1">{group}</div>
              {sections.filter(s => s.group === group).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveSection(id)}
                  className={cn(
                    "w-full flex items-center gap-2.5 px-2.5 py-2 rounded text-[12px] font-medium transition-colors text-left",
                    activeSection === id
                      ? "bg-blue-600/15 text-blue-400"
                      : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200"
                  )}
                >
                  <Icon size={13} className={activeSection === id ? "text-blue-400" : "text-slate-500"} />
                  {label}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="px-4 py-2.5 border-t border-white/[0.06]">
          <div className="text-[10px] text-slate-600 font-mono">v4.2.1-SECURE · KSP-SOP-2.4</div>
        </div>
      </div>

      {/* Main settings content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeSection === "system" && (
          <div className="max-w-2xl space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-100 mb-1">System Configuration</h2>
              <p className="text-[12px] text-slate-500">Core platform settings and operational parameters.</p>
            </div>

            {/* System status cards */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "System Status", value: "OPERATIONAL", color: "text-green-400", dot: "bg-green-500" },
                { label: "AI Engine", value: "ACTIVE V4.2.1", color: "text-green-400", dot: "bg-green-500" },
                { label: "Node Latency", value: "12ms", color: "text-blue-400", dot: "bg-blue-500" },
              ].map((s) => (
                <Card key={s.label}>
                  <div className="text-[10px] text-slate-500 mb-2">{s.label}</div>
                  <div className="flex items-center gap-1.5">
                    <span className={cn("w-2 h-2 rounded-full", s.dot)} />
                    <span className={cn("text-sm font-bold font-mono", s.color)}>{s.value}</span>
                  </div>
                </Card>
              ))}
            </div>

            {/* Settings form */}
            <Card>
              <CardHeader title="Platform Settings" />
              <div className="space-y-4">
                {[
                  { label: "Platform Name", value: "SentinelAI Command Center", hint: "Displayed in all headers and reports" },
                  { label: "Jurisdiction", value: "Bengaluru Central · Karnataka State Police", hint: "Current operational jurisdiction" },
                  { label: "Data Retention", value: "365 days", hint: "Evidence and log retention period" },
                  { label: "Session Timeout", value: "30 minutes", hint: "Auto-logout after inactivity" },
                ].map(({ label, value, hint }) => (
                  <div key={label} className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="text-[12px] font-semibold text-slate-300 mb-0.5">{label}</div>
                      <div className="text-[10px] text-slate-600">{hint}</div>
                    </div>
                    <input
                      defaultValue={value}
                      className="w-56 bg-[#0d1117] border border-white/[0.08] rounded px-3 py-1.5 text-[12px] text-slate-300 focus:outline-none focus:border-blue-500/40 transition-colors"
                    />
                  </div>
                ))}
              </div>
            </Card>

            {/* Toggles */}
            <Card>
              <CardHeader title="Feature Flags" />
              <div className="space-y-3">
                {[
                  { label: "Real-time AI Analysis", sub: "Enable continuous AI monitoring", on: true },
                  { label: "Predictive Crime Mapping", sub: "AI-powered geographic forecasting", on: true },
                  { label: "Automated Report Generation", sub: "Generate intelligence briefs automatically", on: false },
                  { label: "Multi-agency Sync", sub: "Share intelligence with connected agencies", on: true },
                  { label: "Biometric Verification", sub: "Require biometric authentication for critical actions", on: false },
                ].map(({ label, sub, on }) => (
                  <div key={label} className="flex items-center justify-between py-1.5 border-b border-white/[0.04] last:border-0">
                    <div>
                      <div className="text-[12px] font-semibold text-slate-300">{label}</div>
                      <div className="text-[10px] text-slate-600">{sub}</div>
                    </div>
                    <div className={cn(
                      "relative w-9 h-5 rounded-full cursor-pointer transition-colors",
                      on ? "bg-blue-600" : "bg-white/10"
                    )}>
                      <div className={cn(
                        "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all",
                        on ? "left-[18px]" : "left-0.5"
                      )} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <div className="flex items-center gap-2">
              <Btn variant="primary" size="sm" icon={<CheckCircle size={11} />}>Save Configuration</Btn>
              <Btn variant="secondary" size="sm">Reset to Defaults</Btn>
            </div>
          </div>
        )}

        {activeSection === "ai-engine" && (
          <div className="max-w-2xl space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-100 mb-1">AI Engine Configuration</h2>
              <p className="text-[12px] text-slate-500">Model parameters, training configuration, and intelligence thresholds.</p>
            </div>
            <Card>
              <CardHeader title="Model Status" icon={<Brain size={13} className="text-purple-400" />} />
              <div className="space-y-3">
                {[
                  { label: "Active Model", value: "SentinelAI v4.2.1-SECURE" },
                  { label: "Model Accuracy", value: "96.7%" },
                  { label: "Last Trained", value: "2026-07-01" },
                  { label: "Training Dataset", value: "14.2M events" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between text-[12px]">
                    <span className="text-slate-500">{label}</span>
                    <span className="font-mono font-semibold text-slate-300">{value}</span>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <CardHeader title="Detection Thresholds" />
              <div className="space-y-4">
                {[
                  { label: "Alert Confidence Threshold", value: 85, color: "#3b82f6" },
                  { label: "Network Link Confidence", value: 78, color: "#8b5cf6" },
                  { label: "Financial Pattern Sensitivity", value: 92, color: "#22c55e" },
                ].map(({ label, value, color }) => (
                  <div key={label}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[12px] text-slate-300">{label}</span>
                      <span className="text-[12px] font-mono font-semibold text-slate-200">{value}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${value}%`, backgroundColor: color }} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeSection === "users" && (
          <div className="max-w-3xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-100 mb-1">User Administration</h2>
                <p className="text-[12px] text-slate-500">Manage officer access, roles, and permissions.</p>
              </div>
              <Btn variant="primary" size="sm" icon={<Plus size={11} />}>Add Officer</Btn>
            </div>
            <Card noPad>
              <div className="px-4 py-3 border-b border-white/[0.06] flex items-center justify-between">
                <span className="text-[12px] font-semibold text-slate-300">Officers (12 active)</span>
                <Input placeholder="Search officers..." icon={<Search size={11} />} className="w-48" />
              </div>
              <div className="divide-y divide-white/[0.04]">
                {[
                  { name: "Insp. Vikram Singh", id: "IPS-001", role: "Senior Investigator", status: "Online", rank: "Inspector" },
                  { name: "SI Kavya Rao", id: "IPS-002", role: "Intelligence Analyst", status: "Online", rank: "Sub-Inspector" },
                  { name: "Insp. Rajan Pillai", id: "IPS-003", role: "Case Manager", status: "Away", rank: "Inspector" },
                  { name: "SI Priya Menon", id: "IPS-004", role: "Network Analyst", status: "Offline", rank: "Sub-Inspector" },
                  { name: "Insp. Arjun Das", id: "IPS-005", role: "Senior Investigator", status: "Online", rank: "Inspector" },
                ].map((u) => (
                  <div key={u.id} className="flex items-center gap-3 px-4 py-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600/40 to-purple-600/40 border border-white/10 flex items-center justify-center text-[11px] font-bold text-slate-300 shrink-0">
                      {u.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[12px] font-semibold text-slate-200">{u.name}</div>
                      <div className="text-[10px] text-slate-500">{u.id} · {u.rank} · {u.role}</div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className={cn("w-1.5 h-1.5 rounded-full",
                        u.status === "Online" ? "bg-green-500" : u.status === "Away" ? "bg-amber-500" : "bg-slate-600"
                      )} />
                      <span className="text-[10px] text-slate-500">{u.status}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Btn variant="ghost" size="xs" icon={<Edit size={10} />} />
                      <Btn variant="ghost" size="xs" icon={<MoreHorizontal size={10} />} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeSection === "audit" && (
          <div className="max-w-3xl space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-100 mb-1">Audit Logs</h2>
              <p className="text-[12px] text-slate-500">System activity, authentication events, and data access records.</p>
            </div>
            <Card noPad>
              <div className="px-4 py-3 border-b border-white/[0.06] flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[12px] font-semibold text-slate-300">Live Audit Stream</span>
                </div>
                <div className="flex items-center gap-2">
                  <Btn variant="ghost" size="xs" icon={<Filter size={10} />}>Filter</Btn>
                  <Btn variant="ghost" size="xs" icon={<Download size={10} />}>Export</Btn>
                </div>
              </div>
              <div className="divide-y divide-white/[0.04]">
                {[...activityLog, ...activityLog].map((entry, i) => (
                  <div key={i} className="flex items-center gap-3 px-4 py-2.5 font-mono text-[10px] hover:bg-white/[0.02] transition-colors">
                    <span className="text-slate-600 w-16 shrink-0">{entry.time}</span>
                    <span className={cn(
                      "w-12 shrink-0 font-bold",
                      entry.type === "ALERT" ? "text-red-400" : entry.type === "WARN" ? "text-amber-400" : "text-blue-400"
                    )}>[{entry.type}]</span>
                    <span className="text-slate-400 flex-1">{entry.msg}</span>
                    <button className="text-slate-600 hover:text-slate-400 transition-colors shrink-0">
                      <ExternalLink size={10} />
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* ── GENERAL ────────────────────────────────────── */}
        {activeSection === "general" && (
          <div className="max-w-2xl space-y-6">
            <div><h2 className="text-base font-bold text-slate-100 mb-1">General</h2>
              <p className="text-[12px] text-slate-500">Interface behaviour and display preferences.</p></div>
            <Card>
              <CardHeader title="Behaviour" />
              <SettingRow label="Auto-Refresh Data" sub="Refresh dashboard and widgets every 60 seconds">
                <Toggle on={general.autoRefresh} onToggle={() => setGeneral(g => ({ ...g, autoRefresh: !g.autoRefresh }))} />
              </SettingRow>
              <SettingRow label="24-Hour Time Format" sub="Display all timestamps in 24h format">
                <Toggle on={general.timeFormat24} onToggle={() => setGeneral(g => ({ ...g, timeFormat24: !g.timeFormat24 }))} />
              </SettingRow>
              <SettingRow label="Remember Filters" sub="Persist search filters across sessions">
                <Toggle on={general.rememberFilters} onToggle={() => setGeneral(g => ({ ...g, rememberFilters: !g.rememberFilters }))} />
              </SettingRow>
              <SettingRow label="Confirm Critical Actions" sub="Show confirmation dialogs before destructive operations">
                <Toggle on={general.confirmActions} onToggle={() => setGeneral(g => ({ ...g, confirmActions: !g.confirmActions }))} />
              </SettingRow>
            </Card>
            <Card>
              <CardHeader title="Default Landing Page" subtitle="Page shown after login" />
              <div className="grid grid-cols-3 gap-2 mt-1">
                {(["dashboard", "ai-investigation", "cases"] as Page[]).map(p => (
                  <button key={p} onClick={() => setDefaultPage(p)}
                    className={cn("py-2.5 rounded-lg border text-[11px] font-medium transition-colors",
                      defaultPage === p ? "bg-blue-600/15 border-blue-500/40 text-blue-300" : "bg-white/[0.03] border-white/[0.06] text-slate-400 hover:border-white/[0.12] hover:text-slate-200"
                    )}>
                    {p === "ai-investigation" ? "AI Investigation" : p === "dashboard" ? "Dashboard" : "Cases"}
                  </button>
                ))}
              </div>
            </Card>
            <div className="flex gap-2">
              <Btn variant="primary" size="sm" icon={<CheckCircle size={11} />} onClick={() => toast.success("General settings saved")}>Save</Btn>
              <Btn variant="secondary" size="sm" onClick={() => toast.info("Reset to defaults")}>Reset Defaults</Btn>
            </div>
          </div>
        )}

        {/* ── APPEARANCE ─────────────────────────────────── */}
        {activeSection === "appearance" && (
          <div className="max-w-2xl space-y-6">
            <div><h2 className="text-base font-bold text-slate-100 mb-1">Appearance</h2>
              <p className="text-[12px] text-slate-500">Theme, density, and visual preferences.</p></div>
            <Card>
              <CardHeader title="Theme" subtitle="Select your preferred colour scheme" />
              <div className="grid grid-cols-3 gap-3 mt-1">
                {([
                  { value: "dark",   icon: Moon,    label: "Dark",   desc: "Default enterprise dark" },
                  { value: "light",  icon: Sun,     label: "Light",  desc: "Azure-style light mode" },
                  { value: "system", icon: Monitor, label: "System", desc: "Follow OS preference" },
                ] as { value: Theme; icon: any; label: string; desc: string }[]).map(({ value, icon: Icon, label, desc }) => (
                  <button key={value}
                    onClick={() => { onThemeChange?.(value); toast.success(`Theme set to ${label}`); }}
                    className={cn("flex flex-col items-center gap-2 p-4 rounded-lg border transition-colors text-center",
                      theme === value
                        ? "bg-blue-600/15 border-blue-500/40 text-blue-300"
                        : "bg-white/[0.03] border-white/[0.06] text-slate-400 hover:border-white/[0.12] hover:text-slate-200"
                    )}>
                    <Icon size={18} />
                    <div>
                      <div className="text-[11px] font-bold">{label}</div>
                      <div className="text-[9px] opacity-70 mt-0.5">{desc}</div>
                    </div>
                    {theme === value && <CheckCircle size={10} className="text-blue-400" />}
                  </button>
                ))}
              </div>
            </Card>
            <Card>
              <CardHeader title="Interface Density" />
              <SettingRow label="Compact Mode" sub="Reduce padding to fit more content on screen">
                <Toggle on={access.compact} onToggle={() => setAccess(a => ({ ...a, compact: !a.compact }))} />
              </SettingRow>
              <SettingRow label="Reduced Animations" sub="Minimise motion for improved performance">
                <Toggle on={access.reducedMotion} onToggle={() => setAccess(a => ({ ...a, reducedMotion: !a.reducedMotion }))} />
              </SettingRow>
              <SettingRow label="High Contrast" sub="Increase border and text contrast ratio">
                <Toggle on={access.highContrast} onToggle={() => setAccess(a => ({ ...a, highContrast: !a.highContrast }))} />
              </SettingRow>
            </Card>
          </div>
        )}

        {/* ── LANGUAGE ───────────────────────────────────── */}
        {activeSection === "language" && (
          <div className="max-w-2xl space-y-6">
            <div><h2 className="text-base font-bold text-slate-100 mb-1">Language</h2>
              <p className="text-[12px] text-slate-500">Select the interface language for your session.</p></div>
            <Card>
              <CardHeader title="Interface Language" subtitle="Applied to navigation labels and common UI elements" />
              <div className="grid grid-cols-3 gap-3 mt-2">
                {([
                  { value: "EN", label: "English",      sub: "Default",         flag: "🇬🇧" },
                  { value: "KN", label: "ಕನ್ನಡ",         sub: "Kannada",         flag: "🇮🇳" },
                  { value: "SYS", label: "System",      sub: "Auto-detect",     flag: "⚙️" },
                ]).map(({ value, label, sub, flag }) => (
                  <button key={value}
                    onClick={() => {
                      if (value !== "SYS") {
                        onLangChange?.(value as Lang);
                        toast.success(value === "KN" ? "ಭಾಷೆ ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ" : "Language set to English");
                      } else {
                        toast.info("System language detection — available in production");
                      }
                    }}
                    className={cn("flex flex-col items-center gap-2 p-4 rounded-lg border transition-colors",
                      lang === value
                        ? "bg-blue-600/15 border-blue-500/40 text-blue-300"
                        : "bg-white/[0.03] border-white/[0.06] text-slate-400 hover:border-white/[0.12] hover:text-slate-200"
                    )}>
                    <span className="text-2xl">{flag}</span>
                    <div className="text-center">
                      <div className="text-[12px] font-bold">{label}</div>
                      <div className="text-[9px] opacity-70">{sub}</div>
                    </div>
                    {lang === value && <CheckCircle size={10} className="text-blue-400" />}
                  </button>
                ))}
              </div>
            </Card>
            <Card>
              <CardHeader title="Localisation Notice" />
              <div className="text-[12px] text-slate-400 leading-relaxed">
                Full Kannada localisation is in progress. Currently, the sidebar navigation and key interface labels switch to ಕನ್ನಡ when Kannada is selected.
                Complete translation including all reports, alerts, and AI output is planned for the next major release.
              </div>
            </Card>
          </div>
        )}

        {/* ── NOTIFICATIONS ──────────────────────────────── */}
        {activeSection === "notifications" && (
          <div className="max-w-2xl space-y-6">
            <div><h2 className="text-base font-bold text-slate-100 mb-1">Notifications</h2>
              <p className="text-[12px] text-slate-500">Configure how and when you receive alerts.</p></div>
            <Card>
              <CardHeader title="Delivery Channels" subtitle="Where notifications are sent" />
              <SettingRow label="Desktop Alerts" sub="System-level browser push notifications">
                <Toggle on={notifPrefs.desktop} onToggle={() => setNotifPrefs(n => ({ ...n, desktop: !n.desktop }))} />
              </SettingRow>
              <SettingRow label="Email Notifications" sub="Daily digest to v.singh@ksp.gov.in">
                <Toggle on={notifPrefs.email} onToggle={() => setNotifPrefs(n => ({ ...n, email: !n.email }))} />
              </SettingRow>
              <SettingRow label="Push Notifications" sub="Mobile push to registered device">
                <Toggle on={notifPrefs.push} onToggle={() => setNotifPrefs(n => ({ ...n, push: !n.push }))} />
              </SettingRow>
              <SettingRow label="Sound Alerts" sub="Audible alert tone for critical events">
                <Toggle on={notifPrefs.sound} onToggle={() => setNotifPrefs(n => ({ ...n, sound: !n.sound }))} />
              </SettingRow>
            </Card>
            <Card>
              <CardHeader title="Preferences" subtitle="Alert filtering and retention" />
              <SettingRow label="Critical Alerts Only" sub="Suppress non-critical notifications during focused work">
                <Toggle on={notifPrefs.critical} onToggle={() => setNotifPrefs(n => ({ ...n, critical: !n.critical }))} />
              </SettingRow>
              <SettingRow label="Daily Intelligence Summary" sub="Receive a briefing digest at 07:00 IST each morning">
                <Toggle on={notifPrefs.daily} onToggle={() => setNotifPrefs(n => ({ ...n, daily: !n.daily }))} />
              </SettingRow>
              <SettingRow label="Mute All" sub="Temporarily silence all notifications">
                <Toggle on={notifPrefs.mute} onToggle={() => setNotifPrefs(n => ({ ...n, mute: !n.mute }))} />
              </SettingRow>
              <SettingRow label="Auto-Clear Read Notifications" sub="Remove notifications after 7 days">
                <Toggle on={notifPrefs.autoClear} onToggle={() => setNotifPrefs(n => ({ ...n, autoClear: !n.autoClear }))} />
              </SettingRow>
            </Card>
            <Btn variant="primary" size="sm" icon={<CheckCircle size={11} />} onClick={() => toast.success("Notification preferences saved")}>Save Preferences</Btn>
          </div>
        )}

        {/* ── ACCESSIBILITY ──────────────────────────────── */}
        {activeSection === "accessibility" && (
          <div className="max-w-2xl space-y-6">
            <div><h2 className="text-base font-bold text-slate-100 mb-1">Accessibility</h2>
              <p className="text-[12px] text-slate-500">Visual and interaction accessibility options.</p></div>
            <Card>
              <CardHeader title="Display" />
              <SettingRow label="Compact Density" sub="Reduce UI padding to display more content">
                <Toggle on={access.compact} onToggle={() => setAccess(a => ({ ...a, compact: !a.compact }))} />
              </SettingRow>
              <SettingRow label="High Contrast Mode" sub="Increase contrast for improved readability">
                <Toggle on={access.highContrast} onToggle={() => setAccess(a => ({ ...a, highContrast: !a.highContrast }))} />
              </SettingRow>
              <SettingRow label="Reduced Motion" sub="Minimise animations and transitions">
                <Toggle on={access.reducedMotion} onToggle={() => setAccess(a => ({ ...a, reducedMotion: !a.reducedMotion }))} />
              </SettingRow>
            </Card>
            <Card>
              <CardHeader title="Keyboard Navigation" subtitle="All core flows are keyboard-accessible" />
              <div className="space-y-2">
                {[
                  { key: "Ctrl + K",  desc: "Open Command Palette" },
                  { key: "Tab",       desc: "Navigate interactive elements" },
                  { key: "Escape",    desc: "Close modal or palette" },
                  { key: "Enter",     desc: "Confirm or select" },
                  { key: "G D",       desc: "Go to Dashboard" },
                  { key: "G A",       desc: "Go to AI Investigation" },
                ].map(({ key, desc }) => (
                  <div key={key} className="flex items-center justify-between py-1.5 border-b border-white/[0.04] last:border-0">
                    <span className="text-[12px] text-slate-400">{desc}</span>
                    <kbd className="px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.1] text-[10px] font-mono text-slate-300">{key}</kbd>
                  </div>
                ))}
              </div>
            </Card>
            <Btn variant="primary" size="sm" icon={<CheckCircle size={11} />} onClick={() => toast.success("Accessibility settings saved")}>Save</Btn>
          </div>
        )}

        {/* ── SECURITY ───────────────────────────────────── */}
        {activeSection === "security" && (
          <div className="max-w-2xl space-y-6">
            <div><h2 className="text-base font-bold text-slate-100 mb-1">Security & Access</h2>
              <p className="text-[12px] text-slate-500">Authentication, session management, and access control.</p></div>
            <div className="p-4 rounded-lg bg-green-500/[0.06] border border-green-500/20">
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck size={14} className="text-green-400" />
                <span className="text-[12px] font-semibold text-green-400">Account Security: Secure</span>
              </div>
              <div className="text-[11px] text-slate-500">No suspicious activity detected. Last login: Today 08:30 IST from Bengaluru Central Node.</div>
            </div>
            <Card>
              <CardHeader title="Authentication" />
              {[
                { label: "Two-Factor Authentication", value: "Enabled (TOTP)", action: "Configure" },
                { label: "MAC Address Lock",          value: "Bengaluru Central Node", action: "Change" },
                { label: "Session Timeout",           value: "12 hours idle", action: "Edit" },
                { label: "Password",                  value: "Last changed 45 days ago", action: "Change" },
              ].map(({ label, value, action }) => (
                <SettingRow key={label} label={label} sub={value}>
                  <Btn variant="ghost" size="xs" onClick={() => toast.info(`${label} — available in production`)}>{action}</Btn>
                </SettingRow>
              ))}
            </Card>
            <Card>
              <CardHeader title="API Tokens" action={<Btn variant="secondary" size="xs" icon={<Plus size={10} />} onClick={() => toast.info("Token generation — available in production")}>New Token</Btn>} />
              {[
                { name: "Dashboard API Key",    scope: "read:all",      exp: "2026-12-31" },
                { name: "Analytics Export",     scope: "read:reports",  exp: "2026-09-01" },
              ].map(({ name, scope, exp }) => (
                <div key={name} className="flex items-center justify-between py-2.5 border-b border-white/[0.04] last:border-0">
                  <div>
                    <div className="text-[12px] text-slate-300">{name}</div>
                    <div className="text-[10px] text-slate-600 font-mono">{scope} · expires {exp}</div>
                  </div>
                  <Btn variant="danger" size="xs" onClick={() => toast.success(`${name} revoked`)}>Revoke</Btn>
                </div>
              ))}
            </Card>
            <Btn variant="secondary" size="sm" icon={<Lock size={11} />} onClick={() => toast.info("Password change — available in production")}>
              Change Password
            </Btn>
          </div>
        )}

        {/* ── INTEGRATIONS ───────────────────────────────── */}
        {activeSection === "integrations" && (
          <div className="max-w-2xl space-y-6">
            <div><h2 className="text-base font-bold text-slate-100 mb-1">Integrations</h2>
              <p className="text-[12px] text-slate-500">Connected systems and external data sources.</p></div>
            <div className="space-y-3">
              {[
                { name: "Karnataka State Crime Records Bureau", status: "Connected", detail: "Primary intelligence database", ok: true },
                { name: "NATGRID",                             status: "Connected", detail: "National intelligence network", ok: true },
                { name: "Financial Intelligence Unit",         status: "Connected", detail: "FIU-IND transaction data feed", ok: true },
                { name: "VAHAN Database",                      status: "Degraded",  detail: "Vehicle registration — latency 240ms", ok: false },
                { name: "CCTNS",                               status: "Connected", detail: "Crime and criminal tracking system", ok: true },
                { name: "RBI Financial Data Gateway",          status: "Pending",   detail: "Awaiting authorization certificate", ok: false },
              ].map(({ name, status, detail, ok }) => (
                <Card key={name} className="flex items-center gap-4">
                  <div className={cn("w-2.5 h-2.5 rounded-full shrink-0", ok ? "bg-green-500" : status === "Degraded" ? "bg-amber-500" : "bg-slate-600")} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[12px] font-semibold text-slate-200">{name}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{detail}</div>
                  </div>
                  <Badge label={status} variant={ok ? "ACTIVE" : status === "Degraded" ? "HIGH" : "MEDIUM"} />
                  <Btn variant="ghost" size="xs" onClick={() => toast.info(`${name} — view integration details`)}>Configure</Btn>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* ── ABOUT ──────────────────────────────────────── */}
        {activeSection === "about" && (
          <div className="max-w-2xl space-y-6">
            <div><h2 className="text-base font-bold text-slate-100 mb-1">About SentinelAI</h2>
              <p className="text-[12px] text-slate-500">Version information and platform details.</p></div>
            <div className="flex items-center gap-5 p-5 rounded-xl bg-blue-600/[0.08] border border-blue-500/20">
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shrink-0">
                <Shield size={26} className="text-white" />
              </div>
              <div>
                <div className="text-[16px] font-bold text-slate-100">SentinelAI Command Center</div>
                <div className="text-[12px] text-slate-400 mt-0.5">AI-Powered Crime Intelligence Platform</div>
                <div className="text-[11px] text-blue-400 font-mono mt-1">Version 4.2.1-SECURE</div>
              </div>
            </div>
            <Card>
              {[
                { label: "Organization",      value: "Karnataka State Crime Records Bureau (SCRB)" },
                { label: "AI Engine",         value: "SentinelAI v4.2.1 — Transformer-based OSINT model" },
                { label: "Protocol",          value: "KSP-SOP-2.4 · CAFR Compliant · FPR Certified" },
                { label: "Classification",    value: "RESTRICTED — Law Enforcement Use Only" },
                { label: "Data Localisation", value: "All data stored on KSP sovereign infrastructure" },
                { label: "Build",             value: "2026.07.10.stable · Node v20 · React 18 · Vite 6" },
                { label: "Support",           value: "support@sentinelai.ksp.gov.in" },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-start justify-between py-2.5 border-b border-white/[0.04] last:border-0 gap-4">
                  <span className="text-[11px] text-slate-500 shrink-0">{label}</span>
                  <span className="text-[11px] text-slate-300 font-medium text-right">{value}</span>
                </div>
              ))}
            </Card>
            <div className="flex gap-2">
              <Btn variant="secondary" size="sm" icon={<BookOpen size={11} />} onClick={() => toast.info("Documentation — available in production")}>Documentation</Btn>
              <Btn variant="ghost" size="sm" icon={<Mail size={11} />} onClick={() => toast.info("Support desk — support@sentinelai.ksp.gov.in")}>Contact Support</Btn>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

// ============================================================
// APP SHELL (Authenticated Layout)
// ============================================================

// ============================================================
// MODAL BASE — shared overlay + motion wrapper
// ============================================================

function ModalOverlay({ children, onClose, wide }: {
  children: React.ReactNode; onClose: () => void; wide?: boolean;
}) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-6"
      onClick={onClose}>
      <div
        className={cn("bg-card border border-border rounded-xl shadow-2xl overflow-hidden", wide ? "w-full max-w-2xl" : "w-full max-w-md")}
        onClick={e => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

function ModalHeader({ title, subtitle, onClose }: { title: string; subtitle?: string; onClose: () => void }) {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08]">
      <div>
        <div className="text-[14px] font-bold text-slate-100">{title}</div>
        {subtitle && <div className="text-[11px] text-slate-500 mt-0.5">{subtitle}</div>}
      </div>
      <button onClick={onClose} className="p-1.5 rounded text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-colors">
        <X size={15} />
      </button>
    </div>
  );
}

// ============================================================
// LOGOUT DIALOG
// ============================================================

function LogoutDialog({ open, onClose, onConfirm }: { open: boolean; onClose: () => void; onConfirm: () => void }) {
  if (!open) return null;
  return (
    <ModalOverlay onClose={onClose}>
      <div className="px-6 py-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-red-500/15 border border-red-500/25 flex items-center justify-center shrink-0">
            <LogOut size={16} className="text-red-400" />
          </div>
          <div>
            <div className="text-[14px] font-bold text-slate-100">Confirm Logout</div>
            <div className="text-[12px] text-slate-500">Are you sure you want to end your secure session?</div>
          </div>
        </div>
        <p className="text-[12px] text-slate-500 mb-5 leading-relaxed">
          Your session will be securely terminated. All unsaved changes will be preserved. You will be redirected to the login page.
        </p>
        <div className="flex items-center gap-2 justify-end">
          <Btn variant="secondary" size="sm" onClick={onClose}>Cancel</Btn>
          <Btn variant="danger" size="sm" icon={<LogOut size={12} />} onClick={onConfirm}>Log Out</Btn>
        </div>
      </div>
    </ModalOverlay>
  );
}

// ============================================================
// COMMAND PALETTE (Ctrl + K)
// ============================================================

const paletteCommands = [
  { group: "Navigation", items: [
    { icon: LayoutDashboard, label: "Go to Dashboard",         page: "dashboard" as Page,        shortcut: "G D" },
    { icon: Brain,           label: "Go to AI Investigation",  page: "ai-investigation" as Page, shortcut: "G A" },
    { icon: Folder,          label: "Go to Cases",             page: "cases" as Page,            shortcut: "G C" },
    { icon: Map,             label: "Go to Crime Map",         page: "crime-map" as Page,        shortcut: "G M" },
    { icon: Network,         label: "Go to Network Analysis",  page: "network" as Page,          shortcut: "G N" },
    { icon: BarChart3,       label: "Go to Analytics",         page: "analytics" as Page,        shortcut: "G Y" },
    { icon: FileText,        label: "Go to Reports",           page: "reports" as Page,          shortcut: "G R" },
    { icon: Archive,         label: "Go to Evidence Repository", page: "evidence" as Page,       shortcut: "G E" },
    { icon: Settings,        label: "Go to Settings",          page: "settings" as Page,         shortcut: "G S" },
  ]},
  { group: "Actions", items: [
    { icon: Plus,      label: "New Investigation",  action: "new-investigation",  shortcut: "N I" },
    { icon: FileText,  label: "Generate Report",    action: "generate-report",    shortcut: "N R" },
    { icon: Download,  label: "Export PDF",         action: "export-pdf",         shortcut: "⇧E" },
    { icon: Sparkles,  label: "AI Analyze Case",    action: "ai-analyze",         shortcut: "⇧A" },
  ]},
];

function CommandPalette({ open, onClose, onNavigate }: {
  open: boolean; onClose: () => void; onNavigate: (p: Page) => void;
}) {
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allItems = paletteCommands.flatMap(g => g.items);

  const filtered = query
    ? allItems.filter(i => i.label.toLowerCase().includes(query.toLowerCase()))
    : allItems;

  useEffect(() => {
    if (open) { setTimeout(() => inputRef.current?.focus(), 50); setCursor(0); setQuery(""); }
  }, [open]);

  useEffect(() => { setCursor(0); }, [query]);

  const select = useCallback((item: typeof allItems[0]) => {
    if ("page" in item && item.page) {
      onNavigate(item.page);
      toast.success(`Navigated to ${item.label.replace("Go to ", "")}`);
    } else if ("action" in item) {
      const msgs: Record<string, string> = {
        "new-investigation": "Investigation started",
        "generate-report": "Generating report...",
        "export-pdf": "Exporting to PDF...",
        "ai-analyze": "AI analysis initiated",
      };
      toast.success(msgs[item.action as string] || "Action triggered");
    }
    onClose();
  }, [onNavigate, onClose]);

  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") { e.preventDefault(); setCursor(c => Math.min(c + 1, filtered.length - 1)); }
      if (e.key === "ArrowUp")   { e.preventDefault(); setCursor(c => Math.max(c - 1, 0)); }
      if (e.key === "Enter" && filtered[cursor]) select(filtered[cursor]);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, filtered, cursor, select]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] bg-black/70 backdrop-blur-sm"
      onClick={onClose}>
      <div className="w-full max-w-lg bg-[#111827] border border-white/[0.12] rounded-xl shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}>
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.08]">
          <Search size={15} className="text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search pages, actions, FIRs..."
            className="flex-1 bg-transparent text-[13px] text-slate-200 placeholder:text-slate-500 focus:outline-none"
          />
          <kbd className="px-1.5 py-0.5 rounded border border-white/[0.1] text-[10px] text-slate-600 font-mono">ESC</kbd>
        </div>

        {/* Results */}
        <div className="max-h-[360px] overflow-y-auto py-2">
          {query ? (
            filtered.length ? filtered.map((item, i) => (
              <PaletteItem key={item.label} item={item} active={i === cursor} onClick={() => select(item)} />
            )) : (
              <div className="px-4 py-8 text-center text-[12px] text-slate-600">No results for "{query}"</div>
            )
          ) : (
            paletteCommands.map(group => (
              <div key={group.group}>
                <div className="px-4 py-1.5 text-[10px] font-bold text-slate-600 uppercase tracking-wider">{group.group}</div>
                {group.items.map((item, i) => {
                  const globalIdx = allItems.findIndex(a => a.label === item.label);
                  return <PaletteItem key={item.label} item={item} active={globalIdx === cursor} onClick={() => select(item)} />;
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-4 px-4 py-2.5 border-t border-white/[0.06] text-[10px] text-slate-600">
          <span><kbd className="font-mono">↑↓</kbd> navigate</span>
          <span><kbd className="font-mono">↵</kbd> select</span>
          <span><kbd className="font-mono">ESC</kbd> close</span>
          <span className="ml-auto flex items-center gap-1"><Command size={10} /> K</span>
        </div>
      </div>
    </div>
  );
}

function PaletteItem({ item, active, onClick }: { item: { icon: any; label: string; shortcut?: string }; active: boolean; onClick: () => void }) {
  const Icon = item.icon;
  return (
    <button onClick={onClick}
      className={cn("w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors",
        active ? "bg-blue-600/20 text-slate-100" : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200"
      )}>
      <Icon size={14} className={active ? "text-blue-400 shrink-0" : "text-slate-500 shrink-0"} />
      <span className="flex-1 text-[12px] font-medium">{item.label}</span>
      {item.shortcut && (
        <kbd className="text-[9px] font-mono text-slate-600 border border-white/[0.08] px-1.5 py-0.5 rounded">{item.shortcut}</kbd>
      )}
    </button>
  );
}

// ============================================================
// PROFILE MODAL
// ============================================================

function ProfileModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [profileTab, setProfileTab] = useState<"info" | "security" | "activity">("info");
  if (!open) return null;

  const recentActivity = [
    { time: "16:44", action: "Initiated AI investigation on FIR-2026-0142", type: "AI" },
    { time: "14:21", action: "Updated case status for FIR-2025-8821", type: "CASE" },
    { time: "11:05", action: "Generated Monthly Intelligence Brief", type: "REPORT" },
    { time: "09:30", action: "Logged in from Bengaluru Central Node", type: "AUTH" },
  ];

  return (
    <ModalOverlay onClose={onClose} wide>
      <ModalHeader title="Officer Profile" subtitle="Insp. Vikram Singh · IPS-001" onClose={onClose} />

      {/* Avatar + Name header */}
      <div className="flex items-start gap-5 px-6 py-5 border-b border-white/[0.07]">
        <div className="relative shrink-0">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
            <span className="text-xl font-bold text-white">VS</span>
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-[#111827] rounded-full" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-base font-bold text-slate-100">Insp. Vikram Singh</div>
          <div className="text-[12px] text-slate-400 mt-0.5">Inspector of Police · Bengaluru Central Division</div>
          <div className="flex items-center gap-2 mt-2.5">
            <Badge label="ACTIVE" variant="ACTIVE" />
            <span className="text-[10px] text-slate-500 font-mono">IPS-2024-001 · Criminal Investigation Dept.</span>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-[10px] text-slate-600 uppercase tracking-wider">Last Login</div>
          <div className="text-[11px] text-slate-400 font-mono mt-0.5">Today 08:30 IST</div>
          <div className="flex items-center gap-1 justify-end mt-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span className="text-[10px] text-green-400 font-semibold">Session Active</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/[0.07]">
        {(["info", "security", "activity"] as const).map(t => (
          <button key={t} onClick={() => setProfileTab(t)}
            className={cn("px-5 py-2.5 text-[12px] font-medium capitalize transition-colors border-b-2 -mb-px",
              profileTab === t ? "text-blue-400 border-blue-500" : "text-slate-500 border-transparent hover:text-slate-300"
            )}>
            {t === "info" ? "Profile Info" : t === "security" ? "Security" : "Recent Activity"}
          </button>
        ))}
      </div>

      <div className="p-6 max-h-[52vh] overflow-y-auto">
        {profileTab === "info" && (
          <>
            <div className="grid grid-cols-2 gap-3 mb-5">
              {[
                { label: "Full Name",     value: "Insp. Vikram Singh" },
                { label: "Badge Number",  value: "IPS-2024-001" },
                { label: "Rank",          value: "Inspector of Police" },
                { label: "Station",       value: "Bengaluru Central" },
                { label: "Department",    value: "Criminal Investigation" },
                { label: "Email",         value: "v.singh@ksp.gov.in" },
                { label: "Phone",         value: "+91 98765 43210" },
                { label: "Current Shift", value: "08:00 – 20:00 IST" },
                { label: "Role",          value: "Senior Investigator" },
                { label: "Assigned Cases",value: "12 Active" },
              ].map(({ label, value }) => (
                <div key={label} className="bg-white/[0.03] border border-white/[0.06] rounded-lg px-3 py-2.5">
                  <div className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-1">{label}</div>
                  <div className="text-[12px] font-medium text-slate-300">{value}</div>
                </div>
              ))}
            </div>
            <div>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Permissions</div>
              <div className="flex flex-wrap gap-2">
                {["Case Management", "AI Investigation", "Evidence Access", "Network Analysis", "Report Generation", "Evidence Upload", "Admin View"].map(p => (
                  <span key={p} className="px-2.5 py-1 rounded bg-blue-500/10 border border-blue-500/20 text-[11px] text-blue-400 font-medium">{p}</span>
                ))}
              </div>
            </div>
          </>
        )}

        {profileTab === "security" && (
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-green-500/[0.06] border border-green-500/20">
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck size={14} className="text-green-400" />
                <span className="text-[12px] font-semibold text-green-400">Security Status: Secure</span>
              </div>
              <div className="text-[11px] text-slate-500">No suspicious activity detected. All logins from known devices.</div>
            </div>
            <div className="space-y-3">
              {[
                { label: "Two-Factor Authentication", value: "Enabled (TOTP)", ok: true },
                { label: "MAC Address Lock", value: "Bengaluru Central Node", ok: true },
                { label: "Session Timeout", value: "12 hours", ok: true },
                { label: "Last Password Change", value: "45 days ago", ok: true },
                { label: "Failed Login Attempts", value: "0 (last 30 days)", ok: true },
              ].map(({ label, value, ok }) => (
                <div key={label} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
                  <div className="flex items-center gap-2">
                    <CheckCircle size={12} className={ok ? "text-green-500" : "text-red-500"} />
                    <span className="text-[12px] text-slate-300">{label}</span>
                  </div>
                  <span className="text-[11px] text-slate-500 font-mono">{value}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-2 pt-2">
              <Btn variant="secondary" size="sm" icon={<Lock size={11} />} onClick={() => toast.info("Password change flow available in production")}>
                Change Password
              </Btn>
              <Btn variant="ghost" size="sm" icon={<RefreshCw size={11} />} onClick={() => toast.success("Active sessions reviewed")}>
                Review Sessions
              </Btn>
            </div>
          </div>
        )}

        {profileTab === "activity" && (
          <div className="space-y-1">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3 py-2.5 border-b border-white/[0.04] last:border-0">
                <span className="text-[10px] font-mono text-slate-600 shrink-0 mt-0.5">{item.time}</span>
                <span className={cn("text-[9px] font-bold px-1.5 py-0.5 rounded shrink-0 mt-0.5",
                  item.type === "AI" ? "bg-purple-500/15 text-purple-400" :
                  item.type === "AUTH" ? "bg-blue-500/15 text-blue-400" :
                  item.type === "REPORT" ? "bg-amber-500/15 text-amber-400" :
                  "bg-green-500/15 text-green-400"
                )}>{item.type}</span>
                <span className="text-[12px] text-slate-400">{item.action}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-white/[0.07]">
        <Btn variant="secondary" size="sm" onClick={onClose}>Close</Btn>
        <Btn variant="primary" size="sm" icon={<Edit size={11} />} onClick={() => { toast.success("Profile editing not available in demo"); }}>
          Edit Profile
        </Btn>
      </div>
    </ModalOverlay>
  );
}

// ============================================================
// PREFERENCES MODAL
// ============================================================

type Theme = "dark" | "light" | "system";
type Lang  = "EN" | "KN";

function PreferencesModal({ open, onClose, theme, onThemeChange, lang, onLangChange }: {
  open: boolean; onClose: () => void;
  theme: Theme; onThemeChange: (t: Theme) => void;
  lang: Lang;   onLangChange:  (l: Lang)  => void;
}) {
  const [prefsTab, setPrefsTab] = useState<"appearance" | "notifications" | "security" | "general" | "about">("appearance");
  const [notifs, setNotifs] = useState({ desktop: true, ai: true, cases: true, sound: false, email: true, sms: false });
  const [access, setAccess] = useState({ compact: false, highContrast: false, reducedMotion: false });
  const [general, setGeneral] = useState({ autoRefresh: true, timeFormat24: true, rememberFilters: true, confirmActions: true });
  const [localTheme, setLocalTheme] = useState(theme);
  const [localLang, setLocalLang] = useState(lang);
  const [defaultPage, setDefaultPage] = useState<"dashboard" | "ai-investigation" | "cases">("dashboard");

  if (!open) return null;

  const handleSave = () => {
    onThemeChange(localTheme);
    onLangChange(localLang);
    toast.success("Preferences saved");
    onClose();
  };

  function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
    return (
      <button onClick={onToggle}
        className={cn("relative w-9 h-5 rounded-full transition-colors shrink-0", on ? "bg-blue-600" : "bg-white/10")}>
        <div className={cn("absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all", on ? "left-[18px]" : "left-0.5")} />
      </button>
    );
  }

  const prefTabs: { id: typeof prefsTab; label: string }[] = [
    { id: "appearance",    label: "Appearance" },
    { id: "notifications", label: "Notifications" },
    { id: "security",      label: "Security" },
    { id: "general",       label: "General" },
    { id: "about",         label: "About" },
  ];

  return (
    <ModalOverlay onClose={onClose} wide>
      <ModalHeader title="Preferences" subtitle="Customise your SentinelAI experience" onClose={onClose} />

      <div className="flex border-b border-white/[0.07]">
        {prefTabs.map(t => (
          <button key={t.id} onClick={() => setPrefsTab(t.id)}
            className={cn("px-4 py-2.5 text-[11px] font-medium transition-colors border-b-2 -mb-px whitespace-nowrap",
              prefsTab === t.id ? "text-blue-400 border-blue-500" : "text-slate-500 border-transparent hover:text-slate-300"
            )}>{t.label}</button>
        ))}
      </div>

      <div className="p-6 space-y-5 max-h-[55vh] overflow-y-auto">

        {prefsTab === "appearance" && (
          <>
            <div>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3">Theme</div>
              <div className="grid grid-cols-3 gap-2">
                {([
                  { value: "dark",   icon: Moon,    label: "Dark" },
                  { value: "light",  icon: Sun,     label: "Light" },
                  { value: "system", icon: Monitor, label: "System" },
                ] as { value: Theme; icon: any; label: string }[]).map(({ value, icon: Icon, label }) => (
                  <button key={value} onClick={() => setLocalTheme(value)}
                    className={cn("flex flex-col items-center gap-2 p-3 rounded-lg border transition-colors",
                      localTheme === value
                        ? "bg-blue-600/15 border-blue-500/40 text-blue-300"
                        : "bg-white/[0.03] border-white/[0.06] text-slate-400 hover:border-white/[0.12] hover:text-slate-200"
                    )}>
                    <Icon size={16} />
                    <span className="text-[11px] font-semibold">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3">Language</div>
              <div className="grid grid-cols-3 gap-2">
                {([{ value: "EN", label: "English", sub: "Default" }, { value: "KN", label: "ಕನ್ನಡ", sub: "Kannada" }, { value: "SYS", label: "System", sub: "Auto-detect" }] as { value: string; label: string; sub: string }[]).map(({ value, label, sub }) => (
                  <button key={value} onClick={() => { if (value !== "SYS") setLocalLang(value as Lang); }}
                    className={cn("flex flex-col items-center gap-1 py-2.5 rounded-lg border text-center transition-colors",
                      localLang === value
                        ? "bg-blue-600/15 border-blue-500/40 text-blue-300"
                        : "bg-white/[0.03] border-white/[0.06] text-slate-400 hover:border-white/[0.12] hover:text-slate-200"
                    )}>
                    <span className="text-[12px] font-semibold">{label}</span>
                    <span className="text-[9px] text-slate-500">{sub}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3">Interface</div>
              <div className="space-y-2.5">
                {([
                  { key: "compact",       label: "Compact Density",  sub: "Reduce padding to show more content" },
                  { key: "highContrast",  label: "High Contrast",    sub: "Increase border and text contrast" },
                  { key: "reducedMotion", label: "Reduced Motion",   sub: "Minimise animations and transitions" },
                ] as const).map(({ key, label, sub }) => (
                  <div key={key} className="flex items-center justify-between py-1.5">
                    <div>
                      <div className="text-[12px] font-medium text-slate-300">{label}</div>
                      <div className="text-[10px] text-slate-600">{sub}</div>
                    </div>
                    <Toggle on={access[key]} onToggle={() => setAccess(a => ({ ...a, [key]: !a[key] }))} />
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {prefsTab === "notifications" && (
          <div className="space-y-2.5">
            {([
              { key: "desktop", label: "Desktop Alerts",       sub: "System-level push notifications" },
              { key: "ai",      label: "AI Recommendations",   sub: "Alerts from the AI analysis engine" },
              { key: "cases",   label: "Case Updates",         sub: "Status changes in assigned cases" },
              { key: "email",   label: "Email Digest",         sub: "Daily summary email to KSP inbox" },
              { key: "sms",     label: "SMS Alerts",           sub: "Critical alerts to registered mobile" },
              { key: "sound",   label: "Sound Alerts",         sub: "Audible alert for critical events" },
            ] as const).map(({ key, label, sub }) => (
              <div key={key} className="flex items-center justify-between py-1.5">
                <div>
                  <div className="text-[12px] font-medium text-slate-300">{label}</div>
                  <div className="text-[10px] text-slate-600">{sub}</div>
                </div>
                <Toggle on={notifs[key]} onToggle={() => setNotifs(n => ({ ...n, [key]: !n[key] }))} />
              </div>
            ))}
          </div>
        )}

        {prefsTab === "security" && (
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-green-500/[0.06] border border-green-500/20">
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck size={13} className="text-green-400" />
                <span className="text-[12px] font-semibold text-green-400">Account Security: Secure</span>
              </div>
              <div className="text-[11px] text-slate-500">All security checks passed. Session authenticated via JWT + MAC lock.</div>
            </div>
            <div className="space-y-3">
              {([
                { label: "Two-Factor Authentication", value: "Enabled (TOTP)", action: "Configure" },
                { label: "Session Timeout",           value: "12 hours",       action: "Change" },
                { label: "Login History",             value: "3 devices",      action: "Review" },
                { label: "API Access Tokens",         value: "2 active",       action: "Manage" },
              ]).map(({ label, value, action }) => (
                <div key={label} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
                  <div>
                    <div className="text-[12px] text-slate-300">{label}</div>
                    <div className="text-[10px] text-slate-600 font-mono">{value}</div>
                  </div>
                  <Btn variant="ghost" size="xs" onClick={() => toast.info(`${label} — available in production`)}>{action}</Btn>
                </div>
              ))}
            </div>
            <Btn variant="secondary" size="sm" icon={<Lock size={11} />} onClick={() => toast.info("Password change flow — available in production")}>
              Change Password
            </Btn>
          </div>
        )}

        {prefsTab === "general" && (
          <div className="space-y-5">
            <div>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3">Behaviour</div>
              <div className="space-y-2.5">
                {([
                  { key: "autoRefresh",     label: "Auto-Refresh Data",     sub: "Refresh dashboard every 60 seconds" },
                  { key: "timeFormat24",    label: "24-Hour Time Format",    sub: "Display times in 24h format" },
                  { key: "rememberFilters", label: "Remember Filters",       sub: "Persist filters across sessions" },
                  { key: "confirmActions",  label: "Confirm Critical Actions", sub: "Show confirmation for destructive actions" },
                ] as const).map(({ key, label, sub }) => (
                  <div key={key} className="flex items-center justify-between py-1.5">
                    <div>
                      <div className="text-[12px] font-medium text-slate-300">{label}</div>
                      <div className="text-[10px] text-slate-600">{sub}</div>
                    </div>
                    <Toggle on={general[key]} onToggle={() => setGeneral(g => ({ ...g, [key]: !g[key] }))} />
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Default Landing Page</div>
              <div className="grid grid-cols-3 gap-2">
                {(["dashboard", "ai-investigation", "cases"] as const).map(p => (
                  <button key={p} onClick={() => setDefaultPage(p)}
                    className={cn("py-2 rounded-lg border text-[11px] font-medium capitalize transition-colors",
                      defaultPage === p
                        ? "bg-blue-600/15 border-blue-500/40 text-blue-300"
                        : "bg-white/[0.03] border-white/[0.06] text-slate-400 hover:border-white/[0.12] hover:text-slate-200"
                    )}>
                    {p === "ai-investigation" ? "AI Investigation" : p.charAt(0).toUpperCase() + p.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {prefsTab === "about" && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-lg bg-white/[0.03] border border-white/[0.06]">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shrink-0">
                <Shield size={22} className="text-white" />
              </div>
              <div>
                <div className="text-[14px] font-bold text-slate-100">SentinelAI Command Center</div>
                <div className="text-[11px] text-slate-500">AI-Powered Crime Intelligence Platform</div>
                <div className="text-[10px] text-blue-400 mt-1 font-mono">v4.2.1-SECURE</div>
              </div>
            </div>
            <div className="space-y-2">
              {[
                { label: "Organization",   value: "Karnataka State Crime Records Bureau" },
                { label: "AI Engine",      value: "SentinelAI v4.2 (Stable)" },
                { label: "Compliance",     value: "CAFR · FPR · Data Localisation" },
                { label: "Classification", value: "RESTRICTED — Law Enforcement Only" },
                { label: "Build",          value: "2026.07.10.stable" },
                { label: "Support",        value: "support@sentinelai.ksp.gov.in" },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between text-[12px] py-1.5 border-b border-white/[0.04] last:border-0">
                  <span className="text-slate-500">{label}</span>
                  <span className="text-slate-300 font-medium font-mono text-[11px]">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 justify-between px-6 py-4 border-t border-white/[0.07]">
        <Btn variant="ghost" size="sm" onClick={() => { setLocalTheme("dark"); setLocalLang("EN"); toast.info("Reset to defaults"); }}>
          Reset Defaults
        </Btn>
        <div className="flex items-center gap-2">
          <Btn variant="secondary" size="sm" onClick={onClose}>Cancel</Btn>
          <Btn variant="primary" size="sm" icon={<CheckCircle size={12} />} onClick={handleSave}>Save Preferences</Btn>
        </div>
      </div>
    </ModalOverlay>
  );
}

// ============================================================
// HELP MODAL
// ============================================================

function HelpModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [tab, setTab] = useState<"shortcuts" | "about" | "support">("shortcuts");
  if (!open) return null;

  const shortcuts = [
    { key: "Ctrl + K", desc: "Open Command Palette" },
    { key: "G D",      desc: "Go to Dashboard" },
    { key: "G A",      desc: "Go to AI Investigation" },
    { key: "G C",      desc: "Go to Cases" },
    { key: "G M",      desc: "Go to Crime Map" },
    { key: "G N",      desc: "Go to Network Analysis" },
    { key: "G R",      desc: "Go to Reports" },
    { key: "G E",      desc: "Go to Evidence Repository" },
    { key: "G S",      desc: "Go to Settings" },
    { key: "N I",      desc: "New Investigation" },
    { key: "Esc",      desc: "Close modal / palette" },
  ];

  return (
    <ModalOverlay onClose={onClose} wide>
      <ModalHeader title="Help Center" subtitle="SentinelAI v4.2.1 · Karnataka SCRB" onClose={onClose} />
      <div className="flex border-b border-white/[0.08]">
        {(["shortcuts", "about", "support"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={cn("px-5 py-2.5 text-[12px] font-medium capitalize transition-colors border-b-2 -mb-px",
              tab === t ? "text-blue-400 border-blue-500" : "text-slate-500 border-transparent hover:text-slate-300"
            )}>{t === "shortcuts" ? "Keyboard Shortcuts" : t === "about" ? "About" : "Support"}</button>
        ))}
      </div>
      <div className="p-6">
        {tab === "shortcuts" && (
          <div className="space-y-1">
            {shortcuts.map(({ key, desc }) => (
              <div key={key} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
                <span className="text-[12px] text-slate-400">{desc}</span>
                <kbd className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/[0.1] text-[10px] font-mono text-slate-300">{key}</kbd>
              </div>
            ))}
          </div>
        )}
        {tab === "about" && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 rounded-lg bg-white/[0.03] border border-white/[0.06]">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Shield size={18} className="text-white" />
              </div>
              <div>
                <div className="text-[13px] font-bold text-slate-100">SentinelAI Command Center</div>
                <div className="text-[11px] text-slate-500">AI-Powered Crime Intelligence Platform</div>
              </div>
            </div>
            {[
              { label: "Version",         value: "4.2.1-SECURE" },
              { label: "AI Model",        value: "SentinelAI v4.2 (Stable)" },
              { label: "Organization",    value: "Karnataka State Crime Records Bureau" },
              { label: "Classification",  value: "RESTRICTED — Law Enforcement Use Only" },
              { label: "Compliance",      value: "CAFR Compliant · FPR Certified" },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between text-[12px]">
                <span className="text-slate-500">{label}</span>
                <span className="text-slate-300 font-medium">{value}</span>
              </div>
            ))}
          </div>
        )}
        {tab === "support" && (
          <div className="space-y-3">
            {[
              { icon: BookOpen, label: "Operational Manual",  sub: "Full platform documentation" },
              { icon: ShieldCheck, label: "Security Protocol",  sub: "Data handling and access policies" },
              { icon: Mail,     label: "Support Desk",        sub: "support@sentinelai.ksp.gov.in" },
              { icon: AlertOctagon, label: "Report an Issue", sub: "Submit a bug or feedback" },
            ].map(({ icon: Icon, label, sub }) => (
              <button key={label} onClick={() => { toast.info(`${label} — available in production`); }}
                className="w-full flex items-center gap-3 p-3.5 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] transition-colors text-left">
                <Icon size={15} className="text-slate-400 shrink-0" />
                <div>
                  <div className="text-[12px] font-semibold text-slate-200">{label}</div>
                  <div className="text-[10px] text-slate-500">{sub}</div>
                </div>
                <ArrowRight size={13} className="text-slate-600 ml-auto" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="flex justify-end px-6 pb-5">
        <Btn variant="secondary" size="sm" onClick={onClose}>Close</Btn>
      </div>
    </ModalOverlay>
  );
}

// ============================================================
// APP SHELL (Authenticated Layout)
// ============================================================

function AppShell({ page, onNavigate, onLogout }: {
  page: Page;
  onNavigate: (p: Page) => void;
  onLogout: () => void;
}) {
  const [logoutOpen,  setLogoutOpen]  = useState(false);
  const [cmdOpen,     setCmdOpen]     = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [helpOpen,    setHelpOpen]    = useState(false);
  const [theme, setTheme] = useState<Theme>(() =>
    (localStorage.getItem("sentinel-theme") as Theme) || "dark"
  );
  const [lang, setLang] = useState<Lang>(() =>
    (localStorage.getItem("sentinel-lang") as Lang) || "EN"
  );

  /* Apply theme to document root */
  useEffect(() => {
    localStorage.setItem("sentinel-theme", theme);
    const root = document.documentElement;
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
      root.classList.remove("dark");
    } else {
      root.removeAttribute("data-theme");
      root.classList.add("dark");
    }
  }, [theme]);

  /* Persist language */
  useEffect(() => { localStorage.setItem("sentinel-lang", lang); }, [lang]);

  /* Global Ctrl+K */
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") { e.preventDefault(); setCmdOpen(true); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  const handleLogoutConfirm = () => {
    setLogoutOpen(false);
    toast.success("Session ended securely");
    setTimeout(onLogout, 600);
  };

  const handleThemeChange = (t: Theme) => {
    setTheme(t);
    toast.success(`Theme set to ${t.charAt(0).toUpperCase() + t.slice(1)}`);
  };

  const handleLangChange = (l: Lang) => {
    setLang(l);
    toast.success(l === "EN" ? "Language set to English" : "ಭಾಷೆ ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ");
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0b0e13] font-['Inter',sans-serif]">
      {/* Modals */}
      <LogoutDialog
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        onConfirm={handleLogoutConfirm}
      />
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onNavigate={(p) => { onNavigate(p); setCmdOpen(false); }}
      />
      <ProfileModal open={profileOpen} onClose={() => setProfileOpen(false)} />
      <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />

      <Sidebar page={page} onNavigate={onNavigate} lang={lang} />

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <TopNav
          page={page}
          onNavigate={onNavigate}
          onLogout={() => setLogoutOpen(true)}
          onMyProfile={() => setProfileOpen(true)}
          onHelp={() => setHelpOpen(true)}
          onCommandPalette={() => setCmdOpen(true)}
          lang={lang}
          onLangChange={handleLangChange}
        />
        <main className="flex-1 overflow-hidden">
          {page === "dashboard"       && <DashboardPage />}
          {page === "ai-investigation" && <AIInvestigationPage />}
          {page === "cases"           && <CasesPage />}
          {page === "crime-map"       && <CrimeMapPage />}
          {page === "network"         && <NetworkAnalysisPage />}
          {page === "analytics"       && <AnalyticsPage />}
          {page === "reports"         && <ReportsPage />}
          {page === "evidence"        && <EvidenceRepositoryPage />}
          {page === "settings"        && <SettingsPage theme={theme} onThemeChange={handleThemeChange} lang={lang} onLangChange={handleLangChange} />}
        </main>
        <StatusFooter />
      </div>
    </div>
  );
}

// ============================================================
// ROOT APP
// ============================================================

export default function App() {
  const [view, setView] = useState<"landing" | "login" | "app">("landing");
  const [page, setPage] = useState<Page>("dashboard");

  return (
    <>
      <Toaster
        richColors
        position="top-right"
        expand={false}
        toastOptions={{ duration: 3000, classNames: { toast: "font-['Inter',sans-serif] text-[12px]" } }}
      />
      {view === "landing" && (
        <div className="h-screen w-screen overflow-hidden bg-[#0b0e13] font-['Inter',sans-serif]">
          <LandingPage onLogin={() => setView("login")} />
        </div>
      )}
      {view === "login" && (
        <div className="h-screen w-screen overflow-hidden bg-[#0b0e13] font-['Inter',sans-serif]">
          <LoginPage onLogin={() => { setView("app"); toast.success("Welcome back, Insp. Vikram Singh"); }} onBack={() => setView("landing")} />
        </div>
      )}
      {view === "app" && (
        <AppShell page={page} onNavigate={setPage} onLogout={() => setView("landing")} />
      )}
    </>
  );
}

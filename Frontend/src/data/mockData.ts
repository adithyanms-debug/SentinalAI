// ============================================================
// SentinelAI — Mock / Demo Data
// ============================================================
// All static demo data used for prototype rendering.
// Replace with live API calls during FastAPI backend integration.

import type { Case, Report, NetworkNode, NetworkEdge, TacticalAlert } from "../types";

export const crimeVolumeData = [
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

export const categoryData = [
  { name: "Financial Fraud",  value: 34, color: "#3b82f6" },
  { name: "Organized Crime",  value: 22, color: "#8b5cf6" },
  { name: "Cybercrime",       value: 18, color: "#06b6d4" },
  { name: "Drug Trafficking", value: 14, color: "#f59e0b" },
  { name: "Other",            value: 12, color: "#64748b" },
];

export const activityLog = [
  { time: "16:42:01", type: "INFO",  msg: "Sync: Hubballi-Dharwad Node" },
  { time: "16:38:54", type: "WARN",  msg: "Auth: Failed attempt from 10.4.x.x" },
  { time: "16:35:18", type: "INFO",  msg: "AI: Prediction Model Refreshed" },
  { time: "16:18:22", type: "INFO",  msg: "Sync: Bengaluru Central Node" },
  { time: "16:10:05", type: "ALERT", msg: "AWPR: Flagged transaction cluster" },
];

export const cases: Case[] = [
  { id: "FIR-2026-0142", title: "Bengaluru Crypto Exchange Fraud",     type: "Financial Fraud",   status: "ACTIVE", priority: "CRITICAL", assigned: "Insp. Vikram Singh", updated: "2h ago",  aiScore: 94 },
  { id: "FIR-2025-8821", title: "AWPR Organized Transaction Ring",     type: "Organized Crime",   status: "ACTIVE", priority: "HIGH",     assigned: "SI Kavya Rao",       updated: "4h ago",  aiScore: 87 },
  { id: "FIR-2025-7734", title: "Coffee Fraud – Chikkamagaluru",       type: "Agricultural Fraud",status: "REVIEW", priority: "MEDIUM",   assigned: "Insp. Rajan Pillai", updated: "1d ago",  aiScore: 71 },
  { id: "FIR-2025-6612", title: "Staged Vehicle Theft Ring KA-01",     type: "Vehicle Crime",     status: "CLOSED", priority: "HIGH",     assigned: "SI Priya Menon",     updated: "3d ago",  aiScore: 88 },
  { id: "FIR-2025-5501", title: "Dark Web Narcotics Supply Chain",     type: "Drug Trafficking",  status: "ACTIVE", priority: "CRITICAL", assigned: "Insp. Arjun Das",    updated: "30m ago", aiScore: 96 },
];

export const tacticalAlerts: TacticalAlert[] = [
  { id: "ALT-001", title: "Stolen Vehicle Match",    detail: "KA 01 MX 8821 — Black SUV spotted Whitefield",           severity: "HIGH",     time: "3m ago" },
  { id: "ALT-002", title: "AWPR Blockchain Flag",    detail: "Suspicious cluster: 3 wallets ₹42L movement",            severity: "CRITICAL", time: "7m ago" },
  { id: "ALT-003", title: "Network Anomaly Detected",detail: "Entity ENTITY_009_PR — behavioral deviation",             severity: "MEDIUM",   time: "12m ago" },
];

export const commandLog = [
  { time: "16:44:12", user: "Vikram Singh", action: "Initiated AI investigation on FIR-2026-0142" },
  { time: "16:41:07", user: "System",       action: "Auto-flagged transaction cluster FIN_CLU_9821" },
  { time: "16:38:53", user: "Kavya Rao",    action: "Linked FIR-2025-8821 to Project Orion network" },
  { time: "16:30:01", user: "System",       action: "AI model v4.2 prediction refresh complete" },
];

export const networkNodes: NetworkNode[] = [
  { id: "n1", x: 50, y: 35, label: "Karthik S.",   sub: "ENTITY_009_PR",  type: "primary",   risk: "critical" },
  { id: "n2", x: 25, y: 65, label: "KA 01 MX 8821",sub: "Black SUV",      type: "vehicle",   risk: "high" },
  { id: "n3", x: 72, y: 58, label: "Std. Account",  sub: "AC: 009XXX",    type: "account",   risk: "high" },
  { id: "n4", x: 38, y: 80, label: "IMEI_9281...",  sub: "Active Device", type: "device",    risk: "medium" },
  { id: "n5", x: 65, y: 78, label: "Project Orion", sub: "Network Hub",   type: "network",   risk: "critical" },
  { id: "n6", x: 15, y: 42, label: "Wallet 0x4a2",  sub: "Crypto",        type: "financial", risk: "high" },
];

export const networkEdges: NetworkEdge[] = [
  { from: "n1", to: "n2", label: "Registered" },
  { from: "n1", to: "n3", label: "Financial Transfer" },
  { from: "n1", to: "n5", label: "AI Linked" },
  { from: "n3", to: "n4", label: "IMEI Linked" },
  { from: "n1", to: "n6", label: "Crypto Link" },
];

export const reportsList: Report[] = [
  { id: "RPT-2026-088", title: "Monthly Crime Intelligence — June 2026",  type: "Intelligence",   status: "FINAL",  date: "2026-07-01", author: "Insp. Vikram Singh" },
  { id: "RPT-2026-087", title: "FIR-2026-0142 Investigation Brief",       type: "Case Brief",     status: "DRAFT",  date: "2026-06-28", author: "Insp. Vikram Singh" },
  { id: "RPT-2026-086", title: "Project Orion Network Analysis",          type: "Network Report", status: "FINAL",  date: "2026-06-25", author: "SI Kavya Rao" },
  { id: "RPT-2026-085", title: "Q2 Crime Analytics Summary",              type: "Analytics",      status: "FINAL",  date: "2026-06-20", author: "Analyst Team" },
  { id: "RPT-2026-084", title: "AWPR Transaction Pattern Report",         type: "Financial",      status: "REVIEW", date: "2026-06-18", author: "SI Priya Menon" },
];

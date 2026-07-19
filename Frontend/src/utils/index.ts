// ============================================================
// SentinelAI — Utility Functions
// ============================================================

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind class names safely. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a Date to HH:MM:SS in the local timezone. */
export function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-IN", { hour12: false });
}

/** Format a Date to DD MMM YYYY. */
export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

/** Clamp a number between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Truncate a string to maxLength, appending "…" if needed. */
export function truncate(str: string, maxLength: number): string {
  return str.length > maxLength ? str.slice(0, maxLength - 1) + "…" : str;
}

/** Convert a severity string to a CSS color class. */
export function severityToColor(level: string): string {
  const map: Record<string, string> = {
    CRITICAL: "text-red-400",
    HIGH:     "text-amber-400",
    MEDIUM:   "text-blue-400",
    LOW:      "text-slate-400",
  };
  return map[level] ?? "text-slate-400";
}

/** Parse a relative time string (e.g. "2h ago") for display. */
export function parseRelativeTime(str: string): string {
  return str; // pass-through until backend provides ISO timestamps
}

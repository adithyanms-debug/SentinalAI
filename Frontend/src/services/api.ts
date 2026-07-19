// ============================================================
// SentinelAI — API Service Layer
// ============================================================
// Placeholder for FastAPI + PostgreSQL backend integration.
//
// Base URL will be configured via environment variable:
//   VITE_API_BASE_URL=https://api.sentinelai.ksp.gov.in
//
// All requests will use JWT Bearer authentication.
//
// Planned services:
//   /auth         — login, refresh, logout
//   /cases        — CRUD for FIRs and investigations
//   /evidence     — evidence chain of custody
//   /ai           — AI investigation session endpoints
//   /analytics    — crime statistics and predictions
//   /reports      — intelligence brief generation
//   /network      — criminal network graph queries
//   /map          — geospatial crime data
//   /audit        — audit log streaming
//   /users        — officer administration
//   /notifications— notification push and history

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

export const apiClient = {
  baseUrl: API_BASE,

  async get<T>(path: string): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("sentinel-token") ?? ""}` },
    });
    if (!res.ok) throw new Error(`API ${res.status}: ${path}`);
    return res.json();
  },

  async post<T>(path: string, body: unknown): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("sentinel-token") ?? ""}`,
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`API ${res.status}: ${path}`);
    return res.json();
  },
};

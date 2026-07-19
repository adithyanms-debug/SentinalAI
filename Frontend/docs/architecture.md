# SentinelAI — Architecture Overview

## High-Level Architecture

SentinelAI follows a **feature-based modular architecture** with clear separation of concerns:

```
┌─────────────────────────────────────────────┐
│                  App Shell                   │
│  (App.tsx, Providers, Router, Theme)         │
├─────────────────────────────────────────────┤
│               Route Layer                    │
│  (React Router 7 — declarative routing)      │
├──────┬──────┬──────┬──────┬──────┬──────────┤
│ Dash │Cases │ AI   │ Map  │ Net  │ Reports  │
│ board│ Mgmt │ Inv  │      │ Ana  │          │
├──────┴──────┴──────┴──────┴──────┴──────────┤
│          Shared Components Layer             │
│  (UI primitives, charts, tables, dialogs)    │
├─────────────────────────────────────────────┤
│          Services / API Layer                │
│  (HTTP clients, API adapters — planned)      │
├─────────────────────────────────────────────┤
│     Utilities / Hooks / Constants / Types    │
└─────────────────────────────────────────────┘
```

## Design Decisions

- **Feature modules** are self-contained pages with co-located logic
- **Shared components** in `src/components/` are feature-agnostic and reusable
- **Generated SVG icons** live in `src/assets/icons/generated/` to keep features clean
- **Theme system** uses CSS custom properties for instant dark/light switching
- **Mock data** in `src/data/` mirrors planned backend API response schemas

## Backend Integration Points

The `src/services/` directory is the designated integration layer. When the FastAPI backend is ready:

1. Create API client modules in `src/services/`
2. Replace mock data imports with API calls
3. Add JWT token management in `src/services/auth.ts`
4. Connect WebSocket for real-time notifications

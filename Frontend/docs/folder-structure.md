# SentinelAI — Folder Structure

```
SentinelAI/
├── README.md                    # Project documentation
├── ATTRIBUTIONS.md              # Third-party license attributions
├── package.json                 # Dependencies and scripts
├── vite.config.ts               # Vite build configuration
├── postcss.config.mjs           # PostCSS configuration
├── pnpm-workspace.yaml          # Workspace configuration
├── index.html                   # HTML entry point
├── docs/                        # Engineering documentation
│   ├── architecture.md          # System architecture overview
│   ├── folder-structure.md      # This file
│   └── tech-stack.md            # Technology decisions
│
└── src/
    ├── main.tsx                 # Application entry point
    ├── app/                     # App shell, providers, root component
    ├── assets/                  # Static resources
    │   ├── icons/generated/     # Auto-generated SVG icon components
    │   └── images/              # Feature images and UI assets
    ├── components/              # Reusable UI components
    │   ├── charts/              # Chart/graph components
    │   ├── common/              # General-purpose components
    │   ├── dialogs/             # Modal and dialog components
    │   ├── feedback/            # Toasts, alerts, loading states
    │   ├── forms/               # Form inputs and controls
    │   ├── layout/              # Page layouts, sidebars, shells
    │   ├── maps/                # Map rendering components
    │   ├── navigation/          # Navbar, breadcrumbs, menus
    │   ├── tables/              # Data table components
    │   └── ui/                  # Primitive UI elements (shadcn/ui)
    ├── constants/               # Application-wide constants
    ├── data/                    # Mock/demo data for development
    ├── features/                # Feature modules (page-level components)
    │   ├── ai-investigation/    # AI Investigation Workspace
    │   ├── analytics/           # Crime Analytics Dashboard
    │   ├── auth/                # Authentication (Login Gateway)
    │   ├── cases/               # Case Management System
    │   ├── crime-map/           # Crime Intelligence Map
    │   ├── dashboard/           # Command Center Dashboard
    │   ├── landing/             # Public Intelligence Portal
    │   ├── network-analysis/    # Network Analysis View
    │   └── reports/             # Reports Workspace
    ├── hooks/                   # Custom React hooks
    ├── lib/                     # Shared helper libraries
    ├── routes/                  # Route definitions and guards
    ├── services/                # API service layer
    ├── styles/                  # Global stylesheets
    ├── themes/                  # Theme variables (dark/light)
    ├── types/                   # Shared TypeScript type definitions
    └── utils/                   # Pure utility functions
```

## Naming Conventions

- **Directories**: `kebab-case`
- **Components**: `PascalCase.tsx`
- **Utilities**: `camelCase.ts`
- **Assets**: `kebab-case.png`, `svg-*.ts`
- **Styles**: `kebab-case.css`

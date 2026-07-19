# SentinelAI

**AI-Powered Law Enforcement Intelligence Platform**

SentinelAI is an enterprise-grade crime intelligence and case management platform designed for modern law enforcement agencies. It combines AI-driven investigation tools, real-time crime mapping, network analysis, and advanced analytics into a unified command center.

---

## Features

- **Command Center Dashboard** — Real-time operational overview with crime statistics, active cases, officer status, and threat assessments
- **Case Management** — Full-lifecycle case tracking with evidence management, timeline views, and assignment workflows
- **AI Investigation Workspace** — AI-powered suspect profiling, pattern recognition, and automated lead generation
- **Crime Intelligence Map** — Interactive geospatial visualization with heat maps, incident clustering, and jurisdiction overlays
- **Network Analysis** — Relationship graph visualization for identifying criminal networks and connections
- **Crime Analytics** — Advanced statistical analysis, trend forecasting, and performance metrics
- **Reports Workspace** — Automated report generation with customizable templates and export capabilities
- **Secure Authentication** — Role-based access control with secure gateway login
- **Public Intelligence Portal** — Citizen-facing landing page for community engagement

---

## Technology Stack

| Layer        | Technology                                     |
|--------------|------------------------------------------------|
| Framework    | React 18 + TypeScript                          |
| Build Tool   | Vite 6                                         |
| Styling      | Tailwind CSS 4 + CSS Custom Properties         |
| UI Library   | Radix UI Primitives + shadcn/ui components     |
| Charts       | Recharts                                       |
| Animations   | Motion (Framer Motion)                         |
| Routing      | React Router 7                                 |
| State        | React Hooks + Context                          |
| Icons        | Lucide React + MUI Icons                       |
| Theming      | Custom dark/light theme system via CSS vars     |

---

## Folder Structure

```
src/
├── app/              # Application bootstrap (App.tsx, providers)
├── assets/           # Static resources
│   ├── icons/        # Generated SVG icon components
│   └── images/       # Feature screenshots and UI assets
├── components/       # Reusable UI components
│   ├── charts/       # Chart components
│   ├── common/       # Shared components
│   ├── dialogs/      # Dialog/modal components
│   ├── feedback/     # Toast, alerts, loaders
│   ├── forms/        # Form controls
│   ├── layout/       # Layout shells, sidebars
│   ├── maps/         # Map components
│   ├── navigation/   # Nav bars, breadcrumbs
│   ├── tables/       # Data tables
│   └── ui/           # Primitive UI elements (shadcn)
├── constants/        # Application constants and config
├── data/             # Mock/demo data for development
├── features/         # Feature modules (page-level)
│   ├── ai-investigation/
│   ├── analytics/
│   ├── auth/
│   ├── cases/
│   ├── crime-map/
│   ├── dashboard/
│   ├── landing/
│   ├── network-analysis/
│   └── reports/
├── hooks/            # Custom React hooks
├── lib/              # Shared utility libraries
├── routes/           # Route definitions
├── services/         # API service layer (ready for backend)
├── styles/           # Global stylesheets
├── themes/           # Theme CSS variables
├── types/            # Shared TypeScript interfaces
└── utils/            # Pure utility functions
```

---

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd SentinelAI

# Install dependencies
npm install
```

---

## Running Locally

```bash
npm run dev
```

The development server starts at `http://localhost:5173`.

---

## Build

```bash
npm run build
```

Production output is generated in the `dist/` directory.

---

## Deployment

The build output is a static SPA that can be deployed to any static hosting provider:

- **Vercel** — `vercel --prod`
- **Netlify** — Connect the repository and set build command to `npm run build`
- **Nginx / Apache** — Serve the `dist/` folder with SPA fallback routing
- **Docker** — Use an Nginx-based container to serve static files

---

## Backend Integration (Planned)

The frontend is architected for integration with:

| Component         | Technology          |
|-------------------|---------------------|
| API Server        | FastAPI (Python)    |
| Database          | PostgreSQL          |
| ORM               | SQLAlchemy          |
| Authentication    | JWT Tokens          |
| AI Engine         | Google Gemini API   |
| Access Control    | Role-Based (RBAC)   |

The `src/services/` directory provides the API integration layer. All mock data in `src/data/` is designed to mirror the expected backend response schemas.

---

## Future Improvements

- Backend API integration with FastAPI
- Real-time WebSocket notifications
- PDF report export
- Advanced AI-powered predictive analytics
- Mobile-responsive officer app
- Audit logging and compliance reporting
- Multi-tenant agency support

---

## License

This project includes components from [shadcn/ui](https://ui.shadcn.com/) (MIT License) and photos from [Unsplash](https://unsplash.com) (Unsplash License).

---

## Contributors

Built with ❤️ by the SentinelAI team.
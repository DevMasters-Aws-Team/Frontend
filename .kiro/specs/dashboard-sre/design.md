# Design — Kiro SRE Dashboard (Frontend)

## Architecture Overview

```
┌────────────────────────────────────────────────────────────────┐
│              React App (Vite, :3000 / Amplify)                 │
│                                                                │
│  App.tsx                                                       │
│  ├── LoginScreen (Zustand: isAuthenticated)                   │
│  ├── Sidebar (currentView: dashboard|logs|chat|alerts)        │
│  ├── Header (Carmen status, notifications, profile)           │
│  └── Views:                                                    │
│      ├── DashboardView ──▶ useMetrics() ──▶ GET /api/services │
│      ├── LogsExplorer ───▶ useCloudWatchLogs() ──▶ GET /api/logs│
│      ├── AlertsView ─────▶ useAlerts() ──▶ GET /api/alerts    │
│      └── CarmenChat ─────▶ POST :8001/chat                    │
│                                                                │
│  Transversales:                                                │
│  ├── React Query — polling 5s, cache, deduplication           │
│  ├── Zustand — auth, currentView, docLibrary, notifications   │
│  ├── Fallback mock data — garantiza no blank screens          │
│  └── NotificationToast — feedback de operaciones              │
└────────────────────────────────────────────────────────────────┘
         │ GET polling 5s              │ POST /chat
         ▼                             ▼
 Backend :8000               Agent Carmen :8001
 /api/services               /chat  /chat/test
 /api/logs                   /incidents
 /api/alerts                 /skills
```

## Component Tree

```
App
├── LoginScreen
├── Sidebar (colapsable)
│   └── NavItem × 4
├── Header
│   ├── CarmenStatusIndicator
│   ├── NotificationBell
│   └── UserProfile
├── DashboardView
│   ├── MicroserviceCard × N
│   │   ├── StatusBadge (ok/warn/down)
│   │   ├── SparklineChart (12 barras)
│   │   └── MetricsRow (reqs, latency)
│   └── AddServiceModal
├── LogsExplorer
│   ├── FilterBar (level, service)
│   ├── LogsHistogram
│   └── LogsTable
├── AlertsView
│   └── AlertCard × N
├── CarmenChat
│   ├── MessageList (source badge: llm|fallback)
│   ├── AttachedDocsPills (RAG)
│   ├── MessageInput
│   └── DocModal
└── NotificationToastContainer
```

## State Management

```typescript
// Zustand AppStore
interface AppState {
  isAuthenticated: boolean;
  currentView: 'dashboard' | 'logs' | 'chat' | 'alerts';
  carmenStatus: 'online' | 'offline' | 'checking';
  docLibrary: Document[];
  notifications: Toast[];
}

// React Query — refetch cada 5 segundos
useQuery(['services'], fetchMicroservices, { refetchInterval: 5000 })
useQuery(['logs', filters], fetchLogs, { refetchInterval: 5000 })
useQuery(['alerts'], fetchAlerts, { refetchInterval: 5000 })
```

## Design System (Kiro Dark Theme)

```css
--kiro-bg:      #000000  /* Fondo negro puro */
--kiro-card:    #121218  /* Cards glassmorphism */
--kiro-border:  #22222E  /* Bordes sutiles */
--kiro-purple:  #9147FF  /* Carmen accent */
--kiro-success: #10B981  /* OK / Healthy */
--kiro-warning: #F59E0B  /* WARN / Degraded */
--kiro-danger:  #EF4444  /* ERROR / Down */
```

## Deployment

| Entorno | Plataforma | URL |
|---------|-----------|-----|
| Producción | AWS Amplify | Auto-deploy desde GitHub main |
| Local | `npm run dev` (Vite) | `http://localhost:3000` |
| Docker | Nginx multi-stage | `http://localhost:80` |

# Tasks — Kiro SRE Dashboard (Frontend)

- [x] **Task 1: Componentes principales**
  - `DashboardView.tsx` — grid de microservice cards con métricas dinámicas
  - `MicroserviceCard.tsx` — sparkline + status badge + latencia
  - `LogsExplorer.tsx` — filtros + histograma + tabla
  - `AlertsView.tsx` — historial de incidentes con severidad y colores
  - `CarmenChat.tsx` — chat con Bedrock, badge llm/fallback, RAG docs
  - `LoginScreen.tsx` — autenticación con Zustand

- [x] **Task 2: State Management**
  - `stores/appStore.ts` — Zustand: auth, currentView, docLibrary, status
  - `hooks/useMetrics.ts` — React Query polling /api/services
  - `hooks/useCloudWatchLogs.ts` — React Query polling /api/logs
  - `hooks/useAlerts.ts` — React Query polling /api/alerts

- [x] **Task 3: Services API**
  - `services/api.ts` — Axios instance con baseURL y interceptors
  - `services/cloudwatchService.ts` — fetch + fallback mock data rico
  - `services/docService.ts` — upload docs RAG para CarmenChat

- [x] **Task 4: Layout & UX**
  - `Layout/Sidebar.tsx` — navegación colapsable
  - `Layout/Header.tsx` — status Carmen, campana, perfil
  - `Notifications/NotificationToast.tsx` — feedback visual
  - `Modals/DocModal.tsx` — upload RAG
  - `Admin/AddServiceModal.tsx` — agregar microservicio dinámico

- [x] **Task 5: Deploy AWS Amplify**
  - `deployment/amplify.yml` — CI/CD pipeline
  - `deployment/deploy-s3.ps1` y `.sh` — deploy manual S3+CloudFront
  - `Dockerfile` — multi-stage build Vite → Nginx

- [x] **Task 6: Kiro IDE Config**
  - `.kiro/settings/mcp.json` — aws-docs MCP
  - `.kiro/hooks/*.json` — 3 hooks activos
  - `.kiro/steering/*.md` — 5 documentos de steering

- [ ] **Task 7: Alinear 16 vs 8 microservicios**
  - El fallback mock muestra 16 servicios, el Backend simula 8
  - Reducir los mocks a los 8 servicios reales del simulador

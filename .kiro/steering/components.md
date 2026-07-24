<<<<<<< HEAD
# Components Spec - Frontend (Dashboard)

## Componentes del Dashboard

### 1. MetricsPanel
**Propósito:** Panel principal con tarjetas de métricas clave en tiempo real.

```tsx
interface MetricsPanelProps {
  refreshInterval?: number; // ms, default 5000
}

// Tarjetas mostradas:
// - Error Rate (%) → Rojo si > 5%
// - Latency P99 (ms) → Amarillo si > 500ms
// - Uptime (%) → Verde si > 99.9%
// - Active Alerts (count) → Badge con número
// - Tickets Open (count) → Badge con número
// - Services Healthy (n/total) → Progreso visual
```

### 2. AlertsTable
**Propósito:** Tabla interactiva de alertas activas con filtros y sorting.

```tsx
interface AlertsTableProps {
  limit?: number;
  serviceFilter?: string;
  severityFilter?: 'ERROR' | 'WARN' | 'all';
}

// Columnas:
// - Severity (badge color)
// - Service (nombre del microservicio)
// - Endpoint (ruta HTTP)
// - Status Code (500, 401, 503)
// - Message (truncado)
// - Time (relative con date-fns)
// - Actions (Diagnose | View)
```

### 3. ServiceStatus
**Propósito:** Grid visual con el estado de cada microservicio monitoreado.

```tsx
interface ServiceStatusProps {
  services: Service[];
}

// Cada servicio muestra:
// - Nombre del servicio
// - Indicador: ✅ Healthy | ⚠️ Degraded | ❌ Down
// - Último error (si existe)
// - Uptime últimas 24h
// - Botón: "View Details"
```

### 4. ActivityFeed (Timeline de Kiro)
**Propósito:** Timeline en tiempo real del pensamiento y acciones del agente.

```tsx
interface ActivityFeedProps {
  maxItems?: number; // default 20
  autoScroll?: boolean;
}

// Tipos de eventos:
// - 🔔 Alert Received (azul)
// - 🔍 Diagnosing (amarillo)  
// - 📖 Reading Docs (indigo)
// - 🔎 Searching Knowledge Base (púrpura)
// - ✅ Auto-Resolved (verde)
// - ⚠️ Escalated (naranja)
// - 🛠️ Skill Executed (gris)
```

### 5. ChaosPanel
**Propósito:** Panel para que el jurado inyecte fallos con un clic.

```tsx
interface ChaosPanelProps {
  services: Service[];
}

// Botones de Chaos:
// - 💥 Inject Timeout (simula DB timeout)
// - 🔴 Force 500 Error (error interno)
// - 🚫 Service Unavailable (503)
// - 💾 Memory Leak (simula)
// - 🌊 Cascade Failure (fallo en cadena)
//
// Cada botón:
// - Selector de servicio target
// - Confirmación antes de ejecutar
// - Indicador de que el fallo fue inyectado
// - Timer hasta que Kiro lo detecte y resuelva
```

### 6. ErrorRateChart
**Propósito:** Gráfico de línea temporal con tasa de errores por servicio.

```tsx
interface ErrorRateChartProps {
  services: string[];
  timeRange: '1h' | '6h' | '24h' | '7d';
}

// Recharts LineChart
// - Eje X: Tiempo
// - Eje Y: Error Rate (%)
// - Líneas: Una por servicio (colores distintos)
// - Tooltip: Detalle al hover
// - Referencia: Línea roja en 5% (umbral)
```

### 7. LatencyChart
**Propósito:** Gráfico de latencia P99 por servicio.

```tsx
interface LatencyChartProps {
  services: string[];
  timeRange: '1h' | '6h' | '24h' | '7d';
}

// Recharts AreaChart
// - Eje X: Tiempo
// - Eje Y: Latencia (ms)
// - Áreas: P50 (verde), P95 (amarillo), P99 (rojo)
// - Referencia: Línea en 500ms (umbral)
```

### 8. TicketDetail
**Propósito:** Vista detallada de un ticket con request/response fallido.

```tsx
interface TicketDetailProps {
  ticketId: string;
}

// Secciones:
// - Header: ID, Status, Severity, Timestamp
// - Request Fallido: Method, URL, Headers, Body
// - Response Fallido: Status, Body (JSON formatted)
// - Diagnóstico: Causa, Confianza, Solución sugerida
// - Timeline: Eventos del ticket
// - Actions: Auto-Resolve | Escalate | Close
```

### 9. KnowledgeBase
**Propósito:** Vista de la base de conocimiento de errores registrados.

```tsx
interface KnowledgeBaseProps {
  searchable?: boolean;
}

// Lista de errores conocidos:
// - Error Type
// - Servicio afectado
// - Solución almacenada
// - Confianza (%)
// - Ocurrencias
// - Última vez visto
// - Acción: Editar solución
```

### 10. Header
**Propósito:** Barra superior con estado del agente y navegación.

```tsx
// Elementos:
// - Logo Kiro
// - Nav: Dashboard | Services | Alerts | Tickets | Chaos
// - Kiro Status Badge:
//   - 🟢 Idle (monitoreando)
//   - 🟡 Diagnosing (analizando)
//   - 🔵 Resolving (ejecutando skill)
//   - 🔴 Error (agente con problemas)
// - Settings icon
```

## Componentes Compartidos (UI Kit)

| Componente | Uso |
|------------|-----|
| `Badge` | Severidad, estado, conteo |
| `Card` | Container para métricas/info |
| `Skeleton` | Loading state placeholder |
| `StatusIndicator` | Punto de color (health) |
| `TimeAgo` | Tiempo relativo "hace 5m" |
| `JsonViewer` | Mostrar JSON formateado |
| `ConfirmDialog` | Confirmación antes de Chaos |
| `EmptyState` | Cuando no hay datos |
| `ErrorBoundary` | Captura errores React |
=======
# Components Spec - Frontend (Kiro SRE Dashboard & Observabilidad)

Especificación actualizada de componentes UI desarrollados para la plataforma **Kiro Observabilidad CloudWatch & Carmen AWS Agent** en **React 18 + Vite + TypeScript + Tailwind CSS + Zustand**.

---

## 🏗️ Estructura de Componentes Implementados

### 1. Header (`src/components/Layout/Header.tsx`)
**Propósito:** Acciones superiores superiores integradas en el borde superior derecho alineadas con el menú hamburguesa.
- **Badge Carmen AWS:** Avatar del Agente (`/assets/img/carmen-agent-avatar.jpeg`) con indicador dinámico de estado activo 🟢 / inactivo 🔴.
- **Campana de Alertas:** Indicador de notificaciones e incidencias CloudWatch con animación de alerta activada.
- **Perfil DevMasters:** Insignia del usuario SRE Admin (`DM`) con menú desplegable de información y configuración de API Keys.

### 2. Sidebar (`src/components/Layout/Sidebar.tsx`)
**Propósito:** Navegación lateral colapsable con alto completo de pantalla (`h-screen`).
- **Header:** Botón de menú hamburguesa `☰` (`Menu` de Lucide React).
- **Acciones:** Botón "Nuevo Chat" `+`.
- **Items de Navegación:** Chat con Carmen (`chat`), Explorador de Logs (`logs`), Dashboards & Gráficos (`dashboard`), Alertas de Incidencias (`alerts`).
- **Historial de Consultas:** Consultas recientes a Carmen sobre microservicios y timeouts de DynamoDB.

### 3. LoginScreen (`src/components/Login/LoginScreen.tsx`)
**Propósito:** Pantalla de autenticación independiente para ingenieros SRE.
- Formulario de credenciales con estilo responsivo.
- Imagen promocional `/assets/img/login-hero.png` en el panel derecho.

### 4. DocModal (`src/components/Modals/DocModal.tsx`)
**Propósito:** Modal global de gestión e indexación RAG en base de conocimientos vectorial.
- **Columna Izquierda (Subida):** Zona drag-and-drop con barra de progreso animada al subir/indexar archivos.
- **Columna Derecha (Biblioteca):** Buscador de documentos en tiempo real, selección múltiple y eliminación permanente `🗑️` (`deleteDocFromLibrary`).

### 5. CarmenChat (`src/components/Chat/CarmenChat.tsx`) & AttachedDocsPills (`src/components/Chat/AttachedDocsPills.tsx`)
**Propósito:** Interfaz principal conversacional RAG con Carmen Agente AWS SRE.
- **AttachedDocsPills:** Píldoras/tarjetas de documentos adjuntos sobre la barra de entrada con opción de remover individualmente `✕`.
- **Barra de Entrada:** Botón clip `📎` para abrir el modal RAG e input de texto.

### 6. DashboardView (`src/components/Dashboard/DashboardView.tsx`), MicroserviceCard (`src/components/Dashboard/MicroserviceCard.tsx`) & CustomDateFilter (`src/components/Dashboard/CustomDateFilter.tsx`)
**Propósito:** Monitoreo independiente para cada uno de los 16 microservicios AWS.
- **MicroserviceCard:** Tarjeta modular para cada microservicio con estado (OK 🟢, Latencia ⚠️, ERROR 500 🔴), peticiones total y latencia P99.
- **Gráfico de Barras Individual:** Representación visual de respuestas HTTP por barra:
  - Status 200: **Verde** (`#10B981`)
  - Status 400: **Naranja** (`#F59E0B`)
  - Status 500: **Rojo** (`#EF4444`)
- **CustomDateFilter:** Selección de filtros temporales (*Hace 1 hr, 2 hrs, 3 hrs, 4 hrs, 1 sem, 2 sem, 3 sem, Rango Personalizado con DatePicker*).

### 7. LogsExplorer (`src/components/Logs/LogsExplorer.tsx`), LogsHistogram (`src/components/Logs/LogsHistogram.tsx`) & LogsTable (`src/components/Logs/LogsTable.tsx`)
**Propósito:** Explorador detallado de logs de CloudWatch.
- **LogsHistogram:** Gráfico de distribución de eventos de logs en la última hora.
- **LogsTable:** Tabla con resaltado por método HTTP (`GET`, `POST`, `PUT`) y código de estado (`200`, `400`, `500`).

### 8. AlertsView (`src/components/Alerts/AlertsView.tsx`)
**Propósito:** Registro en tiempo real de alarmas CloudWatch e incidencias críticas con botón de diagnóstico directo con Carmen.

---

## 🛠️ Arquitectura de Estado y Servicios

| Capa | Archivo | Función |
|------|---------|---------|
| **Estado Global** | `src/stores/appStore.ts` | Zustand store para autenticación, vistas, biblioteca RAG y estado de Carmen |
| **Servicios** | `src/services/cloudwatchService.ts` | Muestreo y fetching de métricas y logs CloudWatch |
| **Servicios** | `src/services/docService.ts` | Gestión de archivos RAG y simulación de vector embedding |
| **Hooks** | `src/hooks/useMetrics.ts`, `useCloudWatchLogs.ts` | React Query hooks con auto-refetching cada 5s |
| **Despliegue** | `deployment/` | Scripts de despliegue Serverless para AWS S3 + CloudFront CDN |
>>>>>>> master

<<<<<<< HEAD
# Global Steering - Frontend (Kiro Monitor Dashboard)

## Rol del Repositorio
Dashboard de observabilidad con 3 secciones principales:
1. **Login** — Autenticación con AWS Cognito
2. **Chat con Kiro** — Interfaz conversacional tipo Gemini para interactuar con el agente
3. **Dashboards** — Métricas, alertas, estado de servicios, chaos engineering

## Stack Tecnológico
- **Framework:** React 19
- **Build Tool:** Vite 8
- **Lenguaje:** JavaScript (JSX)
- **Estilos:** TailwindCSS 4
- **Gráficos:** Recharts
- **Estado Server:** @tanstack/react-query 5
- **Estado Global:** Zustand
- **HTTP Client:** Axios
- **Routing:** React Router DOM 7
- **Iconos:** Lucide React
- **Fechas:** date-fns
- **Package Manager:** pnpm
- **Linter:** oxlint

## Estructura de Archivos
```
src/
├── App.jsx                      # Root con Router
├── main.jsx                     # Entry point
├── components/
│   ├── Layout/
│   │   ├── AppLayout.jsx        # Layout principal (header + sidebar + content)
│   │   ├── Header.jsx           # Header con estado del agente
│   │   └── Sidebar.jsx          # Navegación lateral
│   ├── Dashboard/
│   │   ├── MetricsPanel.jsx     # Tarjetas de métricas clave
│   │   ├── AlertsTable.jsx      # Tabla de alertas activas
│   │   ├── ServiceStatus.jsx    # Grid de estado de servicios
│   │   └── ActivityFeed.jsx     # Timeline del agente Kiro
│   ├── Chat/
│   │   ├── ChatPanel.jsx        # Interfaz de chat principal
│   │   ├── ChatMessage.jsx      # Burbuja de mensaje
│   │   └── ChatInput.jsx        # Input de texto + enviar
│   ├── Chaos/
│   │   ├── ChaosPanel.jsx       # Panel de Chaos Engineering
│   │   └── ChaosButton.jsx      # Botón para inyectar fallo
│   └── Auth/
│       └── LoginForm.jsx        # Formulario de login (Cognito)
├── pages/
│   ├── LoginPage.jsx            # Página de login
│   ├── DashboardPage.jsx        # Página principal dashboard
│   ├── ChatPage.jsx             # Página del chat con Kiro
│   └── ChaosPage.jsx            # Página de Chaos Engineering
├── hooks/
│   ├── useMetrics.js            # Hook para métricas
│   ├── useAlerts.js             # Hook para alertas
│   ├── useServices.js           # Hook para servicios
│   └── useChat.js               # Hook para el chat con el agente
├── services/
│   └── api.js                   # Axios instance + endpoints
├── stores/
│   └── appStore.js              # Zustand store (auth, sidebar, filters)
├── styles/
│   └── index.css                # TailwindCSS imports + custom vars
└── utils/
    └── constants.js             # URLs, colores, config
```

## Diseño UI/UX

### Tema: Dark Mode (SRE/Monitoreo)
- Fondo principal: slate-900 (#0F172A)
- Tarjetas: slate-800 (#1E293B)
- Texto: slate-50 (#F8FAFC)
- Acento: blue-500 (#3B82F6)
- Success: emerald-500 (#10B981)
- Warning: amber-500 (#F59E0B)
- Error: red-500 (#EF4444)

### Convenciones React
- Functional components exclusivamente
- Custom hooks para lógica reutilizable
- React Query para datos del servidor
- Zustand para estado UI (auth, sidebar)
- Axios para HTTP

### Páginas
1. `/login` — Login con Cognito (o mock para dev)
2. `/` — Dashboard principal (métricas + alertas + servicios)
3. `/chat` — Chat conversacional con el agente Kiro
4. `/chaos` — Panel de Chaos Engineering
=======
# Global Steering - Frontend (Kiro Monitor Dashboard & Carmen AWS)

## Stack Tecnológico
- **Framework:** React 18
- **Build Tool:** Vite 5
- **Lenguaje:** TypeScript 5.3+
- **Estilos:** TailwindCSS 3.4
- **Gráficos:** Recharts / Custom SVG Bar Charts
- **Estado Server:** @tanstack/react-query 5
- **Estado Global:** Zustand 4.5
- **HTTP Client:** Axios 1.6
- **Iconos:** Lucide React
- **Fechas:** date-fns

---

## Convenciones de React y Estructura de Archivos

### Estructura de Archivos Real del Proyecto
```
src/
├── App.tsx                      # Componente raíz orquestador de vistas y layout
├── main.tsx                     # Punto de entrada de React con QueryClientProvider
├── index.css                    # Estilos globales y utilidades personalizadas Kiro
├── vite-env.d.ts                # Declaraciones de tipos de entorno Vite (import.meta.env)
├── assets/
│   └── img/
│       ├── login-hero.png       # Imagen del login DevMasters AWS
│       └── carmen-agent-avatar.jpeg # Avatar de Carmen Agente AWS
├── components/
│   ├── Layout/
│   │   ├── Header.tsx           # Indicador de estado Carmen AWS, campana y perfil DevMasters
│   │   └── Sidebar.tsx          # Menú lateral colapsable con icono de barras (Menu)
│   ├── Login/
│   │   └── LoginScreen.tsx      # Pantalla de inicio de sesión para ingeniero SRE
│   ├── Modals/
│   │   └── DocModal.tsx         # Modal RAG en 2 columnas (subida animada e indexación)
│   ├── Chat/
│   │   ├── CarmenChat.tsx       # Chat conversacional RAG con Carmen Agente SRE
│   │   └── AttachedDocsPills.tsx # Tarjetas/Píldoras de documentos adjuntos al chat
│   ├── Dashboard/
│   │   ├── DashboardView.tsx    # Panel principal de 16 microservicios AWS
│   │   ├── MicroserviceCard.tsx # Tarjeta modular con gráfico de barras HTTP (200/400/500)
│   │   └── CustomDateFilter.tsx # Filtro temporal (1h, 2h, 3h, 4h, 1w, 2w, 3w, Personalizado)
│   ├── Logs/
│   │   ├── LogsExplorer.tsx     # Explorador de logs de CloudWatch
│   │   ├── LogsHistogram.tsx    # Histograma de eventos de logs por intervalos
│   │   └── LogsTable.tsx        # Tabla con métodos HTTP (GET, POST, PUT) y estados (200, 400, 500)
│   └── Alerts/
│       └── AlertsView.tsx       # Registro de alarmas de incidencias y auto-remediación
├── hooks/
│   ├── useMetrics.ts            # Hook React Query para métricas y alertas de CloudWatch
│   └── useCloudWatchLogs.ts     # Hook React Query para la consulta de logs
├── services/
│   ├── api.ts                   # Instancia configurada de Axios
│   ├── cloudwatchService.ts     # Servicio de métricas y logs CloudWatch
│   └── docService.ts            # Servicio de vector embeddings y gestión RAG
├── stores/
│   └── appStore.ts              # Zustand store global (autenticación, RAG, Carmen status)
└── types/
    ├── metrics.ts               # Tipos de microservicios, status HTTP y time filters
    ├── logs.ts                  # Tipos de entradas de log
    ├── alerts.ts                # Tipos de incidencias y alarmas
    └── docs.ts                  # Tipos de documentos RAG
deployment/
├── deploy-s3.ps1                # Script PowerShell de despliegue a AWS S3 + CloudFront
├── deploy-s3.sh                 # Script Bash de despliegue a AWS S3 + CloudFront
├── Makefile                     # Tareas Make para build y sync
└── README.md                    # Guía para el desarrollador sobre despliegue en AWS
```

---

### Reglas de Código TypeScript/React
1. **Functional Components** exclusivamente (React 18 Hooks).
2. **Type Annotations** estrictas en props, stores y servicios.
3. **Zustand** para estado UI global (vistas, sesión, biblioteca RAG, status del Agente).
4. **React Query** para estado de servidor (refetching automático cada 5s).
5. **JSDoc y Logging**: Documentación clara en cada componente y `console.info` para eventos clave.

---

## Diseño UI/UX - Kiro Dark Theme

### Paleta de Colores
```css
/* Palette Kiro System */
--kiro-bg: #000000;           /* Fondo negro puro */
--kiro-sidebar: #0A0A0E;      /* Sidebar oscuro */
--kiro-card: #121218;         /* Tarjetas Glassmorphism */
--kiro-hover: #1B1B24;        /* Estado Hover */
--kiro-border: #22222E;       /* Bordes delgados */
--kiro-purple: #9147FF;       /* Violeta Kiro / Carmen */
--kiro-success: #10B981;      /* Verde - Status 200 OK / Agente Activo */
--kiro-warning: #F59E0B;      /* Naranja - Status 400 Client Error */
--kiro-danger: #EF4444;       /* Rojo - Status 500 Error / Incidencia */
```
>>>>>>> master

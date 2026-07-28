# Kiro SRE — Frontend Dashboard

<div align="center">

![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5+-646CFF?style=for-the-badge&logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss)
![AWS Amplify](https://img.shields.io/badge/AWS-Amplify-FF9900?style=for-the-badge&logo=amazon-aws)

**Panel de Observabilidad en Tiempo Real del Agente Autónomo Carmen**

*Proyecto Integrador — Hackathon Kiro DevMasters AWS 2026*

</div>

---

## 🎯 ¿Qué es este Frontend?

El **Dashboard Kiro SRE** es la ventana visual del ecosistema. Muestra en tiempo real el estado de los microservicios de e-commerce, los logs de CloudWatch, las alertas activas y permite chatear directamente con **Carmen**, el agente SRE autónomo impulsado por Amazon Bedrock.

Desplegado en **AWS Amplify** con actualización automática desde GitHub.

---

## 🏆 Criterios del Hackathon

| Criterio | Implementación | Estado |
|----------|---------------|--------|
| **MCP** | `.kiro/settings/mcp.json` con `aws-docs` (uvx oficial) | ✅ |
| **Hooks** | 3 hooks en `.kiro/hooks/`: type-check, lint, api-contract | ✅ |
| **AWS** | Desplegado en AWS Amplify · conectado al Backend en EC2 | ✅ |
| **Spec** | `.kiro/specs/dashboard-sre/` con requirements, design, tasks | ✅ |
| **Steering** | 5 archivos en `.kiro/steering/` | ✅ |

---

## ✨ Funcionalidades

### Dashboard Principal
- Tarjetas de microservicios con **status en tiempo real** (ok / warn / down)
- **Sparkline** de 12 puntos por servicio mostrando historial de tráfico
- Métricas dinámicas: requests, latencia promedio calculada desde logs reales
- Polling automático cada 5 segundos via **React Query**
- Botón "Add Service" para agregar microservicios dinámicamente vía API

### Logs Explorer
- Tabla de logs con filtros por **nivel** (INFO / WARN / ERROR) y **servicio**
- **Histograma temporal** de distribución de eventos
- Datos reales de CloudWatch con fallback mock si el Backend no responde
- Columnas: tiempo, servicio, método HTTP, status code, mensaje

### Chat con Carmen
- Interfaz conversacional que conecta al **Agente Carmen** (`:8001/chat`)
- Carmen usa **Amazon Bedrock Nova Lite** para responder con contexto real
- Indicador visual: fuente de respuesta `"llm"` (Bedrock) o `"fallback"`
- Soporte para adjuntar documentos (PDF, DOCX) al contexto RAG
- Carmen conoce los incidentes reales del sistema al momento de responder

### Panel de Alertas
- Historial de incidentes con severidad: CRITICAL · HIGH · MEDIUM · LOW
- Código de colores: rojo → CRITICAL, naranja → HIGH, amarillo → MEDIUM

### Administración
- Modal de configuración del sistema (polling, retención, auto-remediación)
- Toggle Mock/Real para credenciales AWS

---

## 🛠️ Stack Tecnológico

| Tecnología | Propósito |
|-----------|-----------|
| React 18 | UI declarativa basada en hooks |
| Vite 5 | Build tool ultrarrápido + HMR |
| TypeScript 5.3 | Tipado estático end-to-end |
| TailwindCSS 3.4 | Estilos dark theme (paleta Kiro) |
| Recharts 2.12 | Gráficos de sparklines e histogramas |
| @tanstack/react-query 5 | Estado del servidor con auto-refresh |
| Zustand 4.5 | Estado global de UI (auth, vista activa, RAG) |
| Axios 1.6 | Cliente HTTP con interceptors |
| Lucide React | Iconografía |
| date-fns | Formateo de fechas |

---

## 🪝 Hooks de Kiro IDE

| Hook | Trigger | Acción |
|------|---------|--------|
| `type-check-on-save` | `fileEdited *.ts, *.tsx` | `npx tsc --noEmit` |
| `lint-on-save` | `fileEdited *.ts, *.tsx` | `npm run lint` |
| `api-contract-check` | `fileEdited src/services/**` | Valida contratos vs Backend |

---

## 🚀 Quick Start

```bash
git clone https://github.com/DevMasters-Aws-Team/Frontend.git
cd Frontend
npm install
npm run dev
# Abre http://localhost:3000
```

### Variables de entorno (`.env`)

```env
VITE_API_URL=http://localhost:8000        # Backend API
VITE_REFRESH_INTERVAL=5000                # Polling en ms
VITE_COGNITO_USER_POOL_ID=               # Opcional: Cognito auth
VITE_COGNITO_APP_CLIENT_ID=              # Opcional: Cognito auth
```

### Proxy (Vite → evita CORS en desarrollo)

```typescript
// vite.config.ts
proxy: {
  '/api':     'http://localhost:8000',   // Backend
  '/chaos':   'http://localhost:8000',   // Chaos endpoints
  '/webhook': 'http://localhost:8001',   // Agente Carmen
  '/chat':    'http://localhost:8001',   // Chat Carmen
}
```

---

## 📡 API que consume el Frontend

### Backend (`:8000`)

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/api/services` | GET | Lista microservicios con métricas dinámicas |
| `/api/services` | POST | Agrega nuevo microservicio al monitoreo |
| `/api/services/validate` | POST | Valida si un endpoint está disponible |
| `/api/services/{name}` | DELETE | Elimina servicio (solo los agregados por usuario) |
| `/api/logs` | GET | Logs de CloudWatch con filtros (level, service) |
| `/api/alerts` | GET | Alertas activas |
| `/api/alerts` | POST | Crear nueva alerta manualmente |
| `/api/simulator/start` | POST | Inicia generador de tráfico sintético |
| `/api/simulator/stop` | POST | Detiene el simulador |
| `/chaos/timeout` | POST | Inyecta error DatabaseTimeoutError |
| `/chaos/error500` | POST | Inyecta HTTP 500 |

### Agente Carmen (`:8001`)

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/chat` | POST | Chat con Carmen (Bedrock) |
| `/chat/test` | POST | Verifica conexión Bedrock |
| `/incidents` | GET | Historial de incidentes de la sesión |
| `/skills` | GET | Catálogo de skills disponibles |
| `/webhook/chaos` | POST | Simula fallo desde el Frontend |

---

## 🎨 Design System

```css
--kiro-bg:      #000000   /* Fondo negro puro */
--kiro-card:    #121218   /* Tarjetas glassmorphism */
--kiro-border:  #22222E   /* Bordes sutiles */
--kiro-purple:  #9147FF   /* Accent — Carmen / Kiro */
--kiro-success: #10B981   /* Verde — OK / Activo */
--kiro-warning: #F59E0B   /* Naranja — WARN / Degradado */
--kiro-danger:  #EF4444   /* Rojo — ERROR / Caído */
```

---

## 🗂️ Estructura del Proyecto

```
Frontend/
├── .kiro/
│   ├── settings/
│   │   └── mcp.json              ← aws-docs MCP (uvx)
│   ├── hooks/
│   │   ├── type-check-on-save.json
│   │   ├── lint-on-save.json
│   │   └── api-contract-check.json
│   ├── steering/
│   │   ├── global_steering.md    ← Convenciones React/TS
│   │   ├── architecture_specs.md ← Diagrama de componentes
│   │   ├── components.md         ← Spec de componentes
│   │   ├── hooks_ui.md           ← Custom hooks
│   │   └── mcp.md                ← Integración con Backend
│   └── specs/
│       └── dashboard-sre/
│           ├── requirements.md
│           ├── design.md
│           └── tasks.md
├── src/
│   ├── components/
│   │   ├── Dashboard/            ← DashboardView, MicroserviceCard
│   │   ├── Logs/                 ← LogsExplorer, LogsHistogram, LogsTable
│   │   ├── Alerts/               ← AlertsView
│   │   ├── Chat/                 ← CarmenChat, AttachedDocsPills
│   │   ├── Layout/               ← Header, Sidebar
│   │   ├── Login/                ← LoginScreen
│   │   ├── Modals/               ← DocModal, AddServiceModal
│   │   ├── Admin/                ← SystemConfigModal, AWSCredentialsModal
│   │   └── Notifications/        ← NotificationToast
│   ├── hooks/
│   │   ├── useMetrics.ts         ← Polling microservicios + alertas
│   │   └── useCloudWatchLogs.ts  ← Polling logs CloudWatch
│   ├── services/
│   │   ├── api.ts                ← Axios instance con interceptors
│   │   └── cloudwatchService.ts  ← Fetch + fallback mock data
│   ├── stores/
│   │   └── appStore.ts           ← Zustand (auth, vista, docLibrary)
│   └── types/
│       ├── metrics.ts, logs.ts, alerts.ts, docs.ts
├── deployment/
│   ├── amplify.yml               ← CI/CD AWS Amplify
│   ├── deploy-s3.ps1             ← Deploy manual S3 + CloudFront
│   └── deploy-s3.sh
├── Dockerfile                    ← Multi-stage build → Nginx
├── package.json
└── vite.config.ts
```

---

## 🚀 Despliegue

### AWS Amplify (producción actual)

El Frontend está desplegado en **AWS Amplify** con CI/CD automático. Cada push a `main` dispara el pipeline:

```yaml
# amplify.yml
build:
  phases:
    preBuild: { commands: [npm ci] }
    build:    { commands: [npm run build] }
  artifacts:
    baseDirectory: dist
    files: ['**/*']
```

### Docker (alternativa)

```bash
docker build -t kiro-frontend:latest .
docker run -p 80:80 kiro-frontend:latest
```

---

## 🧪 Comandos de Desarrollo

```bash
npm run dev       # Modo desarrollo con HMR
npm run build     # Build de producción
npm run lint      # ESLint
npm run preview   # Preview del build
```

---

## 👥 Equipo DevMasters AWS Team

<table>
<tr>
<td align="center"><sub><b>Ashley Zifrikc Villanueva</b></sub></td>
<td align="center"><sub><b>Julio Vargas</b></sub></td>
<td align="center"><sub><b>Jennifer Nicole Solis</b></sub></td>
<td align="center"><sub><b>Juan Aulla Solis</b></sub></td>
<td align="center"><sub><b>Jesus</b></sub></td>
</tr>
</table>

<div align="center">

**Desarrollado con ❤️ para el Hackathon Kiro DevMasters AWS 2026**

[![Agent](https://img.shields.io/badge/🔗_Agent-Repo-blue?style=for-the-badge)](https://github.com/DevMasters-Aws-Team/kiro-sre-Monitor-Agent/)
[![Backend](https://img.shields.io/badge/🔗_Backend-Repo-green?style=for-the-badge)](https://github.com/DevMasters-Aws-Team/Backend)
[![Frontend](https://img.shields.io/badge/🔗_Frontend-Repo-61DAFB?style=for-the-badge)](https://github.com/DevMasters-Aws-Team/Frontend)

</div>

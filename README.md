# Kiro SRE - Frontend (Dashboard UI)

<div align="center">

![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5+-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

**Dashboard de Visualización y Monitoreo del Agente Autónomo Kiro**

</div>

---

El **Frontend (Dashboard)** es una aplicación web moderna desarrollada con **React y Vite** que actúa como la ventana de visibilidad del ecosistema. Su objetivo es proporcionar a los ingenieros de DevOps y SRE una interfaz gráfica en tiempo real donde pueden observar las anomalías, el estado de los microservicios simulados y, lo más importante, las decisiones y acciones de auto-remediación tomadas por el Agente Kiro.

## 📋 Descripción

Este repositorio contiene la interfaz de usuario. Al igual que el Backend, este proyecto forma parte de la arquitectura de la Hackathon y sirve para validar visualmente la capacidad resolutiva del Agente SRE. La plataforma incluye:

- **Panel de Observabilidad:** Gráficos y tablas en tiempo real con datos de latencia, tráfico y errores.
- **Gestion de Microservicios:** CRUD completo para agregar/eliminar servicios dinamicamente.
- **Log de Incidentes:** Historial de alarmas disparadas por EventBridge y CloudWatch.
- **Kiro's Activity Feed:** Línea de tiempo visualizando cuándo Kiro lee un log, toma una decisión y ejecuta un "Skill" (Lambda).
- **Simulador de Caos:** Botones en la UI que disparan directamente los endpoints de Chaos del Backend para probar al agente.
- **Configuracion Admin:** Modales para configurar el sistema y credenciales AWS.

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Propósito |
|------------|-----------|
| React 18 | Librería principal de interfaces |
| Vite 5 | Bundler y entorno de desarrollo ultra-rápido |
| TypeScript 5.3 | Tipado estático para mayor mantenibilidad |
| TailwindCSS 3.4 | Estilos utilitarios (dark mode por defecto) |
| Recharts 2.12 | Visualización de datos y métricas |
| @tanstack/react-query 5 | Estado de servidor con auto-refresh |
| Zustand 4.5 | Estado global de UI ligero |


### **Dependencias Principales**:
- **react-router-dom** - Enrutamiento de páginas
- **axios** - Cliente HTTP para consumir la API del Backend
- **@tanstack/react-query** - Cache y sincronización de datos server
- **zustand** - Estado UI global (filtros, sidebar, theme)
- **recharts** - Gráficos de métricas (error rate, latencia)
- **lucide-react** - Iconos
- **date-fns** - Formateo de fechas relativas
- **eslint** + **prettier** - Análisis estático y formateo

----

## 📦 Requisitos Previos

- Node.js 18 o superior
- npm (o yarn/pnpm)
- Docker (Opcional, para ejecución en contenedores)
- Acceso a la API del Backend ejecutándose localmente

## 🚀 Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/DevMasters-Aws-Team/Frontend.git
cd Frontend
```

2. Instala las dependencias:
```bash
npm install
```

3. Ejecuta la aplicación en modo desarrollo:
```bash
npm run dev
```

*La aplicación se abrirá por defecto en `http://localhost:3000`.*

---

## ⚙️ Configuración

### Variables de Entorno

La aplicación utiliza variables de entorno (archivo `.env`) para la configuración:

| Variable | Descripción | Valor por Defecto |
|----------|-------------|-------------------|
| `VITE_API_URL` | URL del Backend API | `http://localhost:8000` |
| `VITE_REFRESH_INTERVAL` | Intervalo de refresh de datos (ms) | `5000` |
| `VITE_COGNITO_USER_POOL_ID` | Cognito User Pool ID | — |
| `VITE_COGNITO_APP_CLIENT_ID` | Cognito App Client ID | — |

### Proxy Configuration (vite.config.ts)

```typescript
server: {
  proxy: {
    '/api': 'http://localhost:8000',      // Backend
    '/chaos': 'http://localhost:8000',    // Chaos endpoints
    '/webhook': 'http://localhost:8001',  // Agent webhook
  }
}
```

---

## 🏗️ Funcionalidades Principales

### Dashboard

- **Metricas dinamicas**: Stats calculados desde la API (no hardcodeados)
- **Boton de refresh**: Actualizacion manual de datos
- **Hora en tiempo real**: Reloj que se actualiza cada segundo
- **Agregar microservicios**: Botón "Add Service" para agregar nuevos servicios

### Gestión de Microservicios

- **CRUD completo**: Crear, leer, actualizar, eliminar servicios
- **Validación de endpoints**: Verificar si un endpoint está disponible
- **CloudWatch Log Group**: Configuración opcional para integración AWS
- **Servicios del sistema**: No se pueden eliminar (solo los agregados por usuario)

### Logs Explorer

- **Filtros por nivel**: INFO, WARN, ERROR
- **Filtros por servicio**: Busqueda por nombre
- **Histograma de errores**: Grafico temporal de errores
- **Boton de refresh**: Actualizacion manual

### Alertas

- **Lista de alertas**: Historial de incidentes
- **Boton de refresh**: Actualizacion manual
- **Detalles de severidad**: CRITICAL, HIGH, MEDIUM, LOW

### Administración

- **Configuración del Sistema**: Endpoints, polling, retención, auto-remediación
- **Credenciales AWS**: Toggle Mock/Real, configuración de región

---

## 🏗️ Estructura del Proyecto

```text
Frontend/
├── 📂 .kiro/steering/                # Fase de Setup / SDD
│   ├── global_steering.md            # Convenciones React/TS
│   ├── architecture_specs.md         # Rutas, diagrama componentes
│   ├── components.md                 # Spec de componentes
│   ├── hooks_ui.md                   # Custom Hooks
│   └── mcp.md                        # Integración con backend
│
├── 📂 src/                           # ⚙️ Código Fuente
│   ├── 📂 components/                # Componentes React
│   │   ├── 📂 Dashboard/             # DashboardView, MicroserviceCard
│   │   ├── 📂 Logs/                  # LogsExplorer, LogsHistogram
│   │   ├── 📂 Alerts/                # AlertsView
│   │   ├── 📂 Admin/                 # SystemConfigModal, AWSCredentialsModal, AddServiceModal
│   │   ├── 📂 Layout/                # Header, Sidebar
│   │   ├── 📂 Chat/                  # CarmenChat
│   │   ├── 📂 Login/                 # LoginScreen
│   │   └── 📂 Modals/                # DocModal
│   ├── 📂 hooks/                     # Custom Hooks de React
│   │   ├── useMetrics.ts             # Hook para microservicios
│   │   ├── useCloudWatchLogs.ts      # Hook para logs
│   │   └── useAlerts.ts             # Hook para alertas
│   ├── 📂 services/                  # API services (axios)
│   │   └── cloudwatchService.ts      # Llamadas a la API
│   ├── 📂 stores/                    # Zustand stores
│   │   └── appStore.ts              # Estado UI global
│   ├── 📂 types/                     # TypeScript interfaces
│   │   ├── metrics.ts               # Tipos de microservicios
│   │   └── logs.ts                  # Tipos de logs
│   ├── 📂 utils/                     # Formatters y constantes
│   ├── App.tsx                       # Root component con Router
│   └── main.tsx                      # Entry point
│
├── index.html
├── package.json                      # Dependencies + scripts
├── vite.config.ts                    # Vite config + proxy a backend
├── tailwind.config.js                # TailwindCSS config (dark mode)
├── tsconfig.json
└── Dockerfile                        # Multi-stage build (Vite → Nginx)
```

---

## 📡 Endpoints del Backend (API)

El Frontend consume los siguientes endpoints:

### Microservicios

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/api/services` | GET | Lista todos los microservicios |
| `/api/services` | POST | Agrega un nuevo microservicio |
| `/api/services/validate` | POST | Valida si un endpoint está disponible |
| `/api/services/{name}` | DELETE | Elimina un servicio |

### Logs

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/api/logs` | GET | Consultar logs (con filtros) |
| `/api/logs?level=ERROR` | GET | Filtrar por nivel |
| `/api/logs?service=payment-service` | GET | Filtrar por servicio |

### Alertas

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/api/alerts` | GET | Obtener alertas activas |
| `/api/alerts` | POST | Crear nueva alerta |

### Simulador

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/api/simulator/start` | POST | Iniciar generador de tráfico |
| `/api/simulator/stop` | POST | Detener generador |
| `/api/simulator/generate-burst` | POST | Generar ráfaga de logs |

---

## 🔄 Integracion con Backend y Agent

```text
┌─────────────────────────────────────────────────────────────────┐
│  FLUJO DE INTEGRACION                                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Frontend (localhost:3000)                                       │
│  └── Consulta Backend via API                                   │
│      ├── GET /api/services (lista servicios)                    │
│      ├── POST /api/services (agrega servicio)                   │
│      ├── GET /api/logs (obtiene logs)                           │
│      └── GET /api/alerts (obtiene alertas)                      │
│                                                                  │
│  Frontend → Agent (localhost:8001)                               │
│  └── Via proxy /webhook                                         │
│      └── POST /webhook/chaos (simula fallo)                     │
│                                                                  │
│  Backend (localhost:8000)                                        │
│  └── Genera logs y metricas                                     │
│      └── Envía a CloudWatch (o genera en memoria)               │
│                                                                  │
│  Agent (localhost:8001)                                          │
│  └── Procesa alertas y retorna diagnosticos                    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🧪 Desarrollo y Pruebas

### Comandos manuales:
```bash
# Formatear código
npm run format

# Pasar linter
npm run lint

# Correr tests de UI
npm run test

# Build de produccion
npm run build

# Preview de produccion
npm run preview
```

---

## 🚀 Despliegue (Docker)

El proyecto incluye un `Dockerfile` multietapa (multi-stage) que compila la aplicación con Vite y la sirve usando un servidor Nginx ligero y optimizado para producción.

```bash
# Construir imagen
docker build -t kiro-frontend-ui .

# Ejecutar contenedor
docker run -p 80:80 kiro-frontend-ui
```

---

## 📱 Funcionalidades del UI

### Botones de Actualización

Todas las vistas incluyen botones de refresh para actualización manual:

- **Dashboard**: Botón "Actualizar" con ícono de refresh
- **Logs**: Botón "Actualizar" + selector de rango temporal
- **Alerts**: Botón "Actualizar"

### Hora en Tiempo Real

Todas las vistas muestran la hora actual que se actualiza cada segundo.

### Modal de Agregar Servicio

1. Click en "Add Service" en el Dashboard
2. Ingresar datos del microservicio (nombre, endpoint, URL base)
3. Validar endpoint (opcional)
4. Guardar - el servicio aparece automáticamente en el Dashboard

---

## 👥 Equipo (DevMasters AWS Team)

<table>
<tr>
<td align="center" width="150">
<sub><b>Ashley Zifrikc Villanueva</b></sub><br />
<a href="#"><img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" /></a>
<a href="#"><img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white" /></a>
</td>
<td align="center" width="150">
<sub><b>Julio Vargas</b></sub><br />
<a href="#"><img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" /></a>
<a href="#"><img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white" /></a>
</td>
<td align="center" width="150">
<sub><b>Jennifer Nicole Solis</b></sub><br />
<a href="#"><img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" /></a>
<a href="#"><img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white" /></a>
</td>
<td align="center" width="150">
<sub><b>Juan Aulla Solis</b></sub><br />
<a href="#"><img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" /></a>
<a href="#"><img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white" /></a>
</td>
<td align="center" width="150">
<sub><b>Jesus</b></sub><br />
<a href="#"><img src="https://.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" /></a>
<a href="#"><img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white" /></a>
</td>
</tr>
</table>

---

## 📄 Licencia

Este proyecto es desarrollado para la Hackathon.

---

<div align="center">

**Desarrollado con ❤️ por DevMasters AWS Team**

[![Agent](https://img.shields.io/badge/🔗%20Agent-Repo-blue?style=for-the-badge)](https://github.com/DevMasters-Aws-Team/kiro-sre-Monitor-Agent/)
[![Backend](https://img.shields.io/badge/🔗%20Backend-Repo-green?style=for-the-badge)](https://github.com/DevMasters-Aws-Team/Backend)
[![Frontend](https://img.shields.io/badge/🔗%20Frontend-Repo-61DAFB?style=for-the-badge)](https://github.com/DevMasters-Aws-Team/Frontend)

</div>

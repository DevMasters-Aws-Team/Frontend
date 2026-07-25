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

# Requirements — Kiro SRE Dashboard (Frontend)

## Introduction

El Frontend es el panel de observabilidad en tiempo real del ecosistema Kiro SRE. Muestra el estado de los microservicios de e-commerce, los logs de CloudWatch, las alertas activas, y permite chatear con el Agente Carmen impulsado por Amazon Bedrock. Está desplegado en AWS Amplify.

## Glossary

| Término | Definición |
|---------|-----------|
| Microservice Card | Tarjeta con sparkline, status y métricas de un servicio |
| CarmenChat | Interfaz de chat con el Agente SRE autónomo |
| Sparkline | Gráfico de barras de 12 puntos con historial de tráfico |
| Polling | Consulta periódica cada 5 segundos via React Query |
| Fallback | Datos mock mostrados cuando la API no responde |
| RAG | Retrieval-Augmented Generation — contexto de documentos para Carmen |

## Requirement 1: Dashboard de Microservicios

**User Story:** Como ingeniero SRE, quiero ver el estado de todos los microservicios en tiempo real con una sola mirada.

### Acceptance Criteria

1. THE dashboard SHALL mostrar tarjetas individuales con: título, endpoint, status (ok/warn/down), latencia, requests y sparkline de 12 barras
2. WHEN `status = "down"`, THE tarjeta SHALL mostrar borde rojo y `errorType = "danger"`
3. WHEN `status = "warn"`, THE tarjeta SHALL mostrar borde naranja y `errorType = "warn"`
4. THE dashboard SHALL refrescar automáticamente cada 5 segundos via React Query
5. IF el Backend no responde, THEN THE dashboard SHALL mostrar datos mock sin pantalla en blanco
6. THE usuario SHALL poder agregar nuevos microservicios dinámicamente via modal "Add Service"

## Requirement 2: Logs Explorer

**User Story:** Como ingeniero SRE investigando un incidente, quiero filtrar los logs de CloudWatch para encontrar la causa raíz.

### Acceptance Criteria

1. THE explorador SHALL soportar filtros por nivel (INFO/WARN/ERROR) y por nombre de servicio
2. THE histograma SHALL mostrar la distribución temporal de logs como gráfico de barras
3. IF no hay logs disponibles, THEN THE explorador SHALL mostrar un estado vacío descriptivo
4. THE tabla SHALL mostrar: time, service, method, status code, level, message

## Requirement 3: Chat con Carmen

**User Story:** Como ingeniero SRE, quiero chatear con Carmen en lenguaje natural para consultar el estado del sistema sin conocer los endpoints de la API.

### Acceptance Criteria

1. THE chat SHALL enviar mensajes via POST al endpoint `/chat` del agente (:8001)
2. THE UI SHALL mostrar la fuente de respuesta: `"llm"` (Bedrock activo) o `"fallback"` (LLM no disponible)
3. THE chat SHALL permitir adjuntar documentos (PDF, DOCX) al contexto RAG de Carmen
4. IF el agente no está disponible, THEN THE chat SHALL mostrar un error claro y descriptivo

## Requirement 4: Panel de Alertas

**User Story:** Como equipo de operaciones, quiero ver el historial de alertas e incidentes para hacer seguimiento.

### Acceptance Criteria

1. THE panel SHALL mostrar: id, título, servicio, severidad (CRITICAL/HIGH/MEDIUM/LOW), descripción y timestamp
2. THE severidad SHALL visualizarse con colores: CRITICAL=rojo, HIGH=naranja, MEDIUM=amarillo, LOW=azul
3. THE lista SHALL actualizarse cada 5 segundos automáticamente

## Requirement 5: Autenticación y UX

**User Story:** Como equipo de seguridad, quiero que el dashboard requiera login antes de mostrar datos de producción.

### Acceptance Criteria

1. WHEN el usuario no está autenticado, THE aplicación SHALL mostrar LoginScreen
2. THE estado de autenticación SHALL persistir en Zustand store durante la sesión
3. THE sidebar SHALL ser colapsable para maximizar el área de visualización

## Correctness Properties

- **P1 (Resilience):** El dashboard NUNCA muestra pantalla en blanco — siempre hay fallback de datos mock
- **P2 (Type safety):** Todo dato de la API tiene type annotations TypeScript estrictas
- **P3 (Refresh deduplication):** El polling de 5s no acumula requests — React Query deduplica
- **P4 (Chat integrity):** Los mensajes de chat mantienen historial durante la sesión activa

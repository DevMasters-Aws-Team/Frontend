import api from './api';
import { Microservice, DashboardMetricsSummary } from '../types/metrics';
import { CloudWatchLogEntry } from '../types/logs';
import { AlertIncident } from '../types/alerts';

export const INITIAL_16_MICROSERVICES: Microservice[] = [
  { title: "Login & Autenticación", name: "login-service", endpoint: "/api/v1/auth/login", status: "ok", reqs: "12.4k", latency: "45 ms", bars: [14, 18, 32, 24, 16, 8, 14, 8, 10, 8, 5, 2], errorType: "none" },
  { title: "Biometría & Verificación", name: "biometric-service", endpoint: "/api/v1/biometric/verify", status: "warn", reqs: "8.1k", latency: "520 ms", bars: [10, 12, 18, 22, 28, 16, 20, 14, 12, 10, 8, 4], errorType: "warn" },
  { title: "Catálogo de Productos", name: "product-service", endpoint: "/api/v1/products", status: "ok", reqs: "15.2k", latency: "65 ms", bars: [20, 24, 28, 34, 30, 22, 18, 16, 12, 10, 8, 5], errorType: "none" },
  { title: "Control de Inventario", name: "inventory-service", endpoint: "/api/v1/inventory/reserve", status: "ok", reqs: "6.8k", latency: "80 ms", bars: [8, 12, 15, 18, 14, 10, 8, 12, 9, 6, 4, 2], errorType: "none" },
  { title: "Validación de Dirección", name: "address-validation-service", endpoint: "/api/v1/address/validate", status: "ok", reqs: "4.2k", latency: "110 ms", bars: [6, 8, 10, 14, 12, 8, 6, 8, 5, 4, 3, 2], errorType: "none" },
  { title: "Procesador de Compras", name: "purchase-service", endpoint: "/api/v1/purchase/checkout", status: "ok", reqs: "5.5k", latency: "135 ms", bars: [10, 12, 16, 20, 18, 12, 10, 8, 7, 5, 4, 2], errorType: "none" },
  { title: "Procesador de Ventas", name: "sales-service", endpoint: "/api/v1/sales/pay", status: "down", reqs: "3.1k", latency: "3400 ms", bars: [12, 14, 22, 35, 30, 28, 24, 20, 18, 15, 12, 8], errorType: "danger" },
  { title: "Notificaciones por Email", name: "email-service", endpoint: "/api/v1/notifications/email", status: "ok", reqs: "2.9k", latency: "90 ms", bars: [5, 6, 8, 10, 9, 7, 5, 4, 4, 3, 2, 1], errorType: "none" },
  { title: "Carrito de Compras", name: "cart-service", endpoint: "/api/v1/cart/items", status: "ok", reqs: "7.4k", latency: "50 ms", bars: [12, 15, 20, 22, 18, 14, 12, 10, 8, 6, 4, 2], errorType: "none" },
  { title: "Buscador de Productos", name: "search-service", endpoint: "/api/v1/search/query", status: "ok", reqs: "9.3k", latency: "140 ms", bars: [15, 18, 24, 28, 22, 18, 15, 12, 10, 8, 5, 3], errorType: "none" },
  { title: "Motor de Recomendaciones", name: "recommendation-service", endpoint: "/api/v1/recommendations", status: "ok", reqs: "3.8k", latency: "95 ms", bars: [6, 8, 10, 12, 10, 8, 6, 5, 4, 3, 2, 1], errorType: "none" },
  { title: "Facturación & Invoices", name: "billing-service", endpoint: "/api/v1/billing/invoices", status: "ok", reqs: "2.1k", latency: "115 ms", bars: [4, 5, 7, 8, 6, 5, 4, 3, 3, 2, 1, 1], errorType: "none" },
  { title: "Auditoría & Trazabilidad", name: "audit-service", endpoint: "/api/v1/audit/logs", status: "ok", reqs: "11.0k", latency: "40 ms", bars: [18, 20, 25, 30, 26, 20, 16, 14, 12, 10, 7, 4], errorType: "none" },
  { title: "API Gateway Principal", name: "api-gateway", endpoint: "/api/v1/gateway/route", status: "ok", reqs: "60.9k", latency: "15 ms", bars: [30, 34, 38, 42, 36, 30, 25, 22, 18, 15, 12, 8], errorType: "none" },
  { title: "Generador de Reportes", name: "reporting-service", endpoint: "/api/v1/reports/summary", status: "ok", reqs: "1.2k", latency: "210 ms", bars: [2, 3, 5, 6, 4, 3, 2, 2, 1, 1, 1, 1], errorType: "none" },
  { title: "Colector CloudWatch Logs", name: "cloudwatch-collector-service", endpoint: "/api/v1/cloudwatch/ingest", status: "ok", reqs: "18.4k", latency: "25 ms", bars: [22, 26, 30, 36, 32, 24, 20, 18, 15, 12, 9, 6], errorType: "none" }
];

export const INITIAL_CLOUDWATCH_LOGS: CloudWatchLogEntry[] = [
  { time: "16:58:12", service: "sales-service", method: "POST", status: 500, level: "ERROR", msg: "DatabaseTimeoutError: Failed to acquire DynamoDB connection after 3000ms" },
  { time: "16:57:45", service: "biometric-service", method: "POST", status: 200, level: "WARN", msg: "RENIEC API response delayed: 520ms latency detected" },
  { time: "16:56:02", service: "login-service", method: "POST", status: 200, level: "INFO", msg: "User authentication token generated for DNI 77889900" },
  { time: "16:54:10", service: "sales-service", method: "POST", status: 500, level: "ERROR", msg: "HTTP 500 ConnectionTimeout on POST /api/v1/sales/pay" },
  { time: "16:52:30", service: "purchase-service", method: "POST", status: 200, level: "INFO", msg: "Checkout order #chk-9901 processed successfully" },
  { time: "16:50:18", service: "inventory-service", method: "PUT", status: 200, level: "INFO", msg: "Stock reserved for product prod-101" },
  { time: "16:48:55", service: "sales-service", method: "POST", status: 503, level: "ERROR", msg: "DatabaseTimeoutError: Pool exhausted (Active connections: 100/100)" },
  { time: "16:45:00", service: "api-gateway", method: "GET", status: 200, level: "INFO", msg: "Route /api/v1/sales/pay forwarded to sales-service" },
  { time: "16:40:12", service: "email-service", method: "POST", status: 200, level: "INFO", msg: "Notification email dispatched to user" },
  { time: "16:35:40", service: "auth-service", method: "GET", status: 400, level: "WARN", msg: "Invalid JWT signature received from client" }
];

export const INITIAL_ALERTS: AlertIncident[] = [
  {
    id: "alt-01",
    title: "Incidencia Crítica: Ventas (sales-service)",
    service: "sales-service",
    severity: "CRITICAL",
    description: "Timeout de conexión DB en DynamoDB. Error HTTP 500 recurrente en registros de transacciones.",
    timestamp: "Hace 10m"
  }
];

export const fetchMicroservices = async (): Promise<Microservice[]> => {
  try {
    const res = await api.get('/api/services');
    return res.data;
  } catch (err) {
    return INITIAL_16_MICROSERVICES;
  }
};

export const fetchLogs = async (): Promise<CloudWatchLogEntry[]> => {
  try {
    const res = await api.get('/api/logs');
    return res.data;
  } catch (err) {
    return INITIAL_CLOUDWATCH_LOGS;
  }
};

export const fetchAlerts = async (): Promise<AlertIncident[]> => {
  try {
    const res = await api.get('/api/alerts');
    return res.data;
  } catch (err) {
    return INITIAL_ALERTS;
  }
};

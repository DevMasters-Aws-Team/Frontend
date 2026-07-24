export type ServiceStatus = 'ok' | 'warn' | 'down';
export type ErrorType = 'none' | 'warn' | 'danger';

export interface Microservice {
  title: string;
  name: string;
  endpoint: string;
  status: ServiceStatus;
  reqs: string;
  latency: string;
  bars: number[];
  errorType: ErrorType;
}

export interface DashboardMetricsSummary {
  totalRequests: string;
  successRate2xx: string;
  errorRate4xx: string;
  errorRate5xx: string;
  uptimeGlobal: string;
  activeServicesCount: string;
}

export type TimePeriodOption = '1h' | '2h' | '3h' | '4h' | '1w' | '2w' | '3w' | 'custom';

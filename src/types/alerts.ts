export type AlertSeverity = 'CRITICAL' | 'WARNING' | 'INFO';

export interface AlertIncident {
  id: string;
  title: string;
  service: string;
  severity: AlertSeverity;
  description: string;
  timestamp: string;
}

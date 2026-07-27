export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
export type LogLevel = 'INFO' | 'WARN' | 'ERROR';

export interface CloudWatchLogEntry {
  time: string;
  timestamp?: string;
  service: string;
  method: HttpMethod;
  status: number;
  level: LogLevel;
  msg: string;
}

export interface HistogramBin {
  id: number;
  heightPct: number;
  count: number;
  isError: boolean;
}

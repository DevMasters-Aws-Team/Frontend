import React, { useMemo, useState } from 'react';
import { CloudWatchLogEntry } from '../../types/logs';

interface LogsHistogramProps {
  logs: CloudWatchLogEntry[];
  timeRange?: string;
}

const MICROSERVICES = [
  'login-service',
  'biometric-service',
  'product-service',
  'inventory-service',
  'address-validation-service',
  'purchase-service',
  'sales-service',
  'email-service'
];

export const SERVICE_COLORS: Record<string, string> = {
  'login-service': '#A855F7',               // Morado
  'biometric-service': '#3B82F6',           // Azul
  'product-service': '#10B981',             // Verde
  'inventory-service': '#14B8A6',           // Turquesa
  'address-validation-service': '#F59E0B',  // Naranja
  'purchase-service': '#EC4899',            // Rosado
  'sales-service': '#06B6D4',               // Cyan
  'email-service': '#84CC16',               // Lima
  'unknown': '#6B7280'                      // Gris
};

export const LogsHistogram: React.FC<LogsHistogramProps> = ({ logs, timeRange = '1h' }) => {
  const [hoveredInterval, setHoveredInterval] = useState<any>(null);

  // Calculate actual stats from logs
  const stats = useMemo(() => {
    const total = logs.length;
    const errors = logs.filter(l => l.level === 'ERROR').length;
    const warns = logs.filter(l => l.level === 'WARN').length;
    const successes = logs.filter(l => l.level === 'INFO').length;

    // Group by time intervals (5 min buckets) based on actual log data range
    const now = new Date();
    const intervals: {
      time: string;
      count: number;
      errors: number;
      breakdown: Record<string, { count: number; errors: number }>;
    }[] = [];

    // Parse all log times using the ISO timestamp field (already in UTC, browser converts correctly)
    const logTimes: { date: Date; log: typeof logs[0] }[] = [];
    logs.forEach(log => {
      try {
        let logTime: Date | null = null;
        
        // Prefer ISO timestamp (already handles timezone correctly)
        if (log.timestamp) {
          logTime = new Date(log.timestamp);
        } else if (log.time) {
          // Fallback: time is HH:MM:SS (assume UTC today)
          const parts = log.time.split(':');
          if (parts.length < 3) return;
          const now = new Date();
          logTime = new Date(Date.UTC(
            now.getUTCFullYear(),
            now.getUTCMonth(),
            now.getUTCDate(),
            parseInt(parts[0], 10),
            parseInt(parts[1], 10),
            parseInt(parts[2], 10)
          ));
          // If that time is in the future, it's from yesterday
          if (logTime > now) {
            logTime = new Date(logTime.getTime() - 24 * 60 * 60 * 1000);
          }
        }
        
        if (logTime && !isNaN(logTime.getTime())) {
          logTimes.push({ date: logTime, log });
        }
      } catch { /* skip unparseable */ }
    });

    // Use the full time range window — always distribute bars across entire selected range
    const rangeEnd = now;
    let rangeStart: Date;
    
    switch (timeRange) {
      case '30m': rangeStart = new Date(now.getTime() - 30 * 60 * 1000); break;
      case '1h': rangeStart = new Date(now.getTime() - 60 * 60 * 1000); break;
      case '3h': rangeStart = new Date(now.getTime() - 3 * 60 * 60 * 1000); break;
      case '24h': rangeStart = new Date(now.getTime() - 24 * 60 * 60 * 1000); break;
      case '7d': rangeStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000); break;
      default: rangeStart = new Date(now.getTime() - 60 * 60 * 1000); break;
    }

    const intervalMs = (rangeEnd.getTime() - rangeStart.getTime()) / 12;

    for (let i = 0; i < 12; i++) {
      const intervalStart = new Date(rangeStart.getTime() + i * intervalMs);
      const intervalEnd = new Date(rangeStart.getTime() + (i + 1) * intervalMs);

      const logsInInterval = logTimes.filter(lt => lt.date >= intervalStart && lt.date < intervalEnd);

      const servicesBreakdown: Record<string, { count: number; errors: number }> = {};
      MICROSERVICES.forEach(s => { servicesBreakdown[s] = { count: 0, errors: 0 }; });
      servicesBreakdown['unknown'] = { count: 0, errors: 0 };

      logsInInterval.forEach(({ log }) => {
        const srv = log.service || 'unknown';
        if (!servicesBreakdown[srv]) servicesBreakdown[srv] = { count: 0, errors: 0 };
        servicesBreakdown[srv].count += 1;
        if (log.level === 'ERROR') servicesBreakdown[srv].errors += 1;
      });

      intervals.push({
        time: intervalStart.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' }),
        count: logsInInterval.length,
        errors: logsInInterval.filter(({ log }) => log.level === 'ERROR').length,
        breakdown: servicesBreakdown,
      });
    }

    return { total, errors, warns, successes, intervals };
  }, [logs]);

  // Get current time
  const currentTime = new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });

  // Calculate max for scaling bars
  const maxCount = Math.max(...stats.intervals.map(i => i.count), 1);

  return (
    <div className="glass-card p-4 space-y-3.5 relative">
      {/* Floating Tooltip Premium */}
      {hoveredInterval && (
        <div className="absolute top-12 left-1/2 transform -translate-x-1/2 bg-[#090A10]/95 backdrop-blur-md border border-kiro-purple/45 rounded-xl p-3.5 text-xs shadow-2xl z-50 flex flex-col gap-2 min-w-[290px] animate-fade-in text-white transition-all">
          <div className="flex justify-between items-center border-b border-kiro-border/40 pb-1.5">
            <div>
              <p className="text-[9px] text-kiro-muted uppercase tracking-wider font-bold">Rango de Tiempo</p>
              <p className="text-white font-bold font-mono text-[11px]">{hoveredInterval.time}</p>
            </div>
            <div className="text-right">
              <p className="text-[9px] text-kiro-muted uppercase tracking-wider font-bold">Tráfico Total</p>
              <p className="text-kiro-purple font-bold text-[11px]">{hoveredInterval.count} reqs</p>
            </div>
          </div>
          
          <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
            <p className="text-[9px] text-kiro-muted uppercase tracking-wider font-bold mb-1">Distribución por Servicio:</p>
            {Object.entries(hoveredInterval.breakdown as Record<string, { count: number; errors: number }>).map(([srv, srvData]) => {
              if (srvData.count === 0) return null;
              const color = SERVICE_COLORS[srv] || SERVICE_COLORS['unknown'];
              return (
                <div key={srv} className="flex justify-between items-center text-[10px] font-mono py-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                    <span className="text-gray-200">{srv}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-white/80">{srvData.count} reqs</span>
                    {srvData.errors > 0 && (
                      <span className="text-kiro-danger font-bold text-[9px] bg-kiro-danger/15 px-1.5 py-0.2 rounded">
                        {srvData.errors} err
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex justify-between items-center text-xs">
        <div className="flex items-center gap-4">
          <span className="font-bold text-white">{stats.total.toLocaleString()} registros encontrados</span>
          <div className="flex items-center gap-2 text-[10px]">
            <span className="text-kiro-success">✓ {stats.successes} OK</span>
            <span className="text-kiro-warning">⚠ {stats.warns} WARN</span>
            <span className="text-kiro-danger">✗ {stats.errors} ERROR</span>
          </div>
        </div>
        <span className="text-kiro-muted text-[11px]">Última {timeRange === '30m' ? '30 min' : timeRange === '1h' ? '1 hora' : timeRange === '3h' ? '3 horas' : timeRange === '24h' ? '24 horas' : '7 días'} (Intervalos de 5 min) • Ahora: {currentTime}</span>
      </div>

      {/* Stacked Segmented Bars Graph */}
      <div className="h-24 w-full flex items-end gap-1.5 pt-2 pb-1 px-1 border-b border-kiro-border">
        {stats.intervals.map((interval, idx) => {
          const heightPct = maxCount > 0 ? (interval.count / maxCount) * 100 : 0;

          return (
            <div
              key={idx}
              className="flex-1 flex flex-col-reverse justify-start rounded-t overflow-hidden cursor-pointer transition-all hover:opacity-90 bg-kiro-border/10"
              style={{ height: `${Math.max(heightPct, 5)}%` }}
              onMouseEnter={() => setHoveredInterval(interval)}
              onMouseLeave={() => setHoveredInterval(null)}
            >
              {interval.count > 0 ? (
                Object.entries(interval.breakdown).map(([srv, srvData]) => {
                  if (srvData.count === 0) return null;
                  const segmentHeightPct = (srvData.count / interval.count) * 100;
                  const color = SERVICE_COLORS[srv] || SERVICE_COLORS['unknown'];
                  return (
                    <div
                      key={srv}
                      className="w-full transition-all"
                      style={{
                        height: `${segmentHeightPct}%`,
                        backgroundColor: color,
                      }}
                      title={`${srv}: ${srvData.count} logs`}
                    />
                  );
                })
              ) : (
                // Indicador de barra vacía
                <div className="w-full h-[2px] bg-kiro-purple/10 rounded-t" />
              )}
            </div>
          );
        })}
      </div>

      <div className="flex justify-between text-[10px] text-kiro-muted pt-1">
        <span>{stats.intervals[0]?.time || '--:--'}</span>
        <span>{stats.intervals[3]?.time || '--:--'}</span>
        <span>{stats.intervals[6]?.time || '--:--'}</span>
        <span>{stats.intervals[9]?.time || '--:--'}</span>
        <span>{currentTime} (Ahora)</span>
      </div>

      {/* Legend de Microservicios (Estilo New Relic) */}
      <div className="flex flex-wrap gap-x-4 gap-y-2 justify-center pt-2.5 text-[10px] text-kiro-muted border-t border-kiro-border/20">
        {Object.entries(SERVICE_COLORS).map(([srv, color]) => {
          if (srv === 'unknown') return null;
          return (
            <div key={srv} className="flex items-center gap-1.5 hover:text-white transition-colors cursor-default">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
              <span className="font-mono text-white/80">{srv}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

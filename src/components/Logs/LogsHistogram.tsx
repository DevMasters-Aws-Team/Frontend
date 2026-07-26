import React, { useMemo } from 'react';
import { CloudWatchLogEntry } from '../../types/logs';

interface LogsHistogramProps {
  logs: CloudWatchLogEntry[];
}

export const LogsHistogram: React.FC<LogsHistogramProps> = ({ logs }) => {
  // Calculate actual stats from logs
  const stats = useMemo(() => {
    const total = logs.length;
    const errors = logs.filter(l => l.level === 'ERROR').length;
    const warns = logs.filter(l => l.level === 'WARN').length;
    const successes = logs.filter(l => l.level === 'INFO').length;

    // Group by time intervals (5 min buckets)
    const now = new Date();
    const intervals: { time: string; count: number; errors: number }[] = [];

    for (let i = 11; i >= 0; i--) {
      const intervalStart = new Date(now.getTime() - i * 5 * 60 * 1000);
      const intervalEnd = new Date(now.getTime() - (i - 1) * 5 * 60 * 1000);

      const logsInInterval = logs.filter(log => {
        try {
          const logTime = new Date(log.timestamp || log.time);
          return logTime >= intervalStart && logTime < intervalEnd;
        } catch {
          return false;
        }
      });

      intervals.push({
        time: intervalStart.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' }),
        count: logsInInterval.length,
        errors: logsInInterval.filter(l => l.level === 'ERROR').length,
      });
    }

    return { total, errors, warns, successes, intervals };
  }, [logs]);

  // Get current time
  const currentTime = new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });

  // Calculate max for scaling bars
  const maxCount = Math.max(...stats.intervals.map(i => i.count), 1);

  return (
    <div className="glass-card p-4 space-y-2">
      <div className="flex justify-between items-center text-xs">
        <div className="flex items-center gap-4">
          <span className="font-bold text-white">{stats.total.toLocaleString()} registros encontrados</span>
          <div className="flex items-center gap-2 text-[10px]">
            <span className="text-kiro-success">✓ {stats.successes} OK</span>
            <span className="text-kiro-warning">⚠ {stats.warns} WARN</span>
            <span className="text-kiro-danger">✗ {stats.errors} ERROR</span>
          </div>
        </div>
        <span className="text-kiro-muted text-[11px]">Última 1 hora (intervalos de 5 min) • Ahora: {currentTime}</span>
      </div>

      <div className="h-24 w-full flex items-end gap-1.5 pt-2 pb-1 px-1 border-b border-kiro-border">
        {stats.intervals.map((interval, idx) => {
          const heightPct = maxCount > 0 ? (interval.count / maxCount) * 100 : 0;
          const hasErrors = interval.errors > 0;

          return (
            <div
              key={idx}
              className={`flex-1 ${hasErrors ? 'bg-kiro-danger' : 'bg-kiro-purple/60'} rounded-t bar-item cursor-pointer transition-all hover:opacity-80`}
              style={{ height: `${Math.max(heightPct, 5)}%` }}
              title={`${interval.time}: ${interval.count} registros (${interval.errors} errores)`}
            />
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
    </div>
  );
};

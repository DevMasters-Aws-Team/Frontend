import React from 'react';

export const LogsHistogram: React.FC = () => {
  const bars = Array.from({ length: 28 }, (_, i) => {
    const heightPct = Math.floor(Math.sin(i * 0.4) * 35 + 50);
    const isError = i === 18 || i === 24;
    return { id: i, heightPct, isError };
  });

  return (
    <div className="glass-card p-4 space-y-2">
      <div className="flex justify-between items-center text-xs">
        <span className="font-bold text-white">1,248 registros encontrados</span>
        <span className="text-kiro-muted text-[11px]">Última 1 hora (intervalos de 5 minutos)</span>
      </div>

      <div className="h-24 w-full flex items-end gap-1.5 pt-2 pb-1 px-1 border-b border-kiro-border">
        {bars.map((b) => (
          <div 
            key={b.id}
            className={`flex-1 ${b.isError ? 'bg-kiro-danger' : 'bg-kiro-purple/60'} rounded-t bar-item cursor-pointer`}
            style={{ height: `${b.heightPct}%` }}
            title={`Intervalo ${b.id}: ${b.heightPct * 12} registros`}
          />
        ))}
      </div>

      <div className="flex justify-between text-[10px] text-kiro-muted pt-1">
        <span>16:00</span>
        <span>16:15</span>
        <span>16:30</span>
        <span>16:45</span>
        <span>17:00 (Ahora)</span>
      </div>
    </div>
  );
};

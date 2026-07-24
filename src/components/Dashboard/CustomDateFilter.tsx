import React from 'react';
import { Calendar } from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import { TimePeriodOption } from '../../types/metrics';

export const CustomDateFilter: React.FC = () => {
  const { dashboardTimeFilter, setDashboardTimeFilter, customDateRange, setCustomDateRange } = useAppStore();

  const handlePeriodClick = (opt: TimePeriodOption) => {
    setDashboardTimeFilter(opt);
  };

  return (
    <div className="glass-card p-3 flex flex-wrap items-center justify-between gap-3 border border-kiro-border">
      
      <div className="flex items-center space-x-2">
        <Calendar className="h-4 w-4 text-kiro-purple" />
        <span className="text-xs font-bold text-white">Filtrado Temporal de Métricas:</span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {(['1h', '2h', '3h', '4h', '1w', '2w', '3w'] as TimePeriodOption[]).map((period) => {
          const isActive = dashboardTimeFilter === period;
          let label = `Hace ${period.replace('h', ' hrs').replace('w', ' sem')}`;
          if (period === '1h') label = 'Hace 1 hr';
          if (period === '1w') label = 'Hace 1 sem';

          return (
            <button
              key={period}
              onClick={() => handlePeriodClick(period)}
              className={`px-3 py-1 rounded-xl text-xs font-medium transition-all ${
                isActive 
                  ? 'bg-kiro-purple text-white font-bold shadow-md' 
                  : 'bg-black/50 text-kiro-muted hover:bg-kiro-hover hover:text-white border border-kiro-border'
              }`}
            >
              {label}
            </button>
          );
        })}

        <button
          onClick={() => handlePeriodClick('custom')}
          className={`px-3 py-1 rounded-xl text-xs font-medium transition-all ${
            dashboardTimeFilter === 'custom' 
              ? 'bg-kiro-purple text-white font-bold shadow-md' 
              : 'bg-black/50 text-kiro-muted hover:bg-kiro-hover hover:text-white border border-kiro-border'
          }`}
        >
          Rango Personalizado
        </button>
      </div>

      {dashboardTimeFilter === 'custom' && (
        <div className="flex items-center space-x-2 bg-black/60 p-1.5 rounded-xl border border-kiro-purple/50">
          <span className="text-[10px] text-kiro-muted font-mono">Desde:</span>
          <input 
            type="date" 
            value={customDateRange.from}
            onChange={(e) => setCustomDateRange(e.target.value, customDateRange.to)}
            className="bg-kiro-card border border-kiro-border rounded px-2 py-0.5 text-[11px] text-white focus:outline-none"
          />
          <span className="text-[10px] text-kiro-muted font-mono">Hasta:</span>
          <input 
            type="date" 
            value={customDateRange.to}
            onChange={(e) => setCustomDateRange(customDateRange.from, e.target.value)}
            className="bg-kiro-card border border-kiro-border rounded px-2 py-0.5 text-[11px] text-white focus:outline-none"
          />
        </div>
      )}

    </div>
  );
};

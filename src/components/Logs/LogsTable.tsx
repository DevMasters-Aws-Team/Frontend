import React from 'react';
import { CloudWatchLogEntry } from '../../types/logs';
import { useAppStore } from '../../stores/appStore';

interface LogsTableProps {
  logs: CloudWatchLogEntry[];
}

export const LogsTable: React.FC<LogsTableProps> = ({ logs }) => {
  const { switchView } = useAppStore();

  return (
    <div className="glass-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-black/50 border-b border-kiro-border text-kiro-muted uppercase text-[10px] tracking-wider">
            <tr>
              <th className="p-3">Marca de Tiempo</th>
              <th className="p-3">Microservicio</th>
              <th className="p-3">Método</th>
              <th className="p-3">Estado (Status)</th>
              <th className="p-3">Nivel</th>
              <th className="p-3">Mensaje de Log / Excepción</th>
              <th className="p-3 text-right">Acción</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-kiro-border/40 font-mono text-[11px]">
            {logs.map((item, idx) => {
              let levelBadge = 'text-kiro-success bg-kiro-success/10';
              if (item.level === 'ERROR') levelBadge = 'text-kiro-danger bg-kiro-danger/10 font-bold';
              if (item.level === 'WARN') levelBadge = 'text-kiro-warning bg-kiro-warning/10';

              let methodBadge = 'bg-kiro-cyan/20 text-kiro-cyan';
              if (item.method === 'POST') methodBadge = 'bg-kiro-purple/20 text-kiro-purple font-bold';
              if (item.method === 'PUT') methodBadge = 'bg-kiro-warning/20 text-kiro-warning';

              let statusBadge = 'bg-kiro-success/20 text-kiro-success';
              if (item.status >= 500) statusBadge = 'bg-kiro-danger/25 text-kiro-danger font-bold border border-kiro-danger/40';
              else if (item.status >= 400) statusBadge = 'bg-kiro-warning/20 text-kiro-warning font-bold';

              return (
                <tr key={idx} className="hover:bg-kiro-hover/50 transition-colors">
                  <td className="p-3 text-kiro-muted whitespace-nowrap">
                    {(() => {
                      try {
                        const date = item.timestamp ? new Date(item.timestamp) : null;
                        return (!date || isNaN(date.getTime()))
                          ? item.time
                          : date.toLocaleTimeString('es-PE', { hour12: false });
                      } catch {
                        return item.time;
                      }
                    })()}
                  </td>
                  <td className="p-3 font-bold text-white whitespace-nowrap">{item.service}</td>
                  <td className="p-3 whitespace-nowrap"><span className={`px-2 py-0.5 rounded text-[10px] font-mono ${methodBadge}`}>{item.method}</span></td>
                  <td className="p-3 whitespace-nowrap"><span className={`px-2 py-0.5 rounded text-[10px] font-mono ${statusBadge}`}>{item.status}</span></td>
                  <td className="p-3 whitespace-nowrap"><span className={`px-2 py-0.5 rounded text-[10px] ${levelBadge}`}>{item.level}</span></td>
                  <td className="p-3 text-gray-300 truncate max-w-xs" title={item.msg}>{item.msg}</td>
                  <td className="p-3 text-right whitespace-nowrap">
                    <button 
                      onClick={() => switchView('chat')} 
                      className="text-kiro-purple hover:underline font-semibold text-[11px]"
                    >
                      Consultar a Carmen
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

import React from 'react';
import { useAlerts } from '../../hooks/useMetrics';
import { useAppStore } from '../../stores/appStore';
import { AlertTriangle, ShieldAlert } from 'lucide-react';

export const AlertsView: React.FC = () => {
  const { alerts } = useAlerts();
  const { switchView } = useAppStore();

  return (
    <main className="flex-1 overflow-y-auto p-6 max-w-5xl mx-auto w-full space-y-6">
      
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <AlertTriangle className="h-6 w-6 text-kiro-danger" />
            <span>Alertas de Incidencias Registradas</span>
          </h2>
          <p className="text-xs text-kiro-muted">Registro en tiempo real de alarmas de CloudWatch & EventBridge.</p>
        </div>
      </div>

      <div className="space-y-4">
        {alerts.map((item) => (
          <div key={item.id} className="glass-card p-5 border-kiro-danger/60 bg-kiro-danger/5 space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-2">
                <ShieldAlert className="h-5 w-5 text-kiro-danger shrink-0" />
                <h3 className="text-sm font-bold text-white">{item.title}</h3>
              </div>
              <span className="bg-kiro-danger/20 text-kiro-danger text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-kiro-danger/40">
                CRITICAL
              </span>
            </div>

            <p className="text-xs text-gray-300">{item.description}</p>

            <div className="flex items-center justify-between pt-2 border-t border-kiro-border/60 text-xs">
              <span className="text-kiro-muted font-mono text-[11px]">{item.timestamp} • Microservicio: <strong className="text-white">{item.service}</strong></span>
              <button 
                onClick={() => switchView('chat')} 
                className="purple-btn px-4 py-1.5 text-xs font-bold"
              >
                Diagnosticar con Carmen
              </button>
            </div>
          </div>
        ))}
      </div>

    </main>
  );
};

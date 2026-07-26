import React, { useState, useEffect, useRef } from 'react';
import { useAlerts } from '../../hooks/useMetrics';
import { useAppStore } from '../../stores/appStore';
import { useNotificationSound } from '../../hooks/useNotificationSound';
import { AlertTriangle, ShieldAlert, RefreshCw } from 'lucide-react';

export const AlertsView: React.FC = () => {
  const { alerts, isLoading, refetch } = useAlerts();
  const { switchView, addNotification } = useAppStore();
  const [currentTime, setCurrentTime] = useState(new Date());
  const { playSound } = useNotificationSound();
  const prevAlertsCountRef = useRef<number>(0);
  const hasPlayedRef = useRef<boolean>(false);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Play sound and show notification when new alerts arrive
  useEffect(() => {
    if (alerts.length > 0 && alerts.length > prevAlertsCountRef.current && !hasPlayedRef.current) {
      playSound('alert', 0.6);
      
      // Show notification for the latest alert
      const latestAlert = alerts[0];
      if (latestAlert) {
        addNotification({
          type: 'error',
          title: latestAlert.title,
          message: latestAlert.description,
        });
      }
      
      hasPlayedRef.current = true;
    }
    prevAlertsCountRef.current = alerts.length;
  }, [alerts, playSound, addNotification]);

  // Reset play flag when alerts decrease (e.g., after refresh)
  useEffect(() => {
    if (alerts.length === 0) {
      hasPlayedRef.current = false;
    }
  }, [alerts.length]);

  const handleRefresh = async () => {
    await refetch();
  };

  return (
    <main className="flex-1 overflow-y-auto p-6 max-w-5xl mx-auto w-full space-y-6">

      {/* Header with refresh button */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <AlertTriangle className="h-6 w-6 text-kiro-danger" />
            <span>Alertas de Incidencias Registradas</span>
          </h2>
          <p className="text-xs text-kiro-muted">
            Registro en tiempo real de alarmas de CloudWatch & EventBridge •
            <span className="text-kiro-purple ml-1">{currentTime.toLocaleTimeString('es-PE')}</span>
          </p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={isLoading}
          className="flex items-center gap-2 bg-kiro-purple/20 hover:bg-kiro-purple/30 text-kiro-purple px-4 py-2 rounded-xl text-xs font-bold transition-all disabled:opacity-50"
        >
          <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          Actualizar
        </button>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {alerts.map((item) => (
          <div key={item.id} className="glass-card p-5 border-kiro-danger/60 bg-kiro-danger/5 space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-2">
                <ShieldAlert className="h-5 w-5 text-kiro-danger shrink-0" />
                <h3 className="text-sm font-bold text-white">{item.title}</h3>
              </div>
              <span className="bg-kiro-danger/20 text-kiro-danger text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-kiro-danger/40">
                {item.severity}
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

        {alerts.length === 0 && !isLoading && (
          <div className="text-center py-8 text-kiro-muted">
            No hay alertas registradas en este momento.
          </div>
        )}
      </div>
    </main>
  );
};

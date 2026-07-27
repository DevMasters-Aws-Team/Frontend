import React, { useState, useMemo } from 'react';
import { Microservice } from '../../types/metrics';
import { useAppStore } from '../../stores/appStore';

interface MicroserviceCardProps {
  service: Microservice;
}

const SERVICE_ENDPOINTS: Record<string, string[]> = {
  'login-service': ['/api/v1/auth/login', '/api/v1/auth/logout', '/api/v1/auth/refresh'],
  'biometric-service': ['/api/v1/biometric/verify', '/api/v1/biometric/enroll', '/api/v1/biometric/delete'],
  'product-service': ['/api/v1/products', '/api/v1/products/search', '/api/v1/products/details'],
  'inventory-service': ['/api/v1/inventory/reserve', '/api/v1/inventory/stock', '/api/v1/inventory/release'],
  'address-validation-service': ['/api/v1/address/validate', '/api/v1/address/lookup'],
  'purchase-service': ['/api/v1/purchase/checkout', '/api/v1/purchase/cart', '/api/v1/purchase/coupon'],
  'sales-service': ['/api/v1/sales/pay', '/api/v1/sales/invoice', '/api/v1/sales/refund'],
  'email-service': ['/api/v1/notifications/email', '/api/v1/notifications/sms']
};

export const MicroserviceCard: React.FC<MicroserviceCardProps> = ({ service }) => {
  const { switchView, setSelectedServiceLogFilter } = useAppStore();

  const endpoints = SERVICE_ENDPOINTS[service.name] || [service.endpoint];
  
  // Estados interactivos locales dentro de la tarjeta
  const [selectedEndpoint, setSelectedEndpoint] = useState(endpoints[0]);
  const [statusFilter, setStatusFilter] = useState<'all' | '200' | '400' | '500'>('all');

  let cardBorder = 'border-kiro-border';
  let badgeColor = 'bg-kiro-success/20 text-kiro-success';
  let statusText = '🟢 OK';

  if (service.status === 'warn') {
    cardBorder = 'border-kiro-warning/50';
    badgeColor = 'bg-kiro-warning/20 text-kiro-warning';
    statusText = '⚠️ Latencia Alta';
  } else if (service.status === 'down') {
    cardBorder = 'border-kiro-danger/60 bg-kiro-danger/5';
    badgeColor = 'bg-kiro-danger/20 text-kiro-danger font-bold';
    statusText = '🔴 ERROR 500';
  }

  const handleDeepDiveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Navegación explícita solo al hacer click en el enlace inferior
    setSelectedServiceLogFilter(service.name);
    switchView('logs');
  };

  // Calcular marcas de tiempo reales dinámicas para el eje X de la minigráfica
  const now = new Date();
  const timeEnd = now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
  const timeMid = new Date(now.getTime() - 30 * 60 * 1000).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
  const timeStart = new Date(now.getTime() - 60 * 60 * 1000).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });

  // Computar barras dinámicamente basadas en el endpoint y estado seleccionado
  const computedBars = useMemo(() => {
    // 1. Obtener barras base según el endpoint (simulando diferencias de tráfico)
    let baseBars = service.bars;
    if (selectedEndpoint !== endpoints[0]) {
      const hash = selectedEndpoint.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      baseBars = service.bars.map((val) => {
        const scale = 0.35 + (hash % 4) * 0.15;
        return Math.max(Math.round(val * scale), 1);
      });
    }

    // 2. Filtrar por nivel/clase de estado HTTP seleccionado
    return baseBars.map((val, i) => {
      let height = val;
      let barColor = 'bg-kiro-success'; // 200 OK Verde por defecto

      let originalColor = 'bg-kiro-success';
      if (service.status === 'down') {
        if (i >= 8) originalColor = 'bg-kiro-danger';
        else if (i >= 5) originalColor = 'bg-kiro-warning';
      } else if (service.status === 'warn') {
        if (i >= 6) originalColor = 'bg-kiro-warning';
      }

      if (statusFilter === 'all') {
        barColor = originalColor;
        height = val;
      } else if (statusFilter === '200') {
        barColor = 'bg-kiro-success';
        height = originalColor === 'bg-kiro-danger' ? Math.round(val * 0.1) : originalColor === 'bg-kiro-warning' ? Math.round(val * 0.7) : val;
      } else if (statusFilter === '400') {
        barColor = 'bg-kiro-warning';
        height = originalColor === 'bg-kiro-warning' ? Math.round(val * 0.3) : originalColor === 'bg-kiro-danger' ? Math.round(val * 0.15) : 0;
      } else if (statusFilter === '500') {
        barColor = 'bg-kiro-danger';
        height = originalColor === 'bg-kiro-danger' ? Math.round(val * 0.75) : 0;
      }

      return {
        heightPct: height * 2.5,
        reqs: Math.max(Math.round(height * 5), 0),
        color: barColor
      };
    });
  }, [selectedEndpoint, statusFilter, service.bars, service.status, endpoints]);

  return (
    <div className={`glass-card p-4 space-y-3 relative transition-all ${cardBorder}`}>
      
      {/* Encabezado */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-sm font-bold text-white">{service.title}</h3>
          <p className="text-[11px] font-mono text-kiro-purple">{service.name}</p>
        </div>
        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${badgeColor}`}>
          {statusText}
        </span>
      </div>

      {/* Selector de Endpoint Local */}
      <div className="space-y-1">
        <label className="text-[9px] text-kiro-muted uppercase font-bold tracking-wider block">Endpoint:</label>
        <select
          value={selectedEndpoint}
          onChange={(e) => setSelectedEndpoint(e.target.value)}
          className="w-full bg-kiro-card border border-kiro-border text-white text-[11px] rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-kiro-purple font-mono cursor-pointer"
        >
          {endpoints.map((ep) => (
            <option key={ep} value={ep} className="bg-[#090A10]">
              {ep}
            </option>
          ))}
        </select>
      </div>

      {/* Métricas */}
      <div className="flex justify-between items-center text-xs pt-1 border-t border-kiro-border/60">
        <div>
          <span className="text-kiro-muted text-[10px] block">Peticiones:</span>
          <span className="font-mono font-bold text-white">
            {selectedEndpoint === endpoints[0] ? service.reqs : Math.round(parseInt(service.reqs, 10) * 0.4)}
          </span>
        </div>
        <div className="text-right">
          <span className="text-kiro-muted text-[10px] block">Latencia P99:</span>
          <span className="font-mono font-bold text-white">
            {selectedEndpoint === endpoints[0] ? service.latency : `${Math.round(parseInt(service.latency, 10) * 0.85)} ms`}
          </span>
        </div>
      </div>

      {/* Gráfico en Barras Individual con Filtros */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[10px] text-kiro-muted pt-1 border-t border-kiro-border/40">
          <span>Respuestas HTTP:</span>
          <div className="flex items-center gap-1">
            {(['all', '200', '400', '500'] as const).map((mode) => {
              const isActive = statusFilter === mode;
              let activeClass = 'bg-kiro-purple text-white';
              if (mode === '200' && isActive) activeClass = 'bg-kiro-success/20 text-kiro-success border-kiro-success/30 font-bold';
              if (mode === '400' && isActive) activeClass = 'bg-kiro-warning/20 text-kiro-warning border-kiro-warning/30 font-bold';
              if (mode === '500' && isActive) activeClass = 'bg-kiro-danger/20 text-kiro-danger border-kiro-danger/30 font-bold';

              return (
                <button
                  key={mode}
                  onClick={() => setStatusFilter(mode)}
                  className={`px-1.5 py-0.5 rounded text-[8px] uppercase transition-all ${
                    isActive ? activeClass : 'bg-kiro-card border border-kiro-border text-kiro-muted hover:text-white'
                  }`}
                >
                  {mode === 'all' ? 'Todo' : mode}
                </button>
              );
            })}
          </div>
        </div>

        <div className="h-14 w-full flex items-end gap-1 pt-1 pb-1 border-b border-kiro-border">
          {computedBars.map((bar, i) => {
            const barTime = new Date(now.getTime() - (9 - i) * 6 * 60 * 1000).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });

            return (
              <div 
                key={i}
                className={`flex-1 ${bar.color} rounded-t bar-item cursor-pointer hover:opacity-80 transition-opacity`}
                style={{ height: `${Math.max(bar.heightPct, 3)}%` }}
                title={`Intervalo ${barTime} • Tráfico: ${bar.reqs} reqs • Estado: ${
                  bar.color.includes('danger') ? '🔴 Error 500' : bar.color.includes('warning') ? '🟡 Alerta 400' : '🟢 Éxito 200'
                }`}
              />
            );
          })}
        </div>

        <div className="flex justify-between text-[9px] font-mono text-kiro-muted pt-1">
          <span>{timeStart}</span>
          <span>{timeMid}</span>
          <span>{timeEnd}</span>
        </div>
      </div>

      <div 
        onClick={handleDeepDiveClick}
        className="text-[10px] text-kiro-purple hover:underline text-right mt-1.5 font-bold cursor-pointer hover:text-kiro-purple/80"
      >
        Ver logs y análisis de red →
      </div>

    </div>
  );
};

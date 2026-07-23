import React from 'react';
import { Microservice } from '../../types/metrics';

interface MicroserviceCardProps {
  service: Microservice;
}

export const MicroserviceCard: React.FC<MicroserviceCardProps> = ({ service }) => {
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

  return (
    <div className={`glass-card p-4 space-y-3 relative hover:border-kiro-purple transition-all ${cardBorder}`}>
      
      {/* Encabezado */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-sm font-bold text-white">{service.title}</h3>
          <p className="text-[11px] font-mono text-kiro-purple">{service.name}</p>
          <p className="text-[10px] font-mono text-kiro-muted truncate max-w-[200px]" title={service.endpoint}>{service.endpoint}</p>
        </div>
        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${badgeColor}`}>
          {statusText}
        </span>
      </div>

      {/* Métricas */}
      <div className="flex justify-between items-center text-xs pt-1 border-t border-kiro-border/60">
        <div>
          <span className="text-kiro-muted text-[10px] block">Peticiones:</span>
          <span className="font-mono font-bold text-white">{service.reqs}</span>
        </div>
        <div className="text-right">
          <span className="text-kiro-muted text-[10px] block">Latencia P99:</span>
          <span className="font-mono font-bold text-white">{service.latency}</span>
        </div>
      </div>

      {/* Gráfico en Barras Individual */}
      <div>
        <div className="flex justify-between items-center text-[10px] text-kiro-muted mb-1">
          <span>Respuestas HTTP (200 / 400 / 500):</span>
          <span className="font-mono text-[9px] text-kiro-secondary">Peticiones</span>
        </div>

        <div className="h-14 w-full flex items-end gap-1 pt-1 pb-1 border-b border-kiro-border">
          {service.bars.map((h, i) => {
            let barColor = 'bg-kiro-success'; // 200 Verde por defecto

            if (service.status === 'down') {
              if (i >= 8) barColor = 'bg-kiro-danger'; // 500 Rojo
              else if (i >= 5) barColor = 'bg-kiro-warning'; // 400 Naranja
            } else if (service.status === 'warn') {
              if (i >= 6) barColor = 'bg-kiro-warning'; // 400 Naranja
            }

            return (
              <div 
                key={i}
                className={`flex-1 ${barColor} rounded-t bar-item cursor-pointer`}
                style={{ height: `${h * 2.5}%` }}
                title={`Barra ${i + 1}: ${h * 15} peticiones (${barColor.includes('danger') ? '500 Rojo' : barColor.includes('warning') ? '400 Naranja' : '200 Verde'})`}
              />
            );
          })}
        </div>

        <div className="flex justify-between text-[9px] font-mono text-kiro-muted pt-1">
          <span>16:00</span>
          <span>16:30</span>
          <span>17:00</span>
        </div>
      </div>

    </div>
  );
};

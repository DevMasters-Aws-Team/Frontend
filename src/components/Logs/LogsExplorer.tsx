import React, { useState } from 'react';
import { useCloudWatchLogs } from '../../hooks/useCloudWatchLogs';
import { LogsHistogram } from './LogsHistogram';
import { LogsTable } from './LogsTable';

export const LogsExplorer: React.FC = () => {
  const { logs } = useCloudWatchLogs();
  const [searchQuery, setSearchQuery] = useState('');
  const [timeRange, setTimeRange] = useState('1h');

  const filteredLogs = logs.filter((l) => 
    l.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.msg.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.level.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.method.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.status.toString().includes(searchQuery)
  );

  return (
    <main className="flex-1 overflow-y-auto p-6 max-w-7xl mx-auto w-full space-y-5">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Explorador de Logs CloudWatch</h2>
          <p className="text-xs text-kiro-muted">Registro detallado con Método HTTP (GET, POST, PUT), Código de Estado (200, 400, 500) e histograma.</p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs text-kiro-muted font-medium">Rango Temporal:</span>
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-kiro-card border border-kiro-border text-white text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-kiro-purple"
          >
            <option value="30m">Hace 30 minutos</option>
            <option value="1h">Hace 1 hora</option>
            <option value="3h">Hace 3 horas</option>
            <option value="24h">Hace 24 horas</option>
            <option value="7d">Hace 7 días</option>
          </select>
        </div>
      </div>

      <div className="relative w-full">
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar por método, status o servicio (ej: POST, 500, 200, sales-service, timeout)..." 
          className="w-full bg-kiro-card border border-kiro-border rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-kiro-purple transition-all"
        />
      </div>

      <LogsHistogram />

      <LogsTable logs={filteredLogs} />

    </main>
  );
};

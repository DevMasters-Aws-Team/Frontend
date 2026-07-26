import React, { useState, useEffect } from 'react';
import { useCloudWatchLogs } from '../../hooks/useCloudWatchLogs';
import { LogsHistogram } from './LogsHistogram';
import { LogsTable } from './LogsTable';
import { RefreshCw } from 'lucide-react';

export const LogsExplorer: React.FC = () => {
  const { logs, isLoading, refetch } = useCloudWatchLogs();
  const [searchQuery, setSearchQuery] = useState('');
  const [timeRange, setTimeRange] = useState('1h');
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const filteredLogs = logs.filter((l) =>
    l.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.msg.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.level.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.method.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.status.toString().includes(searchQuery)
  );

  const handleRefresh = async () => {
    await refetch();
  };

  return (
    <main className="flex-1 overflow-y-auto p-6 max-w-7xl mx-auto w-full space-y-5">

      {/* Header with refresh button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Explorador de Logs CloudWatch</h2>
          <p className="text-xs text-kiro-muted">
            Registro detallado con Método HTTP, Código de Estado e histograma •
            <span className="text-kiro-purple ml-1">{currentTime.toLocaleTimeString('es-PE')}</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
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

          <button
            onClick={handleRefresh}
            disabled={isLoading}
            className="flex items-center gap-2 bg-kiro-purple/20 hover:bg-kiro-purple/30 text-kiro-purple px-4 py-1.5 rounded-xl text-xs font-bold transition-all disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            Actualizar
          </button>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative w-full">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar por método, status o servicio (ej: POST, 500, 200, sales-service, timeout)..."
          className="w-full bg-kiro-card border border-kiro-border rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-kiro-purple transition-all"
        />
      </div>

      {/* Histogram */}
      <LogsHistogram logs={filteredLogs} />

      {/* Logs Table */}
      <LogsTable logs={filteredLogs} />

      {filteredLogs.length === 0 && !isLoading && (
        <div className="text-center py-8 text-kiro-muted">
          No se encontraron logs que coincidan con la búsqueda.
        </div>
      )}
    </main>
  );
};

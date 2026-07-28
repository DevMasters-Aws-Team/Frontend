import React, { useState, useEffect } from 'react';
import { useCloudWatchLogs } from '../../hooks/useCloudWatchLogs';
import { LogsHistogram } from './LogsHistogram';
import { LogsTable } from './LogsTable';
import { RefreshCw } from 'lucide-react';
import { useAppStore } from '../../stores/appStore';

const MICROSERVICES = [
  'login-service',
  'biometric-service',
  'product-service',
  'inventory-service',
  'address-validation-service',
  'purchase-service',
  'sales-service',
  'email-service'
];

const STATUS_FILTERS = [
  { label: '✓ 2xx OK', value: '2' },
  { label: '⚠ 4xx WARN', value: '4' },
  { label: '✗ 5xx ERROR', value: '5' }
];

export const LogsExplorer: React.FC = () => {
  const { logs, isLoading, refetch } = useCloudWatchLogs(false);
  const { selectedServiceLogFilter, setSelectedServiceLogFilter } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [timeRange, setTimeRange] = useState('1h');
  const [currentTime, setCurrentTime] = useState(new Date());

  // Estados de filtros rápidos sincronizados con el estado global
  const [activeServiceFilter, setActiveServiceFilter] = useState<string | null>(selectedServiceLogFilter);
  const [activeStatusFilter, setActiveStatusFilter] = useState<string | null>(null);

  // Sincronizar el filtro cuando cambia por navegación externa (ej: click en tarjeta de Dashboard)
  useEffect(() => {
    setActiveServiceFilter(selectedServiceLogFilter);
  }, [selectedServiceLogFilter]);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Calcular el offset de tiempo según el filtro seleccionado
  const getTimeRangeMs = (): number => {
    switch (timeRange) {
      case '30m': return 30 * 60 * 1000;
      case '1h': return 60 * 60 * 1000;
      case '3h': return 3 * 60 * 60 * 1000;
      case '24h': return 24 * 60 * 60 * 1000;
      case '7d': return 7 * 24 * 60 * 60 * 1000;
      default: return 60 * 60 * 1000;
    }
  };

  // Filtrado de logs reactivo y acumulativo
  const filteredLogs = logs.filter((l) => {
    // 0. Filtro por rango de tiempo seleccionado
    // NOTA: Los timestamps del backend vienen en UTC (ej: "2026-07-27T04:37:04+00:00")
    // new Date() los parsea correctamente a la hora del sistema del navegador
    const now = new Date();
    const rangeMs = getTimeRangeMs();
    const cutoff = new Date(now.getTime() - rangeMs);
    
    if (l.timestamp) {
      const logDate = new Date(l.timestamp);
      // Si el timestamp es válido y cae antes del cutoff, excluir
      if (!isNaN(logDate.getTime()) && logDate < cutoff) return false;
    }
    // Si no hay timestamp ISO, NO filtrar por tiempo (mostrar siempre)
    // Esto evita que logs con solo "time" (HH:MM:SS sin fecha) se pierdan

    // 1. Filtro por barra de búsqueda
    const matchesSearch = searchQuery === '' ||
      l.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.msg.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.level.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.method.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.status.toString().includes(searchQuery);

    if (!matchesSearch) return false;

    // 2. Filtro rápido por Microservicio
    if (activeServiceFilter && l.service !== activeServiceFilter) return false;

    // 3. Filtro rápido por Código de Estado HTTP (2xx, 4xx, 5xx)
    if (activeStatusFilter) {
      const statusPrefix = l.status.toString().charAt(0);
      if (statusPrefix !== activeStatusFilter) return false;
    }

    return true;
  });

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

        <div className="flex items-center gap-3">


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
      <LogsHistogram logs={filteredLogs} timeRange={timeRange} />

      {/* Consola de Filtros Rápidos */}
      <div className="glass-card p-4 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">Consola de Filtros Rápidos</h3>
          {(activeServiceFilter || activeStatusFilter) && (
            <button
              onClick={() => {
                setActiveServiceFilter(null);
                setActiveStatusFilter(null);
              }}
              className="text-[10px] text-kiro-purple hover:underline"
            >
              Limpiar todos los filtros
            </button>
          )}
        </div>

        <div className="space-y-3">
          {/* Microservicios */}
          <div className="space-y-1.5">
            <p className="text-[10px] text-kiro-muted font-bold uppercase">Por Microservicio:</p>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setActiveServiceFilter(null)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-medium transition-all ${
                  activeServiceFilter === null
                    ? 'bg-kiro-purple text-white shadow-lg'
                    : 'bg-kiro-card border border-kiro-border text-kiro-muted hover:border-kiro-purple/40 hover:text-white'
                }`}
              >
                Todos
              </button>
              {MICROSERVICES.map((srv) => {
                const isActive = activeServiceFilter === srv;
                return (
                  <button
                    key={srv}
                    onClick={() => setActiveServiceFilter(isActive ? null : srv)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all ${
                      isActive
                        ? 'bg-kiro-purple text-white shadow-lg border border-kiro-purple'
                        : 'bg-kiro-card border border-kiro-border text-kiro-muted hover:border-kiro-purple/40 hover:text-white'
                    }`}
                  >
                    {srv}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Estados / Códigos HTTP */}
          <div className="space-y-1.5">
            <p className="text-[10px] text-kiro-muted font-bold uppercase">Por Código / Estado HTTP:</p>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setActiveStatusFilter(null)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-medium transition-all ${
                  activeStatusFilter === null
                    ? 'bg-kiro-purple text-white shadow-lg'
                    : 'bg-kiro-card border border-kiro-border text-kiro-muted hover:border-kiro-purple/40 hover:text-white'
                }`}
              >
                Cualquiera
              </button>
              {STATUS_FILTERS.map((f) => {
                const isActive = activeStatusFilter === f.value;
                let badgeClass = 'border-kiro-border text-kiro-muted hover:text-white';
                if (isActive) {
                  if (f.value === '2') badgeClass = 'bg-kiro-success/20 text-kiro-success border-kiro-success/40';
                  else if (f.value === '4') badgeClass = 'bg-kiro-warning/20 text-kiro-warning border-kiro-warning/40 font-bold';
                  else if (f.value === '5') badgeClass = 'bg-kiro-danger/25 text-kiro-danger border-kiro-danger/55 font-bold';
                }
                return (
                  <button
                    key={f.value}
                    onClick={() => setActiveStatusFilter(isActive ? null : f.value)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-medium border transition-all ${
                      isActive
                        ? `${badgeClass} shadow-md`
                        : 'bg-kiro-card border-kiro-border text-kiro-muted hover:border-kiro-purple/40 hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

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

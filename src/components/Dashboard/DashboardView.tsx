import React, { useState, useEffect, useRef } from 'react';
import { useMetrics } from '../../hooks/useMetrics';
import { MicroserviceCard } from './MicroserviceCard';
import { CustomDateFilter } from './CustomDateFilter';
import { AddServiceModal } from '../Admin/AddServiceModal';
import { useNotificationSound } from '../../hooks/useNotificationSound';
import { useAppStore } from '../../stores/appStore';
import { RefreshCw, Plus } from 'lucide-react';

export const DashboardView: React.FC = () => {
  const { services, isLoading, refetch } = useMetrics(false);
  const { addNotification } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showAddServiceModal, setShowAddServiceModal] = useState(false);
  
  // Estado para filtrado rápido por estado de salud
  const [activeStatusFilter, setActiveStatusFilter] = useState<string | null>(null);

  const { playSound } = useNotificationSound();
  const prevDownCountRef = useRef<number>(0);
  const prevServicesCountRef = useRef<number>(0);
  const isInitialMount = useRef<boolean>(true);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Monitor sound triggers for service states
  useEffect(() => {
    const downServices = services.filter(s => s.status === 'down');
    
    if (isInitialMount.current) {
      if (services.length > 0) {
        prevDownCountRef.current = downServices.length;
        prevServicesCountRef.current = services.length;
        isInitialMount.current = false;
      }
      return;
    }

    if (downServices.length > prevDownCountRef.current) {
      playSound('alert', 0.8);
      
      const newDown = downServices.find(s => !services.find(prev => prev.name === s.name && prev.status === 'down'));
      addNotification({
        type: 'error',
        title: 'Servicio Caído Detectado',
        message: `El servicio "${newDown?.title || 'Desconocido'}" ha reportado un error de conexión (500).`,
      });
    }
    prevDownCountRef.current = downServices.length;
  }, [services, playSound, addNotification]);

  // Play sound and show notification when new service is added
  useEffect(() => {
    if (isInitialMount.current) {
      return;
    }
    if (services.length > prevServicesCountRef.current && prevServicesCountRef.current > 0) {
      playSound('success', 0.5);
      
      addNotification({
        type: 'success',
        title: 'Nuevo servicio agregado',
        message: `Se ha agregado un nuevo microservicio al monitoreo. Total: ${services.length} servicios`,
      });
    }
    prevServicesCountRef.current = services.length;
  }, [services.length, playSound, addNotification]);

  // Filtrado de servicios reactivo y acumulativo
  const filteredServices = services.filter((s) => {
    // 1. Filtro por barra de búsqueda
    const matchesSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.endpoint.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    // 2. Filtro rápido por estado de salud
    if (activeStatusFilter && s.status !== activeStatusFilter) return false;

    return true;
  });

  // Calculate dynamic stats from actual services
  const stats = {
    total: services.length,
    ok: services.filter(s => s.status === 'ok').length,
    warn: services.filter(s => s.status === 'warn').length,
    down: services.filter(s => s.status === 'down').length,
  };

  const handleRefresh = async () => {
    await refetch();
  };

  const handleServiceAdded = (service: any) => {
    // Refresh the services list
    refetch();
  };

  return (
    <main className="flex-1 overflow-y-auto p-6 max-w-7xl mx-auto w-full space-y-6">

      {/* Header with refresh button */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Monitoreo Independiente de Microservicios</h2>
          <p className="text-xs text-kiro-muted">
            Visualización individual del estado, latencia y tráfico HTTP •
            <span className="text-kiro-purple ml-1">{currentTime.toLocaleTimeString('es-PE')} (Actualización en tiempo real)</span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAddServiceModal(true)}
            className="flex items-center gap-2 bg-kiro-success/20 hover:bg-kiro-success/30 text-kiro-success px-4 py-2 rounded-xl text-xs font-bold transition-all"
          >
            <Plus className="h-4 w-4" />
            Agregar Servicio
          </button>
          <button
            onClick={handleRefresh}
            disabled={isLoading}
            className="flex items-center gap-2 bg-kiro-purple/20 hover:bg-kiro-purple/30 text-kiro-purple px-4 py-2 rounded-xl text-xs font-bold transition-all disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            Actualizar
          </button>
        </div>
      </div>

      {/* Dynamic Summary Cards Clickables (Actúan como Filtro de Dashboard) */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div
          onClick={() => setActiveStatusFilter(null)}
          className={`glass-card p-3.5 space-y-1 cursor-pointer transition-all hover:border-kiro-purple/50 hover:bg-kiro-purple/5 ${
            activeStatusFilter === null ? 'border border-kiro-purple bg-kiro-purple/5 scale-[1.01] shadow-lg shadow-kiro-purple/5' : ''
          }`}
        >
          <p className="text-[10px] text-kiro-muted uppercase font-bold tracking-wider">Total Microservicios</p>
          <p className="text-lg font-mono font-bold text-white">{stats.total}</p>
          <p className="text-[9px] text-kiro-muted">Ver todos los servicios</p>
        </div>

        <div
          onClick={() => setActiveStatusFilter('ok')}
          className={`glass-card p-3.5 space-y-1 cursor-pointer transition-all hover:border-kiro-success/60 hover:bg-kiro-success/5 ${
            activeStatusFilter === 'ok' ? 'border border-kiro-success bg-kiro-success/5 scale-[1.01] shadow-lg shadow-kiro-success/5' : 'border-kiro-success/40'
          }`}
        >
          <p className="text-[10px] text-kiro-muted uppercase font-bold tracking-wider">Saludables (OK)</p>
          <p className="text-lg font-mono font-bold text-kiro-success">{stats.ok}</p>
          <p className="text-[9px] text-kiro-muted">Status 200 OK</p>
        </div>

        <div
          onClick={() => setActiveStatusFilter('warn')}
          className={`glass-card p-3.5 space-y-1 cursor-pointer transition-all hover:border-kiro-warning/60 hover:bg-kiro-warning/5 ${
            activeStatusFilter === 'warn' ? 'border border-kiro-warning bg-kiro-warning/5 scale-[1.01] shadow-lg shadow-kiro-warning/5' : 'border-kiro-warning/40'
          }`}
        >
          <p className="text-[10px] text-kiro-muted uppercase font-bold tracking-wider">Advertencia (WARN)</p>
          <p className="text-lg font-mono font-bold text-kiro-warning">{stats.warn}</p>
          <p className="text-[9px] text-kiro-muted">Latencia elevada</p>
        </div>

        <div
          onClick={() => setActiveStatusFilter('down')}
          className={`glass-card p-3.5 space-y-1 cursor-pointer transition-all hover:border-kiro-danger/70 hover:bg-kiro-danger/5 ${
            activeStatusFilter === 'down' ? 'border border-kiro-danger bg-kiro-danger/5 scale-[1.01] shadow-lg shadow-kiro-danger/5' : 'border-kiro-danger/40'
          }`}
        >
          <p className="text-[10px] text-kiro-muted uppercase font-bold tracking-wider">Caídos (DOWN)</p>
          <p className="text-lg font-mono font-bold text-kiro-danger">{stats.down}</p>
          <p className="text-[9px] text-kiro-danger font-bold">
            {stats.down > 0 ? `${stats.down} servicio(s) con error` : 'Todos operativos'}
          </p>
        </div>

        <div className="glass-card p-3.5 space-y-1 col-span-2 md:col-span-1">
          <p className="text-[10px] text-kiro-muted uppercase font-bold tracking-wider">Disponibilidad</p>
          <p className="text-lg font-mono font-bold text-white">
            {stats.total > 0 ? Math.round((stats.ok / stats.total) * 100) : 0}%
          </p>
          <p className="text-[9px] text-kiro-muted">Uptime global</p>
        </div>
      </div>

      {/* Date Filter */}
      <CustomDateFilter />

      {/* Search Input */}
      <div className="relative w-full">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar microservicio por nombre o endpoint (ej: sales-service, login, /pay)..."
          className="w-full bg-kiro-card border border-kiro-border rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-kiro-purple transition-all"
        />
      </div>

      {/* Consola de Filtros Rápidos de Salud */}
      <div className="glass-card p-4 space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">Consola de Filtros de Salud</h3>
          {activeStatusFilter && (
            <button
              onClick={() => setActiveStatusFilter(null)}
              className="text-[10px] text-kiro-purple hover:underline"
            >
              Limpiar filtro de salud
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setActiveStatusFilter(null)}
            className={`px-3 py-1 rounded-lg text-[10px] font-medium transition-all ${
              activeStatusFilter === null
                ? 'bg-kiro-purple text-white shadow-lg'
                : 'bg-kiro-card border border-kiro-border text-kiro-muted hover:border-kiro-purple/40 hover:text-white'
            }`}
          >
            Todos ({stats.total})
          </button>
          <button
            onClick={() => setActiveStatusFilter('ok')}
            className={`px-3 py-1 rounded-lg text-[10px] font-medium border transition-all ${
              activeStatusFilter === 'ok'
                ? 'bg-kiro-success/20 text-kiro-success border-kiro-success/40 shadow-md'
                : 'bg-kiro-card border border-kiro-border text-kiro-muted hover:border-kiro-success/40 hover:text-kiro-success'
            }`}
          >
            ✓ Saludables ({stats.ok})
          </button>
          <button
            onClick={() => setActiveStatusFilter('warn')}
            className={`px-3 py-1 rounded-lg text-[10px] font-medium border transition-all ${
              activeStatusFilter === 'warn'
                ? 'bg-kiro-warning/20 text-kiro-warning border-kiro-warning/40 shadow-md'
                : 'bg-kiro-card border border-kiro-border text-kiro-muted hover:border-kiro-warning/40 hover:text-kiro-warning'
            }`}
          >
            ⚠ Advertencias ({stats.warn})
          </button>
          <button
            onClick={() => setActiveStatusFilter('down')}
            className={`px-3 py-1 rounded-lg text-[10px] font-medium border transition-all ${
              activeStatusFilter === 'down'
                ? 'bg-kiro-danger/25 text-kiro-danger border-kiro-danger/55 shadow-md'
                : 'bg-kiro-card border border-kiro-border text-kiro-muted hover:border-kiro-danger/40 hover:text-kiro-danger'
            }`}
          >
            ✗ Caídos ({stats.down})
          </button>
        </div>
      </div>

      {/* Microservices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredServices.map((service) => (
          <MicroserviceCard key={service.name} service={service} />
        ))}
      </div>

      {filteredServices.length === 0 && !isLoading && (
        <div className="text-center py-8 text-kiro-muted">
          No se encontraron microservicios que coincidan con la búsqueda.
        </div>
      )}

      {/* Add Service Modal */}
      <AddServiceModal
        isOpen={showAddServiceModal}
        onClose={() => setShowAddServiceModal(false)}
        onServiceAdded={handleServiceAdded}
      />
    </main>
  );
};

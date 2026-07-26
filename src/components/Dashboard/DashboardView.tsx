import React, { useState, useEffect, useRef } from 'react';
import { useMetrics } from '../../hooks/useMetrics';
import { MicroserviceCard } from './MicroserviceCard';
import { CustomDateFilter } from './CustomDateFilter';
import { AddServiceModal } from '../Admin/AddServiceModal';
import { useNotificationSound } from '../../hooks/useNotificationSound';
import { useAppStore } from '../../stores/appStore';
import { RefreshCw, Plus } from 'lucide-react';

export const DashboardView: React.FC = () => {
  const { services, isLoading, refetch } = useMetrics();
  const { addNotification } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showAddServiceModal, setShowAddServiceModal] = useState(false);
  const { playSound } = useNotificationSound();
  const prevDownCountRef = useRef<number>(0);
  const prevServicesCountRef = useRef<number>(0);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Play sound and show notification when services go down
  useEffect(() => {
    const downCount = services.filter(s => s.status === 'down').length;
    if (downCount > prevDownCountRef.current && prevDownCountRef.current >= 0) {
      playSound('error', 0.7);
      
      // Find the down services
      const downServices = services.filter(s => s.status === 'down');
      if (downServices.length > 0) {
        const service = downServices[0];
        addNotification({
          type: 'error',
          title: `Servicio caído: ${service.title}`,
          message: `El servicio ${service.name} ha dejado de responder. Latencia actual: ${service.latency}`,
        });
      }
    }
    prevDownCountRef.current = downCount;
  }, [services, playSound, addNotification]);

  // Play sound and show notification when new service is added
  useEffect(() => {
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

  const filteredServices = services.filter((s) =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.endpoint.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
            Add Service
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

      {/* Dynamic Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="glass-card p-3.5 space-y-1">
          <p className="text-[10px] text-kiro-muted uppercase font-bold tracking-wider">Total Microservicios</p>
          <p className="text-lg font-mono font-bold text-white">{stats.total}</p>
          <p className="text-[9px] text-kiro-muted">Endpoints monitoreados</p>
        </div>

        <div className="glass-card p-3.5 space-y-1 border-kiro-success/40">
          <p className="text-[10px] text-kiro-muted uppercase font-bold tracking-wider">Saludables (OK)</p>
          <p className="text-lg font-mono font-bold text-kiro-success">{stats.ok}</p>
          <p className="text-[9px] text-kiro-muted">Status 200 OK</p>
        </div>

        <div className="glass-card p-3.5 space-y-1 border-kiro-warning/40">
          <p className="text-[10px] text-kiro-muted uppercase font-bold tracking-wider">Advertencia (WARN)</p>
          <p className="text-lg font-mono font-bold text-kiro-warning">{stats.warn}</p>
          <p className="text-[9px] text-kiro-muted">Latencia elevada</p>
        </div>

        <div className="glass-card p-3.5 space-y-1 border-kiro-danger/40">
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

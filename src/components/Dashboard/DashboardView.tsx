import React, { useState } from 'react';
import { useMetrics } from '../../hooks/useMetrics';
import { MicroserviceCard } from './MicroserviceCard';
import { CustomDateFilter } from './CustomDateFilter';

export const DashboardView: React.FC = () => {
  const { services } = useMetrics();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = services.filter((s) => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.endpoint.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="flex-1 overflow-y-auto p-6 max-w-7xl mx-auto w-full space-y-6">
      
      {/* Encabezado */}
      <div>
        <h2 className="text-xl font-bold text-white">Monitoreo Independiente de Microservicios</h2>
        <p className="text-xs text-kiro-muted">Visualización individual del estado, latencia y tráfico HTTP para cada uno de los 16 microservicios AWS.</p>
      </div>

      {/* Tarjetas de Resumen Global */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="glass-card p-3.5 space-y-1">
          <p className="text-[10px] text-kiro-muted uppercase font-bold tracking-wider">Total Peticiones</p>
          <p className="text-lg font-mono font-bold text-white">60.9k</p>
          <p className="text-[9px] text-kiro-success">↑ 4.2% respecto a la hora anterior</p>
        </div>

        <div className="glass-card p-3.5 space-y-1 border-kiro-success/40">
          <p className="text-[10px] text-kiro-muted uppercase font-bold tracking-wider">Exitosas 2xx</p>
          <p className="text-lg font-mono font-bold text-kiro-success">98.2%</p>
          <p className="text-[9px] text-kiro-muted">Status 200 OK</p>
        </div>

        <div className="glass-card p-3.5 space-y-1 border-kiro-warning/40">
          <p className="text-[10px] text-kiro-muted uppercase font-bold tracking-wider">Advertencias 4xx</p>
          <p className="text-lg font-mono font-bold text-kiro-warning">1.2%</p>
          <p className="text-[9px] text-kiro-muted">Bad Request / Client Error</p>
        </div>

        <div className="glass-card p-3.5 space-y-1 border-kiro-danger/40">
          <p className="text-[10px] text-kiro-muted uppercase font-bold tracking-wider">Errores 5xx</p>
          <p className="text-lg font-mono font-bold text-kiro-danger">0.6%</p>
          <p className="text-[9px] text-kiro-danger font-bold">Critical (sales-service)</p>
        </div>

        <div className="glass-card p-3.5 space-y-1 col-span-2 md:col-span-1">
          <p className="text-[10px] text-kiro-muted uppercase font-bold tracking-wider">Microservicios Activos</p>
          <p className="text-lg font-mono font-bold text-white">15 / 16</p>
          <p className="text-[9px] text-kiro-danger font-bold">1 servicio caído (sales-service)</p>
        </div>
      </div>

      {/* Filtro de Fechas */}
      <CustomDateFilter />

      {/* Buscador de Microservicios */}
      <div className="relative w-full">
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar microservicio por nombre o endpoint (ej: sales-service, login, /pay)..." 
          className="w-full bg-kiro-card border border-kiro-border rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-kiro-purple transition-all"
        />
      </div>

      {/* GRID DE MICROSERVICIOS INDEPENDIENTES CON BARRAS INDIVIDUALES */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredServices.map((service) => (
          <MicroserviceCard key={service.name} service={service} />
        ))}
      </div>

    </main>
  );
};

import React, { useState } from 'react';
import { X, Server, Activity, Clock, Database, Wifi, Save } from 'lucide-react';

interface SystemConfig {
  backendUrl: string;
  agentUrl: string;
  pollInterval: number;
  logRetentionDays: number;
  enableAutoRemediation: boolean;
  enableChaosMode: boolean;
  maxConcurrentAgents: number;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const defaultConfig: SystemConfig = {
  backendUrl: 'http://localhost:8000',
  agentUrl: 'http://localhost:8001',
  pollInterval: 5000,
  logRetentionDays: 30,
  enableAutoRemediation: true,
  enableChaosMode: false,
  maxConcurrentAgents: 3,
};

export const SystemConfigModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [config, setConfig] = useState<SystemConfig>(defaultConfig);
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    localStorage.setItem('kiroSystemConfig', JSON.stringify(config));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    setConfig(defaultConfig);
    localStorage.removeItem('kiroSystemConfig');
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-kiro-surface border border-kiro-border rounded-xl w-full max-w-2xl max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-kiro-border">
          <div className="flex items-center gap-3">
            <Server className="w-5 h-5 text-kiro-purple" />
            <h2 className="text-lg font-bold text-white">Configuración del Sistema</h2>
          </div>
          <button onClick={onClose} className="text-kiro-muted hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto max-h-[60vh]">
          {/* Endpoints */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-kiro-secondary flex items-center gap-2">
              <Wifi className="w-4 h-4" />
              Endpoints de Servicios
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-kiro-muted mb-1">Backend API URL</label>
                <input
                  type="text"
                  value={config.backendUrl}
                  onChange={(e) => setConfig({ ...config, backendUrl: e.target.value })}
                  className="w-full px-3 py-2 bg-kiro-card border border-kiro-border rounded-lg text-sm text-white focus:border-kiro-purple outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-kiro-muted mb-1">Agent Webhook URL</label>
                <input
                  type="text"
                  value={config.agentUrl}
                  onChange={(e) => setConfig({ ...config, agentUrl: e.target.value })}
                  className="w-full px-3 py-2 bg-kiro-card border border-kiro-border rounded-lg text-sm text-white focus:border-kiro-purple outline-none"
                />
              </div>
            </div>
          </div>

          {/* Polling */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-kiro-secondary flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Monitoreo
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-kiro-muted mb-1">Intervalo de Polling (ms)</label>
                <input
                  type="number"
                  value={config.pollInterval}
                  onChange={(e) => setConfig({ ...config, pollInterval: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-kiro-card border border-kiro-border rounded-lg text-sm text-white focus:border-kiro-purple outline-none"
                  step={1000}
                />
              </div>
              <div>
                <label className="block text-xs text-kiro-muted mb-1">Retención de Logs (días)</label>
                <input
                  type="number"
                  value={config.logRetentionDays}
                  onChange={(e) => setConfig({ ...config, logRetentionDays: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-kiro-card border border-kiro-border rounded-lg text-sm text-white focus:border-kiro-purple outline-none"
                />
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-kiro-secondary flex items-center gap-2">
              <Database className="w-4 h-4" />
              Funcionalidades
            </h3>
            
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 bg-kiro-card border border-kiro-border rounded-lg cursor-pointer hover:border-kiro-purple transition-all">
                <div>
                  <p className="text-sm text-white">Auto-Remediación</p>
                  <p className="text-xs text-kiro-muted">Permitir que el agent ejecute acciones correctivas automáticamente</p>
                </div>
                <div 
                  className={`w-10 h-5 rounded-full transition-all ${config.enableAutoRemediation ? 'bg-kiro-success' : 'bg-kiro-card'}`}
                  onClick={() => setConfig({ ...config, enableAutoRemediation: !config.enableAutoRemediation })}
                >
                  <div className={`w-4 h-4 rounded-full bg-white transform transition-transform ${config.enableAutoRemediation ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </div>
              </label>

              <label className="flex items-center justify-between p-3 bg-kiro-card border border-kiro-border rounded-lg cursor-pointer hover:border-kiro-purple transition-all">
                <div>
                  <p className="text-sm text-white">Modo Chaos</p>
                  <p className="text-xs text-kiro-muted">Permitir inyección de fallos para pruebas</p>
                </div>
                <div 
                  className={`w-10 h-5 rounded-full transition-all ${config.enableChaosMode ? 'bg-kiro-warning' : 'bg-kiro-card'}`}
                  onClick={() => setConfig({ ...config, enableChaosMode: !config.enableChaosMode })}
                >
                  <div className={`w-4 h-4 rounded-full bg-white transform transition-transform ${config.enableChaosMode ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </div>
              </label>
            </div>
          </div>

          {/* Agents */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-kiro-secondary flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Agentes
            </h3>
            
            <div>
              <label className="block text-xs text-kiro-muted mb-1">Máximo de Agentes Concurrentes</label>
              <input
                type="number"
                value={config.maxConcurrentAgents}
                onChange={(e) => setConfig({ ...config, maxConcurrentAgents: Number(e.target.value) })}
                className="w-full px-3 py-2 bg-kiro-card border border-kiro-border rounded-lg text-sm text-white focus:border-kiro-purple outline-none"
                min={1}
                max={10}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-kiro-border bg-kiro-card/50">
          <button 
            onClick={handleReset}
            className="px-4 py-2 text-sm text-kiro-muted hover:text-white transition-all"
          >
            Restaurar Valores
          </button>
          <div className="flex items-center gap-3">
            {saved && (
              <span className="text-sm text-kiro-success flex items-center gap-1">
                <Save className="w-4 h-4" />
                Guardado
              </span>
            )}
            <button 
              onClick={handleSave}
              className="px-4 py-2 bg-kiro-purple text-white rounded-lg text-sm font-medium hover:bg-kiro-purple/80 transition-all"
            >
              Guardar Configuración
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

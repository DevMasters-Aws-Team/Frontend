import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import { SystemConfigModal } from '../Admin/SystemConfigModal';
import { AWSCredentialsModal } from '../Admin/AWSCredentialsModal';
import { NotificationBell } from '../Notifications/NotificationBell';

/**
 * Componente Header: Renderiza el badge del Agente Carmen AWS, 
 * la campana de alertas e incidencias y el perfil del usuario DevMasters.
 */
export const Header: React.FC = () => {
  const { isAgentActive, toggleAgentStatus, soundsEnabled, toggleSounds } = useAppStore();
  const [showConfig, setShowConfig] = useState(false);
  const [showCredentials, setShowCredentials] = useState(false);

  const handleToggleAgent = () => {
    console.info('[CarmenAgent] Alternando estado activo/inactivo del Agente AWS');
    toggleAgentStatus();
  };

  return (
    <div className="h-12 px-6 flex items-center justify-end space-x-3 shrink-0 bg-transparent z-20">
      
      {/* INDICADOR DEL AGENTE CARMEN (IMAGEN Y PUNTO VERDE/ROJO DE ESTADO) */}
      <div 
        onClick={handleToggleAgent} 
        className="flex items-center space-x-2 bg-kiro-card border border-kiro-border hover:border-kiro-purple px-2.5 py-1 rounded-full cursor-pointer transition-all"
        title="Estado de Carmen Agente AWS (Haz clic para alternar Estado)"
      >
        <div className="relative w-6 h-6 shrink-0">
          <img 
            src="/assets/img/carmen-agent-avatar.jpeg" 
            alt="Carmen Agente AWS" 
            className="w-6 h-6 rounded-full object-cover border border-kiro-border" 
          />
          <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-black ${isAgentActive ? 'bg-kiro-success' : 'bg-kiro-danger'}`}></span>
        </div>
        <span className="text-xs font-bold text-white hidden sm:inline">Carmen AWS</span>
      </div>

      {/* Botón de Sonidos */}
      <button
        onClick={toggleSounds}
        className={`p-1.5 rounded-lg transition-all ${
          soundsEnabled
            ? 'text-kiro-success hover:bg-kiro-success/20'
            : 'text-kiro-muted hover:bg-kiro-hover'
        }`}
        title={soundsEnabled ? 'Sonidos activados (clic para desactivar)' : 'Sonidos desactivados (clic para activar)'}
      >
        {soundsEnabled ? (
          <Volume2 className="h-5 w-5" />
        ) : (
          <VolumeX className="h-5 w-5" />
        )}
      </button>

      {/* Campana de Notificaciones */}
      <NotificationBell />

      {/* BADGE DE PERFIL DE USUARIO */}
      <div className="relative group">
        <div className="flex items-center space-x-2 bg-kiro-card border border-kiro-border hover:border-kiro-purple px-2.5 py-1 rounded-full cursor-pointer transition-all">
          <div className="w-6 h-6 rounded-full bg-kiro-purple/30 text-kiro-purple flex items-center justify-center font-bold text-[10px] border border-kiro-purple">
            DM
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-bold text-white leading-tight">DevMasters</span>
            <span className="text-[9px] text-kiro-muted leading-tight">SRE Admin</span>
          </div>
        </div>

        {/* Menú Desplegable de Perfil */}
        <div className="absolute right-0 top-full mt-2 w-52 glass-card p-3 shadow-2xl border border-kiro-border opacity-0 group-hover:opacity-100 transition-all pointer-events-none group-hover:pointer-events-auto z-50 space-y-2">
          <div className="border-b border-kiro-border pb-2">
            <p className="text-xs font-bold text-white">DevMasters Admin</p>
            <p className="text-[10px] text-kiro-muted truncate">admin@devmasters.aws</p>
            <span className="text-[9px] bg-kiro-purple/20 text-kiro-secondary px-1.5 py-0.5 rounded font-mono font-bold mt-1 inline-block">Rol: Senior SRE Engineer</span>
          </div>
          <div className="text-[11px] space-y-1">
            <div 
              onClick={() => setShowConfig(true)}
              className="text-kiro-muted hover:text-white cursor-pointer py-1"
            >
              ⚙️ Configuración del Sistema
            </div>
            <div 
              onClick={() => setShowCredentials(true)}
              className="text-kiro-muted hover:text-white cursor-pointer py-1"
            >
              🔑 Claves de API AWS
            </div>
          </div>
        </div>
      </div>

      {/* Modales */}
      <SystemConfigModal isOpen={showConfig} onClose={() => setShowConfig(false)} />
      <AWSCredentialsModal isOpen={showCredentials} onClose={() => setShowCredentials(false)} />
    </div>
  );
};

import React from 'react';
import { MessageSquare, ListFilter, LayoutDashboard, AlertTriangle, Plus, LogOut, Menu } from 'lucide-react';
import { useAppStore, AppView } from '../../stores/appStore';

export const Sidebar: React.FC = () => {
  const { currentView, switchView, isSidebarOpen, toggleSidebar, logout } = useAppStore();

  const handleNav = (view: AppView) => {
    switchView(view);
  };

  return (
    <aside 
      className={`bg-kiro-sidebar border-r border-kiro-border flex flex-col justify-between p-3 transition-all duration-300 z-30 shrink-0 ${
        isSidebarOpen ? 'w-64' : 'w-16'
      }`}
    >
      <div className="space-y-4">
        
        {/* Header Sidebar: Alineado a la altura del TopBar (h-12) */}
        <div className="h-12 flex items-center px-1">
          <button 
            onClick={toggleSidebar} 
            title={isSidebarOpen ? "Ocultar menú" : "Expandir menú"} 
            className="p-1.5 text-kiro-muted hover:text-white rounded-lg hover:bg-kiro-hover transition-all mx-auto"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        <button 
          onClick={() => { switchView('chat'); }} 
          className="w-full flex items-center justify-center space-x-2 bg-kiro-hover hover:bg-kiro-border border border-kiro-border text-white text-xs font-semibold py-2.5 px-3 rounded-full transition-all"
        >
          <Plus className="h-4 w-4 text-kiro-purple shrink-0" />
          {isSidebarOpen && <span>Nuevo Chat</span>}
        </button>

        <nav className="space-y-1">
          <div 
            onClick={() => handleNav('chat')} 
            className={`sidebar-item ${currentView === 'chat' ? 'active' : ''}`}
          >
            <MessageSquare className="h-4 w-4 shrink-0" />
            {isSidebarOpen && <span>Chat con Carmen</span>}
          </div>

          <div 
            onClick={() => handleNav('logs')} 
            className={`sidebar-item ${currentView === 'logs' ? 'active' : ''}`}
          >
            <ListFilter className="h-4 w-4 shrink-0 text-kiro-purple" />
            {isSidebarOpen && <span>Explorador de Logs</span>}
          </div>

          <div 
            onClick={() => handleNav('dashboard')} 
            className={`sidebar-item ${currentView === 'dashboard' ? 'active' : ''}`}
          >
            <LayoutDashboard className="h-4 w-4 shrink-0 text-kiro-cyan" />
            {isSidebarOpen && <span>Dashboards & Gráficos</span>}
          </div>

          <div 
            onClick={() => handleNav('alerts')} 
            className={`sidebar-item justify-between ${currentView === 'alerts' ? 'active' : ''}`}
          >
            <div className="flex items-center space-x-3 overflow-hidden">
              <AlertTriangle className="h-4 w-4 text-kiro-danger shrink-0" />
              {isSidebarOpen && <span className="truncate">Alertas de Incidencias</span>}
            </div>
            {isSidebarOpen && (
              <span className="bg-kiro-danger text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">1</span>
            )}
          </div>
        </nav>

        {isSidebarOpen && (
          <div className="pt-3 border-t border-kiro-border space-y-1">
            <p className="text-[10px] font-bold text-kiro-muted uppercase tracking-wider px-2 mb-1">Historial de Consultas</p>
            <div onClick={() => handleNav('chat')} className="sidebar-item text-xs py-1.5 truncate">
              💬 Consultar sales-service (10m)
            </div>
            <div onClick={() => handleNav('chat')} className="sidebar-item text-xs py-1.5 truncate">
              💬 Latencia biometric-service (Ayer)
            </div>
            <div onClick={() => handleNav('chat')} className="sidebar-item text-xs py-1.5 truncate">
              💬 Timeout DB DynamoDB (2 días)
            </div>
          </div>
        )}

      </div>

      <div className="border-t border-kiro-border pt-3 text-xs">
        <button 
          onClick={logout} 
          className="sidebar-item w-full text-kiro-muted hover:text-kiro-danger hover:bg-kiro-danger/10 transition-all" 
          title="Cerrar Sesión"
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {isSidebarOpen && <span className="font-medium">Salir</span>}
        </button>
      </div>
    </aside>
  );
};

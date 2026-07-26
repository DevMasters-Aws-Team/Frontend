import React from 'react';
import { useAppStore } from './stores/appStore';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { LoginScreen } from './components/Login/LoginScreen';
import { DocModal } from './components/Modals/DocModal';
import { CarmenChat } from './components/Chat/CarmenChat';
import { LogsExplorer } from './components/Logs/LogsExplorer';
import { DashboardView } from './components/Dashboard/DashboardView';
import { AlertsView } from './components/Alerts/AlertsView';
import { NotificationToastContainer } from './components/Notifications/NotificationToast';

export const App: React.FC = () => {
  const { isAuthenticated, currentView } = useAppStore();

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  return (
    <div className="h-screen w-screen flex bg-black text-kiro-text overflow-hidden font-sans">
      
      {/* Sidebar Lateral en todo el alto desde top:0 */}
      <Sidebar />

      {/* Área Principal con la barra superior de acciones alineada a las barras de menú */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Acciones de la barra superior (Carmen AWS, Campana, Perfil DevMasters) alineados al icono de barras */}
        <Header />

        {/* Vista activa */}
        {currentView === 'chat' && <CarmenChat />}
        {currentView === 'logs' && <LogsExplorer />}
        {currentView === 'dashboard' && <DashboardView />}
        {currentView === 'alerts' && <AlertsView />}

      </div>

      {/* Modal RAG Global */}
      <DocModal />

      {/* Notificaciones Toast */}
      <NotificationToastContainer />

    </div>
  );
};

export default App;

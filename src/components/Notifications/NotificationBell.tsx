import React, { useState } from 'react';
import { Bell, Check, Trash2, Volume2, VolumeX } from 'lucide-react';
import { useAppStore } from '../../stores/appStore';

/**
 * Campana de notificaciones con panel desplegable
 * Muestra notificaciones recientes y permite activar/desactivar sonidos
 */
export const NotificationBell: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const notifications = useAppStore((state) => state.notifications);
  const unreadCount = useAppStore((state) => state.unreadCount);
  const markNotificationRead = useAppStore((state) => state.markNotificationRead);
  const clearNotifications = useAppStore((state) => state.clearNotifications);
  const soundsEnabled = useAppStore((state) => state.soundsEnabled);
  const toggleSounds = useAppStore((state) => state.toggleSounds);
  const switchView = useAppStore((state) => state.switchView);

  const count = unreadCount();

  const handleNotificationClick = (id: string) => {
    markNotificationRead(id);
  };

  const handleViewAll = () => {
    setIsOpen(false);
    switchView('alerts');
  };

  return (
    <div className="relative">
      {/* Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-1.5 text-kiro-muted hover:text-white rounded-lg hover:bg-kiro-hover transition-all"
        title="Notificaciones"
      >
        <Bell className="h-5 w-5" />
        {count > 0 && (
          <span className="absolute top-1 right-1 w-4 h-4 bg-kiro-danger rounded-full text-[9px] font-bold text-white flex items-center justify-center animate-pulse">
            {count > 9 ? '9+' : count}
          </span>
        )}
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Panel */}
          <div className="absolute right-0 top-full mt-2 w-80 glass-card border border-kiro-border shadow-2xl z-50 rounded-xl overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-kiro-border">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-kiro-purple" />
                <span className="text-sm font-bold text-white">Notificaciones</span>
                {count > 0 && (
                  <span className="bg-kiro-danger text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {count}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                {/* Sound Toggle */}
                <button
                  onClick={toggleSounds}
                  className={`p-1.5 rounded-lg transition-all ${
                    soundsEnabled
                      ? 'text-kiro-success hover:bg-kiro-success/20'
                      : 'text-kiro-muted hover:bg-kiro-hover'
                  }`}
                  title={soundsEnabled ? 'Sonidos activados' : 'Sonidos desactivados'}
                >
                  {soundsEnabled ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <VolumeX className="w-4 h-4" />
                  )}
                </button>
                {notifications.length > 0 && (
                  <button
                    onClick={clearNotifications}
                    className="p-1.5 text-kiro-muted hover:text-kiro-danger hover:bg-kiro-hover rounded-lg transition-all"
                    title="Limpiar notificaciones"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Notifications List */}
            <div className="max-h-80 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-6 text-center">
                  <Bell className="w-8 h-8 text-kiro-muted mx-auto mb-2 opacity-50" />
                  <p className="text-xs text-kiro-muted">No hay notificaciones</p>
                </div>
              ) : (
                notifications.slice(0, 10).map((notification) => (
                  <div
                    key={notification.id}
                    onClick={() => handleNotificationClick(notification.id)}
                    className={`
                      px-4 py-3 border-b border-kiro-border/50 cursor-pointer
                      hover:bg-kiro-hover transition-all
                      ${!notification.read ? 'bg-kiro-purple/5' : ''}
                    `}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`
                        w-2 h-2 rounded-full mt-1.5 shrink-0
                        ${!notification.read ? 'bg-kiro-purple' : 'bg-transparent'}
                      `} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-white truncate">
                          {notification.title}
                        </p>
                        <p className="text-[11px] text-kiro-muted mt-0.5 line-clamp-2">
                          {notification.message}
                        </p>
                        <p className="text-[10px] text-kiro-muted mt-1">
                          {new Date(notification.timestamp).toLocaleTimeString('es-PE')}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {notifications.length > 0 && (
              <div className="px-4 py-2 border-t border-kiro-border bg-kiro-card/50">
                <button
                  onClick={handleViewAll}
                  className="w-full text-center text-xs text-kiro-purple hover:text-white transition-all py-1"
                >
                  Ver todas las alertas
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

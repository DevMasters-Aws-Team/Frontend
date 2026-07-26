import React, { useEffect, useState } from 'react';
import { X, AlertTriangle, CheckCircle, Info, AlertOctagon } from 'lucide-react';
import { useAppStore, Notification } from '../../stores/appStore';

interface ToastProps {
  notification: Notification;
  onDismiss: (id: string) => void;
}

const Toast: React.FC<ToastProps> = ({ notification, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Auto-dismiss after 5 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onDismiss(notification.id), 300);
    }, 5000);

    return () => clearTimeout(timer);
  }, [notification.id, onDismiss]);

  const getIcon = () => {
    switch (notification.type) {
      case 'error':
        return <AlertOctagon className="w-5 h-5 text-kiro-danger" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-kiro-warning" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-kiro-success" />;
      default:
        return <Info className="w-5 h-5 text-kiro-purple" />;
    }
  };

  const getBorderColor = () => {
    switch (notification.type) {
      case 'error':
        return 'border-kiro-danger';
      case 'warning':
        return 'border-kiro-warning';
      case 'success':
        return 'border-kiro-success';
      default:
        return 'border-kiro-purple';
    }
  };

  const getBgColor = () => {
    switch (notification.type) {
      case 'error':
        return 'bg-kiro-danger/10';
      case 'warning':
        return 'bg-kiro-warning/10';
      case 'success':
        return 'bg-kiro-success/10';
      default:
        return 'bg-kiro-purple/10';
    }
  };

  return (
    <div
      className={`
        transform transition-all duration-300 ease-in-out
        ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
        w-80 glass-card border ${getBorderColor()} ${getBgColor()} p-4 shadow-2xl
      `}
    >
      <div className="flex items-start gap-3">
        <div className="shrink-0 mt-0.5">
          {getIcon()}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-white truncate">{notification.title}</p>
          <p className="text-xs text-kiro-muted mt-1 line-clamp-2">{notification.message}</p>
          <p className="text-[10px] text-kiro-muted mt-2">
            {new Date(notification.timestamp).toLocaleTimeString('es-PE')}
          </p>
        </div>
        <button
          onClick={() => {
            setIsVisible(false);
            setTimeout(() => onDismiss(notification.id), 300);
          }}
          className="shrink-0 text-kiro-muted hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

/**
 * Contenedor de notificaciones Toast
 * Muestra notificaciones en tiempo real en la esquina superior derecha
 */
export const NotificationToastContainer: React.FC = () => {
  const notifications = useAppStore((state) => state.notifications);
  const markNotificationRead = useAppStore((state) => state.markNotificationRead);

  // Solo mostrar las no leídas (máximo 3 visibles)
  const visibleNotifications = notifications
    .filter((n) => !n.read)
    .slice(0, 3);

  if (visibleNotifications.length === 0) {
    return null;
  }

  return (
    <div className="fixed top-16 right-4 z-50 space-y-3">
      {visibleNotifications.map((notification) => (
        <Toast
          key={notification.id}
          notification={notification}
          onDismiss={markNotificationRead}
        />
      ))}
    </div>
  );
};

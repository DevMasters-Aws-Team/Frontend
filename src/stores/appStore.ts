import { create } from 'zustand';
import { DocItem } from '../types/docs';

export type AppView = 'chat' | 'logs' | 'dashboard' | 'alerts';

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: number;
  read: boolean;
}

export interface AppState {
  // Estado de Autenticación
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;

  // Estado del Agente Carmen AWS
  isAgentActive: boolean;
  toggleAgentStatus: () => void;

  // Sonidos de notificación
  soundsEnabled: boolean;
  toggleSounds: () => void;

  // Notificaciones
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
  unreadCount: () => number;

  // Navegación
  currentView: AppView;
  switchView: (view: AppView) => void;
  isSidebarOpen: boolean;
  toggleSidebar: () => void;

  // Biblioteca de Documentación RAG
  availableDocs: DocItem[];
  attachedDocs: DocItem[];
  tempSelectedDocIDs: Set<string>;
  isDocModalOpen: boolean;
  openDocModal: () => void;
  closeDocModal: () => void;
  toggleDocSelectionInModal: (docId: string) => void;
  confirmDocSelection: () => void;
  removeAttachedDoc: (docId: string) => void;
  deleteDocFromLibrary: (docId: string) => void;
  addUploadedDocsToLibrary: (newDocs: DocItem[]) => void;

  // Filtro Temporal de Dashboards
  dashboardTimeFilter: string;
  customDateRange: { from: string; to: string };
  setDashboardTimeFilter: (filter: string) => void;
  setCustomDateRange: (from: string, to: string) => void;

  // Filtro cruzado persistente de logs desde Dashboard
  selectedServiceLogFilter: string | null;
  setSelectedServiceLogFilter: (service: string | null) => void;
}

const INITIAL_DOCS: DocItem[] = [
  { id: 'doc-1', name: 'Arquitectura_SRE_16_Microservicios.pdf', size: '1.4 MB', type: 'pdf', desc: 'Diagrama de flujo, topología de red AWS e integración de eventos CloudWatch' },
  { id: 'doc-2', name: 'Manual_Operatividad_DynamoDB_Timeouts.md', size: '480 KB', type: 'md', desc: 'Guía de resolución de cuellos de botella en tablas DynamoDB de alta demanda' },
  { id: 'doc-3', name: 'Politicas_Escalamiento_AutoScaling_ECS.pdf', size: '2.1 MB', type: 'pdf', desc: 'Métricas objetivo de CPU/Memoria y reglas de subida de instancias de tareas' }
];

/**
 * Store Global Zustand para el manejo de estado de la aplicación Kiro
 */
export const useAppStore = create<AppState>((set, get) => ({
  // Estado de Autenticación
  isAuthenticated: false,
  login: () => {
    console.info('[Store] Sesión iniciada con éxito');
    set({ isAuthenticated: true });
  },
  logout: () => {
    console.info('[Store] Cerrando sesión del sistema');
    set({ isAuthenticated: false });
  },

  // Estado del Agente Carmen AWS
  isAgentActive: true,
  toggleAgentStatus: () => {
    const nextState = !get().isAgentActive;
    console.info('[Store] Estado de Carmen Agente AWS cambiado a:', nextState ? 'ACTIVO (Verde)' : 'INACTIVO (Rojo)');
    set({ isAgentActive: nextState });
  },

  // Sonidos de notificación
  soundsEnabled: true,
  toggleSounds: () => {
    const nextState = !get().soundsEnabled;
    console.info('[Store] Sonidos de notificación:', nextState ? 'ACTIVADOS' : 'DESACTIVADOS');
    set({ soundsEnabled: nextState });
  },

  // Notificaciones
  notifications: [],
  addNotification: (notification) => {
    const newNotification: Notification = {
      ...notification,
      id: 'notif_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      read: false,
    };
    console.info('[Store] Nueva notificación:', notification.title);
    set({ notifications: [newNotification, ...get().notifications].slice(0, 50) }); // Max 50 notificaciones
  },
  markNotificationRead: (id) => {
    set({
      notifications: get().notifications.map(n => 
        n.id === id ? { ...n, read: true } : n
      )
    });
  },
  clearNotifications: () => {
    console.info('[Store] Limpiando todas las notificaciones');
    set({ notifications: [] });
  },
  unreadCount: () => {
    return get().notifications.filter(n => !n.read).length;
  },

  // Navegación
  currentView: 'dashboard',
  switchView: (view: AppView) => {
    console.info('[Store] Cambiando vista a:', view);
    set({ currentView: view });
  },
  isSidebarOpen: true,
  toggleSidebar: () => {
    const nextState = !get().isSidebarOpen;
    console.info('[Store] Sidebar colapsado:', !nextState);
    set({ isSidebarOpen: nextState });
  },

  // Biblioteca RAG
  availableDocs: INITIAL_DOCS,
  attachedDocs: [],
  tempSelectedDocIDs: new Set<string>(),
  isDocModalOpen: false,

  openDocModal: () => {
    const currentAttachedIDs = new Set(get().attachedDocs.map(d => d.id));
    console.info('[RAG Modal] Abriendo modal RAG con documentos seleccionados:', Array.from(currentAttachedIDs));
    set({
      isDocModalOpen: true,
      tempSelectedDocIDs: currentAttachedIDs
    });
  },

  closeDocModal: () => {
    console.info('[RAG Modal] Cerrando modal RAG');
    set({ isDocModalOpen: false });
  },

  toggleDocSelectionInModal: (docId: string) => {
    const currentTemp = new Set(get().tempSelectedDocIDs);
    if (currentTemp.has(docId)) {
      currentTemp.delete(docId);
    } else {
      currentTemp.add(docId);
    }
    set({ tempSelectedDocIDs: currentTemp });
  },

  confirmDocSelection: () => {
    const { availableDocs, tempSelectedDocIDs } = get();
    const newAttached = availableDocs.filter(d => tempSelectedDocIDs.has(d.id));
    console.info('[RAG Modal] Documentos adjuntados al Chat:', newAttached.map(d => d.name));
    set({
      attachedDocs: newAttached,
      isDocModalOpen: false
    });
  },

  removeAttachedDoc: (docId: string) => {
    console.info('[RAG] Removiendo documento adjunto:', docId);
    const updatedTemp = new Set(get().tempSelectedDocIDs);
    updatedTemp.delete(docId);
    set({
      attachedDocs: get().attachedDocs.filter(d => d.id !== docId),
      tempSelectedDocIDs: updatedTemp
    });
  },

  deleteDocFromLibrary: (docId: string) => {
    console.info('[RAG] Eliminando permanentemente documento de la biblioteca vectorial:', docId);
    const updatedAvailable = get().availableDocs.filter(d => d.id !== docId);
    const updatedAttached = get().attachedDocs.filter(d => d.id !== docId);
    const updatedTemp = new Set(get().tempSelectedDocIDs);
    updatedTemp.delete(docId);

    set({
      availableDocs: updatedAvailable,
      attachedDocs: updatedAttached,
      tempSelectedDocIDs: updatedTemp
    });
  },

  addUploadedDocsToLibrary: (newDocs: DocItem[]) => {
    console.info('[RAG] Indexando nuevos documentos subidos:', newDocs.map(d => d.name));
    const updatedAvailable = [...get().availableDocs, ...newDocs];
    const updatedTemp = new Set(get().tempSelectedDocIDs);
    newDocs.forEach(d => updatedTemp.add(d.id));

    set({
      availableDocs: updatedAvailable,
      tempSelectedDocIDs: updatedTemp
    });
  },

  // Filtro Temporal
  dashboardTimeFilter: '1h',
  customDateRange: { from: '2026-07-22', to: '2026-07-23' },

  setDashboardTimeFilter: (filter: string) => {
    console.info('[Metrics] Filtro de tiempo actualizado:', filter);
    set({ dashboardTimeFilter: filter });
  },

  setCustomDateRange: (from: string, to: string) => {
    console.info('[Metrics] Rango personalizado de fechas:', from, 'a', to);
    set({
      customDateRange: { from, to },
      dashboardTimeFilter: 'custom'
    });
  },

  selectedServiceLogFilter: null,
  setSelectedServiceLogFilter: (service: string | null) => {
    console.info('[Store] Guardando filtro cruzado de log para microservicio:', service);
    set({ selectedServiceLogFilter: service });
  }
}));

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ActivityType, Client, FilterOptions, PipelineStage, Property, ScheduledTour, ViewMode } from '../types';
import { INITIAL_CLIENTS, INITIAL_PROPERTIES } from '../data/mockData';

interface CRMState {
  clients: Client[];
  properties: Property[];
  activeView: ViewMode;
  selectedClientId: string | null;
  
  // Modals & Sliders
  isAddClientOpen: boolean;
  isLogActivityOpen: boolean;
  isScheduleTourOpen: boolean;
  isAIAssistantOpen: boolean;
  isAddPropertyOpen: boolean;

  // Filters
  filters: FilterOptions;

  // Actions
  setActiveView: (view: ViewMode) => void;
  setSelectedClientId: (id: string | null) => void;
  
  setAddClientOpen: (open: boolean) => void;
  setLogActivityOpen: (open: boolean) => void;
  setScheduleTourOpen: (open: boolean) => void;
  setAIAssistantOpen: (open: boolean) => void;
  setAddPropertyOpen: (open: boolean) => void;

  setFilters: (filters: Partial<FilterOptions>) => void;
  resetFilters: () => void;

  // Client CRUD & Pipeline Actions
  updateClientStage: (clientId: string, newStage: PipelineStage) => void;
  addClient: (data: Omit<Client, 'id' | 'createdAt' | 'lastActivityAt' | 'activities' | 'tours' | 'savedPropertyIds'>) => Client;
  updateClient: (clientId: string, data: Partial<Client>) => void;
  deleteClient: (clientId: string) => void;

  // Activities & Tours
  addActivityLog: (clientId: string, type: ActivityType, summary: string, details?: string) => void;
  addTour: (clientId: string, tour: Omit<ScheduledTour, 'id' | 'clientId' | 'status'>) => void;
  updateTourStatus: (clientId: string, tourId: string, status: 'Upcoming' | 'Completed' | 'Cancelled') => void;
  toggleSaveProperty: (clientId: string, propertyId: string) => void;

  // Property Actions
  addProperty: (property: Omit<Property, 'id'>) => void;
}

const initialFilters: FilterOptions = {
  searchQuery: '',
  stage: 'All',
  tag: 'All',
  minBudget: 0,
  maxBudget: 10000000,
  sortBy: 'lastActivity',
  sortOrder: 'desc'
};

export const useCRMStore = create<CRMState>()(
  persist(
    (set, get) => ({
      clients: INITIAL_CLIENTS,
      properties: INITIAL_PROPERTIES,
      activeView: 'kanban',
      selectedClientId: null,

      isAddClientOpen: false,
      isLogActivityOpen: false,
      isScheduleTourOpen: false,
      isAIAssistantOpen: false,
      isAddPropertyOpen: false,

      filters: initialFilters,

      setActiveView: (view) => set({ activeView: view }),
      setSelectedClientId: (id) => set({ selectedClientId: id }),

      setAddClientOpen: (open) => set({ isAddClientOpen: open }),
      setLogActivityOpen: (open) => set({ isLogActivityOpen: open }),
      setScheduleTourOpen: (open) => set({ isScheduleTourOpen: open }),
      setAIAssistantOpen: (open) => set({ isAIAssistantOpen: open }),
      setAddPropertyOpen: (open) => set({ isAddPropertyOpen: open }),

      setFilters: (newFilters) => set((state) => ({ filters: { ...state.filters, ...newFilters } })),
      resetFilters: () => set({ filters: initialFilters }),

      updateClientStage: (clientId, newStage) => {
        set((state) => {
          const now = new Date().toISOString();
          return {
            clients: state.clients.map((client) => {
              if (client.id !== clientId) return client;
              const oldStage = client.stage;
              if (oldStage === newStage) return client;

              const stageActivity = {
                id: `act-${Date.now()}`,
                clientId,
                type: 'Stage Change' as ActivityType,
                summary: `Moved pipeline stage from ${oldStage} to ${newStage}`,
                timestamp: now,
                agentName: 'Sarah Jenkins'
              };

              return {
                ...client,
                stage: newStage,
                lastActivityAt: now,
                activities: [stageActivity, ...client.activities]
              };
            })
          };
        });
      },

      addClient: (data) => {
        const now = new Date().toISOString();
        const newClient: Client = {
          ...data,
          id: `client-${Date.now()}`,
          createdAt: now,
          lastActivityAt: now,
          activities: [
            {
              id: `act-${Date.now()}`,
              clientId: `client-${Date.now()}`,
              type: 'Call',
              summary: 'Client created in CRM',
              details: `Initial pipeline stage set to ${data.stage}.`,
              timestamp: now,
              agentName: 'Sarah Jenkins'
            }
          ],
          tours: [],
          savedPropertyIds: []
        };

        set((state) => ({
          clients: [newClient, ...state.clients]
        }));

        return newClient;
      },

      updateClient: (clientId, data) => {
        set((state) => ({
          clients: state.clients.map((c) => (c.id === clientId ? { ...c, ...data } : c))
        }));
      },

      deleteClient: (clientId) => {
        set((state) => ({
          clients: state.clients.filter((c) => c.id !== clientId),
          selectedClientId: state.selectedClientId === clientId ? null : state.selectedClientId
        }));
      },

      addActivityLog: (clientId, type, summary, details) => {
        const now = new Date().toISOString();
        const newLog = {
          id: `act-${Date.now()}`,
          clientId,
          type,
          summary,
          details,
          timestamp: now,
          agentName: 'Sarah Jenkins'
        };

        set((state) => ({
          clients: state.clients.map((client) => {
            if (client.id !== clientId) return client;
            return {
              ...client,
              lastActivityAt: now,
              activities: [newLog, ...client.activities]
            };
          })
        }));
      },

      addTour: (clientId, tourData) => {
        const newTour: ScheduledTour = {
          ...tourData,
          id: `tour-${Date.now()}`,
          clientId,
          status: 'Upcoming'
        };

        const now = new Date().toISOString();
        const tourActivity = {
          id: `act-${Date.now()}`,
          clientId,
          type: 'Meeting' as ActivityType,
          summary: `Scheduled Tour for ${tourData.propertyTitle}`,
          details: `Date/Time: ${new Date(tourData.scheduledAt).toLocaleString()}. Notes: ${tourData.notes || 'None'}`,
          timestamp: now,
          agentName: 'Sarah Jenkins'
        };

        set((state) => ({
          clients: state.clients.map((client) => {
            if (client.id !== clientId) return client;
            return {
              ...client,
              lastActivityAt: now,
              tours: [newTour, ...client.tours],
              activities: [tourActivity, ...client.activities]
            };
          })
        }));
      },

      updateTourStatus: (clientId, tourId, status) => {
        set((state) => ({
          clients: state.clients.map((client) => {
            if (client.id !== clientId) return client;
            return {
              ...client,
              tours: client.tours.map((tour) => (tour.id === tourId ? { ...tour, status } : tour))
            };
          })
        }));
      },

      toggleSaveProperty: (clientId, propertyId) => {
        set((state) => ({
          clients: state.clients.map((client) => {
            if (client.id !== clientId) return client;
            const exists = client.savedPropertyIds.includes(propertyId);
            const updated = exists
              ? client.savedPropertyIds.filter((id) => id !== propertyId)
              : [...client.savedPropertyIds, propertyId];
            return { ...client, savedPropertyIds: updated };
          })
        }));
      },

      addProperty: (propertyData) => {
        const newProperty: Property = {
          ...propertyData,
          id: `prop-${Date.now()}`
        };
        set((state) => ({
          properties: [newProperty, ...state.properties]
        }));
      }
    }),
    {
      name: 'estatepulse-crm-storage-v1'
    }
  )
);

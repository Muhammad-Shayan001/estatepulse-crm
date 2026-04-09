import React from 'react';
import { useCRMStore } from './store/crmStore';
import { Header } from './components/Header';
import { MetricsBar } from './components/MetricsBar';
import { TodaysTasksWidget } from './components/TodaysTasksWidget';
import { FilterBar } from './components/FilterBar';
import { KanbanBoard } from './components/KanbanBoard';
import { StatusTable } from './components/StatusTable';
import { PropertyCatalog } from './components/PropertyCatalog';
import { AnalyticsView } from './components/AnalyticsView';
import { ClientDetailSlideOver } from './components/ClientDetailSlideOver';
import { AddClientModal } from './components/AddClientModal';
import { LogActivityModal } from './components/LogActivityModal';
import { ScheduleTourModal } from './components/ScheduleTourModal';
import { AIAssistantDrawer } from './components/AIAssistantDrawer';
import { AddPropertyModal } from './components/AddPropertyModal';

export default function App() {
  const activeView = useCRMStore((state) => state.activeView);

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-[#1F2937] font-sans flex flex-col antialiased selection:bg-amber-100 selection:text-amber-900">
      
      {/* Navigation Header */}
      <Header />

      {/* Real-time Agent Metrics Bar */}
      <MetricsBar />

      {/* Today's Tasks & Tours Action Items Widget */}
      <TodaysTasksWidget />

      {/* Global Filter & Preset Controls (visible for Kanban and Table views) */}
      {(activeView === 'kanban' || activeView === 'table') && <FilterBar />}

      {/* Main View Area */}
      <main className="flex-1 flex flex-col">
        {activeView === 'kanban' && <KanbanBoard />}
        {activeView === 'table' && <StatusTable />}
        {activeView === 'properties' && <PropertyCatalog />}
        {activeView === 'analytics' && <AnalyticsView />}
      </main>

      {/* Client Detail Slide-Over Drawer */}
      <ClientDetailSlideOver />

      {/* Modal Dialogs */}
      <AddClientModal />
      <LogActivityModal />
      <ScheduleTourModal />
      <AIAssistantDrawer />
      <AddPropertyModal />

    </div>
  );
}

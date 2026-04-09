import React from 'react';
import { useCRMStore } from '../store/crmStore';
import { KanbanColumn } from './KanbanColumn';
import { PipelineStage } from '../types';

export const KanbanBoard: React.FC = () => {
  const { clients, filters } = useCRMStore();

  const primaryStages: PipelineStage[] = ['New', 'Contacted', 'Touring', 'Closed'];

  // Apply filters
  const filteredClients = clients.filter((client) => {
    // Search query filter
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      const matchName = client.name.toLowerCase().includes(q);
      const matchEmail = client.email.toLowerCase().includes(q);
      const matchPhone = client.phone.includes(q);
      const matchLocation = client.preferredLocations.some((loc) => loc.toLowerCase().includes(q));
      if (!matchName && !matchEmail && !matchPhone && !matchLocation) return false;
    }

    // Stage filter
    if (filters.stage !== 'All' && client.stage !== filters.stage) {
      return false;
    }

    // Tag filter
    if (filters.tag !== 'All' && !client.tags.includes(filters.tag)) {
      return false;
    }

    // Budget filter
    if (client.budgetMax < filters.minBudget) {
      return false;
    }

    return true;
  });

  // Sort filtered clients
  const sortedClients = [...filteredClients].sort((a, b) => {
    if (filters.sortBy === 'dealValue') {
      return filters.sortOrder === 'desc' ? b.dealValue - a.dealValue : a.dealValue - b.dealValue;
    }
    if (filters.sortBy === 'leadScore') {
      return filters.sortOrder === 'desc' ? b.leadScore - a.leadScore : a.leadScore - b.leadScore;
    }
    if (filters.sortBy === 'name') {
      return filters.sortOrder === 'desc' ? b.name.localeCompare(a.name) : a.name.localeCompare(b.name);
    }
    // Default: lastActivity
    return new Date(b.lastActivityAt).getTime() - new Date(a.lastActivityAt).getTime();
  });

  return (
    <div className="flex-1 p-4 sm:p-6 overflow-x-auto bg-[#F5F6F8]">
      <div className="max-w-7xl mx-auto h-[calc(100vh-230px)] min-h-[500px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 h-full">
          {primaryStages.map((stage) => {
            const stageClients = sortedClients.filter((c) => c.stage === stage);
            return <KanbanColumn key={stage} stage={stage} clients={stageClients} />;
          })}
        </div>
      </div>
    </div>
  );
};

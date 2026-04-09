import React from 'react';
import { Client, PipelineStage } from '../types';
import { LeadCard } from './LeadCard';
import { formatCompactCurrency } from '../utils/formatters';
import { UserPlus } from 'lucide-react';
import { useCRMStore } from '../store/crmStore';

interface KanbanColumnProps {
  stage: PipelineStage;
  clients: Client[];
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({ stage, clients }) => {
  const setAddClientOpen = useCRMStore((state) => state.setAddClientOpen);

  const stageConfig: Record<
    PipelineStage,
    { label: string; badgeBg: string; text: string; border: string; dot: string }
  > = {
    New: {
      label: 'New Leads',
      badgeBg: 'bg-indigo-50',
      text: 'text-indigo-900',
      border: 'border-indigo-200',
      dot: 'bg-indigo-500'
    },
    Contacted: {
      label: 'Contacted & Qualified',
      badgeBg: 'bg-blue-50',
      text: 'text-blue-900',
      border: 'border-blue-200',
      dot: 'bg-blue-500'
    },
    Touring: {
      label: 'Active Touring',
      badgeBg: 'bg-amber-50',
      text: 'text-amber-900',
      border: 'border-amber-200',
      dot: 'bg-amber-500'
    },
    Closed: {
      label: 'Closed / Under Contract',
      badgeBg: 'bg-emerald-50',
      text: 'text-emerald-900',
      border: 'border-emerald-200',
      dot: 'bg-emerald-500'
    },
    Lost: {
      label: 'Archived / Lost',
      badgeBg: 'bg-gray-50',
      text: 'text-gray-700',
      border: 'border-gray-200',
      dot: 'bg-gray-400'
    }
  };

  const config = stageConfig[stage] || stageConfig['New'];
  const totalValue = clients.reduce((acc, c) => acc + (c.dealValue || 0), 0);

  return (
    <div className="flex flex-col h-full bg-gray-100/70 border border-gray-200/80 rounded-xl p-3 min-w-[280px] w-full max-w-sm shrink-0">
      
      {/* Column Header */}
      <div className="flex items-center justify-between pb-3 mb-2 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${config.dot}`}></span>
          <h3 className="font-bold text-gray-900 text-sm">{config.label}</h3>
          <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${config.badgeBg} ${config.text} border ${config.border}`}>
            {clients.length}
          </span>
        </div>

        <span className="text-xs font-bold text-gray-700">
          {formatCompactCurrency(totalValue)}
        </span>
      </div>

      {/* Cards List */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-thin">
        {clients.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-6 text-center border-2 border-dashed border-gray-200 rounded-xl bg-white/50">
            <p className="text-xs text-gray-400 mb-2">No leads in {stage}</p>
            {stage === 'New' && (
              <button
                onClick={() => setAddClientOpen(true)}
                className="text-xs font-semibold text-amber-600 hover:underline flex items-center gap-1"
              >
                <UserPlus className="w-3.5 h-3.5" /> Add Lead
              </button>
            )}
          </div>
        ) : (
          clients.map((client) => (
            <LeadCard key={client.id} client={client} />
          ))
        )}
      </div>

    </div>
  );
};

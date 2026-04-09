import React, { useState } from 'react';
import { 
  ChevronDown, 
  MapPin, 
  Phone, 
  Mail, 
  Award, 
  Calendar, 
  MoreHorizontal, 
  Sparkles,
  Search,
  CheckCircle2
} from 'lucide-react';
import { useCRMStore } from '../store/crmStore';
import { Client, PipelineStage } from '../types';
import { formatCurrency, formatDate, formatTimeAgo } from '../utils/formatters';

export const StatusTable: React.FC = () => {
  const { 
    clients, 
    filters, 
    setSelectedClientId, 
    updateClientStage,
    setLogActivityOpen,
    setAIAssistantOpen 
  } = useCRMStore();

  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Apply filters
  const filteredClients = clients.filter((client) => {
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      const matchName = client.name.toLowerCase().includes(q);
      const matchEmail = client.email.toLowerCase().includes(q);
      const matchPhone = client.phone.includes(q);
      if (!matchName && !matchEmail && !matchPhone) return false;
    }
    if (filters.stage !== 'All' && client.stage !== filters.stage) return false;
    if (filters.tag !== 'All' && !client.tags.includes(filters.tag)) return false;
    if (client.budgetMax < filters.minBudget) return false;
    return true;
  });

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredClients.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredClients.map((c) => c.id));
    }
  };

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const stages: PipelineStage[] = ['New', 'Contacted', 'Touring', 'Closed'];

  const getStageBadgeStyle = (stage: PipelineStage) => {
    switch (stage) {
      case 'New':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Contacted':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Touring':
        return 'bg-amber-50 text-amber-800 border-amber-300';
      case 'Closed':
        return 'bg-emerald-50 text-emerald-800 border-emerald-300';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="flex-1 p-4 sm:p-6 bg-[#F5F6F8]">
      <div className="max-w-7xl mx-auto bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
        
        {/* Table Header Bar */}
        <div className="p-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3 bg-gray-50/50">
          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-900 text-sm">Lead Directory & Status Table</span>
            <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-gray-200 text-gray-700">
              {filteredClients.length} entries
            </span>
          </div>

          {selectedIds.length > 0 && (
            <div className="flex items-center gap-2 text-xs font-medium text-amber-900 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200">
              <span>{selectedIds.length} selected</span>
              <button
                onClick={() => setSelectedIds([])}
                className="text-amber-700 hover:underline font-semibold ml-2"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-gray-100/80 text-gray-600 font-semibold uppercase tracking-wider border-b border-gray-200">
                <th className="p-3 w-10 text-center">
                  <input
                    type="checkbox"
                    checked={selectedIds.length > 0 && selectedIds.length === filteredClients.length}
                    onChange={toggleSelectAll}
                    className="rounded text-amber-500 focus:ring-amber-500 cursor-pointer"
                  />
                </th>
                <th className="p-3">Client</th>
                <th className="p-3">Pipeline Stage</th>
                <th className="p-3">Deal Size</th>
                <th className="p-3">Budget Range</th>
                <th className="p-3">Preferred Location</th>
                <th className="p-3">Lead Score</th>
                <th className="p-3">Last Activity</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredClients.length === 0 ? (
                <tr>
                  <td colSpan={9} className="p-8 text-center text-gray-400">
                    No matching client records found.
                  </td>
                </tr>
              ) : (
                filteredClients.map((client) => {
                  const isSelected = selectedIds.includes(client.id);
                  const upcomingTour = client.tours.find((t) => t.status === 'Upcoming');

                  return (
                    <tr
                      key={client.id}
                      onClick={() => setSelectedClientId(client.id)}
                      className={`hover:bg-amber-50/40 transition-colors cursor-pointer ${
                        isSelected ? 'bg-amber-50/60' : 'bg-white'
                      }`}
                    >
                      {/* Checkbox */}
                      <td className="p-3 text-center" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelectOne(client.id)}
                          className="rounded text-amber-500 focus:ring-amber-500 cursor-pointer"
                        />
                      </td>

                      {/* Client Info */}
                      <td className="p-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={client.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80'}
                            alt={client.name}
                            className="w-9 h-9 rounded-full object-cover border border-gray-200 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-bold text-gray-900 text-xs hover:text-amber-600 transition-colors">
                              {client.name}
                            </p>
                            <p className="text-[11px] text-gray-500 truncate">{client.email}</p>
                          </div>
                        </div>
                      </td>

                      {/* Stage Dropdown */}
                      <td className="p-3" onClick={(e) => e.stopPropagation()}>
                        <select
                          value={client.stage}
                          onChange={(e) => updateClientStage(client.id, e.target.value as PipelineStage)}
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStageBadgeStyle(
                            client.stage
                          )} focus:outline-none cursor-pointer`}
                        >
                          {stages.map((stg) => (
                            <option key={stg} value={stg}>
                              {stg}
                            </option>
                          ))}
                        </select>
                      </td>

                      {/* Deal Value */}
                      <td className="p-3 font-bold text-gray-900">
                        {formatCurrency(client.dealValue)}
                      </td>

                      {/* Budget Range */}
                      <td className="p-3 text-gray-600">
                        ${(client.budgetMin / 1000).toFixed(0)}k - ${(client.budgetMax / 1000).toFixed(0)}k
                      </td>

                      {/* Preferred Location */}
                      <td className="p-3">
                        <div className="flex items-center gap-1 text-gray-700 font-medium">
                          <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span className="truncate max-w-[140px]">{client.preferredLocations[0] || 'Austin'}</span>
                        </div>
                      </td>

                      {/* Lead Score */}
                      <td className="p-3">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-gray-900">{client.leadScore}</span>
                          <div className="w-16 bg-gray-200 h-1.5 rounded-full overflow-hidden">
                            <div
                              className="bg-amber-500 h-full rounded-full"
                              style={{ width: `${client.leadScore}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>

                      {/* Last Activity */}
                      <td className="p-3 text-gray-500 whitespace-nowrap">
                        {formatTimeAgo(client.lastActivityAt)}
                      </td>

                      {/* Actions */}
                      <td className="p-3 text-right" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => setSelectedClientId(client.id)}
                          className="px-2.5 py-1 text-xs font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-md transition-colors"
                        >
                          Details
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

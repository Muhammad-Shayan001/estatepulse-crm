import React from 'react';
import { 
  Phone, 
  Calendar, 
  Sparkles, 
  ChevronRight, 
  MapPin, 
  Home, 
  Award,
  MoreVertical
} from 'lucide-react';
import { Client, PipelineStage } from '../types';
import { useCRMStore } from '../store/crmStore';
import { formatCompactCurrency, formatTimeAgo } from '../utils/formatters';

interface LeadCardProps {
  client: Client;
}

export const LeadCard: React.FC<LeadCardProps> = ({ client }) => {
  const { 
    setSelectedClientId, 
    updateClientStage, 
    setLogActivityOpen,
    setScheduleTourOpen,
    setAIAssistantOpen
  } = useCRMStore();

  const stages: PipelineStage[] = ['New', 'Contacted', 'Touring', 'Closed'];

  const upcomingTour = client.tours.find((t) => t.status === 'Upcoming');

  const getScoreBadgeColor = (score: number) => {
    if (score >= 85) return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    if (score >= 70) return 'bg-amber-100 text-amber-800 border-amber-200';
    return 'bg-gray-100 text-gray-700 border-gray-200';
  };

  return (
    <div
      onClick={() => setSelectedClientId(client.id)}
      className="bg-white rounded-xl border border-gray-200/90 shadow-xs hover:shadow-md hover:border-amber-300 transition-all p-4 cursor-pointer group relative flex flex-col gap-3"
    >
      {/* Top Header Row: Client Info & Lead Score */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            {client.avatarUrl ? (
              <img
                src={client.avatarUrl}
                alt={client.name}
                className="w-10 h-10 rounded-full object-cover border border-gray-200"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-800 font-bold flex items-center justify-center text-sm border border-amber-200">
                {client.name.substring(0, 2).toUpperCase()}
              </div>
            )}
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
          </div>

          <div className="min-w-0">
            <h4 className="font-bold text-gray-900 text-sm group-hover:text-amber-600 transition-colors truncate">
              {client.name}
            </h4>
            <p className="text-xs text-gray-500 truncate">{client.phone}</p>
          </div>
        </div>

        {/* Lead Score Pill */}
        <div
          className={`px-2 py-0.5 rounded-full text-[10px] font-bold border flex items-center gap-1 ${getScoreBadgeColor(
            client.leadScore
          )}`}
          title={`AI Lead Score: ${client.leadScore}/100`}
        >
          <Award className="w-3 h-3" />
          <span>{client.leadScore}</span>
        </div>
      </div>

      {/* Deal Value & Target Location */}
      <div className="bg-gray-50/80 rounded-lg p-2.5 border border-gray-100 flex items-center justify-between">
        <div>
          <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold block">Deal Value</span>
          <span className="text-sm font-bold text-gray-900">{formatCompactCurrency(client.dealValue)}</span>
        </div>
        <div className="text-right max-w-[55%]">
          <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold block truncate">
            Target Area
          </span>
          <span className="text-xs font-medium text-gray-700 flex items-center justify-end gap-0.5 truncate">
            <MapPin className="w-3 h-3 text-amber-500 shrink-0" />
            <span className="truncate">{client.preferredLocations[0] || 'Austin'}</span>
          </span>
        </div>
      </div>

      {/* Tags Row */}
      <div className="flex flex-wrap gap-1">
        {client.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-gray-100 text-gray-700 border border-gray-200"
          >
            {tag}
          </span>
        ))}
        {client.tags.length > 3 && (
          <span className="px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-gray-50 text-gray-400">
            +{client.tags.length - 3}
          </span>
        )}
      </div>

      {/* Upcoming Tour Alert or Last Activity */}
      {upcomingTour ? (
        <div className="bg-amber-50 border border-amber-200/70 rounded-lg p-2 text-xs text-amber-900 flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <div className="min-w-0">
            <p className="font-semibold text-[11px] truncate">Tour: {upcomingTour.propertyTitle}</p>
            <p className="text-[10px] text-amber-700">{new Date(upcomingTour.scheduledAt).toLocaleDateString()}</p>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between text-[11px] text-gray-400 pt-1 border-t border-gray-100">
          <span>Active {formatTimeAgo(client.lastActivityAt)}</span>
          <span className="text-amber-600 group-hover:translate-x-0.5 transition-transform flex items-center text-[10px] font-semibold">
            View <ChevronRight className="w-3 h-3 ml-0.5" />
          </span>
        </div>
      )}

      {/* Quick Stage Move Dropdown (Hover Control) */}
      <div 
        onClick={(e) => e.stopPropagation()} 
        className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs"
      >
        <span className="text-[10px] text-gray-400 font-medium">Stage:</span>
        <select
          value={client.stage}
          onChange={(e) => updateClientStage(client.id, e.target.value as PipelineStage)}
          className="bg-gray-50 border border-gray-200 rounded px-2 py-1 text-[11px] font-semibold text-gray-800 focus:outline-none focus:ring-1 focus:ring-amber-500 cursor-pointer"
        >
          {stages.map((stg) => (
            <option key={stg} value={stg}>
              {stg}
            </option>
          ))}
        </select>
      </div>

    </div>
  );
};

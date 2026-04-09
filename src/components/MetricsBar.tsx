import React from 'react';
import { DollarSign, Users, Calendar, TrendingUp, Award } from 'lucide-react';
import { useCRMStore } from '../store/crmStore';
import { formatCurrency, formatCompactCurrency } from '../utils/formatters';

export const MetricsBar: React.FC = () => {
  const clients = useCRMStore((state) => state.clients);

  const activeClients = clients.filter((c) => c.stage !== 'Lost');
  const totalPipelineValue = activeClients.reduce((acc, c) => acc + (c.dealValue || 0), 0);
  const estimatedCommission = totalPipelineValue * 0.03; // 3% real estate commission
  
  const totalTours = clients.reduce((acc, c) => {
    return acc + c.tours.filter((t) => t.status === 'Upcoming').length;
  }, 0);

  const closedCount = clients.filter((c) => c.stage === 'Closed').length;
  const avgLeadScore = clients.length
    ? Math.round(clients.reduce((acc, c) => acc + c.leadScore, 0) / clients.length)
    : 0;

  return (
    <div className="bg-white border-b border-gray-200 py-3.5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
        
        {/* Metric 1: Total Pipeline Value */}
        <div className="bg-gray-50/80 p-3 rounded-lg border border-gray-200/80 flex items-center gap-3">
          <div className="p-2 bg-amber-100/80 text-amber-700 rounded-md shrink-0">
            <DollarSign className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">Active Pipeline</p>
            <p className="text-base sm:text-lg font-bold text-gray-900 truncate">
              {formatCompactCurrency(totalPipelineValue)}
            </p>
            <p className="text-[10px] text-gray-500 truncate">{formatCurrency(totalPipelineValue)}</p>
          </div>
        </div>

        {/* Metric 2: Active Leads */}
        <div className="bg-gray-50/80 p-3 rounded-lg border border-gray-200/80 flex items-center gap-3">
          <div className="p-2 bg-blue-100/80 text-blue-700 rounded-md shrink-0">
            <Users className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">Active Clients</p>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base sm:text-lg font-bold text-gray-900">{activeClients.length}</span>
              <span className="text-[10px] text-emerald-600 font-medium">{closedCount} Closed</span>
            </div>
            <p className="text-[10px] text-gray-500 truncate">{clients.length} total in CRM</p>
          </div>
        </div>

        {/* Metric 3: Upcoming Tours */}
        <div className="bg-gray-50/80 p-3 rounded-lg border border-gray-200/80 flex items-center gap-3">
          <div className="p-2 bg-purple-100/80 text-purple-700 rounded-md shrink-0">
            <Calendar className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">Upcoming Tours</p>
            <p className="text-base sm:text-lg font-bold text-gray-900">{totalTours}</p>
            <p className="text-[10px] text-gray-500 truncate">Scheduled property views</p>
          </div>
        </div>

        {/* Metric 4: Projected Commission */}
        <div className="bg-gray-50/80 p-3 rounded-lg border border-gray-200/80 flex items-center gap-3">
          <div className="p-2 bg-emerald-100/80 text-emerald-700 rounded-md shrink-0">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">Est. Commission (3%)</p>
            <p className="text-base sm:text-lg font-bold text-emerald-700 truncate">
              {formatCompactCurrency(estimatedCommission)}
            </p>
            <p className="text-[10px] text-gray-500 truncate">Forecasted gross revenue</p>
          </div>
        </div>

        {/* Metric 5: Avg Lead Quality Score */}
        <div className="bg-gray-50/80 p-3 rounded-lg border border-gray-200/80 hidden lg:flex items-center gap-3">
          <div className="p-2 bg-amber-100/80 text-amber-700 rounded-md shrink-0">
            <Award className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">Avg Lead Quality</p>
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-bold text-gray-900">{avgLeadScore}/100</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            </div>
            <p className="text-[10px] text-gray-500 truncate">High conversion intent</p>
          </div>
        </div>

      </div>
    </div>
  );
};

import React from 'react';
import { BarChart3, TrendingUp, DollarSign, Award, Users, ArrowUpRight, Target } from 'lucide-react';
import { useCRMStore } from '../store/crmStore';
import { formatCurrency, formatCompactCurrency } from '../utils/formatters';

export const AnalyticsView: React.FC = () => {
  const clients = useCRMStore((state) => state.clients);

  const stages = ['New', 'Contacted', 'Touring', 'Closed'] as const;

  const stageData = stages.map((stg) => {
    const list = clients.filter((c) => c.stage === stg);
    const value = list.reduce((acc, c) => acc + c.dealValue, 0);
    return {
      stage: stg,
      count: list.length,
      value
    };
  });

  const totalValue = clients.reduce((acc, c) => acc + c.dealValue, 0);
  const totalCommission = totalValue * 0.03;

  const closedCount = clients.filter((c) => c.stage === 'Closed').length;
  const conversionRate = clients.length ? Math.round((closedCount / clients.length) * 100) : 0;

  return (
    <div className="flex-1 p-4 sm:p-6 bg-[#F5F6F8]">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Title */}
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-amber-500" /> Pipeline Performance & Commission Analytics
            </h2>
            <p className="text-xs text-gray-500">Real-time revenue forecast and lead velocity overview</p>
          </div>
          <span className="px-3 py-1 bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs rounded-lg">
            Q3 Realized & Forecasted
          </span>
        </div>

        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1">
              Gross Pipeline Volume
            </span>
            <p className="text-2xl font-extrabold text-gray-900">{formatCurrency(totalValue)}</p>
            <p className="text-xs text-emerald-600 font-medium flex items-center gap-1 mt-2">
              <ArrowUpRight className="w-3.5 h-3.5" /> +14.2% vs previous month
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1">
              Expected Commission (3%)
            </span>
            <p className="text-2xl font-extrabold text-emerald-700">{formatCurrency(totalCommission)}</p>
            <p className="text-xs text-gray-500 font-medium mt-2">Based on closed & active contracts</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1">
              Lead Conversion Rate
            </span>
            <p className="text-2xl font-extrabold text-amber-900">{conversionRate}%</p>
            <p className="text-xs text-gray-500 font-medium mt-2">{closedCount} of {clients.length} deals closed</p>
          </div>
        </div>

        {/* Pipeline Stage Bar Breakdown */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs space-y-4">
          <h3 className="font-bold text-gray-900 text-sm">Deal Volume by Pipeline Stage</h3>

          <div className="space-y-4">
            {stageData.map((item) => {
              const pct = totalValue ? Math.round((item.value / totalValue) * 100) : 0;
              return (
                <div key={item.stage} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold text-gray-800">
                    <span className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                      {item.stage} ({item.count} leads)
                    </span>
                    <span>{formatCurrency(item.value)} ({pct}%)</span>
                  </div>
                  <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                    <div
                      className="bg-amber-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Agent Productivity Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
            <h4 className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-500" /> Quality & Speed Metrics
            </h4>
            <ul className="space-y-3 text-xs text-gray-700">
              <li className="flex items-center justify-between py-2 border-b border-gray-100">
                <span>Avg. First Contact Speed</span>
                <span className="font-bold text-emerald-700">18 minutes</span>
              </li>
              <li className="flex items-center justify-between py-2 border-b border-gray-100">
                <span>Avg. Days from New to Touring</span>
                <span className="font-bold text-gray-900">8.4 days</span>
              </li>
              <li className="flex items-center justify-between py-2 border-b border-gray-100">
                <span>Avg. Tours per Buyer Before Offer</span>
                <span className="font-bold text-gray-900">3.2 tours</span>
              </li>
            </ul>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
            <h4 className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-1.5">
              <Target className="w-4 h-4 text-amber-500" /> Top Lead Tags
            </h4>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-3 py-1.5 rounded-lg bg-amber-50 text-amber-900 font-bold border border-amber-200">
                Buyers: 5 leads ($5.2M)
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-800 font-bold border border-gray-200">
                Luxury: 3 leads ($6.8M)
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-900 font-bold border border-emerald-200">
                Pre-Approved: 4 leads ($4.8M)
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

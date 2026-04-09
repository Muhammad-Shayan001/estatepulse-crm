import React from 'react';
import { Filter, RotateCcw, ArrowUpDown, Tag, Search, Sparkles } from 'lucide-react';
import { useCRMStore } from '../store/crmStore';
import { ClientTag, FilterOptions, PipelineStage } from '../types';

export const FilterBar: React.FC = () => {
  const { filters, setFilters, resetFilters, clients } = useCRMStore();

  const stages: (PipelineStage | 'All')[] = ['All', 'New', 'Contacted', 'Touring', 'Closed'];
  
  const tags: (ClientTag | 'All')[] = [
    'All',
    'Buyer',
    'Seller',
    'Investor',
    'Luxury',
    'Pre-Approved',
    'Relocation',
    'First-Time',
    'Commercial'
  ];

  const countByStage = (stage: PipelineStage | 'All') => {
    if (stage === 'All') return clients.length;
    return clients.filter((c) => c.stage === stage).length;
  };

  const isFiltered = 
    filters.searchQuery !== '' || 
    filters.stage !== 'All' || 
    filters.tag !== 'All' ||
    filters.minBudget > 0 ||
    filters.sortBy !== 'lastActivity';

  return (
    <div className="bg-white border-b border-gray-200 py-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-3">
        
        {/* Top Row: Stage Filter Tabs & Sort & Search */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          
          {/* Stage Filter Pills */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {stages.map((stg) => {
              const count = countByStage(stg);
              const isActive = filters.stage === stg;
              return (
                <button
                  key={stg}
                  onClick={() => setFilters({ stage: stg })}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-amber-500 text-white shadow-xs'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200/80 hover:text-gray-900'
                  }`}
                >
                  <span>{stg === 'All' ? 'All Leads' : stg}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                      isActive ? 'bg-amber-600 text-white' : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Controls: Search, Tag Dropdown & Sort */}
          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
            
            {/* Tag Dropdown */}
            <div className="relative flex items-center gap-1 bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1 text-xs text-gray-700">
              <Tag className="w-3.5 h-3.5 text-gray-400 shrink-0" />
              <select
                value={filters.tag}
                onChange={(e) => setFilters({ tag: e.target.value as ClientTag | 'All' })}
                className="bg-transparent focus:outline-none text-xs font-medium text-gray-800 cursor-pointer pr-1"
              >
                <option value="All">All Tags</option>
                {tags.filter((t) => t !== 'All').map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Dropdown */}
            <div className="relative flex items-center gap-1 bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1 text-xs text-gray-700">
              <ArrowUpDown className="w-3.5 h-3.5 text-gray-400 shrink-0" />
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters({ sortBy: e.target.value as FilterOptions['sortBy'] })}
                className="bg-transparent focus:outline-none text-xs font-medium text-gray-800 cursor-pointer pr-1"
              >
                <option value="lastActivity">Sort: Recent Activity</option>
                <option value="dealValue">Sort: Highest Deal Value</option>
                <option value="leadScore">Sort: Lead Quality Score</option>
                <option value="name">Sort: Client Name</option>
              </select>
            </div>

            {/* Reset Filters */}
            {isFiltered && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1 px-2.5 py-1 text-xs text-gray-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer"
                title="Reset Filters"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}

          </div>

        </div>

        {/* Quick Filter Presets Chips */}
        <div className="flex items-center gap-2 overflow-x-auto text-[11px] pt-1 border-t border-gray-100">
          <span className="text-gray-400 font-medium shrink-0 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-500" /> Quick Presets:
          </span>
          
          <button
            onClick={() => setFilters({ minBudget: 1000000 })}
            className={`px-2.5 py-1 rounded-md border text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
              filters.minBudget >= 1000000
                ? 'bg-amber-50 text-amber-900 border-amber-300'
                : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
            }`}
          >
            💎 Luxury (&gt; $1M)
          </button>

          <button
            onClick={() => setFilters({ tag: 'Pre-Approved' })}
            className={`px-2.5 py-1 rounded-md border text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
              filters.tag === 'Pre-Approved'
                ? 'bg-amber-50 text-amber-900 border-amber-300'
                : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
            }`}
          >
            ✅ Pre-Approved
          </button>

          <button
            onClick={() => setFilters({ tag: 'Buyer' })}
            className={`px-2.5 py-1 rounded-md border text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
              filters.tag === 'Buyer'
                ? 'bg-amber-50 text-amber-900 border-amber-300'
                : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
            }`}
          >
            🏠 Active Buyers
          </button>

          <button
            onClick={() => setFilters({ tag: 'Investor' })}
            className={`px-2.5 py-1 rounded-md border text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
              filters.tag === 'Investor'
                ? 'bg-amber-50 text-amber-900 border-amber-300'
                : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
            }`}
          >
            📈 Investors
          </button>
        </div>

      </div>
    </div>
  );
};

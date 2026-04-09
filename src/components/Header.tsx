import React from 'react';
import { 
  Building2, 
  Kanban, 
  Table as TableIcon, 
  Home, 
  BarChart3, 
  Plus, 
  Sparkles, 
  Search, 
  PhoneCall, 
  UserPlus
} from 'lucide-react';
import { useCRMStore } from '../store/crmStore';
import { ViewMode } from '../types';

export const Header: React.FC = () => {
  const { 
    activeView, 
    setActiveView, 
    setAddClientOpen, 
    setLogActivityOpen,
    setAIAssistantOpen,
    filters,
    setFilters
  } = useCRMStore();

  const views: { id: ViewMode; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'kanban', label: 'Pipeline Board', icon: Kanban },
    { id: 'table', label: 'Status Table', icon: TableIcon },
    { id: 'properties', label: 'Properties', icon: Home },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand & Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-lg bg-amber-500 text-white flex items-center justify-center shadow-sm">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-gray-900 tracking-tight">EstatePulse</span>
                <span className="px-1.5 py-0.5 text-[10px] font-semibold tracking-wide uppercase bg-amber-100 text-amber-800 rounded">
                  CRM
                </span>
              </div>
              <p className="text-xs text-gray-500 hidden sm:block">Real Estate Agent Workspace</p>
            </div>
          </div>

          {/* Navigation View Switcher */}
          <nav className="hidden md:flex items-center gap-1 bg-gray-100 p-1 rounded-lg border border-gray-200">
            {views.map((view) => {
              const Icon = view.icon;
              const isActive = activeView === view.id;
              return (
                <button
                  key={view.id}
                  onClick={() => setActiveView(view.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-white text-gray-900 shadow-xs border border-gray-200/80 font-semibold'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/60'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-500' : 'text-gray-500'}`} />
                  {view.label}
                </button>
              );
            })}
          </nav>

          {/* Quick Search */}
          <div className="relative flex-1 max-w-xs hidden lg:block">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search clients, properties, phone..."
              value={filters.searchQuery}
              onChange={(e) => setFilters({ searchQuery: e.target.value })}
              className="w-full pl-9 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
            />
          </div>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2">
            
            {/* AI Assistant Button */}
            <button
              onClick={() => setAIAssistantOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-200/80 hover:bg-amber-100 transition-all cursor-pointer shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
              <span className="hidden sm:inline">AI Assistant</span>
            </button>

            {/* Log Activity Quick Action */}
            <button
              onClick={() => setLogActivityOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200 transition-all cursor-pointer"
              title="Log Call or Note"
            >
              <PhoneCall className="w-3.5 h-3.5 text-gray-600" />
              <span className="hidden sm:inline">Log Activity</span>
            </button>

            {/* Add Lead Primary CTA */}
            <button
              onClick={() => setAddClientOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-500 text-white hover:bg-amber-600 transition-all shadow-sm cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>+ New Lead</span>
            </button>

            {/* Agent Profile Avatar */}
            <div className="pl-2 border-l border-gray-200 flex items-center gap-2.5">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80"
                  alt="Sarah Jenkins"
                  className="w-8 h-8 rounded-full object-cover border border-gray-200"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
              </div>
              <div className="hidden xl:block text-left">
                <p className="text-xs font-semibold text-gray-900 leading-tight">Sarah Jenkins</p>
                <p className="text-[10px] text-gray-500">Senior Realtor</p>
              </div>
            </div>

          </div>

        </div>

        {/* Mobile View Switcher Row */}
        <div className="flex md:hidden items-center justify-between py-2 border-t border-gray-100 overflow-x-auto gap-2">
          {views.map((view) => {
            const Icon = view.icon;
            const isActive = activeView === view.id;
            return (
              <button
                key={view.id}
                onClick={() => setActiveView(view.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
                  isActive ? 'bg-amber-50 text-amber-900 font-semibold border border-amber-200' : 'text-gray-600'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {view.label}
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
};

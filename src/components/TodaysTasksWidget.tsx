import React, { useState } from 'react';
import { 
  Calendar, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  User, 
  PhoneCall, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  AlertCircle,
  Building,
  ArrowRight,
  XCircle,
  Plus
} from 'lucide-react';
import { useCRMStore } from '../store/crmStore';
import { formatCurrency, formatTimeAgo } from '../utils/formatters';

export const TodaysTasksWidget: React.FC = () => {
  const { 
    clients, 
    updateTourStatus, 
    setSelectedClientId, 
    setScheduleTourOpen, 
    setLogActivityOpen,
    updateClient 
  } = useCRMStore();

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'tours' | 'followups'>('all');

  // Collect all upcoming tours across all clients
  const allTours = clients.flatMap((client) =>
    client.tours.map((tour) => ({
      ...tour,
      clientName: client.name,
      clientId: client.id,
      clientPhone: client.phone,
      clientEmail: client.email,
      clientDealValue: client.dealValue
    }))
  );

  const upcomingTours = allTours.filter((t) => t.status === 'Upcoming');

  // Collect pending follow-ups (clients with follow-up dates or active leads needing contact)
  const pendingFollowups = clients.map((client) => {
    const hasNextDate = Boolean(client.nextFollowUpDate);
    const recentActivity = client.activities[0];
    const daysSinceLastActivity = Math.floor(
      (Date.now() - new Date(client.lastActivityAt).getTime()) / (1000 * 60 * 60 * 24)
    );

    return {
      client,
      hasNextDate,
      daysSinceLastActivity,
      recentActivity
    };
  }).filter((item) => item.client.stage !== 'Closed' && item.client.stage !== 'Lost');

  const totalTasksCount = upcomingTours.length + pendingFollowups.length;

  const handleCompleteTour = (e: React.MouseEvent, clientId: string, tourId: string) => {
    e.stopPropagation();
    updateTourStatus(clientId, tourId, 'Completed');
  };

  const handleCancelTour = (e: React.MouseEvent, clientId: string, tourId: string) => {
    e.stopPropagation();
    updateTourStatus(clientId, tourId, 'Cancelled');
  };

  const handleCompleteFollowUp = (e: React.MouseEvent, clientId: string) => {
    e.stopPropagation();
    // Update next follow-up date to null or future date and log activity
    const nowIso = new Date().toISOString();
    updateClient(clientId, {
      nextFollowUpDate: new Date(Date.now() + 86400000 * 7).toISOString(),
      lastActivityAt: nowIso
    });
  };

  return (
    <div className="bg-white border-b border-gray-200 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        
        {/* Widget Top Header Bar */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/10 text-amber-600 rounded-xl flex items-center justify-center">
              <Calendar className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-extrabold text-gray-900 tracking-tight">
                  Today's Action Items & Scheduled Walkthroughs
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold text-[11px] border border-amber-200/80">
                  {totalTasksCount} Pending
                </span>
              </div>
              <p className="text-[11px] text-gray-500 hidden sm:block">
                Auto-synchronized from client walkthrough calendars and lead activity logs
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Filter Tabs */}
            <div className="bg-gray-100 p-0.5 rounded-lg flex items-center text-xs font-semibold text-gray-600">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  activeTab === 'all' ? 'bg-white text-gray-900 shadow-xs font-bold' : 'hover:text-gray-900'
                }`}
              >
                All ({totalTasksCount})
              </button>
              <button
                onClick={() => setActiveTab('tours')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  activeTab === 'tours' ? 'bg-white text-gray-900 shadow-xs font-bold' : 'hover:text-gray-900'
                }`}
              >
                Tours ({upcomingTours.length})
              </button>
              <button
                onClick={() => setActiveTab('followups')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  activeTab === 'followups' ? 'bg-white text-gray-900 shadow-xs font-bold' : 'hover:text-gray-900'
                }`}
              >
                Follow-ups ({pendingFollowups.length})
              </button>
            </div>

            {/* Schedule CTA */}
            <button
              onClick={() => setScheduleTourOpen(true)}
              className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-lg transition-colors flex items-center gap-1 cursor-pointer shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" /> <span className="hidden md:inline">Schedule Tour</span>
            </button>

            {/* Collapse/Expand Toggle */}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
              title={isCollapsed ? 'Expand Widget' : 'Collapse Widget'}
            >
              {isCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Collapsible Content */}
        {!isCollapsed && (
          <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-3">
            
            {/* Upcoming Tours Column */}
            {(activeTab === 'all' || activeTab === 'tours') && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-gray-800">
                  <span className="flex items-center gap-1.5 text-amber-900">
                    <Building className="w-3.5 h-3.5 text-amber-500" />
                    Scheduled Walkthroughs ({upcomingTours.length})
                  </span>
                </div>

                {upcomingTours.length === 0 ? (
                  <div className="p-3 bg-gray-50 rounded-xl border border-dashed border-gray-200 text-center text-xs text-gray-400">
                    No upcoming property tours scheduled.
                  </div>
                ) : (
                  <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                    {upcomingTours.map((tour) => (
                      <div
                        key={tour.id}
                        onClick={() => setSelectedClientId(tour.clientId)}
                        className="p-2.5 bg-gray-50 hover:bg-amber-50/50 border border-gray-200 hover:border-amber-300 rounded-xl transition-all cursor-pointer flex items-center justify-between gap-3 group"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs text-gray-900 group-hover:text-amber-900 truncate">
                              {tour.propertyTitle}
                            </span>
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-amber-100 text-amber-900 shrink-0">
                              {new Date(tour.scheduledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>

                          <p className="text-[11px] text-gray-500 flex items-center gap-1 truncate">
                            <MapPin className="w-3 h-3 text-amber-500 shrink-0" />
                            {tour.propertyAddress}
                          </p>

                          <p className="text-[11px] text-gray-700 font-semibold flex items-center gap-1">
                            <User className="w-3 h-3 text-gray-400 shrink-0" />
                            Client: {tour.clientName} ({formatCurrency(tour.clientDealValue)})
                          </p>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={(e) => handleCompleteTour(e, tour.clientId, tour.id)}
                            className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                            title="Mark Tour Completed"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => handleCancelTour(e, tour.clientId, tour.id)}
                            className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                            title="Cancel Tour"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Pending Follow-ups Column */}
            {(activeTab === 'all' || activeTab === 'followups') && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-gray-800">
                  <span className="flex items-center gap-1.5 text-amber-900">
                    <Clock className="w-3.5 h-3.5 text-amber-500" />
                    Pending Follow-Ups & Outreach ({pendingFollowups.length})
                  </span>
                </div>

                {pendingFollowups.length === 0 ? (
                  <div className="p-3 bg-gray-50 rounded-xl border border-dashed border-gray-200 text-center text-xs text-gray-400">
                    All follow-ups are up to date!
                  </div>
                ) : (
                  <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                    {pendingFollowups.slice(0, 4).map(({ client, daysSinceLastActivity, recentActivity }) => (
                      <div
                        key={client.id}
                        onClick={() => setSelectedClientId(client.id)}
                        className="p-2.5 bg-gray-50 hover:bg-amber-50/50 border border-gray-200 hover:border-amber-300 rounded-xl transition-all cursor-pointer flex items-center justify-between gap-3 group"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs text-gray-900 group-hover:text-amber-900 truncate">
                              {client.name}
                            </span>
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-gray-200 text-gray-700 shrink-0">
                              {client.stage}
                            </span>
                            <span className="text-[10px] text-gray-400 font-medium">
                              {formatCurrency(client.dealValue)}
                            </span>
                          </div>

                          <p className="text-[11px] text-gray-600 truncate">
                            {recentActivity ? recentActivity.summary : `Follow up required for ${client.preferredPropertyTypes.join(', ')}`}
                          </p>

                          <p className="text-[10px] text-amber-800 font-semibold flex items-center gap-1">
                            <AlertCircle className="w-3 h-3 text-amber-500 shrink-0" />
                            Last contact {formatTimeAgo(client.lastActivityAt)}
                          </p>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={(e) => handleCompleteFollowUp(e, client.id)}
                            className="p-1.5 text-amber-600 hover:bg-amber-100/60 rounded-lg transition-colors cursor-pointer"
                            title="Mark Follow-up Complete"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  DollarSign, 
  Calendar, 
  Clock, 
  Sparkles, 
  Send, 
  Plus, 
  FileText, 
  Home, 
  Award, 
  CheckCircle2, 
  Tag, 
  User, 
  Copy,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { useCRMStore } from '../store/crmStore';
import { ActivityType, PipelineStage, Property } from '../types';
import { formatCurrency, formatDate, formatDateTime, formatTimeAgo } from '../utils/formatters';

export const ClientDetailSlideOver: React.FC = () => {
  const { 
    selectedClientId, 
    setSelectedClientId, 
    clients, 
    properties, 
    updateClientStage, 
    addActivityLog, 
    addTour,
    toggleSaveProperty,
    setScheduleTourOpen
  } = useCRMStore();

  const client = clients.find((c) => c.id === selectedClientId);

  const [activeTab, setActiveTab] = useState<'activity' | 'properties' | 'tours' | 'ai'>('activity');
  
  // New Activity Log State
  const [logType, setLogType] = useState<ActivityType>('Call');
  const [logSummary, setLogSummary] = useState('');
  const [logDetails, setLogDetails] = useState('');

  // AI Email Draft State
  const [isGeneratingEmail, setIsGeneratingEmail] = useState(false);
  const [aiEmailDraft, setAiEmailDraft] = useState<{ subject: string; body: string } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // AI Qualify State
  const [isQualifying, setIsQualifying] = useState(false);
  const [aiQualification, setAiQualification] = useState<any>(null);

  if (!client) return null;

  const stages: PipelineStage[] = ['New', 'Contacted', 'Touring', 'Closed', 'Lost'];

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logSummary.trim()) return;
    addActivityLog(client.id, logType, logSummary, logDetails);
    setLogSummary('');
    setLogDetails('');
  };

  const handleGenerateAIEmail = async () => {
    setIsGeneratingEmail(true);
    try {
      const response = await fetch('/api/ai/draft-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ client, tone: 'Professional & Warm' })
      });
      const data = await response.json();
      setAiEmailDraft(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingEmail(false);
    }
  };

  const handleQualifyLead = async () => {
    setIsQualifying(true);
    try {
      const response = await fetch('/api/ai/qualify-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ client, properties })
      });
      const data = await response.json();
      setAiQualification(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsQualifying(false);
    }
  };

  const savedProperties = properties.filter((p) => client.savedPropertyIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      
      {/* Backdrop */}
      <div
        onClick={() => setSelectedClientId(null)}
        className="fixed inset-0 bg-gray-900/40 backdrop-blur-xs transition-opacity"
      ></div>

      {/* Slide-over Content Container */}
      <div className="relative w-full max-w-2xl bg-white shadow-2xl h-full flex flex-col z-10 border-l border-gray-200">
        
        {/* Top Sticky Header */}
        <div className="p-5 border-b border-gray-200 bg-gray-50/80 sticky top-0 z-20">
          <div className="flex items-start justify-between gap-4">
            
            <div className="flex items-center gap-4">
              <img
                src={client.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                alt={client.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-amber-300 shadow-xs shrink-0"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-gray-900">{client.name}</h2>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-200">
                    Score {client.leadScore}/100
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-gray-500 mt-1 flex-wrap">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-gray-400" /> {client.phone}
                  </span>
                  <span className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-gray-400" /> {client.email}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedClientId(null)}
              className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-200/60 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

          </div>

          {/* Key Metrics Row & Stage Move */}
          <div className="mt-4 pt-3 border-t border-gray-200/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            
            <div className="bg-white p-2.5 rounded-lg border border-gray-200">
              <span className="text-[10px] text-gray-400 font-semibold uppercase block">Stage</span>
              <select
                value={client.stage}
                onChange={(e) => updateClientStage(client.id, e.target.value as PipelineStage)}
                className="font-bold text-amber-900 bg-transparent focus:outline-none cursor-pointer mt-0.5 w-full"
              >
                {stages.map((stg) => (
                  <option key={stg} value={stg}>
                    {stg}
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-white p-2.5 rounded-lg border border-gray-200">
              <span className="text-[10px] text-gray-400 font-semibold uppercase block">Deal Size</span>
              <span className="font-bold text-gray-900 block mt-0.5">{formatCurrency(client.dealValue)}</span>
            </div>

            <div className="bg-white p-2.5 rounded-lg border border-gray-200">
              <span className="text-[10px] text-gray-400 font-semibold uppercase block">Budget Cap</span>
              <span className="font-bold text-gray-900 block mt-0.5">${(client.budgetMax / 1000).toFixed(0)}k</span>
            </div>

            <div className="bg-white p-2.5 rounded-lg border border-gray-200">
              <span className="text-[10px] text-gray-400 font-semibold uppercase block">Assigned Agent</span>
              <span className="font-bold text-gray-900 block mt-0.5 truncate">{client.assignedAgent}</span>
            </div>

          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 mt-4 border-b border-gray-200 pb-0 text-xs font-semibold overflow-x-auto">
            <button
              onClick={() => setActiveTab('activity')}
              className={`pb-2 px-1 border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                activeTab === 'activity'
                  ? 'border-amber-500 text-amber-900 font-bold'
                  : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5" /> Activity Log ({client.activities.length})
            </button>

            <button
              onClick={() => setActiveTab('properties')}
              className={`pb-2 px-1 border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                activeTab === 'properties'
                  ? 'border-amber-500 text-amber-900 font-bold'
                  : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              <Home className="w-3.5 h-3.5" /> Saved Homes ({client.savedPropertyIds.length})
            </button>

            <button
              onClick={() => setActiveTab('tours')}
              className={`pb-2 px-1 border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                activeTab === 'tours'
                  ? 'border-amber-500 text-amber-900 font-bold'
                  : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" /> Scheduled Tours ({client.tours.length})
            </button>

            <button
              onClick={() => setActiveTab('ai')}
              className={`pb-2 px-1 border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                activeTab === 'ai'
                  ? 'border-amber-500 text-amber-900 font-bold'
                  : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> AI Insights & Follow-Up
            </button>
          </div>

        </div>

        {/* Tab Body Area */}
        <div className="flex-1 overflow-y-auto p-5">
          
          {/* TAB 1: Activity Log & Quick Form */}
          {activeTab === 'activity' && (
            <div className="space-y-6">
              
              {/* Form to Log Activity */}
              <form onSubmit={handleAddLog} className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <h4 className="font-bold text-gray-900 text-xs mb-3 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-amber-500" /> Quick Log Communication
                </h4>

                <div className="grid grid-cols-2 gap-2 mb-2">
                  <select
                    value={logType}
                    onChange={(e) => setLogType(e.target.value as ActivityType)}
                    className="bg-white border border-gray-200 rounded-lg p-2 text-xs text-gray-800 font-medium focus:outline-none focus:ring-1 focus:ring-amber-500"
                  >
                    <option value="Call">📞 Phone Call</option>
                    <option value="Email">✉️ Email Sent/Received</option>
                    <option value="Meeting">🤝 In-Person Meeting</option>
                    <option value="Tour Note">🏡 Property Tour Note</option>
                    <option value="SMS">💬 SMS / Message</option>
                  </select>

                  <input
                    type="text"
                    placeholder="Short summary title..."
                    value={logSummary}
                    onChange={(e) => setLogSummary(e.target.value)}
                    required
                    className="bg-white border border-gray-200 rounded-lg p-2 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <textarea
                  placeholder="Additional details, client objections, requested features..."
                  value={logDetails}
                  onChange={(e) => setLogDetails(e.target.value)}
                  rows={2}
                  className="w-full bg-white border border-gray-200 rounded-lg p-2 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-amber-500 mb-2"
                ></textarea>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 bg-amber-500 text-white font-semibold text-xs rounded-lg hover:bg-amber-600 transition-colors shadow-xs flex items-center gap-1 cursor-pointer"
                  >
                    <Send className="w-3 h-3" /> Log Activity
                  </button>
                </div>
              </form>

              {/* Timeline list */}
              <div className="relative pl-4 border-l-2 border-gray-200 space-y-4">
                {client.activities.map((act) => (
                  <div key={act.id} className="relative group">
                    <span className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-amber-500 border-2 border-white"></span>
                    <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-2xs">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-bold text-gray-900">{act.summary}</span>
                        <span className="text-[10px] text-gray-400">{formatTimeAgo(act.timestamp)}</span>
                      </div>
                      {act.details && <p className="text-xs text-gray-600 mt-1">{act.details}</p>}
                      <div className="mt-2 text-[10px] text-gray-400 flex items-center justify-between">
                        <span>Logged by {act.agentName}</span>
                        <span className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-600 font-semibold">{act.type}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* TAB 2: Saved Homes & Matches */}
          {activeTab === 'properties' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-gray-900 text-xs">Saved & Matched Listings for {client.name}</h4>
              </div>

              {savedProperties.length === 0 ? (
                <div className="p-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200">
                  <Home className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-xs text-gray-500">No properties currently saved for this client.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {savedProperties.map((prop) => (
                    <div key={prop.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-2xs">
                      <img src={prop.imageUrl} alt={prop.title} className="w-full h-28 object-cover" />
                      <div className="p-3">
                        <p className="font-bold text-gray-900 text-xs">{prop.title}</p>
                        <p className="text-[11px] text-gray-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-amber-500" /> {prop.address}
                        </p>
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-100 text-xs">
                          <span className="font-extrabold text-amber-900">{formatCurrency(prop.price)}</span>
                          <span className="text-[10px] text-gray-500">{prop.beds}b / {prop.baths}ba / {prop.sqft}sqft</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Attach property from active portfolio */}
              <div className="pt-4 border-t border-gray-200">
                <h5 className="font-bold text-gray-800 text-xs mb-2">Attach Listing from Inventory:</h5>
                <div className="space-y-2">
                  {properties
                    .filter((p) => !client.savedPropertyIds.includes(p.id))
                    .map((prop) => (
                      <div key={prop.id} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-lg border border-gray-200 text-xs">
                        <div>
                          <p className="font-semibold text-gray-900">{prop.title}</p>
                          <p className="text-[10px] text-gray-500">{prop.address} • {formatCurrency(prop.price)}</p>
                        </div>
                        <button
                          onClick={() => toggleSaveProperty(client.id, prop.id)}
                          className="px-2.5 py-1 bg-amber-500 text-white font-semibold text-[11px] rounded hover:bg-amber-600 transition-colors"
                        >
                          + Attach
                        </button>
                      </div>
                    ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: Scheduled Tours */}
          {activeTab === 'tours' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-gray-900 text-xs">Tours & Walkthroughs</h4>
                <button
                  onClick={() => setScheduleTourOpen(true)}
                  className="px-3 py-1.5 bg-amber-500 text-white rounded-lg text-xs font-semibold hover:bg-amber-600 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Schedule New Tour
                </button>
              </div>

              {client.tours.length === 0 ? (
                <div className="p-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200">
                  <Calendar className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-xs text-gray-500">No tours scheduled yet.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {client.tours.map((tour) => (
                    <div key={tour.id} className="bg-white p-3.5 rounded-xl border border-gray-200 shadow-2xs flex items-start justify-between gap-3">
                      <div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-900 inline-block mb-1">
                          {tour.status}
                        </span>
                        <p className="font-bold text-gray-900 text-xs">{tour.propertyTitle}</p>
                        <p className="text-[11px] text-gray-500">{tour.propertyAddress}</p>
                        <p className="text-xs font-semibold text-amber-800 mt-1 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {new Date(tour.scheduledAt).toLocaleString()}
                        </p>
                        {tour.notes && <p className="text-xs text-gray-600 italic mt-1.5">"{tour.notes}"</p>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: AI Insights & Follow-Up Assistant */}
          {activeTab === 'ai' && (
            <div className="space-y-6">
              
              {/* AI Lead Qualification Card */}
              <div className="bg-gradient-to-br from-amber-50/80 to-amber-100/40 p-4 rounded-xl border border-amber-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    <h4 className="font-bold text-amber-950 text-xs">AI Lead Qualification & Intent Score</h4>
                  </div>
                  <button
                    onClick={handleQualifyLead}
                    disabled={isQualifying}
                    className="px-3 py-1 bg-amber-500 text-white rounded text-xs font-semibold hover:bg-amber-600 transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {isQualifying ? 'Analyzing...' : 'Analyze Intent'}
                  </button>
                </div>

                {aiQualification ? (
                  <div className="space-y-2 text-xs text-amber-950 bg-white/80 p-3 rounded-lg border border-amber-200/60">
                    <div className="flex items-center justify-between font-bold">
                      <span>Qualifying Score: {aiQualification.qualificationScore}/100</span>
                      <span className="text-emerald-700">{aiQualification.sentiment}</span>
                    </div>
                    <p><strong>Intent Summary:</strong> {aiQualification.buyerIntent}</p>
                    <p><strong>Recommended Action:</strong> {aiQualification.recommendedNextAction}</p>
                    {aiQualification.talkingPoints && (
                      <div>
                        <strong>Key Talking Points:</strong>
                        <ul className="list-disc pl-4 mt-1 space-y-0.5">
                          {aiQualification.talkingPoints.map((tp: string, idx: number) => (
                            <li key={idx}>{tp}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-amber-800">
                    Click "Analyze Intent" to trigger server-side Gemini AI analysis on past communications, budget fit, and conversion likelihood.
                  </p>
                )}
              </div>

              {/* AI Email Follow-Up Draft Generator */}
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-2xs">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-gray-900 text-xs flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-amber-500" /> AI Follow-Up Draft Generator
                  </h4>
                  <button
                    onClick={handleGenerateAIEmail}
                    disabled={isGeneratingEmail}
                    className="px-3.5 py-1.5 bg-amber-500 text-white rounded-lg text-xs font-semibold hover:bg-amber-600 transition-colors disabled:opacity-50 shadow-xs cursor-pointer flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" />
                    {isGeneratingEmail ? 'Drafting Email...' : 'Generate Follow-Up Email'}
                  </button>
                </div>

                {aiEmailDraft ? (
                  <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 space-y-2 text-xs">
                    <div>
                      <span className="text-gray-400 font-semibold block text-[10px] uppercase">Subject</span>
                      <p className="font-bold text-gray-900">{aiEmailDraft.subject}</p>
                    </div>
                    <div>
                      <span className="text-gray-400 font-semibold block text-[10px] uppercase">Body</span>
                      <p className="whitespace-pre-wrap text-gray-700 bg-white p-3 rounded border border-gray-200 leading-relaxed font-sans">
                        {aiEmailDraft.body}
                      </p>
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(`Subject: ${aiEmailDraft.subject}\n\n${aiEmailDraft.body}`);
                          setCopiedEmail(true);
                          setTimeout(() => setCopiedEmail(false), 2000);
                        }}
                        className="px-3 py-1.5 bg-white border border-gray-200 rounded text-xs font-semibold text-gray-700 hover:bg-gray-100 flex items-center gap-1 cursor-pointer"
                      >
                        <Copy className="w-3 h-3" />
                        {copiedEmail ? 'Copied!' : 'Copy Text'}
                      </button>

                      <button
                        onClick={() => {
                          addActivityLog(client.id, 'Email', `Sent AI Email: ${aiEmailDraft.subject}`, aiEmailDraft.body);
                          alert('Email logged to client activity timeline!');
                        }}
                        className="px-3 py-1.5 bg-amber-500 text-white rounded text-xs font-semibold hover:bg-amber-600 cursor-pointer"
                      >
                        Log to Activity Timeline
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-gray-500">
                    Generate an automated, highly persuasive email tailored specifically to {client.name}'s preferred neighborhoods and price points.
                  </p>
                )}
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};

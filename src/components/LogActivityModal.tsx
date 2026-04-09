import React, { useState } from 'react';
import { X, PhoneCall, MessageSquare, Mail, FileText } from 'lucide-react';
import { useCRMStore } from '../store/crmStore';
import { ActivityType } from '../types';

export const LogActivityModal: React.FC = () => {
  const { isLogActivityOpen, setLogActivityOpen, clients, addActivityLog } = useCRMStore();

  const [selectedClientId, setSelectedClientId] = useState<string>(clients[0]?.id || '');
  const [type, setType] = useState<ActivityType>('Call');
  const [summary, setSummary] = useState('');
  const [details, setDetails] = useState('');

  if (!isLogActivityOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClientId || !summary.trim()) return;

    addActivityLog(selectedClientId, type, summary, details);
    setLogActivityOpen(false);
    setSummary('');
    setDetails('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-gray-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden border border-gray-200">
        
        {/* Header */}
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
          <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-amber-500" /> Log Agent Activity / Communication
          </h3>
          <button
            onClick={() => setLogActivityOpen(false)}
            className="p-1 text-gray-400 hover:text-gray-700 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          
          <div>
            <label className="font-semibold text-gray-700 block mb-1">Select Client *</label>
            <select
              value={selectedClientId}
              onChange={(e) => setSelectedClientId(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-gray-900 font-semibold focus:outline-none focus:ring-1 focus:ring-amber-500"
            >
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.stage})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Activity Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as ActivityType)}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-gray-900 font-semibold focus:outline-none focus:ring-1 focus:ring-amber-500"
            >
              <option value="Call">📞 Phone Call</option>
              <option value="Email">✉️ Email Exchange</option>
              <option value="Meeting">🤝 In-Person Consultation</option>
              <option value="Tour Note">🏡 Property Walkthrough Note</option>
              <option value="SMS">💬 SMS Message</option>
            </select>
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Short Activity Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Discussed Sunset Villa price & HOA feedback"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-gray-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Detailed Log Notes</label>
            <textarea
              rows={3}
              placeholder="Key points discussed, buyer sentiments, action items..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-gray-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
            ></textarea>
          </div>

          <div className="pt-3 border-t border-gray-200 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setLogActivityOpen(false)}
              className="px-4 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-amber-500 text-white font-bold rounded-lg hover:bg-amber-600 transition-colors cursor-pointer shadow-xs"
            >
              Save Activity Log
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

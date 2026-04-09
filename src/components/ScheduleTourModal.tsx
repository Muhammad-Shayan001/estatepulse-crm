import React, { useState } from 'react';
import { X, Calendar, Home, Clock } from 'lucide-react';
import { useCRMStore } from '../store/crmStore';

export const ScheduleTourModal: React.FC = () => {
  const { 
    isScheduleTourOpen, 
    setScheduleTourOpen, 
    clients, 
    properties, 
    selectedClientId, 
    addTour 
  } = useCRMStore();

  const [clientId, setClientId] = useState<string>(selectedClientId || clients[0]?.id || '');
  const [propertyId, setPropertyId] = useState<string>(properties[0]?.id || '');
  const [date, setDate] = useState<string>('2026-08-10');
  const [time, setTime] = useState<string>('14:00');
  const [notes, setNotes] = useState<string>('');

  if (!isScheduleTourOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientId || !propertyId) return;

    const prop = properties.find((p) => p.id === propertyId);
    if (!prop) return;

    const scheduledAt = `${date}T${time}:00Z`;

    addTour(clientId, {
      propertyId: prop.id,
      propertyTitle: prop.title,
      propertyAddress: prop.address,
      scheduledAt,
      notes
    });

    setScheduleTourOpen(false);
    setNotes('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-gray-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden border border-gray-200">
        
        {/* Header */}
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
          <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
            <Calendar className="w-4 h-4 text-amber-500" /> Schedule Property Walkthrough / Tour
          </h3>
          <button
            onClick={() => setScheduleTourOpen(false)}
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
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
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
            <label className="font-semibold text-gray-700 block mb-1">Select Property *</label>
            <select
              value={propertyId}
              onChange={(e) => setPropertyId(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-gray-900 font-semibold focus:outline-none focus:ring-1 focus:ring-amber-500"
            >
              {properties.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title} - ${p.price.toLocaleString()} ({p.address})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-gray-700 block mb-1">Tour Date</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-gray-900 font-semibold focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="font-semibold text-gray-700 block mb-1">Tour Time</label>
              <input
                type="time"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-gray-900 font-semibold focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Tour Preparation Notes</label>
            <textarea
              rows={2}
              placeholder="Lockbox combo, listing agent instructions, client focus items..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-gray-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
            ></textarea>
          </div>

          <div className="pt-3 border-t border-gray-200 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setScheduleTourOpen(false)}
              className="px-4 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-amber-500 text-white font-bold rounded-lg hover:bg-amber-600 transition-colors cursor-pointer shadow-xs"
            >
              Schedule & Sync Calendar
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

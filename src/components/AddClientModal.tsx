import React, { useState } from 'react';
import { X, User, Mail, Phone, DollarSign, MapPin, Tag, Plus } from 'lucide-react';
import { useCRMStore } from '../store/crmStore';
import { ClientTag, PipelineStage } from '../types';

export const AddClientModal: React.FC = () => {
  const { isAddClientOpen, setAddClientOpen, addClient, setSelectedClientId } = useCRMStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [stage, setStage] = useState<PipelineStage>('New');
  const [dealValue, setDealValue] = useState(850000);
  const [budgetMin, setBudgetMin] = useState(700000);
  const [budgetMax, setBudgetMax] = useState(1000000);
  const [location, setLocation] = useState('Austin - Downtown');
  const [propertyType, setPropertyType] = useState('Single Family');
  const [selectedTags, setSelectedTags] = useState<ClientTag[]>(['Buyer', 'Pre-Approved']);
  const [notes, setNotes] = useState('');

  if (!isAddClientOpen) return null;

  const availableTags: ClientTag[] = [
    'Buyer',
    'Seller',
    'Investor',
    'Luxury',
    'Pre-Approved',
    'Relocation',
    'First-Time',
    'Commercial'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newClient = addClient({
      name,
      email: email || `${name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
      phone: phone || '(512) 555-0199',
      stage,
      dealValue: Number(dealValue),
      budgetMin: Number(budgetMin),
      budgetMax: Number(budgetMax),
      preferredLocations: [location],
      preferredPropertyTypes: [propertyType],
      tags: selectedTags,
      leadScore: 80,
      notes,
      assignedAgent: 'Sarah Jenkins',
      nextFollowUpDate: new Date(Date.now() + 86400000 * 2).toISOString()
    });

    setAddClientOpen(false);
    setSelectedClientId(newClient.id);
  };

  const toggleTag = (tag: ClientTag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-gray-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-gray-200">
        
        {/* Header */}
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
          <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
            <User className="w-4 h-4 text-amber-500" /> Create New Lead Record
          </h3>
          <button
            onClick={() => setAddClientOpen(false)}
            className="p-1 text-gray-400 hover:text-gray-700 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          
          <div>
            <label className="font-semibold text-gray-700 block mb-1">Full Client Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Jessica & Thomas Miller"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-gray-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-gray-700 block mb-1">Email Address</label>
              <input
                type="email"
                placeholder="jessica@miller.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-gray-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="font-semibold text-gray-700 block mb-1">Phone Number</label>
              <input
                type="text"
                placeholder="(512) 555-0188"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-gray-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-gray-700 block mb-1">Initial Pipeline Stage</label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value as PipelineStage)}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-gray-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-amber-500 font-semibold"
              >
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Touring">Touring</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">Estimated Deal Size ($)</label>
              <input
                type="number"
                value={dealValue}
                onChange={(e) => setDealValue(Number(e.target.value))}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-gray-900 font-bold focus:bg-white focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-gray-700 block mb-1">Target Neighborhood</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-gray-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">Property Type</label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-gray-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-amber-500"
              >
                <option value="Single Family">Single Family</option>
                <option value="Condo">Condo</option>
                <option value="Townhouse">Townhouse</option>
                <option value="Luxury Estate">Luxury Estate</option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Lead Classification Tags</label>
            <div className="flex flex-wrap gap-1.5">
              {availableTags.map((tag) => {
                const isSel = selectedTags.includes(tag);
                return (
                  <button
                    type="button"
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                      isSel
                        ? 'bg-amber-500 text-white border-amber-600'
                        : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Initial Client Notes</label>
            <textarea
              rows={2}
              placeholder="Family needs, move-in timeline, key preferences..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-gray-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-amber-500"
            ></textarea>
          </div>

          <div className="pt-3 border-t border-gray-200 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setAddClientOpen(false)}
              className="px-4 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-amber-500 text-white font-bold rounded-lg hover:bg-amber-600 transition-colors cursor-pointer shadow-xs"
            >
              Save & Open Record
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

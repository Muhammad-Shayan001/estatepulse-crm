import React, { useState } from 'react';
import { 
  Home, 
  MapPin, 
  Plus, 
  Search, 
  Bed, 
  Bath, 
  Square, 
  Filter, 
  Building, 
  CheckCircle2,
  DollarSign
} from 'lucide-react';
import { useCRMStore } from '../store/crmStore';
import { formatCurrency } from '../utils/formatters';

export const PropertyCatalog: React.FC = () => {
  const { properties, clients, setAddPropertyOpen, toggleSaveProperty } = useCRMStore();

  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredProperties = properties.filter((prop) => {
    if (typeFilter !== 'All' && prop.propertyType !== typeFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchTitle = prop.title.toLowerCase().includes(q);
      const matchAddr = prop.address.toLowerCase().includes(q);
      const matchCity = prop.city.toLowerCase().includes(q);
      if (!matchTitle && !matchAddr && !matchCity) return false;
    }
    return true;
  });

  const propertyTypes = ['All', 'Single Family', 'Condo', 'Townhouse', 'Luxury Estate'];

  return (
    <div className="flex-1 p-4 sm:p-6 bg-[#F5F6F8]">
      <div className="max-w-7xl mx-auto space-y-4">
        
        {/* Header & Controls */}
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <Home className="w-5 h-5 text-amber-500" /> Active Property Inventory
            </h2>
            <p className="text-xs text-gray-500">Manage listings and attach homes to buyer preferences</p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search listing, address..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            {/* Type Filter */}
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-800 font-medium focus:outline-none cursor-pointer"
            >
              {propertyTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>

            {/* Add Property CTA */}
            <button
              onClick={() => setAddPropertyOpen(true)}
              className="px-3.5 py-1.5 bg-amber-500 text-white rounded-lg text-xs font-semibold hover:bg-amber-600 transition-colors flex items-center gap-1 cursor-pointer shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" /> Add Listing
            </button>
          </div>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProperties.map((prop) => (
            <div
              key={prop.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 overflow-hidden bg-gray-100">
                  <img
                    src={prop.imageUrl}
                    alt={prop.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      prop.status === 'Active'
                        ? 'bg-emerald-500 text-white shadow-xs'
                        : 'bg-amber-500 text-white shadow-xs'
                    }`}
                  >
                    {prop.status}
                  </span>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md text-xs font-extrabold bg-gray-900/80 text-white backdrop-blur-xs">
                    {formatCurrency(prop.price)}
                  </span>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-gray-900 text-sm">{prop.title}</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-gray-100 text-gray-700 shrink-0">
                      {prop.propertyType}
                    </span>
                  </div>

                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    {prop.address}, {prop.city}, {prop.state} {prop.zip}
                  </p>

                  <p className="text-xs text-gray-600 line-clamp-2">{prop.description}</p>

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-gray-100 text-xs font-semibold text-gray-700">
                    <div className="flex items-center gap-1">
                      <Bed className="w-3.5 h-3.5 text-gray-400" /> {prop.beds} Beds
                    </div>
                    <div className="flex items-center gap-1">
                      <Bath className="w-3.5 h-3.5 text-gray-400" /> {prop.baths} Baths
                    </div>
                    <div className="flex items-center gap-1">
                      <Square className="w-3.5 h-3.5 text-gray-400" /> {prop.sqft} sqft
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Client Matcher Control */}
              <div className="p-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs">
                <span className="text-[11px] text-gray-500 font-medium">Quick Match:</span>
                <select
                  onChange={(e) => {
                    if (e.target.value) {
                      toggleSaveProperty(e.target.value, prop.id);
                      alert(`Property matched to client!`);
                      e.target.value = '';
                    }
                  }}
                  className="bg-white border border-gray-200 rounded px-2 py-1 text-xs text-gray-800 font-medium focus:outline-none cursor-pointer"
                >
                  <option value="">Select Client...</option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} {c.savedPropertyIds.includes(prop.id) ? '✓ Saved' : ''}
                    </option>
                  ))}
                </select>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

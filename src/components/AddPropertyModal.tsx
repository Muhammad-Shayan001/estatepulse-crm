import React, { useState } from 'react';
import { X, Home, MapPin, DollarSign, Bed, Bath, Square } from 'lucide-react';
import { useCRMStore } from '../store/crmStore';

export const AddPropertyModal: React.FC = () => {
  const { isAddPropertyOpen, setAddPropertyOpen, addProperty } = useCRMStore();

  const [title, setTitle] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Austin');
  const [state, setState] = useState('TX');
  const [zip, setZip] = useState('78701');
  const [price, setPrice] = useState(950000);
  const [beds, setBeds] = useState(4);
  const [baths, setBaths] = useState(3);
  const [sqft, setSqft] = useState(2800);
  const [propertyType, setPropertyType] = useState<'Single Family' | 'Condo' | 'Townhouse' | 'Luxury Estate'>('Single Family');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80');
  const [description, setDescription] = useState('');

  if (!isAddPropertyOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !address.trim()) return;

    addProperty({
      title,
      address,
      city,
      state,
      zip,
      price: Number(price),
      beds: Number(beds),
      baths: Number(baths),
      sqft: Number(sqft),
      propertyType,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      status: 'Active',
      description: description || 'Beautiful home with modern architecture, open floorplan, and spacious yard.'
    });

    setAddPropertyOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-gray-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden border border-gray-200">
        
        {/* Header */}
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
          <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
            <Home className="w-4 h-4 text-amber-500" /> Add Property Listing to Inventory
          </h3>
          <button
            onClick={() => setAddPropertyOpen(false)}
            className="p-1 text-gray-400 hover:text-gray-700 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-3 text-xs">
          
          <div>
            <label className="font-semibold text-gray-700 block mb-1">Property Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Skyline Heights Residence"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-gray-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Street Address *</label>
            <input
              type="text"
              required
              placeholder="e.g. 1402 Willow Creek Rd"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-gray-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="font-semibold text-gray-700 block mb-1">City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-gray-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="font-semibold text-gray-700 block mb-1">State</label>
              <input
                type="text"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-gray-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="font-semibold text-gray-700 block mb-1">Zip Code</label>
              <input
                type="text"
                value={zip}
                onChange={(e) => setZip(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-gray-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-semibold text-gray-700 block mb-1">Price ($)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-gray-900 font-bold focus:outline-none"
              />
            </div>
            <div>
              <label className="font-semibold text-gray-700 block mb-1">Property Type</label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value as any)}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-gray-900 focus:outline-none"
              >
                <option value="Single Family">Single Family</option>
                <option value="Condo">Condo</option>
                <option value="Townhouse">Townhouse</option>
                <option value="Luxury Estate">Luxury Estate</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="font-semibold text-gray-700 block mb-1">Beds</label>
              <input
                type="number"
                value={beds}
                onChange={(e) => setBeds(Number(e.target.value))}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-gray-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="font-semibold text-gray-700 block mb-1">Baths</label>
              <input
                type="number"
                value={baths}
                onChange={(e) => setBaths(Number(e.target.value))}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-gray-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="font-semibold text-gray-700 block mb-1">SqFt</label>
              <input
                type="number"
                value={sqft}
                onChange={(e) => setSqft(Number(e.target.value))}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-gray-900 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Listing Photo URL</label>
            <input
              type="text"
              placeholder="https://..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-gray-900 focus:outline-none text-xs"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Description</label>
            <textarea
              rows={2}
              placeholder="Key amenities, architectural style..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-gray-900 focus:outline-none"
            ></textarea>
          </div>

          <div className="pt-3 border-t border-gray-200 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setAddPropertyOpen(false)}
              className="px-4 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-amber-500 text-white font-bold rounded-lg hover:bg-amber-600 transition-colors cursor-pointer shadow-xs"
            >
              Add Listing
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

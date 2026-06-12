'use client';

import { X, Clock, DollarSign, Calendar, MapPin, Plane, Star, Heart } from 'lucide-react';
import { Destination } from '@/data/destinations';
import { useState } from 'react';

interface DestinationDetailProps {
  destination: Destination;
  onClose: () => void;
  dreamList: string[];
  onToggleDream: (id: string) => void;
}

const budgetLabels: Record<string, string> = {
  'under1000': 'Under $1,000',
  '1000-2000': '$1,000–$2,000',
  '2000-4000': '$2,000–$4,000',
  'luxury': 'Luxury',
};

const tagColors: Record<string, string> = {
  food: 'bg-orange-100 text-orange-700',
  nature: 'bg-green-100 text-green-700',
  beach: 'bg-cyan-100 text-cyan-700',
  culture: 'bg-purple-100 text-purple-700',
  shopping: 'bg-pink-100 text-pink-700',
  nightlife: 'bg-indigo-100 text-indigo-700',
  photography: 'bg-yellow-100 text-yellow-700',
  history: 'bg-amber-100 text-amber-700',
  mountains: 'bg-teal-100 text-teal-700',
  relaxing: 'bg-blue-100 text-blue-700',
  adventure: 'bg-red-100 text-red-700',
};

export default function DestinationDetail({
  destination: dest,
  onClose,
  dreamList,
  onToggleDream,
}: DestinationDetailProps) {
  const [imgError, setImgError] = useState(false);
  const isSaved = dreamList.includes(dest.id);

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Hero Image */}
      <div className="relative h-56 flex-shrink-0 overflow-hidden">
        <img
          src={imgError ? `https://picsum.photos/seed/${dest.id}/800/400` : dest.imageUrl}
          alt={dest.name}
          className="w-full h-full object-cover"
          onError={() => setImgError(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-2 bg-white/20 backdrop-blur-sm text-white rounded-full hover:bg-white/40 transition-all"
        >
          <X size={18} />
        </button>

        {/* Save button */}
        <button
          onClick={() => onToggleDream(dest.id)}
          className={`absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
            isSaved
              ? 'bg-pink-500 text-white'
              : 'bg-white/20 backdrop-blur-sm text-white hover:bg-white/40'
          }`}
        >
          <Heart size={12} fill={isSaved ? 'currentColor' : 'none'} />
          {isSaved ? 'Saved' : 'Save'}
        </button>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h2 className="text-2xl font-bold text-white leading-tight">{dest.name}</h2>
          <p className="text-white/80 text-sm mt-0.5">
            <MapPin size={12} className="inline mr-1" />
            {dest.region}, {dest.country}
          </p>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        {/* Stats row */}
        <div className="grid grid-cols-3 divide-x divide-gray-100 bg-gray-50 border-b border-gray-100">
          <div className="flex flex-col items-center py-3 px-2">
            <DollarSign size={16} className="text-indigo-500 mb-1" />
            <span className="text-xs font-bold text-gray-800">${dest.estimatedBudget.toLocaleString()}</span>
            <span className="text-xs text-gray-400">est. budget</span>
          </div>
          <div className="flex flex-col items-center py-3 px-2">
            <Clock size={16} className="text-indigo-500 mb-1" />
            <span className="text-xs font-bold text-gray-800">{dest.recommendedDays} days</span>
            <span className="text-xs text-gray-400">recommended</span>
          </div>
          <div className="flex flex-col items-center py-3 px-2">
            <Plane size={16} className="text-indigo-500 mb-1" />
            <span className="text-xs font-bold text-gray-800">{dest.fromSingaporeFlightHours}h</span>
            <span className="text-xs text-gray-400">from SG</span>
          </div>
        </div>

        <div className="p-4 space-y-5">
          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {dest.tags.map((tag) => (
              <span
                key={tag}
                className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${tagColors[tag] || 'bg-gray-100 text-gray-600'}`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Description */}
          <div>
            <p className="text-gray-600 text-sm leading-relaxed">{dest.description}</p>
          </div>

          {/* Why go */}
          <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
            <div className="flex items-center gap-2 mb-2">
              <Star size={14} className="text-indigo-500" fill="currentColor" />
              <h3 className="text-sm font-bold text-indigo-800">Why you might love it</h3>
            </div>
            <p className="text-sm text-indigo-700 leading-relaxed">{dest.whyGo}</p>
          </div>

          {/* Best time */}
          <div className="flex items-start gap-2">
            <Calendar size={15} className="text-gray-400 mt-0.5 flex-shrink-0" />
            <div>
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Best Season</span>
              <p className="text-sm text-gray-700 font-medium">{dest.bestSeason}</p>
            </div>
          </div>

          {/* Top places */}
          <div>
            <h3 className="text-sm font-bold text-gray-800 mb-3">Top 5 Places to Visit</h3>
            <div className="space-y-2">
              {dest.topPlaces.map((place, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-sm text-gray-700">{place}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Food */}
          <div>
            <h3 className="text-sm font-bold text-gray-800 mb-3">Must-Try Food</h3>
            <div className="flex flex-wrap gap-2">
              {dest.foods.map((food, i) => (
                <span
                  key={i}
                  className="flex items-center gap-1 px-3 py-1.5 bg-orange-50 text-orange-700 rounded-lg text-xs font-medium border border-orange-100"
                >
                  🍜 {food}
                </span>
              ))}
            </div>
          </div>

          {/* Itinerary */}
          <div>
            <h3 className="text-sm font-bold text-gray-800 mb-3">Sample Itinerary</h3>
            <div className="space-y-3">
              {dest.itinerary.map((day) => (
                <div key={day.day} className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-xs font-bold flex items-center justify-center">
                    {day.day}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800">{day.title}</p>
                    <p className="text-xs text-gray-500 leading-relaxed mt-0.5">{day.activities}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Budget breakdown */}
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
            <h3 className="text-sm font-bold text-gray-800 mb-2">Budget Overview</h3>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">Category</span>
              <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">
                {budgetLabels[dest.budgetCategory]}
              </span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-gray-500">Estimated total from SG</span>
              <span className="text-sm font-bold text-gray-800">~${dest.estimatedBudget.toLocaleString()} USD</span>
            </div>
          </div>

          <div className="pb-4" />
        </div>
      </div>
    </div>
  );
}

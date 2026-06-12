'use client';

import { useState } from 'react';
import { Clock, MapPin, Heart } from 'lucide-react';
import { Destination } from '@/data/destinations';

interface DestinationCardProps {
  destination: Destination;
  onSelect: (dest: Destination) => void;
  isSelected: boolean;
  dreamList: string[];
  onToggleDream: (id: string) => void;
}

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

export default function DestinationCard({
  destination: dest,
  onSelect,
  isSelected,
  dreamList,
  onToggleDream,
}: DestinationCardProps) {
  const [imgError, setImgError] = useState(false);
  const isSaved = dreamList.includes(dest.id);

  return (
    <div
      className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        isSelected
          ? 'ring-2 ring-indigo-500 shadow-lg shadow-indigo-100'
          : 'shadow-md hover:shadow-indigo-100/50'
      }`}
      onClick={() => onSelect(dest)}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={imgError ? `https://picsum.photos/seed/${dest.id}/400/200` : dest.imageUrl}
          alt={dest.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={() => setImgError(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

        {/* Heart / save */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleDream(dest.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all ${
            isSaved ? 'bg-pink-500 text-white' : 'bg-white/20 text-white hover:bg-white/40'
          }`}
        >
          <Heart size={14} fill={isSaved ? 'currentColor' : 'none'} />
        </button>

        {/* Budget badge */}
        <div className="absolute top-3 left-3">
          <span className="bg-black/40 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            ${dest.estimatedBudget.toLocaleString()}
          </span>
        </div>

        {/* Title */}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <h3 className="text-white font-bold text-base leading-tight">{dest.name}</h3>
          <p className="text-white/75 text-xs mt-0.5 flex items-center gap-1">
            <MapPin size={10} />
            {dest.country}
          </p>
        </div>
      </div>

      {/* Card Body */}
      <div className="bg-white p-3">
        <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 mb-3">
          {dest.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {dest.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${tagColors[tag] || 'bg-gray-100 text-gray-600'}`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Meta */}
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <Clock size={11} />
            {dest.recommendedDays} days
          </span>
          <span>✈️ {dest.fromSingaporeFlightHours}h from SG</span>
          <span className="text-indigo-500 font-semibold">{dest.bestSeason.split(',')[0]}</span>
        </div>
      </div>

      {/* Selected indicator */}
      {isSelected && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500" />
      )}
    </div>
  );
}

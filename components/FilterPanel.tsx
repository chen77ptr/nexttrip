'use client';

import { BudgetCategory, Filters, TravelMood, TripLength } from '@/data/destinations';
import { SlidersHorizontal, X } from 'lucide-react';

interface FilterPanelProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  resultCount: number;
  totalCount: number;
}

const budgets: { value: BudgetCategory; label: string; emoji: string }[] = [
  { value: 'under1000', label: 'Under $1,000', emoji: '💚' },
  { value: '1000-2000', label: '$1,000–$2,000', emoji: '💛' },
  { value: '2000-4000', label: '$2,000–$4,000', emoji: '🧡' },
  { value: 'luxury', label: 'Luxury $4,000+', emoji: '💎' },
];

const tripLengths: { value: TripLength; label: string }[] = [
  { value: 'weekend', label: 'Weekend (1–2d)' },
  { value: '3-5days', label: '3–5 Days' },
  { value: '1week', label: '1 Week' },
  { value: '2weeks+', label: '2 Weeks+' },
];

const moods: { value: TravelMood; emoji: string; label: string }[] = [
  { value: 'food', emoji: '🍜', label: 'Food' },
  { value: 'nature', emoji: '🌿', label: 'Nature' },
  { value: 'beach', emoji: '🏖', label: 'Beach' },
  { value: 'culture', emoji: '🎭', label: 'Culture' },
  { value: 'shopping', emoji: '🛍', label: 'Shopping' },
  { value: 'nightlife', emoji: '🌃', label: 'Nightlife' },
  { value: 'photography', emoji: '📸', label: 'Photo' },
  { value: 'history', emoji: '🏛', label: 'History' },
  { value: 'mountains', emoji: '⛰', label: 'Mountains' },
  { value: 'relaxing', emoji: '🧘', label: 'Relax' },
  { value: 'adventure', emoji: '🧗', label: 'Adventure' },
];

export default function FilterPanel({ filters, onChange, resultCount, totalCount }: FilterPanelProps) {
  const hasActiveFilters =
    filters.budget.length > 0 || filters.tripLength.length > 0 || filters.mood.length > 0;

  function toggleBudget(val: BudgetCategory) {
    const next = filters.budget.includes(val)
      ? filters.budget.filter((v) => v !== val)
      : [...filters.budget, val];
    onChange({ ...filters, budget: next });
  }

  function toggleTripLength(val: TripLength) {
    const next = filters.tripLength.includes(val)
      ? filters.tripLength.filter((v) => v !== val)
      : [...filters.tripLength, val];
    onChange({ ...filters, tripLength: next });
  }

  function toggleMood(val: TravelMood) {
    const next = filters.mood.includes(val)
      ? filters.mood.filter((v) => v !== val)
      : [...filters.mood, val];
    onChange({ ...filters, mood: next });
  }

  function clearAll() {
    onChange({ budget: [], tripLength: [], mood: [], startingPoint: 'anywhere' });
  }

  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-100 overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-100 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-indigo-500" />
            <span className="text-sm font-bold text-gray-800">Filters</span>
          </div>
          {hasActiveFilters && (
            <button
              onClick={clearAll}
              className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 font-medium transition-colors"
            >
              <X size={12} />
              Clear
            </button>
          )}
        </div>
        {/* Result count */}
        <div className="mt-2">
          <div className="text-xs text-gray-500">
            <span className="font-bold text-indigo-600">{resultCount}</span>
            <span> of {totalCount} destinations</span>
          </div>
          <div className="mt-1.5 h-1 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
              style={{ width: `${(resultCount / totalCount) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Budget */}
        <div>
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Budget</h3>
          <div className="space-y-2">
            {budgets.map((b) => {
              const active = filters.budget.includes(b.value);
              return (
                <button
                  key={b.value}
                  onClick={() => toggleBudget(b.value)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span className="text-base">{b.emoji}</span>
                  <span>{b.label}</span>
                  {active && (
                    <X size={14} className="ml-auto opacity-70" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Trip length */}
        <div>
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Trip Length</h3>
          <div className="grid grid-cols-2 gap-2">
            {tripLengths.map((t) => {
              const active = filters.tripLength.includes(t.value);
              return (
                <button
                  key={t.value}
                  onClick={() => toggleTripLength(t.value)}
                  className={`px-2 py-2 rounded-xl text-xs font-semibold text-center transition-all ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Travel Mood / Vibe */}
        <div>
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Travel Vibe</h3>
          <div className="flex flex-wrap gap-2">
            {moods.map((m) => {
              const active = filters.mood.includes(m.value);
              return (
                <button
                  key={m.value}
                  onClick={() => toggleMood(m.value)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <span>{m.emoji}</span>
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Starting point */}
        <div>
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Starting From</h3>
          <div className="space-y-2">
            {(['singapore', 'china', 'malaysia', 'anywhere'] as const).map((sp) => (
              <button
                key={sp}
                onClick={() => onChange({ ...filters, startingPoint: sp })}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all capitalize ${
                  filters.startingPoint === sp
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span>
                  {sp === 'singapore' ? '🇸🇬' : sp === 'china' ? '🇨🇳' : sp === 'malaysia' ? '🇲🇾' : '🌍'}
                </span>
                {sp === 'anywhere' ? 'Anywhere' : sp.charAt(0).toUpperCase() + sp.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

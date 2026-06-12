'use client';

import { useState } from 'react';
import { Destination, BudgetCategory, TravelMood, getRecommendations } from '@/data/destinations';
import { Sparkles, MapPin, Heart, Clock } from 'lucide-react';

interface RecommendationFormProps {
  onShowOnMap: (dest: Destination) => void;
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

export default function RecommendationForm({ onShowOnMap, dreamList, onToggleDream }: RecommendationFormProps) {
  const [form, setForm] = useState({
    startingPoint: 'Singapore',
    budget: '' as BudgetCategory | '',
    days: '',
    vibe: '' as TravelMood | '',
    avoid: '',
    month: '',
  });
  const [results, setResults] = useState<Destination[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const recs = getRecommendations({
        budget: form.budget,
        days: form.days,
        vibe: form.vibe,
        avoid: form.avoid,
        startingPoint: form.startingPoint,
      });
      setResults(recs);
      setHasSearched(true);
      setLoading(false);
    }, 800);
  }

  function getMatchReason(dest: Destination): string {
    const reasons: string[] = [];
    if (form.vibe && dest.tags.includes(form.vibe as TravelMood)) {
      reasons.push(`great for ${form.vibe}`);
    }
    if (form.budget && dest.budgetCategory === form.budget) {
      reasons.push('fits your budget');
    }
    if (form.days) {
      const days = parseInt(form.days);
      if (Math.abs(dest.recommendedDays - days) <= 2) {
        reasons.push(`ideal ${dest.recommendedDays}-day trip`);
      }
    }
    if (reasons.length === 0) reasons.push('matches your travel style');
    return reasons.join(' · ');
  }

  return (
    <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 border border-indigo-500/30">
            <Sparkles size={12} />
            AI-Style Recommendations
          </div>
          <h2 className="text-3xl font-bold text-white mb-3">Tell us your travel style</h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Answer a few questions and we'll match you with destinations that fit exactly what you're looking for.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Starting city */}
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                Starting City
              </label>
              <select
                value={form.startingPoint}
                onChange={(e) => setForm({ ...form, startingPoint: e.target.value })}
                className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
              >
                <option value="Singapore" className="text-gray-900">Singapore</option>
                <option value="Kuala Lumpur" className="text-gray-900">Kuala Lumpur</option>
                <option value="Shanghai" className="text-gray-900">Shanghai</option>
                <option value="Beijing" className="text-gray-900">Beijing</option>
                <option value="Hong Kong" className="text-gray-900">Hong Kong</option>
              </select>
            </div>

            {/* Budget */}
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                Budget (USD)
              </label>
              <select
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value as BudgetCategory | '' })}
                className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              >
                <option value="" className="text-gray-900">Any budget</option>
                <option value="under1000" className="text-gray-900">Under $1,000</option>
                <option value="1000-2000" className="text-gray-900">$1,000 – $2,000</option>
                <option value="2000-4000" className="text-gray-900">$2,000 – $4,000</option>
                <option value="luxury" className="text-gray-900">Luxury ($4,000+)</option>
              </select>
            </div>

            {/* Number of days */}
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                Number of Days
              </label>
              <input
                type="number"
                min={1}
                max={30}
                placeholder="e.g. 5"
                value={form.days}
                onChange={(e) => setForm({ ...form, days: e.target.value })}
                className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-500 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            {/* Preferred vibe */}
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                Preferred Vibe
              </label>
              <select
                value={form.vibe}
                onChange={(e) => setForm({ ...form, vibe: e.target.value as TravelMood | '' })}
                className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              >
                <option value="" className="text-gray-900">Any vibe</option>
                <option value="food" className="text-gray-900">🍜 Food & Culinary</option>
                <option value="nature" className="text-gray-900">🌿 Nature</option>
                <option value="beach" className="text-gray-900">🏖 Beach</option>
                <option value="culture" className="text-gray-900">🎭 Culture</option>
                <option value="shopping" className="text-gray-900">🛍 Shopping</option>
                <option value="nightlife" className="text-gray-900">🌃 Nightlife</option>
                <option value="photography" className="text-gray-900">📸 Photography</option>
                <option value="history" className="text-gray-900">🏛 History</option>
                <option value="mountains" className="text-gray-900">⛰ Mountains</option>
                <option value="relaxing" className="text-gray-900">🧘 Relaxing</option>
                <option value="adventure" className="text-gray-900">🧗 Adventure</option>
              </select>
            </div>

            {/* Avoid */}
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                Avoid (country/city)
              </label>
              <input
                type="text"
                placeholder="e.g. Japan, Europe..."
                value={form.avoid}
                onChange={(e) => setForm({ ...form, avoid: e.target.value })}
                className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-500 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            {/* Month */}
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                Month of Travel
              </label>
              <select
                value={form.month}
                onChange={(e) => setForm({ ...form, month: e.target.value })}
                className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              >
                <option value="" className="text-gray-900">Any month</option>
                {['January','February','March','April','May','June','July','August','September','October','November','December'].map((m) => (
                  <option key={m} value={m} className="text-gray-900">{m}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold px-8 py-3 rounded-xl transition-all duration-200 shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Finding destinations…
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Recommend Destinations
                </>
              )}
            </button>
          </div>
        </form>

        {/* Results */}
        {hasSearched && !loading && (
          <div>
            {results.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">🗺️</div>
                <p className="text-gray-400 text-lg">No exact matches found.</p>
                <p className="text-gray-500 text-sm mt-1">Try relaxing your filters — the world is big!</p>
              </div>
            ) : (
              <>
                <h3 className="text-white font-bold text-lg mb-4 text-center">
                  ✨ {results.length} destinations matched your style
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                  {results.map((dest) => (
                    <div
                      key={dest.id}
                      className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group"
                    >
                      <div className="relative h-40 overflow-hidden">
                        <img
                          src={imgErrors[dest.id] ? `https://picsum.photos/seed/${dest.id}/400/200` : dest.imageUrl}
                          alt={dest.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={() => setImgErrors((prev) => ({ ...prev, [dest.id]: true }))}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                        <div className="absolute bottom-0 left-0 p-3">
                          <h4 className="text-white font-bold text-sm">{dest.name}</h4>
                          <p className="text-white/70 text-xs">{dest.country}</p>
                        </div>
                        <button
                          onClick={() => onToggleDream(dest.id)}
                          className="absolute top-2 right-2 p-1.5 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/40 transition-all"
                        >
                          <Heart
                            size={12}
                            fill={dreamList.includes(dest.id) ? 'currentColor' : 'none'}
                            className={dreamList.includes(dest.id) ? 'text-pink-400' : ''}
                          />
                        </button>
                      </div>
                      <div className="p-3">
                        <p className="text-xs text-indigo-600 font-semibold mb-2 capitalize">{getMatchReason(dest)}</p>
                        <div className="flex flex-wrap gap-1 mb-3">
                          {dest.tags.slice(0, 2).map((tag) => (
                            <span key={tag} className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${tagColors[tag] || 'bg-gray-100 text-gray-600'}`}>
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                          <span className="flex items-center gap-1">
                            <Clock size={10} />
                            {dest.recommendedDays}d
                          </span>
                          <span className="flex items-center gap-1">
                            💰 ${dest.estimatedBudget.toLocaleString()}
                          </span>
                        </div>
                        <button
                          onClick={() => onShowOnMap(dest)}
                          className="w-full flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold py-2 rounded-lg transition-colors"
                        >
                          <MapPin size={11} />
                          Show on Map
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

'use client';

import { useState, useMemo, useCallback } from 'react';
import dynamic from 'next/dynamic';
import {
  destinations,
  filterDestinations,
  Destination,
  Filters,
} from '@/data/destinations';
import FilterPanel from '@/components/FilterPanel';
import DestinationDetail from '@/components/DestinationDetail';
import DestinationCard from '@/components/DestinationCard';
import RecommendationForm from '@/components/RecommendationForm';
import { Search, Globe, Heart, ChevronDown, SlidersHorizontal, X, Map, LayoutGrid } from 'lucide-react';

const MapView = dynamic(() => import('@/components/MapView'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-slate-100">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-3" />
        <p className="text-gray-500 text-sm font-medium">Loading map…</p>
      </div>
    </div>
  ),
});

const EXAMPLE_SEARCHES = [
  'Japan', 'Beach trip', 'Ancient towns in China', 'Food destination', 'Cold weather', 'Nature and mountains',
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<Filters>({
    budget: [],
    tripLength: [],
    mood: [],
    startingPoint: 'anywhere',
  });
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [dreamList, setDreamList] = useState<string[]>([]);
  const [zoomTarget, setZoomTarget] = useState<Destination | null>(null);
  const [view, setView] = useState<'map' | 'grid'>('map');
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  const filteredDestinations = useMemo(
    () => filterDestinations(destinations, filters, searchQuery),
    [filters, searchQuery]
  );

  const handleDestinationSelect = useCallback((dest: Destination) => {
    setSelectedDestination(dest);
    setShowDetail(true);
  }, []);

  const handleViewDetails = useCallback((dest: Destination) => {
    setSelectedDestination(dest);
    setShowDetail(true);
  }, []);

  const handleShowOnMap = useCallback((dest: Destination) => {
    setView('map');
    setZoomTarget(dest);
    setSelectedDestination(dest);
    setTimeout(() => setZoomTarget(null), 2000);
    document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleToggleDream = useCallback((id: string) => {
    setDreamList((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    );
  }, []);

  const hasActiveFilters = filters.budget.length > 0 || filters.tripLength.length > 0 || filters.mood.length > 0;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Globe size={16} className="text-white" />
            </div>
            <span className="font-bold text-gray-900 text-lg">NextTrip</span>
            <span className="text-xs bg-amber-100 text-amber-700 font-semibold px-2 py-0.5 rounded-full ml-1">
              Prototype
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600 font-medium">
            <button
              onClick={() => document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-indigo-600 transition-colors"
            >
              Explore Map
            </button>
            <button
              onClick={() => document.getElementById('recommend-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-indigo-600 transition-colors"
            >
              Get Recommendations
            </button>
          </nav>
          <div className="flex items-center gap-2">
            {dreamList.length > 0 && (
              <div className="flex items-center gap-1.5 bg-pink-50 text-pink-600 px-3 py-1.5 rounded-full text-xs font-semibold">
                <Heart size={12} fill="currentColor" />
                {dreamList.length} saved
              </div>
            )}
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="pt-14 relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 min-h-[420px] flex items-center">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-1/4 w-72 h-72 bg-indigo-500 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-500 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 py-16 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur text-white/80 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 border border-white/20">
            <Globe size={12} />
            {destinations.length} destinations · Updated 2025
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
            Where should you
            <br />
            <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
              go next?
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Explore the world visually. Discover destinations by mood, budget, weather, culture and hidden gems.
          </p>

          {/* Search bar */}
          <div className="relative max-w-2xl mx-auto">
            <div className="relative flex items-center">
              <Search className="absolute left-4 text-gray-400" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search country, city, vibe, or trip idea…"
                className="w-full pl-12 pr-10 py-4 rounded-2xl text-gray-800 text-base font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-2xl shadow-black/30"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 text-gray-400 hover:text-gray-600"
                >
                  <X size={16} />
                </button>
              )}
            </div>
            {searchQuery && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl p-3 z-10 text-left">
                <p className="text-sm text-gray-600">
                  {filteredDestinations.length === 0 ? (
                    <span className="text-gray-500">
                      No destinations match &ldquo;<strong>{searchQuery}</strong>&rdquo;
                    </span>
                  ) : (
                    <span>
                      <strong className="text-indigo-600">{filteredDestinations.length}</strong> destinations match
                      &ldquo;<strong>{searchQuery}</strong>&rdquo; — scroll down to explore
                    </span>
                  )}
                </p>
              </div>
            )}
          </div>

          {/* Example searches */}
          <div className="flex flex-wrap justify-center gap-2 mt-5">
            {EXAMPLE_SEARCHES.map((s) => (
              <button
                key={s}
                onClick={() => setSearchQuery(s)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                  searchQuery === s
                    ? 'bg-white text-indigo-700 border-white font-semibold'
                    : 'border-white/30 text-white/70 hover:border-white/60 hover:text-white'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center gap-1 text-white/40 text-xs">
            <ChevronDown size={18} className="animate-bounce" />
          </div>
        </div>
      </section>

      {/* MAP + FILTER SECTION */}
      <section id="map-section" className="flex flex-col" style={{ height: 'calc(100vh - 56px)' }}>
        {/* Toolbar */}
        <div className="bg-white border-b border-gray-100 px-4 py-2 flex items-center justify-between gap-3 flex-shrink-0">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="font-semibold text-indigo-600">{filteredDestinations.length}</span>
            <span>destinations</span>
            {hasActiveFilters && (
              <span className="bg-indigo-100 text-indigo-600 text-xs font-semibold px-2 py-0.5 rounded-full">
                Filtered
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Mobile filter toggle */}
            <button
              onClick={() => setShowFiltersMobile(!showFiltersMobile)}
              className="md:hidden flex items-center gap-1.5 text-xs font-semibold text-gray-600 bg-gray-100 px-3 py-1.5 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <SlidersHorizontal size={14} />
              Filters
              {hasActiveFilters && (
                <span className="w-4 h-4 bg-indigo-600 text-white text-xs rounded-full flex items-center justify-center">
                  {filters.budget.length + filters.tripLength.length + filters.mood.length}
                </span>
              )}
            </button>

            {/* View toggle */}
            <div className="flex items-center bg-gray-100 rounded-lg p-1 gap-1">
              <button
                onClick={() => setView('map')}
                className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${
                  view === 'map' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Map size={13} />
                Map
              </button>
              <button
                onClick={() => setView('grid')}
                className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${
                  view === 'grid' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <LayoutGrid size={13} />
                Grid
              </button>
            </div>
          </div>
        </div>

        {/* Mobile filters drawer */}
        {showFiltersMobile && (
          <div className="md:hidden border-b border-gray-100 h-80 overflow-y-auto flex-shrink-0">
            <FilterPanel
              filters={filters}
              onChange={setFilters}
              resultCount={filteredDestinations.length}
              totalCount={destinations.length}
            />
          </div>
        )}

        {/* Main content area */}
        <div className="flex flex-1 min-h-0">
          {/* Filter sidebar (desktop) */}
          <aside className="hidden md:block w-72 flex-shrink-0 overflow-hidden border-r border-gray-100">
            <FilterPanel
              filters={filters}
              onChange={setFilters}
              resultCount={filteredDestinations.length}
              totalCount={destinations.length}
            />
          </aside>

          {/* Map view */}
          {view === 'map' && (
            <div className="flex-1 relative min-w-0">
              <MapView
                destinations={destinations}
                filteredDestinations={filteredDestinations}
                selectedDestination={selectedDestination}
                onDestinationSelect={handleDestinationSelect}
                zoomTarget={zoomTarget}
                onViewDetails={handleViewDetails}
              />
              {filteredDestinations.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-white rounded-2xl shadow-xl p-8 text-center max-w-xs mx-4 pointer-events-auto">
                    <div className="text-5xl mb-3">🗺️</div>
                    <h3 className="font-bold text-gray-800 mb-1">No matches found</h3>
                    <p className="text-gray-500 text-sm">Try adjusting your filters or search query.</p>
                    <button
                      onClick={() => {
                        setFilters({ budget: [], tripLength: [], mood: [], startingPoint: 'anywhere' });
                        setSearchQuery('');
                      }}
                      className="mt-4 text-sm text-indigo-600 font-semibold hover:underline"
                    >
                      Clear all filters
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Grid view */}
          {view === 'grid' && (
            <div className="flex-1 overflow-y-auto min-w-0 p-4 bg-gray-50">
              {filteredDestinations.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-20">
                  <div className="text-5xl mb-4">🗺️</div>
                  <h3 className="font-bold text-gray-800 text-lg mb-2">No destinations match</h3>
                  <p className="text-gray-500 text-sm mb-4">Try different filters or a different search.</p>
                  <button
                    onClick={() => {
                      setFilters({ budget: [], tripLength: [], mood: [], startingPoint: 'anywhere' });
                      setSearchQuery('');
                    }}
                    className="text-sm text-indigo-600 font-semibold hover:underline"
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredDestinations.map((dest) => (
                    <DestinationCard
                      key={dest.id}
                      destination={dest}
                      onSelect={handleViewDetails}
                      isSelected={selectedDestination?.id === dest.id}
                      dreamList={dreamList}
                      onToggleDream={handleToggleDream}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Detail panel */}
          {showDetail && selectedDestination && (
            <aside className="w-96 flex-shrink-0 border-l border-gray-100 shadow-xl overflow-hidden">
              <DestinationDetail
                destination={selectedDestination}
                onClose={() => setShowDetail(false)}
                dreamList={dreamList}
                onToggleDream={handleToggleDream}
              />
            </aside>
          )}
        </div>
      </section>

      {/* AI RECOMMENDATIONS */}
      <section id="recommend-section">
        <RecommendationForm
          onShowOnMap={handleShowOnMap}
          dreamList={dreamList}
          onToggleDream={handleToggleDream}
        />
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-gray-400 py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Globe size={14} className="text-white" />
            </div>
            <span className="font-bold text-white">NextTrip</span>
            <span className="text-xs bg-amber-900/50 text-amber-400 px-2 py-0.5 rounded-full">Prototype</span>
          </div>
          <p className="text-sm text-gray-500">Built for visual travel discovery</p>
          <div className="flex items-center gap-4 text-xs text-gray-600">
            <span>{destinations.length} destinations</span>
            <span>·</span>
            <span>Mock data only</span>
            <span>·</span>
            <span>No real bookings</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

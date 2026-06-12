'use client';

import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Destination } from '@/data/destinations';
import 'leaflet/dist/leaflet.css';

interface MapViewProps {
  destinations: Destination[];
  filteredDestinations: Destination[];
  selectedDestination: Destination | null;
  onDestinationSelect: (dest: Destination) => void;
  zoomTarget: Destination | null;
  onViewDetails: (dest: Destination) => void;
}

function createMarkerIcon(isFiltered: boolean, isSelected: boolean) {
  const size = isSelected ? 28 : 20;
  const color = isSelected ? '#F59E0B' : isFiltered ? '#4F46E5' : '#9CA3AF';
  const border = isSelected ? '3px solid #FDE68A' : isFiltered ? '2px solid white' : '2px solid #E5E7EB';
  const shadow = isSelected
    ? '0 0 0 6px rgba(245,158,11,0.2), 0 4px 12px rgba(0,0,0,0.4)'
    : isFiltered
    ? '0 2px 8px rgba(79,70,229,0.4)'
    : '0 1px 4px rgba(0,0,0,0.2)';
  const pulse = isSelected
    ? `<div style="position:absolute;top:-8px;left:-8px;width:${size + 16}px;height:${size + 16}px;border-radius:50%;background:rgba(245,158,11,0.2);animation:pulse 2s infinite;"></div>`
    : '';

  return L.divIcon({
    className: '',
    html: `<div style="position:relative;display:flex;align-items:center;justify-content:center;">
      ${pulse}
      <div style="width:${size}px;height:${size}px;background:${color};border:${border};border-radius:50%;box-shadow:${shadow};transition:all 0.3s ease;cursor:pointer;display:flex;align-items:center;justify-content:center;">
        ${isSelected ? '<div style="width:8px;height:8px;background:white;border-radius:50%;"></div>' : ''}
      </div>
    </div>`,
    iconSize: [size + 16, size + 16],
    iconAnchor: [(size + 16) / 2, (size + 16) / 2],
    popupAnchor: [0, -(size + 16) / 2 - 4],
  });
}

function ZoomController({ target }: { target: Destination | null }) {
  const map = useMap();
  useEffect(() => {
    if (target) {
      map.flyTo([target.latitude, target.longitude], 10, { duration: 1.5 });
    }
  }, [target, map]);
  return null;
}

export default function MapView({
  destinations,
  filteredDestinations,
  selectedDestination,
  onDestinationSelect,
  zoomTarget,
  onViewDetails,
}: MapViewProps) {
  const filteredIds = new Set(filteredDestinations.map((d) => d.id));
  const hasFilters = filteredDestinations.length < destinations.length;

  return (
    <MapContainer
      center={[20, 100]}
      zoom={4}
      style={{ width: '100%', height: '100%' }}
      zoomControl={true}
      attributionControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        subdomains="abcd"
        maxZoom={19}
      />
      <ZoomController target={zoomTarget} />
      {destinations.map((dest) => {
        const isFiltered = !hasFilters || filteredIds.has(dest.id);
        const isSelected = selectedDestination?.id === dest.id;
        return (
          <Marker
            key={dest.id}
            position={[dest.latitude, dest.longitude]}
            icon={createMarkerIcon(isFiltered, isSelected)}
            eventHandlers={{
              click: () => onDestinationSelect(dest),
            }}
            opacity={!hasFilters || isFiltered ? 1 : 0.25}
          >
            <Popup
              maxWidth={280}
              minWidth={240}
              closeButton={true}
              className="custom-popup"
            >
              <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '8px', marginBottom: '10px' }}>
                  <img
                    src={dest.imageUrl}
                    alt={dest.name}
                    style={{ width: '100%', height: '140px', objectFit: 'cover', display: 'block' }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${dest.id}/400/200`;
                    }}
                  />
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0,
                    background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                    padding: '20px 10px 8px',
                    color: 'white',
                  }}>
                    <div style={{ fontSize: '16px', fontWeight: '700', lineHeight: 1.2 }}>{dest.name}</div>
                    <div style={{ fontSize: '12px', opacity: 0.85 }}>{dest.country}</div>
                  </div>
                </div>
                <p style={{ fontSize: '12px', color: '#6B7280', margin: '0 0 10px', lineHeight: 1.5 }}>
                  {dest.description.slice(0, 90)}…
                </p>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
                  {dest.tags.slice(0, 3).map((tag) => (
                    <span key={tag} style={{
                      background: '#EEF2FF', color: '#4F46E5',
                      fontSize: '10px', fontWeight: '600', padding: '2px 8px',
                      borderRadius: '9999px', textTransform: 'capitalize',
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '12px', marginBottom: '12px', fontSize: '11px', color: '#6B7280' }}>
                  <span>💰 ${dest.estimatedBudget.toLocaleString()}</span>
                  <span>🗓 {dest.recommendedDays} days</span>
                  <span>✈️ {dest.fromSingaporeFlightHours}h</span>
                </div>
                <div style={{ fontSize: '11px', color: '#6B7280', marginBottom: '12px' }}>
                  🌤 Best: {dest.bestSeason}
                </div>
                <button
                  onClick={() => onViewDetails(dest)}
                  style={{
                    width: '100%', background: '#4F46E5', color: 'white',
                    border: 'none', borderRadius: '8px', padding: '8px',
                    fontSize: '12px', fontWeight: '600', cursor: 'pointer',
                    transition: 'background 0.2s',
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.background = '#4338CA')}
                  onMouseOut={(e) => (e.currentTarget.style.background = '#4F46E5')}
                >
                  View Details →
                </button>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}

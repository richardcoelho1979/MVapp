import React, { useState } from 'react';
import { TripStop, Language } from '../../types';
import { normalizeTownKey } from '../../data/tripData';
import { 
  Navigation, 
  MapPin, 
  Plus, 
  Car, 
  ExternalLink, 
  Info, 
  Check, 
  Sparkles 
} from 'lucide-react';

interface InteractiveRouteMapProps {
  stops: TripStop[];
  language: Language;
  onAddStopToRoute?: (poi: { name: string; town: string; category: string; address: string; notes: string; imageUrl: string }) => void;
  fullGoogleMapsRouteUrl?: string;
  userLocationTown?: string;
  isLiveLocationActive?: boolean;
}

// Canonical town coordinates on a 600x380 SVG canvas representing Martha's Vineyard
const TOWN_COORDINATES: Record<string, { x: number; y: number; labelPt: string; labelEn: string; isPort?: boolean }> = {
  'vineyard-haven': { x: 230, y: 110, labelPt: 'Vineyard Haven (Porto Balsa)', labelEn: 'Vineyard Haven (Ferry Port)', isPort: true },
  'oak-bluffs': { x: 330, y: 115, labelPt: 'Oak Bluffs (Porto Balsa)', labelEn: 'Oak Bluffs (Ferry Port)', isPort: true },
  'edgartown': { x: 420, y: 220, labelPt: 'Edgartown', labelEn: 'Edgartown' },
  'katama': { x: 400, y: 310, labelPt: 'Katama / South Beach', labelEn: 'Katama / South Beach' },
  'west-tisbury': { x: 210, y: 220, labelPt: 'West Tisbury', labelEn: 'West Tisbury' },
  'chilmark': { x: 130, y: 270, labelPt: 'Chilmark / Menemsha', labelEn: 'Chilmark / Menemsha' },
  'aquinnah': { x: 55, y: 320, labelPt: 'Aquinnah (Falésias)', labelEn: 'Aquinnah (Cliffs)' },
  'chappaquiddick': { x: 510, y: 235, labelPt: 'Chappaquiddick', labelEn: 'Chappaquiddick' }
};

// Popular midway POIs along the roads that can be previewed or added
const MIDWAY_POIS = [
  {
    id: 'poi-jaws-bridge',
    x: 375,
    y: 165,
    name: 'Jaws Bridge & State Beach',
    town: 'Oak Bluffs / Edgartown',
    category: 'Praia & Cinema',
    address: 'Beach Rd, Martha\'s Vineyard, MA',
    notes: 'Ponte histórica do filme Tubarão (1975) e praia ao longo da Beach Rd.',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    road: 'Beach Rd'
  },
  {
    id: 'poi-morning-glory',
    x: 390,
    y: 255,
    name: 'Morning Glory Farm',
    town: 'Edgartown',
    category: 'Mercado & Fazenda',
    address: '120 Meshacket Rd, Edgartown, MA',
    notes: 'Famosa fazenda com tortas de maçã frescas, queijos da ilha e flores.',
    imageUrl: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=600&q=80',
    road: 'Edgartown-West Tisbury Rd'
  },
  {
    id: 'poi-alleys',
    x: 215,
    y: 195,
    name: 'Alley’s General Store & Artisans',
    town: 'West Tisbury',
    category: 'Mercado Histórico',
    address: '1045 State Rd, West Tisbury, MA',
    notes: 'Mercado mais antigo de MV em funcionamento contínuo desde 1858.',
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80',
    road: 'State Rd'
  },
  {
    id: 'poi-menemsha',
    x: 110,
    y: 245,
    name: 'Menemsha Harbor Seafood',
    town: 'Chilmark',
    category: 'Frutos do Mar & Sunset',
    address: 'Basin Rd, Chilmark, MA',
    notes: 'Porto de pesca autêntico famoso pelo pôr do sol e lagostas frescas.',
    imageUrl: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=600&q=80',
    road: 'North Rd / Basin Rd'
  }
];

export const InteractiveRouteMap: React.FC<InteractiveRouteMapProps> = ({
  stops,
  language,
  onAddStopToRoute,
  fullGoogleMapsRouteUrl,
  userLocationTown,
  isLiveLocationActive
}) => {
  const [selectedPoi, setSelectedPoi] = useState<typeof MIDWAY_POIS[0] | null>(null);

  // Tourist Real-time / Starting Location
  const originTownKey = normalizeTownKey(userLocationTown || stops[0]?.town || 'vineyard-haven');
  const touristCoords = TOWN_COORDINATES[originTownKey] || TOWN_COORDINATES['vineyard-haven'];

  // Map stop coordinates
  const stopPoints = stops.map((stop, idx) => {
    const key = normalizeTownKey(stop.town);
    const coords = TOWN_COORDINATES[key] || { x: 300, y: 200, labelPt: stop.town, labelEn: stop.town };
    // Add slight offset if multiple stops in same town so markers don't overlap completely
    const offsetIndex = stops.filter((s, i) => i < idx && normalizeTownKey(s.town) === key).length;
    return {
      stop,
      index: idx,
      x: coords.x + (offsetIndex % 2 === 0 ? offsetIndex * 8 : -offsetIndex * 8),
      y: coords.y + (offsetIndex > 0 ? (offsetIndex % 2 === 0 ? -offsetIndex * 6 : offsetIndex * 6) : 0)
    };
  });

  // Build SVG path data connecting stops in sequence
  const routePathD = stopPoints.length > 1 
    ? stopPoints.reduce((acc, pt, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`, '')
    : '';

  return (
    <div 
      className="bg-slate-950 rounded-3xl p-4 sm:p-6 text-white border border-slate-800 shadow-lg space-y-4 relative overflow-hidden"
      id="interactive-route-map-component"
    >
      {/* Map Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">🗺️</span>
            <h3 className="text-sm sm:text-base font-black tracking-tight text-white">
              {language === 'PT' ? 'Mapa Interativo da Ilha & Rota do Dia' : 'Interactive Island Map & Daily Route'}
            </h3>
            <span className="text-[10px] font-black uppercase tracking-wider bg-sky-500/20 text-sky-300 border border-sky-400/30 px-2 py-0.5 rounded-full">
              Martha’s Vineyard
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            {language === 'PT'
              ? 'Visualize o trajeto sequencial da balsa até as cidades, com opções para adicionar paradas no caminho.'
              : 'Follow your driving trajectory across island towns, with quick stops to add along the roads.'}
          </p>
        </div>

        {fullGoogleMapsRouteUrl && (
          <a
            href={fullGoogleMapsRouteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#0284C7] hover:bg-sky-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition-all self-start sm:self-auto cursor-pointer"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>{language === 'PT' ? 'GPS no Google Maps' : 'Open in GPS'}</span>
            <ExternalLink className="w-3 h-3 text-sky-200" />
          </a>
        )}
      </div>

      {/* SVG Canvas Map */}
      <div className="relative bg-slate-900/90 rounded-2xl border border-slate-800 overflow-hidden">
        <svg 
          viewBox="0 0 600 380" 
          className="w-full h-auto select-none"
          style={{ minHeight: '260px' }}
        >
          <defs>
            {/* Gradient for water */}
            <linearGradient id="waterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#082f49" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.95" />
            </linearGradient>

            {/* Gradient for island body */}
            <linearGradient id="islandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="50%" stopColor="#334155" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>

            {/* Route glow filter */}
            <filter id="routeGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#38bdf8" floodOpacity="0.8" />
            </filter>
          </defs>

          {/* Background water */}
          <rect width="600" height="380" fill="url(#waterGrad)" rx="16" />

          {/* Martha's Vineyard Realistic Landform Outline */}
          <path
            d="M 50 330 
               C 80 300, 110 270, 140 260 
               C 170 240, 200 210, 220 180 
               C 225 150, 215 120, 235 95 
               C 255 100, 290 105, 325 100 
               C 365 110, 390 145, 410 170 
               C 435 190, 445 220, 440 250 
               C 435 280, 420 310, 385 325 
               C 350 320, 300 290, 250 275 
               C 200 265, 140 290, 90 335 
               Z"
            fill="url(#islandGrad)"
            stroke="#475569"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Chappaquiddick Island Outline */}
          <path
            d="M 480 200 
               C 515 205, 535 225, 530 255 
               C 525 275, 495 280, 485 260 
               C 475 240, 470 220, 480 200 
               Z"
            fill="#334155"
            stroke="#475569"
            strokeWidth="1.5"
          />

          {/* Main Roads Network */}
          {/* Beach Rd: Oak Bluffs to Edgartown */}
          <path d="M 330 115 Q 380 155 420 220" stroke="#64748b" strokeWidth="2.5" strokeDasharray="3 3" fill="none" opacity="0.7" />
          {/* Edgartown-VH Rd: Vineyard Haven to Edgartown */}
          <path d="M 230 110 Q 320 170 420 220" stroke="#64748b" strokeWidth="2.5" strokeDasharray="3 3" fill="none" opacity="0.7" />
          {/* State Rd: VH through West Tisbury to Chilmark & Aquinnah */}
          <path d="M 230 110 L 210 220 L 130 270 L 55 320" stroke="#64748b" strokeWidth="2.5" strokeDasharray="3 3" fill="none" opacity="0.7" />
          {/* Edgartown-West Tisbury Rd */}
          <path d="M 210 220 L 420 220" stroke="#64748b" strokeWidth="2" strokeDasharray="3 3" fill="none" opacity="0.5" />
          {/* Katama Rd: Edgartown to South Beach */}
          <path d="M 420 220 L 400 310" stroke="#64748b" strokeWidth="2" strokeDasharray="3 3" fill="none" opacity="0.5" />

          {/* Active Itinerary Route Lines */}
          {routePathD && (
            <>
              {/* Background glow line */}
              <path
                d={routePathD}
                fill="none"
                stroke="#0284c7"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#routeGlow)"
                opacity="0.6"
              />
              {/* Main animated route line */}
              <path
                d={routePathD}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          )}

          {/* Road labels */}
          <text x="385" y="155" fill="#94a3b8" fontSize="9" fontWeight="bold">Beach Rd</text>
          <text x="260" y="160" fill="#94a3b8" fontSize="8" fontWeight="bold">Edgartown-VH Rd</text>
          <text x="145" y="240" fill="#94a3b8" fontSize="8" fontWeight="bold">State Rd</text>

          {/* Town Location Markers (Base Nodes) */}
          {Object.entries(TOWN_COORDINATES).map(([key, town]) => (
            <g key={key} className="transition-transform">
              <circle cx={town.x} cy={town.y} r="4" fill="#94a3b8" opacity="0.6" />
              <text 
                x={town.x} 
                y={town.y - 8} 
                textAnchor="middle" 
                fill={town.isPort ? '#38bdf8' : '#cbd5e1'} 
                fontSize="10" 
                fontWeight={town.isPort ? '900' : 'bold'}
                className="drop-shadow-md"
              >
                {town.isPort ? (key === 'vineyard-haven' ? '⚓ VH' : '🎪 OB') : (
                  key === 'edgartown' ? 'Edgartown' : 
                  key === 'west-tisbury' ? 'W. Tisbury' : 
                  key === 'chilmark' ? 'Chilmark' : 
                  key === 'aquinnah' ? 'Aquinnah' : ''
                )}
              </text>
            </g>
          ))}

          {/* Midway POI Hotspots (Clickable pins along the route) */}
          {MIDWAY_POIS.map(poi => (
            <g 
              key={poi.id} 
              onClick={() => setSelectedPoi(poi)}
              className="cursor-pointer group"
            >
              <circle 
                cx={poi.x} 
                cy={poi.y} 
                r="7" 
                fill="#f59e0b" 
                stroke="#fff" 
                strokeWidth="1.5"
                className="group-hover:scale-125 group-hover:fill-amber-400 transition-all drop-shadow-md animate-pulse" 
              />
              <text x={poi.x} y={poi.y + 14} textAnchor="middle" fill="#fde68a" fontSize="8" fontWeight="bold">
                {poi.name.split(' ')[0]}
              </text>
            </g>
          ))}

          {/* Sequential Itinerary Stop Pins (Numbered 1, 2, 3...) */}
          {stopPoints.map(pt => (
            <g key={pt.stop.id} className="transition-all">
              {/* Outer pulse */}
              <circle cx={pt.x} cy={pt.y} r="12" fill="#0284c7" opacity="0.4" className="animate-ping" />
              {/* Main pin background */}
              <circle cx={pt.x} cy={pt.y} r="10" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
              {/* Number */}
              <text 
                x={pt.x} 
                y={pt.y + 3.5} 
                textAnchor="middle" 
                fill="#ffffff" 
                fontSize="10" 
                fontWeight="900"
              >
                {pt.index + 1}
              </text>
            </g>
          ))}

          {/* 🧭 TOURIST REAL-TIME LOCATION INDICATOR WITH POINTER ARROW */}
          <g id="tourist-real-time-location-marker" className="transition-all">
            {/* Radar wave animation */}
            <circle 
              cx={touristCoords.x} 
              cy={touristCoords.y} 
              r="22" 
              fill="#10b981" 
              opacity="0.3" 
              className="animate-ping" 
            />
            {/* Outer halo */}
            <circle 
              cx={touristCoords.x} 
              cy={touristCoords.y} 
              r="12" 
              fill="#059669" 
              stroke="#ffffff" 
              strokeWidth="2.5" 
            />
            {/* Center dot */}
            <circle 
              cx={touristCoords.x} 
              cy={touristCoords.y} 
              r="4" 
              fill="#ffffff" 
            />

            {/* Bouncing pointer arrow pointing down to tourist's location */}
            <g 
              className="animate-bounce" 
              style={{ animationDuration: '1.2s' }}
            >
              {/* Badge label background */}
              <rect
                x={touristCoords.x - 62}
                y={touristCoords.y - 48}
                width="124"
                height="24"
                rx="12"
                fill="#059669"
                stroke="#ffffff"
                strokeWidth="2"
                filter="url(#routeGlow)"
              />
              {/* Badge text */}
              <text
                x={touristCoords.x}
                y={touristCoords.y - 32}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="9.5"
                fontWeight="900"
                letterSpacing="0.2"
              >
                {language === 'PT' ? '📍 VOCÊ ESTÁ AQUI' : '📍 YOU ARE HERE'}
              </text>
              {/* Arrow pointing down */}
              <path
                d={`M ${touristCoords.x - 8} ${touristCoords.y - 24} L ${touristCoords.x + 8} ${touristCoords.y - 24} L ${touristCoords.x} ${touristCoords.y - 12} Z`}
                fill="#059669"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </g>
          </g>
        </svg>

        {/* Legend Overlay at bottom */}
        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-2 px-3 py-1.5 bg-slate-950/85 backdrop-blur-md rounded-xl text-[10px] text-slate-300 border border-slate-800 flex-wrap">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block ring-2 ring-emerald-300 animate-pulse" />
              <span className="font-bold text-emerald-300">
                {language === 'PT' ? 'Seta: Localização do Turista (Tempo Real)' : 'Arrow: Tourist Live Location'}
              </span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block" />
              <span>{language === 'PT' ? 'Suas Paradas' : 'Your Stops'}</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
              <span>{language === 'PT' ? 'Pontos no Caminho' : 'Midway POIs'}</span>
            </span>
          </div>
          <span className="text-slate-400">
            ⚓ Vineyard Haven • 🎪 Oak Bluffs (Portos da balsa)
          </span>
        </div>
      </div>

      {/* Selected Midway POI Callout Card */}
      {selectedPoi && (
        <div className="bg-slate-900 border border-amber-400/40 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-fadeIn">
          <div className="flex items-start gap-3 min-w-0">
            <img 
              src={selectedPoi.imageUrl} 
              alt={selectedPoi.name} 
              className="w-14 h-14 rounded-xl object-cover shrink-0 border border-slate-700" 
            />
            <div className="space-y-0.5 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {selectedPoi.category}
                </span>
                <span className="text-xs text-sky-300 font-bold">
                  📍 {selectedPoi.town}
                </span>
              </div>
              <h4 className="text-xs sm:text-sm font-black text-white truncate">
                {selectedPoi.name}
              </h4>
              <p className="text-[11px] text-slate-300 line-clamp-1">
                {selectedPoi.notes}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
            {onAddStopToRoute && (
              <button
                type="button"
                onClick={() => {
                  onAddStopToRoute(selectedPoi);
                  setSelectedPoi(null);
                }}
                className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-all flex items-center gap-1 cursor-pointer active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{language === 'PT' ? 'Adicionar ao Roteiro' : 'Add to Route'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setSelectedPoi(null)}
              className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-colors cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { useApp } from '../context/AppContext';
import { TOWNS } from '../data/towns';
import { MapPin, Info, ArrowRight, Anchor, Navigation } from 'lucide-react';
import { TownId } from '../types';

export const MapViewPlaceholder: React.FC = () => {
  const { selectTown, publicBusinesses, language, t } = useApp();

  // Coordinates approximation for visual SVG placement on stylized island map
  const townPositions: Record<TownId, { x: number; y: number; label: string }> = {
    'aquinnah': { x: 18, y: 72, label: 'Aquinnah' },
    'chilmark': { x: 38, y: 64, label: 'Chilmark' },
    'west-tisbury': { x: 48, y: 48, label: 'West Tisbury' },
    'vineyard-haven': { x: 56, y: 28, label: 'Vineyard Haven' },
    'oak-bluffs': { x: 68, y: 32, label: 'Oak Bluffs' },
    'edgartown': { x: 74, y: 55, label: 'Edgartown' },
    'chappaquiddick': { x: 88, y: 62, label: 'Chappaquiddick' },
  };

  return (
    <div className="pb-24 max-w-5xl mx-auto px-4 sm:px-6 space-y-6" id="map-page-view">
      {/* Title */}
      <div className="pt-2 space-y-1">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-xl bg-sky-100 text-[#0284C7]">
            <MapPin className="w-5 h-5" />
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {t.mapTitle}
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          {t.mapSubtitle}
        </p>
      </div>

      {/* Architecture Notice */}
      <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200/80 flex items-start gap-3">
        <Info className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
        <div className="text-xs text-sky-900 space-y-1">
          <p className="font-bold">
            {t.mapPlaceholderNotice}
          </p>
          <p className="text-sky-800/80">
            For this MVP, explore Martha's Vineyard geographically below. Tap any town to view its local businesses, dining, and harbor services.
          </p>
        </div>
      </div>

      {/* Stylized Island Schematic Visualizer */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-slate-800">
        <div className="absolute top-4 right-4 flex items-center gap-1.5 text-[11px] font-bold text-sky-300 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
          <Navigation className="w-3.5 h-3.5" />
          <span>Atlantic Ocean / Vineyard Sound</span>
        </div>

        <div className="relative w-full aspect-16/9 sm:aspect-2/1 max-h-[380px] flex items-center justify-center">
          {/* Stylized SVG Map of Martha's Vineyard Outline */}
          <svg
            viewBox="0 0 1000 550"
            className="w-full h-full drop-shadow-2xl"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Water Waves / Background Grid */}
            <circle cx="500" cy="275" r="450" stroke="rgba(56, 189, 248, 0.05)" strokeWidth="2" strokeDasharray="6 6" />
            <circle cx="500" cy="275" r="300" stroke="rgba(56, 189, 248, 0.08)" strokeWidth="2" />

            {/* Island Landmass Contour (Artistic Martha's Vineyard Triangle) */}
            <path
              d="M 120 380 
                 C 90 420, 160 410, 220 380 
                 C 300 360, 420 330, 480 300
                 C 520 220, 560 140, 600 130
                 C 630 130, 680 150, 720 180
                 C 780 230, 770 300, 780 340
                 C 810 330, 850 320, 890 350
                 C 910 390, 880 430, 830 420
                 C 790 410, 750 400, 720 380
                 C 650 380, 580 410, 480 400
                 C 380 410, 260 430, 170 410
                 Z"
              fill="#0F2F44"
              stroke="#0284C7"
              strokeWidth="4"
            />

            {/* Chappaquiddick Barrier Island Outline */}
            <path
              d="M 830 320 C 860 300, 920 310, 930 360 C 940 420, 880 450, 840 410 C 820 380, 810 340, 830 320 Z"
              fill="#133D59"
              stroke="#38BDF8"
              strokeWidth="2.5"
            />

            {/* Chappy Ferry Dotted Route */}
            <line
              x1="760"
              y1="340"
              x2="830"
              y2="330"
              stroke="#F59E0B"
              strokeWidth="3"
              strokeDasharray="4 4"
            />

            {/* Town Marker Nodes */}
            {TOWNS.map((town) => {
              const pos = townPositions[town.id] || { x: 50, y: 50 };
              const count = publicBusinesses.filter(b => b.town === town.id).length;
              const svgX = (pos.x / 100) * 1000;
              const svgY = (pos.y / 100) * 550;
              const townName = language === 'PT' ? town.namePt : town.name;

              return (
                <g 
                  key={town.id} 
                  className="cursor-pointer group/pin"
                  onClick={() => selectTown(town.id)}
                >
                  {/* Ripple on hover */}
                  <circle
                    cx={svgX}
                    cy={svgY}
                    r="18"
                    className="fill-sky-400/20 group-hover/pin:fill-sky-400/40 transition-colors animate-pulse"
                  />
                  {/* Pin Circle */}
                  <circle
                    cx={svgX}
                    cy={svgY}
                    r="8"
                    fill={town.id === 'chappaquiddick' ? '#F59E0B' : '#0284C7'}
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                  />
                  {/* Town Label */}
                  <text
                    x={svgX}
                    y={svgY - 14}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="16"
                    fontWeight="bold"
                    className="select-none font-sans drop-shadow-md"
                  >
                    {townName}
                  </text>
                  {/* Business Count Sub-label */}
                  <text
                    x={svgX}
                    y={svgY + 22}
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="11"
                    fontWeight="600"
                    className="select-none font-sans"
                  >
                    {count} {count === 1 ? 'place' : 'places'}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-4 pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#0284C7] border border-white" />
              <span>Main Island Towns</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-amber-500 border border-white" />
              <span>Chappaquiddick Island (Chappy Ferry)</span>
            </div>
          </div>
          <span className="text-[11px] text-slate-500">
            Tap any town to filter listings
          </span>
        </div>
      </div>

      {/* Town Cards Directory */}
      <div className="space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-slate-900">
          Martha’s Vineyard Communities
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {TOWNS.map((town) => {
            const count = publicBusinesses.filter(b => b.town === town.id).length;
            const townName = language === 'PT' ? town.namePt : town.name;
            const desc = language === 'PT' ? town.shortDescPt : town.shortDesc;

            return (
              <div
                key={town.id}
                id={`map-town-card-${town.id}`}
                onClick={() => selectTown(town.id)}
                className="cursor-pointer group bg-white rounded-2xl p-4 border border-slate-200 hover:border-[#0284C7] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-bold text-slate-900 group-hover:text-[#0284C7] transition-colors">
                        {townName}
                      </h3>
                      {town.isSubRegion && (
                        <span className="text-[10px] uppercase font-bold bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded-sm">
                          Island
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {desc}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-[#0284C7] bg-sky-50 px-2 py-1 rounded-full border border-sky-100">
                    {count} {count === 1 ? 'spot' : 'spots'}
                  </span>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-600 group-hover:text-[#0284C7]">
                  <span>Explore {townName}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

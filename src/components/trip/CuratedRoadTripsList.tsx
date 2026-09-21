import React from 'react';
import { CURATED_ROAD_TRIPS, CuratedRoadTrip } from '../../data/tripData';
import { Language } from '../../types';
import { Car, Clock, MapPin, Check, ChevronRight, Compass } from 'lucide-react';

interface CuratedRoadTripsListProps {
  onSelectTrip: (curatedId: string) => void;
  language: Language;
}

export const CuratedRoadTripsList: React.FC<CuratedRoadTripsListProps> = ({
  onSelectTrip,
  language
}) => {
  return (
    <div className="space-y-4" id="curated-road-trips-section">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-xl">🚗⚡</span>
          <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
            {language === 'PT' ? 'Roteiros de Carro Prontos & Otimizados' : 'Curated Island Road Trips'}
          </h3>
          <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
            {language === 'PT' ? '1 Clique' : '1 Click'}
          </span>
        </div>
        <p className="text-xs text-slate-500 font-medium">
          {language === 'PT' 
            ? 'Rotas pré-planejadas em sequência lógica para você aproveitar ao máximo seu carro sem voltar para trás.'
            : 'Pre-planned routes in logical sequence designed for island driving without unnecessary backtracking.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CURATED_ROAD_TRIPS.map(trip => {
          const title = language === 'PT' ? trip.titlePt : trip.titleEn;
          const subtitle = language === 'PT' ? trip.subtitlePt : trip.subtitleEn;
          const highlights = language === 'PT' ? trip.highlightsPt : trip.highlightsEn;

          return (
            <div
              key={trip.id}
              className="bg-white rounded-3xl border border-slate-200 shadow-xs hover:shadow-md hover:border-sky-300 transition-all flex flex-col justify-between overflow-hidden group"
            >
              <div>
                {/* Image */}
                <div className="relative aspect-16/10 overflow-hidden bg-slate-100">
                  <img
                    src={trip.imageUrl}
                    alt={title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="bg-white/90 backdrop-blur-xs text-slate-900 text-[10px] font-black px-2.5 py-0.5 rounded-lg flex items-center gap-1 shadow-xs">
                      <Car className="w-3 h-3 text-[#0284C7]" />
                      <span>{trip.totalMiles} mi</span>
                    </span>
                    <span className="bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-0.5 rounded-lg flex items-center gap-1">
                      <Clock className="w-3 h-3 text-sky-300" />
                      <span>~{trip.totalDriveMins}m</span>
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="text-[10px] font-bold text-sky-300 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span>{language === 'PT' ? 'Início:' : 'Starts in:'} {trip.startingTown}</span>
                    </div>
                    <h4 className="text-sm sm:text-base font-black tracking-tight leading-tight mt-0.5">
                      {title}
                    </h4>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 space-y-3">
                  <p className="text-xs text-slate-600 font-medium">
                    {subtitle}
                  </p>

                  <div className="space-y-1.5 pt-1">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {language === 'PT' ? 'Destaques na sequência:' : 'Highlights in sequence:'}
                    </div>
                    <ul className="space-y-1">
                      {highlights.map((h, i) => (
                        <li key={i} className="text-[11px] text-slate-700 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7] shrink-0" />
                          <span className="truncate">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-4 pt-0">
                <button
                  type="button"
                  onClick={() => onSelectTrip(trip.id)}
                  className="w-full bg-slate-900 hover:bg-[#0284C7] text-white font-black text-xs py-3 rounded-2xl shadow-xs transition-all flex items-center justify-center gap-2 group-hover:shadow-sm active:scale-98 cursor-pointer"
                >
                  <Compass className="w-4 h-4 text-sky-300" />
                  <span>{language === 'PT' ? 'Carregar Este Roteiro' : 'Load This Road Trip'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

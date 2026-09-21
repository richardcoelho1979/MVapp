import React from 'react';
import { getDrivingRouteInfo } from '../../data/tripData';
import { TripStop, Language } from '../../types';
import { Car, Navigation, ChevronRight, AlertTriangle, CheckCircle2, Plus } from 'lucide-react';

interface RoadTripLegConnectorProps {
  fromStop: TripStop;
  toStop?: TripStop;
  language: Language;
  onMvGoRide?: () => void;
  onAddStopBetween?: () => void;
}

export const RoadTripLegConnector: React.FC<RoadTripLegConnectorProps> = ({
  fromStop,
  toStop,
  language,
  onMvGoRide,
  onAddStopBetween
}) => {
  if (!toStop) return null;

  const routeInfo = getDrivingRouteInfo(fromStop.town, toStop.town);

  const googleMapsLegUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    fromStop.address || `${fromStop.name}, ${fromStop.town}, Martha's Vineyard, MA`
  )}&destination=${encodeURIComponent(
    toStop.address || `${toStop.name}, ${toStop.town}, Martha's Vineyard, MA`
  )}&travelmode=driving`;

  const isLongDetour = routeInfo.minutes >= 25;
  const isSameTown = routeInfo.minutes <= 6;

  return (
    <div className="mx-2 sm:mx-6 my-1 space-y-2">
      <div 
        className="bg-gradient-to-r from-slate-900 via-slate-800 to-sky-950 rounded-2xl p-3 sm:p-3.5 text-white shadow-xs border border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
            isLongDetour ? 'bg-amber-500/20 text-amber-300' : 'bg-sky-500/20 text-sky-300'
          }`}>
            <Car className="w-5 h-5" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-black tracking-tight text-white">
                🚗 {routeInfo.minutes} min {language === 'PT' ? 'de carro' : 'drive'}
              </span>
              <span className="text-[11px] text-sky-200 font-bold">
                • {routeInfo.miles} mi
              </span>
              <span className="text-[10px] text-slate-300 hidden md:inline">
                (via {routeInfo.road})
              </span>

              {isSameTown && (
                <span className="text-[9px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                  <CheckCircle2 className="w-2.5 h-2.5" />
                  {language === 'PT' ? 'No caminho' : 'Direct leg'}
                </span>
              )}

              {isLongDetour && (
                <span className="text-[9px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                  <AlertTriangle className="w-2.5 h-2.5" />
                  {language === 'PT' ? 'Trecho mais longo' : 'Longer stretch'}
                </span>
              )}
            </div>

            <p className="text-[11px] text-slate-300 font-medium truncate mt-0.5">
              {fromStop.town} → {toStop.town} • via {routeInfo.road}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center">
          {onMvGoRide && (
            <button
              type="button"
              onClick={onMvGoRide}
              className="bg-white/10 hover:bg-white/20 text-sky-200 hover:text-white text-[11px] font-bold px-2.5 py-1.5 rounded-xl border border-white/15 transition-all flex items-center gap-1 cursor-pointer"
              title={language === 'PT' ? 'Chamar MV GO se não quiser dirigir' : 'Call MV GO if not driving'}
            >
              <span>🚗 MV GO</span>
            </button>
          )}

          <a
            href={googleMapsLegUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-200 hover:text-white text-xs font-bold px-3 py-1.5 rounded-xl transition-all shadow-xs shrink-0 flex items-center gap-1.5 active:scale-95 cursor-pointer"
            title={language === 'PT' ? 'Abrir rota no GPS' : 'Open in GPS'}
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>{language === 'PT' ? 'GPS' : 'GPS'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Button to Insert Stop in the Middle of this Leg */}
      {onAddStopBetween && (
        <div className="flex justify-center py-0.5">
          <button
            type="button"
            onClick={onAddStopBetween}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-sky-50 text-slate-700 hover:text-[#0284C7] border border-dashed border-slate-300 hover:border-sky-400 text-xs font-bold transition-all shadow-2xs group cursor-pointer"
            title={language === 'PT' ? 'Inserir parada no meio deste trecho' : 'Insert stop midway along this leg'}
          >
            <Plus className="w-3.5 h-3.5 text-[#0284C7] group-hover:scale-125 transition-transform" />
            <span>
              {language === 'PT'
                ? `+ Adicionar parada no meio (${fromStop.town} ➔ ${toStop.town})`
                : `+ Add stop midway (${fromStop.town} ➔ ${toStop.town})`}
            </span>
          </button>
        </div>
      )}
    </div>
  );
};

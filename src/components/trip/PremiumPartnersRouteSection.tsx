import React, { useMemo } from 'react';
import { getPartnerBusinessesOnRoute, StopSuggestion } from '../../data/tripData';
import { Language } from '../../types';
import { 
  Car, 
  MapPin, 
  Sparkles, 
  Plus, 
  Check, 
  Trash2, 
  Crown,
  ChevronRight
} from 'lucide-react';

interface PremiumPartnersRouteSectionProps {
  currentTown: string;
  existingStopNames: string[];
  onAddStop: (suggestion: StopSuggestion) => void;
  onRemoveStop: (stopName: string) => void;
  language: Language;
}

export const PremiumPartnersRouteSection: React.FC<PremiumPartnersRouteSectionProps> = ({
  currentTown,
  existingStopNames,
  onAddStop,
  onRemoveStop,
  language
}) => {
  const premiumPartners = useMemo(() => {
    return getPartnerBusinessesOnRoute(currentTown, 'premium', 'all');
  }, [currentTown]);

  if (premiumPartners.length === 0) return null;

  return (
    <div 
      id="premium-partners-route-section"
      className="bg-gradient-to-br from-amber-950/20 via-slate-900 to-slate-950 rounded-3xl border-2 border-amber-500/40 p-4 sm:p-6 shadow-xl space-y-4 text-white animate-fadeIn"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-amber-500/20 pb-3.5">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xl">⭐</span>
            <h3 className="text-base sm:text-lg font-black text-amber-300 tracking-tight flex items-center gap-2">
              {language === 'PT' ? 'Comércios Parceiros • Plano Premium' : 'Featured Route Partners • Premium Plan'}
            </h3>
            <span className="text-[10px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-500/40 flex items-center gap-1">
              <Crown className="w-3 h-3 text-amber-400" />
              {language === 'PT' ? 'Destaque Oficial' : 'Official Partners'}
            </span>
          </div>
          <p className="text-xs text-slate-300 font-medium">
            {language === 'PT' 
              ? `Estabelecimentos premium credenciados ao longo do seu trajeto a partir de ${currentTown}.`
              : `Curated premium verified partner businesses along your route starting from ${currentTown}.`}
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 bg-slate-800/80 text-amber-300 px-3 py-1.5 rounded-xl border border-amber-500/30 text-xs font-bold self-start sm:self-auto shrink-0">
          <MapPin className="w-3.5 h-3.5 text-amber-400" />
          <span>{language === 'PT' ? 'Perto de:' : 'Near:'} <span className="text-white font-extrabold">{currentTown}</span></span>
        </div>
      </div>

      {/* Premium Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {premiumPartners.map((item) => {
          const isAdded = existingStopNames.some(
            (name) => name.toLowerCase() === item.name.toLowerCase()
          );
          const isVeryClose = item.drivingMinutes <= 6;
          const isMedium = item.drivingMinutes > 6 && item.drivingMinutes <= 16;

          return (
            <div
              key={item.name}
              className={`group relative rounded-2xl border transition-all p-3 flex flex-col justify-between overflow-hidden ${
                isAdded 
                  ? 'bg-slate-900/90 border-emerald-500/50 ring-1 ring-emerald-500/30 shadow-md' 
                  : 'bg-slate-900/70 border-amber-500/30 hover:border-amber-400 hover:shadow-lg hover:bg-slate-900/90'
              }`}
            >
              <div className="space-y-2.5">
                {/* Photo with badges */}
                <div className="relative aspect-16/9 rounded-xl overflow-hidden bg-slate-800">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Category Tag */}
                  <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 border border-white/10">
                    <span>{item.categoryIcon}</span>
                    <span className="truncate max-w-[110px]">{item.category}</span>
                  </div>

                  {/* Premium Badge */}
                  <div className="absolute top-2 right-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 text-[9px] font-black uppercase px-2 py-0.5 rounded-md shadow-md flex items-center gap-1">
                    <Crown className="w-2.5 h-2.5" />
                    <span>PREMIUM</span>
                  </div>

                  {/* Proximity / Drive Time Pill */}
                  <div className={`absolute bottom-2 left-2 text-[10px] font-black px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1 ${
                    isVeryClose
                      ? 'bg-emerald-500 text-white'
                      : isMedium
                      ? 'bg-sky-500 text-white'
                      : 'bg-amber-500 text-slate-950'
                  }`}>
                    <Car className="w-3 h-3" />
                    <span>
                      ~{item.drivingMinutes} min ({item.drivingMiles} mi)
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div>
                  <h4 className="font-extrabold text-xs sm:text-sm text-white group-hover:text-amber-300 transition-colors line-clamp-1">
                    {item.name}
                  </h4>

                  <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-0.5">
                    <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                    <span className="truncate">{item.town} • via {item.road}</span>
                  </div>

                  {item.notes && (
                    <p className="text-[11px] text-slate-300 line-clamp-2 mt-1 italic">
                      "{item.notes}"
                    </p>
                  )}
                </div>
              </div>

              {/* Action Buttons: Add / Added / Remove */}
              <div className="pt-3 mt-2 border-t border-slate-800">
                {isAdded ? (
                  <div className="flex items-center gap-1.5">
                    <div className="flex-1 py-1.5 px-2.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center justify-center gap-1.5">
                      <Check className="w-3.5 h-3.5 stroke-[3] text-emerald-400" />
                      <span>{language === 'PT' ? 'Adicionado' : 'Added to Route'}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveStop(item.name)}
                      className="py-1.5 px-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500 text-rose-300 hover:text-white border border-rose-500/40 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer active:scale-95"
                      title={language === 'PT' ? 'Remover do roteiro' : 'Remove from route'}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{language === 'PT' ? 'Remover' : 'Remove'}</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onAddStop(item)}
                    className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 active:scale-98 text-slate-950 text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
                    <span>{language === 'PT' ? '+ Adicionar na Sequência' : '+ Add Next on Route'}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

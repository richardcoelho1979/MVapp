import React, { useState, useMemo } from 'react';
import { getPartnerBusinessesOnRoute, StopSuggestion } from '../../data/tripData';
import { Language } from '../../types';
import { 
  Plus, 
  Car, 
  MapPin, 
  Sparkles, 
  Check, 
  Compass, 
  ChevronRight, 
  Trash2,
  ShieldCheck
} from 'lucide-react';

interface SequentialStopSuggesterProps {
  currentTown: string;
  currentStopName?: string;
  existingStopNames: string[];
  onAddStop: (suggestion: StopSuggestion) => void;
  onRemoveStop?: (stopName: string) => void;
  language: Language;
}

const CATEGORIES = [
  { id: 'all', labelEn: 'All Standard', labelPt: 'Todos Standard', icon: '✨' },
  { id: 'coffee', labelEn: 'Coffee & Bakery', labelPt: 'Café & Padaria', icon: '☕' },
  { id: 'lunch', labelEn: 'Lunch & Delis', labelPt: 'Almoço & Delis', icon: '🍽️' },
  { id: 'shopping', labelEn: 'Shops & Markets', labelPt: 'Lojas & Mercados', icon: '🛍️' },
  { id: 'icecream', labelEn: 'Ice Cream & Sweets', labelPt: 'Doces & Lanches', icon: '🍦' },
  { id: 'activities', labelEn: 'Rentals & Activities', labelPt: 'Lazer & Aluguéis', icon: '⛵' },
  { id: 'brazilian', labelEn: 'Brazilian Spots', labelPt: 'Sabor Brasileiro', icon: '🇧🇷' }
];

export const SequentialStopSuggester: React.FC<SequentialStopSuggesterProps> = ({
  currentTown,
  currentStopName,
  existingStopNames,
  onAddStop,
  onRemoveStop,
  language
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Map category filter to keyword in stop catalog
  const categoryFilterKey = useMemo(() => {
    switch (selectedCategory) {
      case 'coffee': return 'Coffee';
      case 'lunch': return 'Lunch';
      case 'shopping': return 'Shopping';
      case 'icecream': return 'Ice Cream';
      case 'activities': return 'Water';
      case 'brazilian': return 'Brazilian';
      default: return 'all';
    }
  }, [selectedCategory]);

  // Standard Plan Businesses only (Free tier is excluded)
  const suggestions = useMemo(() => {
    return getPartnerBusinessesOnRoute(
      currentTown,
      'standard',
      categoryFilterKey,
      8
    );
  }, [currentTown, categoryFilterKey]);

  return (
    <div 
      id="sequential-stop-suggester-panel"
      className="bg-white rounded-3xl border-2 border-sky-100 shadow-sm p-4 sm:p-6 space-y-4 transition-all"
    >
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xl">🏪</span>
            <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
              {language === 'PT' ? 'Outros Comércios • Plano Standard' : 'Local Businesses • Standard Plan'}
            </h3>
            <span className="text-[10px] font-black uppercase tracking-wider bg-sky-100 text-[#0284C7] px-2.5 py-0.5 rounded-full border border-sky-200 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#0284C7]" />
              {language === 'PT' ? 'Credenciados Standard' : 'Standard Partners'}
            </span>
          </div>

          <p className="text-xs text-slate-500 font-medium">
            {language === 'PT' 
              ? `Comércios parceiros do plano standard ordenados por proximidade a partir de ${currentStopName ? `"${currentStopName}" em ` : ''}${currentTown}.`
              : `Standard partner businesses along the road ordered by closest driving proximity from ${currentStopName ? `"${currentStopName}" in ` : ''}${currentTown}.`}
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 bg-slate-50 text-slate-600 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold self-start sm:self-auto shrink-0">
          <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
          <span>{language === 'PT' ? 'Ponto atual:' : 'Current hub:'} <span className="text-slate-900 font-extrabold">{currentTown}</span></span>
        </div>
      </div>

      {/* Category Pills Slider */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 no-scrollbar">
        {CATEGORIES.map(cat => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 ${
                isSelected
                  ? 'bg-[#0284C7] text-white shadow-xs scale-102'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{language === 'PT' ? cat.labelPt : cat.labelEn}</span>
            </button>
          );
        })}
      </div>

      {/* Suggestions Grid */}
      {suggestions.length === 0 ? (
        <div className="text-center py-8 text-slate-500 bg-slate-50 rounded-2xl p-4 border border-dashed border-slate-200">
          <Compass className="w-8 h-8 mx-auto text-slate-400 mb-2" />
          <p className="text-xs font-bold text-slate-700">
            {language === 'PT' 
              ? 'Nenhum comércio do plano standard nesta categoria por perto.' 
              : 'No standard partner businesses in this category nearby.'}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            {language === 'PT' ? 'Escolha outra categoria acima para explorar.' : 'Select another category above to explore.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {suggestions.map(item => {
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
                    ? 'bg-emerald-50/50 border-emerald-300 ring-1 ring-emerald-400/40 shadow-xs'
                    : 'bg-white border-slate-200 hover:border-sky-300 hover:shadow-md'
                }`}
              >
                <div className="space-y-2">
                  {/* Photo & Badge */}
                  <div className="relative aspect-16/9 rounded-xl overflow-hidden bg-slate-100">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Category Tag */}
                    <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                      <span>{item.categoryIcon}</span>
                      <span className="truncate max-w-[100px]">{item.category}</span>
                    </div>

                    {/* Standard Badge */}
                    <div className="absolute top-2 right-2 bg-sky-600 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded-md shadow-xs">
                      STANDARD
                    </div>

                    {/* Proximity Pill */}
                    <div className={`absolute bottom-2 left-2 text-[10px] font-black px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1 ${
                      isVeryClose
                        ? 'bg-emerald-500 text-white'
                        : isMedium
                        ? 'bg-sky-600 text-white'
                        : 'bg-amber-500 text-white'
                    }`}>
                      <Car className="w-3 h-3" />
                      <span>
                        ~{item.drivingMinutes} min ({item.drivingMiles} mi)
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div>
                    <div className="flex items-baseline justify-between gap-1">
                      <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 group-hover:text-[#0284C7] transition-colors line-clamp-1">
                        {item.name}
                      </h4>
                    </div>

                    <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
                      <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                      <span className="truncate">{item.town} • via {item.road}</span>
                    </div>

                    {item.notes && (
                      <p className="text-[11px] text-slate-600 line-clamp-2 mt-1 italic">
                        "{item.notes}"
                      </p>
                    )}
                  </div>
                </div>

                {/* Add / Added / Remove Buttons */}
                <div className="pt-3 mt-2 border-t border-slate-100">
                  {isAdded ? (
                    <div className="flex items-center gap-1.5">
                      <div className="flex-1 py-1.5 px-2.5 rounded-xl bg-emerald-100/90 text-emerald-800 border border-emerald-300 text-xs font-black flex items-center justify-center gap-1.5">
                        <Check className="w-3.5 h-3.5 stroke-[3] text-emerald-600" />
                        <span>{language === 'PT' ? 'Adicionado' : 'Added to Route'}</span>
                      </div>
                      {onRemoveStop && (
                        <button
                          type="button"
                          onClick={() => onRemoveStop(item.name)}
                          className="py-1.5 px-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer active:scale-95"
                          title={language === 'PT' ? 'Remover do roteiro' : 'Remove from route'}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{language === 'PT' ? 'Remover' : 'Remove'}</span>
                        </button>
                      )}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onAddStop(item)}
                      className="w-full py-2 px-3 rounded-xl bg-sky-50 hover:bg-[#0284C7] text-[#0284C7] hover:text-white active:scale-98 text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer"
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
      )}
    </div>
  );
};

import React, { useState, useMemo } from 'react';
import { getSuggestedNextStops, StopSuggestion } from '../../data/tripData';
import { Language } from '../../types';
import { 
  Plus, 
  Car, 
  MapPin, 
  Sparkles, 
  Check, 
  Compass, 
  ChevronRight, 
  AlertCircle,
  Clock,
  Filter
} from 'lucide-react';

interface SequentialStopSuggesterProps {
  currentTown: string;
  currentStopName?: string;
  existingStopNames: string[];
  onAddStop: (suggestion: StopSuggestion) => void;
  language: Language;
}

const CATEGORIES = [
  { id: 'all', labelEn: 'All Nearby', labelPt: 'Tudo Perto', icon: '✨' },
  { id: 'coffee', labelEn: 'Coffee & Bakery', labelPt: 'Café & Padaria', icon: '☕' },
  { id: 'sights', labelEn: 'Sights & Historic', labelPt: 'Pontos Históricos', icon: '🏛️' },
  { id: 'lunch', labelEn: 'Lunch & Seafood', labelPt: 'Almoço & Frutos do Mar', icon: '🍽️' },
  { id: 'beach', labelEn: 'Beaches & Ocean', labelPt: 'Praias & Costa', icon: '🏖️' },
  { id: 'icecream', labelEn: 'Ice Cream & Sweets', labelPt: 'Sorvetes & Doces', icon: '🍦' },
  { id: 'shopping', labelEn: 'Shops & Markets', labelPt: 'Lojas & Feiras', icon: '🛍️' },
  { id: 'brazilian', labelEn: 'Brazilian Spots', labelPt: 'Sabor Brasileiro', icon: '🇧🇷' },
  { id: 'sunset', labelEn: 'Sunset & Dinner', labelPt: 'Pôr do Sol & Jantar', icon: '🌅' }
];

export const SequentialStopSuggester: React.FC<SequentialStopSuggesterProps> = ({
  currentTown,
  currentStopName,
  existingStopNames,
  onAddStop,
  language
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  // Map category filter to keyword in stop catalog
  const categoryFilterKey = useMemo(() => {
    switch (selectedCategory) {
      case 'coffee': return 'Coffee';
      case 'sights': return 'Historic';
      case 'lunch': return 'Lunch';
      case 'beach': return 'Beach';
      case 'icecream': return 'Ice Cream';
      case 'shopping': return 'Shopping';
      case 'brazilian': return 'Brazilian';
      case 'sunset': return 'Dinner';
      default: return undefined;
    }
  }, [selectedCategory]);

  const suggestions = useMemo(() => {
    return getSuggestedNextStops(
      currentTown,
      categoryFilterKey,
      existingStopNames,
      8
    );
  }, [currentTown, categoryFilterKey, existingStopNames]);

  const handleAdd = (item: StopSuggestion) => {
    setJustAddedId(item.name);
    onAddStop(item);
    setTimeout(() => {
      setJustAddedId(null);
    }, 1800);
  };

  return (
    <div 
      id="sequential-stop-suggester-panel"
      className="bg-white rounded-3xl border-2 border-sky-100 shadow-sm p-4 sm:p-6 space-y-4 transition-all"
    >
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="text-xl">🚗💨</span>
            <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
              {language === 'PT' ? 'Próxima Parada no Seu Caminho' : 'Next Stop on Your Route'}
            </h3>
            <span className="text-[10px] font-black uppercase tracking-wider bg-sky-100 text-[#0284C7] px-2.5 py-0.5 rounded-full border border-sky-200">
              {language === 'PT' ? 'Sem Desvio Longo' : 'Zero Detours'}
            </span>
          </div>

          <p className="text-xs text-slate-500 font-medium">
            {language === 'PT' 
              ? `Sugestões ordenadas pela menor distância a partir de ${currentStopName ? `"${currentStopName}" em ` : ''}${currentTown}.`
              : `Places ordered by closest driving distance from ${currentStopName ? `"${currentStopName}" in ` : ''}${currentTown}.`}
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 bg-slate-50 text-slate-600 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold self-start sm:self-auto">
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
              ? 'Todos os locais dessa categoria já estão no seu roteiro!' 
              : 'All places in this category are already in your itinerary!'}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            {language === 'PT' ? 'Escolha outra categoria acima para continuar.' : 'Select another category above.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {suggestions.map(item => {
            const isJustAdded = justAddedId === item.name;
            const isVeryClose = item.drivingMinutes <= 6;
            const isMedium = item.drivingMinutes > 6 && item.drivingMinutes <= 16;

            return (
              <div
                key={item.name}
                className="group relative bg-white rounded-2xl border border-slate-200 hover:border-sky-300 hover:shadow-md transition-all p-3 flex flex-col justify-between overflow-hidden"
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

                {/* Add to Itinerary Button */}
                <div className="pt-3 mt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => handleAdd(item)}
                    disabled={isJustAdded}
                    className={`w-full py-2 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      isJustAdded
                        ? 'bg-emerald-600 text-white'
                        : 'bg-sky-50 hover:bg-[#0284C7] text-[#0284C7] hover:text-white active:scale-98'
                    }`}
                  >
                    {isJustAdded ? (
                      <>
                        <Check className="w-4 h-4 stroke-[3]" />
                        <span>{language === 'PT' ? 'Adicionado!' : 'Added to Route!'}</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 stroke-[3]" />
                        <span>{language === 'PT' ? '+ Adicionar na Sequência' : '+ Add Next on Route'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

import React, { useState, useMemo } from 'react';
import { TripStop, Language } from '../../types';
import { 
  SAMPLE_STOP_CATALOG, 
  normalizeTownKey, 
  getDrivingRouteInfo 
} from '../../data/tripData';
import { 
  X, 
  Search, 
  MapPin, 
  Plus, 
  Car, 
  Clock, 
  Check, 
  Sparkles, 
  Utensils, 
  Coffee, 
  Compass, 
  Store, 
  Apple, 
  Flame, 
  Globe2 
} from 'lucide-react';

interface MidRouteStopModalProps {
  isOpen: boolean;
  onClose: () => void;
  insertIndex: number;
  fromStop?: TripStop;
  toStop?: TripStop;
  estimatedTime?: string;
  language: Language;
  existingStopNames: string[];
  onAddStop: (stop: Omit<TripStop, 'id' | 'isCompleted'>, insertAt: number) => void;
}

const CATEGORY_FILTERS = [
  { id: 'on_route', labelPt: '✨ No Caminho', labelEn: '✨ On Route', icon: '✨' },
  { id: 'lunch', labelPt: '🍽️ Almoço & Restaurantes', labelEn: '🍽️ Lunch & Dining', icon: '🍽️' },
  { id: 'coffee', labelPt: '☕ Cafés & Padarias', labelEn: '☕ Coffee & Bakeries', icon: '☕' },
  { id: 'beaches', labelPt: '🏖️ Praias & Mirantes', labelEn: '🏖️ Beaches & Sights', icon: '🏖️' },
  { id: 'farms', labelPt: '🛒 Mercados & Fazendas', labelEn: '🛒 Markets & Farms', icon: '🛒' },
  { id: 'sweets', labelPt: '🍦 Sorvetes & Doces', labelEn: '🍦 Ice Cream & Sweets', icon: '🍦' },
  { id: 'historic', labelPt: '🏛️ Pontos Históricos', labelEn: '🏛️ Historic Sights', icon: '🏛️' },
  { id: 'brazilian', labelPt: '🇧🇷 Cantinhos Brasileiros', labelEn: '🇧🇷 Brazilian Spots', icon: '🇧🇷' },
  { id: 'all', labelPt: 'Todos os Lugares', labelEn: 'All Island Places', icon: '📍' }
];

export const MidRouteStopModal: React.FC<MidRouteStopModalProps> = ({
  isOpen,
  onClose,
  insertIndex,
  fromStop,
  toStop,
  estimatedTime = '12:00 PM',
  language,
  existingStopNames,
  onAddStop
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    // If estimated time is around lunch (11:30 - 14:00), default to lunch or on_route
    return 'on_route';
  });
  const [customMode, setCustomMode] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customTown, setCustomTown] = useState(fromStop ? fromStop.town : 'Oak Bluffs');
  const [customCategory, setCustomCategory] = useState('Restaurante');

  // Determine towns relevant between fromStop and toStop
  const relevantTowns = useMemo(() => {
    const towns = new Set<string>();
    if (fromStop) towns.add(normalizeTownKey(fromStop.town));
    if (toStop) towns.add(normalizeTownKey(toStop.town));

    // If route is Vineyard Haven -> Edgartown, Oak Bluffs is directly in between via Beach Rd
    const fromK = fromStop ? normalizeTownKey(fromStop.town) : '';
    const toK = toStop ? normalizeTownKey(toStop.town) : '';
    if ((fromK === 'vineyard-haven' && toK === 'edgartown') || (fromK === 'edgartown' && toK === 'vineyard-haven')) {
      towns.add('oak-bluffs');
      towns.add('west-tisbury');
    }
    if ((fromK === 'oak-bluffs' && toK === 'edgartown') || (fromK === 'edgartown' && toK === 'oak-bluffs')) {
      towns.add('edgartown');
      towns.add('oak-bluffs');
    }
    return Array.from(towns);
  }, [fromStop, toStop]);

  // Filter candidates from stop catalog
  const filteredCandidates = useMemo(() => {
    return SAMPLE_STOP_CATALOG.filter(place => {
      // Exclude already added stops
      if (existingStopNames.some(name => name.toLowerCase() === place.name.toLowerCase())) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = place.name.toLowerCase().includes(q);
        const matchTown = place.town.toLowerCase().includes(q);
        const matchCat = place.category.toLowerCase().includes(q);
        const matchNotes = place.notes?.toLowerCase().includes(q) || false;
        const matchAddr = place.address?.toLowerCase().includes(q) || false;
        if (!matchName && !matchTown && !matchCat && !matchNotes && !matchAddr) {
          return false;
        }
      }

      // Category filter
      const cat = place.category.toLowerCase();
      if (selectedCategory === 'on_route') {
        const placeTownKey = normalizeTownKey(place.town);
        return relevantTowns.length === 0 || relevantTowns.includes(placeTownKey);
      } else if (selectedCategory === 'lunch') {
        return cat.includes('lunch') || cat.includes('dinner') || cat.includes('restaurant') || cat.includes('food');
      } else if (selectedCategory === 'coffee') {
        return cat.includes('coffee') || cat.includes('bakery') || cat.includes('cafe');
      } else if (selectedCategory === 'beaches') {
        return cat.includes('beach') || cat.includes('coastal') || cat.includes('scenic');
      } else if (selectedCategory === 'farms') {
        return cat.includes('farm') || cat.includes('shopping') || cat.includes('market') || cat.includes('store');
      } else if (selectedCategory === 'sweets') {
        return cat.includes('ice cream') || cat.includes('dessert') || cat.includes('sweet');
      } else if (selectedCategory === 'historic') {
        return cat.includes('historic') || cat.includes('culture') || cat.includes('arts') || cat.includes('place');
      } else if (selectedCategory === 'brazilian') {
        return cat.includes('brazilian') || place.notes?.toLowerCase().includes('brazilian') || false;
      }

      return true;
    });
  }, [searchQuery, selectedCategory, existingStopNames, relevantTowns]);

  if (!isOpen) return null;

  const handleSelect = (place: Omit<TripStop, 'id' | 'time' | 'isCompleted'>) => {
    onAddStop({
      ...place,
      time: estimatedTime,
      isDemoData: true
    }, insertIndex);
    onClose();
  };

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;
    onAddStop({
      name: customName.trim(),
      category: customCategory,
      categoryIcon: '📍',
      town: customTown,
      address: `${customName.trim()}, ${customTown}, MA`,
      imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
      time: estimatedTime,
      notes: language === 'PT' ? 'Parada personalizada adicionada por você' : 'Custom stop added by you',
      isCustom: true,
      isDemoData: true
    }, insertIndex);
    onClose();
  };

  const isBetweenStops = fromStop && toStop;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-fadeIn overflow-y-auto"
      id="mid-route-stop-modal"
    >
      <div 
        className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] my-auto animate-scaleUp"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-950 via-sky-950 to-slate-900 p-4 sm:p-5 text-white flex items-start justify-between gap-3 shrink-0">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-2">
                <Plus className="w-5 h-5 text-sky-400 stroke-[2.5]" />
                <span>
                  {isBetweenStops
                    ? (language === 'PT' ? 'Adicionar Parada no Meio do Caminho' : 'Add Stop Midway Along Route')
                    : (language === 'PT' ? 'Adicionar Parada na Rota' : 'Add Stop to Route')}
                </span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-sky-400/20 text-sky-200 px-2.5 py-0.5 rounded-full border border-sky-300/30">
                ⏰ ~{estimatedTime}
              </span>
            </div>

            {isBetweenStops && (
              <p className="text-xs text-sky-200/90 font-medium">
                {language === 'PT'
                  ? `Inserir entre "${fromStop?.name}" (${fromStop?.town}) e "${toStop?.name}" (${toStop?.town})`
                  : `Inserting between "${fromStop?.name}" (${fromStop?.town}) and "${toStop?.name}" (${toStop?.town})`}
              </p>
            )}
            {!isBetweenStops && fromStop && (
              <p className="text-xs text-sky-200/90 font-medium">
                {language === 'PT'
                  ? `Próxima parada seguindo a partir de ${fromStop.name} (${fromStop.town})`
                  : `Next stop continuing from ${fromStop.name} (${fromStop.town})`}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            id="close-mid-route-modal-btn"
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Category Filter Toolbar */}
        <div className="p-4 border-b border-slate-200/80 bg-slate-50/60 space-y-3 shrink-0">
          {/* Search Input */}
          <div className="relative flex items-center bg-white rounded-2xl border border-slate-300 focus-within:border-[#0284C7] focus-within:ring-2 focus-within:ring-sky-100 transition-all shadow-2xs">
            <div className="pl-3.5 pr-2 text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              id="mid-route-search-input"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={
                language === 'PT'
                  ? 'Buscar restaurante, café, praia, mercado ou ponto turístico...'
                  : 'Search restaurants, coffee, beaches, farm markets, or sights...'
              }
              className="w-full py-2.5 pr-10 text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 p-1 rounded-full text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
            {CATEGORY_FILTERS.map(cat => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setCustomMode(false);
                  }}
                  className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                    isSelected && !customMode
                      ? 'bg-[#0284C7] text-white shadow-xs'
                      : 'bg-white hover:bg-slate-200/70 text-slate-700 border border-slate-200/80'
                  }`}
                >
                  {language === 'PT' ? cat.labelPt : cat.labelEn}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setCustomMode(!customMode)}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                customMode
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200'
              }`}
            >
              ✍️ {language === 'PT' ? 'Digitar Meu Lugar' : 'Custom Place'}
            </button>
          </div>
        </div>

        {/* Modal Body / Cards List */}
        <div className="p-4 overflow-y-auto flex-1 space-y-3 min-h-[300px]" id="mid-route-candidates-list">
          {customMode ? (
            /* Custom Place Form */
            <form onSubmit={handleCreateCustom} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
              <h4 className="text-xs sm:text-sm font-black text-slate-900">
                {language === 'PT' ? 'Adicionar lugar personalizado' : 'Add a custom destination'}
              </h4>
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  {language === 'PT' ? 'Nome do Estabelecimento / Ponto' : 'Place / Business Name'}
                </label>
                <input
                  type="text"
                  required
                  value={customName}
                  onChange={e => setCustomName(e.target.value)}
                  placeholder="Ex: Beach Plum Inn, Pousada, Casa de amigos..."
                  className="w-full p-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    {language === 'PT' ? 'Cidade' : 'Town'}
                  </label>
                  <select
                    value={customTown}
                    onChange={e => setCustomTown(e.target.value)}
                    className="w-full p-2.5 text-xs border border-slate-300 rounded-xl bg-white font-medium"
                  >
                    <option value="Vineyard Haven">Vineyard Haven</option>
                    <option value="Oak Bluffs">Oak Bluffs</option>
                    <option value="Edgartown">Edgartown</option>
                    <option value="West Tisbury">West Tisbury</option>
                    <option value="Chilmark">Chilmark / Menemsha</option>
                    <option value="Aquinnah">Aquinnah</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    {language === 'PT' ? 'Categoria' : 'Category'}
                  </label>
                  <select
                    value={customCategory}
                    onChange={e => setCustomCategory(e.target.value)}
                    className="w-full p-2.5 text-xs border border-slate-300 rounded-xl bg-white font-medium"
                  >
                    <option value="Restaurante">Restaurante / Lunch</option>
                    <option value="Café & Padaria">Café & Padaria</option>
                    <option value="Praia & Lazer">Praia & Lazer</option>
                    <option value="Loja & Compras">Loja & Compras</option>
                    <option value="Ponto Histórico">Ponto Histórico</option>
                    <option value="Outro">Outro</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#0284C7] hover:bg-sky-700 text-white font-black text-xs sm:text-sm rounded-xl transition-all"
              >
                {language === 'PT' ? 'Adicionar Parada à Rota' : 'Add Stop to Route'}
              </button>
            </form>
          ) : filteredCandidates.length === 0 ? (
            <div className="text-center py-12 space-y-2 text-slate-500">
              <Compass className="w-8 h-8 mx-auto text-slate-300" />
              <p className="text-sm font-bold text-slate-700">
                {language === 'PT' ? 'Nenhuma parada encontrada com estes filtros' : 'No places found matching filters'}
              </p>
              <p className="text-xs text-slate-500">
                {language === 'PT' ? 'Tente limpar a busca ou use a opção "Digitar Meu Lugar"' : 'Try clearing your search or add a custom place'}
              </p>
            </div>
          ) : (
            filteredCandidates.map(place => {
              // Proximity info to fromStop if available
              const driveInfo = fromStop ? getDrivingRouteInfo(fromStop.town, place.town) : null;

              return (
                <div
                  key={place.name}
                  className="bg-white rounded-2xl p-3 sm:p-4 border border-slate-200 hover:border-sky-300 hover:shadow-xs transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 group"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200 relative">
                      <img
                        src={place.imageUrl}
                        alt={place.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                      <span className="absolute bottom-1 right-1 text-xs bg-black/60 backdrop-blur-xs p-0.5 rounded text-white">
                        {place.categoryIcon || '📍'}
                      </span>
                    </div>

                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] font-black uppercase tracking-wider bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                          {place.category}
                        </span>
                        <span className="text-[11px] font-bold text-[#0284C7]">
                          📍 {place.town}
                        </span>
                        {driveInfo && (
                          <span className="text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">
                            🚗 ~{driveInfo.minutes} min
                          </span>
                        )}
                      </div>

                      <h4 className="text-xs sm:text-sm font-black text-slate-900 tracking-tight">
                        {place.name}
                      </h4>

                      <p className="text-[11px] text-slate-500 line-clamp-1">
                        {place.address}
                      </p>

                      {place.notes && (
                        <p className="text-[11px] text-slate-600 font-medium italic line-clamp-1">
                          "{place.notes}"
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelect(place)}
                    className="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-[#0284C7] text-[#0284C7] hover:text-white border border-sky-200 hover:border-[#0284C7] text-xs font-black transition-all flex items-center justify-center gap-1.5 shrink-0 cursor-pointer active:scale-95 shadow-2xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{language === 'PT' ? 'Adicionar Aqui' : 'Add Here'}</span>
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500 shrink-0">
          <span>
            {language === 'PT' ? 'Mostrando opções de Martha’s Vineyard' : 'Showing Martha’s Vineyard curated catalog'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold transition-colors cursor-pointer"
          >
            {language === 'PT' ? 'Fechar' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};

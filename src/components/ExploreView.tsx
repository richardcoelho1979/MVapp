import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { BusinessCard } from './BusinessCard';
import { TownChips } from './TownChips';
import { TOWNS } from '../data/towns';
import { CATEGORIES } from '../data/categories';
import { getBusinessStatus } from '../utils/statusHelper';
import { 
  Search, 
  SlidersHorizontal, 
  X, 
  RotateCcw, 
  Check, 
  Compass, 
  Clock, 
  Calendar, 
  Globe2,
  MapPin,
  Layers,
  ChevronRight,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { TownId } from '../types';

export const ExploreView: React.FC = () => {
  const { 
    publicBusinesses, 
    filterState, 
    updateFilter, 
    resetFilters, 
    language, 
    t,
    setActiveTab,
    currentTrip
  } = useApp();

  const [showFiltersModal, setShowFiltersModal] = useState(false);

  // Available unique cuisines, services, and languages from businesses
  const availableCuisines = useMemo(() => {
    const set = new Set<string>();
    publicBusinesses.forEach(b => b.cuisines?.forEach(c => set.add(c)));
    return Array.from(set);
  }, [publicBusinesses]);

  const availableLanguages = useMemo(() => {
    const set = new Set<string>();
    publicBusinesses.forEach(b => b.languagesSpoken.forEach(l => set.add(l)));
    return Array.from(set);
  }, [publicBusinesses]);

  // Filter and search logic
  const filteredBusinesses = useMemo(() => {
    return publicBusinesses.filter(b => {
      // 1. Search query matching
      if (filterState.searchQuery.trim()) {
        const q = filterState.searchQuery.toLowerCase().trim();

        // Special keyword "open now"
        if (q === 'open now' || q === 'aberto agora') {
          const status = getBusinessStatus(b, language);
          if (status.status !== 'open') return false;
        } else {
          const matchesName = b.name.toLowerCase().includes(q);
          const matchesTown = b.town.toLowerCase().includes(q);
          const matchesCat = b.categories.some(c => c.toLowerCase().includes(q));
          const matchesDesc = (b.description + ' ' + (b.descriptionPt || '')).toLowerCase().includes(q);
          const matchesCuisine = b.cuisines?.some(c => c.toLowerCase().includes(q)) ?? false;
          const matchesService = b.services?.some(s => s.toLowerCase().includes(q)) ?? false;
          const matchesLang = b.languagesSpoken.some(l => l.toLowerCase().includes(q));

          // Town name translation match
          const townObj = TOWNS.find(t => t.id === b.town);
          const matchesTownDisplay = townObj 
            ? (townObj.name.toLowerCase().includes(q) || townObj.namePt.toLowerCase().includes(q)) 
            : false;

          // Composite match (e.g. "Edgartown restaurants" or "Brazilian food")
          const combinedBlob = `${b.name} ${townObj?.name || ''} ${townObj?.namePt || ''} ${b.categories.join(' ')} ${b.cuisines?.join(' ') || ''} ${b.languagesSpoken.join(' ')}`.toLowerCase();
          const matchesCombined = combinedBlob.includes(q);

          // Special aliases for Chappaquiddick (Chapi, Chappi, Chappy)
          const isChappyQuery = q.includes('chapi') || q.includes('chappi') || q.includes('chappy');
          const matchesChappy = isChappyQuery && (b.town === 'chappaquiddick' || b.categories.includes('Chappaquiddick'));

          // Special aliases for Brazilian search
          const isBrQuery = q.includes('brasil') || q.includes('brazil') || q.includes('churrasco') || q.includes('açaí') || q.includes('acai');
          const matchesBr = isBrQuery && (
            b.categories.some(c => c.toLowerCase().includes('brazilian')) ||
            (b.cuisines && b.cuisines.some(c => c.toLowerCase().includes('brazilian'))) ||
            b.languagesSpoken.some(l => l.toLowerCase().includes('português'))
          );

          // Special aliases for Coffee & Bakery
          const isCafeQuery = q.includes('café') || q.includes('cafe') || q.includes('coffee') || q.includes('padaria') || q.includes('bakery') || q.includes('pão') || q.includes('espresso');
          const matchesCafe = isCafeQuery && b.categories.some(c => ['Coffee Shops', 'Bakeries', 'Breakfast', 'Coffee', 'Bakery', 'Dessert'].includes(c));

          // Special aliases for Restaurants & Dining
          const isRestaurantQuery = q.includes('restaurante') || q.includes('restaurant') || q.includes('almoço') || q.includes('jantar') || q.includes('dining') || q.includes('food');
          const matchesRestaurant = isRestaurantQuery && b.categories.some(c => ['Restaurants', 'Food & Drink', 'Pizza', 'Grill', 'Takeout', 'Breakfast'].includes(c));

          // Special aliases for Seafood & Oysters
          const isSeafoodQuery = q.includes('seafood') || q.includes('peixaria') || q.includes('ostra') || q.includes('oyster') || q.includes('fish') || q.includes('frutos do mar');
          const matchesSeafood = isSeafoodQuery && b.categories.some(c => c.toLowerCase().includes('seafood') || c.toLowerCase().includes('fish') || c.toLowerCase().includes('oyster'));

          // Special aliases for Markets & Farms
          const isMarketQuery = q.includes('market') || q.includes('mercado') || q.includes('fazenda') || q.includes('farm') || q.includes('grocery') || q.includes('empório');
          const matchesMarket = isMarketQuery && b.categories.some(c => c.toLowerCase().includes('market') || c.toLowerCase().includes('grocery') || c.toLowerCase().includes('farm') || c.toLowerCase().includes('butcher'));

          // Special aliases for Trades & Services (Plumber, Electrician, Handyman, Mechanic, Gas, Airport)
          const isPlumberQuery = q.includes('plumber') || q.includes('encanador') || q.includes('cano') || q.includes('pipe') || q.includes('vazamento') || q.includes('leak') || q.includes('boiler');
          const matchesPlumber = isPlumberQuery && (b.essentialCategory === 'plumber' || b.categories.some(c => c.toLowerCase().includes('plumb')));

          const isElectricianQuery = q.includes('electric') || q.includes('eletric') || q.includes('generator') || q.includes('gerador') || q.includes('fiação') || q.includes('disjuntor') || q.includes('power');
          const matchesElectrician = isElectricianQuery && (b.essentialCategory === 'electrician' || b.categories.some(c => c.toLowerCase().includes('electr')));

          const isHandymanQuery = q.includes('handyman') || q.includes('marido de aluguel') || q.includes('conserto') || q.includes('reparo') || q.includes('drywall') || q.includes('fix');
          const matchesHandyman = isHandymanQuery && (b.essentialCategory === 'handyman' || b.categories.some(c => c.toLowerCase().includes('handyman') || c.toLowerCase().includes('repair')));

          const isMechanicQuery = q.includes('mecanic') || q.includes('mecânic') || q.includes('mechanic') || q.includes('pneu') || q.includes('furou pneu') || q.includes('flat tire') || q.includes('tire') || q.includes('borracharia') || q.includes('guincho') || q.includes('towing') || q.includes('freio') || q.includes('brake');
          const matchesMechanic = isMechanicQuery && (b.essentialCategory === 'auto_repair' || b.essentialCategory === 'towing_tires' || b.categories.some(c => c.toLowerCase().includes('mechanic') || c.toLowerCase().includes('repair') || c.toLowerCase().includes('towing') || c.toLowerCase().includes('tire')));

          const isGasStationQuery = q.includes('gas') || q.includes('posto') || q.includes('gasolina') || q.includes('fuel') || q.includes('diesel') || q.includes('shell') || q.includes('mobil') || q.includes('citgo');
          const matchesGasStation = isGasStationQuery && (b.essentialCategory === 'gas_station' || b.categories.some(c => c.toLowerCase().includes('gas')));

          const isAirportQuery = q.includes('airport') || q.includes('aeroporto') || q.includes('mvy') || q.includes('voo') || q.includes('plane view') || q.includes('cape air') || q.includes('flight');
          const matchesAirport = isAirportQuery && (b.essentialCategory === 'airport' || b.categories.some(c => c.toLowerCase().includes('airport')));

          const isServiceQuery = q.includes('service') || q.includes('serviço') || q.includes('obra') || q.includes('trades') || q.includes('limpeza') || q.includes('cleaning') || q.includes('insured');
          const matchesServiceAlias = isServiceQuery && b.categories.some(c => ['Home & Repair', 'Cleaning', 'Plumber', 'Electrician', 'Handyman', 'Landscaping', 'Automotive & Marine', 'Services', 'Contractor'].includes(c));

          if (!matchesName && !matchesTown && !matchesCat && !matchesDesc && !matchesCuisine && !matchesService && !matchesLang && !matchesTownDisplay && !matchesCombined && !matchesChappy && !matchesBr && !matchesCafe && !matchesRestaurant && !matchesSeafood && !matchesMarket && !matchesServiceAlias && !matchesPlumber && !matchesElectrician && !matchesHandyman && !matchesMechanic && !matchesGasStation && !matchesAirport) {
            return false;
          }
        }
      }

      // 2. Town filter
      if (filterState.town !== 'all') {
        if (b.town !== filterState.town) return false;
      }

      // 3. Category filter
      if (filterState.category !== 'all') {
        const catGroup = CATEGORIES.find(c => c.name === filterState.category || c.namePt === filterState.category);
        if (catGroup) {
          const hasCategory = b.categories.some(c => 
            catGroup.subcategories.includes(c) || 
            c.toLowerCase().includes(catGroup.name.toLowerCase()) ||
            catGroup.name.toLowerCase().includes(c.toLowerCase())
          );
          if (!hasCategory) return false;
        } else {
          // Direct subcategory match
          const hasSubcat = b.categories.some(c => c.toLowerCase() === filterState.category.toLowerCase());
          if (!hasSubcat) return false;
        }
      }

      // 4. Cuisine filter
      if (filterState.cuisine !== 'all') {
        if (!b.cuisines?.includes(filterState.cuisine)) return false;
      }

      // 5. Language filter
      if (filterState.language !== 'all') {
        if (!b.languagesSpoken.includes(filterState.language)) return false;
      }

      // 6. Open Now
      if (filterState.onlyOpenNow) {
        const status = getBusinessStatus(b, language);
        if (status.status !== 'open') return false;
      }

      // 7. Only Insured (Fully Insured contractors and trades)
      if (filterState.onlyInsured && !b.isInsured) {
        return false;
      }

      // 8. Seasonal / Year-Round
      if (filterState.onlySeasonal && !b.seasonalSchedule.isSeasonal) {
        return false;
      }
      if (filterState.onlyYearRound && b.seasonalSchedule.isSeasonal) {
        return false;
      }

      return true;
    });
  }, [publicBusinesses, filterState, language]);

  const hasActiveFilters = 
    filterState.town !== 'all' || 
    filterState.category !== 'all' || 
    filterState.cuisine !== 'all' || 
    filterState.language !== 'all' || 
    filterState.onlyOpenNow || 
    filterState.onlySeasonal || 
    filterState.onlyYearRound ||
    filterState.onlyInsured;

  return (
    <div className="pb-24 max-w-5xl mx-auto px-4 sm:px-6 space-y-5" id="explore-page-view">
      {/* 🗺️🚗 ISLAND ROAD TRIP Feature Card */}
      <div 
        id="explore-my-trip-banner-card"
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-sky-950 to-[#0284C7] p-5 sm:p-6 text-white shadow-md border border-sky-600/30"
      >
        {/* Subtle background glow */}
        <div className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full bg-sky-500/10 blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xl">🚗🗺️</span>
              <h2 className="text-lg sm:text-xl font-black tracking-tight text-white">
                {t.roadTripTitle}
              </h2>
              <span className="text-[10px] font-black uppercase tracking-wider bg-sky-400 text-sky-950 px-2.5 py-0.5 rounded-full">
                {t.roadTripBadge}
              </span>
              {currentTrip?.status === 'in_progress' && (
                <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-400 text-emerald-950 px-2.5 py-0.5 rounded-full animate-pulse">
                  {language === 'PT' ? 'Viagem Ativa' : 'Active Road Trip'}
                </span>
              )}
            </div>

            <p className="text-xs sm:text-sm font-medium text-sky-100/95">
              “{t.roadTripTagline}”
            </p>

            <div className="flex items-center gap-3 pt-1 text-[11px] text-sky-200/90 font-medium flex-wrap">
              <span>• {language === 'PT' ? 'Para quem está de carro na ilha' : 'For island drivers'}</span>
              <span>• {language === 'PT' ? 'Sugestões na sequência da rota' : 'Sequential stops along route'}</span>
              <span>• {language === 'PT' ? 'Evita desvios longos e voltas' : 'Zero backtracking or long detours'}</span>
            </div>
          </div>

          <button
            type="button"
            id="explore-start-planning-btn"
            onClick={() => setActiveTab('trip-planner')}
            className="w-full sm:w-auto bg-white hover:bg-sky-50 active:scale-95 text-slate-900 font-black text-xs sm:text-sm px-5 py-3 rounded-2xl shadow-sm transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            <span>{t.startPlanning}</span>
            <ChevronRight className="w-4 h-4 text-[#0284C7]" />
          </button>
        </div>
      </div>

      {/* Quick Bike/Car Rental Shortcut */}
      <div className="flex items-center justify-between bg-emerald-50/80 hover:bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-2.5 transition-all text-xs shadow-2xs">
        <div className="flex items-center gap-2.5 text-emerald-950 font-medium">
          <span className="text-base">🚲🚗</span>
          <span>
            {language === 'PT'
              ? 'Precisa de rodas na ilha? Veja locadoras de Bikes, Carros, Jeeps e Mopeds'
              : 'Need wheels on the island? Explore Bike, Car, Jeep & Moped Rentals'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setActiveTab('rentals')}
          id="explore-view-rentals-shortcut-btn"
          className="text-xs font-black text-emerald-800 hover:text-emerald-950 flex items-center gap-1 shrink-0 cursor-pointer underline underline-offset-2 ml-2"
        >
          <span>{language === 'PT' ? 'Ver Aluguéis' : 'View Rentals'}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Search Header */}
      <div className="pt-2 space-y-3">
        <div className="flex items-center gap-2">
          {/* Main Input */}
          <div className="relative flex-1">
            <div className="relative flex items-center bg-white rounded-2xl border border-slate-300 shadow-xs focus-within:border-[#0284C7] focus-within:ring-2 focus-within:ring-sky-100 overflow-hidden">
              <Search className="w-5 h-5 text-slate-400 ml-3.5 shrink-0" />
              <input
                type="text"
                id="explore-search-input"
                value={filterState.searchQuery}
                onChange={(e) => updateFilter({ searchQuery: e.target.value })}
                placeholder={t.searchPlaceholder}
                className="w-full py-3 px-3 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
              />
              {filterState.searchQuery && (
                <button
                  type="button"
                  onClick={() => updateFilter({ searchQuery: '' })}
                  className="p-1.5 mr-2 text-slate-400 hover:text-slate-600 rounded-full"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Filters Toggle Button */}
          <button
            type="button"
            id="filter-modal-toggle-btn"
            onClick={() => setShowFiltersModal(true)}
            className={`p-3 rounded-2xl border transition-all flex items-center justify-center relative ${
              hasActiveFilters
                ? 'bg-sky-50 border-[#0284C7] text-[#0284C7] font-bold shadow-xs'
                : 'bg-white border-slate-300 hover:bg-slate-50 text-slate-700'
            }`}
            title="Filter Options"
          >
            <SlidersHorizontal className="w-5 h-5" />
            {hasActiveFilters && (
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#0284C7] rounded-full ring-2 ring-white" />
            )}
          </button>
        </div>

        {/* Quick Filter Horizontal Scroll Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs">
          {/* Fully Insured quick toggle */}
          <button
            type="button"
            id="quick-filter-only-insured"
            onClick={() => updateFilter({ onlyInsured: !filterState.onlyInsured })}
            className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all font-semibold ${
              filterState.onlyInsured
                ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
            }`}
          >
            <ShieldCheck className={`w-3.5 h-3.5 ${filterState.onlyInsured ? 'text-white' : 'text-emerald-600'}`} />
            <span>{language === 'PT' ? '🛡️ Apenas Segurados' : '🛡️ Fully Insured'}</span>
          </button>

          {/* Open Now quick toggle */}
          <button
            type="button"
            id="quick-filter-open-now"
            onClick={() => updateFilter({ onlyOpenNow: !filterState.onlyOpenNow })}
            className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all font-semibold ${
              filterState.onlyOpenNow
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{t.statusOpenNow}</span>
          </button>

          {/* Town Chip Selector quick loop */}
          <select
            id="quick-town-dropdown"
            value={filterState.town}
            onChange={(e) => updateFilter({ town: e.target.value as TownId | 'all' })}
            className="shrink-0 bg-white border border-slate-200 text-slate-700 font-semibold px-3 py-1.5 rounded-full text-xs focus:outline-none focus:border-[#0284C7]"
          >
            <option value="all">{t.allTowns}</option>
            {TOWNS.map(town => (
              <option key={town.id} value={town.id}>
                {language === 'PT' ? town.namePt : town.name}
              </option>
            ))}
          </select>

          {/* Category Chip Selector */}
          <select
            id="quick-category-dropdown"
            value={filterState.category}
            onChange={(e) => updateFilter({ category: e.target.value })}
            className="shrink-0 bg-white border border-slate-200 text-slate-700 font-semibold px-3 py-1.5 rounded-full text-xs focus:outline-none focus:border-[#0284C7]"
          >
            <option value="all">{t.filterAll} {t.filterCategory}</option>
            {CATEGORIES.map(cat => (
              <option key={cat.id} value={cat.name}>
                {language === 'PT' ? cat.namePt : cat.name}
              </option>
            ))}
          </select>

          {/* Brazilian Cuisine shortcut */}
          <button
            type="button"
            id="quick-filter-brazilian"
            onClick={() => updateFilter({ 
              cuisine: filterState.cuisine === 'Brazilian' ? 'all' : 'Brazilian',
              language: filterState.language === 'Português' ? 'all' : 'Português'
            })}
            className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all font-semibold ${
              filterState.cuisine === 'Brazilian'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300 shadow-xs'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
            }`}
          >
            <Globe2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Brazilian / Português</span>
          </button>

          {/* Clear Filters button if any active */}
          {hasActiveFilters && (
            <button
              type="button"
              id="quick-clear-filters-btn"
              onClick={resetFilters}
              className="shrink-0 flex items-center gap-1 px-2.5 py-1.5 text-slate-500 hover:text-slate-900 font-semibold hover:underline"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{t.clearFilters}</span>
            </button>
          )}
        </div>
      </div>

      {/* Interactive Town & Category Fan-Out Selector */}
      <div className="pt-1">
        <TownChips />
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between px-1 pt-1">
        <div className="text-xs sm:text-sm font-bold text-slate-600">
          {t.resultsCount.replace('{count}', filteredBusinesses.length.toString())}
        </div>

        {filterState.town !== 'all' && (
          <span className="text-xs font-bold text-[#0284C7] bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-100">
            {TOWNS.find(t => t.id === filterState.town)?.name}
          </span>
        )}
      </div>

      {/* Results Grid */}
      {filteredBusinesses.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" id="explore-business-grid">
          {filteredBusinesses.map((biz) => (
            <BusinessCard key={biz.id} business={biz} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="py-16 text-center space-y-4 bg-white rounded-3xl border border-dashed border-slate-300 p-8">
          <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
            <Compass className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-800">
              {t.noBusinessesFound}
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try searching for a different keyword like “Brazilian”, “seafood”, “mechanic”, or reset active town filters.
            </p>
          </div>
          <button
            type="button"
            id="empty-reset-filters-btn"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.clearFilters}</span>
          </button>
        </div>
      )}

      {/* Slide-over / Modal Filters */}
      {showFiltersModal && (
        <div 
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200"
          id="filters-modal-overlay"
        >
          <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl p-6 space-y-5 max-h-[85vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">
                {t.filter}
              </h3>
              <button
                type="button"
                onClick={() => setShowFiltersModal(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Town Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t.filterTown}
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => updateFilter({ town: 'all' })}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold text-left border ${
                    filterState.town === 'all'
                      ? 'bg-sky-50 border-[#0284C7] text-[#0284C7]'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  {t.allTowns}
                </button>
                {TOWNS.map(town => (
                  <button
                    key={town.id}
                    type="button"
                    onClick={() => updateFilter({ town: town.id })}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold text-left border truncate ${
                      filterState.town === town.id
                        ? 'bg-sky-50 border-[#0284C7] text-[#0284C7]'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    {language === 'PT' ? town.namePt : town.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t.filterCategory}
              </label>
              <div className="grid grid-cols-2 gap-1.5 max-h-40 overflow-y-auto pr-1">
                <button
                  type="button"
                  onClick={() => updateFilter({ category: 'all' })}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold text-left border ${
                    filterState.category === 'all'
                      ? 'bg-sky-50 border-[#0284C7] text-[#0284C7]'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  {t.filterAll}
                </button>
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => updateFilter({ category: cat.name })}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold text-left border truncate ${
                      filterState.category === cat.name
                        ? 'bg-sky-50 border-[#0284C7] text-[#0284C7]'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    {language === 'PT' ? cat.namePt : cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Open / Seasonal Status Toggles */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t.filterStatus}
              </label>
              <div className="space-y-2">
                <label className="flex items-center gap-3 p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={filterState.onlyOpenNow}
                    onChange={(e) => updateFilter({ onlyOpenNow: e.target.checked })}
                    className="w-4 h-4 rounded text-[#0284C7] focus:ring-[#0284C7]"
                  />
                  <div className="text-xs font-semibold text-slate-800">
                    {t.statusOpenNow} only
                  </div>
                </label>

                <label className="flex items-center gap-3 p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={filterState.onlyYearRound}
                    onChange={(e) => updateFilter({ 
                      onlyYearRound: e.target.checked,
                      onlySeasonal: e.target.checked ? false : filterState.onlySeasonal 
                    })}
                    className="w-4 h-4 rounded text-[#0284C7] focus:ring-[#0284C7]"
                  />
                  <div className="text-xs font-semibold text-slate-800">
                    {t.yearRound} Businesses Only
                  </div>
                </label>

                <label className="flex items-center gap-3 p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={filterState.onlySeasonal}
                    onChange={(e) => updateFilter({ 
                      onlySeasonal: e.target.checked,
                      onlyYearRound: e.target.checked ? false : filterState.onlyYearRound 
                    })}
                    className="w-4 h-4 rounded text-[#0284C7] focus:ring-[#0284C7]"
                  />
                  <div className="text-xs font-semibold text-slate-800">
                    {t.statusSeasonal} (Summer Season)
                  </div>
                </label>

                {/* Fully Insured Verification Toggle */}
                <label className="flex items-center gap-3 p-2.5 rounded-xl border border-emerald-200 bg-emerald-50/50 cursor-pointer hover:bg-emerald-50">
                  <input
                    type="checkbox"
                    checked={filterState.onlyInsured || false}
                    onChange={(e) => updateFilter({ onlyInsured: e.target.checked })}
                    className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <div className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>{language === 'PT' ? 'Apenas Fully Insured (Comprovado)' : 'Fully Insured Providers Only'}</span>
                  </div>
                </label>
              </div>
            </div>

            {/* Languages Spoken */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t.filterLanguage}
              </label>
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => updateFilter({ language: 'all' })}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                    filterState.language === 'all'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  {t.filterAll}
                </button>
                {availableLanguages.map(lang => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => updateFilter({ language: lang })}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                      filterState.language === lang
                        ? 'bg-[#0284C7] text-white border-[#0284C7]'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            {/* Footer buttons */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
              >
                {t.filterReset}
              </button>
              <button
                type="button"
                onClick={() => setShowFiltersModal(false)}
                className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[#0284C7] text-white hover:bg-[#0369A1] transition-colors shadow-xs"
              >
                {t.filterApply}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

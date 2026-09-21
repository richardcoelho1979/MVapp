import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { 
  RENTAL_CATEGORIES, 
  RENTAL_PROVIDERS, 
  RentalCategory, 
  ISLAND_RENTAL_TIPS 
} from '../data/rentalData';
import { 
  Bike, 
  Car, 
  Phone, 
  Globe, 
  MapPin, 
  Navigation, 
  CheckCircle2, 
  ShieldCheck, 
  Search, 
  X, 
  ArrowLeft, 
  HelpCircle,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export const RentalsView: React.FC = () => {
  const { language, setActiveTab, t } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<RentalCategory>('all');
  const [selectedTown, setSelectedTown] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showTips, setShowTips] = useState<boolean>(true);

  // Available towns
  const towns = [
    { id: 'all', labelEn: 'All Towns', labelPt: 'Todas as Cidades' },
    { id: 'oak-bluffs', labelEn: 'Oak Bluffs (Ferry)', labelPt: 'Oak Bluffs (Balsa)' },
    { id: 'edgartown', labelEn: 'Edgartown', labelPt: 'Edgartown' },
    { id: 'vineyard-haven', labelEn: 'Vineyard Haven (Ferry)', labelPt: 'Vineyard Haven (Balsa)' },
    { id: 'west-tisbury', labelEn: 'West Tisbury (MVY Airport)', labelPt: 'West Tisbury (Aeroporto)' },
  ];

  // Filtered providers
  const filteredProviders = useMemo(() => {
    return RENTAL_PROVIDERS.filter((provider) => {
      // Category filter
      if (selectedCategory !== 'all' && provider.category !== selectedCategory) {
        return false;
      }

      // Town filter
      if (selectedTown !== 'all' && provider.townId !== selectedTown) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = provider.name.toLowerCase().includes(q);
        const matchesTown = provider.town.toLowerCase().includes(q);
        const matchesVehicles = provider.vehicleTypes.some(v => v.toLowerCase().includes(q));
        const matchesDesc = (provider.descriptionEn + ' ' + provider.descriptionPt).toLowerCase().includes(q);
        const matchesFeatures = (provider.featuresEn.join(' ') + ' ' + provider.featuresPt.join(' ')).toLowerCase().includes(q);

        return matchesName || matchesTown || matchesVehicles || matchesDesc || matchesFeatures;
      }

      return true;
    });
  }, [selectedCategory, selectedTown, searchQuery]);

  const activeTips = language === 'PT' ? ISLAND_RENTAL_TIPS.pt : ISLAND_RENTAL_TIPS.en;

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-4 py-4 space-y-6 pb-24" id="rentals-directory-view">
      {/* Top Breadcrumb / Back Bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setActiveTab('explore')}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600 hover:text-[#0284C7] bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-2xs transition-all active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'PT' ? 'Voltar ao Explore' : 'Back to Explore'}</span>
        </button>

        <div className="inline-flex items-center gap-2 bg-sky-50 text-[#0284C7] border border-sky-200/80 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
          <span>🚲 🚗 🛵</span>
          <span>Martha’s Vineyard Rentals</span>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-sky-950 to-blue-900 text-white p-5 sm:p-7 shadow-sm border border-slate-800">
        <div className="relative z-10 max-w-2xl space-y-2.5">
          <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-sky-200 border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{language === 'PT' ? 'Locadoras Verificadas da Ilha' : 'Verified Island Rental Services'}</span>
          </div>

          <h1 className="text-xl sm:text-3xl font-black tracking-tight text-white font-['Plus_Jakarta_Sans']">
            {language === 'PT' ? 'Aluguel de Bikes, Carros & Mopeds' : 'Island Bike, Car & Moped Rentals'}
          </h1>

          <p className="text-xs sm:text-sm text-sky-100 font-medium leading-relaxed">
            {language === 'PT'
              ? 'Explore Martha’s Vineyard no seu ritmo. Encontre bicicletas e e-bikes com entrega gratuita, Jeeps 4x4 autorizados para praia, conversíveis e pranchas perto das balsas ou entregues na sua casa.'
              : 'Discover the Vineyard your way. Compare top-rated bicycle and e-bike providers with free cottage delivery, beach-ready 4x4 Jeeps, harbor moped fleets, and paddleboards.'}
          </p>

          <div className="flex items-center gap-4 pt-1 text-[11px] text-sky-200 font-medium flex-wrap">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              {language === 'PT' ? 'Opções com entrega grátis' : 'Free cottage delivery options'}
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              {language === 'PT' ? 'Perto das balsas & aeroporto' : 'Steps from ferries & airport'}
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              {language === 'PT' ? 'Contato direto sem taxa oculta' : 'Direct contact, zero middleman fees'}
            </span>
          </div>
        </div>

        {/* Decorative Watermark Icons */}
        <div className="absolute -right-6 -bottom-6 opacity-10 pointer-events-none select-none text-white text-9xl font-black">
          🚲
        </div>
      </div>

      {/* Category Tabs Slider */}
      <div className="space-y-2">
        <label className="text-xs font-extrabold text-slate-700 uppercase tracking-wider px-1">
          {language === 'PT' ? 'Escolha por Tipo de Veículo ou Serviço:' : 'Select by Vehicle or Service:'}
        </label>
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 no-scrollbar">
          {RENTAL_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-2xl text-xs font-black whitespace-nowrap transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#0284C7] text-white shadow-sm scale-102 ring-2 ring-sky-300'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className="text-base leading-none">{cat.icon}</span>
                <span>{language === 'PT' ? cat.labelPt : cat.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search & Town Filters Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 shadow-2xs space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">
          {/* Search Input */}
          <div className="relative flex-1">
            <div className="relative flex items-center bg-slate-50 rounded-xl border border-slate-200 focus-within:border-[#0284C7] focus-within:bg-white transition-all overflow-hidden">
              <Search className="w-4 h-4 text-slate-400 ml-3 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  language === 'PT' 
                    ? 'Buscar por tipo (ex: e-bike, jeep, conversível, trailer infantil)...' 
                    : 'Search by rental (e.g. e-bike, jeep, convertible, child trailer)...'
                }
                className="w-full py-2.5 px-3 text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="p-1 mr-2 text-slate-400 hover:text-slate-600 rounded-full"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Town Filter Dropdown */}
          <div className="shrink-0 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-slate-400 hidden sm:inline" />
            <select
              value={selectedTown}
              onChange={(e) => setSelectedTown(e.target.value)}
              className="w-full sm:w-auto bg-slate-50 border border-slate-200 text-slate-800 font-bold px-3 py-2.5 rounded-xl text-xs focus:outline-none focus:border-[#0284C7] cursor-pointer"
            >
              {towns.map((t) => (
                <option key={t.id} value={t.id}>
                  {language === 'PT' ? t.labelPt : t.labelEn}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Selected count */}
        <div className="flex items-center justify-between text-xs text-slate-500 font-medium px-1">
          <span>
            {language === 'PT'
              ? `${filteredProviders.length} opções de locação encontradas`
              : `${filteredProviders.length} rental companies available`}
          </span>
          {(selectedCategory !== 'all' || selectedTown !== 'all' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedTown('all');
                setSearchQuery('');
              }}
              className="text-[#0284C7] font-bold hover:underline cursor-pointer"
            >
              {language === 'PT' ? 'Limpar filtros' : 'Reset filters'}
            </button>
          )}
        </div>
      </div>

      {/* Providers Grid */}
      {filteredProviders.length === 0 ? (
        <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-8 text-center space-y-2">
          <p className="text-sm font-bold text-slate-700">
            {language === 'PT' ? 'Nenhuma locadora encontrada com esses filtros.' : 'No rental companies match your criteria.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSelectedTown('all');
              setSearchQuery('');
            }}
            className="text-xs font-bold text-[#0284C7] underline cursor-pointer"
          >
            {language === 'PT' ? 'Mostrar todas as locadoras' : 'Show all rental companies'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5" id="rental-providers-list">
          {filteredProviders.map((provider) => {
            const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${provider.name}, ${provider.address}, Martha's Vineyard, MA`
            )}`;

            return (
              <div
                key={provider.id}
                className="bg-white rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-sky-300 transition-all overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {/* Image & Badges Banner */}
                  <div className="relative aspect-16/9 overflow-hidden bg-slate-100">
                    <img
                      src={provider.imageUrl}
                      alt={provider.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    {/* Category badge */}
                    <div className="absolute top-3 left-3 bg-slate-900/85 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-1 rounded-xl flex items-center gap-1.5 shadow-xs">
                      <span>
                        {provider.category === 'bikes' && '🚲'}
                        {provider.category === 'cars' && '🚗'}
                        {provider.category === 'mopeds' && '🛵'}
                        {provider.category === 'watercraft' && '🛶'}
                        {provider.category === 'beach_gear' && '🏖️'}
                      </span>
                      <span className="capitalize">{provider.category.replace('_', ' ')}</span>
                    </div>

                    {/* Delivery / Popular pill */}
                    {provider.deliveryAvailable && (
                      <div className="absolute top-3 right-3 bg-emerald-500 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs">
                        {language === 'PT' ? '🚚 Entrega Grátis' : '🚚 Island Delivery'}
                      </div>
                    )}

                    {/* Bottom town & landmark */}
                    <div className="absolute bottom-2.5 left-3 right-3 text-white">
                      <div className="flex items-center gap-1 text-xs text-sky-200 font-semibold">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{provider.town}</span>
                        {provider.nearFerryOrAirport && (
                          <span className="text-[11px] text-white/90 truncate">• {provider.nearFerryOrAirport}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 sm:p-5 space-y-3">
                    <div className="space-y-1">
                      <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight leading-snug group-hover:text-[#0284C7] transition-colors">
                        {provider.name}
                      </h3>

                      <p className="text-xs text-slate-600 font-medium leading-relaxed">
                        {language === 'PT' ? provider.descriptionPt : provider.descriptionEn}
                      </p>
                    </div>

                    {/* Vehicle Types Chips */}
                    <div className="flex items-center gap-1.5 flex-wrap pt-1">
                      {provider.vehicleTypes.map((v, i) => (
                        <span
                          key={i}
                          className="bg-slate-100 text-slate-700 font-bold text-[10px] sm:text-[11px] px-2 py-0.5 rounded-md border border-slate-200/80"
                        >
                          {v}
                        </span>
                      ))}
                    </div>

                    {/* Pricing Guidelines */}
                    <div className="bg-sky-50/70 border border-sky-100 rounded-xl p-2.5 text-xs text-[#0369A1] font-semibold flex items-center gap-2">
                      <span className="text-sm">🏷️</span>
                      <span className="leading-snug">
                        {language === 'PT' ? provider.priceEstimatePt : provider.priceEstimateEn}
                      </span>
                    </div>

                    {/* Features Checklist */}
                    <div className="space-y-1 pt-1">
                      {(language === 'PT' ? provider.featuresPt : provider.featuresEn).map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action Buttons */}
                <div className="p-4 sm:p-5 pt-0 border-t border-slate-100 mt-2 flex items-center gap-2 flex-wrap sm:flex-nowrap">
                  <a
                    href={`tel:${provider.phone.replace(/[^0-9]/g, '')}`}
                    className="flex-1 bg-sky-500 hover:bg-[#0284C7] text-white font-extrabold text-xs py-2.5 px-3 rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 active:scale-98"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{provider.phone}</span>
                  </a>

                  <a
                    href={provider.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 active:scale-98"
                  >
                    <Globe className="w-3.5 h-3.5 text-slate-600" />
                    <span>{language === 'PT' ? 'Site Oficial' : 'Official Website'}</span>
                  </a>

                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-all"
                    title={language === 'PT' ? 'Abrir no Google Maps' : 'Open in Google Maps'}
                  >
                    <Navigation className="w-4 h-4 text-[#0284C7]" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Local Island Rental Rules & Guidelines Card */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-3xl p-5 sm:p-6 text-slate-900 space-y-3">
        <div 
          className="flex items-center justify-between cursor-pointer"
          onClick={() => setShowTips(!showTips)}
        >
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-amber-600" />
            <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
              {language === 'PT' ? 'Regras e Dicas Essenciais para Alugar na Ilha' : 'Essential Island Rental Rules & Tips'}
            </h3>
          </div>
          <button type="button" className="text-slate-500 hover:text-slate-800 p-1">
            {showTips ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
        </div>

        {showTips && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {activeTips.map((item, idx) => (
              <div key={idx} className="bg-white/80 rounded-2xl p-3.5 border border-amber-200/70 space-y-1">
                <h4 className="text-xs font-black text-amber-950 flex items-center gap-1.5">
                  <span>📌</span>
                  <span>{item.title}</span>
                </h4>
                <p className="text-[11px] text-slate-700 font-medium leading-relaxed">
                  {item.tip}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

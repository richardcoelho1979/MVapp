import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TOWNS } from '../data/towns';
import { TownId, Business, Language } from '../types';
import { getBusinessStatus } from '../utils/statusHelper';
import { 
  MapPin, 
  Anchor, 
  Coffee, 
  Utensils, 
  Fish, 
  ShoppingBag, 
  Globe2, 
  Wrench, 
  Compass, 
  Clock, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight,
  X,
  Sparkles
} from 'lucide-react';

interface TownCategoryOption {
  id: string;
  nameEn: string;
  namePt: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
  borderClass: string;
  bgClass: string;
  getCount: (businesses: Business[], lang: Language) => number;
  filterAction: {
    type: 'search' | 'category' | 'brazilian' | 'openNow';
    value?: string;
  };
}

export const TownChips: React.FC = () => {
  const { 
    filterState, 
    selectTown, 
    updateFilter, 
    setActiveTab, 
    publicBusinesses, 
    t, 
    language 
  } = useApp();

  // Active expanded town accordion state
  const [expandedTownId, setExpandedTownId] = useState<TownId | null>(
    filterState.town !== 'all' ? filterState.town : null
  );

  const hasSelectedTown = Boolean(expandedTownId);
  const selectedTownObj = TOWNS.find(t => t.id === expandedTownId);

  // Town specific businesses
  const currentTownBusinesses = expandedTownId 
    ? publicBusinesses.filter(b => b.town === expandedTownId) 
    : [];

  // Options in the fan-out (Leque de Opções)
  const categoryOptions: TownCategoryOption[] = [
    {
      id: 'cafes',
      nameEn: 'Cafés & Bakery',
      namePt: 'Cafés & Padarias',
      icon: Coffee,
      iconBg: 'bg-amber-500 text-white',
      iconColor: 'text-amber-700',
      borderClass: 'border-amber-200/90 hover:border-amber-300',
      bgClass: 'bg-amber-50/70 hover:bg-amber-100/60',
      getCount: (biz) => biz.filter(b => 
        b.categories.some(c => ['Coffee Shops', 'Bakeries', 'Breakfast', 'Coffee', 'Bakery'].includes(c))
      ).length,
      filterAction: { type: 'search', value: 'Bakery' }
    },
    {
      id: 'restaurants',
      nameEn: 'Restaurants',
      namePt: 'Restaurantes & Almoço',
      icon: Utensils,
      iconBg: 'bg-rose-500 text-white',
      iconColor: 'text-rose-700',
      borderClass: 'border-rose-200/90 hover:border-rose-300',
      bgClass: 'bg-rose-50/70 hover:bg-rose-100/60',
      getCount: (biz) => biz.filter(b => 
        b.categories.some(c => ['Restaurants', 'Food & Drink', 'Pizza', 'Grill', 'Takeout'].includes(c))
      ).length,
      filterAction: { type: 'search', value: 'Restaurant' }
    },
    {
      id: 'seafood',
      nameEn: 'Seafood & Oysters',
      namePt: 'Frutos do Mar & Ostras',
      icon: Fish,
      iconBg: 'bg-cyan-600 text-white',
      iconColor: 'text-cyan-700',
      borderClass: 'border-cyan-200/90 hover:border-cyan-300',
      bgClass: 'bg-cyan-50/70 hover:bg-cyan-100/60',
      getCount: (biz) => biz.filter(b => 
        b.categories.some(c => c.toLowerCase().includes('seafood') || c.toLowerCase().includes('fish') || c.toLowerCase().includes('oyster'))
      ).length,
      filterAction: { type: 'search', value: 'Seafood' }
    },
    {
      id: 'grocery-farms',
      nameEn: 'Markets & Farms',
      namePt: 'Mercados & Fazendas',
      icon: ShoppingBag,
      iconBg: 'bg-emerald-600 text-white',
      iconColor: 'text-emerald-700',
      borderClass: 'border-emerald-200/90 hover:border-emerald-300',
      bgClass: 'bg-emerald-50/70 hover:bg-emerald-100/60',
      getCount: (biz) => biz.filter(b => 
        b.categories.some(c => c.toLowerCase().includes('market') || c.toLowerCase().includes('grocery') || c.toLowerCase().includes('farm') || c.toLowerCase().includes('butcher'))
      ).length,
      filterAction: { type: 'search', value: 'Market' }
    },
    {
      id: 'brazilian',
      nameEn: 'Brazilian Spots',
      namePt: 'Comunidade Brasileira',
      icon: Globe2,
      iconBg: 'bg-emerald-600 text-amber-300',
      iconColor: 'text-emerald-800',
      borderClass: 'border-emerald-300/90 hover:border-emerald-400',
      bgClass: 'bg-emerald-50/70 hover:bg-emerald-100/70',
      getCount: (biz) => biz.filter(b => 
        b.categories.some(c => c.toLowerCase().includes('brazilian')) ||
        (b.cuisines && b.cuisines.some(c => c.toLowerCase().includes('brazilian'))) ||
        b.languagesSpoken.some(l => l.toLowerCase().includes('português'))
      ).length,
      filterAction: { type: 'brazilian' }
    },
    {
      id: 'trades',
      nameEn: 'Trades & Services',
      namePt: 'Serviços & Obras',
      icon: Wrench,
      iconBg: 'bg-indigo-600 text-white',
      iconColor: 'text-indigo-700',
      borderClass: 'border-indigo-200/90 hover:border-indigo-300',
      bgClass: 'bg-indigo-50/70 hover:bg-indigo-100/60',
      getCount: (biz) => biz.filter(b => 
        b.categories.some(c => ['Home & Repair', 'Cleaning', 'Plumber', 'Landscaping', 'Automotive & Marine', 'Services'].includes(c))
      ).length,
      filterAction: { type: 'search', value: 'Services' }
    },
    {
      id: 'outdoors',
      nameEn: 'Tours & Outdoors',
      namePt: 'Passeios & Lazer',
      icon: Compass,
      iconBg: 'bg-sky-600 text-white',
      iconColor: 'text-sky-700',
      borderClass: 'border-sky-200/90 hover:border-sky-300',
      bgClass: 'bg-sky-50/70 hover:bg-sky-100/60',
      getCount: (biz) => biz.filter(b => 
        b.categories.some(c => ['Recreation & Outdoors', 'Bicycle', 'Tours', 'Ferry', 'Beaches', 'Parks'].includes(c)) ||
        b.town === 'chappaquiddick'
      ).length,
      filterAction: { type: 'search', value: 'Outdoors' }
    },
    {
      id: 'open-now',
      nameEn: 'Open Now',
      namePt: 'Aberto Agora',
      icon: Clock,
      iconBg: 'bg-emerald-500 text-white',
      iconColor: 'text-emerald-700',
      borderClass: 'border-emerald-300 hover:border-emerald-400',
      bgClass: 'bg-emerald-50/80 hover:bg-emerald-100',
      getCount: (biz, lang) => biz.filter(b => 
        getBusinessStatus(b, lang).status === 'open'
      ).length,
      filterAction: { type: 'openNow' }
    }
  ];

  // Handler for Town click
  const handleTownClick = (townId: TownId) => {
    if (expandedTownId === townId) {
      // Toggle collapse if already open (desclicar)
      setExpandedTownId(null);
      updateFilter({ town: 'all' });
    } else {
      // Expand options for this town
      setExpandedTownId(townId);
      updateFilter({ town: townId });
    }
  };

  // Handler for Category inside Town Fan-out
  const handleCategoryChoice = (opt: TownCategoryOption) => {
    if (!expandedTownId) return;

    if (opt.filterAction.type === 'brazilian') {
      updateFilter({
        town: expandedTownId,
        searchQuery: language === 'PT' ? 'Brasileiro' : 'Brazilian',
        cuisine: 'Brazilian',
        language: 'Português',
        category: 'all',
        onlyOpenNow: false
      });
    } else if (opt.filterAction.type === 'openNow') {
      updateFilter({
        town: expandedTownId,
        searchQuery: '',
        category: 'all',
        onlyOpenNow: true
      });
    } else if (opt.filterAction.type === 'search' && opt.filterAction.value) {
      updateFilter({
        town: expandedTownId,
        searchQuery: opt.filterAction.value,
        category: 'all',
        onlyOpenNow: false
      });
    } else {
      updateFilter({
        town: expandedTownId,
        searchQuery: '',
        category: 'all',
        onlyOpenNow: false
      });
    }

    setActiveTab('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // View All in Town action
  const handleViewAllInTown = () => {
    if (!expandedTownId) return;
    selectTown(expandedTownId);
  };

  return (
    <div className="space-y-3" id="explore-towns-section">
      {/* Section Header */}
      <div className="flex items-center justify-between px-1">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#0284C7]" />
            <span>{t.exploreMV}</span>
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            {language === 'PT' 
              ? 'Clique em uma cidade para abrir o leque de categorias locais' 
              : 'Tap a town to expand local categories & options'}
          </p>
        </div>

        {filterState.town !== 'all' && (
          <button
            type="button"
            onClick={() => {
              setExpandedTownId(null);
              selectTown('all');
            }}
            id="town-filter-clear-btn"
            className="text-xs font-semibold text-[#0284C7] hover:underline"
          >
            {t.allTowns}
          </button>
        )}
      </div>

      {/* Grid of Towns */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
        {TOWNS.filter(t => !t.isSubRegion).map((town) => {
          const isSelected = expandedTownId === town.id;
          const townName = language === 'PT' ? town.namePt : town.name;
          const count = publicBusinesses.filter(b => b.town === town.id).length;

          return (
            <button
              key={town.id}
              id={`town-chip-${town.id}`}
              type="button"
              onClick={() => handleTownClick(town.id)}
              className={`group relative overflow-hidden rounded-2xl text-left border transition-all duration-300 flex flex-col justify-between ${
                hasSelectedTown
                  ? 'h-12 sm:h-13 p-2 sm:px-2.5'
                  : 'h-24 p-3'
              } ${
                isSelected
                  ? 'border-[#0284C7] bg-[#0284C7] text-white shadow-md ring-2 ring-sky-200/80 -translate-y-0.5'
                  : 'border-slate-200/90 bg-white hover:border-slate-300 hover:shadow-xs text-slate-800'
              }`}
            >
              <div
                className={`absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500 pointer-events-none ${
                  hasSelectedTown ? 'opacity-10' : 'opacity-20'
                }`}
                style={{ backgroundImage: `url(${town.image})` }}
              />

              {/* Only show top spots count when full size */}
              {!hasSelectedTown && (
                <div className="relative z-10 flex items-start justify-between w-full">
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${isSelected ? 'text-sky-100' : 'text-slate-400'}`}>
                    {count} {language === 'PT' ? 'locais' : 'spots'}
                  </span>
                  <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white shadow-xs animate-pulse' : 'bg-slate-300'}`} />
                </div>
              )}

              {/* Town Name & Chevron - Becomes small when clicked, returns to original size when unclicked */}
              <div className={`relative z-10 flex items-center justify-between w-full ${hasSelectedTown ? 'h-full' : ''}`}>
                <div className={`line-clamp-1 transition-all duration-300 ${
                  hasSelectedTown
                    ? 'text-xs font-bold leading-tight'
                    : 'text-sm font-extrabold'
                } ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                  {townName}
                </div>
                {isSelected ? (
                  <ChevronUp className={`${hasSelectedTown ? 'w-3.5 h-3.5' : 'w-4 h-4'} text-white shrink-0 ml-1`} />
                ) : (
                  <ChevronDown className={`${hasSelectedTown ? 'w-3.5 h-3.5' : 'w-4 h-4'} text-slate-400 group-hover:text-slate-600 shrink-0 ml-1`} />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Chappaquiddick ecosystem callout chip */}
      {(() => {
        const chappy = TOWNS.find(t => t.id === 'chappaquiddick');
        if (!chappy) return null;
        const isSelected = expandedTownId === 'chappaquiddick';
        const count = publicBusinesses.filter(b => b.town === 'chappaquiddick').length;

        return (
          <div className="pt-0.5">
            <button
              type="button"
              onClick={() => handleTownClick('chappaquiddick')}
              id="town-chip-chappaquiddick"
              className={`w-full rounded-2xl border text-left flex items-center justify-between transition-all duration-300 ${
                hasSelectedTown ? 'py-1.5 px-3 text-xs' : 'py-2.5 px-3.5 text-xs'
              } ${
                isSelected
                  ? 'bg-sky-50 border-[#0284C7] text-[#0284C7] font-semibold ring-2 ring-sky-200'
                  : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={`p-1 rounded-lg ${isSelected ? 'bg-sky-200 text-[#0284C7]' : 'bg-sky-100 text-sky-700'}`}>
                  <Anchor className={`${hasSelectedTown ? 'w-3.5 h-3.5' : 'w-4 h-4'} shrink-0`} />
                </span>
                <div>
                  <span className={`transition-all duration-300 ${hasSelectedTown ? 'text-xs font-bold' : 'text-sm font-extrabold'} text-slate-900`}>
                    Chappaquiddick (Chapi)
                  </span>
                  {!hasSelectedTown && (
                    <span className="text-slate-500 font-medium ml-1.5 hidden sm:inline text-xs">
                      — {language === 'PT' ? chappy.shortDescPt : chappy.shortDesc}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                  {count} {language === 'PT' ? 'locais' : 'spots'}
                </span>
                {isSelected ? (
                  <ChevronUp className={`${hasSelectedTown ? 'w-3.5 h-3.5' : 'w-4 h-4'} text-[#0284C7]`} />
                ) : (
                  <ChevronDown className={`${hasSelectedTown ? 'w-3.5 h-3.5' : 'w-4 h-4'} text-slate-400`} />
                )}
              </div>
            </button>
          </div>
        );
      })()}

      {/* LEQUE DE OPÇÕES INTERATIVO (Expanded Category Fan-out for the clicked town) */}
      {selectedTownObj && (
        <div 
          className="p-4 sm:p-5 rounded-3xl bg-white border-2 border-sky-200 shadow-lg space-y-4 animate-in fade-in slide-in-from-top-2 duration-200"
          id="town-category-fanout-container"
        >
          {/* Fan-out Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div 
                className="w-12 h-12 rounded-2xl bg-cover bg-center border border-slate-200 shrink-0 shadow-xs"
                style={{ backgroundImage: `url(${selectedTownObj.image})` }}
              />
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base sm:text-lg font-black text-slate-900">
                    {language === 'PT' ? selectedTownObj.namePt : selectedTownObj.name}
                  </h3>
                  <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-sky-100 text-[#0284C7]">
                    {currentTownBusinesses.length} {language === 'PT' ? 'locais cadastrados' : 'verified spots'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  {language === 'PT' 
                    ? `Escolha abaixo o que você deseja em ${selectedTownObj.namePt}:` 
                    : `Tap a category to explore in ${selectedTownObj.name}:`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleViewAllInTown}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0284C7] hover:bg-sky-700 text-white text-xs font-bold shadow-xs transition-colors"
              >
                <span>{language === 'PT' ? `Ver Tudo em ${selectedTownObj.namePt}` : `View All in ${selectedTownObj.name}`}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setExpandedTownId(null);
                  updateFilter({ town: 'all' });
                }}
                className="p-2 rounded-xl border border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50"
                title={language === 'PT' ? 'Fechar leque' : 'Close options'}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive Category Icons Fan-Out Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            {categoryOptions.map((opt) => {
              const Icon = opt.icon;
              const count = opt.getCount(currentTownBusinesses, language);
              const name = language === 'PT' ? opt.namePt : opt.nameEn;

              return (
                <button
                  key={opt.id}
                  type="button"
                  id={`town-fanout-${opt.id}`}
                  onClick={() => handleCategoryChoice(opt)}
                  className={`p-3 rounded-2xl border ${opt.borderClass} ${opt.bgClass} transition-all duration-150 hover:shadow-sm active:scale-95 text-left flex items-center justify-between group`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`w-9 h-9 rounded-xl ${opt.iconBg} flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform`}>
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-extrabold text-xs text-slate-900 block truncate group-hover:text-[#0284C7] transition-colors">
                        {name}
                      </span>
                      <span className="text-[10px] font-semibold text-slate-500">
                        {count > 0 
                          ? `${count} ${language === 'PT' ? (count === 1 ? 'local' : 'locais') : (count === 1 ? 'spot' : 'spots')}` 
                          : (language === 'PT' ? 'Ver opções' : 'Explore')}
                      </span>
                    </div>
                  </div>

                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0284C7] group-hover:translate-x-0.5 transition-all shrink-0 ml-1" />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

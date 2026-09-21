import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Utensils, 
  ShoppingBag, 
  Coffee, 
  Wrench, 
  Pizza, 
  Clock, 
  Car, 
  Sparkles, 
  Anchor, 
  Globe2,
  Scissors,
  Store,
  Apple,
  Fish,
  Wheat,
  Trees,
  CheckCircle2,
  ArrowRight,
  Bike
} from 'lucide-react';
import { TownId } from '../types';

interface CompactCategoryItem {
  id: string;
  labelEn: string;
  labelPt: string;
  badgeEn?: string;
  badgePt?: string;
  badgeColor?: string;
  icon: React.ComponentType<{ className?: string }>;
  colorClass: string;
  iconBg: string;
  action: {
    type: 'search' | 'category' | 'town' | 'openNow' | 'brazilian' | 'rentals';
    value?: string;
  };
}

type TabType = 'popular' | 'fresh' | 'services';

export const IFoodCategoryBar: React.FC = () => {
  const { 
    language, 
    updateFilter, 
    quickSearch, 
    selectTown,
    setActiveTab,
    filterState 
  } = useApp();

  const [activeTab, setActiveSubTab] = useState<TabType>('popular');

  // 1. POPULAR Items (High frequency island requests)
  const popularItems: CompactCategoryItem[] = [
    {
      id: 'restaurants',
      labelEn: 'Restaurants',
      labelPt: 'Restaurantes',
      badgeEn: 'Top',
      badgePt: 'Top',
      badgeColor: 'bg-rose-500 text-white',
      icon: Utensils,
      colorClass: 'border-rose-200 bg-rose-50/60 hover:bg-rose-100/70 text-rose-950',
      iconBg: 'bg-rose-500 text-white',
      action: { type: 'category', value: 'Food & Drink' }
    },
    {
      id: 'brazilian',
      labelEn: 'Brazilian Spots',
      labelPt: 'Comida Brasileira',
      badgeEn: '🇧🇷 BR',
      badgePt: '🇧🇷 BR',
      badgeColor: 'bg-emerald-600 text-amber-300 font-black',
      icon: Globe2,
      colorClass: 'border-emerald-200 bg-emerald-50/60 hover:bg-emerald-100/70 text-emerald-950',
      iconBg: 'bg-emerald-600 text-white',
      action: { type: 'brazilian' }
    },
    {
      id: 'bike-rentals',
      labelEn: 'Bike & Rentals',
      labelPt: 'Aluguel de Bikes',
      badgeEn: 'Popular',
      badgePt: 'Popular',
      badgeColor: 'bg-emerald-600 text-white',
      icon: Bike,
      colorClass: 'border-emerald-200 bg-emerald-50/60 hover:bg-emerald-100/70 text-emerald-950',
      iconBg: 'bg-emerald-600 text-white',
      action: { type: 'rentals' }
    },
    {
      id: 'cafes',
      labelEn: 'Coffee & Bakery',
      labelPt: 'Cafés & Doces',
      badgeEn: 'Warm',
      badgePt: 'Quente',
      badgeColor: 'bg-amber-600 text-white',
      icon: Coffee,
      colorClass: 'border-amber-200 bg-amber-50/60 hover:bg-amber-100/70 text-amber-950',
      iconBg: 'bg-amber-600 text-white',
      action: { type: 'search', value: 'Bakery' }
    },
    {
      id: 'pizza',
      labelEn: 'Pizza & Casual',
      labelPt: 'Pizzas & Lanches',
      icon: Pizza,
      colorClass: 'border-orange-200 bg-orange-50/60 hover:bg-orange-100/70 text-orange-950',
      iconBg: 'bg-orange-500 text-white',
      action: { type: 'search', value: 'Pizza' }
    },
    {
      id: 'open-now',
      labelEn: 'Open Now',
      labelPt: 'Aberto Agora',
      badgeEn: 'Live',
      badgePt: 'Agora',
      badgeColor: 'bg-emerald-500 text-white animate-pulse',
      icon: Clock,
      colorClass: 'border-emerald-300 bg-emerald-50/80 hover:bg-emerald-100 text-emerald-950',
      iconBg: 'bg-emerald-600 text-white',
      action: { type: 'openNow' }
    }
  ];

  // 2. FRESH & FARM Items (Markets, Farms, Seafood, Artisan Bakery)
  const freshItems: CompactCategoryItem[] = [
    {
      id: 'markets',
      labelEn: 'Markets & Grocery',
      labelPt: 'Mercados & Empórios',
      badgeEn: 'Fresh',
      badgePt: 'Frescos',
      badgeColor: 'bg-emerald-600 text-white',
      icon: ShoppingBag,
      colorClass: 'border-emerald-200 bg-emerald-50/60 hover:bg-emerald-100/70 text-emerald-950',
      iconBg: 'bg-emerald-600 text-white',
      action: { type: 'search', value: 'Grocery' }
    },
    {
      id: 'farms',
      labelEn: 'Island Farms',
      labelPt: 'Fazendas Locais',
      badgeEn: 'Organic',
      badgePt: 'Orgânicos',
      badgeColor: 'bg-lime-600 text-white',
      icon: Apple,
      colorClass: 'border-lime-200 bg-lime-50/60 hover:bg-lime-100/70 text-lime-950',
      iconBg: 'bg-lime-600 text-white',
      action: { type: 'search', value: 'Farm' }
    },
    {
      id: 'seafood',
      labelEn: 'Fresh Seafood',
      labelPt: 'Peixarias & Ostras',
      badgeEn: 'Daily Catch',
      badgePt: 'Fresco',
      badgeColor: 'bg-cyan-600 text-white',
      icon: Fish,
      colorClass: 'border-cyan-200 bg-cyan-50/60 hover:bg-cyan-100/70 text-cyan-950',
      iconBg: 'bg-cyan-600 text-white',
      action: { type: 'search', value: 'Seafood' }
    },
    {
      id: 'bakeries',
      labelEn: 'Artisan Bakery',
      labelPt: 'Padarias da Ilha',
      badgeEn: 'Oven',
      badgePt: 'Forno',
      badgeColor: 'bg-amber-600 text-white',
      icon: Wheat,
      colorClass: 'border-amber-200 bg-amber-50/60 hover:bg-amber-100/70 text-amber-950',
      iconBg: 'bg-amber-600 text-white',
      action: { type: 'search', value: 'Bakery' }
    },
    {
      id: 'organic',
      labelEn: 'Local Harvest',
      labelPt: 'Hortifrúti da Ilha',
      icon: Trees,
      colorClass: 'border-emerald-200 bg-emerald-50/60 hover:bg-emerald-100/70 text-emerald-950',
      iconBg: 'bg-emerald-700 text-white',
      action: { type: 'search', value: 'Market' }
    },
    {
      id: 'brazil-groceries',
      labelEn: 'Brazilian Market',
      labelPt: 'Mercado Brasileiro',
      badgeEn: '🇧🇷 BR',
      badgePt: '🇧🇷 BR',
      badgeColor: 'bg-amber-400 text-slate-900 font-bold',
      icon: Globe2,
      colorClass: 'border-amber-200 bg-amber-50/60 hover:bg-amber-100/70 text-amber-950',
      iconBg: 'bg-emerald-600 text-amber-300',
      action: { type: 'search', value: 'Casa do Brasil' }
    }
  ];

  // 3. SERVICES Items (Trades, Cleaning, Auto, Salon)
  const serviceItems: CompactCategoryItem[] = [
    {
      id: 'cleaning',
      labelEn: 'Cleaning & House',
      labelPt: 'Limpeza & Faxina',
      badgeEn: 'Top Pros',
      badgePt: 'Profissionais',
      badgeColor: 'bg-indigo-600 text-white',
      icon: Sparkles,
      colorClass: 'border-indigo-200 bg-indigo-50/60 hover:bg-indigo-100/70 text-indigo-950',
      iconBg: 'bg-indigo-600 text-white',
      action: { type: 'search', value: 'Cleaning' }
    },
    {
      id: 'trades',
      labelEn: 'Trades & Repair',
      labelPt: 'Obras & Reparos',
      icon: Wrench,
      colorClass: 'border-blue-200 bg-blue-50/60 hover:bg-blue-100/70 text-blue-950',
      iconBg: 'bg-blue-600 text-white',
      action: { type: 'category', value: 'Home & Trades' }
    },
    {
      id: 'auto-marine',
      labelEn: 'Auto & Marine',
      labelPt: 'Mecânica & Barcos',
      icon: Car,
      colorClass: 'border-sky-200 bg-sky-50/60 hover:bg-sky-100/70 text-sky-950',
      iconBg: 'bg-sky-600 text-white',
      action: { type: 'category', value: 'Automotive & Marine' }
    },
    {
      id: 'beauty',
      labelEn: 'Salon & Barbers',
      labelPt: 'Salão & Barbearia',
      icon: Scissors,
      colorClass: 'border-fuchsia-200 bg-fuchsia-50/60 hover:bg-fuchsia-100/70 text-fuchsia-950',
      iconBg: 'bg-fuchsia-600 text-white',
      action: { type: 'category', value: 'Beauty & Personal Care' }
    }
  ];

  const handleItemClick = (item: CompactCategoryItem) => {
    if (item.action.type === 'rentals') {
      setActiveTab('rentals');
    } else if (item.action.type === 'brazilian') {
      updateFilter({
        searchQuery: language === 'PT' ? 'Brasileiro' : 'Brazilian',
        cuisine: 'Brazilian',
        language: 'Português',
        category: 'all'
      });
      quickSearch('Brazilian');
    } else if (item.action.type === 'town' && item.action.value) {
      selectTown(item.action.value as TownId);
    } else if (item.action.type === 'openNow') {
      updateFilter({ onlyOpenNow: true, searchQuery: '', category: 'all' });
      quickSearch('Open now');
    } else if (item.action.type === 'category' && item.action.value) {
      updateFilter({ category: item.action.value, searchQuery: '' });
      quickSearch(item.action.value);
    } else if (item.action.type === 'search' && item.action.value) {
      quickSearch(item.action.value);
    }
  };

  const currentItems = activeTab === 'popular' 
    ? popularItems 
    : activeTab === 'fresh' 
      ? freshItems 
      : serviceItems;

  return (
    <div className="space-y-2 pt-1" id="quick-categories-segmented-container">
      {/* Segmented Controls: Popular | Fresh | Serviços (ZERO horizontal scrollbar!) */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 p-1 bg-slate-100/90 rounded-xl border border-slate-200/80 w-full sm:w-auto">
          <button
            type="button"
            id="tab-btn-popular"
            onClick={() => setActiveSubTab('popular')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'popular'
                ? 'bg-white text-slate-900 shadow-xs border border-slate-200/60'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <span>⭐</span>
            <span>{language === 'PT' ? 'Popular' : 'Popular'}</span>
          </button>

          <button
            type="button"
            id="tab-btn-fresh"
            onClick={() => setActiveSubTab('fresh')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'fresh'
                ? 'bg-white text-emerald-900 shadow-xs border border-emerald-200/80'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <span>🥬</span>
            <span>{language === 'PT' ? 'Fresh & Feiras' : 'Fresh & Farms'}</span>
          </button>

          <button
            type="button"
            id="tab-btn-services"
            onClick={() => setActiveSubTab('services')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'services'
                ? 'bg-white text-indigo-900 shadow-xs border border-indigo-200/80'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <span>🛠️</span>
            <span>{language === 'PT' ? 'Serviços' : 'Services'}</span>
          </button>
        </div>

        {/* View all text link */}
        <button
          type="button"
          onClick={() => setActiveTab('explore')}
          className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] hover:underline"
        >
          <span>{language === 'PT' ? 'Explorar tudo' : 'View all'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Compact Grid with Icons - ZERO horizontal scrolling! Fits cleanly on screen */}
      <div 
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 pt-0.5"
        id="quick-categories-grid"
      >
        {currentItems.map((item) => {
          const Icon = item.icon;
          const label = language === 'PT' ? item.labelPt : item.labelEn;
          const badge = language === 'PT' ? item.badgePt : item.badgeEn;

          return (
            <button
              key={item.id}
              type="button"
              id={`quick-cat-${item.id}`}
              onClick={() => handleItemClick(item)}
              className={`p-2.5 rounded-xl border ${item.colorClass} transition-all duration-150 hover:shadow-xs active:scale-95 text-left flex items-center gap-2.5 relative group overflow-hidden`}
            >
              <div className={`w-8 h-8 rounded-lg ${item.iconBg} flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform`}>
                <Icon className="w-4 h-4" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1">
                  <span className="font-bold text-xs truncate leading-tight block">
                    {label}
                  </span>
                </div>
                {badge && (
                  <span className={`inline-block text-[9px] font-extrabold uppercase tracking-wider px-1.5 py-0.2 rounded-md mt-0.5 ${item.badgeColor}`}>
                    {badge}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

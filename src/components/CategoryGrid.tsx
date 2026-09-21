import React from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/categories';
import { 
  Utensils, 
  Globe, 
  ShoppingBag, 
  Car, 
  Wrench, 
  Sparkles, 
  HeartPulse, 
  Briefcase, 
  Compass, 
  Music, 
  Ship, 
  Hotel, 
  Scale, 
  Layers
} from 'lucide-react';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Utensils,
  Globe,
  ShoppingBag,
  Car,
  Wrench,
  Sparkles,
  HeartPulse,
  Briefcase,
  Compass,
  Music,
  Ship,
  Hotel,
  Scale
};

interface CategoryTheme {
  gradient: string;
  iconBg: string;
  hoverBorder: string;
  hoverBg: string;
  shadow: string;
}

const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  'food-drink': {
    gradient: 'from-rose-500 to-orange-500',
    iconBg: 'bg-gradient-to-br from-rose-500 to-orange-500 text-white',
    hoverBorder: 'hover:border-rose-300',
    hoverBg: 'hover:bg-rose-50/30',
    shadow: 'shadow-xs shadow-rose-500/25'
  },
  'international-food': {
    gradient: 'from-emerald-600 to-teal-500',
    iconBg: 'bg-gradient-to-br from-emerald-600 via-teal-600 to-amber-500 text-white',
    hoverBorder: 'hover:border-emerald-300',
    hoverBg: 'hover:bg-emerald-50/30',
    shadow: 'shadow-xs shadow-emerald-500/25'
  },
  'shopping': {
    gradient: 'from-pink-500 to-rose-500',
    iconBg: 'bg-gradient-to-br from-pink-500 to-rose-500 text-white',
    hoverBorder: 'hover:border-pink-300',
    hoverBg: 'hover:bg-pink-50/30',
    shadow: 'shadow-xs shadow-pink-500/25'
  },
  'automotive': {
    gradient: 'from-sky-500 to-blue-600',
    iconBg: 'bg-gradient-to-br from-sky-500 to-blue-600 text-white',
    hoverBorder: 'hover:border-sky-300',
    hoverBg: 'hover:bg-sky-50/30',
    shadow: 'shadow-xs shadow-sky-500/25'
  },
  'home-repair': {
    gradient: 'from-amber-500 to-orange-500',
    iconBg: 'bg-gradient-to-br from-amber-500 to-orange-600 text-white',
    hoverBorder: 'hover:border-amber-300',
    hoverBg: 'hover:bg-amber-50/30',
    shadow: 'shadow-xs shadow-amber-500/25'
  },
  'beauty': {
    gradient: 'from-fuchsia-500 to-pink-600',
    iconBg: 'bg-gradient-to-br from-fuchsia-500 to-pink-600 text-white',
    hoverBorder: 'hover:border-fuchsia-300',
    hoverBg: 'hover:bg-fuchsia-50/30',
    shadow: 'shadow-xs shadow-fuchsia-500/25'
  },
  'health-wellness': {
    gradient: 'from-emerald-500 to-green-600',
    iconBg: 'bg-gradient-to-br from-emerald-500 to-green-600 text-white',
    hoverBorder: 'hover:border-emerald-300',
    hoverBg: 'hover:bg-emerald-50/30',
    shadow: 'shadow-xs shadow-emerald-500/25'
  },
  'services': {
    gradient: 'from-indigo-500 to-violet-600',
    iconBg: 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white',
    hoverBorder: 'hover:border-indigo-300',
    hoverBg: 'hover:bg-indigo-50/30',
    shadow: 'shadow-xs shadow-indigo-500/25'
  },
  'recreation': {
    gradient: 'from-teal-500 to-cyan-600',
    iconBg: 'bg-gradient-to-br from-teal-500 to-cyan-600 text-white',
    hoverBorder: 'hover:border-teal-300',
    hoverBg: 'hover:bg-teal-50/30',
    shadow: 'shadow-xs shadow-teal-500/25'
  },
  'entertainment': {
    gradient: 'from-violet-600 to-purple-600',
    iconBg: 'bg-gradient-to-br from-violet-600 to-purple-700 text-white',
    hoverBorder: 'hover:border-violet-300',
    hoverBg: 'hover:bg-violet-50/30',
    shadow: 'shadow-xs shadow-violet-500/25'
  },
  'transportation': {
    gradient: 'from-blue-600 to-indigo-600',
    iconBg: 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white',
    hoverBorder: 'hover:border-blue-300',
    hoverBg: 'hover:bg-blue-50/30',
    shadow: 'shadow-xs shadow-blue-500/25'
  },
  'accommodation': {
    gradient: 'from-amber-600 to-yellow-500',
    iconBg: 'bg-gradient-to-br from-amber-600 to-yellow-600 text-white',
    hoverBorder: 'hover:border-amber-300',
    hoverBg: 'hover:bg-amber-50/30',
    shadow: 'shadow-xs shadow-amber-500/25'
  },
  'professional': {
    gradient: 'from-slate-700 to-blue-800',
    iconBg: 'bg-gradient-to-br from-slate-700 to-sky-800 text-white',
    hoverBorder: 'hover:border-slate-400',
    hoverBg: 'hover:bg-slate-50/50',
    shadow: 'shadow-xs shadow-slate-500/25'
  }
};

const DEFAULT_THEME: CategoryTheme = {
  gradient: 'from-[#0284C7] to-sky-600',
  iconBg: 'bg-gradient-to-br from-[#0284C7] to-sky-600 text-white',
  hoverBorder: 'hover:border-sky-300',
  hoverBg: 'hover:bg-sky-50/30',
  shadow: 'shadow-xs shadow-sky-500/25'
};

interface CategoryGridProps {
  compact?: boolean;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ compact = false }) => {
  const { selectCategory, filterState, t, language, publicBusinesses } = useApp();

  return (
    <div className="space-y-3" id="explore-categories-section">
      <div className="flex items-center justify-between px-1">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-[#0284C7]" />
            <span>{t.exploreByCategory}</span>
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            {language === 'PT' 
              ? 'Toda a Ilha • Categorias e serviços em Martha’s Vineyard' 
              : 'Island-Wide • Categories and services across Martha’s Vineyard'}
          </p>
        </div>
        {filterState.category !== 'all' && (
          <button
            onClick={() => selectCategory('all')}
            id="category-filter-clear-btn"
            className="text-xs font-semibold text-[#0284C7] hover:underline"
          >
            {t.filterAll}
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-3">
        {CATEGORIES.map((cat) => {
          const Icon = iconMap[cat.icon] || Compass;
          const isSelected = filterState.category === cat.name;
          const categoryName = language === 'PT' ? cat.namePt : cat.name;
          const theme = CATEGORY_THEMES[cat.id] || DEFAULT_THEME;

          // Count matching businesses in directory
          const matchingCount = publicBusinesses.filter(b => 
            b.categories.some(c => cat.subcategories.includes(c) || c.toLowerCase().includes(cat.name.toLowerCase()))
          ).length;

          return (
            <button
              key={cat.id}
              id={`category-card-${cat.id}`}
              type="button"
              onClick={() => selectCategory(isSelected ? 'all' : cat.name)}
              className={`p-3 sm:p-3.5 rounded-2xl border text-left transition-all duration-200 group flex flex-col justify-between relative overflow-hidden active:scale-98 ${
                isSelected
                  ? 'bg-sky-50/95 border-[#0284C7] shadow-sm ring-2 ring-[#0284C7]/30 -translate-y-0.5'
                  : `bg-white border-slate-200/90 ${theme.hoverBorder} ${theme.hoverBg} hover:shadow-sm hover:-translate-y-0.5`
              } ${compact ? 'min-h-[92px]' : 'min-h-[108px]'}`}
            >
              <div className="flex items-center justify-between w-full">
                {/* Vivid colorful icon with glowing shadow & micro-interaction */}
                <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${theme.iconBg} ${theme.shadow} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-white stroke-[2.2]" />
                </div>

                {cat.id === 'international-food' && (
                  <span className="text-[9px] font-extrabold uppercase tracking-wider bg-emerald-600 text-amber-300 px-2 py-0.5 rounded-full shadow-2xs">
                    🇧🇷 BR & World
                  </span>
                )}
                {matchingCount > 0 && cat.id !== 'international-food' && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100/90 text-slate-600 border border-slate-200/80">
                    {matchingCount} {language === 'PT' ? (matchingCount === 1 ? 'local' : 'locais') : (matchingCount === 1 ? 'spot' : 'spots')}
                  </span>
                )}
              </div>

              <div className="mt-2.5">
                <div className="text-xs sm:text-sm font-black text-slate-900 line-clamp-1 group-hover:text-[#0284C7] transition-colors leading-snug">
                  {categoryName}
                </div>
                <div className="text-[10px] sm:text-[11px] font-medium text-slate-500 line-clamp-1 mt-0.5">
                  {cat.subcategories.slice(0, 3).join(', ')}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Search, X, Sparkles, TrendingUp } from 'lucide-react';
import { IFoodCategoryBar } from './IFoodCategoryBar';
import { getPopularSearches, recordSearch } from '../utils/searchTracker';

interface SearchBarProps {
  showSuggestions?: boolean;
  autoFocus?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ showSuggestions = true, autoFocus = false }) => {
  const { filterState, updateFilter, quickSearch, language, t } = useApp();
  const [localQuery, setLocalQuery] = useState(filterState.searchQuery);

  // Dynamically load top 5 popular searches on the island
  const popularSearches = useMemo(() => {
    return getPopularSearches(language).slice(0, 5);
  }, [language, filterState.searchQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (localQuery.trim()) {
      recordSearch(localQuery.trim(), language);
      quickSearch(localQuery.trim());
    }
  };

  const handleSelectPopular = (term: string) => {
    setLocalQuery(term);
    recordSearch(term, language);
    quickSearch(term);
  };

  const handleClear = () => {
    setLocalQuery('');
    updateFilter({ searchQuery: '' });
  };

  return (
    <div className="w-full space-y-4" id="home-search-container">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center shadow-sm rounded-2xl bg-white border border-slate-300/80 focus-within:border-[#0284C7] focus-within:ring-3 focus-within:ring-sky-100 transition-all overflow-hidden">
          <div className="pl-4 pr-2 text-slate-400">
            <Search className="w-5 h-5 text-slate-400" />
          </div>
          <input
            type="text"
            id="main-search-input"
            value={localQuery}
            autoFocus={autoFocus}
            onChange={(e) => {
              setLocalQuery(e.target.value);
              updateFilter({ searchQuery: e.target.value });
            }}
            placeholder={t.searchPlaceholder}
            className="w-full py-3.5 pr-10 text-sm sm:text-base font-medium text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
          />
          {localQuery && (
            <button
              type="button"
              onClick={handleClear}
              id="search-clear-btn"
              className="absolute right-3 p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </form>

      {showSuggestions && (
        <div className="space-y-4" id="search-suggestions-container">
          {/* iFood-Style Category Quick Action Buttons */}
          <IFoodCategoryBar />

          {/* Top 5 Dynamic Popular Searches */}
          <div className="space-y-1.5" id="search-quick-tags-container">
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 px-1">
              <div className="flex items-center gap-1.5 uppercase tracking-wider">
                <Sparkles className="w-3 h-3 text-amber-500" />
                <span>{t.searchExamplesTitle}</span>
              </div>
              <span className="text-[10px] font-bold text-[#0284C7] bg-sky-50 px-2 py-0.5 rounded-full border border-sky-100 flex items-center gap-1">
                <TrendingUp className="w-2.5 h-2.5" />
                <span>{language === 'PT' ? 'Top 5 na Ilha' : 'Top 5 on MV'}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              {popularSearches.map((example, idx) => {
                const isSelected = filterState.searchQuery.toLowerCase() === example.toLowerCase();
                return (
                  <button
                    key={example}
                    type="button"
                    id={`quick-search-${example.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => handleSelectPopular(example)}
                    className={`shrink-0 text-xs px-3 py-1.5 rounded-full border transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-slate-900 text-white border-slate-900 font-semibold shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200/90 hover:border-slate-400 hover:bg-slate-50 font-medium'
                    }`}
                  >
                    <span className="text-[10px] font-black text-slate-400">#{idx + 1}</span>
                    <span>{example}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


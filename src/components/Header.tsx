import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  PlusCircle, 
  ShieldAlert, 
  Heart, 
  Languages, 
  ChevronDown, 
  Check,
  Compass
} from 'lucide-react';
import { Language } from '../types';

interface LanguageOption {
  code: Language;
  label: string;
  nativeLabel: string;
  flag: string;
  note?: string;
}

const LANGUAGE_OPTIONS: LanguageOption[] = [
  { 
    code: 'EN', 
    label: 'English', 
    nativeLabel: 'English', 
    flag: '🇺🇸', 
    note: 'Standard / Default' 
  },
  { 
    code: 'PT', 
    label: 'Portuguese', 
    nativeLabel: 'Português', 
    flag: '🇧🇷', 
    note: 'Comunidade Local MV' 
  },
  { 
    code: 'ES', 
    label: 'Spanish', 
    nativeLabel: 'Español', 
    flag: '🇪🇸', 
    note: 'Comunidad Hispana' 
  },
  { 
    code: 'FR', 
    label: 'French', 
    nativeLabel: 'Français', 
    flag: '🇫🇷' 
  },
  { 
    code: 'DE', 
    label: 'German', 
    nativeLabel: 'Deutsch', 
    flag: '🇩🇪' 
  },
  { 
    code: 'IT', 
    label: 'Italian', 
    nativeLabel: 'Italiano', 
    flag: '🇮🇹' 
  },
];

export const Header: React.FC = () => {
  const { 
    language, 
    setLanguage, 
    t, 
    activeTab,
    setActiveTab, 
    favorites,
    pendingCount,
    userRole 
  } = useApp();

  const [isLangOpen, setIsLangOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        langDropdownRef.current && 
        !langDropdownRef.current.contains(event.target as Node)
      ) {
        setIsLangOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const currentLangOption = LANGUAGE_OPTIONS.find(l => l.code === language) || LANGUAGE_OPTIONS[0];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-all shadow-xs" id="app-main-header">
      <div className="max-w-5xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-3">
        {/* Brand & Tagline */}
        <div 
          onClick={() => setActiveTab('home')}
          className="cursor-pointer group flex-1 min-w-0"
          id="brand-header-button"
        >
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap sm:flex-nowrap">
            <span className="text-lg sm:text-2xl font-black tracking-tight text-[#0F172A] font-['Plus_Jakarta_Sans'] group-hover:text-[#0284C7] transition-colors leading-none">
              MV LOCALS
            </span>
            <span className="inline-flex items-center text-[9px] sm:text-[10px] uppercase font-extrabold tracking-wider bg-sky-100 text-[#0284C7] px-2 py-0.5 rounded-full border border-sky-200/80">
              Martha’s Vineyard
            </span>
          </div>
          <p className="text-[11px] sm:text-xs text-slate-500 font-medium tracking-tight mt-0.5 sm:mt-1 truncate leading-snug">
            {t.tagline}
          </p>
        </div>

        {/* Right Actions Bar */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Favorites Heart Button (Header Top Right) */}
          <button
            type="button"
            onClick={() => setActiveTab('favorites')}
            id="header-favorites-btn"
            className={`relative p-2 sm:px-2.5 sm:py-1.5 rounded-full border transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'favorites'
                ? 'bg-rose-50 border-rose-300 text-rose-600 shadow-2xs'
                : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-600 hover:text-rose-500'
            }`}
            title={t.favoritesTitle}
            aria-label={t.navFavorites}
          >
            <Heart 
              className={`w-4 h-4 transition-transform active:scale-90 ${
                favorites.length > 0 ? 'text-rose-500 fill-rose-500' : 'text-slate-500'
              }`} 
            />
            {favorites.length > 0 && (
              <span className="bg-rose-500 text-white font-extrabold text-[10px] min-w-4 h-4 px-1 rounded-full flex items-center justify-center leading-none">
                {favorites.length}
              </span>
            )}
            <span className="hidden md:inline text-xs font-semibold text-slate-700">
              {t.navFavorites}
            </span>
          </button>

          {/* Multi-Language Droplist Selector */}
          <div className="relative" ref={langDropdownRef}>
            <button
              type="button"
              id="header-language-dropdown-btn"
              onClick={() => setIsLangOpen(!isLangOpen)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border transition-all cursor-pointer ${
                isLangOpen
                  ? 'bg-slate-100 border-[#0284C7] ring-2 ring-sky-100 text-[#0284C7]'
                  : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
              }`}
              title={language === 'PT' ? 'Selecionar Idioma' : 'Select Language'}
              aria-expanded={isLangOpen}
            >
              {/* International multi-language icon */}
              <Languages className="w-4 h-4 text-[#0284C7] shrink-0" />
              <span className="text-xs font-black tracking-wide">
                {currentLangOption.flag} {currentLangOption.code}
              </span>
              <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isLangOpen ? 'rotate-180 text-[#0284C7]' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {isLangOpen && (
              <div 
                className="absolute right-0 mt-2 w-56 sm:w-64 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95 duration-150"
                id="language-dropdown-menu"
              >
                <div className="px-3.5 py-2 border-b border-slate-100 mb-1">
                  <div className="flex items-center gap-2">
                    <Languages className="w-4 h-4 text-[#0284C7]" />
                    <span className="text-xs font-black text-slate-900">
                      {language === 'PT' ? 'Escolha seu Idioma' : 'Select Language'}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 font-medium mt-0.5">
                    {language === 'PT' ? 'Martha’s Vineyard acolhe todas as nações' : 'Welcoming island visitors & locals'}
                  </p>
                </div>

                <div className="max-h-72 overflow-y-auto px-1 space-y-0.5">
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const isSelected = language === opt.code;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        id={`select-lang-${opt.code.toLowerCase()}`}
                        onClick={() => {
                          setLanguage(opt.code);
                          setIsLangOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-sky-50 text-[#0284C7] font-extrabold'
                            : 'hover:bg-slate-50 text-slate-700 hover:text-slate-900 font-medium'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="text-base leading-none">{opt.flag}</span>
                          <div className="text-left">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-slate-900">{opt.nativeLabel}</span>
                              <span className="text-[10px] text-slate-400 font-normal">({opt.code})</span>
                            </div>
                            {opt.note && (
                              <div className="text-[10px] text-slate-500 font-medium">
                                {opt.note}
                              </div>
                            )}
                          </div>
                        </div>

                        {isSelected && (
                          <Check className="w-4 h-4 text-[#0284C7] stroke-[3px]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Quick Add Business (desktop & tablet) */}
          <button
            type="button"
            onClick={() => setActiveTab('add-business')}
            id="header-add-business-btn"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-1.5 rounded-full transition-all shadow-xs cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5 text-sky-400" />
            <span>{t.navAddBusiness}</span>
          </button>

          {/* Admin badge if pending submissions or role is admin */}
          {(pendingCount > 0 || userRole === 'admin') && (
            <button
              type="button"
              onClick={() => setActiveTab('admin')}
              id="header-admin-badge"
              className="relative flex items-center gap-1 text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-300 hover:bg-amber-100 px-2.5 py-1.5 rounded-full transition-colors cursor-pointer"
              title="Admin Console"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
              <span className="hidden md:inline">{t.navAdmin}</span>
              {pendingCount > 0 && (
                <span className="inline-flex items-center justify-center bg-amber-600 text-white rounded-full h-4 w-4 text-[10px] font-bold">
                  {pendingCount}
                </span>
              )}
            </button>
          )}

        </div>
      </div>
    </header>
  );
};

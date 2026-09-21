import React from 'react';
import { useApp } from '../context/AppContext';
import { SearchBar } from './SearchBar';
import { CategoryGrid } from './CategoryGrid';
import { PopularRentalsSection } from './PopularRentalsSection';
import { LocalServicesSection } from './LocalServicesSection';
import { BusinessCard } from './BusinessCard';
import { getBusinessStatus } from '../utils/statusHelper';
import { 
  Sparkles, 
  Clock, 
  ArrowRight, 
  Building2, 
  Compass, 
  Anchor,
  MapPin,
  Car,
  Navigation
} from 'lucide-react';

export const HomeView: React.FC = () => {
  const { publicBusinesses, setActiveTab, t, language } = useApp();

  // Featured businesses
  const featuredBusinesses = publicBusinesses.filter(b => b.featured).slice(0, 4);

  // Open Now businesses
  const openNowBusinesses = publicBusinesses.filter(b => {
    const s = getBusinessStatus(b, language);
    return s.status === 'open';
  }).slice(0, 4);

  return (
    <div className="pb-24 space-y-8 max-w-5xl mx-auto px-4 sm:px-6" id="home-view-container">
      {/* Hero Welcome Header */}
      <section className="pt-3 sm:pt-6 space-y-4" id="home-hero-section">
        <div className="space-y-1.5 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#0284C7] bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
            <Anchor className="w-3.5 h-3.5" />
            <span>Martha’s Vineyard • Massachusetts</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight font-['Plus_Jakarta_Sans']">
            MV LOCALS
          </h1>

          <p className="text-sm sm:text-lg font-medium text-slate-600 max-w-xl">
            {t.tagline}
          </p>
        </div>

        {/* Prominent Search Bar with popular search prompt suggestions */}
        <SearchBar showSuggestions={true} />
      </section>

      {/* 🚗 MV GO — Local Ride-Hailing & Transportation Feature Card */}
      <div
        id="home-mv-go-feature-card"
        onClick={() => setActiveTab('mv-go')}
        className="cursor-pointer relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#0369A1] to-[#0284C7] rounded-3xl p-5 sm:p-6 text-white shadow-md border border-slate-800 hover:shadow-lg transition-all duration-300 group"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform shadow-xs">
              <Car className="w-6 h-6 sm:w-7 sm:h-7 text-sky-200 stroke-[2.2]" />
            </div>

            <div className="space-y-0.5 sm:space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-black tracking-tight flex items-center gap-1.5">
                  <span>🚗 MV GO</span>
                </span>
                <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-full bg-sky-400/30 text-sky-100 border border-sky-300/30">
                  {language === 'PT' ? 'Novo' : 'New'}
                </span>
                <span className="text-[10px] font-bold text-sky-200 hidden sm:inline">
                  • Martha’s Vineyard
                </span>
              </div>

              <div className="text-sm sm:text-base font-extrabold text-white">
                {language === 'PT' ? 'Pedir corrida' : 'Get a ride'}
              </div>

              <p className="text-xs text-sky-100/90 font-medium">
                {language === 'PT'
                  ? 'Sua corrida local em Martha’s Vineyard • Viajar agora ou agendar'
                  : 'Your local ride on Martha’s Vineyard • Ride now or schedule'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-white/15">
            <div className="text-[11px] font-semibold text-sky-200 hidden md:block text-right">
              <div>Standard • SUV • Luxo • Van • Moto</div>
              <div className="text-[10px] text-emerald-300">100% local drivers</div>
            </div>

            <button
              type="button"
              className="bg-white text-slate-900 group-hover:bg-sky-50 font-black text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-xs inline-flex items-center gap-2 shrink-0 transition-transform group-hover:translate-x-0.5"
            >
              <span>{language === 'PT' ? 'Abrir MV GO' : 'Open MV GO'}</span>
              <ArrowRight className="w-4 h-4 text-[#0284C7]" />
            </button>
          </div>
        </div>
      </div>

      {/* Island-Wide Generic Categories */}
      <CategoryGrid />

      {/* 🚲 POPULAR ON MV: BIKE, CAR & MOPED RENTALS */}
      <PopularRentalsSection />

      {/* 🛡️ FOR ISLAND RESIDENTS & LOCALS: FULLY INSURED TRADES & ESSENTIALS */}
      <LocalServicesSection />

      {/* Quick invitation to Explore by Town (available in bottom nav) */}
      <div 
        onClick={() => setActiveTab('explore')}
        id="home-explore-by-town-banner"
        className="cursor-pointer bg-gradient-to-r from-sky-50/80 via-white to-blue-50/70 border border-sky-200/80 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3 hover:border-sky-300 hover:shadow-xs transition-all group"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#0284C7] to-sky-600 text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
            <Compass className="w-5 h-5 text-white stroke-[2.2]" />
          </div>
          <div>
            <div className="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
              <span>{language === 'PT' ? 'Explorar Martha’s Vineyard por Cidade' : 'Explore Martha’s Vineyard by Town'}</span>
              <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 border border-sky-200/80">
                {language === 'PT' ? 'Aba Explorar' : 'Explore Tab'}
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-500 font-medium line-clamp-1 mt-0.5">
              {language === 'PT' 
                ? 'Edgartown, Oak Bluffs, Vineyard Haven, West Tisbury, Chilmark & Aquinnah' 
                : 'Edgartown, Oak Bluffs, Vineyard Haven, West Tisbury, Chilmark & Aquinnah'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-bold text-[#0284C7] shrink-0 group-hover:translate-x-0.5 transition-transform">
          <span className="hidden sm:inline">{language === 'PT' ? 'Ir para Explorar' : 'Go to Explore'}</span>
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>

      {/* Featured Local Spots */}
      {featuredBusinesses.length > 0 && (
        <section className="space-y-3" id="home-featured-spots-section">
          <div className="flex items-center justify-between px-1">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>{t.featuredBusinesses}</span>
              </h2>
              <p className="text-xs text-slate-500">
                Hand-picked authentic dining, services, and island favorites.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('explore')}
              id="view-all-featured-btn"
              className="text-xs font-bold text-[#0284C7] hover:text-[#0369A1] flex items-center gap-1 shrink-0"
            >
              <span>{t.navExplore}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredBusinesses.map(biz => (
              <BusinessCard key={biz.id} business={biz} />
            ))}
          </div>
        </section>
      )}

      {/* 4. Open Now on the Island */}
      {openNowBusinesses.length > 0 && (
        <section className="space-y-3" id="home-open-now-section">
          <div className="flex items-center justify-between px-1">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-emerald-600" />
                <span>{t.openNowSpots}</span>
              </h2>
              <p className="text-xs text-slate-500">
                Places currently open on Martha’s Vineyard right now.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('explore')}
              id="view-all-open-now-btn"
              className="text-xs font-bold text-[#0284C7] hover:text-[#0369A1] flex items-center gap-1 shrink-0"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {openNowBusinesses.map(biz => (
              <BusinessCard key={biz.id} business={biz} />
            ))}
          </div>
        </section>
      )}

      {/* 5. Business Onboarding Callout Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden" id="home-onboarding-cta">
        <div className="relative z-10 max-w-xl space-y-3">
          <span className="text-[11px] font-bold uppercase tracking-widest text-sky-400 bg-white/10 px-3 py-1 rounded-full border border-white/10">
            For Vineyard Business Owners
          </span>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
            {t.addBusinessPitch1}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {t.addBusinessPitch2}
          </p>
          <div className="pt-2">
            <button
              onClick={() => setActiveTab('add-business')}
              id="home-cta-add-business-btn"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold transition-all shadow-md active:scale-95"
            >
              <Building2 className="w-4 h-4" />
              <span>{t.navAddBusiness}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

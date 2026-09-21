import React from 'react';
import { useApp } from '../context/AppContext';
import { BusinessCard } from './BusinessCard';
import { Heart, Compass, ArrowRight } from 'lucide-react';

export const FavoritesView: React.FC = () => {
  const { favorites, publicBusinesses, setActiveTab, t } = useApp();

  const favoriteBusinesses = publicBusinesses.filter(b => favorites.includes(b.id));

  return (
    <div className="pb-24 max-w-5xl mx-auto px-4 sm:px-6 space-y-6" id="favorites-page-view">
      {/* Header */}
      <div className="pt-2 space-y-1">
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
          <span>{t.favoritesTitle}</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          {t.favoritesSubtitle}
        </p>
      </div>

      {favoriteBusinesses.length > 0 ? (
        <div className="space-y-4">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            {favoriteBusinesses.length} {favoriteBusinesses.length === 1 ? 'saved business' : 'saved businesses'}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" id="favorites-grid">
            {favoriteBusinesses.map((biz) => (
              <BusinessCard key={biz.id} business={biz} />
            ))}
          </div>
        </div>
      ) : (
        <div className="py-16 text-center space-y-4 bg-white rounded-3xl border border-slate-200 p-8 shadow-xs">
          <div className="w-14 h-14 rounded-full bg-rose-50 text-rose-400 mx-auto flex items-center justify-center">
            <Heart className="w-7 h-7 stroke-[1.5]" />
          </div>
          <div className="space-y-1 max-w-sm mx-auto">
            <h3 className="text-base font-bold text-slate-900">
              {t.noFavoritesYet}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              {t.noFavoritesDesc}
            </p>
          </div>
          <button
            type="button"
            id="favorites-start-exploring-btn"
            onClick={() => setActiveTab('explore')}
            className="inline-flex items-center gap-2 text-xs font-bold px-5 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-xs"
          >
            <Compass className="w-4 h-4 text-sky-400" />
            <span>{t.exploreSpots}</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </button>
        </div>
      )}
    </div>
  );
};

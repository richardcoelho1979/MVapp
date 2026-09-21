import React from 'react';
import { Business } from '../types';
import { useApp } from '../context/AppContext';
import { TOWNS } from '../data/towns';
import { getBusinessStatus } from '../utils/statusHelper';
import { Heart, MapPin, Globe2, ShieldCheck } from 'lucide-react';

interface BusinessCardProps {
  business: Business;
}

export const BusinessCard: React.FC<BusinessCardProps> = ({ business }) => {
  const { isFavorite, toggleFavorite, selectBusiness, language, t } = useApp();
  const favorite = isFavorite(business.id);
  const status = getBusinessStatus(business, language);

  const townObj = TOWNS.find(t => t.id === business.town);
  const townName = townObj ? (language === 'PT' ? townObj.namePt : townObj.name) : business.town;
  const descriptionText = language === 'PT' && business.descriptionPt ? business.descriptionPt : business.description;

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(business.id);
  };

  return (
    <article
      id={`business-card-${business.id}`}
      onClick={() => selectBusiness(business.id)}
      className="group cursor-pointer bg-white rounded-2xl border border-slate-200/85 hover:border-slate-300 hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
    >
      {/* Cover Image Container */}
      <div className="relative h-44 sm:h-48 w-full bg-slate-100 overflow-hidden">
        <img
          src={business.coverImage}
          alt={business.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />

        {/* Gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />

        {/* Badges Top Left & Right */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 flex-wrap">
          {/* Status Indicator */}
          <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border shadow-xs backdrop-blur-xs ${status.badgeClass}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${status.dotClass}`} />
            <span>{status.label}</span>
          </span>

          {/* Fully Insured Badge on Cover */}
          {business.isInsured && (
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-white bg-emerald-700/90 backdrop-blur-xs px-2 py-0.5 rounded-full border border-emerald-500/50 shadow-xs">
              <ShieldCheck className="w-3 h-3 text-emerald-200" />
              <span>{language === 'PT' ? 'Segurado' : 'Insured'}</span>
            </span>
          )}

          {/* Demo Badge */}
          {business.isDemoData && (
            <span className="text-[10px] font-bold uppercase tracking-wider bg-black/60 text-white/90 px-2 py-0.5 rounded-full backdrop-blur-xs border border-white/20">
              Demo
            </span>
          )}
        </div>

        {/* Favorite Heart Button */}
        <button
          type="button"
          id={`fav-btn-${business.id}`}
          onClick={handleFavoriteClick}
          className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/90 backdrop-blur-xs hover:bg-white text-slate-700 hover:text-rose-600 transition-all shadow-xs active:scale-90"
          title={favorite ? t.saved : t.save}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              favorite ? 'text-rose-500 fill-rose-500' : 'text-slate-700'
            }`}
          />
        </button>

        {/* Town & Distance in bottom left of image */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs">
          <span className="inline-flex items-center gap-1 font-semibold drop-shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span>{townName}</span>
          </span>
          {business.distancePlaceholder && (
            <span className="text-[11px] font-medium text-white/90 drop-shadow-sm">
              {business.distancePlaceholder}
            </span>
          )}
        </div>
      </div>

      {/* Content Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Categories & Insured Tag */}
          <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
            {business.isInsured && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                <span>{language === 'PT' ? 'Fully Insured' : 'Fully Insured'}</span>
              </span>
            )}
            {business.categories.slice(0, 2).map((cat) => (
              <span
                key={cat}
                className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md"
              >
                {cat}
              </span>
            ))}
            {business.categories.length > 2 && (
              <span className="text-[10px] text-slate-400 font-semibold">
                +{business.categories.length - 2}
              </span>
            )}
          </div>

          {/* Business Name */}
          <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0284C7] transition-colors leading-snug">
            {business.name}
          </h3>

          {/* Description Snippet */}
          <p className="text-xs text-slate-600 line-clamp-2 mt-1.5 leading-relaxed">
            {descriptionText}
          </p>

          {/* Insurance Details note if available */}
          {business.insuranceDetails && (
            <div className="mt-2 text-[10px] font-medium text-emerald-800 bg-emerald-50/70 border border-emerald-100/80 rounded-lg px-2 py-1 line-clamp-1">
              ✓ {business.insuranceDetails}
            </div>
          )}
        </div>

        {/* Footer: Spoken Languages & Action CTA */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          {/* Languages Spoken */}
          <div className="flex items-center gap-1 text-[11px] text-slate-500 font-medium">
            <Globe2 className="w-3 h-3 text-slate-400" />
            <span className="truncate max-w-[150px]">
              {business.languagesSpoken.join(', ')}
            </span>
          </div>

          {/* Details CTA */}
          <span className="text-xs font-bold text-[#0284C7] group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
            <span>{t.viewProfile}</span>
            <span>&rarr;</span>
          </span>
        </div>
      </div>
    </article>
  );
};

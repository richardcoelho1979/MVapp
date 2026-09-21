import React, { useState } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { getBusinessCoordinates } from '../utils/mapCoordinates';
import { useApp } from '../context/AppContext';
import { TOWNS } from '../data/towns';
import { getBusinessStatus } from '../utils/statusHelper';
import { 
  ArrowLeft, 
  Heart, 
  Phone, 
  Navigation, 
  Globe, 
  MessageCircle, 
  Instagram, 
  MapPin, 
  Clock, 
  Globe2, 
  Share2, 
  CheckCircle2, 
  Calendar,
  AlertCircle,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';

export const BusinessProfileView: React.FC = () => {
  const { 
    selectedBusinessId, 
    businesses, 
    setActiveTab, 
    isFavorite, 
    toggleFavorite, 
    language, 
    t 
  } = useApp();

  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [copiedNotification, setCopiedNotification] = useState(false);

  const business = businesses.find(b => b.id === selectedBusinessId);

  if (!business) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <p className="text-slate-500">Business listing not found.</p>
        <button
          onClick={() => setActiveTab('explore')}
          className="px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-semibold"
        >
          {t.exploreSpots}
        </button>
      </div>
    );
  }

  const favorite = isFavorite(business.id);
  const status = getBusinessStatus(business, language);
  const townObj = TOWNS.find(t => t.id === business.town);
  const townName = townObj ? (language === 'PT' ? townObj.namePt : townObj.name) : business.town;
  const descriptionText = language === 'PT' && business.descriptionPt ? business.descriptionPt : business.description;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${business.name} | MV LOCALS`,
        text: business.description,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href);
      setCopiedNotification(true);
      setTimeout(() => setCopiedNotification(false), 2500);
    }
  };

  const dayOrder: (keyof typeof business.hours)[] = [
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
    'sunday'
  ];

  const todayIndex = (new Date().getDay() + 6) % 7; // Monday = 0

  return (
    <div className="pb-24 max-w-4xl mx-auto" id="business-profile-page">
      {/* Top Floating Bar */}
      <div className="sticky top-14 z-30 bg-white/95 backdrop-blur-md px-4 py-2.5 border-b border-slate-200/80 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setActiveTab('explore')}
          id="profile-back-btn"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-950 px-2.5 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.back}</span>
        </button>

        <div className="flex items-center gap-2">
          {/* Share Button */}
          <button
            type="button"
            onClick={handleShare}
            id="profile-share-btn"
            className="p-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-colors relative"
            title={t.share}
          >
            <Share2 className="w-4 h-4" />
            {copiedNotification && (
              <span className="absolute -bottom-8 right-0 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded shadow-md whitespace-nowrap">
                Link Copied!
              </span>
            )}
          </button>

          {/* Save Button */}
          <button
            type="button"
            onClick={() => toggleFavorite(business.id)}
            id="profile-save-top-btn"
            className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full border transition-all ${
              favorite
                ? 'bg-rose-50 border-rose-200 text-rose-600'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${favorite ? 'fill-rose-500 text-rose-500' : ''}`} />
            <span>{favorite ? t.saved : t.save}</span>
          </button>
        </div>
      </div>

      {/* Large Cover Image with Gallery Preview */}
      <div className="relative h-64 sm:h-96 w-full bg-slate-900 overflow-hidden">
        <img
          src={business.photos[activePhotoIdx] || business.coverImage}
          alt={business.name}
          className="w-full h-full object-cover transition-opacity duration-300"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

        {/* Demo Tag */}
        {business.isDemoData && (
          <div className="absolute top-4 left-4">
            <span className="bg-black/75 text-white/95 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/20 backdrop-blur-xs">
              {t.demoDataBadge}
            </span>
          </div>
        )}

        {/* Quick Photo indicators if multiple */}
        {business.photos.length > 1 && (
          <div className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-black/50 backdrop-blur-xs p-1.5 rounded-full">
            {business.photos.map((_, i) => (
              <button
                key={i}
                onClick={() => setActivePhotoIdx(i)}
                className={`h-2 rounded-full transition-all ${
                  activePhotoIdx === i ? 'w-6 bg-white' : 'w-2 bg-white/50'
                }`}
                title={`Photo ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Profile Header Header Card */}
      <div className="px-4 sm:px-6 -mt-12 relative z-10">
        <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200 shadow-lg space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <img
                src={business.logo}
                alt={business.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-white shadow-md bg-white shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0284C7] bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-100">
                    <MapPin className="w-3 h-3" />
                    {townName}
                  </span>
                  <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full border ${status.badgeClass}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${status.dotClass}`} />
                    <span>{status.label}</span>
                  </span>
                </div>
                <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  {business.name}
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 font-medium">
                  {business.address}
                </p>
              </div>
            </div>

            {/* Verification / Quality badge */}
            <div className="hidden sm:flex flex-col items-end shrink-0 text-right">
              <div className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Verified MV Local Business</span>
              </div>
              {business.rating && (
                <span className="text-xs font-semibold text-slate-600 mt-1">
                  ★ {business.rating.toFixed(1)} ({business.reviewsCount} reviews)
                </span>
              )}
            </div>
          </div>

          {/* Categories & Cuisines Chips */}
          <div className="flex items-center gap-1.5 flex-wrap pt-1">
            {business.categories.map((cat) => (
              <span
                key={cat}
                className="text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-800 px-3 py-1 rounded-lg"
              >
                {cat}
              </span>
            ))}
            {business.cuisines?.map((cuisine) => (
              <span
                key={cuisine}
                className="text-xs font-semibold bg-sky-50 text-sky-800 px-3 py-1 rounded-lg border border-sky-100"
              >
                {cuisine}
              </span>
            ))}
          </div>

          {/* Fully Insured Guarantee Callout */}
          {business.isInsured && (
            <div className="flex items-start gap-3 p-3.5 bg-emerald-50/90 border border-emerald-200 rounded-2xl text-emerald-950">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0 text-emerald-700">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <div className="text-xs font-black uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                  <span>{language === 'PT' ? 'Profissional Fully Insured & Licenciado' : 'Verified Fully Insured Provider'}</span>
                  <span className="text-[10px] bg-emerald-200/70 text-emerald-800 font-extrabold px-2 py-0.5 rounded-full">
                    {language === 'PT' ? 'Garantia MV' : 'MV Verified'}
                  </span>
                </div>
                <p className="text-xs text-emerald-800 font-medium">
                  {business.insuranceDetails || (language === 'PT' ? 'Seguro de responsabilidade civil e licença estadual ativa em Massachusetts.' : 'Commercial general liability coverage and active Massachusetts trade license.')}
                </p>
              </div>
            </div>
          )}

          {/* PRIMARY ACTION BUTTONS (CALL, DIRECTIONS, WEBSITE, CONTACT, SAVE) */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-3 border-t border-slate-100" id="profile-action-buttons">
            {/* CALL */}
            <a
              href={`tel:${business.phone.replace(/[^0-9+]/g, '')}`}
              id="action-call-btn"
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-all shadow-xs group"
            >
              <Phone className="w-4 h-4 mb-1 group-hover:scale-110 transition-transform text-sky-400" />
              <span>{t.call}</span>
            </a>

            {/* DIRECTIONS */}
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.name + ' ' + business.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              id="action-directions-btn"
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-sky-50 hover:bg-sky-100 text-[#0284C7] font-bold text-xs border border-sky-200 transition-all group"
            >
              <Navigation className="w-4 h-4 mb-1 group-hover:scale-110 transition-transform text-[#0284C7]" />
              <span>{t.directions}</span>
            </a>

            {/* WEBSITE */}
            {business.website ? (
              <a
                href={business.website}
                target="_blank"
                rel="noopener noreferrer"
                id="action-website-btn"
                className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-all group"
              >
                <Globe className="w-4 h-4 mb-1 group-hover:scale-110 transition-transform text-slate-600" />
                <span>{t.website}</span>
              </a>
            ) : (
              <button
                disabled
                className="opacity-40 flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-50 text-slate-400 font-bold text-xs cursor-not-allowed"
              >
                <Globe className="w-4 h-4 mb-1" />
                <span>{t.website}</span>
              </button>
            )}

            {/* CONTACT (WHATSAPP OR EMAIL) */}
            {business.whatsapp ? (
              <a
                href={`https://wa.me/${business.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                id="action-contact-btn"
                className="flex flex-col items-center justify-center p-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs transition-all group"
              >
                <MessageCircle className="w-4 h-4 mb-1 group-hover:scale-110 transition-transform text-emerald-600" />
                <span>WhatsApp</span>
              </a>
            ) : (
              <a
                href={`mailto:${business.email}`}
                id="action-contact-btn"
                className="flex flex-col items-center justify-center p-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs transition-all group"
              >
                <MessageCircle className="w-4 h-4 mb-1 group-hover:scale-110 transition-transform text-emerald-600" />
                <span>{t.contact}</span>
              </a>
            )}

            {/* SAVE */}
            <button
              type="button"
              onClick={() => toggleFavorite(business.id)}
              id="action-save-btn"
              className={`col-span-2 sm:col-span-1 flex flex-col items-center justify-center p-3 rounded-2xl font-bold text-xs transition-all border ${
                favorite
                  ? 'bg-rose-50 border-rose-200 text-rose-600'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Heart className={`w-4 h-4 mb-1 ${favorite ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>{favorite ? t.saved : t.save}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="mt-6 px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left 2 Columns: Description & Photo Gallery */}
        <div className="md:col-span-2 space-y-6">
          {/* About Section */}
          <section className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span>{t.aboutBusiness}</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {descriptionText}
            </p>

            {/* Seasonal status notice if applicable */}
            {business.seasonalSchedule.isSeasonal && (
              <div className="mt-4 p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                <Calendar className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-amber-900 uppercase tracking-wider">
                    {t.statusSeasonal}
                  </div>
                  <p className="text-xs text-amber-800 mt-0.5">
                    {t.seasonDates
                      .replace('{start}', business.seasonalSchedule.seasonStartMonth || 'May')
                      .replace('{end}', business.seasonalSchedule.seasonEndMonth || 'October')}
                  </p>
                  {business.seasonalSchedule.offSeasonNote && (
                    <p className="text-xs text-amber-900/80 mt-1 italic">
                      {language === 'PT' && business.seasonalSchedule.offSeasonNotePt
                        ? business.seasonalSchedule.offSeasonNotePt
                        : business.seasonalSchedule.offSeasonNote}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Languages spoken callout */}
            <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="text-xs text-slate-500 font-medium">
                {t.languagesSpoken}:
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {business.languagesSpoken.map((lang) => (
                  <span
                    key={lang}
                    className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Photo Gallery */}
          {business.photos.length > 0 && (
            <section className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-3">
              <h2 className="text-lg font-bold text-slate-900">
                {t.photos}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {business.photos.map((imgUrl, idx) => (
                  <div
                    key={idx}
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`cursor-pointer h-28 sm:h-36 rounded-xl overflow-hidden border-2 transition-all ${
                      activePhotoIdx === idx ? 'border-[#0284C7] ring-2 ring-sky-200' : 'border-transparent opacity-85 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${business.name} photo ${idx + 1}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Services & Specialties list */}
          {business.services && business.services.length > 0 && (
            <section className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-3">
              <h2 className="text-lg font-bold text-slate-900">
                {t.specialtiesAndServices}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {business.services.map((srv) => (
                  <div key={srv} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <span>{srv}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right 1 Column: Hours, Location & Direct Connect */}
        <div className="space-y-6">
          {/* Hours Card */}
          <section className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#0284C7]" />
                <span>{t.openingHours}</span>
              </h3>
              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${status.badgeClass}`}>
                {status.label}
              </span>
            </div>

            <div className="space-y-2 text-xs divide-y divide-slate-100">
              {dayOrder.map((dayKey, idx) => {
                const isToday = idx === todayIndex;
                const hoursVal = business.hours[dayKey];
                const dayLabel = t[dayKey as keyof typeof t] as string;

                return (
                  <div
                    key={dayKey}
                    className={`pt-2 flex items-center justify-between ${
                      isToday ? 'font-bold text-[#0284C7] bg-sky-50/70 -mx-2 px-2 py-1 rounded-md' : 'text-slate-600'
                    }`}
                  >
                    <span className="capitalize flex items-center gap-1.5">
                      {isToday && <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />}
                      <span>{dayLabel}</span>
                      {isToday && <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700">({t.today})</span>}
                    </span>
                    <span className="font-mono text-[11px]">{hoursVal}</span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Contact Details Card */}
          <section className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-3.5">
            <h3 className="text-base font-bold text-slate-900">
              {t.hoursAndLocation}
            </h3>

            <div className="space-y-3 text-xs text-slate-600">
              {/* Address */}
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 block">{t.addressLabel}</span>
                  <span>{business.address}</span>
                  <span className="block text-slate-400 text-[11px] mt-0.5">{townName}</span>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <div>
                  <span className="font-bold text-slate-900 block">{t.phoneLabel}</span>
                  <a href={`tel:${business.phone}`} className="text-[#0284C7] hover:underline font-semibold">
                    {business.phone}
                  </a>
                </div>
              </div>

              {/* Instagram */}
              {business.instagram && (
                <div className="flex items-center gap-2.5">
                  <Instagram className="w-4 h-4 text-slate-400 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block">Instagram</span>
                    <a
                      href={`https://instagram.com/${business.instagram.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0284C7] hover:underline font-semibold flex items-center gap-1"
                    >
                      <span>{business.instagram}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}

              {/* WhatsApp */}
              {business.whatsapp && (
                <div className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block">WhatsApp</span>
                    <a
                      href={`https://wa.me/${business.whatsapp.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 hover:underline font-semibold"
                    >
                      {business.whatsapp}
                    </a>
                  </div>
                </div>
              )}

              {/* Interactive Mini Google Map */}
              <div className="pt-2 border-t border-slate-100">
                <div className="h-44 w-full rounded-2xl overflow-hidden border border-slate-200 relative bg-slate-100 shadow-inner">
                  <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyDGyJa6IfmcqWR3fwcU2HePn3OBCzbn5_8'} libraries={['marker']}>
                    <Map
                      center={getBusinessCoordinates(business)}
                      zoom={14}
                      mapId="DEMO_MAP_ID"
                      gestureHandling="cooperative"
                      disableDefaultUI={true}
                      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                      style={{ width: '100%', height: '100%' }}
                    >
                      <AdvancedMarker position={getBusinessCoordinates(business)}>
                        <Pin background="#0284C7" borderColor="#0369A1" glyphColor="#FFFFFF" />
                      </AdvancedMarker>
                    </Map>
                  </APIProvider>
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.name + ' ' + business.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#0284C7]" />
                  <span>{language === 'PT' ? 'Abrir no Google Maps' : 'Get Directions on Google Maps'}</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </div>
            </div>
          </section>

          {/* Demo Disclaimer notice */}
          {business.isDemoData && (
            <div className="p-3.5 rounded-2xl bg-slate-100 border border-slate-200 text-xs text-slate-500">
              <div className="font-bold uppercase tracking-wider text-slate-600 text-[10px] mb-1">
                {t.demoDataBadge}
              </div>
              <p>{t.demoDataDisclaimer}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

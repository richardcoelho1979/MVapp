import React from 'react';
import { useApp } from '../context/AppContext';
import { RENTAL_PROVIDERS, RENTAL_CATEGORIES, RentalCategory } from '../data/rentalData';
import { 
  Bike, 
  Car, 
  ArrowRight, 
  MapPin, 
  Phone, 
  ExternalLink, 
  Sparkles, 
  ShieldCheck, 
  Flame,
  CheckCircle2
} from 'lucide-react';

export const PopularRentalsSection: React.FC = () => {
  const { setActiveTab, language } = useApp();

  // Filter popular rental providers
  const popularProviders = RENTAL_PROVIDERS.filter(p => p.isPopular).slice(0, 4);

  const getCategoryIcon = (cat: RentalCategory) => {
    switch (cat) {
      case 'bikes':
        return '🚲';
      case 'cars':
        return '🚗';
      case 'mopeds':
        return '🛵';
      case 'watercraft':
        return '🛶';
      case 'beach_gear':
        return '🏖️';
      default:
        return '✨';
    }
  };

  const getCategoryName = (cat: RentalCategory) => {
    const found = RENTAL_CATEGORIES.find(c => c.id === cat);
    if (!found) return cat;
    if (language === 'PT') return found.labelPt;
    if (language === 'ES') return found.labelEs || found.labelPt;
    return found.labelEn;
  };

  const sectionTitles: Record<string, { title: string; subtitle: string; badge: string; viewAll: string }> = {
    PT: {
      title: 'Popular na Ilha: Aluguel de Bikes, Carros & Mopeds',
      subtitle: 'Locadoras verificadas de bicicletas elétricas, Jeeps de praia, carros e scooters para explorar Martha’s Vineyard.',
      badge: 'POPULAR NA ILHA',
      viewAll: 'Ver Todas as Locadoras'
    },
    EN: {
      title: 'Popular Island Rentals & Wheels',
      subtitle: 'Verified local providers for e-bikes, beach Jeeps, rental cars, and mopeds across Martha’s Vineyard.',
      badge: 'POPULAR ON MV',
      viewAll: 'View All Rentals'
    },
    ES: {
      title: 'Alquileres Populares: Bicicletas, Autos y Mopeds',
      subtitle: 'Empresas locales verificadas para bicicletas eléctricas, Jeeps de playa, autos y scooters en Martha’s Vineyard.',
      badge: 'POPULAR EN LA ISLA',
      viewAll: 'Ver Todos los Alquileres'
    },
    FR: {
      title: 'Locations Populaires : Vélos, Voitures & Mopeds',
      subtitle: 'Loueurs insulaires vérifiés de vélos électriques, Jeeps de plage, voitures et scooters à Martha’s Vineyard.',
      badge: 'POPULAIRE SUR L’ÎLE',
      viewAll: 'Voir Toutes les Locations'
    },
    DE: {
      title: 'Beliebte Insel-Mietangebote: Bikes, Autos & Mopeds',
      subtitle: 'Verifizierte Inselanbieter für E-Bikes, Strand-Jeeps, Mietwagen und Motorroller auf Martha’s Vineyard.',
      badge: 'BELIEBT AUF MV',
      viewAll: 'Alle Mietangebote ansehen'
    },
    IT: {
      title: 'Noleggi Popolari: Bici, Auto & Scooter',
      subtitle: 'Noleggiatori locali verificati per bici elettriche, Jeep per la spiaggia, auto e scooter a Martha’s Vineyard.',
      badge: 'POPOLARE SULL’ISOLA',
      viewAll: 'Vedi Tutti i Noleggi'
    }
  };

  const copy = sectionTitles[language] || sectionTitles.EN;

  return (
    <section className="space-y-4" id="home-popular-rentals-section">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 px-1">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full border border-amber-300">
              <Flame className="w-3 h-3 text-amber-600 fill-amber-500" />
              <span>{copy.badge}</span>
            </span>
            <span className="text-[10px] font-extrabold uppercase tracking-wider bg-sky-100 text-[#0284C7] px-2 py-0.5 rounded-full">
              Martha’s Vineyard Wheels
            </span>
          </div>

          <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Bike className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{copy.title}</span>
          </h2>

          <p className="text-xs text-slate-500 max-w-2xl">
            {copy.subtitle}
          </p>
        </div>

        {/* View All Action */}
        <button
          type="button"
          onClick={() => setActiveTab('rentals')}
          id="home-view-all-rentals-btn"
          className="self-start sm:self-auto text-xs font-bold text-[#0284C7] hover:text-[#0369A1] flex items-center gap-1.5 shrink-0 bg-sky-50 hover:bg-sky-100/80 px-3 py-1.5 rounded-xl border border-sky-200 transition-colors cursor-pointer"
        >
          <span>{copy.viewAll}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Quick Category Jump Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
        {RENTAL_CATEGORIES.filter(c => c.id !== 'all').map((cat) => {
          const label = language === 'PT' ? cat.labelPt : (language === 'ES' ? (cat.labelEs || cat.labelPt) : cat.labelEn);
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveTab('rentals')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200 shrink-0 transition-colors cursor-pointer shadow-2xs font-semibold"
            >
              <span className="text-sm">{cat.icon}</span>
              <span className="whitespace-nowrap">{label}</span>
            </button>
          );
        })}
      </div>

      {/* 4 Popular Rental Providers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {popularProviders.map((provider) => {
          const categoryName = getCategoryName(provider.category);
          const categoryIcon = getCategoryIcon(provider.category);
          const priceText = language === 'PT' ? provider.priceEstimatePt : provider.priceEstimateEn;
          const descriptionText = language === 'PT' ? provider.descriptionPt : provider.descriptionEn;
          const features = language === 'PT' ? provider.featuresPt : provider.featuresEn;

          return (
            <article
              key={provider.id}
              id={`popular-rental-card-${provider.id}`}
              onClick={() => setActiveTab('rentals')}
              className="group cursor-pointer bg-white rounded-2xl border border-slate-200 hover:border-sky-300 hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
            >
              {/* Image & Badges */}
              <div className="relative h-40 w-full bg-slate-100 overflow-hidden">
                <img
                  src={provider.imageUrl}
                  alt={provider.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />

                {/* Top Badges */}
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 flex-wrap">
                  <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-500 text-white shadow-xs">
                    <Flame className="w-2.5 h-2.5 fill-white" />
                    <span>Popular</span>
                  </span>

                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900/80 text-white backdrop-blur-xs">
                    <span>{categoryIcon}</span>
                    <span>{categoryName}</span>
                  </span>
                </div>

                {/* Town badge bottom left */}
                <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1 text-[11px] font-bold text-white bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-lg">
                  <MapPin className="w-3 h-3 text-sky-300" />
                  <span>{provider.town}</span>
                </div>
              </div>

              {/* Body */}
              <div className="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <h3 className="font-extrabold text-sm text-slate-900 group-hover:text-[#0284C7] transition-colors leading-snug line-clamp-1">
                    {provider.name}
                  </h3>

                  <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                    {descriptionText}
                  </p>

                  {/* Highlights tag */}
                  {features && features.length > 0 && (
                    <div className="flex items-center gap-1 text-[10px] text-emerald-800 font-bold bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200/80">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                      <span className="truncate">{features[0]}</span>
                    </div>
                  )}
                </div>

                {/* Pricing & Footer Button */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="text-[11px] font-extrabold text-slate-900 truncate">
                    {priceText.split('•')[0]}
                  </div>

                  <span className="text-[11px] font-bold text-[#0284C7] group-hover:translate-x-0.5 transition-transform flex items-center gap-1 shrink-0">
                    <span>{language === 'PT' ? 'Opções' : 'Options'}</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

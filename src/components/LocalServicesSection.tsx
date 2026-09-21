import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { BusinessCard } from './BusinessCard';
import { 
  ShieldCheck, 
  Wrench, 
  Zap, 
  Hammer, 
  Car, 
  Fuel, 
  Plane, 
  CheckCircle2, 
  ArrowRight,
  PhoneCall
} from 'lucide-react';

export const LocalServicesSection: React.FC = () => {
  const { businesses, language, quickSearch, selectBusiness } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Filter local essential trades and businesses
  const localBusinesses = useMemo(() => {
    const list = businesses.filter(b => b.isLocalEssential || b.isInsured);
    if (selectedCategory === 'all') return list;
    if (selectedCategory === 'plumber') {
      return list.filter(b => b.essentialCategory === 'plumber' || b.categories.includes('Plumber'));
    }
    if (selectedCategory === 'electrician') {
      return list.filter(b => b.essentialCategory === 'electrician' || b.categories.includes('Electrician'));
    }
    if (selectedCategory === 'handyman') {
      return list.filter(b => b.essentialCategory === 'handyman' || b.categories.includes('Handyman'));
    }
    if (selectedCategory === 'mechanic') {
      return list.filter(b => b.essentialCategory === 'auto_repair' || b.essentialCategory === 'towing_tires' || b.categories.includes('Mechanics') || b.categories.includes('Towing'));
    }
    if (selectedCategory === 'gas_station') {
      return list.filter(b => b.essentialCategory === 'gas_station' || b.categories.includes('Gas Stations'));
    }
    if (selectedCategory === 'airport') {
      return list.filter(b => b.essentialCategory === 'airport' || b.categories.includes('Airport') || b.categories.includes('Transportation'));
    }
    return list;
  }, [businesses, selectedCategory]);

  const categoryButtons = [
    {
      id: 'all',
      label: language === 'PT' ? 'Todos para Moradores' : 'All for Locals',
      icon: ShieldCheck,
      count: businesses.filter(b => b.isLocalEssential || b.isInsured).length,
    },
    {
      id: 'plumber',
      label: language === 'PT' ? 'Encanador' : 'Plumber',
      icon: Wrench,
      count: businesses.filter(b => b.essentialCategory === 'plumber' || b.categories.includes('Plumber')).length,
    },
    {
      id: 'electrician',
      label: language === 'PT' ? 'Eletricista' : 'Electrician',
      icon: Zap,
      count: businesses.filter(b => b.essentialCategory === 'electrician' || b.categories.includes('Electrician')).length,
    },
    {
      id: 'handyman',
      label: language === 'PT' ? 'Marido de Aluguel' : 'Handyman / Repairs',
      icon: Hammer,
      count: businesses.filter(b => b.essentialCategory === 'handyman' || b.categories.includes('Handyman')).length,
    },
    {
      id: 'mechanic',
      label: language === 'PT' ? 'Mecânico & Furou Pneu' : 'Mechanic & Tires',
      icon: Car,
      count: businesses.filter(b => b.essentialCategory === 'auto_repair' || b.essentialCategory === 'towing_tires' || b.categories.includes('Mechanics')).length,
    },
    {
      id: 'gas_station',
      label: language === 'PT' ? 'Posto de Gasolina' : 'Gas Stations',
      icon: Fuel,
      count: businesses.filter(b => b.essentialCategory === 'gas_station' || b.categories.includes('Gas Stations')).length,
    },
    {
      id: 'airport',
      label: language === 'PT' ? 'Aeroporto (MVY)' : 'Airport (MVY)',
      icon: Plane,
      count: businesses.filter(b => b.essentialCategory === 'airport' || b.categories.includes('Airport')).length,
    },
  ];

  return (
    <section className="space-y-4" id="home-local-services-section">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 text-white rounded-3xl p-5 sm:p-6 shadow-md border border-slate-800 relative overflow-hidden">
        {/* Background accent badge */}
        <div className="absolute -right-8 -top-8 w-44 h-44 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-500/30">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>
                {language === 'PT' 
                  ? 'Exclusivo: Apenas Prestadores Segurados (Fully Insured)' 
                  : 'Verified & Fully Insured Island Trades'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              {language === 'PT' ? 'Serviços Essenciais & Moradores da Ilha' : 'Essential Island Services for Locals'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              {language === 'PT'
                ? 'Encanadores mestres, eletricistas, maridos de aluguel (consertos rápidos), socorro mecânico para pneus furados, postos de gasolina e aeroporto comercial com cobertura e seguro ativo.'
                : 'Licensed master plumbers, electricians, handymen for home repairs, 24/7 roadside tire rescue, gas stations, and airport passenger hub with active commercial liability insurance.'}
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-2">
            <button
              type="button"
              id="view-all-local-trades-btn"
              onClick={() => quickSearch('Services')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 px-3.5 py-2 rounded-xl transition-all"
            >
              <span>{language === 'PT' ? 'Ver Todos' : 'View All'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Category Pills inside the section */}
        <div className="flex items-center gap-2 overflow-x-auto pt-4 no-scrollbar pb-1">
          {categoryButtons.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                id={`local-cat-filter-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl border transition-all ${
                  isSelected
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-sm'
                    : 'bg-slate-800/80 hover:bg-slate-850 text-slate-200 border-slate-700 hover:border-slate-600'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-slate-950' : 'text-emerald-400'}`} />
                <span>{cat.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isSelected ? 'bg-slate-950/20 text-slate-950 font-black' : 'bg-slate-700 text-slate-300'}`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid of Results */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" id="local-services-grid">
        {localBusinesses.slice(0, 6).map((business) => (
          <div key={business.id} className="relative flex flex-col">
            <BusinessCard business={business} />
            
            {/* Quick emergency call button directly on the local card for instant phone access */}
            <div className="mt-1 flex items-center justify-between gap-2 px-1">
              <span className="text-[11px] font-semibold text-emerald-800 flex items-center gap-1 truncate">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span className="truncate">{business.insuranceDetails || (language === 'PT' ? 'Seguro & Licença Ativa' : 'Fully Insured')}</span>
              </span>
              <a
                href={`tel:${business.phone.replace(/[^0-9+]/g, '')}`}
                id={`quick-call-${business.id}`}
                onClick={(e) => e.stopPropagation()}
                className="shrink-0 inline-flex items-center gap-1 text-[11px] font-bold text-slate-900 hover:text-emerald-700 bg-slate-100 hover:bg-emerald-50 px-2.5 py-1 rounded-lg transition-colors border border-slate-200"
              >
                <PhoneCall className="w-3 h-3 text-emerald-600" />
                <span>{language === 'PT' ? 'Ligar' : 'Call'}</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

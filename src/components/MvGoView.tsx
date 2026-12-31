import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  MV_GO_CATEGORIES, 
  MV_POPULAR_LOCATIONS, 
  DEMO_DRIVERS 
} from '../data/mvGoData';
import { 
  MvGoVehicleType, 
  MvGoRideCategory, 
  MvGoRideStatus, 
  MvGoDriver 
} from '../types';
import { 
  Car, 
  CarFront, 
  Sparkles, 
  Truck, 
  Bike, 
  MapPin, 
  Navigation, 
  Clock, 
  Calendar, 
  Users, 
  ArrowLeft, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Phone, 
  Star, 
  Compass, 
  ChevronRight, 
  DollarSign, 
  Award, 
  Info, 
  LocateFixed,
  Route,
  UserCheck,
  X
} from 'lucide-react';

export const MvGoView: React.FC = () => {
  const { language, t, setActiveTab, mvGoPrefill, setMvGoPrefill } = useApp();

  // Ride Mode: Ride Now or Schedule
  const [rideMode, setRideMode] = useState<'now' | 'schedule'>('now');

  // Locations
  const [pickup, setPickup] = useState<string>(
    mvGoPrefill?.pickup || 'Steamship Authority Ferry Terminal, Vineyard Haven'
  );
  const [destination, setDestination] = useState<string>(
    mvGoPrefill?.destination || 'Edgartown Historic Village & Main St'
  );
  const [isDetectingLocation, setIsDetectingLocation] = useState<boolean>(false);
  const [locationNotice, setLocationNotice] = useState<string | null>(
    mvGoPrefill ? (language === 'PT' ? 'Origem e destino pré-carregados do seu itinerário!' : 'Pickup and destination loaded from your itinerary!') : null
  );

  useEffect(() => {
    if (mvGoPrefill) {
      if (mvGoPrefill.pickup) setPickup(mvGoPrefill.pickup);
      if (mvGoPrefill.destination) setDestination(mvGoPrefill.destination);
      // Clear prefill so subsequent manual navigation isn't locked
      setMvGoPrefill(null);
    }
  }, [mvGoPrefill, setMvGoPrefill]);

  // Scheduled options
  const [scheduledDate, setScheduledDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [scheduledTime, setScheduledTime] = useState<string>('10:30');

  // Category selection
  const [selectedCategory, setSelectedCategory] = useState<MvGoVehicleType>('standard');
  
  // Dynamic Motorcycle Availability simulation in current area
  const [motorcycleAreaAvailable, setMotorcycleAreaAvailable] = useState<boolean>(true);

  // Ride Request Flow States
  const [rideStatus, setRideStatus] = useState<MvGoRideStatus>('idle');
  const [activeDriver, setActiveDriver] = useState<MvGoDriver | null>(null);
  const [stepTimer, setStepTimer] = useState<number>(0);

  // Driver modal view
  const [showDriverModal, setShowDriverModal] = useState<boolean>(false);

  // Location suggestions dropdown helper
  const [activeSearchField, setActiveSearchField] = useState<'pickup' | 'destination' | null>(null);

  // Vehicle Icon map
  const getVehicleIcon = (type: MvGoVehicleType, className = 'w-5 h-5') => {
    switch (type) {
      case 'standard':
        return <Car className={className} />;
      case 'suv':
        return <CarFront className={className} />;
      case 'luxury':
        return <Sparkles className={className} />;
      case 'van':
        return <Truck className={className} />;
      case 'motorcycle':
        return <Bike className={className} />;
      default:
        return <Car className={className} />;
    }
  };

  // Geolocation detection handler
  const handleDetectLocation = () => {
    setIsDetectingLocation(true);
    setLocationNotice(null);

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setIsDetectingLocation(false);
          const detected = `Current Location (${position.coords.latitude.toFixed(3)}°N, ${Math.abs(position.coords.longitude).toFixed(3)}°W • Martha’s Vineyard)`;
          setPickup(detected);
          setLocationNotice(
            language === 'PT' 
              ? 'Localização atual detectada em Martha’s Vineyard' 
              : 'Current location detected on Martha’s Vineyard'
          );
        },
        () => {
          setIsDetectingLocation(false);
          // Fallback to local landmark
          setPickup('Steamship Authority Ferry Terminal, Vineyard Haven');
          setLocationNotice(
            language === 'PT' 
              ? 'Localização padrão definida: Terminal da Balsa em Vineyard Haven' 
              : 'Default set to: Steamship Ferry Terminal, Vineyard Haven'
          );
        },
        { timeout: 4000 }
      );
    } else {
      setIsDetectingLocation(false);
      setPickup('Steamship Authority Ferry Terminal, Vineyard Haven');
    }
  };

  // Filter categories dynamically: Motorcycle only appears when available
  const availableCategories = MV_GO_CATEGORIES.filter((cat) => {
    if (cat.id === 'motorcycle') {
      return motorcycleAreaAvailable;
    }
    return cat.isAvailable;
  });

  const currentCategoryObj = MV_GO_CATEGORIES.find(c => c.id === selectedCategory) || MV_GO_CATEGORIES[0];

  // Request Ride trigger
  const handleRequestRide = () => {
    setRideStatus('searching');
    setActiveDriver(DEMO_DRIVERS[selectedCategory] || DEMO_DRIVERS.standard);
  };

  // Simulation timer for the DEMO ride lifecycle
  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (rideStatus === 'searching') {
      timeout = setTimeout(() => {
        setRideStatus('driver_found');
      }, 3200);
    } else if (rideStatus === 'driver_found') {
      timeout = setTimeout(() => {
        setRideStatus('driver_arriving');
      }, 4000);
    }

    return () => clearTimeout(timeout);
  }, [rideStatus]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-3 sm:py-5 pb-28 space-y-5" id="mv-go-main-view">
      {/* Top Header & Navigation */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => setActiveTab('home')}
          id="mv-go-back-button"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white border border-slate-200/90 hover:border-slate-300 px-3 py-1.5 rounded-full transition-all shadow-2xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{language === 'PT' ? 'Voltar para Início' : 'Back to Home'}</span>
        </button>

        {/* Driver Recruitment Prompt */}
        <button
          onClick={() => setShowDriverModal(true)}
          id="mv-go-driver-cta-btn"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-900 bg-sky-50 hover:bg-sky-100 border border-sky-200/80 px-3 py-1.5 rounded-full transition-all"
        >
          <Award className="w-3.5 h-3.5 text-[#0284C7]" />
          <span>{language === 'PT' ? 'Dirija com o MV GO' : 'Drive with MV GO'}</span>
        </button>
      </div>

      {/* Main Brand Hero Banner */}
      <div 
        id="mv-go-brand-hero"
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#0284C7] to-slate-900 p-5 sm:p-7 text-white shadow-md border border-slate-800"
      >
        {/* Subtle decorative background pattern */}
        <div className="absolute -right-8 -bottom-8 w-44 h-44 bg-white/5 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute right-6 top-6 opacity-15 pointer-events-none">
          <Route className="w-32 h-32 text-white" />
        </div>

        <div className="relative z-10 max-w-xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider text-white border border-white/25">
              <Car className="w-3.5 h-3.5 text-sky-300" />
              <span>MV GO</span>
            </span>
            <span className="text-[11px] font-bold text-sky-200 uppercase tracking-wider">
              Martha’s Vineyard Mobility
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white font-['Plus_Jakarta_Sans'] leading-snug">
            {language === 'PT' ? 'Sua corrida local em Martha’s Vineyard' : 'Your local ride on Martha’s Vineyard.'}
          </h1>

          <p className="text-xs sm:text-sm text-sky-100/90 font-medium mt-1 leading-relaxed">
            {language === 'PT'
              ? 'Conectando passageiros com motoristas locais verificados. 100% local, sem tarifas abusivas.'
              : 'Connecting passengers with verified local island drivers. 100% local transportation.'}
          </p>

          <div className="flex flex-wrap items-center gap-2 mt-4 text-[11px] font-semibold text-sky-100">
            <span className="inline-flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-lg border border-white/15">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>{language === 'PT' ? 'Motoristas locais da ilha' : 'Island-based local drivers'}</span>
            </span>
            <span className="inline-flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-lg border border-white/15">
              <Clock className="w-3.5 h-3.5 text-sky-300" />
              <span>{language === 'PT' ? 'Viagens sob demanda e agendadas' : 'On-demand & scheduled rides'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* RIDE REQUEST CONTAINER OR ACTIVE SIMULATION */}
      {rideStatus === 'idle' ? (
        <div className="space-y-4" id="mv-go-booking-interface">
          {/* Mode Switcher: Ride Now vs Schedule a Ride */}
          <div className="flex items-center p-1 bg-slate-200/70 rounded-2xl border border-slate-300/80">
            <button
              type="button"
              id="mv-go-tab-ride-now"
              onClick={() => setRideMode('now')}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition-all ${
                rideMode === 'now'
                  ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-900/5'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Navigation className="w-4 h-4 text-[#0284C7]" />
              <span>{language === 'PT' ? 'Viajar Agora' : 'Ride Now'}</span>
            </button>

            <button
              type="button"
              id="mv-go-tab-schedule"
              onClick={() => setRideMode('schedule')}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition-all ${
                rideMode === 'schedule'
                  ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-900/5'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Calendar className="w-4 h-4 text-[#0284C7]" />
              <span>{language === 'PT' ? 'Agendar Corrida' : 'Schedule a Ride'}</span>
            </button>
          </div>

          {/* Location Inputs: Pickup & Destination */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-xs space-y-3.5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-[#0284C7]" />
                <span>{language === 'PT' ? 'Para onde você vai?' : 'Where are you going?'}</span>
              </h2>
              <button
                type="button"
                onClick={handleDetectLocation}
                disabled={isDetectingLocation}
                className="text-[11px] font-bold text-[#0284C7] hover:underline inline-flex items-center gap-1 disabled:opacity-60"
                id="mv-go-detect-location-btn"
              >
                <LocateFixed className={`w-3.5 h-3.5 ${isDetectingLocation ? 'animate-spin' : ''}`} />
                <span>{isDetectingLocation ? (language === 'PT' ? 'Detectando…' : 'Locating…') : t.useCurrentLocation}</span>
              </button>
            </div>

            {locationNotice && (
              <div className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{locationNotice}</span>
              </div>
            )}

            <div className="space-y-2.5 relative">
              {/* Pickup field */}
              <div className="relative flex items-center">
                <div className="absolute left-3.5 text-emerald-600 pointer-events-none">
                  <div className="w-3 h-3 rounded-full border-2 border-emerald-600 bg-emerald-100" />
                </div>
                <input
                  type="text"
                  id="mv-go-pickup-input"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  onFocus={() => setActiveSearchField('pickup')}
                  placeholder={language === 'PT' ? 'Local de partida (onde te buscamos)' : 'Pickup location (where to meet)'}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-8 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:bg-white transition-all"
                />
                {pickup && (
                  <button
                    type="button"
                    onClick={() => setPickup('')}
                    className="absolute right-3 text-slate-400 hover:text-slate-600 text-xs"
                  >
                    ×
                  </button>
                )}
              </div>

              {/* Destination field */}
              <div className="relative flex items-center">
                <div className="absolute left-3.5 text-rose-600 pointer-events-none">
                  <MapPin className="w-3.5 h-3.5 text-rose-600" />
                </div>
                <input
                  type="text"
                  id="mv-go-destination-input"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  onFocus={() => setActiveSearchField('destination')}
                  placeholder={language === 'PT' ? 'Destino em Martha’s Vineyard' : 'Destination on Martha’s Vineyard'}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-8 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:bg-white transition-all"
                />
                {destination && (
                  <button
                    type="button"
                    onClick={() => setDestination('')}
                    className="absolute right-3 text-slate-400 hover:text-slate-600 text-xs"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>

            {/* Quick MV Landmarks Chips */}
            <div className="pt-1">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                <span>{language === 'PT' ? 'Destinos Frequentes na Ilha:' : 'Popular Island Destinations:'}</span>
                {activeSearchField && (
                  <button 
                    onClick={() => setActiveSearchField(null)} 
                    className="text-[10px] text-slate-400 hover:text-slate-600"
                  >
                    {language === 'PT' ? 'Fechar' : 'Close'}
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto no-scrollbar">
                {MV_POPULAR_LOCATIONS.map((loc, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (activeSearchField === 'pickup') {
                        setPickup(`${loc.name}, ${loc.town}`);
                      } else {
                        setDestination(`${loc.name}, ${loc.town}`);
                      }
                      setActiveSearchField(null);
                    }}
                    className="text-[11px] font-semibold bg-slate-100 hover:bg-sky-50 hover:text-[#0284C7] hover:border-sky-200 text-slate-700 px-2.5 py-1 rounded-lg border border-slate-200 transition-colors"
                  >
                    {loc.name}
                  </button>
                ))}
              </div>
            </div>

            {/* If Scheduling: Date & Time Picker */}
            {rideMode === 'schedule' && (
              <div className="pt-3 border-t border-slate-100 space-y-2.5" id="mv-go-schedule-details">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                  <Calendar className="w-3.5 h-3.5 text-[#0284C7]" />
                  <span>{t.scheduledTripDetails}</span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium">
                  {t.scheduledTripDesc}
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      {t.dateLabel}
                    </label>
                    <input
                      type="date"
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      {t.timeLabel}
                    </label>
                    <input
                      type="time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Ride Categories Section */}
          <div className="space-y-3" id="mv-go-ride-categories-section">
            <div className="flex items-center justify-between px-1">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-1.5">
                  <Car className="w-4 h-4 text-[#0284C7]" />
                  <span>{t.availableCategories}</span>
                </h3>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                  {t.dynamicCategoryNotice}
                </p>
              </div>

              {/* Toggle to demonstrate dynamic motorcycle availability in area */}
              <button
                type="button"
                onClick={() => setMotorcycleAreaAvailable(!motorcycleAreaAvailable)}
                title="Toggle regional motorcycle driver availability"
                className={`text-[10px] font-bold px-2.5 py-1 rounded-full border transition-all flex items-center gap-1 ${
                  motorcycleAreaAvailable
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-slate-100 text-slate-600 border-slate-200'
                }`}
              >
                <Bike className="w-3 h-3" />
                <span className="hidden sm:inline">
                  {motorcycleAreaAvailable 
                    ? (language === 'PT' ? 'Moto: 1 Ativo na Área' : 'Moto: 1 Active in Area') 
                    : (language === 'PT' ? 'Moto: Sem motorista' : 'Moto: Offline in Area')}
                </span>
                <span className="sm:hidden">{motorcycleAreaAvailable ? 'Moto ON' : 'Moto OFF'}</span>
              </button>
            </div>

            {/* Selectable category cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {availableCategories.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                const catName = language === 'PT' ? cat.namePt : cat.name;
                const catDesc = language === 'PT' ? cat.descriptionPt : cat.description;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    id={`mv-go-cat-${cat.id}`}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all duration-200 relative flex flex-col justify-between ${
                      isSelected
                        ? 'bg-sky-50/90 border-[#0284C7] shadow-sm ring-2 ring-[#0284C7]/20 -translate-y-0.5'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 hover:shadow-xs'
                    }`}
                  >
                    <div className="flex items-start justify-between w-full gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-[#0284C7] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {getVehicleIcon(cat.id, 'w-5 h-5')}
                        </div>

                        <div>
                          <div className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                            <span>{catName}</span>
                            {cat.id === 'motorcycle' && (
                              <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                                {language === 'PT' ? 'Disponível Agora' : 'Active Near You'}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500 mt-0.5">
                            <span className="inline-flex items-center gap-0.5">
                              <Users className="w-3 h-3 text-slate-400" />
                              <span>{cat.maxPassengers} {cat.maxPassengers === 1 ? (language === 'PT' ? 'passageiro' : 'passenger') : (language === 'PT' ? 'passageiros' : 'passengers')}</span>
                            </span>
                            <span>•</span>
                            <span className="inline-flex items-center gap-0.5 text-emerald-600 font-semibold">
                              <Clock className="w-3 h-3" />
                              <span>{cat.estimatedArrivalMins} {language === 'PT' ? 'min' : 'min away'}</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Estimated Fare */}
                      <div className="text-right shrink-0">
                        <div className="text-base font-black text-slate-900">
                          ${cat.baseEstimatedFare}
                        </div>
                        <span className="text-[9px] uppercase font-bold text-slate-400">
                          {language === 'PT' ? 'Est. Demo' : 'Demo Est.'}
                        </span>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-600 font-medium line-clamp-2 mt-2 leading-tight">
                      {catDesc}
                    </p>

                    <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500">
                      <span className="truncate">{cat.vehicleExample}</span>
                      <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
                        {language === 'PT' ? 'Disponível' : 'Available'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Disclaimer Badge */}
            <div className="text-[11px] font-medium text-slate-500 bg-slate-100/90 border border-slate-200/90 rounded-xl px-3 py-2 flex items-center gap-2">
              <Info className="w-4 h-4 text-slate-400 shrink-0" />
              <span>{t.demoRideNotice}</span>
            </div>
          </div>

          {/* Island Visual Map Placeholder Preview */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-xs space-y-2.5" id="mv-go-map-preview">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                <Route className="w-3.5 h-3.5 text-[#0284C7]" />
                <span>{language === 'PT' ? 'Prévia da Rota e Motoristas em Martha’s Vineyard' : 'Route & Available Island Drivers Preview'}</span>
              </div>
              <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full bg-sky-100 text-[#0284C7]">
                Google Maps Ready
              </span>
            </div>

            {/* Stylized Island Map Canvas */}
            <div className="relative h-44 sm:h-52 w-full rounded-xl bg-gradient-to-br from-sky-100/70 via-blue-50/50 to-emerald-50/40 border border-slate-200 overflow-hidden flex items-center justify-center">
              {/* Island contour representation */}
              <svg className="absolute inset-0 w-full h-full opacity-35" viewBox="0 0 400 200" preserveAspectRatio="none">
                <path
                  d="M 50 140 Q 90 90, 160 80 T 260 60 T 350 110 T 320 160 T 210 170 T 90 170 Z"
                  fill="#0284C7"
                  opacity="0.15"
                />
                <path
                  d="M 330 110 Q 370 120, 385 140 T 360 160 Z"
                  fill="#0284C7"
                  opacity="0.12"
                />
                {/* Simulated Road Line */}
                <path
                  d="M 120 90 Q 180 110, 240 100 T 300 135"
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth="3"
                  strokeDasharray="4 4"
                  opacity="0.8"
                />
              </svg>

              {/* Simulated Driver Markers across towns */}
              <div className="absolute top-1/4 left-1/3 flex items-center gap-1 bg-white/95 px-2 py-0.5 rounded-full shadow-xs border border-slate-200 text-[10px] font-bold text-slate-800 animate-pulse">
                <Car className="w-3 h-3 text-[#0284C7]" />
                <span>Standard (5m)</span>
              </div>

              <div className="absolute top-1/3 right-1/4 flex items-center gap-1 bg-white/95 px-2 py-0.5 rounded-full shadow-xs border border-slate-200 text-[10px] font-bold text-slate-800">
                <CarFront className="w-3 h-3 text-amber-600" />
                <span>SUV (8m)</span>
              </div>

              {motorcycleAreaAvailable && (
                <div className="absolute bottom-1/4 left-1/4 flex items-center gap-1 bg-white/95 px-2 py-0.5 rounded-full shadow-xs border border-slate-200 text-[10px] font-bold text-slate-800">
                  <Bike className="w-3 h-3 text-emerald-600" />
                  <span>Moto (4m)</span>
                </div>
              )}

              {/* Pickup Pin */}
              <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md ring-4 ring-emerald-200">
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>
                <span className="text-[9px] font-extrabold bg-slate-900 text-white px-1.5 py-0.5 rounded mt-0.5 shadow-xs">
                  {language === 'PT' ? 'Partida' : 'Pickup'}
                </span>
              </div>

              {/* Destination Pin */}
              <div className="absolute bottom-1/3 right-1/3 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-md ring-4 ring-rose-200">
                  <MapPin className="w-2.5 h-2.5" />
                </div>
                <span className="text-[9px] font-extrabold bg-slate-900 text-white px-1.5 py-0.5 rounded mt-0.5 shadow-xs">
                  {language === 'PT' ? 'Destino' : 'Destination'}
                </span>
              </div>
            </div>
          </div>

          {/* Confirm & Request Button Card */}
          <div className="sticky bottom-20 z-20 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-slate-200 shadow-lg space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  {language === 'PT' ? 'Veículo Selecionado:' : 'Selected Vehicle:'}
                </div>
                <div className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-1.5">
                  {getVehicleIcon(selectedCategory, 'w-4 h-4 text-[#0284C7]')}
                  <span>{language === 'PT' ? currentCategoryObj.namePt : currentCategoryObj.name}</span>
                  <span className="text-xs font-semibold text-slate-500">
                    ({currentCategoryObj.estimatedArrivalMins} {language === 'PT' ? 'min' : 'mins'})
                  </span>
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  {language === 'PT' ? 'Tarifa Estimada:' : 'Estimated Fare:'}
                </div>
                <div className="text-xl sm:text-2xl font-black text-[#0284C7]">
                  ${currentCategoryObj.baseEstimatedFare}
                </div>
              </div>
            </div>

            <button
              type="button"
              id="mv-go-confirm-request-btn"
              onClick={handleRequestRide}
              className="w-full bg-[#0284C7] hover:bg-sky-600 text-white font-extrabold py-3 px-5 rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2 text-sm sm:text-base active:scale-98"
            >
              {rideMode === 'now' ? (
                <>
                  <Navigation className="w-5 h-5" />
                  <span>{t.requestRideBtn} • {language === 'PT' ? currentCategoryObj.namePt : currentCategoryObj.name}</span>
                </>
              ) : (
                <>
                  <Calendar className="w-5 h-5" />
                  <span>{t.scheduleRideBtn} • {scheduledDate} {scheduledTime}</span>
                </>
              )}
            </button>
          </div>
        </div>
      ) : (
        /* ACTIVE RIDE SIMULATION LIFECYCLE */
        <div className="space-y-4" id="mv-go-active-ride-simulation">
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-md space-y-5">
            {/* Status Header Badge */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-[#0284C7] bg-sky-100 px-2.5 py-1 rounded-full border border-sky-200">
                  MV GO • {language === 'PT' ? 'Simulação de Corrida' : 'Simulated Ride'}
                </span>
                <h2 className="text-lg sm:text-xl font-black text-slate-900 mt-2">
                  {rideStatus === 'searching' && t.lookingForDriverTitle}
                  {rideStatus === 'driver_found' && t.driverFoundTitle}
                  {rideStatus === 'driver_arriving' && t.driverArrivingTitle}
                  {rideStatus === 'ride_started' && t.rideStartedTitle}
                  {rideStatus === 'ride_completed' && t.rideCompletedTitle}
                </h2>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  {rideStatus === 'searching' && t.lookingForDriverSubtitle}
                  {rideStatus === 'driver_found' && (language === 'PT' ? 'Motorista aceitou sua solicitação.' : 'A local island driver has accepted your ride.')}
                  {rideStatus === 'driver_arriving' && (language === 'PT' ? 'Motorista a 3 minutos do local de partida.' : 'Driver is 3 minutes away from pickup.')}
                  {rideStatus === 'ride_started' && (language === 'PT' ? 'Em rota para seu destino.' : 'Heading to your destination on Martha’s Vineyard.')}
                  {rideStatus === 'ride_completed' && (language === 'PT' ? 'Obrigado por apoiar motoristas locais da ilha!' : 'Thank you for supporting Martha’s Vineyard local drivers!')}
                </p>
              </div>

              {rideStatus === 'searching' ? (
                <div className="w-10 h-10 rounded-full border-3 border-[#0284C7] border-t-transparent animate-spin shrink-0" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
              )}
            </div>

            {/* Stepper / Timeline */}
            <div className="flex items-center justify-between px-2 text-[10px] font-bold text-slate-400">
              <span className="text-[#0284C7]">1. {language === 'PT' ? 'Buscando' : 'Searching'}</span>
              <span>→</span>
              <span className={['driver_found', 'driver_arriving', 'ride_started', 'ride_completed'].includes(rideStatus) ? 'text-[#0284C7]' : ''}>2. {language === 'PT' ? 'Encontrado' : 'Found'}</span>
              <span>→</span>
              <span className={['driver_arriving', 'ride_started', 'ride_completed'].includes(rideStatus) ? 'text-[#0284C7]' : ''}>3. {language === 'PT' ? 'A Caminho' : 'Arriving'}</span>
              <span>→</span>
              <span className={['ride_started', 'ride_completed'].includes(rideStatus) ? 'text-[#0284C7]' : ''}>4. {language === 'PT' ? 'Em Viagem' : 'En Route'}</span>
              <span>→</span>
              <span className={rideStatus === 'ride_completed' ? 'text-emerald-600' : ''}>5. {language === 'PT' ? 'Concluída' : 'Done'}</span>
            </div>

            {/* Driver Profile Card (Shown once found) */}
            {activeDriver && rideStatus !== 'searching' && (
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/90 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={activeDriver.photo}
                      alt={activeDriver.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-xs"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                        <span>{activeDriver.name}</span>
                        <span className="inline-flex items-center gap-0.5 text-amber-500 font-black text-xs">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{activeDriver.rating}</span>
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 font-medium">
                        {activeDriver.islandResidentSince}
                      </div>
                    </div>
                  </div>

                  <a
                    href={`tel:${activeDriver.phone}`}
                    className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-xs hover:bg-emerald-700 transition-colors"
                    title="Call Driver"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-200/80">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">{language === 'PT' ? 'Veículo' : 'Vehicle'}</span>
                    <span className="font-bold text-slate-800">{activeDriver.vehicleModel}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">{language === 'PT' ? 'Placa' : 'License Plate'}</span>
                    <span className="font-bold text-slate-800 bg-white px-2 py-0.5 rounded border border-slate-200 inline-block font-mono">
                      {activeDriver.vehiclePlate}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Route summary */}
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-600 mt-1 shrink-0" />
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">{language === 'PT' ? 'Partida' : 'Pickup'}</span>
                  <span className="font-semibold text-slate-800">{pickup}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-600 mt-1 shrink-0" />
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">{language === 'PT' ? 'Destino' : 'Destination'}</span>
                  <span className="font-semibold text-slate-800">{destination}</span>
                </div>
              </div>
            </div>

            {/* Interactive Simulation Controls */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setRideStatus('idle');
                  setActiveDriver(null);
                }}
                className="text-xs font-bold text-rose-600 hover:text-rose-700 py-2 px-3 rounded-xl hover:bg-rose-50 transition-colors"
                id="mv-go-cancel-ride-btn"
              >
                {t.cancelRideBtn}
              </button>

              <div className="flex items-center gap-2">
                {rideStatus === 'driver_arriving' && (
                  <button
                    type="button"
                    onClick={() => setRideStatus('ride_started')}
                    className="text-xs font-bold bg-[#0284C7] text-white py-2 px-3 rounded-xl shadow-xs hover:bg-sky-600 transition-colors"
                  >
                    {language === 'PT' ? 'Avançar: Iniciar Corrida' : 'Advance: Start Ride'}
                  </button>
                )}

                {rideStatus === 'ride_started' && (
                  <button
                    type="button"
                    onClick={() => setRideStatus('ride_completed')}
                    className="text-xs font-bold bg-emerald-600 text-white py-2 px-3 rounded-xl shadow-xs hover:bg-emerald-700 transition-colors"
                  >
                    {language === 'PT' ? 'Avançar: Concluir Corrida' : 'Advance: Complete Ride'}
                  </button>
                )}

                {rideStatus === 'ride_completed' && (
                  <button
                    type="button"
                    onClick={() => {
                      setRideStatus('idle');
                      setActiveDriver(null);
                    }}
                    className="text-xs font-bold bg-[#0284C7] text-white py-2 px-4 rounded-xl shadow-xs hover:bg-sky-600 transition-colors"
                  >
                    {t.newRideBtn}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DRIVER SUBSCRIPTION / BUSINESS MODEL BANNER */}
      <div 
        id="mv-go-driver-model-card"
        className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-xs space-y-4"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-black tracking-wider text-[#0284C7] bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-200/60">
              {language === 'PT' ? 'Modelo Inovador Para Martha’s Vineyard' : 'Groundbreaking Local Model'}
            </span>
            <h3 className="text-base sm:text-lg font-black text-slate-900 font-['Plus_Jakarta_Sans']">
              {language === 'PT' ? 'MV GO: Modelo com Foco no Motorista' : 'MV GO A Driver-First Model'}
            </h3>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              {language === 'PT'
                ? 'Ao contrário de aplicativos corporativos que retêm 25–35% de cada corrida, o MV GO foi criado em torno de uma associação de motoristas simples e previsível.'
                : 'Unlike corporate apps taking 25–35% of every ride, MV GO is built around a simple, predictable driver membership.'}
            </p>
          </div>

          <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <DollarSign className="w-6 h-6 stroke-[2.5]" />
          </div>
        </div>

        {/* 3 Core Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/70">
            <div className="text-xs font-black text-slate-900">
              {language === 'PT' ? 'Você Fica com a Sua Corrida' : 'You Keep Your Fare'}
            </div>
            <div className="text-[11px] text-slate-500 font-medium mt-0.5">
              {language === 'PT'
                ? 'O valor pago pelo passageiro vai para seus ganhos de motorista, sujeito a impostos aplicáveis, taxas e exigências de Massachusetts.'
                : "Your rider's fare goes to your driver earnings, subject to applicable taxes, fees, and Massachusetts requirements."}
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/70">
            <div className="text-xs font-black text-slate-900">
              {language === 'PT' ? 'Zero Comissões' : 'Zero Commission'}
            </div>
            <div className="text-[11px] text-slate-500 font-medium mt-0.5">
              {language === 'PT' ? 'Sem porcentagens retidas por viagem ou taxa surpresa.' : 'No arbitrary surge cuts or hidden percentage deductions.'}
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/70">
            <div className="text-xs font-black text-slate-900">
              {language === 'PT' ? 'Assinatura Mensal Simples' : 'Simple Monthly Membership'}
            </div>
            <div className="text-[11px] text-slate-500 font-medium mt-0.5">
              {language === 'PT'
                ? 'Uma assinatura mensal previsível em vez de uma porcentagem retirada de cada corrida.'
                : 'A predictable monthly membership instead of a percentage taken from every ride.'}
            </div>
          </div>
        </div>

        {/* Driver Network Ecosystem */}
        <div className="p-3 rounded-2xl bg-sky-50/60 border border-sky-100 flex items-center justify-between gap-3">
          <div className="text-xs font-semibold text-slate-700">
            <span className="font-bold text-slate-900">
              {language === 'PT' ? 'Feito para os Motoristas da Ilha:' : 'Built for Island Drivers'}
            </span>{' '}
            {language === 'PT'
              ? 'Acolhendo taxistas locais, motoristas independentes, frotas de luxo, vans para grupos e operadores de mobilidade.'
              : 'Welcoming island taxi drivers, independent drivers, luxury fleets, group vans & mobility operators.'}
          </div>
          <button
            type="button"
            onClick={() => setShowDriverModal(true)}
            className="text-xs font-extrabold text-[#0284C7] hover:underline shrink-0"
          >
            {language === 'PT' ? 'Saiba Mais' : 'Learn More'}
          </button>
        </div>
      </div>

      {/* DRIVER ONBOARDING / FUTURE READY MODAL */}
      {showDriverModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-5 sm:p-6 border border-slate-200 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#0284C7] text-white flex items-center justify-center font-black text-xs">
                  GO
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">
                    {language === 'PT' ? 'Dirija com o MV GO' : 'Drive with MV GO'}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {language === 'PT' ? 'Portal de Motoristas Parceiros de Martha’s Vineyard' : 'Martha’s Vineyard Driver Partner Portal'}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowDriverModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Architecture Explainer */}
            <div className="text-xs text-slate-600 space-y-2">
              <p className="font-semibold text-slate-800">
                {language === 'PT'
                  ? 'O MV GO foi planejado para empoderar a comunidade de transporte de Martha’s Vineyard:'
                  : 'MV GO is engineered to empower Martha’s Vineyard transportation community:'}
              </p>

              <div className="space-y-1.5 pl-2 border-l-2 border-sky-400 text-[11px]">
                <div>• <strong>{language === 'PT' ? 'Cadastro do Motorista:' : 'Driver Profile:'}</strong> {language === 'PT' ? 'Foto, biografia e histórico de residência na ilha.' : 'Photo, bio & island residency history.'}</div>
                <div>• <strong>{language === 'PT' ? 'Verificação de Habilitação:' : 'License Verification:'}</strong> {language === 'PT' ? 'Upload seguro de CNH de Massachusetts e inspeção veicular.' : 'Secure Massachusetts driver’s license & vehicle inspection upload.'}</div>
                <div>• <strong>{language === 'PT' ? 'Registro Veicular:' : 'Vehicle Registry:'}</strong> {language === 'PT' ? 'Standard, SUV, Luxo, Van ou Moto.' : 'Standard, SUV, Luxury, Van or Motorcycle.'}</div>
                <div>• <strong>{language === 'PT' ? 'Controle de Disponibilidade:' : 'Availability Control:'}</strong> {language === 'PT' ? 'Fique online/offline quando quiser, aceite ou rejeite corridas.' : 'Go online/offline anytime, accept or reject ride requests.'}</div>
                <div>• <strong>{language === 'PT' ? 'Ganhos Diretos:' : 'Direct Earnings:'}</strong> {language === 'PT' ? 'Acompanhe seus rendimentos e viagens com total transparência.' : 'Track full driver earnings with transparent island operations.'}</div>
              </div>
            </div>

            {/* Simulated Driver Sign-Up Preview */}
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-2.5">
              <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-[#0284C7]" />
                <span>{language === 'PT' ? 'Pré-Registro de Motorista Local (Demonstração)' : 'Local Driver Early Interest (Preview)'}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">{language === 'PT' ? 'Nome Completo' : 'Full Name'}</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Mateo Silva"
                    defaultValue="Mateo Silva"
                    className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-medium" 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">{language === 'PT' ? 'Telefone / WhatsApp' : 'Phone / WhatsApp'}</label>
                  <input 
                    type="text" 
                    placeholder="(508) 555-0142"
                    defaultValue="(508) 555-0142"
                    className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-medium" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">{language === 'PT' ? 'Tipo de Veículo' : 'Vehicle Category'}</label>
                <select className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-medium">
                  <option>🚗 Standard (Sedan / Regular Car)</option>
                  <option>🚙 SUV (Spacious & Luggage)</option>
                  <option>✨ Luxury (Executive & Premium)</option>
                  <option>🚐 Van (Large Groups & Wedding Shuttles)</option>
                  <option>🏍️ Motorcycle (Solo Scenic Island Rides)</option>
                </select>
              </div>

              <div className="p-2 bg-emerald-50 rounded-lg border border-emerald-200 text-[11px] font-semibold text-emerald-800">
                {language === 'PT'
                  ? '✓ Modelo com Assinatura Fixa: Pagamentos transparentes e conexão direta com passageiros.'
                  : '✓ Flat Monthly Subscription Model: Transparent rates and direct local connection.'}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                alert(
                  language === 'PT' 
                    ? 'Obrigado pelo interesse no MV GO! Arquitetura pronta para integração com Firebase Auth & cadastro de motoristas.' 
                    : 'Thank you for your interest in MV GO! Architecture ready for Firebase Auth & driver onboarding.'
                );
                setShowDriverModal(false);
              }}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-colors"
            >
              {language === 'PT' ? 'Enviar Demonstração de Interesse' : 'Submit Driver Interest (Preview)'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

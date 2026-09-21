import React, { useState, useMemo } from 'react';
import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  InfoWindow
} from '@vis.gl/react-google-maps';
import { useApp } from '../context/AppContext';
import { TOWNS } from '../data/towns';
import { TownId, Business } from '../types';
import { getBusinessStatus } from '../utils/statusHelper';
import {
  MARTHAS_VINEYARD_CENTER,
  TOWN_COORDINATES,
  getBusinessCoordinates
} from '../utils/mapCoordinates';
import {
  MapPin,
  Compass,
  Star,
  Clock,
  Phone,
  ArrowRight,
  Sparkles,
  Layers,
  Filter,
  Check
} from 'lucide-react';

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyDGyJa6IfmcqWR3fwcU2HePn3OBCzbn5_8';

export const GoogleMapView: React.FC = () => {
  const {
    publicBusinesses,
    language,
    t,
    selectBusiness
  } = useApp();

  const [selectedTown, setSelectedTown] = useState<TownId | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [onlyOpenNow, setOnlyOpenNow] = useState(false);
  const [activeBusiness, setActiveBusiness] = useState<Business | null>(null);

  // Map viewport center and zoom state
  const [mapCenter, setMapCenter] = useState<{ lat: number; lng: number }>(MARTHAS_VINEYARD_CENTER);
  const [mapZoom, setMapZoom] = useState<number>(11);

  // Filtered businesses to display on map
  const visibleBusinesses = useMemo(() => {
    return publicBusinesses.filter(b => {
      if (selectedTown !== 'all' && b.town !== selectedTown) {
        return false;
      }
      if (onlyOpenNow) {
        const st = getBusinessStatus(b, language);
        if (st.status !== 'open') return false;
      }
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'brazilian') {
          const isBr = b.categories.some(c => c.toLowerCase().includes('brazilian')) ||
                       (b.cuisines && b.cuisines.some(c => c.toLowerCase().includes('brazilian'))) ||
                       b.languagesSpoken.some(l => l.toLowerCase().includes('português'));
          if (!isBr) return false;
        } else if (selectedCategory === 'chappy') {
          if (b.town !== 'chappaquiddick' && !b.categories.includes('Chappaquiddick')) return false;
        } else if (selectedCategory === 'food') {
          const isFood = b.categories.some(c => ['Restaurants', 'Bakeries', 'Seafood', 'Pizza', 'Coffee Shops'].includes(c));
          if (!isFood) return false;
        } else if (selectedCategory === 'trades') {
          const isTrade = b.categories.some(c => ['Home & Repair', 'Cleaning', 'Plumber', 'Landscaping', 'Automotive & Marine', 'Services'].includes(c));
          if (!isTrade) return false;
        } else if (selectedCategory === 'grocery') {
          const isGroc = b.categories.some(c => ['Grocery', 'Specialty Food', 'Fish Market', 'Butcher'].includes(c));
          if (!isGroc) return false;
        }
      }
      return true;
    });
  }, [publicBusinesses, selectedTown, selectedCategory, onlyOpenNow, language]);

  // Handle town selection: updates filter and pans map smoothly
  const handleTownClick = (townId: TownId | 'all') => {
    setSelectedTown(townId);
    setActiveBusiness(null);
    if (townId === 'all') {
      setMapCenter(MARTHAS_VINEYARD_CENTER);
      setMapZoom(11);
    } else {
      const coords = TOWN_COORDINATES[townId];
      if (coords) {
        setMapCenter(coords);
        setMapZoom(townId === 'chappaquiddick' ? 13 : 14);
      }
    }
  };

  // Color-coded Pin styling for different categories
  const getPinColors = (b: Business) => {
    if (b.town === 'chappaquiddick') {
      return { background: '#0284C7', borderColor: '#0369A1', glyphColor: '#FFFFFF' };
    }
    if (b.categories.includes('Brazilian') || b.languagesSpoken.includes('Português')) {
      return { background: '#059669', borderColor: '#047857', glyphColor: '#FFFFFF' };
    }
    if (b.categories.some(c => ['Restaurants', 'Seafood', 'Bakeries', 'Pizza', 'Coffee Shops'].includes(c))) {
      return { background: '#EA580C', borderColor: '#C2410C', glyphColor: '#FFFFFF' };
    }
    if (b.categories.some(c => ['Home & Repair', 'Cleaning', 'Plumber', 'Landscaping', 'Automotive & Marine'].includes(c))) {
      return { background: '#4F46E5', borderColor: '#3730A3', glyphColor: '#FFFFFF' };
    }
    return { background: '#0F172A', borderColor: '#020617', glyphColor: '#FFFFFF' };
  };

  return (
    <div className="pb-24 max-w-6xl mx-auto px-3 sm:px-6 space-y-4 sm:space-y-6" id="google-map-page-view">
      {/* Header */}
      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-xl bg-sky-100 text-[#0284C7]">
              <MapPin className="w-5 h-5" />
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {language === 'PT' ? 'Mapa Interativo de Martha’s Vineyard & Chapi' : 'Interactive Map of Martha’s Vineyard & Chapi'}
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            {language === 'PT' 
              ? `${visibleBusinesses.length} locais encontrados no mapa oficial Google Maps` 
              : `${visibleBusinesses.length} verified island spots rendered on official Google Maps`}
          </p>
        </div>

        {/* Status Tag */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOnlyOpenNow(!onlyOpenNow)}
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-semibold border transition-all ${
              onlyOpenNow 
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs' 
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${onlyOpenNow ? 'bg-white animate-pulse' : 'bg-emerald-500'}`} />
            {language === 'PT' ? 'Aberto Agora' : 'Open Now'}
          </button>
        </div>
      </div>

      {/* Town Selectors (Horizontal Pill Bar) */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 no-scrollbar scroll-smooth">
          <button
            type="button"
            onClick={() => handleTownClick('all')}
            className={`shrink-0 text-xs px-3.5 py-1.5 rounded-full border transition-all font-medium ${
              selectedTown === 'all'
                ? 'bg-slate-900 text-white border-slate-900 font-bold shadow-xs'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {language === 'PT' ? 'Toda a Ilha' : 'Entire Island'}
          </button>
          {TOWNS.map(town => {
            const isSelected = selectedTown === town.id;
            return (
              <button
                key={town.id}
                type="button"
                onClick={() => handleTownClick(town.id)}
                className={`shrink-0 text-xs px-3.5 py-1.5 rounded-full border transition-all font-medium flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#0284C7] text-white border-[#0284C7] font-bold shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {town.id === 'chappaquiddick' && <span>⚓</span>}
                <span>{language === 'PT' ? town.namePt : town.name}</span>
              </button>
            );
          })}
        </div>

        {/* Category Quick Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
          {[
            { id: 'all', label: language === 'PT' ? 'Todas Categorias' : 'All Categories' },
            { id: 'brazilian', label: '🇧🇷 Brasil & Português' },
            { id: 'chappy', label: '⚓ Chappaquiddick (Chapi)' },
            { id: 'food', label: language === 'PT' ? 'Restaurantes & Cafés' : 'Food & Cafes' },
            { id: 'grocery', label: language === 'PT' ? 'Mercados & Peixarias' : 'Markets & Seafood' },
            { id: 'trades', label: language === 'PT' ? 'Serviços & Obras' : 'Trades & Services' }
          ].map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.id);
                setActiveBusiness(null);
              }}
              className={`shrink-0 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-slate-800 text-white border-slate-800'
                  : 'bg-slate-100 text-slate-600 border-transparent hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Google Maps Canvas */}
      <div 
        className="w-full h-[460px] sm:h-[580px] rounded-3xl overflow-hidden shadow-lg border border-slate-200/90 relative bg-slate-100"
        id="google-maps-canvas-container"
      >
        <APIProvider apiKey={API_KEY} libraries={['marker', 'places']}>
          <Map
            center={mapCenter}
            zoom={mapZoom}
            mapId="DEMO_MAP_ID"
            gestureHandling="greedy"
            disableDefaultUI={false}
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            style={{ width: '100%', height: '100%' }}
            onCameraChanged={(ev) => {
              setMapCenter(ev.detail.center);
              setMapZoom(ev.detail.zoom);
            }}
          >
            {visibleBusinesses.map(business => {
              const coords = getBusinessCoordinates(business);
              const pinColors = getPinColors(business);
              const isSelected = activeBusiness?.id === business.id;

              return (
                <AdvancedMarker
                  key={business.id}
                  position={coords}
                  title={business.name}
                  onClick={() => setActiveBusiness(business)}
                >
                  <Pin
                    background={isSelected ? '#DC2626' : pinColors.background}
                    borderColor={isSelected ? '#991B1B' : pinColors.borderColor}
                    glyphColor={pinColors.glyphColor}
                    scale={isSelected ? 1.3 : 1.0}
                  />
                </AdvancedMarker>
              );
            })}

            {/* Interactive InfoWindow on selected marker */}
            {activeBusiness && (
              <InfoWindow
                position={getBusinessCoordinates(activeBusiness)}
                onCloseClick={() => setActiveBusiness(null)}
                pixelOffset={[0, -32]}
              >
                <div className="p-1 max-w-[260px] space-y-2 text-slate-900" id="map-infowindow-content">
                  <div className="relative h-24 w-full rounded-xl overflow-hidden bg-slate-100">
                    <img
                      src={activeBusiness.coverImage}
                      alt={activeBusiness.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-md bg-slate-900/80 backdrop-blur-md text-[10px] font-bold text-white capitalize">
                      {activeBusiness.town.replace('-', ' ')}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-slate-900 line-clamp-1">
                      {activeBusiness.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">
                      {language === 'PT' && activeBusiness.descriptionPt
                        ? activeBusiness.descriptionPt
                        : activeBusiness.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-[11px]">
                    <div className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3 h-3 fill-amber-400" />
                      <span>{activeBusiness.rating?.toFixed(1) || '5.0'}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => selectBusiness(activeBusiness.id)}
                      className="inline-flex items-center gap-1 font-bold text-[#0284C7] hover:underline"
                    >
                      <span>{language === 'PT' ? 'Ver Perfil' : 'View Profile'}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </InfoWindow>
            )}
          </Map>
        </APIProvider>

        {/* Overlay Notice for Demo Key */}
        <div className="absolute bottom-4 left-4 bg-slate-950/80 backdrop-blur-md text-white text-[11px] px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-2 pointer-events-none shadow-md">
          <Sparkles className="w-3.5 h-3.5 text-sky-400 shrink-0" />
          <span>Google Maps Platform • Martha’s Vineyard & Chapi</span>
        </div>
      </div>

      {/* Quick Location Grid Below Map */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold text-slate-900 flex items-center justify-between">
          <span>{language === 'PT' ? 'Cidades & Regiões no Mapa' : 'Towns & Regions on the Map'}</span>
          <span className="text-xs text-slate-400 font-normal">
            {language === 'PT' ? 'Clique para focar' : 'Tap to focus'}
          </span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
          {TOWNS.map(town => {
            const count = publicBusinesses.filter(b => b.town === town.id).length;
            const isSelected = selectedTown === town.id;
            return (
              <button
                key={town.id}
                type="button"
                onClick={() => handleTownClick(town.id)}
                className={`p-3 rounded-2xl border text-left transition-all relative overflow-hidden group ${
                  isSelected
                    ? 'border-[#0284C7] bg-sky-50/70 ring-2 ring-sky-200 shadow-xs'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 group-hover:text-[#0284C7] transition-colors">
                    {language === 'PT' ? town.namePt : town.name}
                  </span>
                  {town.id === 'chappaquiddick' && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-amber-100 text-amber-800 font-bold">
                      Chapi
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  {count} {language === 'PT' ? 'locais' : 'spots'}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

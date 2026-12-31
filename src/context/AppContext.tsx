import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { 
  Language, 
  ActiveTab, 
  Business, 
  FilterState, 
  UserRole,
  TownId,
  TripPlan
} from '../types';
import { SAMPLE_BUSINESSES } from '../data/sampleBusinesses';
import { DEFAULT_SAVED_TRIPS } from '../data/tripData';
import { translations } from '../translations';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations['EN'];
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  selectedBusinessId: string | null;
  selectBusiness: (id: string | null) => void;
  businesses: Business[];
  publicBusinesses: Business[];
  favorites: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  filterState: FilterState;
  updateFilter: (partial: Partial<FilterState>) => void;
  resetFilters: () => void;
  quickSearch: (term: string) => void;
  selectTown: (townId: TownId | 'all') => void;
  selectCategory: (categoryName: string | 'all') => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  submitNewBusiness: (data: Partial<Business>) => string;
  approveBusiness: (id: string) => void;
  rejectBusiness: (id: string) => void;
  pendingCount: number;

  // MY TRIP State & Methods
  currentTrip: TripPlan | null;
  setCurrentTrip: React.Dispatch<React.SetStateAction<TripPlan | null>>;
  savedTrips: TripPlan[];
  saveTripToCollection: (trip: TripPlan) => void;
  deleteTripFromCollection: (id: string) => void;
  startTripExecution: (trip: TripPlan) => void;
  loadTripForEditing: (trip: TripPlan) => void;

  // MV GO Contextual Prefill
  mvGoPrefill: { pickup?: string; destination?: string } | null;
  setMvGoPrefill: (prefill: { pickup?: string; destination?: string } | null) => void;
  requestMvGoRideForStop: (pickup: string, destination: string) => void;
}

const initialFilters: FilterState = {
  searchQuery: '',
  town: 'all',
  category: 'all',
  cuisine: 'all',
  service: 'all',
  language: 'all',
  onlyOpenNow: false,
  onlySeasonal: false,
  onlyYearRound: false,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY_BIZ = 'mv_locals_businesses_v2';
const LOCAL_STORAGE_KEY_FAVS = 'mv_locals_favorites_v1';
const LOCAL_STORAGE_KEY_LANG = 'mv_locals_lang_v1';
const LOCAL_STORAGE_KEY_ROLE = 'mv_locals_role_v1';
const LOCAL_STORAGE_KEY_TRIPS = 'mv_locals_saved_trips_v1';
const LOCAL_STORAGE_KEY_CURRENT_TRIP = 'mv_locals_current_trip_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Language
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_LANG);
    return (['EN', 'PT', 'ES', 'FR', 'DE', 'IT'].includes(saved || '')) ? (saved as Language) : 'EN';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(LOCAL_STORAGE_KEY_LANG, lang);
  };

  const t = useMemo(() => {
    const selectedDict = (translations as any)[language] || {};
    return {
      ...translations.EN,
      ...selectedDict
    } as typeof translations['EN'];
  }, [language]);

  // Navigation & view
  const [activeTab, setActiveTabState] = useState<ActiveTab>('home');
  const [selectedBusinessId, setSelectedBusinessId] = useState<string | null>(null);

  const setActiveTab = (tab: ActiveTab) => {
    setActiveTabState(tab);
    if (tab !== 'business-detail') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const selectBusiness = (id: string | null) => {
    setSelectedBusinessId(id);
    if (id) {
      setActiveTabState('business-detail');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // User Role
  const [userRole, setUserRoleState] = useState<UserRole>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_ROLE);
    return (saved as UserRole) || 'local';
  });

  const setUserRole = (role: UserRole) => {
    setUserRoleState(role);
    localStorage.setItem(LOCAL_STORAGE_KEY_ROLE, role);
  };

  // Businesses (seeded with SAMPLE_BUSINESSES, plus user additions)
  const [businesses, setBusinesses] = useState<Business[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_BIZ);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Combine sample data to ensure fresh updates with user submissions
        const userCustom = parsed.filter((b: Business) => !b.isDemoData);
        return [...SAMPLE_BUSINESSES, ...userCustom];
      }
    } catch {
      // ignore parsing error
    }
    return SAMPLE_BUSINESSES;
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_BIZ, JSON.stringify(businesses));
  }, [businesses]);

  // Favorites
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_FAVS);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return ['demo-1', 'demo-3']; // Default with Brazilian Grill & Gingerbread Roastery
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_FAVS, JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  const isFavorite = (id: string) => favorites.includes(id);

  // Filters
  const [filterState, setFilterState] = useState<FilterState>(initialFilters);

  const updateFilter = (partial: Partial<FilterState>) => {
    setFilterState(prev => ({ ...prev, ...partial }));
  };

  const resetFilters = () => {
    setFilterState(initialFilters);
  };

  const quickSearch = (term: string) => {
    setFilterState(prev => ({
      ...prev,
      searchQuery: term,
      onlyOpenNow: term.toLowerCase().includes('open now')
    }));
    setActiveTabState('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectTown = (townId: TownId | 'all') => {
    setFilterState(prev => ({
      ...prev,
      town: townId
    }));
    setActiveTabState('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectCategory = (categoryName: string | 'all') => {
    setFilterState(prev => ({
      ...prev,
      category: categoryName
    }));
    setActiveTabState('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Business Onboarding & Admin
  const submitNewBusiness = (data: Partial<Business>): string => {
    const newId = `user-biz-${Date.now()}`;
    const newBusiness: Business = {
      id: newId,
      isDemoData: false,
      name: data.name || 'Untitled Business',
      logo: data.logo || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=200&q=80',
      coverImage: data.coverImage || 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
      description: data.description || 'Locally owned Martha’s Vineyard business.',
      town: data.town || 'vineyard-haven',
      address: data.address || 'Martha’s Vineyard, MA',
      phone: data.phone || '(508) 693-0000',
      email: data.email || 'contact@mvlocals.demo',
      website: data.website || '',
      whatsapp: data.whatsapp || '',
      instagram: data.instagram || '',
      categories: data.categories && data.categories.length > 0 ? data.categories : ['Restaurants'],
      languagesSpoken: data.languagesSpoken && data.languagesSpoken.length > 0 ? data.languagesSpoken : ['English'],
      photos: data.photos && data.photos.length > 0 ? data.photos : [
        data.coverImage || 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80'
      ],
      approvalStatus: 'pending',
      submittedAt: new Date().toISOString(),
      ownerName: data.ownerName || 'Business Owner',
      distancePlaceholder: 'Martha’s Vineyard',
      hours: data.hours || {
        monday: '8:00 AM – 5:00 PM',
        tuesday: '8:00 AM – 5:00 PM',
        wednesday: '8:00 AM – 5:00 PM',
        thursday: '8:00 AM – 5:00 PM',
        friday: '8:00 AM – 5:00 PM',
        saturday: '9:00 AM – 2:00 PM',
        sunday: 'Closed',
      },
      seasonalSchedule: data.seasonalSchedule || {
        isSeasonal: false,
      }
    };

    setBusinesses(prev => [newBusiness, ...prev]);
    return newId;
  };

  const approveBusiness = (id: string) => {
    setBusinesses(prev => prev.map(b => b.id === id ? { ...b, approvalStatus: 'approved' } : b));
  };

  const rejectBusiness = (id: string) => {
    setBusinesses(prev => prev.map(b => b.id === id ? { ...b, approvalStatus: 'rejected' } : b));
  };

  // Only approved businesses appear publicly
  const publicBusinesses = useMemo(() => {
    return businesses.filter(b => b.approvalStatus === 'approved');
  }, [businesses]);

  const pendingCount = useMemo(() => {
    return businesses.filter(b => b.approvalStatus === 'pending').length;
  }, [businesses]);

  // ==========================================
  // MY TRIP State & Methods
  // ==========================================
  const [savedTrips, setSavedTrips] = useState<TripPlan[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_TRIPS);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        console.error('Failed to parse saved trips', e);
      }
    }
    return DEFAULT_SAVED_TRIPS;
  });

  const [currentTrip, setCurrentTrip] = useState<TripPlan | null>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_CURRENT_TRIP);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse current trip', e);
      }
    }
    return DEFAULT_SAVED_TRIPS[0] || null;
  });

  useEffect(() => {
    if (currentTrip) {
      localStorage.setItem(LOCAL_STORAGE_KEY_CURRENT_TRIP, JSON.stringify(currentTrip));
    }
  }, [currentTrip]);

  const saveTripToCollection = (trip: TripPlan) => {
    const updated = { ...trip, updatedAt: new Date().toISOString() };
    setSavedTrips(prev => {
      const existsIndex = prev.findIndex(t => t.id === updated.id);
      let nextList: TripPlan[];
      if (existsIndex >= 0) {
        nextList = [...prev];
        nextList[existsIndex] = updated;
      } else {
        nextList = [updated, ...prev];
      }
      localStorage.setItem(LOCAL_STORAGE_KEY_TRIPS, JSON.stringify(nextList));
      return nextList;
    });
    setCurrentTrip(updated);
  };

  const deleteTripFromCollection = (id: string) => {
    setSavedTrips(prev => {
      const filtered = prev.filter(t => t.id !== id);
      localStorage.setItem(LOCAL_STORAGE_KEY_TRIPS, JSON.stringify(filtered));
      return filtered;
    });
    if (currentTrip?.id === id) {
      setCurrentTrip(null);
    }
  };

  const startTripExecution = (trip: TripPlan) => {
    const active = {
      ...trip,
      status: 'in_progress' as const,
      activeStopIndex: trip.activeStopIndex ?? 0,
      updatedAt: new Date().toISOString()
    };
    setCurrentTrip(active);
    saveTripToCollection(active);
    setActiveTab('trip-planner');
  };

  const loadTripForEditing = (trip: TripPlan) => {
    setCurrentTrip(trip);
    setActiveTab('trip-planner');
  };

  // ==========================================
  // MV GO Contextual Prefill & Deep Linking
  // ==========================================
  const [mvGoPrefill, setMvGoPrefill] = useState<{ pickup?: string; destination?: string } | null>(null);

  const requestMvGoRideForStop = (pickup: string, destination: string) => {
    setMvGoPrefill({ pickup, destination });
    setActiveTab('mv-go');
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t,
        activeTab,
        setActiveTab,
        selectedBusinessId,
        selectBusiness,
        businesses,
        publicBusinesses,
        favorites,
        toggleFavorite,
        isFavorite,
        filterState,
        updateFilter,
        resetFilters,
        quickSearch,
        selectTown,
        selectCategory,
        userRole,
        setUserRole,
        submitNewBusiness,
        approveBusiness,
        rejectBusiness,
        pendingCount,
        currentTrip,
        setCurrentTrip,
        savedTrips,
        saveTripToCollection,
        deleteTripFromCollection,
        startTripExecution,
        loadTripForEditing,
        mvGoPrefill,
        setMvGoPrefill,
        requestMvGoRideForStop,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { 
  TripInterestId, 
  TripDuration, 
  TripStop, 
  TripPlan 
} from '../types';
import { 
  TRIP_INTERESTS, 
  TRIP_TOWNS, 
  SAMPLE_STOP_CATALOG, 
  generateDemoItinerary,
  getDrivingRouteInfo,
  createTripFromCurated,
  normalizeTownKey,
  StopSuggestion
} from '../data/tripData';
import { SequentialStopSuggester } from './trip/SequentialStopSuggester';
import { PremiumPartnersRouteSection } from './trip/PremiumPartnersRouteSection';
import { CuratedRoadTripsList } from './trip/CuratedRoadTripsList';
import { InteractiveRouteMap } from './trip/InteractiveRouteMap';
import { MidRouteStopModal } from './trip/MidRouteStopModal';
import { 
  ArrowLeft, 
  Sparkles, 
  Check, 
  Clock, 
  MapPin, 
  Navigation, 
  Car, 
  Plus, 
  Trash2, 
  ArrowUp, 
  ArrowDown, 
  Bookmark, 
  Phone, 
  ExternalLink, 
  Share2, 
  Compass, 
  Play, 
  CheckCircle2, 
  AlertCircle,
  Calendar,
  Layers,
  ChevronRight,
  Info,
  SlidersHorizontal,
  Route,
  Radio,
  Search,
  LocateFixed,
  UtensilsCrossed,
  Coffee,
  Waves,
  History,
  XCircle,
  Edit3,
  X,
  RotateCcw
} from 'lucide-react';

const STARTING_TOWN_HUBS = [
  { id: 'Vineyard Haven', key: 'vineyard-haven', labelPt: 'Vineyard Haven (Porto Balsa)', labelEn: 'Vineyard Haven (Ferry Port)', descPt: 'Terminal de balsas Steamship Authority o ano todo', descEn: 'Year-round Steamship Authority Ferry Terminal', icon: '⚓', isFerryPort: true },
  { id: 'Oak Bluffs', key: 'oak-bluffs', labelPt: 'Oak Bluffs (Porto Balsa)', labelEn: 'Oak Bluffs (Ferry Port)', descPt: 'Porto de OB, Circuit Ave e Ocean Park', descEn: 'OB Harbor, Circuit Ave & Ocean Park', icon: '🎪', isFerryPort: true },
  { id: 'Edgartown', key: 'edgartown', labelPt: 'Edgartown', labelEn: 'Edgartown', descPt: 'Centro histórico, mansões e farol', descEn: 'Historic village, harbor & lighthouse', icon: '⛵', isFerryPort: false },
  { id: 'West Tisbury', key: 'west-tisbury', labelPt: 'West Tisbury', labelEn: 'West Tisbury', descPt: 'Coração rural da ilha e feiras', descEn: 'Rural heart of island & farmers market', icon: '🌾', isFerryPort: false },
  { id: 'Chilmark', key: 'chilmark', labelPt: 'Chilmark / Menemsha', labelEn: 'Chilmark / Menemsha', descPt: 'Porto de pescadores e pôr do sol', descEn: 'Fishing harbor & iconic sunset', icon: '🦞', isFerryPort: false },
  { id: 'Aquinnah', key: 'aquinnah', labelPt: 'Aquinnah', labelEn: 'Aquinnah', descPt: 'Falésias coloridas de Gay Head', descEn: 'Gay Head clay cliffs & lighthouse', icon: '🌅', isFerryPort: false }
];

// 2 Tourist spots per entry port
export const ARRIVAL_TOURIST_SPOTS: Record<string, Array<{
  id: string;
  name: string;
  category: string;
  categoryIcon: string;
  town: string;
  address: string;
  imageUrl: string;
  time: string;
  descPt: string;
  descEn: string;
  notes: string;
  tagPt: string;
  tagEn: string;
}>> = {
  'Vineyard Haven': [
    {
      id: 'vh-arrival-1',
      name: 'Owen Park Beach & Harbor Lookout',
      category: 'Outdoor & Scenic',
      categoryIcon: '🏖️',
      town: 'Vineyard Haven',
      address: '15 Owen Park Way, Vineyard Haven, MA 02568',
      imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
      time: '9:30 AM',
      tagPt: '🏖️ 3 min da balsa',
      tagEn: '🏖️ 3m from ferry',
      descPt: 'Praia calma e mirante dos veleiros na saída dos carros da balsa.',
      descEn: 'Scenic harbor overlook with calm sandy beach next to the ferry.',
      notes: 'Primeira parada relaxante logo após desembarcar o carro no porto de Vineyard Haven.'
    },
    {
      id: 'vh-arrival-2',
      name: 'West Chop Lighthouse & Historic Main St',
      category: 'Historic Place',
      categoryIcon: '🏛️',
      town: 'Vineyard Haven',
      address: 'West Chop Rd, Vineyard Haven, MA 02568',
      imageUrl: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
      time: '10:15 AM',
      tagPt: '🏛️ 6 min de carro',
      tagEn: '🏛️ 6m drive',
      descPt: 'Farol histórico de 1838 e comércio charmoso da Main Street de Tisbury.',
      descEn: 'Historic 1838 lighthouse on the north tip and charming village street.',
      notes: 'Vista costeira do som de Vineyard e arquitetura clássica dos capitães da ilha.'
    }
  ],
  'Oak Bluffs': [
    {
      id: 'ob-arrival-1',
      name: 'Historic Gingerbread Cottages (Camp Ground)',
      category: 'Historic Place',
      categoryIcon: '🏛️',
      town: 'Oak Bluffs',
      address: 'Camp Meeting Association, Oak Bluffs, MA 02557',
      imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
      time: '9:30 AM',
      tagPt: '🏛️ 3 min da balsa',
      tagEn: '🏛️ 3m from ferry',
      descPt: 'Mais de 300 casinhas vitorianas coloridas de conto de fadas e Tabernacle.',
      descEn: 'Over 300 colorful Victorian gingerbread cottages and Tabernacle.',
      notes: 'Um dos pontos turísticos mais fotografados do mundo em Martha’s Vineyard.'
    },
    {
      id: 'ob-arrival-2',
      name: 'Flying Horses Carousel & Ocean Park',
      category: 'Family & Scenic',
      categoryIcon: '🎠',
      town: 'Oak Bluffs',
      address: '15 Lake Ave, Oak Bluffs, MA 02557',
      imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
      time: '10:15 AM',
      tagPt: '🎠 2 min da balsa',
      tagEn: '🎠 2m from ferry',
      descPt: 'O carrossel de madeira mais antigo dos EUA e gramado aberto à beira-mar.',
      descEn: 'Oldest continuously operating platform carousel in the US (1876).',
      notes: 'Tradição da ilha onde crianças e adultos tentam pegar o anel de bronze.'
    }
  ]
};

export const TripPlannerView: React.FC = () => {
  const { 
    language, 
    t, 
    setActiveTab, 
    currentTrip, 
    setCurrentTrip, 
    savedTrips,
    deleteTripFromCollection,
    loadTripForEditing,
    saveTripToCollection,
    startTripExecution,
    requestMvGoRideForStop 
  } = useApp();

  // Mode: 'planner' (form), 'itinerary' (results), 'active' (in-progress trip)
  const [viewMode, setViewMode] = useState<'planner' | 'itinerary' | 'active'>(() => {
    if (currentTrip?.status === 'in_progress') return 'active';
    return 'planner';
  });

  // Planner Sub-Tab: 'sequential' (road trip builder), 'curated' (1-click loops), 'form' (interest checkboxes)
  const [plannerSubTab, setPlannerSubTab] = useState<'sequential' | 'curated' | 'form'>('sequential');
  const [selectedStartingTown, setSelectedStartingTown] = useState<string>('Vineyard Haven');
  const [isLiveLocationActive, setIsLiveLocationActive] = useState<boolean>(false);
  const [liveLocationLabel, setLiveLocationLabel] = useState<string | null>(null);
  
  // Starting Time of Day (e.g. 11:30 AM for lunch, 9:00 AM for morning)
  const [startingTime, setStartingTime] = useState<string>('11:30 AM');

  // Mid-Route & Stop Addition Modal State
  const [midRouteModalState, setMidRouteModalState] = useState<{
    isOpen: boolean;
    insertIndex: number;
    fromStop?: TripStop;
    toStop?: TripStop;
    estimatedTime?: string;
  }>({
    isOpen: false,
    insertIndex: 0
  });

  // Planner Form State
  const [selectedInterests, setSelectedInterests] = useState<TripInterestId[]>([
    'coffee_bakeries',
    'historic_places',
    'restaurants',
    'beaches',
    'ice_cream_desserts'
  ]);
  const [selectedTowns, setSelectedTowns] = useState<string[]>(['vineyard-haven', 'oak-bluffs', 'edgartown']);
  const [selectedDuration, setSelectedDuration] = useState<TripDuration>('one_day');
  const [customHours, setCustomHours] = useState<number>(6);

  // Active Stop Tracking
  const [activeStopIndex, setActiveStopIndex] = useState<number>(currentTrip?.activeStopIndex || 0);

  // UI Modals & Add Stop States
  const [showAddStopModal, setShowAddStopModal] = useState<boolean>(false);
  const [addStopTargetIndex, setAddStopTargetIndex] = useState<number>(0);
  const [addStopActiveTab, setAddStopActiveTab] = useState<'catalog' | 'custom'>('catalog');
  const [addStopSearchQuery, setAddStopSearchQuery] = useState<string>('');
  const [addStopCategoryFilter, setAddStopCategoryFilter] = useState<string>('all');
  const [showOriginModal, setShowOriginModal] = useState<boolean>(false);
  const [customOriginInput, setCustomOriginInput] = useState<string>('');
  const [showHistoryModal, setShowHistoryModal] = useState<boolean>(false);
  const [showCancelConfirmModal, setShowCancelConfirmModal] = useState<boolean>(false);
  const [showDirectionsModal, setShowDirectionsModal] = useState<TripStop | null>(null);
  const [saveSuccessNotice, setSaveSuccessNotice] = useState<boolean>(false);
  const [editingTimeStopId, setEditingTimeStopId] = useState<string | null>(null);
  const [newStopCategory, setNewStopCategory] = useState<string>('Outdoor & Scenic');
  const [newStopName, setNewStopName] = useState<string>('');
  const [newStopTown, setNewStopTown] = useState<string>('Edgartown');
  const [newStopTime, setNewStopTime] = useState<string>('4:00 PM');
  const [showMapPreview, setShowMapPreview] = useState<boolean>(true);
  const [showSaveAnotherDayModal, setShowSaveAnotherDayModal] = useState<boolean>(false);
  const [showNavigationAppsModal, setShowNavigationAppsModal] = useState<boolean>(false);
  const [scheduleTripDate, setScheduleTripDate] = useState<string>('');
  const [scheduleTripTitle, setScheduleTripTitle] = useState<string>('');

  // Helper to open Add Stop modal at a target position
  const handleOpenAddStopModal = (insertIndex?: number) => {
    const targetIdx = typeof insertIndex === 'number' ? insertIndex : (currentTrip?.stops.length || 0);
    setAddStopTargetIndex(targetIdx);
    setAddStopSearchQuery('');
    setAddStopCategoryFilter('all');
    setShowAddStopModal(true);
  };

  // Cancel in-progress trip handler
  const handleCancelActiveTrip = () => {
    if (!currentTrip) return;
    const updated: TripPlan = {
      ...currentTrip,
      status: 'planning',
      activeStopIndex: 0,
      updatedAt: new Date().toISOString()
    };
    setCurrentTrip(updated);
    saveTripToCollection(updated);
    setViewMode('itinerary');
    setShowCancelConfirmModal(false);
  };

  // Calculate driving stats between consecutive stops
  const totalDriveStats = useMemo(() => {
    if (!currentTrip || currentTrip.stops.length < 2) {
      return { minutes: 0, miles: 0 };
    }
    let totalMins = 0;
    let totalMiles = 0;
    for (let i = 0; i < currentTrip.stops.length - 1; i++) {
      const fromTown = currentTrip.stops[i].town;
      const toTown = currentTrip.stops[i + 1].town;
      const info = getDrivingRouteInfo(fromTown, toTown);
      totalMins += info.minutes;
      totalMiles += info.miles;
    }
    return {
      minutes: totalMins,
      miles: Math.round(totalMiles * 10) / 10
    };
  }, [currentTrip]);

  // Generate full Google Maps driving itinerary link with waypoints
  const fullGoogleMapsRouteUrl = useMemo(() => {
    if (!currentTrip || currentTrip.stops.length === 0) return '#';
    if (currentTrip.stops.length === 1) {
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        currentTrip.stops[0].address || `${currentTrip.stops[0].name}, ${currentTrip.stops[0].town}, Martha's Vineyard, MA`
      )}`;
    }
    const origin = encodeURIComponent(
      currentTrip.stops[0].address || `${currentTrip.stops[0].name}, ${currentTrip.stops[0].town}, Martha's Vineyard, MA`
    );
    const destination = encodeURIComponent(
      currentTrip.stops[currentTrip.stops.length - 1].address || `${currentTrip.stops[currentTrip.stops.length - 1].name}, ${currentTrip.stops[currentTrip.stops.length - 1].town}, Martha's Vineyard, MA`
    );
    const waypoints = currentTrip.stops
      .slice(1, -1)
      .map(s => encodeURIComponent(s.address || `${s.name}, ${s.town}, Martha's Vineyard, MA`))
      .join('|');

    if (waypoints) {
      return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&waypoints=${waypoints}&travelmode=driving`;
    }
    return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`;
  }, [currentTrip]);

  // Generate Apple Maps route link (first stop or destination)
  const appleMapsRouteUrl = useMemo(() => {
    if (!currentTrip || currentTrip.stops.length === 0) return '#';
    const target = currentTrip.stops[0];
    const destination = encodeURIComponent(
      target.address || `${target.name}, ${target.town}, Martha's Vineyard, MA`
    );
    return `https://maps.apple.com/?daddr=${destination}&dirflg=d`;
  }, [currentTrip]);

  // Generate Waze route link
  const wazeRouteUrl = useMemo(() => {
    if (!currentTrip || currentTrip.stops.length === 0) return '#';
    const target = currentTrip.stops[0];
    const destination = encodeURIComponent(
      target.address || `${target.name}, ${target.town}, Martha's Vineyard, MA`
    );
    return `https://waze.com/ul?q=${destination}&navigate=yes`;
  }, [currentTrip]);

  // Names of stops already in current itinerary
  const existingStopNames = useMemo(() => {
    return currentTrip ? currentTrip.stops.map(s => s.name) : [];
  }, [currentTrip]);

  // Last stop's town (to compute next proximity suggestions)
  const lastStopTown = useMemo(() => {
    if (!currentTrip || currentTrip.stops.length === 0) {
      return selectedStartingTown;
    }
    return currentTrip.stops[currentTrip.stops.length - 1].town;
  }, [currentTrip, selectedStartingTown]);

  const lastStopName = useMemo(() => {
    if (!currentTrip || currentTrip.stops.length === 0) return undefined;
    return currentTrip.stops[currentTrip.stops.length - 1].name;
  }, [currentTrip]);

  // Toggle Interest Checkbox
  const toggleInterest = (id: TripInterestId) => {
    setSelectedInterests(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Toggle Town Checkbox
  const toggleTown = (id: string) => {
    setSelectedTowns(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Generate Trip Handler
  const handleCreateTrip = () => {
    const newTrip = generateDemoItinerary(
      selectedInterests,
      selectedTowns,
      selectedDuration,
      customHours
    );
    setCurrentTrip(newTrip);
    saveTripToCollection(newTrip);
    setActiveStopIndex(0);
    setViewMode('itinerary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Try AI Example Prompt
  const handleApplyAiExample = () => {
    setSelectedInterests(['brazilian_spots', 'beaches', 'shopping', 'ice_cream_desserts']);
    setSelectedTowns(['edgartown']);
    setSelectedDuration('custom');
    setCustomHours(6);
    
    // Auto-generate customized itinerary
    const aiTrip = generateDemoItinerary(
      ['brazilian_spots', 'beaches', 'shopping', 'ice_cream_desserts'],
      ['edgartown'],
      'custom',
      6
    );
    aiTrip.title = language === 'PT' ? 'Roteiro Personalizado por IA — Edgartown & Sabores' : 'AI Personalized Trip — Edgartown & Flavors';
    aiTrip.dateSubtitle = language === 'PT' ? '6 Horas • Comida Brasileira, Praia, Compras & Sorvete' : '6 Hours • Brazilian Food, Beach, Shopping & Ice Cream';
    setCurrentTrip(aiTrip);
    saveTripToCollection(aiTrip);
    setActiveStopIndex(0);
    setViewMode('itinerary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Start My Trip
  const handleStartMyTrip = () => {
    if (!currentTrip) return;
    startTripExecution(currentTrip);
    setViewMode('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reorder Stops
  const handleMoveStop = (index: number, direction: 'up' | 'down') => {
    if (!currentTrip) return;
    const newStops = [...currentTrip.stops];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newStops.length) return;

    const temp = newStops[index];
    newStops[index] = newStops[targetIndex];
    newStops[targetIndex] = temp;

    const updatedTrip = { ...currentTrip, stops: newStops };
    setCurrentTrip(updatedTrip);
    saveTripToCollection(updatedTrip);
  };

  // Remove Stop
  const handleRemoveStop = (id: string) => {
    if (!currentTrip) return;
    const updatedTrip = {
      ...currentTrip,
      stops: currentTrip.stops.filter(s => s.id !== id)
    };
    setCurrentTrip(updatedTrip);
    saveTripToCollection(updatedTrip);
  };

  // Toggle Completion
  const handleToggleCompletion = (id: string) => {
    if (!currentTrip) return;
    const updatedStops = currentTrip.stops.map(s => 
      s.id === id ? { ...s, isCompleted: !s.isCompleted } : s
    );

    // If marking as completed in active mode, advance active stop
    const targetStop = currentTrip.stops.find(s => s.id === id);
    const isNowCompleted = !targetStop?.isCompleted;

    let nextIndex = activeStopIndex;
    if (isNowCompleted && viewMode === 'active') {
      const firstIncompleteIndex = updatedStops.findIndex(s => !s.isCompleted);
      if (firstIncompleteIndex !== -1) {
        nextIndex = firstIncompleteIndex;
      }
    }

    const updatedTrip = {
      ...currentTrip,
      stops: updatedStops,
      activeStopIndex: nextIndex
    };

    setCurrentTrip(updatedTrip);
    setActiveStopIndex(nextIndex);
    saveTripToCollection(updatedTrip);
  };

  // Update Stop Time
  const handleUpdateTime = (stopId: string, newTime: string) => {
    if (!currentTrip) return;
    const updatedStops = currentTrip.stops.map(s => 
      s.id === stopId ? { ...s, time: newTime } : s
    );
    const updatedTrip = { ...currentTrip, stops: updatedStops };
    setCurrentTrip(updatedTrip);
    saveTripToCollection(updatedTrip);
    setEditingTimeStopId(null);
  };

  // Filtered Catalog Stops for Instant Search in Add Stop Modal
  const filteredCatalogStops = useMemo(() => {
    return SAMPLE_STOP_CATALOG.filter(item => {
      const q = addStopSearchQuery.toLowerCase().trim();
      const matchesQuery = !q || 
        item.name.toLowerCase().includes(q) ||
        item.town.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.notes && item.notes.toLowerCase().includes(q));
      
      const cat = addStopCategoryFilter;
      const matchesCategory = cat === 'all' || 
        (cat === 'beaches' && (item.category.toLowerCase().includes('beach') || item.category.toLowerCase().includes('coastal'))) ||
        (cat === 'coffee' && (item.category.toLowerCase().includes('coffee') || item.category.toLowerCase().includes('bakery'))) ||
        (cat === 'dining' && (item.category.toLowerCase().includes('restaurant') || item.category.toLowerCase().includes('dining') || item.category.toLowerCase().includes('seafood'))) ||
        (cat === 'historic' && (item.category.toLowerCase().includes('historic') || item.category.toLowerCase().includes('culture') || item.category.toLowerCase().includes('scenic'))) ||
        (cat === 'ice_cream' && (item.category.toLowerCase().includes('ice cream') || item.category.toLowerCase().includes('dessert'))) ||
        (cat === 'brazilian' && item.category.toLowerCase().includes('brazilian'));

      return matchesQuery && matchesCategory;
    });
  }, [addStopSearchQuery, addStopCategoryFilter]);

  // Pick Catalog Stop (1-Click Add)
  const handlePickCatalogStop = (item: typeof SAMPLE_STOP_CATALOG[0]) => {
    handleInsertStopAt({
      name: item.name,
      category: item.category,
      categoryIcon: item.categoryIcon,
      town: item.town,
      address: item.address,
      imageUrl: item.imageUrl,
      phone: item.phone,
      website: item.website,
      time: '12:00 PM',
      notes: item.notes,
      isDemoData: true
    }, addStopTargetIndex);
    setShowAddStopModal(false);
  };

  // Add Custom Stop Form Submission
  const handleAddStopSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStopName.trim()) return;

    handleInsertStopAt({
      name: newStopName.trim(),
      category: newStopCategory,
      categoryIcon: '📍',
      town: newStopTown,
      address: `${newStopName.trim()}, ${newStopTown}, Martha’s Vineyard, MA`,
      imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
      time: newStopTime || '12:00 PM',
      notes: '',
      isCustom: true,
      isDemoData: true
    }, addStopTargetIndex);

    setShowAddStopModal(false);
    setNewStopName('');
  };

  // Select Curated Road Trip (1-Click)
  const handleSelectCuratedTrip = (curatedId: string) => {
    const loadedTrip = createTripFromCurated(curatedId);
    setCurrentTrip(loadedTrip);
    saveTripToCollection(loadedTrip);
    setActiveStopIndex(0);
    setViewMode('itinerary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Start Sequential Road Trip from Starting Hub Town
  const handleStartRoadTripFromHub = (townName: string) => {
    // Find initial stop candidate in chosen town
    const initialCandidates = SAMPLE_STOP_CATALOG.filter(s => 
      s.town.toLowerCase().includes(townName.toLowerCase())
    );
    const firstItem = initialCandidates[0] || SAMPLE_STOP_CATALOG[0];

    const initialTrip: TripPlan = {
      id: `roadtrip-${Date.now()}`,
      title: language === 'PT' ? `Roteiro de Carro saindo de ${townName}` : `Road Trip from ${townName}`,
      dateSubtitle: `${townName} • ${language === 'PT' ? 'Roteiro Sequencial pela Ilha' : 'Sequential Island Road Trip'}`,
      interests: ['coffee_bakeries', 'restaurants', 'historic_places', 'beaches'],
      towns: [normalizeTownKey(townName)],
      duration: 'one_day',
      status: 'planning',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      activeStopIndex: 0,
      stops: [
        {
          id: `stop-${Date.now()}-first`,
          time: '9:00 AM',
          name: firstItem.name,
          category: firstItem.category,
          categoryIcon: firstItem.categoryIcon,
          town: firstItem.town,
          address: firstItem.address,
          imageUrl: firstItem.imageUrl,
          phone: firstItem.phone,
          website: firstItem.website,
          isCompleted: false,
          isDemoData: true,
          notes: firstItem.notes
        }
      ]
    };

    setCurrentTrip(initialTrip);
    saveTripToCollection(initialTrip);
    setActiveStopIndex(0);
    setViewMode('itinerary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Detect Live GPS Starting Point
  const handleDetectLiveLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setIsLiveLocationActive(true);
          const label = language === 'PT' 
            ? `📍 GPS Ao Vivo: Ilha de Martha's Vineyard (${position.coords.latitude.toFixed(2)}°N, ${position.coords.longitude.toFixed(2)}°W)`
            : `📍 Live GPS: Martha's Vineyard Island (${position.coords.latitude.toFixed(2)}°N, ${position.coords.longitude.toFixed(2)}°W)`;
          setLiveLocationLabel(label);
          setSelectedStartingTown('Vineyard Haven');
        },
        () => {
          // Fallback if browser permission is denied or simulated in iframe
          setIsLiveLocationActive(true);
          setLiveLocationLabel(
            language === 'PT' 
              ? "📍 Ponto de Saída Live Ativo: Porto de Vineyard Haven (Tisbury)" 
              : "📍 Live Starting Point: Vineyard Haven Ferry Port (Tisbury)"
          );
          setSelectedStartingTown('Vineyard Haven');
        },
        { timeout: 4000 }
      );
    } else {
      setIsLiveLocationActive(true);
      setLiveLocationLabel(
        language === 'PT' 
          ? "📍 Ponto de Saída Live Ativo: Porto de Vineyard Haven (Tisbury)" 
          : "📍 Live Starting Point: Vineyard Haven Ferry Port (Tisbury)"
      );
      setSelectedStartingTown('Vineyard Haven');
    }
  };

  // Insert Stop at Specific Index (between stops or at end)
  const handleInsertStopAt = (newStopData: Omit<TripStop, 'id' | 'isCompleted'>, insertIndex: number) => {
    const newStop: TripStop = {
      ...newStopData,
      id: `stop-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      isCompleted: false,
      isDemoData: true
    };

    if (!currentTrip || currentTrip.stops.length === 0) {
      const initialTrip: TripPlan = {
        id: `roadtrip-${Date.now()}`,
        title: language === 'PT' ? `Roteiro do Dia na Ilha de Carro` : `Island Day Road Trip`,
        dateSubtitle: `${newStop.town} • ${language === 'PT' ? 'Roteiro Sequencial pela Ilha' : 'Sequential Island Road Trip'}`,
        interests: ['coffee_bakeries', 'restaurants', 'historic_places', 'beaches'],
        towns: [normalizeTownKey(newStop.town)],
        duration: 'one_day',
        status: 'planning',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        activeStopIndex: 0,
        stops: [newStop]
      };
      setCurrentTrip(initialTrip);
      saveTripToCollection(initialTrip);
      setViewMode('itinerary');
      return;
    }

    const newStops = [...currentTrip.stops];
    const safeIndex = Math.max(0, Math.min(insertIndex, newStops.length));
    newStops.splice(safeIndex, 0, newStop);

    // Auto calculate progressive times
    const scheduleTimes = [
      startingTime || '9:00 AM', 
      '10:30 AM', 
      '12:15 PM', 
      '1:45 PM', 
      '3:30 PM', 
      '5:15 PM', 
      '7:00 PM', 
      '8:45 PM',
      '10:00 PM'
    ];

    const adjustedStops = newStops.map((s, idx) => ({
      ...s,
      time: scheduleTimes[idx] || `${9 + idx * 2}:00`
    }));

    const updatedTrip: TripPlan = {
      ...currentTrip,
      stops: adjustedStops,
      updatedAt: new Date().toISOString()
    };

    setCurrentTrip(updatedTrip);
    saveTripToCollection(updatedTrip);
    setSaveSuccessNotice(true);
    setTimeout(() => setSaveSuccessNotice(false), 2500);
  };

  // Pre-defined Quick Road Trip Routes for car tourists crossing the ferry
  const handleStartPredefinedRoute = (routeType: 'vh-edgartown' | 'ob-southbeach' | 'up-island') => {
    let tripTitle = '';
    let stopsList: TripStop[] = [];

    if (routeType === 'vh-edgartown') {
      tripTitle = language === 'PT' 
        ? 'Desembarque Vineyard Haven ➔ Rota Cênica até Edgartown' 
        : 'Vineyard Haven Ferry Arrival ➔ Scenic Edgartown Route';
      stopsList = [
        {
          id: `stop-${Date.now()}-1`,
          time: startingTime || '9:30 AM',
          name: 'Vineyard Haven Ferry Terminal & Harbor Walk',
          category: 'Outdoor & Scenic',
          categoryIcon: '⚓',
          town: 'Vineyard Haven',
          address: '1 Water St, Vineyard Haven, MA 02568',
          imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
          phone: '(508) 693-0300',
          isCompleted: false,
          isDemoData: true,
          notes: language === 'PT' 
            ? 'Ponto de desembarque com o carro. Saída direto para a rota costeira.' 
            : 'Ferry disembarkation with car. Direct access to scenic island roads.'
        },
        {
          id: `stop-${Date.now()}-2`,
          time: '1:30 PM',
          name: 'Edgartown Village & Historic Harbor',
          category: 'Historic Place',
          categoryIcon: '⛵',
          town: 'Edgartown',
          address: 'Main St & Water St, Edgartown, MA 02539',
          imageUrl: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
          isCompleted: false,
          isDemoData: true,
          notes: language === 'PT'
            ? 'Destino colonial clássico com mansões de capitães de baleeiros e farol.'
            : 'Historic whaling captains mansions, quaint brick sidewalks and lighthouse.'
        }
      ];
    } else if (routeType === 'ob-southbeach') {
      tripTitle = language === 'PT'
        ? 'Desembarque Oak Bluffs ➔ Beach Road (Jaws Bridge) ➔ South Beach'
        : 'Oak Bluffs Ferry ➔ Beach Road (Jaws Bridge) ➔ South Beach';
      stopsList = [
        {
          id: `stop-${Date.now()}-1`,
          time: startingTime || '9:30 AM',
          name: 'Oak Bluffs Harbor & Gingerbread Cottages',
          category: 'Historic Place',
          categoryIcon: '🎪',
          town: 'Oak Bluffs',
          address: 'Camp Ground, Oak Bluffs, MA 02557',
          imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
          isCompleted: false,
          isDemoData: true,
          notes: language === 'PT'
            ? 'Desembarque no porto animado de Oak Bluffs e casinhas coloridas.'
            : 'Ferry arrival, vibrant harbor and fairytale Victorian cottages.'
        },
        {
          id: `stop-${Date.now()}-2`,
          time: '12:45 PM',
          name: 'Edgartown Harbor & Main Street',
          category: 'Historic Place',
          categoryIcon: '⛵',
          town: 'Edgartown',
          address: 'Main St, Edgartown, MA 02539',
          imageUrl: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
          isCompleted: false,
          isDemoData: true,
          notes: language === 'PT'
            ? 'Passeio pelas lojas e restaurantes coloniais de Edgartown.'
            : 'Stroll through historic boutiques, restaurants and scenic waterfront.'
        },
        {
          id: `stop-${Date.now()}-3`,
          time: '3:30 PM',
          name: 'South Beach State Park (Katama)',
          category: 'Beaches & Parks',
          categoryIcon: '🏖️',
          town: 'Edgartown',
          address: 'Atlantic Dr, Edgartown, MA 02539',
          imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
          isCompleted: false,
          isDemoData: true,
          notes: language === 'PT'
            ? 'Grandes dunas e ondas do Atlântico no sul da ilha.'
            : 'Expansive open Atlantic surf beach and sweeping sand dunes.'
        }
      ];
    } else {
      tripTitle = language === 'PT'
        ? 'Do Porto da Balsa ao Pôr do Sol em Menemsha (Up-Island)'
        : 'Ferry Port to Menemsha Sunset & Aquinnah (Up-Island)';
      stopsList = [
        {
          id: `stop-${Date.now()}-1`,
          time: startingTime || '10:00 AM',
          name: 'Vineyard Haven Harbor Disembarkation',
          category: 'Outdoor & Scenic',
          categoryIcon: '⚓',
          town: 'Vineyard Haven',
          address: '1 Water St, Vineyard Haven, MA 02568',
          imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
          isCompleted: false,
          isDemoData: true,
          notes: language === 'PT' ? 'Ponto de partida com o carro na ilha.' : 'Starting point with car on island.'
        },
        {
          id: `stop-${Date.now()}-2`,
          time: '1:30 PM',
          name: "Alley's General Store & Historic West Tisbury",
          category: 'Historic Place',
          categoryIcon: '🌾',
          town: 'West Tisbury',
          address: '1045 State Rd, West Tisbury, MA 02575',
          imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
          isCompleted: false,
          isDemoData: true,
          notes: language === 'PT'
            ? 'O armazém mais antigo da ilha em funcionamento contínuo desde 1858.'
            : 'Dealers in almost everything since 1858 in rural West Tisbury center.'
        },
        {
          id: `stop-${Date.now()}-3`,
          time: '5:45 PM',
          name: 'Menemsha Harbor Sunset & Larsen’s Fish Market',
          category: 'Local Favorites',
          categoryIcon: '🦞',
          town: 'Chilmark',
          address: '56 Basin Rd, Chilmark, MA 02535',
          imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
          isCompleted: false,
          isDemoData: true,
          notes: language === 'PT'
            ? 'O pôr do sol mais lendário de Massachusetts com lobster rolls frescos no deque.'
            : 'Legendary sunset with fresh lobster rolls on the fishing dock.'
        }
      ];
    }

    const initialTrip: TripPlan = {
      id: `roadtrip-${Date.now()}`,
      title: tripTitle,
      dateSubtitle: `${selectedStartingTown} • ${language === 'PT' ? 'Roteiro de Carro na Ilha' : 'Island Car Itinerary'}`,
      interests: ['coffee_bakeries', 'restaurants', 'historic_places', 'beaches'],
      towns: [normalizeTownKey(selectedStartingTown)],
      duration: 'one_day',
      status: 'planning',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      activeStopIndex: 0,
      stops: stopsList
    };

    setCurrentTrip(initialTrip);
    saveTripToCollection(initialTrip);
    setActiveStopIndex(0);
    setViewMode('itinerary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add Stop from Sequential Proximity Suggester
  const handleAddSuggestionStop = (suggestion: StopSuggestion) => {
    const scheduleTimes = [
      '9:00 AM', 
      '10:30 AM', 
      '12:00 PM', 
      '1:45 PM', 
      '3:30 PM', 
      '5:15 PM', 
      '7:00 PM', 
      '8:45 PM'
    ];

    if (!currentTrip || currentTrip.stops.length === 0) {
      handleStartRoadTripFromHub(suggestion.town);
      return;
    }

    const nextTime = scheduleTimes[currentTrip.stops.length] || `${9 + currentTrip.stops.length * 2}:00`;

    const newStop: TripStop = {
      id: `stop-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      time: nextTime,
      name: suggestion.name,
      category: suggestion.category,
      categoryIcon: suggestion.categoryIcon,
      town: suggestion.town,
      address: suggestion.address,
      imageUrl: suggestion.imageUrl,
      phone: suggestion.phone,
      website: suggestion.website,
      isCompleted: false,
      isDemoData: true,
      notes: suggestion.notes
    };

    const updatedTrip: TripPlan = {
      ...currentTrip,
      stops: [...currentTrip.stops, newStop],
      updatedAt: new Date().toISOString()
    };

    setCurrentTrip(updatedTrip);
    saveTripToCollection(updatedTrip);
  };

  // Remove Stop by Name (used by Premium and Standard Partner showcases)
  const handleRemoveStopByName = (stopName: string) => {
    if (!currentTrip) return;
    const updatedStops = currentTrip.stops.filter(
      (s) => s.name.toLowerCase() !== stopName.toLowerCase()
    );
    const updatedTrip: TripPlan = {
      ...currentTrip,
      stops: updatedStops,
      updatedAt: new Date().toISOString()
    };
    setCurrentTrip(updatedTrip);
    saveTripToCollection(updatedTrip);
  };

  // Trigger Save Notification
  const handleSaveTripManual = () => {
    if (!currentTrip) return;
    saveTripToCollection(currentTrip);
    setSaveSuccessNotice(true);
    setTimeout(() => setSaveSuccessNotice(false), 3000);
  };

  // Open "Save for another day" modal
  const handleOpenSaveAnotherDay = () => {
    if (!currentTrip) return;
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    const defaultDate = `${yyyy}-${mm}-${dd}`;
    setScheduleTripDate(defaultDate);
    
    const proposedTitle = language === 'PT'
      ? `${mm}/${dd}/${yyyy} — Roteiro Cênico por Martha’s Vineyard`
      : `${mm}/${dd}/${yyyy} — Martha’s Vineyard Scenic Trip`;
    setScheduleTripTitle(proposedTitle);
    setShowSaveAnotherDayModal(true);
  };

  // Confirm "Save for another day"
  const handleConfirmSaveAnotherDay = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!currentTrip) return;

    const parts = scheduleTripDate.split('-');
    let formattedDisplayDate = scheduleTripDate;
    if (parts.length === 3) {
      const [y, m, d] = parts;
      formattedDisplayDate = `${m}/${d}/${y}`;
    }

    const finalTitle = scheduleTripTitle.trim() || (
      language === 'PT'
        ? `${formattedDisplayDate} — Roteiro em Martha’s Vineyard`
        : `${formattedDisplayDate} — Martha’s Vineyard Trip`
    );

    const updatedTrip: TripPlan = {
      ...currentTrip,
      id: `trip-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      title: finalTitle,
      dateSubtitle: language === 'PT' 
        ? `Agendado para ${formattedDisplayDate} • Roteiro Cênico`
        : `Scheduled for ${formattedDisplayDate} • Curated Local Itinerary`,
      status: 'planning',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    saveTripToCollection(updatedTrip);
    setCurrentTrip(updatedTrip);
    setShowSaveAnotherDayModal(false);
    setSaveSuccessNotice(true);
    setTimeout(() => setSaveSuccessNotice(false), 3500);
  };

  // Scroll smoothly to Official Partners section
  const handleScrollToOfficialPartners = () => {
    const el = document.getElementById('official-partners-section') || document.getElementById('premium-partners-route-section') || document.getElementById('sequential-stop-suggester-panel');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      el.classList.add('ring-4', 'ring-amber-400');
      setTimeout(() => {
        el.classList.remove('ring-4', 'ring-amber-400');
      }, 2500);
    }
  };

  const completedCount = currentTrip?.stops.filter(s => s.isCompleted).length || 0;
  const totalStops = currentTrip?.stops.length || 0;
  const currentStop = currentTrip?.stops[activeStopIndex] || currentTrip?.stops.find(s => !s.isCompleted);
  const nextStop = currentTrip?.stops.find((s, idx) => idx > activeStopIndex && !s.isCompleted);

  const getDisplayTripTitle = (trip: TripPlan | null | undefined, lang: string) => {
    if (!trip || !trip.title) return lang === 'PT' ? 'Meu Roteiro' : 'My Route';
    const raw = trip.title.trim();
    const lower = raw.toLowerCase();
    if (
      lower.includes('monday') ||
      lower.includes('tuesday') ||
      lower.includes('wednesday') ||
      lower.includes('thursday') ||
      lower.includes('friday') ||
      lower.includes('saturday') ||
      lower.includes('sunday') ||
      lower === 'my mv trip' ||
      lower === 'meu roteiro' ||
      lower === 'my route' ||
      lower.includes('martha’s vineyard') ||
      lower.includes('marthas vineyard') ||
      lower.includes('montando seu roteiro') ||
      lower.includes('building your trip')
    ) {
      return lang === 'PT' ? 'Meu Roteiro' : 'My Route';
    }
    return raw;
  };

  return (
    <div className="pb-28 max-w-4xl mx-auto px-4 sm:px-6 pt-2 space-y-6" id="trip-planner-main-view">
      
      {/* Top Header Navigation */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            id="trip-back-to-explore"
            onClick={() => setActiveTab('explore')}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors flex items-center justify-center"
            title="Back to Explore"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-[#0284C7] bg-sky-50 px-2 py-0.5 rounded-full border border-sky-100">
                🗺️ {language === 'PT' ? 'Roteiro Martha’s Vineyard' : 'Martha’s Vineyard Itinerary'}
              </span>
              <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200/60">
                {t.demoDataBadge}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-0.5 flex-wrap">
              <button
                type="button"
                id="header-phrase-plan-my-trip-btn"
                onClick={() => setViewMode('planner')}
                className="text-left font-black tracking-tight transition-all cursor-pointer rounded-lg flex items-center gap-1.5 text-xl sm:text-2xl text-slate-900 hover:text-[#0284C7]"
                title={language === 'PT' ? 'Clique para ir para Plan My Trip' : 'Click to go to Plan My Trip'}
              >
                <span>Plan My Trip</span>
              </button>
              {viewMode === 'active' && (
                <>
                  <span className="text-slate-300 font-bold">/</span>
                  <h1 className="text-lg sm:text-2xl font-black text-emerald-700 tracking-tight truncate">
                    {language === 'PT' ? 'EM ANDAMENTO' : 'IN PROGRESS'}
                  </h1>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Header Action Badges */}
        <div className="flex items-center gap-2 flex-wrap justify-end">
          {/* Trip History Button (Always Accessible) */}
          <button
            type="button"
            id="trip-history-btn"
            onClick={() => setShowHistoryModal(true)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition-all cursor-pointer border border-slate-200/60"
            title={language === 'PT' ? 'Ver Histórico de Viagens' : 'View Trip History'}
          >
            <History className="w-3.5 h-3.5 text-[#0284C7]" />
            <span className="hidden sm:inline">{language === 'PT' ? 'Histórico de Trips' : 'Trip History'}</span>
            <span className="sm:hidden">{language === 'PT' ? 'Histórico' : 'History'}</span>
            {savedTrips.length > 0 && (
              <span className="bg-[#0284C7] text-white text-[10px] font-black px-1.5 py-0.5 rounded-full min-w-4 text-center leading-none">
                {savedTrips.length}
              </span>
            )}
          </button>

          {/* Active Mode: Edit / Add Stops & Cancel buttons right next to header */}
          {viewMode === 'active' && (
            <>
              <button
                type="button"
                id="trip-header-add-stops-btn"
                onClick={() => setShowAddStopModal(true)}
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#0284C7] hover:bg-sky-700 text-white px-3 py-1.5 rounded-xl transition-all shadow-xs cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>{language === 'PT' ? 'Editar / + Paradas' : 'Edit / + Stops'}</span>
              </button>

              <button
                type="button"
                id="trip-header-cancel-btn"
                onClick={() => setShowCancelConfirmModal(true)}
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
              >
                <XCircle className="w-3.5 h-3.5 text-rose-500" />
                <span>{language === 'PT' ? 'Cancelar' : 'Cancel'}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Save Toast Notification */}
      {saveSuccessNotice && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-between animate-fadeIn shadow-xs">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>{t.savedTripSuccess}</span>
          </div>
          <button 
            type="button" 
            onClick={() => setActiveTab('profile')}
            className="underline text-emerald-800 hover:text-emerald-950"
          >
            {language === 'PT' ? 'Ver em Minhas Viagens' : 'View in My Trips'}
          </button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 1. PLANNER CONFIGURATION VIEW (FORM / SEQUENTIAL / CURATED)               */}
      {/* ========================================================================= */}
      {viewMode === 'planner' && (
        <div className="space-y-6 animate-fadeIn" id="trip-planner-form-section">
          
          {/* Top My Route (Meu Roteiro) Navigation Bar right above the tabs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-gradient-to-r from-sky-50 via-white to-sky-50/60 p-3.5 rounded-2xl border-2 border-[#0284C7]/25 shadow-xs">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#0284C7]/15 text-[#0284C7] flex items-center justify-center shrink-0">
                <Route className="w-4 h-4 text-[#0284C7]" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#0284C7]">
                  {language === 'PT' ? 'Navegação de Rota' : 'Route Navigation'}
                </span>
                <h2 className="text-xs sm:text-sm font-extrabold text-slate-900">
                  {language === 'PT' ? 'Visualizar ou Executar Meu Roteiro' : 'View or Execute My Route'}
                </h2>
              </div>
            </div>

            <button
              type="button"
              id="top-quadrinho-my-route-btn"
              onClick={() => setViewMode('itinerary')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black bg-[#0284C7] hover:bg-sky-700 text-white shadow-md ring-2 ring-sky-400/60 hover:ring-sky-500 transition-all cursor-pointer active:scale-98 animate-pulse"
              title={language === 'PT' ? 'Personalizar e Visualizar Meu Roteiro' : 'Customize & View My Route'}
            >
              <Route className="w-4 h-4 text-sky-200" />
              <span>Customize My Route</span>
              {currentTrip && currentTrip.stops.length > 0 && (
                <span className="bg-white text-[#0284C7] text-[10px] font-black px-2 py-0.5 rounded-full shadow-2xs">
                  {currentTrip.stops.length} {language === 'PT' ? 'paradas' : 'stops'}
                </span>
              )}
            </button>
          </div>

          {/* Sub-Tabs: Sequential Road Trip / Curated 1-Click / General Preferences */}
          <div className="bg-slate-100 p-1.5 rounded-2xl border border-slate-200 flex items-center gap-1">
            <button
              type="button"
              id="tab-sequential-builder-btn"
              onClick={() => setPlannerSubTab('sequential')}
              className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer ${
                plannerSubTab === 'sequential'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Car className="w-4 h-4 text-[#0284C7]" />
              <span>{language === 'PT' ? 'Roteiro de Carro (Sequencial)' : 'Sequential Road Trip'}</span>
            </button>

            <button
              type="button"
              id="tab-curated-loops-btn"
              onClick={() => setPlannerSubTab('curated')}
              className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer ${
                plannerSubTab === 'curated'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>{language === 'PT' ? 'Roteiros Prontos 1-Clique' : '1-Click Curated Loops'}</span>
            </button>

            <button
              type="button"
              id="tab-form-filters-btn"
              onClick={() => setPlannerSubTab('form')}
              className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer ${
                plannerSubTab === 'form'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4 text-slate-500" />
              <span>{language === 'PT' ? 'Filtros Gerais' : 'Interests Form'}</span>
            </button>
          </div>

          {/* TAB 1: SEQUENTIAL ROAD TRIP BUILDER */}
          {plannerSubTab === 'sequential' && (
            <div className="space-y-6 animate-fadeIn" id="sequential-road-trip-tab">
              {/* Value Proposition Card */}
              <div className="bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 rounded-3xl p-5 text-white shadow-md border border-slate-800 space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-sky-500/20 text-sky-300 border border-sky-400/30 flex items-center justify-center shrink-0">
                    <Car className="w-5 h-5 text-sky-300" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-black uppercase tracking-wider text-sky-300 bg-sky-400/20 px-2 py-0.5 rounded-full border border-sky-300/30">
                        {language === 'PT' ? 'Para quem atravessou o carro' : 'For island car drivers'}
                      </span>
                      <span className="text-[10px] font-bold text-amber-300 bg-amber-400/20 px-2 py-0.5 rounded-full">
                        {language === 'PT' ? 'Sem idas e voltas' : 'Sequential zero-backtracking'}
                      </span>
                    </div>
                    <h2 className="text-base sm:text-lg font-black text-white mt-1">
                      {language === 'PT' ? 'Monte seu Itinerário do Dia na Ilha de Carro' : 'Build Your Martha’s Vineyard Island Day Trip'}
                    </h2>
                  </div>
                </div>

                <p className="text-xs text-slate-300 font-medium leading-relaxed">
                  {language === 'PT'
                    ? 'Atravessou de balsa com seu carro ou alugou na ilha? Escolha seu ponto de entrada (Vineyard Haven ou Oak Bluffs), o horário que você começa e monte seu roteiro do dia adicionando paradas no meio do caminho sem desvios desnecessários!'
                    : 'Brought your car across on the ferry or rented on island? Pick your arrival port (Vineyard Haven or Oak Bluffs), your start time, and construct your day itinerary adding sequential stops midway along the route!'}
                </p>
              </div>

              {/* Step 1: Live Starting Point & Ferry Entrance Port */}
              <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#0284C7] text-white text-xs font-black flex items-center justify-center">1</span>
                      <h3 className="text-sm sm:text-base font-black text-slate-900">
                        {language === 'PT' ? 'Ponto de Saída & Entrada na Ilha' : 'Starting Point & Island Entry Port'}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-500 font-medium mt-1">
                      {language === 'PT' 
                        ? 'Selecione o porto onde você desembarcou o carro ou use sua localização ao vivo:' 
                        : 'Select where your car arrives or use live GPS location:'}
                    </p>
                  </div>

                  {/* Live GPS Button */}
                  <button
                    type="button"
                    id="detect-live-location-btn"
                    onClick={handleDetectLiveLocation}
                    className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 border cursor-pointer ${
                      isLiveLocationActive
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-800 ring-2 ring-emerald-300 shadow-xs'
                        : 'bg-slate-100 hover:bg-sky-50 border-slate-200 hover:border-sky-300 text-slate-700 hover:text-[#0284C7]'
                    }`}
                  >
                    <Radio className={`w-3.5 h-3.5 ${isLiveLocationActive ? 'text-emerald-600 animate-pulse' : 'text-slate-500'}`} />
                    <span>
                      {isLiveLocationActive 
                        ? (language === 'PT' ? 'GPS Ao Vivo Ativo' : 'Live GPS Active') 
                        : (language === 'PT' ? '📡 Usar Localização Live (GPS)' : '📡 Use Live GPS Location')}
                    </span>
                  </button>
                </div>

                {/* Live Location Alert if detected */}
                {isLiveLocationActive && liveLocationLabel && (
                  <div className="p-3 bg-emerald-50/90 border border-emerald-200 rounded-2xl flex items-center gap-2 text-xs text-emerald-900 font-bold animate-fadeIn">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
                    <span>{liveLocationLabel}</span>
                  </div>
                )}

                {/* Ferry Ports (The 2 official ferry entry points of Martha's Vineyard) */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-black text-slate-700">
                    <span>⚓ {language === 'PT' ? 'Os 2 Únicos Pontos de Entrada de Carros na Ilha:' : 'The 2 Only Car Entry Ferry Ports:'}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {STARTING_TOWN_HUBS.filter(h => h.isFerryPort).map(hub => {
                      const isSelected = selectedStartingTown === hub.id;
                      return (
                        <button
                          key={hub.id}
                          type="button"
                          onClick={() => setSelectedStartingTown(hub.id)}
                          className={`p-3.5 rounded-2xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                            isSelected
                              ? 'bg-sky-50/90 border-[#0284C7] shadow-xs ring-2 ring-[#0284C7]/40'
                              : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          <span className="text-2xl shrink-0 mt-0.5">{hub.icon}</span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between">
                              <span className={`text-xs sm:text-sm font-black truncate ${isSelected ? 'text-slate-950' : 'text-slate-800'}`}>
                                {language === 'PT' ? hub.labelPt : hub.labelEn}
                              </span>
                              <span className="text-[10px] font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded-md">
                                {hub.id === 'Vineyard Haven' ? 'Ano Todo (Year-round)' : 'Temporada (Seasonal)'}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 font-medium mt-1 line-clamp-2">
                              {language === 'PT' ? hub.descPt : hub.descEn}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Other towns if already on the island */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <span className="text-[11px] font-bold text-slate-500">
                    {language === 'PT' ? 'Ou se você já estiver hospedado em outra cidade da ilha:' : 'Or if starting from another island town:'}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {STARTING_TOWN_HUBS.filter(h => !h.isFerryPort).map(hub => {
                      const isSelected = selectedStartingTown === hub.id;
                      return (
                        <button
                          key={hub.id}
                          type="button"
                          onClick={() => setSelectedStartingTown(hub.id)}
                          className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2 cursor-pointer ${
                            isSelected
                              ? 'bg-sky-50 border-[#0284C7] font-black text-[#0284C7]'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-white'
                          }`}
                        >
                          <span>{hub.icon}</span>
                          <span className="text-xs truncate">{hub.id}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Step 2: Time of Day (Smart Time-Aware Engine) */}
              <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#0284C7] text-white text-xs font-black flex items-center justify-center">2</span>
                  <div>
                    <h3 className="text-sm sm:text-base font-black text-slate-900">
                      {language === 'PT' ? 'Horário de Início do Passeio' : 'Tour Starting Time'}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      {language === 'PT' 
                        ? 'O sistema adapta sugestões automaticamente conforme o horário do dia:' 
                        : 'The system tailors suggestions based on your departure time:'}
                    </p>
                  </div>
                </div>

                {/* Time Selection Chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    { time: '8:30 AM', labelPt: '☕ 08:30 AM (Manhã / Café)', labelEn: '☕ 8:30 AM (Morning / Coffee)', type: 'morning' },
                    { time: '11:30 AM', labelPt: '🍽️ 11:30 AM (Perto do Almoço)', labelEn: '🍽️ 11:30 AM (Near Lunch)', type: 'lunch' },
                    { time: '12:30 PM', labelPt: '🍽️ 12:30 PM (Almoço)', labelEn: '🍽️ 12:30 PM (Lunch Time)', type: 'lunch' },
                    { time: '2:30 PM', labelPt: '🏖️ 02:30 PM (Tarde / Praias)', labelEn: '🏖️ 2:30 PM (Afternoon / Beaches)', type: 'afternoon' },
                    { time: '5:30 PM', labelPt: '🌅 05:30 PM (Pôr do Sol Menemsha)', labelEn: '🌅 5:30 PM (Sunset / Menemsha)', type: 'sunset' }
                  ].map(slot => {
                    const isSelected = startingTime === slot.time;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        onClick={() => setStartingTime(slot.time)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#0284C7] border-[#0284C7] text-white shadow-xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {language === 'PT' ? slot.labelPt : slot.labelEn}
                      </button>
                    );
                  })}
                </div>

                {/* Contextual Time Banner */}
                <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-amber-900 text-xs font-medium space-y-1">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Clock className="w-4 h-4 text-amber-600" />
                    <span>
                      {startingTime.includes('11:30') || startingTime.includes('12:30')
                        ? (language === 'PT' ? `Sugestão Ativa: Horário de Almoço (~${startingTime})` : `Active Context: Lunch Time (~${startingTime})`)
                        : startingTime.includes('8:30')
                        ? (language === 'PT' ? `Sugestão Ativa: Manhã & Café (~${startingTime})` : `Active Context: Morning & Bakeries (~${startingTime})`)
                        : startingTime.includes('2:30')
                        ? (language === 'PT' ? `Sugestão Ativa: Tarde, Praias & Sorvetes (~${startingTime})` : `Active Context: Afternoon & Scenic (~${startingTime})`)
                        : (language === 'PT' ? `Sugestão Ativa: Fim de Tarde & Pôr do Sol (~${startingTime})` : `Active Context: Sunset Experience (~${startingTime})`)}
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-amber-800">
                    {startingTime.includes('11:30') || startingTime.includes('12:30')
                      ? (language === 'PT'
                          ? 'Como seu passeio começa perto do almoço, o sistema já destaca opções de Restaurantes, Frutos do Mar e Gastronomia da ilha logo no início e no meio da sua rota!'
                          : 'Since you start near lunch time, the system automatically prioritizes local Seafood, Dining, and Island Eateries on your first legs without detours!')
                      : startingTime.includes('8:30')
                      ? (language === 'PT'
                          ? 'Início matutino: o roteiro destaca padarias artesanais, cafés e belvederes calmos para abrir o dia!'
                          : 'Morning departure: the route highlights artisan bakeries, coffee shops and serene harbor outlooks!')
                      : startingTime.includes('2:30')
                      ? (language === 'PT'
                          ? 'Início à tarde: o roteiro foca em praias, faróis icônicos, ponte do Jaws e sorveterias artesanais!'
                          : 'Afternoon departure: the route focuses on beaches, iconic lighthouses, Jaws Bridge and artisan ice creams!')
                      : (language === 'PT'
                          ? 'Fim de tarde: o roteiro sugere o lendário pôr do sol em Menemsha com lobster rolls e jantar beira-mar!'
                          : 'Evening departure: the route features the legendary Menemsha harbor sunset with fresh lobster rolls!')}
                  </p>
                </div>
              </div>

              {/* Step 3: 2 Tourist Spots at Island Entry Port */}
              <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#0284C7] text-white text-xs font-black flex items-center justify-center">3</span>
                    <div>
                      <h3 className="text-sm sm:text-base font-black text-slate-900">
                        {language === 'PT' 
                          ? `2 Pontos Turísticos de Chegada em ${selectedStartingTown}` 
                          : `2 Arrival Tourist Spots in ${selectedStartingTown}`}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium">
                        {language === 'PT' 
                          ? 'Imperdíveis logo ao sair da balsa com o carro:' 
                          : 'Must-see attractions right upon car disembarkation:'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {(ARRIVAL_TOURIST_SPOTS[selectedStartingTown] || ARRIVAL_TOURIST_SPOTS['Vineyard Haven']).map(spot => (
                    <div 
                      key={spot.id} 
                      className="rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-sky-300 p-3.5 transition-all space-y-3 flex flex-col justify-between shadow-2xs group"
                    >
                      <div className="space-y-2">
                        <div className="relative h-28 rounded-xl overflow-hidden bg-slate-200">
                          <img 
                            src={spot.imageUrl} 
                            alt={spot.name} 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <span className="absolute top-2 left-2 bg-slate-950/80 text-white font-bold text-[10px] px-2 py-0.5 rounded-md backdrop-blur-xs">
                            {language === 'PT' ? spot.tagPt : spot.tagEn}
                          </span>
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-black text-slate-900 leading-snug">
                            {spot.name}
                          </h4>
                          <p className="text-[11px] text-slate-600 font-medium mt-1 line-clamp-2">
                            {language === 'PT' ? spot.descPt : spot.descEn}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          handleInsertStopAt({
                            name: spot.name,
                            category: spot.category,
                            categoryIcon: spot.categoryIcon,
                            town: spot.town,
                            address: spot.address,
                            imageUrl: spot.imageUrl,
                            time: spot.time,
                            notes: spot.notes,
                            isDemoData: true
                          }, currentTrip?.stops.length || 0);
                        }}
                        className="w-full py-2 px-3 rounded-xl bg-sky-50 hover:bg-[#0284C7] text-[#0284C7] hover:text-white font-black text-xs transition-colors flex items-center justify-center gap-1.5 border border-sky-200 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 stroke-[3]" />
                        <span>{language === 'PT' ? '+ Adicionar ao Roteiro' : '+ Add to Itinerary'}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 4: Pre-defined Road-Trip Templates for Ferry Drivers */}
              <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#0284C7] text-white text-xs font-black flex items-center justify-center">4</span>
                  <div>
                    <h3 className="text-sm sm:text-base font-black text-slate-900">
                      {language === 'PT' ? 'Rotas Pré-definidas com Botão "Add no Meio"' : 'Pre-defined Routes with "Add Midway" Button'}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      {language === 'PT' 
                        ? 'Escolha uma rota clássica da ilha e monte com paradas no meio do caminho:' 
                        : 'Pick a classic island route and easily insert stops midway:'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  {/* Template 1: VH to Edgartown */}
                  <div className="rounded-2xl border-2 border-sky-200/80 bg-sky-50/40 p-4 space-y-3 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-black uppercase tracking-wider text-sky-800 bg-sky-200/60 px-2 py-0.5 rounded-md">
                        ⚓ {language === 'PT' ? 'Mais Popular' : 'Most Popular'}
                      </span>
                      <h4 className="text-xs sm:text-sm font-black text-slate-900 leading-snug">
                        {language === 'PT' 
                          ? 'Vineyard Haven ➔ Edgartown' 
                          : 'Vineyard Haven ➔ Edgartown'}
                      </h4>
                      <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                        {language === 'PT'
                          ? 'Desembarque no porto de VH e vá até Edgartown. Com botão pronto no meio para inserir Jaws Bridge, restaurantes de almoço, cafés e sorvetes!'
                          : 'Arrive at VH ferry and drive to Edgartown. Equipped with midway buttons to insert Jaws Bridge, lunch spots, bakeries and ice cream!'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleStartPredefinedRoute('vh-edgartown')}
                      className="w-full bg-[#0284C7] hover:bg-sky-700 active:scale-95 text-white font-black text-xs py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
                    >
                      <Car className="w-3.5 h-3.5 text-sky-200" />
                      <span>{language === 'PT' ? 'Iniciar Rota VH ➔ Edgartown' : 'Start VH ➔ Edgartown'}</span>
                    </button>
                  </div>

                  {/* Template 2: OB to South Beach */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                        🎪 {language === 'PT' ? 'Praias & Casinhas' : 'Beaches & Cottages'}
                      </span>
                      <h4 className="text-xs sm:text-sm font-black text-slate-900 leading-snug">
                        {language === 'PT' 
                          ? 'Oak Bluffs ➔ Beach Road ➔ South Beach' 
                          : 'Oak Bluffs ➔ Beach Road ➔ South Beach'}
                      </h4>
                      <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                        {language === 'PT'
                          ? 'Desembarque em Oak Bluffs, casinhas vitorianas, cruze a ponte do filme Tubarão e termine nas grandes ondas de Katama.'
                          : 'Disembark at OB harbor, fairytale cottages, cruise across the Jaws Bridge and finish at Katama Atlantic surf.'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleStartPredefinedRoute('ob-southbeach')}
                      className="w-full bg-slate-900 hover:bg-slate-800 active:scale-95 text-white font-black text-xs py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
                    >
                      <Car className="w-3.5 h-3.5 text-sky-300" />
                      <span>{language === 'PT' ? 'Iniciar Rota OB ➔ Praias' : 'Start OB ➔ South Beach'}</span>
                    </button>
                  </div>

                  {/* Template 3: Up-Island Menemsha Sunset */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-black uppercase tracking-wider text-purple-800 bg-purple-100 px-2 py-0.5 rounded-md">
                        🌅 {language === 'PT' ? 'Pôr do Sol & Falésias' : 'Sunset & Cliffs'}
                      </span>
                      <h4 className="text-xs sm:text-sm font-black text-slate-900 leading-snug">
                        {language === 'PT' 
                          ? 'Porto da Balsa ➔ Pôr do Sol em Menemsha' 
                          : 'Ferry Port ➔ Menemsha Sunset'}
                      </h4>
                      <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                        {language === 'PT'
                          ? 'Cruze o interior rural de West Tisbury até o clássico vilarejo de pescadores com lobster roll fresco e pôr do sol lendário.'
                          : 'Drive through rural West Tisbury to iconic fishing port Menemsha for fresh lobster rolls and Massachusetts best sunset.'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleStartPredefinedRoute('up-island')}
                      className="w-full bg-slate-900 hover:bg-slate-800 active:scale-95 text-white font-black text-xs py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
                    >
                      <Car className="w-3.5 h-3.5 text-purple-300" />
                      <span>{language === 'PT' ? 'Iniciar Rota Menemsha' : 'Start Menemsha Route'}</span>
                    </button>
                  </div>
                </div>

                {/* Or Start Custom Route Action */}
                <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    id="start-custom-road-trip-btn"
                    onClick={() => handleStartRoadTripFromHub(selectedStartingTown)}
                    className="flex-1 bg-white hover:bg-sky-50 border-2 border-dashed border-[#0284C7] text-[#0284C7] font-black text-xs sm:text-sm py-3 px-4 rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Plus className="w-4 h-4 text-[#0284C7] stroke-[3]" />
                    <span>
                      {language === 'PT' 
                        ? `Montar Roteiro Personalizado do Zero em ${selectedStartingTown}` 
                        : `Build Custom Route from Scratch in ${selectedStartingTown}`}
                    </span>
                  </button>

                  {currentTrip && currentTrip.stops.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setViewMode('itinerary');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm py-3 px-4 rounded-2xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Route className="w-4 h-4 text-[#0284C7]" />
                      <span>
                        {language === 'PT'
                          ? `Continuar Roteiro Atual (${currentTrip.stops.length} paradas)`
                          : `Continue Current Trip (${currentTrip.stops.length} stops)`}
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {/* ⭐ FEATURED PREMIUM ROUTE PARTNERS IN PLANNER */}
              <PremiumPartnersRouteSection
                currentTown={selectedStartingTown}
                existingStopNames={existingStopNames}
                onAddStop={handleAddSuggestionStop}
                onRemoveStop={handleRemoveStopByName}
                language={language}
              />
            </div>
          )}

          {/* TAB 2: 1-CLICK CURATED DRIVING LOOPS */}
          {plannerSubTab === 'curated' && (
            <div className="animate-fadeIn">
              <CuratedRoadTripsList
                onSelectTrip={handleSelectCuratedTrip}
                language={language}
              />
            </div>
          )}

          {/* TAB 3: GENERAL PREFERENCES FORM */}
          {plannerSubTab === 'form' && (
            <div className="space-y-6 animate-fadeIn" id="classic-planner-form">
              {/* Subtitle intro */}
              <div className="bg-gradient-to-r from-sky-50 to-blue-50/50 p-4 sm:p-5 rounded-3xl border border-sky-100 space-y-1">
                <p className="text-sm sm:text-base font-bold text-slate-800">
                  {t.planMyTripSubtitle}
                </p>
                <p className="text-xs text-slate-600 font-medium">
                  {language === 'PT' 
                    ? 'Selecione suas preferências e geraremos um roteiro otimizado para o seu tempo na ilha.'
                    : 'Select your interests and towns to generate an optimized sample itinerary for your time on Martha’s Vineyard.'}
                </p>
              </div>

              {/* ✨ BUILD WITH AI (Future Architecture Showcase & Example Prompt) */}
              <div 
                id="trip-build-with-ai-card"
                className="p-5 rounded-3xl bg-gradient-to-br from-indigo-900 via-slate-900 to-sky-950 text-white shadow-md border border-indigo-700/50 relative overflow-hidden"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-xl bg-sky-400/20 text-sky-300 border border-sky-300/30">
                      <Sparkles className="w-4 h-4 text-sky-300" />
                    </div>
                    <span className="text-xs sm:text-sm font-black tracking-wide">
                      ✨ {t.buildWithAi}
                    </span>
                  </div>
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-sky-400/20 text-sky-200 border border-sky-300/30">
                    {t.buildWithAiBadge}
                  </span>
                </div>

                <p className="text-xs text-slate-300 font-medium mb-3">
                  {t.buildWithAiDescription}
                </p>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/15 mb-3.5">
                  <div className="text-[11px] font-bold text-sky-200 uppercase tracking-wider mb-1">
                    {language === 'PT' ? 'Exemplo de comando em linguagem natural:' : 'Example natural language prompt:'}
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-white italic">
                    {t.buildWithAiExample}
                  </p>
                </div>

                <button
                  type="button"
                  id="trip-apply-ai-example-btn"
                  onClick={handleApplyAiExample}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-sky-400 to-blue-500 hover:from-sky-300 hover:to-blue-400 text-slate-950 font-black text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all shadow-xs cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{language === 'PT' ? 'Testar Este Prompt com IA' : 'Test This Prompt With AI'}</span>
                </button>
              </div>

              {/* SECTION 1: INTERESTS */}
              <div className="space-y-3" id="planner-interests-section">
                <div className="flex items-center justify-between">
                  <label className="text-xs sm:text-sm font-black text-slate-900 tracking-wider">
                    {t.interestsTitle}
                  </label>
                  <span className="text-xs font-semibold text-slate-500">
                    {selectedInterests.length} {language === 'PT' ? 'selecionados' : 'selected'}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {TRIP_INTERESTS.map(interest => {
                    const isSelected = selectedInterests.includes(interest.id);
                    return (
                      <button
                        key={interest.id}
                        type="button"
                        id={`interest-checkbox-${interest.id}`}
                        onClick={() => toggleInterest(interest.id)}
                        className={`p-3 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'bg-sky-50 border-[#0284C7] shadow-2xs'
                            : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="text-lg shrink-0">{interest.icon}</span>
                          <span className={`text-xs font-bold truncate ${isSelected ? 'text-slate-900' : 'text-slate-700'}`}>
                            {language === 'PT' ? interest.namePt : interest.name}
                          </span>
                        </div>

                        <div className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ml-1.5 transition-colors ${
                          isSelected ? 'bg-[#0284C7] border-[#0284C7] text-white' : 'border-slate-300 bg-white'
                        }`}>
                          {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* SECTION 2: TOWNS */}
              <div className="space-y-3" id="planner-towns-section">
                <div className="flex items-center justify-between">
                  <label className="text-xs sm:text-sm font-black text-slate-900 tracking-wider">
                    {t.townsTitle}
                  </label>
                  <span className="text-xs font-semibold text-slate-500">
                    {selectedTowns.length} {language === 'PT' ? 'cidades' : 'towns'}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {TRIP_TOWNS.map(town => {
                    const isSelected = selectedTowns.includes(town.id);
                    return (
                      <button
                        key={town.id}
                        type="button"
                        id={`town-checkbox-${town.id}`}
                        onClick={() => toggleTown(town.id)}
                        className={`p-3 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'bg-sky-50 border-[#0284C7] shadow-2xs'
                            : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <MapPin className={`w-4 h-4 ${isSelected ? 'text-[#0284C7]' : 'text-slate-400'}`} />
                          <span className={`text-xs font-bold ${isSelected ? 'text-slate-900' : 'text-slate-700'}`}>
                            {town.name}
                          </span>
                        </div>

                        <div className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          isSelected ? 'bg-[#0284C7] border-[#0284C7] text-white' : 'border-slate-300 bg-white'
                        }`}>
                          {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* SECTION 3: TIME AVAILABLE */}
              <div className="space-y-3" id="planner-time-section">
                <label className="text-xs sm:text-sm font-black text-slate-900 tracking-wider block">
                  {t.timeAvailableTitle}
                </label>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: 'half_day', label: t.halfDay, desc: '3 stops • ~4 hrs' },
                    { id: 'one_day', label: t.oneDay, desc: '6 stops • Full Day' },
                    { id: 'weekend', label: t.weekend, desc: 'Multi-day • 8 stops' },
                    { id: 'custom', label: t.customTime, desc: `${customHours} hours custom` }
                  ].map(option => {
                    const isSelected = selectedDuration === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        id={`duration-radio-${option.id}`}
                        onClick={() => setSelectedDuration(option.id as TripDuration)}
                        className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#0284C7] text-white border-[#0284C7] shadow-sm'
                            : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="font-extrabold text-xs sm:text-sm">{option.label}</div>
                        <div className={`text-[10px] mt-0.5 ${isSelected ? 'text-sky-100' : 'text-slate-500'}`}>
                          {option.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {selectedDuration === 'custom' && (
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4">
                    <span className="text-xs font-bold text-slate-700">
                      {language === 'PT' ? 'Definir duração desejada:' : 'Select custom hours:'}
                    </span>
                    <div className="flex items-center gap-2">
                      {[4, 6, 8, 10, 12].map(hours => (
                        <button
                          key={hours}
                          type="button"
                          onClick={() => setCustomHours(hours)}
                          className={`px-3 py-1 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                            customHours === hours 
                              ? 'bg-[#0284C7] text-white border-[#0284C7]' 
                              : 'bg-white text-slate-700 border-slate-300'
                          }`}
                        >
                          {hours}h
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* PRIMARY CREATE BUTTON */}
              <div className="pt-2">
                <button
                  type="button"
                  id="trip-create-primary-btn"
                  onClick={handleCreateTrip}
                  className="w-full bg-[#0284C7] hover:bg-sky-700 active:scale-[0.99] text-white font-black text-sm sm:text-base py-4 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Compass className="w-5 h-5 text-sky-200" />
                  <span>{t.createMyTrip}</span>
                </button>
                <p className="text-center text-[11px] text-slate-500 font-medium mt-2">
                  {t.demoDataBadge} • {t.demoDataDisclaimer}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. ITINERARY TIMELINE RESULTS OR ACTIVE TRIP VIEW                         */}
      {/* ========================================================================= */}
      {(viewMode === 'itinerary' || viewMode === 'active') && currentTrip && (
        <div className="space-y-6 animate-fadeIn" id="trip-itinerary-timeline-section">
          
          {/* Active Trip Sticky Status Bar */}
          {viewMode === 'active' && (
            <div 
              id="active-trip-status-card"
              className="bg-gradient-to-br from-slate-900 via-sky-950 to-[#0369A1] rounded-3xl p-4 sm:p-5 text-white shadow-lg border border-slate-800 space-y-4"
            >
              <div className="flex items-center justify-between flex-wrap gap-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping shrink-0" />
                  <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-emerald-300">
                    {t.myTripInProgress}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    type="button"
                    id="active-card-add-stop-btn"
                    onClick={() => setShowAddStopModal(true)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-white bg-[#0284C7] hover:bg-sky-500 px-3 py-1.5 rounded-xl transition-colors shadow-xs cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>{language === 'PT' ? 'Adicionar Paradas' : 'Add Stops'}</span>
                  </button>

                  <button
                    type="button"
                    id="active-card-cancel-btn"
                    onClick={() => setShowCancelConfirmModal(true)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-rose-200 hover:text-white bg-rose-500/25 hover:bg-rose-500/40 border border-rose-400/40 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
                  >
                    <XCircle className="w-3.5 h-3.5 text-rose-300" />
                    <span>{language === 'PT' ? 'Cancelar' : 'Cancel'}</span>
                  </button>

                  <button
                    type="button"
                    id="active-card-history-btn"
                    onClick={() => setShowHistoryModal(true)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-sky-200 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
                  >
                    <History className="w-3.5 h-3.5 text-sky-300" />
                    <span>{language === 'PT' ? 'Histórico' : 'History'}</span>
                  </button>

                  <button
                    type="button"
                    id="exit-active-mode-btn"
                    onClick={() => setViewMode('itinerary')}
                    className="text-xs font-bold text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
                  >
                    {language === 'PT' ? 'Visão Geral' : 'Overview'}
                  </button>
                </div>
              </div>

              {/* Progress Indicator */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-sky-100">
                  <span>{t.stopsCompleted.replace('{completed}', completedCount.toString()).replace('{total}', totalStops.toString())}</span>
                  <span>{Math.round((completedCount / (totalStops || 1)) * 100)}%</span>
                </div>
                <div className="w-full bg-white/20 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-emerald-400 h-full rounded-full transition-all duration-500"
                    style={{ width: `${Math.round((completedCount / (totalStops || 1)) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Current Destination Highlight */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-white/10">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/15">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>{t.currentStop}</span>
                  </div>
                  <div className="font-extrabold text-sm text-white truncate">
                    {currentStop?.name || 'All Stops Completed!'}
                  </div>
                  <div className="text-xs text-sky-200 truncate">
                    📍 {currentStop?.town || 'Martha’s Vineyard'}
                  </div>
                </div>

                <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-sky-300 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-sky-400" />
                    <span>{t.nextStop}</span>
                  </div>
                  <div className="font-bold text-sm text-white/90 truncate">
                    {nextStop?.name || (completedCount === totalStops ? '🎉 Done' : 'Final Destination')}
                  </div>
                  <div className="text-xs text-sky-300/80 truncate">
                    📍 {nextStop?.town || 'Martha’s Vineyard'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Itinerary Header Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-3xl border border-slate-200 shadow-xs">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-slate-900">
                  {getDisplayTripTitle(currentTrip, language)}
                </h2>
                <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200/60">
                  {t.demoDataBadge}
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                {currentTrip.dateSubtitle && 
                 !currentTrip.dateSubtitle.toLowerCase().includes('monday') && 
                 !currentTrip.dateSubtitle.toLowerCase().includes('saturday') && 
                 !currentTrip.dateSubtitle.toLowerCase().includes('sunday')
                  ? currentTrip.dateSubtitle 
                  : (language === 'PT' 
                    ? 'Roteiro cênico pela ilha com paradas credenciadas' 
                    : 'Scenic island itinerary with verified partner stops')}
              </p>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                id="toggle-map-preview-btn"
                onClick={() => setShowMapPreview(!showMapPreview)}
                className={`text-xs font-bold px-3 py-2 rounded-xl border transition-colors flex items-center gap-1.5 cursor-pointer ${
                  showMapPreview 
                    ? 'bg-sky-50 border-[#0284C7] text-[#0284C7]' 
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{language === 'PT' ? 'Mapa do Roteiro' : 'Route Map'}</span>
              </button>

              <button
                type="button"
                id="save-for-another-day-btn"
                onClick={handleOpenSaveAnotherDay}
                className="text-xs font-bold px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/80 transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs active:scale-95"
                title={language === 'PT' ? 'Salvar este roteiro para outro dia' : 'Save this trip for another day'}
              >
                <Calendar className="w-3.5 h-3.5 text-amber-600" />
                <span>{language === 'PT' ? 'Salvar para Outro Dia' : 'Save for another day'}</span>
              </button>
            </div>
          </div>

          {/* 📍 MY LOCATION / ORIGIN STARTING POINT CARD */}
          <div 
            id="itinerary-my-location-card"
            className="relative rounded-3xl p-4 sm:p-5 bg-gradient-to-r from-sky-900 via-slate-900 to-slate-900 text-white border-2 border-sky-500/50 shadow-md transition-all hover:border-sky-400 animate-fadeIn"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center shrink-0 text-sky-300">
                  <LocateFixed className="w-5 h-5 text-sky-300 animate-pulse" />
                </div>

                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-black uppercase tracking-wider text-sky-300 bg-sky-950/80 border border-sky-400/30 px-2 py-0.5 rounded-full">
                      {language === 'PT' ? '📍 Ponto de Partida' : '📍 Origin / Starting Point'}
                    </span>
                    {isLiveLocationActive && (
                      <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400 bg-emerald-950/80 border border-emerald-500/40 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                        GPS Live
                      </span>
                    )}
                  </div>
                  
                  <h3 className="font-extrabold text-sm sm:text-base text-white truncate">
                    {liveLocationLabel || (language === 'PT' 
                      ? `Minha Localização: ${selectedStartingTown}` 
                      : `My Location: ${selectedStartingTown}`)}
                  </h3>

                  <p className="text-xs text-sky-200/80 truncate">
                    {language === 'PT' 
                      ? 'Início do trajeto cênico por Martha’s Vineyard' 
                      : 'Starting departure point for your scenic island drive'}
                  </p>
                </div>
              </div>

              {/* My Location Action Buttons */}
              <div className="flex items-center gap-2 self-stretch sm:self-center justify-end">
                <button
                  type="button"
                  id="my-location-change-btn"
                  onClick={() => setShowOriginModal(true)}
                  className="bg-white/10 hover:bg-white/20 active:scale-95 text-white font-bold text-xs px-3 py-2 rounded-xl border border-white/20 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5 text-sky-300" />
                  <span>{language === 'PT' ? 'Alterar Local' : 'Change Origin'}</span>
                </button>

                <button
                  type="button"
                  id="my-location-detect-gps-btn"
                  onClick={handleDetectLiveLocation}
                  className="bg-sky-500 hover:bg-sky-400 active:scale-95 text-slate-950 font-black text-xs px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
                  title={language === 'PT' ? 'Detectar GPS Ao Vivo' : 'Detect Live GPS'}
                >
                  <LocateFixed className="w-3.5 h-3.5" />
                  <span>{language === 'PT' ? 'Meu GPS' : 'My GPS'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* ⬇️ DOWNWARD ARROW FROM MY LOCATION TO STOPS */}
          <div className="flex flex-col items-center justify-center my-0.5" aria-hidden="true">
            <div className="w-0.5 h-3.5 bg-sky-400" />
            <div className="w-6 h-6 rounded-full bg-white border-2 border-sky-500 shadow-2xs flex items-center justify-center text-[#0284C7] -my-0.5 z-10">
              <ArrowDown className="w-3.5 h-3.5 stroke-[3]" />
            </div>
            <div className="w-0.5 h-3.5 bg-sky-400" />
          </div>

          {/* ========================================================================= */}
          {/* ITINERARY STOPS LIST (BUILDS DIRECTLY BETWEEN ORIGIN & ADD STOP BUTTONS)  */}
          {/* ========================================================================= */}
          {currentTrip.stops.length > 0 && (
            <div className="space-y-0 animate-fadeIn" id="itinerary-timeline-cards-list">
              {currentTrip.stops.map((stop, index) => {
                const isCurrentActive = viewMode === 'active' && !stop.isCompleted && (
                  index === activeStopIndex || (activeStopIndex >= currentTrip.stops.length && index === currentTrip.stops.length - 1)
                );
                const nextStopForRide = currentTrip.stops[index + 1];

                return (
                  <div key={stop.id} className="space-y-0">
                    {/* Stop Card Matching Reference UI */}
                    <div
                      id={`timeline-stop-card-${stop.id}`}
                      className={`relative rounded-3xl p-4 sm:p-5 border transition-all ${
                        stop.isCompleted
                          ? 'bg-slate-50/80 border-slate-200 opacity-80'
                          : isCurrentActive
                          ? 'bg-white border-sky-500 ring-2 ring-sky-200 shadow-md'
                          : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                        <div className="flex items-start sm:items-center gap-3 min-w-0">
                          {/* Index Circle / Checkmark */}
                          <button
                            type="button"
                            id={`toggle-stop-complete-${stop.id}`}
                            onClick={() => handleToggleCompletion(stop.id)}
                            className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                              stop.isCompleted
                                ? 'bg-emerald-600 border-emerald-600 text-white'
                                : isCurrentActive
                                ? 'border-sky-500 bg-sky-50 text-sky-700 font-bold text-xs'
                                : 'border-slate-300 hover:border-sky-400 bg-white text-slate-800 font-bold text-xs shadow-2xs'
                            }`}
                            title={t.markCompleted}
                          >
                            {stop.isCompleted ? (
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            ) : (
                              <span>{index + 1}</span>
                            )}
                          </button>

                          {/* Photo Thumbnail with Category Icon */}
                          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200/80 relative shadow-2xs">
                            <img 
                              src={stop.imageUrl || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80'} 
                              alt={stop.name}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                            <span className="absolute bottom-1 right-1 text-xs bg-slate-900/75 backdrop-blur-xs px-1 py-0.5 rounded-md text-white">
                              {stop.categoryIcon || '📍'}
                            </span>
                          </div>

                          {/* Stop Info Details */}
                          <div className="min-w-0 space-y-0.5">
                            <div className="flex items-center gap-2 flex-wrap">
                              {editingTimeStopId === stop.id ? (
                                <input
                                  type="text"
                                  defaultValue={stop.time}
                                  autoFocus
                                  onBlur={(e) => handleUpdateTime(stop.id, e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleUpdateTime(stop.id, (e.target as HTMLInputElement).value);
                                  }}
                                  className="text-xs font-bold px-2 py-0.5 border border-sky-400 rounded-lg w-20 bg-white"
                                />
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setEditingTimeStopId(stop.id)}
                                  className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#0284C7] bg-sky-50 hover:bg-sky-100 px-2.5 py-0.5 rounded-lg border border-sky-100 transition-colors cursor-pointer"
                                  title="Click to change time"
                                >
                                  <Clock className="w-3 h-3" />
                                  <span>{stop.time}</span>
                                </button>
                              )}

                              <span className="text-[11px] font-bold text-slate-500">
                                • {stop.category}
                              </span>

                              {isCurrentActive && (
                                <span className="text-[10px] font-black uppercase tracking-wider text-sky-700 bg-sky-100 px-2 py-0.5 rounded-full">
                                  {t.currentStop}
                                </span>
                              )}
                            </div>

                            <h3 className={`font-extrabold text-sm sm:text-base tracking-tight ${stop.isCompleted ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                              {stop.name}
                            </h3>

                            <p className="text-xs text-slate-500 flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span className="truncate">{stop.address || `${stop.town}, Martha’s Vineyard`}</span>
                            </p>
                          </div>
                        </div>

                        {/* Right Action Icons & Up/Down/Delete Control Pill */}
                        <div className="flex items-center gap-2 self-end sm:self-center border-t sm:border-t-0 pt-2 sm:pt-0 w-full sm:w-auto justify-between sm:justify-end">
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => setShowDirectionsModal(stop)}
                              className="p-2 rounded-xl text-slate-600 hover:text-[#0284C7] hover:bg-sky-50 transition-colors cursor-pointer"
                              title={t.directions}
                            >
                              <Navigation className="w-4 h-4" />
                            </button>
                            {stop.phone && (
                              <a
                                href={`tel:${stop.phone}`}
                                className="p-2 rounded-xl text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
                                title={t.call}
                              >
                                <Phone className="w-4 h-4" />
                              </a>
                            )}
                          </div>

                          {/* Up, Down, Delete Pill matching reference design */}
                          <div className="flex items-center gap-0.5 bg-slate-100/90 p-1 rounded-2xl border border-slate-200">
                            <button
                              type="button"
                              disabled={index === 0}
                              onClick={() => handleMoveStop(index, 'up')}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 disabled:opacity-30 transition-colors cursor-pointer"
                              title="Move Up"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={index === currentTrip.stops.length - 1}
                              onClick={() => handleMoveStop(index, 'down')}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 disabled:opacity-30 transition-colors cursor-pointer"
                              title="Move Down"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemoveStop(stop.id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                              title="Remove Stop"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Downward Connector between stops */}
                    {index < currentTrip.stops.length - 1 ? (
                      <div className="flex flex-col items-center justify-center my-1.5" aria-hidden="true">
                        <div className="w-0.5 h-3 bg-sky-300" />
                        <div className="w-5 h-5 rounded-full bg-white border border-sky-400 shadow-2xs flex items-center justify-center text-[#0284C7] -my-0.5 z-10">
                          <ArrowDown className="w-3 h-3 stroke-[2.5]" />
                        </div>
                        <div className="w-0.5 h-3 bg-sky-300" />
                      </div>
                    ) : (
                      /* Downward Arrow after the last stop towards Add Stop buttons */
                      <div className="flex flex-col items-center justify-center my-1.5" aria-hidden="true">
                        <div className="w-0.5 h-3.5 bg-sky-400" />
                        <div className="w-6 h-6 rounded-full bg-white border-2 border-sky-500 shadow-2xs flex items-center justify-center text-[#0284C7] -my-0.5 z-10">
                          <ArrowDown className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                        <div className="w-0.5 h-3.5 bg-sky-400" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* DYNAMIC DUAL ACTIONS: "+ ADD STOP" & "✨ SMART OPTION" */}
          <div className="flex flex-col items-center gap-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full">
              {/* Button 1: + Add Stop (Opens Catalog/Custom modal) */}
              <button
                type="button"
                id="itinerary-add-stop-after-origin-btn"
                onClick={() => handleOpenAddStopModal(currentTrip.stops.length)}
                className="w-full bg-sky-50/90 hover:bg-sky-100 active:scale-98 text-[#0284C7] hover:text-sky-800 border-2 border-dashed border-[#0284C7] font-black text-xs sm:text-sm py-3 px-4 rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span>{language === 'PT' ? '+ Adicionar Parada' : '+ Add Stop'}</span>
              </button>

              {/* Button 2: Smart Option (Scrolls down to Official Partners showcase) */}
              <button
                type="button"
                id="itinerary-smart-options-jump-btn"
                onClick={handleScrollToOfficialPartners}
                className="w-full bg-gradient-to-r from-amber-500/10 via-amber-500/15 to-amber-600/10 hover:from-amber-500/20 hover:to-amber-600/20 active:scale-98 text-amber-950 hover:text-amber-900 border-2 border-dashed border-amber-400/90 font-black text-xs sm:text-sm py-3 px-4 rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
                title={language === 'PT' ? 'Explorar opções inteligentes e comércios credenciados oficiais' : 'Explore smart recommendations from Official Partners'}
              >
                <Sparkles className="w-4 h-4 text-amber-600 animate-pulse" />
                <span className="flex items-center gap-1.5">
                  <span>{language === 'PT' ? 'Smart Option' : 'Smart Option'}</span>
                  <span className="text-[10px] font-black uppercase tracking-wider bg-amber-200/80 text-amber-900 px-2 py-0.5 rounded-full border border-amber-300">
                    {language === 'PT' ? 'PARTNERS' : 'PARTNERS'}
                  </span>
                </span>
              </button>
            </div>
          </div>

          {/* ⬇️ DOWNWARD ARROW FROM BUTTONS TO STATS */}
          <div className="flex flex-col items-center justify-center my-0.5" aria-hidden="true">
            <div className="w-0.5 h-3 bg-sky-400" />
            <div className="w-5 h-5 rounded-full bg-white border border-sky-400 shadow-2xs flex items-center justify-center text-[#0284C7] -my-0.5 z-10">
              <ArrowDown className="w-3 h-3 stroke-[3]" />
            </div>
            <div className="w-0.5 h-3 bg-sky-400" />
          </div>

          {/* 🚗 ROAD TRIP STATS & FULL ROUTE NAVIGATION BAR */}
          <div 
            id="road-trip-overview-bar"
            className="bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 rounded-3xl p-5 sm:p-6 text-white shadow-md border border-slate-800 flex flex-col items-center justify-center text-center gap-4 animate-fadeIn"
          >
            <div className="flex flex-col items-center justify-center text-center gap-2 max-w-lg mx-auto">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center justify-center shadow-inner">
                <Car className="w-6 h-6 text-emerald-300" />
              </div>
              <div className="flex flex-col items-center justify-center text-center">
                <div className="flex items-center justify-center gap-2 flex-wrap">
                  <span className="text-xs font-black uppercase tracking-wider text-emerald-300">
                    🚗 {language === 'PT' ? 'Roteiro de Carro Otimizado' : 'Optimized Road Trip'}
                  </span>
                  <span className="text-[10px] font-bold bg-white/10 px-2.5 py-0.5 rounded-full text-slate-200">
                    {totalStops} {language === 'PT' ? 'paradas' : 'stops'}
                  </span>
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-white mt-1 text-center">
                  {totalDriveStats.minutes > 0 ? (
                    <span>
                      ~{totalDriveStats.minutes} min {language === 'PT' ? 'de direção' : 'drive time'} • ~{totalDriveStats.miles} {language === 'PT' ? 'milhas de asfalto' : 'road miles'}
                    </span>
                  ) : (
                    <span>{language === 'PT' ? 'Adicione paradas para calcular a rota' : 'Add stops to calculate road route'}</span>
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              id="start-trip-now-app-modal-btn"
              onClick={() => setShowNavigationAppsModal(true)}
              className="bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-black text-sm px-6 py-3 rounded-2xl shadow-lg hover:shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer w-full sm:w-auto"
              title={language === 'PT' ? 'Escolha seu aplicativo GPS favorito (Google Maps, Apple Maps, Waze)' : 'Choose your favorite navigation app (Google Maps, Apple Maps, Waze)'}
            >
              <Navigation className="w-4 h-4 text-emerald-100 fill-emerald-100/30" />
              <span className="tracking-wide">{language === 'PT' ? 'Start Trip now' : 'Start Trip now'}</span>
            </button>
          </div>

          {/* MAP INTEGRATION — INTERACTIVE ISLAND ROUTE MAP */}
          {showMapPreview && (
            <div 
              id="trip-interactive-map-section"
              className="space-y-2 animate-fadeIn"
            >
              <InteractiveRouteMap 
                stops={currentTrip.stops}
                language={language}
                userLocationTown={selectedStartingTown}
                isLiveLocationActive={isLiveLocationActive}
                onAddStopToRoute={(poi) => {
                  handleInsertStopAt({
                    name: poi.name,
                    category: poi.category,
                    categoryIcon: '📍',
                    town: poi.town,
                    address: poi.address,
                    imageUrl: poi.imageUrl,
                    time: '1:00 PM',
                    notes: poi.notes,
                    isDemoData: true
                  }, currentTrip.stops.length);
                }}
              />
            </div>
          )}

          {/* ========================================================================= */}
          {/* OFFICIAL PARTNERS & SMART SUGGESTIONS SECTION                             */}
          {/* ========================================================================= */}
          <div id="official-partners-section" className="space-y-4 pt-2">
            {/* ⭐ PREMIUM PARTNER BUSINESSES (PLANO PREMIUM) */}
            <PremiumPartnersRouteSection
              currentTown={lastStopTown}
              existingStopNames={existingStopNames}
              onAddStop={handleAddSuggestionStop}
              onRemoveStop={handleRemoveStopByName}
              language={language}
            />

            {/* 🏪 STANDARD PARTNER BUSINESSES (PLANO STANDARD) */}
            <SequentialStopSuggester
              currentTown={lastStopTown}
              currentStopName={lastStopName}
              existingStopNames={existingStopNames}
              onAddStop={handleAddSuggestionStop}
              onRemoveStop={handleRemoveStopByName}
              language={language}
            />
          </div>

            {/* 4. PROMINENT "START MY TRIP" & ACTIONS SECTION */}
            <div className="pt-4 space-y-3 border-t-2 border-slate-200">
              
              {/* PRIMARY START MY TRIP BUTTON */}
              {viewMode === 'itinerary' && (
                <button
                  type="button"
                  id="primary-start-my-trip-btn"
                  onClick={handleStartMyTrip}
                  className="w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-700 active:scale-[0.99] text-white font-black text-sm sm:text-base py-4 sm:py-4.5 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2.5 cursor-pointer border border-emerald-400/30"
                >
                  <Play className="w-5 h-5 fill-white stroke-none" />
                  <span className="tracking-wide uppercase">
                    {language === 'PT' ? '🚀 INICIAR MEU ROTEIRO AGORA' : '🚀 START MY TRIP'}
                  </span>
                </button>
              )}

              {/* Secondary actions: Back & Save */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5">
                <button
                  type="button"
                  onClick={() => setViewMode('planner')}
                  className="w-full sm:w-auto text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-4 py-2.5 rounded-xl transition-colors cursor-pointer text-center"
                >
                  ← {language === 'PT' ? 'Voltar ao Planejador' : 'Back to Planner'}
                </button>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handleSaveTripManual}
                    className="w-full sm:w-auto text-xs font-bold text-slate-700 hover:text-slate-900 border border-slate-300 hover:bg-slate-50 px-4 py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Bookmark className="w-4 h-4 text-[#0284C7]" />
                    <span>{t.saveTrip}</span>
                  </button>

                  <a
                    href={fullGoogleMapsRouteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto text-xs font-bold text-[#0284C7] hover:text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 px-4 py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#0284C7]" />
                    <span>Google Maps</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

      {/* ========================================================================= */}
      {/* MODAL: ADD STOP (CATALOG EXPLORER + CUSTOM PLACE)                         */}
      {/* ========================================================================= */}
      {showAddStopModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-5 sm:p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4 animate-fadeIn my-6">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-sky-100 flex items-center justify-center text-[#0284C7]">
                  <Plus className="w-4 h-4 stroke-[3]" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">
                    {language === 'PT' ? 'Adicionar Parada ao Roteiro' : 'Add Stop to Itinerary'}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {language === 'PT' 
                      ? `Inserindo na posição ${addStopTargetIndex + 1}` 
                      : `Inserting at stop #${addStopTargetIndex + 1}`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowAddStopModal(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tabs: Catalog vs Custom */}
            <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-2xl gap-1">
              <button
                type="button"
                onClick={() => setAddStopActiveTab('catalog')}
                className={`py-2 px-3 rounded-xl text-xs font-extrabold transition-all ${
                  addStopActiveTab === 'catalog'
                    ? 'bg-white text-[#0284C7] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {language === 'PT' ? '📍 Lugares da Ilha (1-Clique)' : '📍 Island Catalog (1-Click)'}
              </button>
              <button
                type="button"
                onClick={() => setAddStopActiveTab('custom')}
                className={`py-2 px-3 rounded-xl text-xs font-extrabold transition-all ${
                  addStopActiveTab === 'custom'
                    ? 'bg-white text-[#0284C7] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {language === 'PT' ? '✍️ Digitar Local' : '✍️ Custom Place'}
              </button>
            </div>

            {/* TAB 1: CATALOG SEARCH & 1-CLICK SELECT */}
            {addStopActiveTab === 'catalog' && (
              <div className="space-y-3">
                {/* Search Bar */}
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder={language === 'PT' ? 'Buscar praia, restaurante, café, farol...' : 'Search beach, restaurant, cafe, lighthouse...'}
                    value={addStopSearchQuery}
                    onChange={(e) => setAddStopSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-[#0284C7] focus:outline-none bg-slate-50/50"
                  />
                </div>

                {/* Category Filter Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px] font-bold scrollbar-none">
                  {[
                    { id: 'all', label: language === 'PT' ? 'Todos' : 'All' },
                    { id: 'beaches', label: '🏖️ Beaches' },
                    { id: 'coffee', label: '☕ Coffee & Bakeries' },
                    { id: 'dining', label: '🍽️ Dining & Seafood' },
                    { id: 'historic', label: '🏛️ Sights' },
                    { id: 'ice_cream', label: '🍦 Ice Cream' },
                    { id: 'brazilian', label: '🇧🇷 Brazilian' },
                  ].map(cat => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setAddStopCategoryFilter(cat.id)}
                      className={`px-2.5 py-1 rounded-lg shrink-0 transition-colors ${
                        addStopCategoryFilter === cat.id
                          ? 'bg-[#0284C7] text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Filtered Results List */}
                <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
                  {filteredCatalogStops.slice(0, 15).map(item => (
                    <div
                      key={item.name}
                      className="p-2.5 rounded-2xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50/40 transition-all flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img 
                          src={item.imageUrl} 
                          alt={item.name}
                          className="w-12 h-12 rounded-xl object-cover shrink-0 border border-slate-200"
                        />
                        <div className="min-w-0">
                          <h4 className="font-extrabold text-xs text-slate-900 truncate">{item.name}</h4>
                          <p className="text-[10px] text-slate-500 truncate">{item.town} • {item.category}</p>
                          {item.notes && (
                            <p className="text-[10px] text-slate-600 line-clamp-1 italic">{item.notes}</p>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handlePickCatalogStop(item)}
                        className="bg-[#0284C7] hover:bg-sky-700 active:scale-95 text-white font-black text-xs py-1.5 px-3 rounded-xl transition-all shrink-0 flex items-center gap-1 shadow-2xs cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 stroke-[3]" />
                        <span>{language === 'PT' ? 'Adicionar' : 'Add'}</span>
                      </button>
                    </div>
                  ))}

                  {filteredCatalogStops.length === 0 && (
                    <div className="text-center py-6 text-slate-500 text-xs font-medium">
                      {language === 'PT' ? 'Nenhum local encontrado para esta busca.' : 'No places found matching your search.'}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: CUSTOM PLACE FORM */}
            {addStopActiveTab === 'custom' && (
              <form onSubmit={handleAddStopSubmit} className="space-y-3.5 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    {language === 'PT' ? 'Nome do local ou negócio:' : 'Place / Business Name:'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Morning Glory Farm, Edgartown Lighthouse"
                    value={newStopName}
                    onChange={(e) => setNewStopName(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-[#0284C7] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">
                      {language === 'PT' ? 'Cidade:' : 'Town:'}
                    </label>
                    <select
                      value={newStopTown}
                      onChange={(e) => setNewStopTown(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-[#0284C7] focus:outline-none bg-white"
                    >
                      {TRIP_TOWNS.map(t => (
                        <option key={t.id} value={t.name}>{t.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">
                      {language === 'PT' ? 'Horário estimado:' : 'Scheduled Time:'}
                    </label>
                    <input
                      type="text"
                      value={newStopTime}
                      onChange={(e) => setNewStopTime(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-[#0284C7] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    {language === 'PT' ? 'Categoria:' : 'Category:'}
                  </label>
                  <select
                    value={newStopCategory}
                    onChange={(e) => setNewStopCategory(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-[#0284C7] focus:outline-none bg-white"
                  >
                    <option value="Coffee & Bakery">Coffee & Bakery</option>
                    <option value="Restaurants">Restaurants & Dining</option>
                    <option value="Beaches">Beaches & Coastal</option>
                    <option value="Historic Place">Historic Place</option>
                    <option value="Shopping & Culture">Shopping & Culture</option>
                    <option value="Ice Cream & Desserts">Ice Cream & Desserts</option>
                    <option value="Outdoor & Scenic">Outdoor & Scenic</option>
                    <option value="Brazilian Spots">Brazilian Spots</option>
                  </select>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddStopModal(false)}
                    className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50"
                  >
                    {t.cancel}
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#0284C7] text-white font-bold hover:bg-sky-700 shadow-xs"
                  >
                    {language === 'PT' ? 'Adicionar ao Roteiro' : 'Add to Itinerary'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: ORIGIN / MY LOCATION SELECTOR                                      */}
      {/* ========================================================================= */}
      {showOriginModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-5 sm:p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <LocateFixed className="w-5 h-5 text-[#0284C7]" />
                <h3 className="font-extrabold text-base text-slate-900">
                  {language === 'PT' ? 'Escolha sua Localização de Partida' : 'Choose Starting Origin'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowOriginModal(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick GPS Live button */}
            <button
              type="button"
              onClick={() => {
                handleDetectLiveLocation();
                setShowOriginModal(false);
              }}
              className="w-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-800 font-extrabold text-xs py-3 px-4 rounded-2xl transition-all flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2">
                <LocateFixed className="w-4 h-4 text-emerald-600 animate-pulse" />
                <span>{language === 'PT' ? 'Usar Meu GPS Atual (Ao Vivo)' : 'Use Current Device GPS (Live)'}</span>
              </div>
              <span className="text-[10px] bg-emerald-600 text-white px-2 py-0.5 rounded-full font-bold">Auto</span>
            </button>

            {/* Popular Ports & Hubs */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                {language === 'PT' ? 'Ou selecione um porto ou cidade:' : 'Or pick a ferry port / town:'}
              </span>

              <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                {STARTING_TOWN_HUBS.map(hub => (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => {
                      setSelectedStartingTown(hub.id);
                      setIsLiveLocationActive(false);
                      setLiveLocationLabel(null);
                      setShowOriginModal(false);
                    }}
                    className={`w-full p-3 rounded-2xl border text-left transition-all flex items-center justify-between gap-2 ${
                      selectedStartingTown === hub.id && !isLiveLocationActive
                        ? 'border-[#0284C7] bg-sky-50/70 font-extrabold text-[#0284C7]'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-lg">{hub.icon}</span>
                      <div>
                        <div className="text-xs font-bold">{language === 'PT' ? hub.labelPt : hub.labelEn}</div>
                        <div className="text-[10px] text-slate-500">{language === 'PT' ? hub.descPt : hub.descEn}</div>
                      </div>
                    </div>
                    {selectedStartingTown === hub.id && !isLiveLocationActive && (
                      <Check className="w-4 h-4 text-[#0284C7] stroke-[3]" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setShowOriginModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800"
              >
                {t.done}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: DIRECTIONS PREVIEW                                                 */}
      {/* ========================================================================= */}
      {showDirectionsModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-5 sm:p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Navigation className="w-5 h-5 text-[#0284C7]" />
                <h3 className="font-extrabold text-base text-slate-900">
                  {t.directions}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowDirectionsModal(null)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="font-bold text-slate-900 text-sm">
                {showDirectionsModal.name}
              </div>
              <p className="text-slate-600">
                📍 {showDirectionsModal.address}
              </p>

              <div className="p-3 bg-sky-50 rounded-2xl border border-sky-100 text-slate-700 font-medium space-y-1">
                <div className="font-bold text-[#0284C7]">Martha’s Vineyard Navigation:</div>
                <div>• Driving / Cycling via State Road & Edgartown-West Tisbury Rd</div>
                <div>• VTA Bus Transit or MV GO Ride Available</div>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  requestMvGoRideForStop('Current Location', showDirectionsModal.address);
                  setShowDirectionsModal(null);
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 flex items-center gap-1.5"
              >
                <Car className="w-3.5 h-3.5 text-sky-400" />
                <span>Pedir MV GO</span>
              </button>

              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(showDirectionsModal.address)}`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-[#0284C7] text-white text-xs font-bold hover:bg-sky-700 shadow-xs flex items-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Abrir Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: CANCEL ACTIVE TRIP CONFIRMATION                                    */}
      {/* ========================================================================= */}
      {showCancelConfirmModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-5 sm:p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
                  <XCircle className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-base text-slate-900">
                  {language === 'PT' ? 'Cancelar Viagem em Andamento?' : 'Cancel Active Trip?'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowCancelConfirmModal(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {language === 'PT'
                ? 'Você deseja cancelar o modo de navegação em andamento? O progresso das paradas será pausado e o roteiro voltará para o modo de edição/visão geral.'
                : 'Do you want to cancel the in-progress trip navigation? Your stop progress will be saved and the itinerary will return to overview/editing mode.'}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-2 justify-end">
              <button
                type="button"
                onClick={() => setShowCancelConfirmModal(false)}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-colors"
              >
                {language === 'PT' ? 'Continuar Viagem' : 'Keep In Progress'}
              </button>

              <button
                type="button"
                id="confirm-cancel-trip-btn"
                onClick={handleCancelActiveTrip}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <XCircle className="w-4 h-4" />
                <span>{language === 'PT' ? 'Sim, Cancelar Viagem' : 'Yes, Cancel Trip'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: TRIP HISTORY & SAVED TRIPS                                         */}
      {/* ========================================================================= */}
      {showHistoryModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-5 sm:p-6 max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 animate-fadeIn">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-sky-100 text-[#0284C7] flex items-center justify-center">
                  <History className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">
                    {language === 'PT' ? 'Histórico de Viagens & Roteiros' : 'Trip History & Saved Trips'}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {language === 'PT' 
                      ? `${savedTrips.length} ${savedTrips.length === 1 ? 'roteiro registrado' : 'roteiros registrados'}` 
                      : `${savedTrips.length} saved ${savedTrips.length === 1 ? 'itinerary' : 'itineraries'}`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowHistoryModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Scrollable Trip List */}
            <div className="py-4 overflow-y-auto space-y-3 flex-1 pr-1">
              {savedTrips.length === 0 ? (
                <div className="text-center py-10 space-y-3">
                  <div className="w-14 h-14 mx-auto rounded-3xl bg-slate-100 flex items-center justify-center text-slate-400">
                    <History className="w-7 h-7" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-sm text-slate-800">
                      {language === 'PT' ? 'Nenhum histórico de viagem ainda' : 'No trip history yet'}
                    </p>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto">
                      {language === 'PT'
                        ? 'Crie seu primeiro roteiro de viagem por Martha’s Vineyard e salve para acessar aqui a qualquer momento.'
                        : 'Build your first Martha’s Vineyard itinerary and save it to access it anytime here.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowHistoryModal(false);
                      setViewMode('planner');
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#0284C7] hover:bg-sky-700 text-white px-4 py-2 rounded-xl transition-all shadow-xs cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{language === 'PT' ? 'Criar Novo Roteiro' : 'Create New Trip'}</span>
                  </button>
                </div>
              ) : (
                savedTrips.map((trip) => {
                  const isCurrent = currentTrip?.id === trip.id;
                  const isOngoing = trip.status === 'in_progress';
                  const completedStops = trip.stops.filter(s => s.isCompleted).length;
                  const totalStopsCount = trip.stops.length;
                  const uniqueTowns = Array.from(new Set(trip.stops.map(s => s.town))).filter(Boolean);

                  return (
                    <div 
                      key={trip.id}
                      className={`p-4 rounded-2xl border transition-all ${
                        isCurrent 
                          ? 'border-[#0284C7] bg-sky-50/60 shadow-xs ring-1 ring-[#0284C7]/20' 
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-black text-sm text-slate-900 truncate">
                              {getDisplayTripTitle(trip, language)}
                            </span>
                            {isOngoing && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-300">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                {language === 'PT' ? 'Em Andamento' : 'In Progress'}
                              </span>
                            )}
                            {trip.status === 'completed' && (
                              <span className="text-[10px] font-black uppercase tracking-wider bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">
                                {language === 'PT' ? 'Concluído' : 'Completed'}
                              </span>
                            )}
                            {isCurrent && (
                              <span className="text-[10px] font-bold bg-[#0284C7] text-white px-2 py-0.5 rounded-full">
                                {language === 'PT' ? 'Roteiro Ativo' : 'Active Now'}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-3 text-xs text-slate-500 flex-wrap">
                            <span>📍 {totalStopsCount} {language === 'PT' ? 'paradas' : 'stops'} ({completedStops} {language === 'PT' ? 'feitas' : 'done'})</span>
                            {uniqueTowns.length > 0 && (
                              <span>• {uniqueTowns.join(', ')}</span>
                            )}
                            {trip.updatedAt && (
                              <span className="text-slate-400">• {new Date(trip.updatedAt).toLocaleDateString()}</span>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => deleteTripFromCollection(trip.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors shrink-0"
                          title={language === 'PT' ? 'Excluir do histórico' : 'Delete from history'}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Action Buttons */}
                      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                        <div className="text-[11px] text-slate-500 font-medium">
                          {trip.stops[0]?.town 
                            ? (language === 'PT' ? `Início: ${trip.stops[0].town}` : `Start: ${trip.stops[0].town}`)
                            : (trip.towns[0] ? (language === 'PT' ? `Início: ${trip.towns[0]}` : `Start: ${trip.towns[0]}`) : 'Martha’s Vineyard')}
                        </div>

                        <div className="flex items-center gap-1.5">
                          {isOngoing ? (
                            <button
                              type="button"
                              onClick={() => {
                                setCurrentTrip(trip);
                                setViewMode('active');
                                setShowHistoryModal(false);
                              }}
                              className="inline-flex items-center gap-1 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-xl transition-all shadow-xs cursor-pointer"
                            >
                              <Play className="w-3.5 h-3.5 fill-white" />
                              <span>{language === 'PT' ? 'Continuar Viagem' : 'Resume Trip'}</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                startTripExecution(trip);
                                setViewMode('active');
                                setShowHistoryModal(false);
                              }}
                              className="inline-flex items-center gap-1 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-xl transition-all shadow-xs cursor-pointer"
                            >
                              <Play className="w-3.5 h-3.5 fill-white" />
                              <span>{language === 'PT' ? 'Iniciar Navegação' : 'Start Navigation'}</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => {
                              setCurrentTrip(trip);
                              setViewMode('itinerary');
                              setShowHistoryModal(false);
                            }}
                            className="inline-flex items-center gap-1 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
                          >
                            <Route className="w-3.5 h-3.5 text-[#0284C7]" />
                            <span>{language === 'PT' ? 'Ver Roteiro' : 'View Itinerary'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Modal Footer */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setShowHistoryModal(false);
                  setViewMode('planner');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284C7] hover:underline"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{language === 'PT' ? '+ Criar Novo Roteiro' : '+ Create New Itinerary'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowHistoryModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
              >
                {language === 'PT' ? 'Fechar' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: SAVE FOR ANOTHER DAY (CHOOSE DATE & TRIP NAME)                     */}
      {/* ========================================================================= */}
      {showSaveAnotherDayModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fadeIn">
          <div 
            id="save-another-day-modal-panel"
            className="bg-white rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600 font-bold">
                  <Calendar className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-slate-900">
                    {language === 'PT' ? 'Salvar para Outro Dia' : 'Save for another day'}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    {language === 'PT' 
                      ? 'Escolha a data e o nome para programar este roteiro' 
                      : 'Choose the trip date and custom name for your itinerary'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowSaveAnotherDayModal(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleConfirmSaveAnotherDay} className="space-y-4">
              {/* Trip Date Field */}
              <div className="space-y-1.5">
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider">
                  {language === 'PT' ? '📅 Data da Viagem' : '📅 Trip Date'}
                </label>
                <input
                  type="date"
                  required
                  value={scheduleTripDate}
                  onChange={(e) => {
                    const newDate = e.target.value;
                    setScheduleTripDate(newDate);
                    if (newDate) {
                      const parts = newDate.split('-');
                      if (parts.length === 3) {
                        const [y, m, d] = parts;
                        const formatted = `${m}/${d}/${y}`;
                        setScheduleTripTitle(
                          language === 'PT' 
                            ? `${formatted} — Roteiro Cênico por Martha’s Vineyard` 
                            : `${formatted} — Martha’s Vineyard Scenic Trip`
                        );
                      }
                    }
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 bg-white"
                />
              </div>

              {/* Quick Date Select Shortcuts */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] font-bold text-slate-400 uppercase mr-1">
                  {language === 'PT' ? 'Atalhos:' : 'Quick:'}
                </span>
                {[
                  { days: 1, labelEn: 'Tomorrow', labelPt: 'Amanhã' },
                  { days: 2, labelEn: '+2 Days', labelPt: '+2 Dias' },
                  { days: 7, labelEn: 'Next Week', labelPt: 'Próxima Semana' },
                  { days: 30, labelEn: 'Next Month', labelPt: 'Próximo Mês' }
                ].map((item) => {
                  return (
                    <button
                      key={item.days}
                      type="button"
                      onClick={() => {
                        const targetDate = new Date();
                        targetDate.setDate(targetDate.getDate() + item.days);
                        const yyyy = targetDate.getFullYear();
                        const mm = String(targetDate.getMonth() + 1).padStart(2, '0');
                        const dd = String(targetDate.getDate()).padStart(2, '0');
                        const dateStr = `${yyyy}-${mm}-${dd}`;
                        setScheduleTripDate(dateStr);
                        const formatted = `${mm}/${dd}/${yyyy}`;
                        setScheduleTripTitle(
                          language === 'PT' 
                            ? `${formatted} — Roteiro Cênico por Martha’s Vineyard` 
                            : `${formatted} — Martha’s Vineyard Scenic Trip`
                        );
                      }}
                      className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-amber-900 border border-slate-200 transition-colors cursor-pointer"
                    >
                      {language === 'PT' ? item.labelPt : item.labelEn}
                    </button>
                  );
                })}
              </div>

              {/* Trip Name Field */}
              <div className="space-y-1.5">
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider">
                  {language === 'PT' ? '🏷️ Nome do Roteiro' : '🏷️ Trip Name'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={language === 'PT' ? 'Ex: Roteiro Especial com a Família' : 'e.g., Special Family Road Trip'}
                  value={scheduleTripTitle}
                  onChange={(e) => setScheduleTripTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 bg-white"
                />
              </div>

              {/* Trip Summary Preview */}
              {currentTrip && (
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-600">
                      {language === 'PT' ? 'Paradas Inclusas:' : 'Included Stops:'}
                    </span>
                    <span className="font-black text-slate-900">
                      {currentTrip.stops.length} {language === 'PT' ? 'paradas' : 'stops'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 truncate">
                    <MapPin className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                    <span className="truncate">
                      {currentTrip.stops.map(s => s.name).join(' ➔ ') || 'Martha’s Vineyard'}
                    </span>
                  </div>
                </div>
              )}

              {/* Form Buttons */}
              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowSaveAnotherDayModal(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  {language === 'PT' ? 'Cancelar' : 'Cancel'}
                </button>
                
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-black bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-md active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>{language === 'PT' ? 'Salvar Roteiro' : 'Save Trip'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: CHOOSE NAVIGATION APP (GOOGLE MAPS, APPLE MAPS, WAZE, IN-APP GUIDE)*/}
      {/* ========================================================================= */}
      {showNavigationAppsModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white rounded-3xl p-5 sm:p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4 my-6">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-sky-100 text-[#0284C7] flex items-center justify-center">
                  <Navigation className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">
                    {language === 'PT' ? 'Iniciar Navegação no GPS' : 'Start Navigation in GPS'}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {language === 'PT' 
                      ? 'Escolha seu aplicativo de mapas preferido' 
                      : 'Choose your preferred navigation app'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowNavigationAppsModal(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Itinerary brief overview */}
            {currentTrip && currentTrip.stops.length > 0 && (
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-700 font-bold truncate">
                  <span className="text-base">🚗</span>
                  <span className="truncate">{currentTrip.stops.length} {language === 'PT' ? 'paradas na rota' : 'stops in itinerary'}</span>
                </div>
                <span className="font-black text-[#0284C7] bg-sky-50 px-2 py-0.5 rounded-md border border-sky-100 shrink-0">
                  ~{totalDriveStats.minutes} min
                </span>
              </div>
            )}

            {/* App Options List */}
            <div className="space-y-2.5 pt-1">
              {/* Option 1: Google Maps (Full Multi-stop route) */}
              <a
                href={fullGoogleMapsRouteUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowNavigationAppsModal(false)}
                className="group flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:border-sky-500 hover:bg-sky-50/50 transition-all shadow-2xs hover:shadow-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-xl shadow-2xs shrink-0 group-hover:scale-105 transition-transform">
                    🗺️
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-extrabold text-sm text-slate-900">Google Maps</span>
                      <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded-md">
                        {language === 'PT' ? 'Multi-Paradas' : 'Multi-Stop'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 truncate">
                      {language === 'PT' ? 'Rota completa com todas as paradas organizadas' : 'Full itinerary loaded with all waypoints'}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#0284C7] shrink-0" />
              </a>

              {/* Option 2: Apple Maps */}
              <a
                href={appleMapsRouteUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowNavigationAppsModal(false)}
                className="group flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:border-slate-400 hover:bg-slate-50 transition-all shadow-2xs hover:shadow-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-xl shadow-2xs shrink-0 group-hover:scale-105 transition-transform">
                    🍏
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-extrabold text-sm text-slate-900">Apple Maps</span>
                      <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-1.5 py-0.2 rounded-md">
                        iOS / CarPlay
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 truncate">
                      {language === 'PT' ? 'Navegação nativa para iPhone e CarPlay' : 'Native navigation for iPhone and CarPlay'}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-slate-700 shrink-0" />
              </a>

              {/* Option 3: Waze */}
              <a
                href={wazeRouteUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowNavigationAppsModal(false)}
                className="group flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:border-cyan-400 hover:bg-cyan-50/40 transition-all shadow-2xs hover:shadow-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-xl shadow-2xs shrink-0 group-hover:scale-105 transition-transform">
                    🚙
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-extrabold text-sm text-slate-900">Waze</span>
                      <span className="text-[10px] font-bold bg-cyan-100 text-cyan-800 px-1.5 py-0.2 rounded-md">
                        Live Traffic
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 truncate">
                      {language === 'PT' ? 'Alertas em tempo real e trânsito local' : 'Real-time road alerts and island traffic'}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 shrink-0" />
              </a>

              {/* Option 4: MV Locals In-App Interactive Guide */}
              <button
                type="button"
                onClick={() => {
                  setShowNavigationAppsModal(false);
                  handleStartMyTrip();
                }}
                className="w-full group flex items-center justify-between p-3.5 rounded-2xl border-2 border-emerald-200 bg-emerald-50/50 hover:bg-emerald-100/70 transition-all shadow-2xs hover:shadow-sm text-left cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-lg shadow-2xs shrink-0 group-hover:scale-105 transition-transform">
                    🧭
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-extrabold text-sm text-emerald-950">MV Locals Guide</span>
                      <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-200 text-emerald-950 px-1.5 py-0.2 rounded-md">
                        In-App Concierge
                      </span>
                    </div>
                    <p className="text-[11px] text-emerald-800 truncate">
                      {language === 'PT' ? 'Guia interativo passo a passo na tela' : 'Interactive step-by-step island guide'}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-emerald-700 group-hover:translate-x-0.5 transition-transform shrink-0" />
              </button>
            </div>

            {/* Modal Footer */}
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setShowNavigationAppsModal(false)}
                className="w-full py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer text-center"
              >
                {language === 'PT' ? 'Fechar' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: MID-ROUTE STOP INSERTION (ADD STOP BETWEEN / MIDWAY)               */}
      {/* ========================================================================= */}
      <MidRouteStopModal
        isOpen={midRouteModalState.isOpen}
        onClose={() => setMidRouteModalState(prev => ({ ...prev, isOpen: false }))}
        insertIndex={midRouteModalState.insertIndex}
        fromStop={midRouteModalState.fromStop}
        toStop={midRouteModalState.toStop}
        estimatedTime={midRouteModalState.estimatedTime}
        language={language}
        existingStopNames={existingStopNames}
        onAddStop={(newStopData, insertAt) => {
          handleInsertStopAt(newStopData, insertAt);
          setMidRouteModalState(prev => ({ ...prev, isOpen: false }));
        }}
      />
    </div>
  );
};

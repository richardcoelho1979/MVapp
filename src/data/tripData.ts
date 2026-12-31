import { TripInterestId, TripPlan, TripStop } from '../types';

export interface TripInterestOption {
  id: TripInterestId;
  name: string;
  namePt: string;
  icon: string;
}

export const TRIP_INTERESTS: TripInterestOption[] = [
  { id: 'restaurants', name: 'Restaurants', namePt: 'Restaurantes', icon: '🍽️' },
  { id: 'coffee_bakeries', name: 'Coffee & Bakeries', namePt: 'Cafés & Padarias', icon: '☕' },
  { id: 'beaches', name: 'Beaches', namePt: 'Praias', icon: '🏖️' },
  { id: 'shopping', name: 'Shopping', namePt: 'Compras & Lojas', icon: '🛍️' },
  { id: 'arts_culture', name: 'Arts & Culture', namePt: 'Arte & Cultura', icon: '🎨' },
  { id: 'water_activities', name: 'Water Activities', namePt: 'Atividades Aquáticas', icon: '⛵' },
  { id: 'outdoor_hiking', name: 'Outdoor & Hiking', namePt: 'Ar Livre & Trilhas', icon: '🌲' },
  { id: 'ice_cream_desserts', name: 'Ice Cream & Desserts', namePt: 'Sorvetes & Sobremesas', icon: '🍦' },
  { id: 'nightlife', name: 'Nightlife', namePt: 'Vida Noturna & Bares', icon: '🍸' },
  { id: 'historic_places', name: 'Historic Places', namePt: 'Locais Históricos', icon: '🏛️' },
  { id: 'family_activities', name: 'Family Activities', namePt: 'Atividades em Família', icon: '👨‍👩‍👧‍👦' },
  { id: 'brazilian_spots', name: 'Brazilian Spots', namePt: 'Locais & Culinária Brasileira', icon: '🇧🇷' },
];

export const TRIP_TOWNS = [
  { id: 'edgartown', name: 'Edgartown', namePt: 'Edgartown' },
  { id: 'oak-bluffs', name: 'Oak Bluffs', namePt: 'Oak Bluffs' },
  { id: 'vineyard-haven', name: 'Vineyard Haven', namePt: 'Vineyard Haven' },
  { id: 'west-tisbury', name: 'West Tisbury', namePt: 'West Tisbury' },
  { id: 'chilmark', name: 'Chilmark', namePt: 'Chilmark' },
  { id: 'aquinnah', name: 'Aquinnah', namePt: 'Aquinnah' },
];

// Helper to normalize town string into canonical key
export function normalizeTownKey(townStr = ''): string {
  const t = townStr.toLowerCase().trim();
  if (t.includes('oak')) return 'oak-bluffs';
  if (t.includes('vineyard') || t.includes('tisbury') && !t.includes('west')) return 'vineyard-haven';
  if (t.includes('katama')) return 'katama';
  if (t.includes('edgartown') || t.includes('chappaquiddick')) return 'edgartown';
  if (t.includes('west tisbury')) return 'west-tisbury';
  if (t.includes('chilmark') || t.includes('menemsha')) return 'chilmark';
  if (t.includes('aquinnah') || t.includes('gay head')) return 'aquinnah';
  return 'edgartown';
}

export interface DrivingRouteInfo {
  miles: number;
  minutes: number;
  road: string;
  notes?: string;
  proximity: 'same_town' | 'on_route' | 'neighbor' | 'far';
  badgeEn: string;
  badgePt: string;
}

// Real-world Martha's Vineyard driving matrix
const DRIVING_DISTANCES: Record<string, Record<string, { miles: number; minutes: number; road: string }>> = {
  'oak-bluffs': {
    'oak-bluffs': { miles: 1.2, minutes: 4, road: 'Circuit Ave & Seaview Ave' },
    'vineyard-haven': { miles: 3.5, minutes: 8, road: 'Beach Rd / Vineyard Haven Rd' },
    'edgartown': { miles: 6.0, minutes: 12, road: 'Beach Rd (via Jaws Bridge)' },
    'katama': { miles: 9.0, minutes: 18, road: 'Beach Rd & Katama Rd' },
    'west-tisbury': { miles: 8.5, minutes: 15, road: 'Edgartown-West Tisbury Rd' },
    'chilmark': { miles: 14.5, minutes: 24, road: 'State Rd' },
    'aquinnah': { miles: 19.5, minutes: 34, road: 'State Rd' },
  },
  'vineyard-haven': {
    'vineyard-haven': { miles: 1.0, minutes: 3, road: 'Main St & Water St' },
    'oak-bluffs': { miles: 3.5, minutes: 8, road: 'Beach Rd' },
    'edgartown': { miles: 8.0, minutes: 15, road: 'Edgartown-Vineyard Haven Rd' },
    'katama': { miles: 11.0, minutes: 20, road: 'Edgartown-VH Rd & Katama Rd' },
    'west-tisbury': { miles: 7.0, minutes: 12, road: 'State Rd' },
    'chilmark': { miles: 13.0, minutes: 22, road: 'State Rd' },
    'aquinnah': { miles: 18.5, minutes: 32, road: 'State Rd' },
  },
  'edgartown': {
    'edgartown': { miles: 1.0, minutes: 4, road: 'Main St & Water St' },
    'katama': { miles: 3.2, minutes: 7, road: 'Katama Rd' },
    'oak-bluffs': { miles: 6.0, minutes: 12, road: 'Beach Rd (via Jaws Bridge)' },
    'vineyard-haven': { miles: 8.0, minutes: 15, road: 'Edgartown-Vineyard Haven Rd' },
    'west-tisbury': { miles: 8.5, minutes: 14, road: 'Edgartown-West Tisbury Rd' },
    'chilmark': { miles: 15.0, minutes: 25, road: 'Edgartown-West Tisbury Rd & State Rd' },
    'aquinnah': { miles: 20.5, minutes: 36, road: 'State Rd' },
  },
  'katama': {
    'katama': { miles: 1.0, minutes: 3, road: 'Atlantic Dr' },
    'edgartown': { miles: 3.2, minutes: 7, road: 'Katama Rd' },
    'oak-bluffs': { miles: 9.0, minutes: 18, road: 'Beach Rd' },
    'vineyard-haven': { miles: 11.0, minutes: 20, road: 'Edgartown-Vineyard Haven Rd' },
    'west-tisbury': { miles: 11.5, minutes: 20, road: 'Edgartown-West Tisbury Rd' },
    'chilmark': { miles: 17.5, minutes: 30, road: 'State Rd' },
    'aquinnah': { miles: 23.0, minutes: 40, road: 'State Rd' },
  },
  'west-tisbury': {
    'west-tisbury': { miles: 1.5, minutes: 4, road: 'State Rd / Music St' },
    'chilmark': { miles: 6.0, minutes: 11, road: 'State Rd' },
    'vineyard-haven': { miles: 7.0, minutes: 12, road: 'State Rd' },
    'oak-bluffs': { miles: 8.5, minutes: 15, road: 'Edgartown-West Tisbury Rd' },
    'edgartown': { miles: 8.5, minutes: 14, road: 'Edgartown-West Tisbury Rd' },
    'katama': { miles: 11.5, minutes: 20, road: 'Edgartown-West Tisbury Rd' },
    'aquinnah': { miles: 11.8, minutes: 20, road: 'State Rd' },
  },
  'chilmark': {
    'chilmark': { miles: 1.5, minutes: 4, road: 'Basin Rd & North Rd' },
    'aquinnah': { miles: 5.5, minutes: 10, road: 'State Rd' },
    'west-tisbury': { miles: 6.0, minutes: 11, road: 'State Rd' },
    'vineyard-haven': { miles: 13.0, minutes: 22, road: 'State Rd' },
    'edgartown': { miles: 15.0, minutes: 25, road: 'Edgartown-West Tisbury Rd' },
    'oak-bluffs': { miles: 14.5, minutes: 24, road: 'State Rd' },
    'katama': { miles: 17.5, minutes: 30, road: 'State Rd' },
  },
  'aquinnah': {
    'aquinnah': { miles: 1.0, minutes: 3, road: 'Aquinnah Circle / Lighthouse Rd' },
    'chilmark': { miles: 5.5, minutes: 10, road: 'State Rd' },
    'west-tisbury': { miles: 11.8, minutes: 20, road: 'State Rd' },
    'vineyard-haven': { miles: 18.5, minutes: 32, road: 'State Rd' },
    'oak-bluffs': { miles: 19.5, minutes: 34, road: 'State Rd' },
    'edgartown': { miles: 20.5, minutes: 36, road: 'State Rd' },
    'katama': { miles: 23.0, minutes: 40, road: 'State Rd' },
  }
};

export function getDrivingRouteInfo(fromTown: string, toTown: string): DrivingRouteInfo {
  const from = normalizeTownKey(fromTown);
  const to = normalizeTownKey(toTown);

  const fallback = { miles: 5.0, minutes: 10, road: 'Island Route' };
  const data = DRIVING_DISTANCES[from]?.[to] || DRIVING_DISTANCES[to]?.[from] || fallback;

  if (from === to) {
    return {
      ...data,
      notes: data.road,
      proximity: 'same_town',
      badgeEn: `🟢 Same town • ~${data.minutes}m drive`,
      badgePt: `🟢 Na mesma cidade • ~${data.minutes}m de carro`
    };
  }

  if (data.minutes <= 12) {
    return {
      ...data,
      notes: data.road,
      proximity: 'on_route',
      badgeEn: `🟢 On your route • ~${data.minutes}m (${data.miles} mi)`,
      badgePt: `🟢 No seu caminho • ~${data.minutes}m (${data.miles} mi)`
    };
  }

  if (data.minutes <= 22) {
    return {
      ...data,
      notes: data.road,
      proximity: 'neighbor',
      badgeEn: `🟡 Next town • ~${data.minutes}m (${data.miles} mi)`,
      badgePt: `🟡 Cidade vizinha • ~${data.minutes}m (${data.miles} mi)`
    };
  }

  return {
    ...data,
    notes: data.road,
    proximity: 'far',
    badgeEn: `⚠️ Far detour • ~${data.minutes}m (${data.miles} mi)`,
    badgePt: `⚠️ Desvio longo • ~${data.minutes}m (${data.miles} mi)`
  };
}

// Sample Stop Catalog for generating dynamic itineraries
export interface CatalogStopItem extends Omit<TripStop, 'id' | 'time' | 'isCompleted'> {
  partnerTier?: 'premium' | 'standard' | 'free';
}

export const SAMPLE_STOP_CATALOG: CatalogStopItem[] = [
  {
    name: 'Mocha Mott’s & Sweet Bites',
    category: 'Coffee & Bakery',
    categoryIcon: '☕',
    town: 'Oak Bluffs',
    address: '10 Circuit Ave, Oak Bluffs, MA 02557',
    imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80',
    phone: '(508) 696-1922',
    website: 'https://mochamotts.com',
    isDemoData: true,
    partnerTier: 'premium',
    notes: 'Famous local breakfast stop with espresso, breakfast burritos and fresh Brazilian pastries.'
  },
  {
    name: 'Historic Gingerbread Cottages & Tabernacle',
    category: 'Historic Place',
    categoryIcon: '🏛️',
    town: 'Oak Bluffs',
    address: 'Camp Meeting Association, Oak Bluffs, MA 02557',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    website: 'https://mvcma.org',
    isDemoData: true,
    partnerTier: 'free',
    notes: 'Iconic colorful Victorian gingerbread cottages and peaceful walking area.'
  },
  {
    name: 'Edgartown Harbor & Lighthouse Walk',
    category: 'Historic Place',
    categoryIcon: '🏛️',
    town: 'Edgartown',
    address: '121 N Water St, Edgartown, MA 02539',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    isDemoData: true,
    partnerTier: 'free',
    notes: 'Panoramic coastal view of Chappaquiddick and picturesque lighthouse.'
  },
  {
    name: 'Atlantic Fish & Seafood Grill',
    category: 'Lunch',
    categoryIcon: '🍽️',
    town: 'Edgartown',
    address: '2 Main St, Edgartown, MA 02539',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
    phone: '(508) 627-7001',
    website: 'https://theatlanticmv.com',
    isDemoData: true,
    partnerTier: 'premium',
    notes: 'Fresh Katama Bay oysters, clam chowder and harbor views.'
  },
  {
    name: 'South Beach (Katama State Beach)',
    category: 'Beach',
    categoryIcon: '🏖️',
    town: 'Katama (Edgartown)',
    address: 'Atlantic Dr, Edgartown, MA 02539',
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    isDemoData: true,
    partnerTier: 'free',
    notes: 'Vast Atlantic ocean waves and barrier dunes on the south shore.'
  },
  {
    name: 'Mad Martha’s Homemade Ice Cream',
    category: 'Ice Cream',
    categoryIcon: '🍦',
    town: 'Edgartown',
    address: '7 N Water St, Edgartown, MA 02539',
    imageUrl: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=600&q=80',
    phone: '(508) 627-8761',
    isDemoData: true,
    partnerTier: 'premium',
    notes: 'Island staple since 1971 serving over 24 flavors of fresh churned ice cream.'
  },
  {
    name: 'The Port Hunter & Raw Bar',
    category: 'Dinner',
    categoryIcon: '🍽️',
    town: 'Edgartown',
    address: '55 Main St, Edgartown, MA 02539',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
    phone: '(508) 627-7747',
    website: 'https://theporthunter.com',
    isDemoData: true,
    partnerTier: 'premium',
    notes: 'Lively downtown dining with local oysters, craft beer, and acoustic live sets.'
  },
  {
    name: 'Aquinnah Cultural Center & Gay Head Cliffs',
    category: 'Historic Places',
    categoryIcon: '🏛️',
    town: 'Aquinnah',
    address: '35 Aquinnah Circle, Aquinnah, MA 02535',
    imageUrl: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
    isDemoData: true,
    partnerTier: 'free',
    notes: 'Majestic multi-colored clay cliffs and the historic Gay Head Lighthouse.'
  },
  {
    name: 'Menemsha Sunset Lobster & Fish Market',
    category: 'Outdoor & Dining',
    categoryIcon: '🌅',
    town: 'Chilmark',
    address: 'Basin Rd, Chilmark, MA 02535',
    imageUrl: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=600&q=80',
    isDemoData: true,
    partnerTier: 'premium',
    notes: 'World-famous Martha’s Vineyard sunset with hot lobster rolls right on the harbor jetty.'
  },
  {
    name: 'Vineyard Artisans & Alley’s General Store',
    category: 'Shopping & Culture',
    categoryIcon: '🛍️',
    town: 'West Tisbury',
    address: '1045 State Rd, West Tisbury, MA 02575',
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80',
    isDemoData: true,
    partnerTier: 'standard',
    notes: 'Oldest operating general store in Massachusetts and local handcrafted artisan gifts.'
  },
  {
    name: 'Flying Horses Carousel & Sweet Treats',
    category: 'Family Activities',
    categoryIcon: '🎠',
    town: 'Oak Bluffs',
    address: '15 Lake Ave, Oak Bluffs, MA 02557',
    imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
    phone: '(508) 693-9481',
    isDemoData: true,
    partnerTier: 'standard',
    notes: 'Nation’s oldest continuously operating platform carousel with candy counter.'
  },
  {
    name: 'Sabor da Ilha Brazilian Grill & Bakery',
    category: 'Brazilian Spots',
    categoryIcon: '🇧🇷',
    town: 'Vineyard Haven',
    address: '42 Water St, Vineyard Haven, MA 02568',
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    phone: '(508) 693-8821',
    isDemoData: true,
    partnerTier: 'premium',
    notes: 'Authentic Brazilian churrasco rodizio, pão de queijo quentinho, coxinha and açaí.'
  },
  {
    name: 'Back Door Donuts & Hot Night Bakery',
    category: 'Coffee & Bakery',
    categoryIcon: '☕',
    town: 'Oak Bluffs',
    address: '5 Post Office Sq, Oak Bluffs, MA 02557',
    imageUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80',
    phone: '(508) 693-1058',
    isDemoData: true,
    partnerTier: 'premium',
    notes: 'Legendary apple fritters and hot glazed donuts right out of the bakery oven.'
  },
  {
    name: 'State Beach & The Jaws Bridge',
    category: 'Beach',
    categoryIcon: '🏖️',
    town: 'Oak Bluffs',
    address: 'Beach Rd, Oak Bluffs / Edgartown, MA',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    isDemoData: true,
    partnerTier: 'free',
    notes: 'Gentle surf on Nantucket Sound and famous filming spot for the movie Jaws.'
  },
  {
    name: 'The Black Dog Tavern & Harbor Pier',
    category: 'Lunch',
    categoryIcon: '🍽️',
    town: 'Vineyard Haven',
    address: '20 Beach St Ext, Vineyard Haven, MA 02568',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
    phone: '(508) 693-9223',
    website: 'https://theblackdog.com',
    isDemoData: true,
    partnerTier: 'standard',
    notes: 'Historic harbor landmark serving hearty New England clam chowder and coastal classics.'
  },
  {
    name: 'Waterside Market & Espresso Bar',
    category: 'Coffee & Bakery',
    categoryIcon: '☕',
    town: 'Vineyard Haven',
    address: '76 Main St, Vineyard Haven, MA 02568',
    imageUrl: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=600&q=80',
    phone: '(508) 693-8899',
    isDemoData: true,
    partnerTier: 'standard',
    notes: 'Specialty pour-over coffees, egg sandwiches, and sunny sidewalk tables.'
  },
  {
    name: 'Morning Glory Farm & Country Market',
    category: 'Shopping',
    categoryIcon: '🛍️',
    town: 'Edgartown',
    address: '120 Meshacket Rd, Edgartown, MA 02539',
    imageUrl: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=600&q=80',
    phone: '(508) 627-9003',
    isDemoData: true,
    partnerTier: 'premium',
    notes: '60-acre family farm producing sweet corn, homemade pies, farm cheeses, and fresh baked goods.'
  },
  {
    name: '7a Foods & Farmhouse Sandwiches',
    category: 'Lunch',
    categoryIcon: '🍽️',
    town: 'West Tisbury',
    address: '1045 State Rd, West Tisbury, MA 02575',
    imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80',
    phone: '(508) 693-4636',
    isDemoData: true,
    partnerTier: 'standard',
    notes: 'Famous Liz Lemon sandwich, house-baked pastries, and fresh island greens.'
  },
  {
    name: 'Larsen’s Fish Market & Lobster Roll Shack',
    category: 'Dinner',
    categoryIcon: '🌅',
    town: 'Chilmark',
    address: '56 Basin Rd, Chilmark, MA 02535',
    imageUrl: 'https://images.unsplash.com/photo-1559742811-82286364ceaf?auto=format&fit=crop&w=600&q=80',
    phone: '(508) 645-2680',
    isDemoData: true,
    partnerTier: 'premium',
    notes: 'Freshly shucked oysters, steamed lobster dinners, and eating on the harbor dock at sunset.'
  },
  {
    name: 'Chilmark General Store & Front Porch',
    category: 'Coffee & Bakery',
    categoryIcon: '☕',
    town: 'Chilmark',
    address: '7 State Rd, Chilmark, MA 02535',
    imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80',
    isDemoData: true,
    partnerTier: 'standard',
    notes: 'Island gathering porch for iced coffee, breakfast burritos, and local conversation.'
  },
  {
    name: 'The Aquinnah Shop Restaurant & Terrace',
    category: 'Lunch',
    categoryIcon: '🍽️',
    town: 'Aquinnah',
    address: '27 Aquinnah Circle, Aquinnah, MA 02535',
    imageUrl: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=600&q=80',
    phone: '(508) 645-3867',
    isDemoData: true,
    partnerTier: 'standard',
    notes: 'Perched high above the cliffs with ocean vistas toward the Elizabeth Islands.'
  },
  {
    name: 'Katama General Store & Gourmet Deli',
    category: 'Shopping & Deli',
    categoryIcon: '🥪',
    town: 'Katama (Edgartown)',
    address: '170 Katama Rd, Edgartown, MA 02539',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
    isDemoData: true,
    partnerTier: 'standard',
    notes: 'Artisan sandwiches, beach picnic packs, craft beer and outdoor lawn games.'
  },
  {
    name: 'Oak Bluffs Marina Bike & Kayak Adventures',
    category: 'Water Activities',
    categoryIcon: '⛵',
    town: 'Oak Bluffs',
    address: 'Oak Bluffs Harbor, Oak Bluffs, MA 02557',
    imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80',
    isDemoData: true,
    partnerTier: 'standard',
    notes: 'Paddleboards, tandem kayaks and cruisers to explore the calm harbor waters.'
  }
];

export interface SuggestedPlaceItem extends Omit<TripStop, 'id' | 'time' | 'isCompleted'> {
  partnerTier?: 'premium' | 'standard' | 'free';
  drivingInfo: DrivingRouteInfo;
  drivingMinutes: number;
  drivingMiles: number;
  road: string;
}

export type StopSuggestion = SuggestedPlaceItem;

// Get Partner Businesses by tier ('premium' | 'standard') sorted geographically along the route
export function getPartnerBusinessesOnRoute(
  currentTown: string,
  tier: 'premium' | 'standard',
  categoryFilter: string = 'all',
  limit?: number
): SuggestedPlaceItem[] {
  const normalizedCurrent = normalizeTownKey(currentTown);

  const candidates = SAMPLE_STOP_CATALOG.filter((item) => {
    // Only return matching partner tier — free tier is excluded
    if (item.partnerTier !== tier) return false;

    if (!categoryFilter || categoryFilter === 'all') return true;

    const cat = item.category.toLowerCase();
    const target = categoryFilter.toLowerCase();

    if (target.includes('coffee') || target.includes('bakery')) {
      return cat.includes('coffee') || cat.includes('bakery');
    }
    if (target.includes('restaurant') || target.includes('lunch') || target.includes('dinner')) {
      return cat.includes('restaurant') || cat.includes('lunch') || cat.includes('dinner') || cat.includes('dining');
    }
    if (target.includes('ice_cream') || target.includes('dessert') || target.includes('icecream')) {
      return cat.includes('ice cream') || cat.includes('dessert') || cat.includes('bakery');
    }
    if (target.includes('brazilian')) {
      return cat.includes('brazilian') || item.name.toLowerCase().includes('brasileiro') || (item.notes && item.notes.toLowerCase().includes('brazilian'));
    }
    if (target.includes('shopping')) {
      return cat.includes('shopping') || cat.includes('store') || cat.includes('market') || cat.includes('deli');
    }
    if (target.includes('water') || target.includes('activity')) {
      return cat.includes('water') || cat.includes('activity') || cat.includes('carousel');
    }

    return true;
  });

  const enriched: SuggestedPlaceItem[] = candidates.map((item) => {
    const drivingInfo = getDrivingRouteInfo(normalizedCurrent, item.town);
    return {
      ...item,
      drivingInfo,
      drivingMinutes: drivingInfo.minutes,
      drivingMiles: drivingInfo.miles,
      road: drivingInfo.road
    };
  });

  // Sort: closest driving minutes first along the route
  enriched.sort((a, b) => a.drivingInfo.minutes - b.drivingInfo.minutes);

  if (limit && limit > 0) {
    return enriched.slice(0, limit);
  }

  return enriched;
}

// Function to find next stops sorted by driving proximity to current location
export function getSuggestedNextStops(
  currentTown: string,
  categoryFilter: string = 'all',
  currentStopNames: string[] = [],
  limit?: number
): SuggestedPlaceItem[] {
  // Normalize current town
  const normalizedCurrent = normalizeTownKey(currentTown);

  // Filter items
  const candidates = SAMPLE_STOP_CATALOG.filter((item) => {
    // Exclude places already on the route
    if (currentStopNames.some((name) => name.toLowerCase() === item.name.toLowerCase())) {
      return false;
    }

    if (!categoryFilter || categoryFilter === 'all') return true;

    // Map category
    const cat = item.category.toLowerCase();
    const target = categoryFilter.toLowerCase();

    if (target.includes('coffee') || target.includes('bakery')) {
      return cat.includes('coffee') || cat.includes('bakery');
    }
    if (target.includes('restaurant') || target.includes('lunch') || target.includes('dinner')) {
      return cat.includes('restaurant') || cat.includes('lunch') || cat.includes('dinner') || cat.includes('dining');
    }
    if (target.includes('beach')) {
      return cat.includes('beach');
    }
    if (target.includes('historic') || target.includes('culture') || target.includes('arts')) {
      return cat.includes('historic') || cat.includes('arts') || cat.includes('culture') || cat.includes('place');
    }
    if (target.includes('ice_cream') || target.includes('dessert') || target.includes('icecream')) {
      return cat.includes('ice cream') || cat.includes('dessert') || cat.includes('bakery');
    }
    if (target.includes('brazilian')) {
      return cat.includes('brazilian') || item.name.toLowerCase().includes('brasileiro') || (item.notes && item.notes.toLowerCase().includes('brazilian'));
    }
    if (target.includes('shopping')) {
      return cat.includes('shopping') || cat.includes('store') || cat.includes('market');
    }
    if (target.includes('outdoor') || target.includes('hiking')) {
      return cat.includes('outdoor') || cat.includes('hiking') || cat.includes('scenic');
    }

    return true;
  });

  // Calculate driving info and sort ascending by minutes
  const enriched: SuggestedPlaceItem[] = candidates.map((item) => {
    const drivingInfo = getDrivingRouteInfo(normalizedCurrent, item.town);
    return {
      ...item,
      drivingInfo,
      drivingMinutes: drivingInfo.minutes,
      drivingMiles: drivingInfo.miles,
      road: drivingInfo.road
    };
  });

  // Sort: Same town / closest driving minutes first to prevent backtracking
  enriched.sort((a, b) => a.drivingInfo.minutes - b.drivingInfo.minutes);

  if (limit && limit > 0) {
    return enriched.slice(0, limit);
  }

  return enriched;
}

// Predefined Curated Trips for User Profile and Quick Start
export const DEFAULT_SAVED_TRIPS: TripPlan[] = [
  {
    id: 'demo-saturday-trip',
    title: 'My Route',
    dateSubtitle: 'Full Day Classic Exploration • Edgartown & Oak Bluffs',
    interests: ['coffee_bakeries', 'historic_places', 'restaurants', 'beaches', 'ice_cream_desserts'],
    towns: ['oak-bluffs', 'edgartown'],
    duration: 'one_day',
    status: 'planning',
    createdAt: '2026-09-21T09:00:00Z',
    updatedAt: '2026-09-21T09:00:00Z',
    stops: [
      {
        id: 'stop-1',
        time: '9:00 AM',
        name: 'Mocha Mott’s & Sweet Bites',
        category: 'Coffee & Bakery',
        categoryIcon: '☕',
        town: 'Oak Bluffs',
        address: '10 Circuit Ave, Oak Bluffs, MA 02557',
        imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80',
        phone: '(508) 696-1922',
        website: 'https://mochamotts.com',
        isCompleted: false,
        isDemoData: true,
        notes: 'Espresso, cinnamon buns, and breakfast sandwiches to start the morning.'
      },
      {
        id: 'stop-2',
        time: '10:30 AM',
        name: 'Historic Gingerbread Cottages',
        category: 'Historic Place',
        categoryIcon: '🏛️',
        town: 'Oak Bluffs',
        address: 'Camp Meeting Grounds, Oak Bluffs, MA 02557',
        imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
        website: 'https://mvcma.org',
        isCompleted: false,
        isDemoData: true,
        notes: 'Stroll through the fairy-tale Victorian architecture and serene park.'
      },
      {
        id: 'stop-3',
        time: '12:30 PM',
        name: 'Atlantic Fish & Seafood Grill',
        category: 'Lunch',
        categoryIcon: '🍽️',
        town: 'Edgartown',
        address: '2 Main St, Edgartown, MA 02539',
        imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
        phone: '(508) 627-7001',
        website: 'https://theatlanticmv.com',
        isCompleted: false,
        isDemoData: true,
        notes: 'Waterside dining featuring Katama oysters and lobster salad.'
      },
      {
        id: 'stop-4',
        time: '2:30 PM',
        name: 'South Beach (Katama)',
        category: 'Beach',
        categoryIcon: '🏖️',
        town: 'Katama (Edgartown)',
        address: 'Atlantic Dr, Edgartown, MA 02539',
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
        notes: 'Relax under the sun, ocean breeze, and pristine sand dunes.'
      },
      {
        id: 'stop-5',
        time: '5:00 PM',
        name: 'Mad Martha’s Homemade Ice Cream',
        category: 'Ice Cream',
        categoryIcon: '🍦',
        town: 'Edgartown',
        address: '7 N Water St, Edgartown, MA 02539',
        imageUrl: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=600&q=80',
        phone: '(508) 627-8761',
        isCompleted: false,
        isDemoData: true,
        notes: 'Classic waffle cone with local Martha’s Vineyard fudge swirl.'
      },
      {
        id: 'stop-6',
        time: '7:00 PM',
        name: 'The Port Hunter & Raw Bar',
        category: 'Dinner',
        categoryIcon: '🍽️',
        town: 'Edgartown',
        address: '55 Main St, Edgartown, MA 02539',
        imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
        phone: '(508) 627-7747',
        website: 'https://theporthunter.com',
        isCompleted: false,
        isDemoData: true,
        notes: 'Dinner with seafood specials and live local music.'
      }
    ]
  },
  {
    id: 'demo-weekend-trip',
    title: 'Weekend Island Escape',
    dateSubtitle: '2 Days • Coast-to-Coast from Oak Bluffs to Aquinnah',
    interests: ['beaches', 'historic_places', 'restaurants', 'shopping', 'outdoor_hiking'],
    towns: ['oak-bluffs', 'edgartown', 'west-tisbury', 'aquinnah'],
    duration: 'weekend',
    status: 'planning',
    createdAt: '2026-09-20T14:00:00Z',
    updatedAt: '2026-09-20T14:00:00Z',
    stops: [
      {
        id: 'stop-w1',
        time: 'Day 1 • 10:00 AM',
        name: 'Historic Gingerbread Cottages',
        category: 'Historic Place',
        categoryIcon: '🏛️',
        town: 'Oak Bluffs',
        address: 'Camp Meeting Association, Oak Bluffs, MA 02557',
        imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
      },
      {
        id: 'stop-w2',
        time: 'Day 1 • 1:30 PM',
        name: 'South Beach (Katama)',
        category: 'Beach',
        categoryIcon: '🏖️',
        town: 'Edgartown',
        address: 'Atlantic Dr, Edgartown, MA',
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
      },
      {
        id: 'stop-w3',
        time: 'Day 2 • 11:00 AM',
        name: 'Alley’s General Store & Artisans',
        category: 'Shopping & Culture',
        categoryIcon: '🛍️',
        town: 'West Tisbury',
        address: '1045 State Rd, West Tisbury',
        imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
      },
      {
        id: 'stop-w4',
        time: 'Day 2 • 5:30 PM',
        name: 'Menemsha Sunset Clambake',
        category: 'Dinner & Sunset',
        categoryIcon: '🌅',
        town: 'Chilmark',
        address: 'Basin Rd, Chilmark, MA',
        imageUrl: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
      }
    ]
  },
  {
    id: 'demo-family-day',
    title: 'Family Day Adventure',
    dateSubtitle: '1 Day • Fun for all ages, carousel, treats & calm waters',
    interests: ['family_activities', 'ice_cream_desserts', 'beaches'],
    towns: ['oak-bluffs', 'edgartown'],
    duration: 'one_day',
    status: 'planning',
    createdAt: '2026-09-19T10:00:00Z',
    updatedAt: '2026-09-19T10:00:00Z',
    stops: [
      {
        id: 'stop-f1',
        time: '9:30 AM',
        name: 'Flying Horses Carousel',
        category: 'Family Activities',
        categoryIcon: '🎠',
        town: 'Oak Bluffs',
        address: '15 Lake Ave, Oak Bluffs',
        imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
      },
      {
        id: 'stop-f2',
        time: '11:30 AM',
        name: 'State Beach & Jaws Bridge',
        category: 'Beach',
        categoryIcon: '🏖️',
        town: 'Oak Bluffs / Edgartown',
        address: 'Beach Rd',
        imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
      },
      {
        id: 'stop-f3',
        time: '3:00 PM',
        name: 'Mad Martha’s Homemade Ice Cream',
        category: 'Ice Cream',
        categoryIcon: '🍦',
        town: 'Edgartown',
        address: '7 N Water St',
        imageUrl: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
      }
    ]
  },
  {
    id: 'demo-beach-day',
    title: 'Beach Day & Coastal Relaxation',
    dateSubtitle: 'Sun, dunes, surf & harbor stroll',
    interests: ['beaches', 'outdoor_hiking', 'ice_cream_desserts'],
    towns: ['edgartown', 'chilmark'],
    duration: 'one_day',
    status: 'planning',
    createdAt: '2026-09-18T08:30:00Z',
    updatedAt: '2026-09-18T08:30:00Z',
    stops: [
      {
        id: 'stop-b1',
        time: '10:00 AM',
        name: 'South Beach (Katama Barrier Dunes)',
        category: 'Beach',
        categoryIcon: '🏖️',
        town: 'Katama (Edgartown)',
        address: 'Atlantic Dr, Edgartown',
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
      },
      {
        id: 'stop-b2',
        time: '3:30 PM',
        name: 'Lucy Vincent Beach / Cliffs Stroll',
        category: 'Outdoor & Scenic',
        categoryIcon: '🌲',
        town: 'Chilmark',
        address: 'South Rd, Chilmark',
        imageUrl: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
      },
      {
        id: 'stop-b3',
        time: '6:30 PM',
        name: 'Menemsha Harbor Clambake Sunset',
        category: 'Dinner',
        categoryIcon: '🌅',
        town: 'Chilmark',
        address: 'Basin Rd, Chilmark',
        imageUrl: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
      }
    ]
  },
  {
    id: 'demo-food-tour',
    title: 'Island Food Tour & Brazilian Flavors',
    dateSubtitle: 'Bakery morning to harbor dining and fresh churrasco',
    interests: ['restaurants', 'coffee_bakeries', 'brazilian_spots', 'ice_cream_desserts'],
    towns: ['oak-bluffs', 'vineyard-haven', 'edgartown'],
    duration: 'one_day',
    status: 'planning',
    createdAt: '2026-09-17T11:00:00Z',
    updatedAt: '2026-09-17T11:00:00Z',
    stops: [
      {
        id: 'stop-ft1',
        time: '9:00 AM',
        name: 'Mocha Mott’s Espresso & Sweet Bites',
        category: 'Coffee & Bakery',
        categoryIcon: '☕',
        town: 'Oak Bluffs',
        address: '10 Circuit Ave, Oak Bluffs',
        imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
      },
      {
        id: 'stop-ft2',
        time: '12:30 PM',
        name: 'Cantinho Brasileiro & Island Churrasco',
        category: 'Brazilian Spots',
        categoryIcon: '🇧🇷',
        town: 'Vineyard Haven',
        address: 'Main St, Vineyard Haven',
        imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
      },
      {
        id: 'stop-ft3',
        time: '4:30 PM',
        name: 'Mad Martha’s Homemade Ice Cream',
        category: 'Ice Cream',
        categoryIcon: '🍦',
        town: 'Edgartown',
        address: '7 N Water St, Edgartown',
        imageUrl: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
      },
      {
        id: 'stop-ft4',
        time: '7:30 PM',
        name: 'The Port Hunter & Raw Bar',
        category: 'Dinner',
        categoryIcon: '🍽️',
        town: 'Edgartown',
        address: '55 Main St, Edgartown',
        imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
      }
    ]
  }
];

// Helper to generate a custom itinerary based on selected interests, towns and duration
export function generateDemoItinerary(
  interests: TripInterestId[],
  towns: string[],
  duration: 'half_day' | 'one_day' | 'weekend' | 'custom',
  customHours = 6
): TripPlan {
  // Determine number of stops based on duration
  let stopCount = 4;
  let durationLabel = 'One Day — Martha’s Vineyard';
  if (duration === 'half_day') {
    stopCount = 3;
    durationLabel = 'Half Day Experience';
  } else if (duration === 'weekend') {
    stopCount = 6;
    durationLabel = 'Weekend Escape';
  } else if (duration === 'custom') {
    stopCount = Math.max(2, Math.min(8, Math.round(customHours / 1.5)));
    durationLabel = `${customHours} Hours Customized Journey`;
  }

  // Time schedules
  const times = [
    '9:00 AM',
    '10:30 AM',
    '12:30 PM',
    '2:30 PM',
    '5:00 PM',
    '7:00 PM',
    '9:00 PM'
  ];

  // Pick suitable stops from catalog or adjust
  const stops: TripStop[] = [];

  // Filter or prioritize stops that match chosen interests or towns
  const prioritized = SAMPLE_STOP_CATALOG.filter(stop => {
    const matchesTown = towns.length === 0 || towns.some(t => stop.town.toLowerCase().includes(t.replace('-', ' ').toLowerCase()));
    return matchesTown;
  });

  const pool = prioritized.length >= stopCount ? prioritized : SAMPLE_STOP_CATALOG;

  // Build the list
  for (let i = 0; i < stopCount; i++) {
    const item = pool[i % pool.length];
    stops.push({
      ...item,
      id: `generated-stop-${Date.now()}-${i + 1}`,
      time: times[i] || `${9 + i * 2}:00`,
      isCompleted: false,
      isDemoData: true
    });
  }

  const today = new Date();
  const dayName = today.toLocaleDateString('en-US', { weekday: 'long' });

  return {
    id: `trip-${Date.now()}`,
    title: `${dayName} — Martha’s Vineyard`,
    dateSubtitle: `${durationLabel} • Curated Local Itinerary`,
    interests,
    towns,
    duration,
    customHours,
    status: 'planning',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    activeStopIndex: 0,
    stops
  };
}

export interface CuratedRoadTrip {
  id: string;
  titleEn: string;
  titlePt: string;
  subtitleEn: string;
  subtitlePt: string;
  startingTown: string;
  totalMiles: number;
  totalDriveMins: number;
  stopsCount: number;
  imageUrl: string;
  highlightsEn: string[];
  highlightsPt: string[];
  stops: TripStop[];
}

export const CURATED_ROAD_TRIPS: CuratedRoadTrip[] = [
  {
    id: 'down-island-loop',
    titleEn: 'Down-Island Coastal Driving Circuit',
    titlePt: 'Circuito Costeiro Down-Island',
    subtitleEn: 'Oak Bluffs ↔ Beach Road (Jaws Bridge) ↔ Edgartown ↔ Katama Dunes',
    subtitlePt: 'Oak Bluffs ↔ Beach Road (Jaws Bridge) ↔ Edgartown ↔ Dunas de Katama',
    startingTown: 'Oak Bluffs',
    totalMiles: 16.5,
    totalDriveMins: 35,
    stopsCount: 5,
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    highlightsEn: ['Victorian Gingerbread Cottages', 'Iconic Jaws Bridge coastal drive', 'Historic Whaling Captain Mansions', 'South Beach waves'],
    highlightsPt: ['Casinhas gingerbread vitorianas', 'Passeio costeiro da ponte de Tubarão', 'Mansões históricas de baleeiros', 'Ondas de South Beach'],
    stops: [
      {
        id: 'dil-1',
        time: '9:00 AM',
        name: 'Mocha Mott’s & Sweet Bites',
        category: 'Coffee & Bakery',
        categoryIcon: '☕',
        town: 'Oak Bluffs',
        address: '10 Circuit Ave, Oak Bluffs, MA 02557',
        imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80',
        phone: '(508) 696-1922',
        isCompleted: false,
        isDemoData: true,
        notes: 'Coffee and breakfast in bustling downtown Oak Bluffs.'
      },
      {
        id: 'dil-2',
        time: '10:15 AM',
        name: 'Historic Gingerbread Cottages & Tabernacle',
        category: 'Historic Place',
        categoryIcon: '🏛️',
        town: 'Oak Bluffs',
        address: 'Camp Meeting Association, Oak Bluffs, MA 02557',
        imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
        notes: '300 colorful gingerbread houses and open-air wooden Tabernacle.'
      },
      {
        id: 'dil-3',
        time: '11:45 AM',
        name: 'State Beach & The Jaws Bridge',
        category: 'Beach',
        categoryIcon: '🏖️',
        town: 'Oak Bluffs',
        address: 'Beach Rd, Oak Bluffs / Edgartown, MA',
        imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
        notes: 'Drive scenic Beach Road with sound on one side and salt pond on the other.'
      },
      {
        id: 'dil-4',
        time: '1:15 PM',
        name: 'Atlantic Fish & Seafood Grill',
        category: 'Lunch',
        categoryIcon: '🍽️',
        town: 'Edgartown',
        address: '2 Main St, Edgartown, MA 02539',
        imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
        phone: '(508) 627-7001',
        isCompleted: false,
        isDemoData: true,
        notes: 'Harborside lobster rolls and clam chowder with views of Chappaquiddick.'
      },
      {
        id: 'dil-5',
        time: '3:30 PM',
        name: 'South Beach (Katama State Beach)',
        category: 'Beach',
        categoryIcon: '🏖️',
        town: 'Katama (Edgartown)',
        address: 'Atlantic Dr, Edgartown, MA 02539',
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
        notes: 'Miles of white Atlantic sand and rolling ocean breakers.'
      }
    ]
  },
  {
    id: 'up-island-scenic',
    titleEn: 'Up-Island Scenic Sunset Drive',
    titlePt: 'Rota Cênica Up-Island & Pôr do Sol',
    subtitleEn: 'West Tisbury ↔ Chilmark ↔ Menemsha Harbor ↔ Aquinnah Cliffs',
    subtitlePt: 'West Tisbury ↔ Chilmark ↔ Porto de Menemsha ↔ Falésias de Aquinnah',
    startingTown: 'West Tisbury',
    totalMiles: 18.0,
    totalDriveMins: 38,
    stopsCount: 5,
    imageUrl: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
    highlightsEn: ['Oldest General Store in MA', 'Polly Hill botanical pathways', 'Larsen’s dockside lobster clambake', 'Aquinnah clay cliffs sunset'],
    highlightsPt: ['Mercadinho mais antigo de MA', 'Trilhas botânicas de Polly Hill', 'Lagosta fresca no cais de Menemsha', 'Pôr do sol nas falésias de Aquinnah'],
    stops: [
      {
        id: 'uis-1',
        time: '11:00 AM',
        name: 'Vineyard Artisans & Alley’s General Store',
        category: 'Shopping',
        categoryIcon: '🛍️',
        town: 'West Tisbury',
        address: '1045 State Rd, West Tisbury, MA 02575',
        imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
        notes: 'Historic 1858 general store with locally made goods and treats.'
      },
      {
        id: 'uis-2',
        time: '12:30 PM',
        name: '7a Foods & Farmhouse Sandwiches',
        category: 'Lunch',
        categoryIcon: '🍽️',
        town: 'West Tisbury',
        address: '1045 State Rd, West Tisbury, MA 02575',
        imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80',
        phone: '(508) 693-4636',
        isCompleted: false,
        isDemoData: true,
        notes: 'Gourmet artisanal lunch with fresh farm ingredients.'
      },
      {
        id: 'uis-3',
        time: '2:00 PM',
        name: 'Polly Hill Arboretum & Native Woods',
        category: 'Outdoor & Hiking',
        categoryIcon: '🌲',
        town: 'West Tisbury',
        address: '809 State Rd, West Tisbury, MA 02575',
        imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
        notes: 'Serene pine woods and world-renowned horticultural collections.'
      },
      {
        id: 'uis-4',
        time: '4:30 PM',
        name: 'Gay Head Lighthouse & Aquinnah Cliffs',
        category: 'Historic Place',
        categoryIcon: '🏛️',
        town: 'Aquinnah',
        address: '31 Lighthouse Rd, Aquinnah, MA 02535',
        imageUrl: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
        notes: 'Towering multi-colored clay cliffs jutting out into Vineyard Sound.'
      },
      {
        id: 'uis-5',
        time: '6:30 PM',
        name: 'Menemsha Fishing Village & Larsen’s Seafood',
        category: 'Dinner',
        categoryIcon: '🌅',
        town: 'Chilmark',
        address: '56 Basin Rd, Chilmark, MA 02535',
        imageUrl: 'https://images.unsplash.com/photo-1559742811-82286364ceaf?auto=format&fit=crop&w=600&q=80',
        phone: '(508) 645-2680',
        isCompleted: false,
        isDemoData: true,
        notes: 'Legendary sunset with steamed lobster and chowder right on the harbor jetty.'
      }
    ]
  },
  {
    id: 'grand-island-tour',
    titleEn: 'Grand Island Road Trip (Coast-to-Coast)',
    titlePt: 'Grande Volta de Martha’s Vineyard',
    subtitleEn: 'Vineyard Haven ↔ Oak Bluffs ↔ Edgartown ↔ Up-Island',
    subtitlePt: 'Vineyard Haven ↔ Oak Bluffs ↔ Edgartown ↔ Up-Island',
    startingTown: 'Vineyard Haven',
    totalMiles: 26.0,
    totalDriveMins: 52,
    stopsCount: 6,
    imageUrl: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80',
    highlightsEn: ['Ferry terminal arrival', 'Gingerbread cottages', 'Historic whaling captain street', 'Alley’s store', 'Menemsha sunset'],
    highlightsPt: ['Chegada da balsa', 'Casinhas de gingerbread', 'Rua dos capitães baleeiros', 'Mercado Alley’s', 'Pôr do sol em Menemsha'],
    stops: [
      {
        id: 'git-1',
        time: '9:00 AM',
        name: 'Waterside Market & Espresso Bar',
        category: 'Coffee & Bakery',
        categoryIcon: '☕',
        town: 'Vineyard Haven',
        address: '76 Main St, Vineyard Haven, MA 02568',
        imageUrl: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
        notes: 'Kick off your island road trip right by the Vineyard Haven harbor.'
      },
      {
        id: 'git-2',
        time: '10:30 AM',
        name: 'Historic Gingerbread Cottages',
        category: 'Historic Place',
        categoryIcon: '🏛️',
        town: 'Oak Bluffs',
        address: 'Camp Meeting Grounds, Oak Bluffs, MA',
        imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
        notes: 'Charming Victorian cottages just 8 minutes drive from Vineyard Haven.'
      },
      {
        id: 'git-3',
        time: '12:30 PM',
        name: 'Atlantic Fish & Seafood Grill',
        category: 'Lunch',
        categoryIcon: '🍽️',
        town: 'Edgartown',
        address: '2 Main St, Edgartown, MA',
        imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
        notes: 'Waterside dining via the scenic coastal Beach Road drive.'
      },
      {
        id: 'git-4',
        time: '2:30 PM',
        name: 'Morning Glory Farm & Country Market',
        category: 'Shopping',
        categoryIcon: '🛍️',
        town: 'Edgartown',
        address: '120 Meshacket Rd, Edgartown, MA',
        imageUrl: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
        notes: 'Pick up fresh island berries, cider donuts, and artisan cheeses.'
      },
      {
        id: 'git-5',
        time: '4:00 PM',
        name: 'Vineyard Artisans & Alley’s Store',
        category: 'Shopping & Culture',
        categoryIcon: '🛍️',
        town: 'West Tisbury',
        address: '1045 State Rd, West Tisbury, MA',
        imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
        notes: 'Crossing westward along the pastoral Edgartown-West Tisbury Road.'
      },
      {
        id: 'git-6',
        time: '6:30 PM',
        name: 'Menemsha Harbor Sunset & Lobster Rolls',
        category: 'Dinner',
        categoryIcon: '🌅',
        town: 'Chilmark',
        address: 'Basin Rd, Chilmark, MA',
        imageUrl: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=600&q=80',
        isCompleted: false,
        isDemoData: true,
        notes: 'The crowning experience of Martha’s Vineyard with clambake on the rocks.'
      }
    ]
  }
];

export function createTripFromCurated(curatedId: string): TripPlan {
  const roadTrip = CURATED_ROAD_TRIPS.find(r => r.id === curatedId) || CURATED_ROAD_TRIPS[0];
  const today = new Date();
  const dayName = today.toLocaleDateString('en-US', { weekday: 'long' });

  return {
    id: `trip-${Date.now()}`,
    title: `${roadTrip.titleEn}`,
    dateSubtitle: `${roadTrip.subtitleEn} • ${roadTrip.totalMiles} mi (~${roadTrip.totalDriveMins}m driving)`,
    interests: ['beaches', 'restaurants', 'historic_places', 'shopping'],
    towns: [normalizeTownKey(roadTrip.startingTown)],
    duration: 'one_day',
    status: 'planning',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    activeStopIndex: 0,
    stops: roadTrip.stops.map(s => ({
      ...s,
      id: `stop-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      isCompleted: false,
      isDemoData: true
    }))
  };
}

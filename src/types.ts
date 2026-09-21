export type Language = 'EN' | 'PT' | 'ES' | 'FR' | 'DE' | 'IT';

export type TownId = 
  | 'edgartown'
  | 'oak-bluffs'
  | 'vineyard-haven'
  | 'west-tisbury'
  | 'chilmark'
  | 'aquinnah'
  | 'chappaquiddick';

export interface Town {
  id: TownId;
  name: string;
  namePt: string;
  shortDesc: string;
  shortDescPt: string;
  image: string;
  isSubRegion?: boolean; // For Chappaquiddick
}

export type BusinessStatus = 
  | 'open'
  | 'closed'
  | 'closing-soon'
  | 'opens-soon'
  | 'seasonal'
  | 'off-season';

export interface BusinessHours {
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
  sunday: string;
}

export interface SeasonalSchedule {
  isSeasonal: boolean;
  seasonStartMonth?: string; // e.g. "May"
  seasonEndMonth?: string;   // e.g. "October"
  offSeasonNote?: string;
  offSeasonNotePt?: string;
}

export type ApprovalStatus = 'pending' | 'approved' | 'rejected';

export interface Business {
  id: string;
  isDemoData: boolean;
  name: string;
  logo: string;
  coverImage: string;
  description: string;
  descriptionPt?: string;
  town: TownId;
  address: string;
  phone: string;
  email: string;
  website: string;
  whatsapp?: string;
  instagram?: string;
  hours: BusinessHours;
  seasonalSchedule: SeasonalSchedule;
  categories: string[];
  cuisines?: string[];
  services?: string[];
  languagesSpoken: string[]; // e.g. ['English', 'Português', 'Español']
  photos: string[];
  featured?: boolean;
  isInsured?: boolean; // Fully licensed and insured (General Liability / Workers' Comp)
  insuranceDetails?: string; // e.g. "MA Master Lic #12345 • $2M Liability"
  isLocalEssential?: boolean; // Highlighted essential local trade / service for island residents
  essentialCategory?: 'plumber' | 'electrician' | 'handyman' | 'auto_repair' | 'towing_tires' | 'gas_station' | 'airport' | 'emergency';
  rating?: number;
  reviewsCount?: number;
  approvalStatus: ApprovalStatus;
  submittedAt?: string;
  ownerName?: string;
  distancePlaceholder?: string; // e.g., "0.4 mi"
  coordinates?: { lat: number; lng: number };
}

export interface CategoryGroup {
  id: string;
  name: string;
  namePt: string;
  icon: string;
  description: string;
  descriptionPt: string;
  subcategories: string[];
}

export interface FilterState {
  searchQuery: string;
  town: TownId | 'all';
  category: string | 'all';
  cuisine: string | 'all';
  service: string | 'all';
  language: string | 'all';
  onlyOpenNow: boolean;
  onlySeasonal: boolean;
  onlyYearRound: boolean;
  onlyInsured?: boolean;
}

export type UserRole = 
  | 'local'             // Year-round local
  | 'seasonal_resident' // Summer resident / seasonal
  | 'tourist'           // Tourist / visitor
  | 'business_owner'    // Local business owner
  | 'admin';            // MV LOCALS admin

export type ActiveTab = 
  | 'home' 
  | 'explore' 
  | 'map' 
  | 'favorites' 
  | 'profile' 
  | 'business-detail' 
  | 'add-business' 
  | 'admin'
  | 'mv-go'
  | 'trip-planner'
  | 'rentals';

// ==========================================
// MY TRIP — Island Trip Planner & Itinerary
// ==========================================
export type TripInterestId = 
  | 'restaurants'
  | 'coffee_bakeries'
  | 'beaches'
  | 'shopping'
  | 'arts_culture'
  | 'water_activities'
  | 'outdoor_hiking'
  | 'ice_cream_desserts'
  | 'nightlife'
  | 'historic_places'
  | 'family_activities'
  | 'brazilian_spots';

export type TripDuration = 'half_day' | 'one_day' | 'weekend' | 'custom';

export interface TripStop {
  id: string;
  time: string; // e.g. "9:00 AM"
  name: string;
  category: string;
  categoryIcon?: string;
  town: string;
  address: string;
  imageUrl?: string;
  phone?: string;
  website?: string;
  isCompleted: boolean;
  isCustom?: boolean;
  isDemoData: boolean;
  businessId?: string;
  notes?: string;
  coordinates?: { lat: number; lng: number };
}

export interface TripPlan {
  id: string;
  title: string; // e.g. "Saturday — Martha’s Vineyard"
  dateSubtitle: string;
  interests: TripInterestId[];
  towns: string[];
  duration: TripDuration;
  customHours?: number;
  stops: TripStop[];
  status: 'planning' | 'in_progress' | 'completed';
  createdAt: string;
  updatedAt: string;
  activeStopIndex?: number;
}

// ==========================================
// MV GO — Transportation & Mobility Module
// ==========================================
export type MvGoVehicleType = 
  | 'standard' 
  | 'suv' 
  | 'luxury' 
  | 'van' 
  | 'motorcycle';

export interface MvGoRideCategory {
  id: MvGoVehicleType;
  name: string;
  namePt: string;
  description: string;
  descriptionPt: string;
  vehicleExample: string;
  maxPassengers: number;
  estimatedArrivalMins: number;
  baseEstimatedFare: number;
  isAvailable: boolean; // Dynamic based on active drivers in area
  badgeNote?: string;
  badgeNotePt?: string;
}

export type MvGoRideStatus = 
  | 'idle'
  | 'confirming'
  | 'searching'
  | 'driver_found'
  | 'driver_arriving'
  | 'ride_started'
  | 'ride_completed'
  | 'cancelled';

export interface MvGoDriver {
  id: string;
  name: string;
  photo: string;
  phone: string;
  town: TownId;
  rating: number;
  totalRides: number;
  vehicleType: MvGoVehicleType;
  vehicleModel: string;
  vehiclePlate: string;
  vehicleColor: string;
  isOnline: boolean;
  isAvailableNow: boolean;
  subscriptionActive: boolean; // 100% fare retention model
  licenseVerified: boolean;
  islandResidentSince: string;
}

export interface MvGoRideRequest {
  id: string;
  pickup: string;
  destination: string;
  pickupCoordinates?: { lat: number; lng: number };
  destinationCoordinates?: { lat: number; lng: number };
  vehicleType: MvGoVehicleType;
  isScheduled: boolean;
  scheduledDate?: string;
  scheduledTime?: string;
  estimatedFare: number;
  estimatedArrivalMins: number;
  status: MvGoRideStatus;
  driver?: MvGoDriver;
  createdAt: string;
}

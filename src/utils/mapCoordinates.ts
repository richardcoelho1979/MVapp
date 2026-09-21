import { TownId, Business } from '../types';

export interface LatLng {
  lat: number;
  lng: number;
}

export const MARTHAS_VINEYARD_CENTER: LatLng = {
  lat: 41.3980,
  lng: -70.6250
};

export const TOWN_COORDINATES: Record<TownId, LatLng> = {
  'edgartown': { lat: 41.3888, lng: -70.5133 },
  'oak-bluffs': { lat: 41.4552, lng: -70.5606 },
  'vineyard-haven': { lat: 41.4542, lng: -70.6036 },
  'west-tisbury': { lat: 41.3801, lng: -70.6750 },
  'chilmark': { lat: 41.3448, lng: -70.7423 },
  'aquinnah': { lat: 41.3345, lng: -70.8292 },
  'chappaquiddick': { lat: 41.3785, lng: -70.4725 }
};

// Known accurate coordinates for key businesses
const KNOWN_COORDINATES: Record<string, LatLng> = {
  // Chappy
  'chappy-1-ferry': { lat: 41.3883, lng: -70.5098 },
  'chappy-2-slip-away-farm': { lat: 41.3765, lng: -70.4780 },
  'chappy-3-community-center': { lat: 41.3742, lng: -70.4715 },
  'chappy-4-mytoi-garden': { lat: 41.3728, lng: -70.4610 },
  'chappy-5-marine': { lat: 41.3895, lng: -70.5075 },
  'chappy-6-cape-poge': { lat: 41.4208, lng: -70.4522 },

  // Vineyard Haven
  'demo-1': { lat: 41.4518, lng: -70.6065 }, // Sabor da Ilha
  'vh-1-cronigs-market': { lat: 41.4485, lng: -70.6120 },
  'vh-2-black-dog-tavern': { lat: 41.4582, lng: -70.6015 },
  'vh-3-casa-do-brasil-mercado': { lat: 41.4530, lng: -70.6042 },
  'vh-4-waterside-market': { lat: 41.4525, lng: -70.6048 },
  'vh-5-mv-shipyard': { lat: 41.4595, lng: -70.5980 },
  'vh-6-leslies-pharmacy': { lat: 41.4535, lng: -70.6040 },
  'demo-11': { lat: 41.4560, lng: -70.6010 },

  // Oak Bluffs
  'demo-3': { lat: 41.4560, lng: -70.5585 }, // Gingerbread Haven
  'ob-1-back-door-donuts': { lat: 41.4550, lng: -70.5615 },
  'ob-2-lookout-tavern': { lat: 41.4590, lng: -70.5562 },
  'ob-3-flying-horses': { lat: 41.4580, lng: -70.5568 },
  'ob-4-reliable-market': { lat: 41.4545, lng: -70.5605 },
  'ob-5-island-bicycles': { lat: 41.4538, lng: -70.5612 },
  'ob-6-hospital': { lat: 41.4490, lng: -70.5680 },

  // Edgartown
  'demo-2': { lat: 41.3886, lng: -70.5115 }, // Edgartown Harbor Oyster Bar
  'edg-1-morning-glory-farm': { lat: 41.3750, lng: -70.5310 },
  'edg-2-the-port-hunter': { lat: 41.3892, lng: -70.5125 },
  'edg-3-katama-general-store': { lat: 41.3705, lng: -70.5185 },
  'edg-4-meat-and-fish': { lat: 41.3840, lng: -70.5280 },
  'edg-5-bad-martha': { lat: 41.3835, lng: -70.5288 },
  'edg-6-shiretown-auto': { lat: 41.3820, lng: -70.5315 },

  // West Tisbury
  'wt-1-7a-foods': { lat: 41.3798, lng: -70.6745 },
  'wt-2-alleys-general-store': { lat: 41.3800, lng: -70.6742 },
  'wt-3-farmers-market': { lat: 41.3812, lng: -70.6738 },
  'demo-12': { lat: 41.3825, lng: -70.6705 }, // WT Farmer & Carpenter Supply
  'demo-4': { lat: 41.3830, lng: -70.6690 },

  // Chilmark
  'chilmark-1-larsens-fish': { lat: 41.3545, lng: -70.7645 },
  'chilmark-2-general-store': { lat: 41.3440, lng: -70.7420 },
  'chilmark-3-menemsha-galley': { lat: 41.3542, lng: -70.7648 },

  // Aquinnah
  'aquinnah-1-the-shop': { lat: 41.3486, lng: -70.8350 },
  'aquinnah-2-orange-peel-bakery': { lat: 41.3320, lng: -70.8150 },
  'aquinnah-3-gay-head-light': { lat: 41.3495, lng: -70.8360 },

  // Trades and services
  'trade-1-cleaning': { lat: 41.4480, lng: -70.6090 },
  'trade-2-landscaping': { lat: 41.3780, lng: -70.6710 },
  'trade-3-electric-plumbing': { lat: 41.4495, lng: -70.6110 },
  'trade-4-painting': { lat: 41.4520, lng: -70.5630 },
  'trade-5-salon': { lat: 41.4540, lng: -70.5600 },
  'trade-6-taxi': { lat: 41.4550, lng: -70.6020 },
  'trade-7-towing': { lat: 41.4460, lng: -70.6130 }
};

/**
 * Returns exact coordinates or town center with deterministic micro-offset to prevent overlapping pins
 */
export function getBusinessCoordinates(business: Business): LatLng {
  if (business.coordinates) {
    return business.coordinates;
  }

  if (KNOWN_COORDINATES[business.id]) {
    return KNOWN_COORDINATES[business.id];
  }

  const townCenter = TOWN_COORDINATES[business.town] || MARTHAS_VINEYARD_CENTER;

  // Generate deterministic jitter so multiple pins in the same town don't overlap completely
  let hash = 0;
  for (let i = 0; i < business.id.length; i++) {
    hash = (hash << 5) - hash + business.id.charCodeAt(i);
    hash |= 0;
  }

  const latOffset = ((Math.abs(hash) % 100) - 50) * 0.00015;
  const lngOffset = (((Math.abs(hash * 31)) % 100) - 50) * 0.00015;

  return {
    lat: townCenter.lat + latOffset,
    lng: townCenter.lng + lngOffset
  };
}

import { Business } from '../types';
import { CHAPPY_BUSINESSES } from './businesses/chappyBusinesses';
import { SERVICES_TRADES_BUSINESSES } from './businesses/servicesTradesBusinesses';
import { EDGARTOWN_BUSINESSES } from './businesses/edgartownBusinesses';
import { OAK_BLUFFS_BUSINESSES } from './businesses/oakBluffsBusinesses';
import { VINEYARD_HAVEN_BUSINESSES } from './businesses/vineyardHavenBusinesses';
import { UP_ISLAND_BUSINESSES } from './businesses/upIslandBusinesses';

// Base iconic establishments
const BASE_SAMPLE_BUSINESSES: Business[] = [
  {
    id: 'demo-1',
    isDemoData: true,
    name: 'Sabor da Ilha Brazilian Grill & Bakery',
    logo: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=200&q=80',
    coverImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    description: 'Authentic Brazilian churrasco rodizio, savory pão de queijo, freshly baked salgados, açai bowls, and fresh passion fruit juices in the heart of Vineyard Haven. Welcoming year-round islanders, workers, and visitors alike.',
    descriptionPt: 'Autêntico churrasco brasileiro, pão de queijo quentinho, coxinhas, pastel, açaí na tigela e sucos naturais no centro de Vineyard Haven. Atendendo a comunidade o ano todo.',
    town: 'vineyard-haven',
    address: '42 Water Street, Vineyard Haven, MA 02568',
    phone: '(508) 693-8821',
    email: 'contato@sabordailhamv.demo',
    website: 'https://sabordailhamv.demo',
    whatsapp: '+15086938821',
    instagram: '@sabordailhamv',
    categories: ['Restaurants', 'Brazilian', 'Bakeries', 'Breakfast', 'Catering', 'Takeout'],
    cuisines: ['Brazilian', 'Latin American', 'South American'],
    services: ['Dine-In', 'Takeout', 'Catering', 'Private Events'],
    languagesSpoken: ['English', 'Português', 'Español'],
    featured: true,
    rating: 4.9,
    reviewsCount: 142,
    distancePlaceholder: '0.2 mi • Vineyard Haven Harbor',
    approvalStatus: 'approved',
    hours: {
      monday: '7:00 AM – 9:00 PM',
      tuesday: '7:00 AM – 9:00 PM',
      wednesday: '7:00 AM – 9:00 PM',
      thursday: '7:00 AM – 9:30 PM',
      friday: '7:00 AM – 10:00 PM',
      saturday: '7:00 AM – 10:00 PM',
      sunday: '8:00 AM – 8:00 PM',
    },
    seasonalSchedule: {
      isSeasonal: false,
      offSeasonNote: 'Open year-round with daily warm lunch buffet and Brazilian specialty espresso.',
      offSeasonNotePt: 'Aberto o ano inteiro com buffet de almoço e café expresso especial.'
    },
    photos: [
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'demo-2',
    isDemoData: true,
    name: 'Edgartown Harbor Oyster Bar & Grille',
    logo: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=200&q=80',
    coverImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    description: 'Premier seaside dining overlooking the Edgartown Lighthouse and harbor. Serving freshly shucked Katama Bay oysters, chilled lobster rolls, line-caught striped bass, and craft New England cocktails.',
    descriptionPt: 'Restaurante beira-mar sofisticado com vista para o Farol de Edgartown e o porto. Ostras frescas de Katama Bay, sanduíches de lagosta e frutos do mar locais.',
    town: 'edgartown',
    address: '18 Dock Street, Edgartown, MA 02539',
    phone: '(508) 627-4402',
    email: 'reservations@edgartownharborbar.demo',
    website: 'https://edgartownharboroyster.demo',
    whatsapp: '+15086274402',
    instagram: '@edgartownharborgrille',
    categories: ['Restaurants', 'Seafood', 'Dinner', 'Brunch', 'Specialty Food'],
    cuisines: ['Seafood', 'American Coastal'],
    services: ['Patio Seating', 'Harbor Views', 'Raw Bar', 'Valet Parking'],
    languagesSpoken: ['English'],
    featured: true,
    rating: 4.8,
    reviewsCount: 218,
    distancePlaceholder: '0.4 mi • Edgartown Harbor',
    approvalStatus: 'approved',
    hours: {
      monday: '11:30 AM – 10:00 PM',
      tuesday: '11:30 AM – 10:00 PM',
      wednesday: '11:30 AM – 10:00 PM',
      thursday: '11:30 AM – 10:00 PM',
      friday: '11:30 AM – 11:00 PM',
      saturday: '11:00 AM – 11:00 PM',
      sunday: '11:00 AM – 9:30 PM',
    },
    seasonalSchedule: {
      isSeasonal: true,
      seasonStartMonth: 'May',
      seasonEndMonth: 'October',
      offSeasonNote: 'Re-opens May 15 for the summer season with new raw bar terrace.',
      offSeasonNotePt: 'Reabre em 15 de maio para a temporada de verão com novo terraço.'
    },
    photos: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'demo-3',
    isDemoData: true,
    name: 'Gingerbread Haven Artisan Coffee & Roastery',
    logo: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=200&q=80',
    coverImage: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80',
    description: 'Specialty micro-roastery steps from the historic Oak Bluffs Campground. Fresh single-origin pour-overs, nitro cold brew, gluten-free cardamom buns, and warm morning vibes with high-speed fiber Wi-Fi.',
    descriptionPt: 'Microtorrefação artesanal a poucos passos do histórico bairro das casinhas de gingerbread. Cafés especiais filtrados, nitro cold brew e doces frescos.',
    town: 'oak-bluffs',
    address: '14 Circuit Avenue, Oak Bluffs, MA 02557',
    phone: '(508) 693-1994',
    email: 'hello@gingerbreadhavencoffee.demo',
    website: 'https://gingerbreadhavencoffee.demo',
    whatsapp: '+15086931994',
    instagram: '@gingerbreadcoffee_ob',
    categories: ['Coffee Shops', 'Bakeries', 'Breakfast', 'Desserts'],
    cuisines: ['Coffee & Pastries', 'Gluten-Free Options'],
    services: ['Outdoor Bench Seating', 'Free Wi-Fi', 'Beans by the Pound', 'Mobile Order'],
    languagesSpoken: ['English', 'Português'],
    featured: true,
    rating: 4.9,
    reviewsCount: 310,
    distancePlaceholder: '0.1 mi • Circuit Ave',
    approvalStatus: 'approved',
    hours: {
      monday: '6:30 AM – 5:00 PM',
      tuesday: '6:30 AM – 5:00 PM',
      wednesday: '6:30 AM – 5:00 PM',
      thursday: '6:30 AM – 5:00 PM',
      friday: '6:30 AM – 6:00 PM',
      saturday: '6:30 AM – 6:00 PM',
      sunday: '7:00 AM – 4:00 PM',
    },
    seasonalSchedule: {
      isSeasonal: false,
      offSeasonNote: 'Open 7 days year-round with cozy fireplace and winter community game nights.',
      offSeasonNotePt: 'Aberto 7 dias por semana o ano todo com lareira e clima acolhedor.'
    },
    photos: [
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'demo-11',
    isDemoData: true,
    name: 'Vineyard Sound Financial & Legal Advisors',
    logo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=200&q=80',
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    description: 'Providing comprehensive tax preparation, business entity formation, Massachusetts real estate closings, estate planning, and bilingual business consulting for Martha’s Vineyard entrepreneurs.',
    descriptionPt: 'Assessoria contábil, abertura de empresas, planejamento tributário, contratos imobiliários e consultoria jurídica bilíngue para empresários e moradores de Martha’s Vineyard.',
    town: 'vineyard-haven',
    address: '112 Beach Road, Suite 2B, Vineyard Haven, MA 02568',
    phone: '(508) 693-5500',
    email: 'info@vineyardsoundadvisors.demo',
    website: 'https://vineyardsoundadvisors.demo',
    whatsapp: '+15086935500',
    categories: ['Accounting', 'Legal', 'Financial Services', 'Professional Services'],
    services: ['Business Tax Filing', 'Real Estate Closings', 'Payroll Services', 'Notary Public'],
    languagesSpoken: ['English', 'Português'],
    featured: false,
    rating: 5.0,
    reviewsCount: 38,
    distancePlaceholder: '0.5 mi • Beach Road',
    approvalStatus: 'approved',
    hours: {
      monday: '8:30 AM – 5:00 PM',
      tuesday: '8:30 AM – 5:00 PM',
      wednesday: '8:30 AM – 5:00 PM',
      thursday: '8:30 AM – 5:00 PM',
      friday: '8:30 AM – 4:00 PM',
      saturday: 'By Appointment',
      sunday: 'Closed',
    },
    seasonalSchedule: {
      isSeasonal: false,
      offSeasonNote: 'Serving year-round business owners and seasonal homeowners.',
      offSeasonNotePt: 'Atendimento contínuo o ano todo para empresas e pessoas físicas.'
    },
    photos: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'demo-12',
    isDemoData: true,
    name: 'West Tisbury Farmer & Carpenter Supply Co.',
    logo: 'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=200&q=80',
    coverImage: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    description: 'Community hardware store, local lumber, gardening nursery, plumbing fittings, painter tools, and organic soil. Serving island builders, landscapers, and homeowners for over 30 years.',
    descriptionPt: 'Casa de materiais de construção, ferramentas, jardinagem, hidráulica, elétrica e tintas em West Tisbury. Atendimento técnico e amigável para profissionais e moradores.',
    town: 'west-tisbury',
    address: '495 State Road, West Tisbury, MA 02575',
    phone: '(508) 693-3004',
    email: 'counter@wtbuildersupply.demo',
    website: 'https://wtbuildersupply.demo',
    whatsapp: '+15086933004',
    categories: ['Hardware', 'Plumber', 'Carpentry', 'Landscaping', 'Home & Repair'],
    services: ['Key Cutting', 'Paint Mixing', 'Lumber Delivery', 'Tool Sharpening'],
    languagesSpoken: ['English', 'Português'],
    featured: false,
    rating: 4.9,
    reviewsCount: 92,
    distancePlaceholder: '0.8 mi • State Road',
    approvalStatus: 'approved',
    hours: {
      monday: '7:00 AM – 5:00 PM',
      tuesday: '7:00 AM – 5:00 PM',
      wednesday: '7:00 AM – 5:00 PM',
      thursday: '7:00 AM – 5:00 PM',
      friday: '7:00 AM – 5:00 PM',
      saturday: '7:30 AM – 4:00 PM',
      sunday: '9:00 AM – 1:00 PM',
    },
    seasonalSchedule: {
      isSeasonal: false,
      offSeasonNote: 'Open year-round with contractor morning coffee at 7 AM.',
      offSeasonNotePt: 'Aberto o ano inteiro a partir das 7h com café para os trabalhadores.'
    },
    photos: [
      'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80'
    ]
  }
];

export const SAMPLE_BUSINESSES: Business[] = [
  ...BASE_SAMPLE_BUSINESSES,
  ...CHAPPY_BUSINESSES,
  ...SERVICES_TRADES_BUSINESSES,
  ...EDGARTOWN_BUSINESSES,
  ...OAK_BLUFFS_BUSINESSES,
  ...VINEYARD_HAVEN_BUSINESSES,
  ...UP_ISLAND_BUSINESSES
];

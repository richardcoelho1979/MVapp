export type RentalCategory = 'all' | 'bikes' | 'cars' | 'mopeds' | 'watercraft' | 'beach_gear';

export interface RentalCategoryInfo {
  id: RentalCategory;
  labelEn: string;
  labelPt: string;
  labelEs?: string;
  icon: string;
  descEn: string;
  descPt: string;
}

export const RENTAL_CATEGORIES: RentalCategoryInfo[] = [
  {
    id: 'all',
    labelEn: 'All Rentals',
    labelPt: 'Todos os Aluguéis',
    icon: '✨',
    descEn: 'Bikes, e-bikes, cars, Jeeps, mopeds & watercraft across Martha’s Vineyard.',
    descPt: 'Bicicletas, e-bikes, carros, Jeeps, scooters e pranchas em Martha’s Vineyard.'
  },
  {
    id: 'bikes',
    labelEn: 'Bicycles & E-Bikes',
    labelPt: 'Bicicletas & E-Bikes',
    icon: '🚲',
    descEn: 'Cruisers, pedal-assist e-bikes, hybrids, road bikes, kids trailers & free delivery.',
    descPt: 'Cruisers confortáveis, e-bikes elétricas, road, infantis e entrega grátis em pousadas.'
  },
  {
    id: 'cars',
    labelEn: 'Cars & Beach Jeeps',
    labelPt: 'Carros & Jeeps 4x4',
    icon: '🚗',
    descEn: 'Jeep Wranglers with sand permits, convertibles, SUVs, passenger vans & airport pickup.',
    descPt: 'Jeeps Wrangler para areia, conversíveis, SUVs, vans para famílias e retirada na balsa/aeroporto.'
  },
  {
    id: 'mopeds',
    labelEn: 'Mopeds & Scooters',
    labelPt: 'Mopeds & Scooters',
    icon: '🛵',
    descEn: '50cc gas mopeds & scooters in Oak Bluffs. (Single-rider only, helmet mandatory).',
    descPt: 'Mopeds 50cc em Oak Bluffs. (Regra: 1 pessoa por moped, capacete obrigatório).'
  },
  {
    id: 'watercraft',
    labelEn: 'Kayaks & SUP',
    labelPt: 'Caiaques & Stand-Up',
    icon: '🛶',
    descEn: 'Paddleboards, ocean kayaks, pond rentals & guided sunset paddles.',
    descPt: 'Pranchas de SUP, caiaques individuais e duplos em lagoas calmas e praias da ilha.'
  },
  {
    id: 'beach_gear',
    labelEn: 'Beach & Family Gear',
    labelPt: 'Cadeiras, Guarda-Sol & Bebês',
    icon: '🏖️',
    descEn: 'Umbrellas, beach chairs, Yeti coolers, cribs, highchairs & all-terrain strollers.',
    descPt: 'Cadeiras de praia, guarda-sóis, coolers, berços e carrinhos de bebê entregues onde você estiver.'
  }
];

export interface RentalProvider {
  id: string;
  name: string;
  category: 'bikes' | 'cars' | 'mopeds' | 'watercraft' | 'beach_gear';
  vehicleTypes: string[];
  town: string;
  townId: string;
  address: string;
  phone: string;
  website: string;
  imageUrl: string;
  descriptionEn: string;
  descriptionPt: string;
  priceEstimateEn: string;
  priceEstimatePt: string;
  featuresEn: string[];
  featuresPt: string[];
  deliveryAvailable: boolean;
  nearFerryOrAirport?: string;
  isPopular?: boolean;
}

export const RENTAL_PROVIDERS: RentalProvider[] = [
  // --- BICYCLES & E-BIKES ---
  {
    id: 'mv-bike-rentals',
    name: 'Martha’s Vineyard Bike Rentals & Delivery',
    category: 'bikes',
    vehicleTypes: ['Electric Bikes', 'Comfort Cruisers', 'Tandem Bikes', 'Kids Trailers', 'Road Bikes'],
    town: 'Oak Bluffs',
    townId: 'oak-bluffs',
    address: 'Oak Bluffs Harbor & Island-wide Delivery, MA 02557',
    phone: '(508) 693-6593',
    website: 'https://marthasvineyardbikerentals.com',
    imageUrl: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
    descriptionEn: 'The premier bicycle provider with free door-to-door delivery and pickup anywhere on the Vineyard. Featuring high-end pedal assist e-bikes, 21-speed comfort hybrids, and tag-along trailers for children. Helmets, heavy-duty locks, and trail maps included free.',
    descriptionPt: 'A principal locadora de bicicletas com entrega e retirada grátis em qualquer hotel ou casa da ilha. Oferece e-bikes elétricas modernas, bicicletas confortáveis de 21 marchas e carrinhos para crianças. Capacetes, travas reforçadas e mapas de trilhas inclusos.',
    priceEstimateEn: 'From $35/day • E-bikes from $85/day • Multi-day & weekly discounts',
    priceEstimatePt: 'A partir de $35/dia • E-bikes a partir de $85/dia • Desconto semanal',
    featuresEn: ['Free Island Delivery & Pickup', 'Helmets & Locks Included', 'Long-Range E-Bikes', 'Direct Access to Bike Path'],
    featuresPt: ['Entrega e Coleta Grátis na Ilha', 'Capacete e Cadeado Inclusos', 'E-Bikes de Longa Duração', 'Acesso Direto à Ciclovia'],
    deliveryAvailable: true,
    nearFerryOrAirport: 'Free delivery to all Ferry Terminals & Inns',
    isPopular: true
  },
  {
    id: 'edgartown-bicycles',
    name: 'Edgartown Bicycles',
    category: 'bikes',
    vehicleTypes: ['Comfort Cruisers', 'Specialized Road Bikes', 'E-Bikes', 'Gravel Bikes', 'Kids Bikes'],
    town: 'Edgartown',
    townId: 'edgartown',
    address: '212 Upper Main St, Edgartown, MA 02539',
    phone: '(508) 627-9008',
    website: 'https://edgartownbicycles.com',
    imageUrl: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=800&q=80',
    descriptionEn: 'Serving riders for over 30 years right at the gateway to the Katama/South Beach bike path and the State Forest trail network. Top-tier Trek & Specialized fleet, pro tune-ups, flat repair support, and insider trail recommendations.',
    descriptionPt: 'Atendendo ciclistas há mais de 30 anos no início da ciclovia para South Beach/Katama e trilhas da State Forest. Frota de ponta Specialized e Trek, oficina rápida, reparo de pneus e dicas locais de pedal.',
    priceEstimateEn: 'From $38/day • E-bikes from $90/day • $160/week',
    priceEstimatePt: 'A partir de $38/dia • E-bikes a partir de $90/dia • $160/semana',
    featuresEn: ['Katama Bike Path Direct Access', 'Pro Shop & Repairs', 'Premium Trek Fleet', 'Child Seats & Burley Carts'],
    featuresPt: ['Acesso Imediato à Ciclovia de Katama', 'Oficina & Suporte Técnico', 'Frota Trek Premium', 'Cadeirinhas & Carrinhos Infantis'],
    deliveryAvailable: true,
    nearFerryOrAirport: '5 min from Edgartown Harbor / Chappy Ferry',
    isPopular: true
  },
  {
    id: 'andersons-bike-rental',
    name: 'Anderson’s Bike Rentals',
    category: 'bikes',
    vehicleTypes: ['Beach Cruisers', 'Electric Bikes', 'Kid Bikes', 'Tandems'],
    town: 'Oak Bluffs',
    townId: 'oak-bluffs',
    address: '23 Circuit Ave Ext, Oak Bluffs, MA 02557',
    phone: '(508) 693-9346',
    website: 'https://andersonsbikerentals.com',
    imageUrl: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=800&q=80',
    descriptionEn: 'Located 50 yards from the Oak Bluffs Steamship Authority and Island Queen ferry docks. Step right off the ferry, hop on a bike, and pedal straight onto the Beach Road coastal bike path toward the Jaws Bridge and Edgartown.',
    descriptionPt: 'Localizado a 50 metros das balsas Steamship Authority e Island Queen em Oak Bluffs. Saia da balsa e já suba na bicicleta para pedalar na cênica ciclovia da Beach Road em direção à ponte do Tubarão e Edgartown.',
    priceEstimateEn: 'From $32/day • $140/week • Hourly rentals available',
    priceEstimatePt: 'A partir de $32/dia • $140/semana • Aluguel por hora disponível',
    featuresEn: ['Direct Ferry Dock Location', 'Beach Road Coastal Trail Start', 'Quick Rental Check-in', 'Free Luggage Storage during ride'],
    featuresPt: ['Localização Junto ao Porto da Balsa', 'Início da Ciclovia Costeira', 'Retirada Rápida', 'Guarda-Volumes Grátis para Malas'],
    deliveryAvailable: false,
    nearFerryOrAirport: 'Steps from Oak Bluffs Steamship & Island Queen Docks',
    isPopular: true
  },
  {
    id: 'wheel-happy-mv',
    name: 'Wheel Happy Bicycle Shops',
    category: 'bikes',
    vehicleTypes: ['Pedal Assist E-Bikes', 'Comfort Hybrids', 'Adult Tricycles', 'Baby Trailers'],
    town: 'Edgartown',
    townId: 'edgartown',
    address: '8 S Water St & 204 Upper Main St, Edgartown, MA',
    phone: '(508) 627-5928',
    website: 'https://wheelhappybicycles.com',
    imageUrl: 'https://images.unsplash.com/photo-1502744688674-c619d3864003?auto=format&fit=crop&w=800&q=80',
    descriptionEn: 'Friendly, long-standing bicycle shop with two Edgartown locations (Downtown and Upper Main). Reliable bikes equipped with front wire baskets for farmer’s market trips and beach towels.',
    descriptionPt: 'Loja tradicional e simpática com duas unidades em Edgartown. Bicicletas com cestinhas frontais ideais para compras, toalhas de praia e passeios tranquilos pelo vilarejo.',
    priceEstimateEn: 'From $36/day • $155/week',
    priceEstimatePt: 'A partir de $36/dia • $155/semana',
    featuresEn: ['Two Edgartown Locations', 'Front Baskets Included', 'Trike Rentals Available', 'Free Island Delivery on Multi-Day'],
    featuresPt: ['Duas Lojas em Edgartown', 'Cestas de Vime Inclusas', 'Triciclos Disponíveis', 'Entrega Grátis em Locações Longas'],
    deliveryAvailable: true,
    nearFerryOrAirport: 'Near Edgartown Harbor & Chappaquiddick Ferry'
  },

  // --- CARS, JEEPS & SUVS ---
  {
    id: 'aa-island-auto',
    name: 'A-A Island Auto Rentals',
    category: 'cars',
    vehicleTypes: ['4x4 Jeep Wranglers', 'Convertibles', 'Family SUVs', '7-Passenger Minivans', 'Sedans'],
    town: 'Oak Bluffs',
    townId: 'oak-bluffs',
    address: 'Water St, Vineyard Haven & Circuit Ave, Oak Bluffs & MVY Airport',
    phone: '(508) 696-5300',
    website: 'https://mvautorental.com',
    imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    descriptionEn: 'The island’s largest independent car rental company with convenient desks right at the Vineyard Haven Steamship Terminal, Oak Bluffs Harbor, and Martha’s Vineyard Airport (MVY). Choose from open-top Jeep Wranglers, Ford Mustang convertibles, or full-size Suburbans for the whole family.',
    descriptionPt: 'A maior locadora independente da ilha com balcões nos portos de Vineyard Haven, Oak Bluffs e no Aeroporto (MVY). Escolha entre Jeeps Wrangler com teto conversível, Mustangs conversíveis ou SUVs Suburban para toda a família.',
    priceEstimateEn: 'Sedans from $110/day • Jeeps from $195/day • SUVs from $185/day',
    priceEstimatePt: 'Sedans a partir de $110/dia • Jeeps a partir de $195/dia • SUVs a partir de $185/dia',
    featuresEn: ['Desk at Ferry Terminals & Airport', 'Beach Driving Permit Guidance', 'Convertibles & Jeeps', 'After-Hours Drop Box'],
    featuresPt: ['Balcão nas Balsas e no Aeroporto', 'Orientação para Areia/Praia', 'Conversíveis & Jeeps 4x4', 'Devolução Expressa Noturna'],
    deliveryAvailable: true,
    nearFerryOrAirport: 'Desks right at Vineyard Haven Ferry, OB Harbor & MVY Airport',
    isPopular: true
  },
  {
    id: 'budget-mv-airport',
    name: 'Budget Rent A Car — Martha’s Vineyard Airport',
    category: 'cars',
    vehicleTypes: ['Intermediate SUVs', 'Full-Size Sedans', 'Compact Cars', 'Minivans'],
    town: 'West Tisbury',
    townId: 'west-tisbury',
    address: '71 Airport Rd, Martha’s Vineyard Airport (MVY), West Tisbury, MA',
    phone: '(508) 693-1959',
    website: 'https://budget.com',
    imageUrl: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80',
    descriptionEn: 'Full-service car rental situated inside the main terminal building of Martha’s Vineyard Airport (MVY). Fast digital check-in, airline loyalty reward points, and clean, air-conditioned late-model vehicles ready immediately after landing.',
    descriptionPt: 'Locadora completa situada no saguão principal do Aeroporto de Martha’s Vineyard (MVY). Check-in digital ágil, acúmulo de milhas e veículos novos com ar-condicionado prontos logo após o desembarque.',
    priceEstimateEn: 'From $115/day (seasonal variation)',
    priceEstimatePt: 'A partir de $115/dia (sujeito à alta temporada)',
    featuresEn: ['Inside MVY Airport Terminal', 'FastBreak Express Check-in', 'Unlimited Mileage Options', 'Clean Late-Model Fleet'],
    featuresPt: ['Dentro do Terminal do Aeroporto MVY', 'Check-in Rápido', 'Quilometragem Livre', 'Veículos Novos e Higienizados'],
    deliveryAvailable: false,
    nearFerryOrAirport: 'Located inside Martha’s Vineyard Airport (MVY) Terminal'
  },
  {
    id: 'mv-auto-rentals-edgartown',
    name: 'MV Auto Rental — Edgartown & Island Hubs',
    category: 'cars',
    vehicleTypes: ['Jeep 4-Door Sahara', 'Convertible Mini Coopers', 'Suburban SUVs', '12-Passenger Vans'],
    town: 'Edgartown',
    townId: 'edgartown',
    address: 'Main St & Vineyard Haven Rd, Edgartown, MA',
    phone: '(508) 627-3770',
    website: 'https://mvautorental.com',
    imageUrl: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80',
    descriptionEn: 'Specializing in beach-ready 4x4 Jeeps with roof racks, convertible sports cars for scenic coastal drives along State Road, and large 12-passenger vans for wedding parties and family reunions.',
    descriptionPt: 'Especializada em Jeeps 4x4 prontos para passeio, conversíveis esportivos para rodar pela costa e vans de até 12 passageiros para casamentos e grupos familiares.',
    priceEstimateEn: 'From $135/day • Jeeps from $210/day',
    priceEstimatePt: 'A partir de $135/dia • Jeeps a partir de $210/dia',
    featuresEn: ['Beach Sand Trail Advice', 'Wedding & Event Van Fleet', 'Open Air Top Jeeps', 'Ferry Meet & Greet Available'],
    featuresPt: ['Dicas de Direção na Areia', 'Vans para Casamentos e Eventos', 'Jeeps com Teto Removível', 'Recepção no Desembarque da Balsa'],
    deliveryAvailable: true,
    nearFerryOrAirport: 'Free pickup at Vineyard Haven or Oak Bluffs docks by arrangement'
  },

  // --- MOPEDS & SCOOTERS ---
  {
    id: 'ride-on-mopeds',
    name: 'Ride-On Mopeds MV',
    category: 'mopeds',
    vehicleTypes: ['50cc Single-Rider Mopeds', 'Gas Scooters', 'Electric City Scooters'],
    town: 'Oak Bluffs',
    townId: 'oak-bluffs',
    address: 'Circuit Ave Ext (Opposite Harbor), Oak Bluffs, MA 02557',
    phone: '(508) 693-2076',
    website: 'https://mvmopeds.com',
    imageUrl: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80',
    descriptionEn: 'Convenient moped rentals located right on Oak Bluffs harbor. Note Massachusetts state regulations: exactly 1 rider permitted per moped, valid driver’s license required, and helmets are strictly mandatory at all times. Mopeds must use roadways (never multi-use bike paths).',
    descriptionPt: 'Aluguel de mopeds situado no porto de Oak Bluffs. Atenção às leis de Massachusetts: apenas 1 passageiro por moped (proibido garupa), carteira de motorista válida obrigatória e capacete sempre afivelado. Devem andar na rodovia (proibido em ciclovias).',
    priceEstimateEn: '$45/hour • $110/half-day • $150/full day (fuel & helmet included)',
    priceEstimatePt: '$45/hora • $110/meio dia • $150/dia inteiro (combustível e capacete inclusos)',
    featuresEn: ['Safety Riding Briefing Provided', 'DOT Helmet Included', 'Full Tank of Gas', 'Walking Distance from Island Queen'],
    featuresPt: ['Instrução de Segurança Inclusa', 'Capacete DOT Incluso', 'Tanque Cheio Incluso', 'A Poucos Passos da Balsa Island Queen'],
    deliveryAvailable: false,
    nearFerryOrAirport: 'Steps from Oak Bluffs Harbor & Ferries',
    isPopular: true
  },
  {
    id: 'kings-rentals-mopeds',
    name: 'King’s Rentals & Oak Bluffs Scooters',
    category: 'mopeds',
    vehicleTypes: ['50cc Touring Mopeds', 'Modern Scooters'],
    town: 'Oak Bluffs',
    townId: 'oak-bluffs',
    address: 'Lake Ave & Kenmore Ave, Oak Bluffs, MA 02557',
    phone: '(508) 693-5599',
    website: 'https://mvmopeds.com',
    imageUrl: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80',
    descriptionEn: 'One of the original Oak Bluffs moped rental outfits. Includes mandatory test-drive course, eye protection, road maps, and comprehensive local traffic guidelines for cruising to Edgartown or Vineyard Haven.',
    descriptionPt: 'Uma das locadoras tradicionais de moped de Oak Bluffs. Inclui teste prático obrigatório, óculos de proteção, mapas viários e orientações de tráfego para ir até Edgartown ou Vineyard Haven.',
    priceEstimateEn: 'From $50/hour • $140/day',
    priceEstimatePt: 'A partir de $50/hora • $140/dia',
    featuresEn: ['On-site Practice Course', 'DOT Approved Helmets', 'Fuel Included', 'Harbor Location'],
    featuresPt: ['Pista de Teste no Local', 'Capacetes Aprovados DOT', 'Gasolina Inclusa', 'Localização no Porto'],
    deliveryAvailable: false,
    nearFerryOrAirport: 'Adjacent to Oak Bluffs Marina'
  },

  // --- WATERCRAFT & KAYAKS ---
  {
    id: 'island-spirit-kayak',
    name: 'Island Spirit Kayak & SUP Rentals',
    category: 'watercraft',
    vehicleTypes: ['Single Kayaks', 'Tandem Ocean Kayaks', 'Stand-Up Paddleboards (SUP)', 'Kids Paddle Gear'],
    town: 'Oak Bluffs',
    townId: 'oak-bluffs',
    address: 'State Beach / Sengekontacket Pond Launch, Oak Bluffs, MA',
    phone: '(508) 693-9727',
    website: 'https://islandspiritkayak.com',
    imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
    descriptionEn: 'Launch directly into the tranquil, sheltered waters of Sengekontacket Pond next to the famous Jaws Bridge on State Beach. Calm waters ideal for beginners, birdwatching along the saltwater marsh, and family adventures. Guided bioluminescent night paddles and sunset tours available.',
    descriptionPt: 'Entre na água diretamente na lagoa abrigada de Sengekontacket, ao lado da famosa Ponte do Tubarão na State Beach. Águas calmas perfeitas para iniciantes, observação de garças e passeios com a família. Passeios guiados no pôr do sol disponíveis.',
    priceEstimateEn: 'SUP/Kayak: $35/hr • $65/2-hrs • $85/day • Delivery available',
    priceEstimatePt: 'SUP/Caiaque: $35/hora • $65/2 horas • $85/dia • Entrega disponível',
    featuresEn: ['Launch Right on Calm Pond Beach', 'Life Jackets & Paddles Included', 'Guided Sunset & Glow Tours', 'Free Lessons for Beginners'],
    featuresPt: ['Entrada na Água em Praia Calma', 'Coletes e Remos Inclusos', 'Passeios Noturnos e ao Pôr do Sol', 'Instrução Rápida para Iniciantes'],
    deliveryAvailable: true,
    nearFerryOrAirport: 'Located right along Beach Rd midway between OB and Edgartown',
    isPopular: true
  },

  // --- BEACH GEAR & FAMILY ESSENTIALS ---
  {
    id: 'mv-baby-beach-rent',
    name: 'MV Baby Rent & Beach Essentials',
    category: 'beach_gear',
    vehicleTypes: ['Tommy Bahama Beach Chairs', 'Shade Umbrellas & Tents', 'Yeti Beach Coolers', 'Full Cribs', 'All-Terrain BOB Strollers'],
    town: 'Vineyard Haven',
    townId: 'vineyard-haven',
    address: 'Vineyard Haven & Free Island Delivery to Your Door, MA 02568',
    phone: '(508) 627-8830',
    website: 'https://mvbabyrent.com',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    descriptionEn: 'Don’t lug heavy beach equipment or baby gear on the ferry! Rent pristine backpack beach chairs, heavy-duty sun umbrellas with sand anchors, Yeti coolers, beach wagons, safety cribs, car seats, and all-terrain jogging strollers delivered directly to your rental house or hotel before you arrive.',
    descriptionPt: 'Não precisa carregar cadeiras pesadas ou berço na balsa! Alugue cadeiras de praia de mochila Tommy Bahama, guarda-sóis reforçados com broca de areia, coolers Yeti, carrinhos de praia, berços com colchão e carrinhos de bebê entregues diretamente na sua casa ou pousada antes do seu check-in.',
    priceEstimateEn: 'Chairs from $25/week • Umbrellas from $35/week • Package discounts',
    priceEstimatePt: 'Cadeiras a partir de $25/semana • Guarda-sol $35/semana • Pacotes econômicos',
    featuresEn: ['Pre-Delivery to Your Cottage', 'Sterilized Baby Cribs & Strollers', 'Heavy-Duty Sand Anchors', 'Beach Wagon Packages'],
    featuresPt: ['Entrega Antes do seu Check-in', 'Berços e Carrinhos Esterilizados', 'Guarda-Sol com Fixador de Areia', 'Pacotes com Carrinho de Puxar'],
    deliveryAvailable: true,
    nearFerryOrAirport: 'Island-wide delivery to all 6 towns',
    isPopular: true
  }
];

export const ISLAND_RENTAL_TIPS = {
  en: [
    {
      title: 'Bike Path Network (44+ Miles)',
      tip: 'The paved bike paths connect Oak Bluffs, Edgartown, Vineyard Haven, and the Correllus State Forest away from car traffic. State Beach path along Beach Rd is flat and scenic.'
    },
    {
      title: 'Car Rentals in High Summer (July & August)',
      tip: 'Ferry vehicle reservations sell out months ahead, so renting a car on-island at the ferry terminal or airport is the smartest way to tour Up-Island (Chilmark & Aquinnah).'
    },
    {
      title: 'Over-Sand Jeeps & Beach Driving',
      tip: 'To drive on Norton Point or Chappaquiddick beaches, ask your rental company for a designated 4x4 Jeep with beach tire gauges. Tires must be deflated to 15 PSI for soft sand.'
    },
    {
      title: 'Moped Rules & Safety',
      tip: 'Massachusetts law strictly prohibits passengers on rental mopeds (1 rider only). Helmets are legally mandatory. Mopeds must stay on main vehicle roads and are banned from bike paths.'
    }
  ],
  pt: [
    {
      title: 'Rede de Ciclovias (Mais de 70 km pavimentados)',
      tip: 'Ciclovias asfaltadas ligam Oak Bluffs, Edgartown, Vineyard Haven e a reserva florestal, separadas do trânsito de carros. O trecho da State Beach é plano e cinematográfico.'
    },
    {
      title: 'Aluguel de Carro no Verão (Julho e Agosto)',
      tip: 'As vagas para levar carro na balsa esgotam com meses de antecedência. Alugar um carro diretamente na ilha (na balsa ou aeroporto) é a forma mais prática de conhecer Up-Island.'
    },
    {
      title: 'Jeeps 4x4 e Direção na Areia',
      tip: 'Para dirigir nas areias de Norton Point ou Chappaquiddick, alugue um Jeep 4x4 autorizado e esvazie os pneus para cerca de 15 PSI para não atolar na areia fofa.'
    },
    {
      title: 'Regras Obrigatórias para Mopeds',
      tip: 'A lei de Massachusetts proíbe estritamente garupa em mopeds alugados (apenas 1 pessoa por veículo). Capacete é obrigatório e mopeds não podem trafegar em ciclovias.'
    }
  ]
};

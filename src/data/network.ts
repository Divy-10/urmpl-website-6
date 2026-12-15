export interface Region {
  id: string;
  name: string;
  order: number;
  description: string;
}

export interface MarketNode {
  id: string;
  name: string;
  slug: string;
  region: string;
  lat: number;
  lng: number;
  type: 'hub' | 'market';
  labelSide: 'left' | 'right' | 'top' | 'bottom';
  countryCode?: string;
}

export const REGIONS: Region[] = [
  {
    id: 'southeast-asia',
    name: 'Southeast Asia',
    order: 1,
    description: 'URMPL’s home region. Markets here are served directly from our Singapore headquarters.',
  },
  {
    id: 'south-asia',
    name: 'South Asia',
    order: 2,
    description: 'Established buyer networks across textile spinning, weaving, and polymer converting centres.',
  },
  {
    id: 'east-asia',
    name: 'East Asia',
    order: 3,
    description: 'Major producer and buyer corridors linking petrochemical plants and fibre mills across the region.',
  },
  {
    id: 'europe',
    name: 'Europe',
    order: 4,
    description: 'Established commercial relationships in Eastern Europe coordinated directly from Singapore.',
  },
  {
    id: 'north-america',
    name: 'North America',
    order: 5,
    description: 'Cross-Pacific supply coordination serving industrial buyers in the United States, Canada, and Mexico.',
  },
];

export const MARKETS: MarketNode[] = [
  { id: 'mkt-singapore', name: 'Singapore', slug: 'singapore', region: 'southeast-asia', lat: 1.35, lng: 103.82, type: 'hub', labelSide: 'bottom', countryCode: 'SG' },
  { id: 'mkt-malaysia', name: 'Malaysia', slug: 'malaysia', region: 'southeast-asia', lat: 3.6, lng: 101.9, type: 'market', labelSide: 'left', countryCode: 'MY' },
  { id: 'mkt-india', name: 'India', slug: 'india', region: 'south-asia', lat: 21, lng: 78, type: 'market', labelSide: 'left', countryCode: 'IN' },
  { id: 'mkt-pakistan', name: 'Pakistan', slug: 'pakistan', region: 'south-asia', lat: 29.5, lng: 69.5, type: 'market', labelSide: 'left', countryCode: 'PK' },
  { id: 'mkt-bangladesh', name: 'Bangladesh', slug: 'bangladesh', region: 'south-asia', lat: 23.7, lng: 90.4, type: 'market', labelSide: 'bottom', countryCode: 'BD' },
  { id: 'mkt-china', name: 'China', slug: 'china', region: 'east-asia', lat: 31.2, lng: 117, type: 'market', labelSide: 'left', countryCode: 'CN' },
  { id: 'mkt-taiwan', name: 'Taiwan', slug: 'taiwan', region: 'east-asia', lat: 23.7, lng: 121, type: 'market', labelSide: 'right', countryCode: 'TW' },
  { id: 'mkt-south-korea', name: 'South Korea', slug: 'south-korea', region: 'east-asia', lat: 36.5, lng: 127.9, type: 'market', labelSide: 'right', countryCode: 'KR' },
  { id: 'mkt-eastern-europe', name: 'Eastern Europe', slug: 'eastern-europe', region: 'europe', lat: 50, lng: 24, type: 'market', labelSide: 'top' },
  { id: 'mkt-usa', name: 'United States', slug: 'united-states', region: 'north-america', lat: 38.5, lng: -96, type: 'market', labelSide: 'right', countryCode: 'US' },
  { id: 'mkt-canada', name: 'Canada', slug: 'canada', region: 'north-america', lat: 52, lng: -100, type: 'market', labelSide: 'right', countryCode: 'CA' },
  { id: 'mkt-mexico', name: 'Mexico', slug: 'mexico', region: 'north-america', lat: 22.5, lng: -102, type: 'market', labelSide: 'right', countryCode: 'MX' },
];

export const NETWORK_PRINCIPLES = [
  {
    title: 'Producer Access',
    text: 'Working directly with established producers means each enquiry begins with verified knowledge of origin capacity and shipping schedules.',
  },
  {
    title: 'Destination Market Knowledge',
    text: 'Each port and country clears cargo differently. Knowing local customs and LC norms keeps shipments moving smoothly.',
  },
  {
    title: 'Continuity of Supply',
    text: 'Supply is structured around repeat industrial requirements rather than isolated cargoes, keeping lines running across cycles.',
  },
  {
    title: 'Coordinated from Singapore',
    text: 'Contracts, compliance, shipping documents, and follow-up are unified in one Singapore office bridging producer and buyer time zones.',
  },
] as const;

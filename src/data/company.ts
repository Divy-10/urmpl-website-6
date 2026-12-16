export interface NavChild {
  label: string;
  to: string;
  description?: string;
}

export interface NavItem {
  label: string;
  to: string;
  children?: NavChild[];
}

export const COMPANY = {
  legalName: 'United Raw Material Pte. Ltd.',
  shortName: 'URMPL',
  established: '2006',
  foundedYear: 2006,
  incorporatedOn: '30 May 2006',
  uen: '200607763E',
  phone: '+65 6323 1721',
  phoneHref: 'tel:+6563231721',
  addressLines: ['33 Ubi Avenue 3', '#05-32 Vertex'],
  city: 'Singapore',
  postalCode: '408868',
  addressShort: '33 Ubi Avenue 3, #05-32 Vertex, Singapore 408868',
  coordinates: '01°20′N 103°54′E',
  headquarters: 'Singapore',
  businessModel: 'International Trading & Indenting',
  principalActivity: 'General wholesale trade (SSIC 46900)',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=33+Ubi+Avenue+3+Vertex+Singapore+408868',
  linkedInHref: 'https://www.linkedin.com/company/urmpl',
} as const;

export function yearsSinceFounding(): number {
  return Math.max(20, new Date().getFullYear() - COMPANY.foundedYear);
}

/**
 * Official URMPL Logo Hook.
 * When the official vector/raster asset is placed under /public/brand/, set logoSrc.
 * While null, renders the clean plain-text URMPL wordmark without inventing a mark.
 */
export const BRAND = {
  logoSrc: null as string | null,
  logoAlt: 'URMPL — United Raw Material Pte. Ltd.',
};

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'About Us',
    to: '/about',
    children: [
      { label: 'Company Overview', to: '/about', description: 'Singapore trading house established in 2006' },
      { label: 'How We Work', to: '/how-we-work', description: 'Five-stage sourcing and execution workflow' },
      { label: 'Industries Served', to: '/industries', description: 'Nine downstream manufacturing sectors' },
      { label: 'Careers', to: '/careers', description: 'Working with our Singapore desk' },
    ],
  },
  { label: 'Products', to: '/products' },
  {
    label: 'Global Presence',
    to: '/global-network',
    children: [
      { label: 'Global Network & Map', to: '/global-network', description: '5 regions & 11 markets coordinated from Singapore' },
      { label: 'Insights & Trade Notes', to: '/insights', description: 'Practical guidance on indenting & documentation' },
    ],
  },
  { label: 'Contact', to: '/contact' },
];

export const VISION_MISSION = [
  {
    id: 'vision',
    label: 'Vision',
    text: 'To be the raw-material partner industrial buyers can rely on — the right grade, from the right producer, delivered as agreed.',
  },
  {
    id: 'mission',
    label: 'Mission',
    text: 'To connect established producers with manufacturers across international markets, and to make every trade dependable through clear contracts, complete documentation and cargo followed through to delivery.',
  },
] as const;

export const TIMELINE = [
  {
    id: 'tl-2006',
    year: '2006',
    title: 'Incorporated in Singapore',
    description:
      'United Raw Material Pte. Ltd. was registered in Singapore on 30 May 2006 as a general wholesale trading company (UEN 200607763E).',
    source: 'ACRA Business Registry',
  },
  {
    id: 'tl-today',
    year: 'Today',
    title: 'International Trading & Indenting Operations',
    description:
      'Coordinating textile fibres, yarns, petrochemicals, and industrial raw material supply from Singapore across South, East & Southeast Asia, Europe, and North America.',
    source: 'United Raw Material Pte. Ltd.',
  },
] as const;

export const REASONS = [
  {
    id: 'established',
    title: 'Singapore-Registered Since 2006',
    text: 'Incorporated in Singapore (UEN 200607763E) and operating within an internationally trusted legal, banking, and maritime hub.',
    metric: '2006',
    metricLabel: 'Incorporated',
  },
  {
    id: 'producers',
    title: 'Direct Producer Relationships',
    text: 'Working closely with established producers on behalf of industrial buyers to align technical grades, allocations, and shipping windows.',
    metric: '6',
    metricLabel: 'Trading Verticals',
  },
  {
    id: 'understanding',
    title: 'Technical Product Understanding',
    text: 'Working grasp of yarn counts, denier/filament profiles, polymer melt indices, resin K-values, and chemical purity tolerances.',
    metric: '16',
    metricLabel: 'Published Grades',
  },
  {
    id: 'coordination',
    title: 'Single-Desk Commercial Coordination',
    text: 'Clear contracts, Incoterms alignment, LC documentation review, and proactive follow-through from one Singapore desk.',
    metric: '5',
    metricLabel: 'Stage Process',
  },
  {
    id: 'continuity',
    title: 'Continuity Across Cycles',
    text: 'Supply structured around repeat industrial manufacturing schedules rather than opportunistic one-off spot cargoes.',
    metric: '11',
    metricLabel: 'Listed Markets',
  },
  {
    id: 'relationships',
    title: 'Long-Term Partnerships',
    text: 'Enduring commercial relationships built on written clarity, honest lead times, and consistent cargo delivery.',
    metric: '2',
    metricLabel: 'Trade Models',
  },
] as const;

export const TRADE_MODELS = [
  {
    id: 'trading',
    kicker: 'Model 01',
    title: 'Trading',
    summary:
      'URMPL purchases from the producer and sells to the buyer, contracting directly with each counterparty from Singapore.',
    points: [
      'One counterparty for the buyer, contracting from Singapore',
      'Pricing, Incoterms, and documentation agreed directly with URMPL',
      'Suited to industrial buyers seeking a single point of contract',
    ],
    chipLabel: 'Contracting from',
    chipValue: 'Singapore',
    image: '/images/container-yard-aerial-2000.webp',
  },
  {
    id: 'indenting',
    kicker: 'Model 02',
    title: 'Indenting',
    summary:
      'URMPL matches the buyer requirement to a vetted producer and negotiates terms; contract and shipment run directly between producer and buyer.',
    points: [
      'URMPL aligns technical specification, grade, and commercial terms',
      'Sale contract and direct shipment run between producer and buyer',
      'URMPL coordinates documentation and follows the order to delivery',
    ],
    chipLabel: 'Incorporated',
    chipValue: '30 May 2006',
    image: '/images/port-dusk-2400.webp',
  },
] as const;

export const CAREERS_THEMES = [
  {
    title: 'International by Nature',
    text: 'Trades connect producers and industrial buyers across South, East & Southeast Asia, Europe, and North America.',
  },
  {
    title: 'Close to the Materials',
    text: 'Work centres on physical raw materials — textile fibres, yarns, polyester feedstocks, polymers, and industrial commodities.',
  },
  {
    title: 'End-to-End Trade Execution',
    text: 'From sourcing and verification to commercial terms, shipping documentation, and delivery — every stage runs from one desk.',
  },
  {
    title: 'Anchored in Singapore',
    text: 'United Raw Material Pte. Ltd. has been registered and headquartered at Ubi, Singapore since 2006.',
  },
] as const;

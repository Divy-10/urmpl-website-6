export interface ProcessStage {
  step: number;
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  detail: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: 1,
    id: 'sourcing',
    title: 'Sourcing',
    shortTitle: 'Sourcing',
    summary: 'We match each enquiry to a suitable producer by grade, origin, volume, and shipment window.',
    detail:
      'Every requirement starts with product specification, target quantity, destination port, and timing. Our Singapore desk identifies vetted mills and producers aligned with your line.',
  },
  {
    step: 2,
    id: 'quality',
    title: 'Quality & Verification',
    shortTitle: 'Verification',
    summary: 'Specifications and supporting documents are agreed before shipment, with independent inspection where required.',
    detail:
      'Technical tolerances — such as yarn count, denier, intrinsic viscosity, or chemical purity — and Certificates of Analysis are confirmed upfront prior to contract execution.',
  },
  {
    step: 3,
    id: 'commercial',
    title: 'Commercial Coordination',
    shortTitle: 'Commercial',
    summary: 'Price, Incoterms, contract structure, and payment terms are aligned through one accountable desk.',
    detail:
      'Whether structured as direct trading or indenting, URMPL harmonizes FOB/CFR/CIF terms, LC presentation rules, and proforma documentation in writing.',
  },
  {
    step: 4,
    id: 'logistics',
    title: 'Logistics',
    shortTitle: 'Logistics',
    summary: 'Vessel booking, container stuffing, and shipping documents tracked from load port to destination.',
    detail:
      'We coordinate container or bulk allocation, Bills of Lading, Certificates of Origin, and marine insurance certificates from Singapore across international sea lanes.',
  },
  {
    step: 5,
    id: 'delivery',
    title: 'Delivery & Follow-Through',
    shortTitle: 'Delivery',
    summary: 'We follow cargo through discharge with complete clearance documentation and ongoing account continuity.',
    detail:
      'Our team monitors arrival at destination port, verifies clean documentation handover for customs clearance, and prepares subsequent repeat allocations.',
  },
];

export const ENQUIRY_CHECKLIST = [
  'Product name and required commercial specification or grade (e.g. PTA, DTY 150D/48F, PVC Resin)',
  'Indicative order volume with unit (metric tonnes or containers) and frequency',
  'Target destination port, city, or country',
  'Preferred shipment window and Incoterms (FOB, CFR, CIF)',
  'Packing preference (jumbo bags, pallets, cartons, drums) or documentation needs',
] as const;

export const RFQ_TIMELINES = [
  { value: 'spot', label: 'Spot — as soon as possible' },
  { value: '1-month', label: 'Within 1 month' },
  { value: '1-3-months', label: 'In 1–3 months' },
  { value: '3-6-months', label: 'In 3–6 months' },
  { value: 'contract', label: 'Ongoing / contract supply' },
  { value: 'planning', label: 'Planning — no fixed date' },
] as const;

export const INCOTERMS = ['FOB', 'CFR', 'CIF', 'To be discussed'] as const;

export interface InsightArticle {
  id: string;
  tag: string;
  readTime: string;
  title: string;
  summary: string;
  body: string[];
}

export const INSIGHTS: InsightArticle[] = [
  {
    id: 'indenting-role',
    tag: 'Trade Basics',
    readTime: '3 min read',
    title: 'What an indenting house does in international raw-material trade',
    summary:
      'Indenting connects industrial buyers directly with vetted manufacturing origins while coordinating specifications, pricing, and documentation.',
    body: [
      'In global raw material trade, an indenting house acts as a dedicated commercial bridge between industrial manufacturers and primary producers. Rather than simply holding speculative inventory, an indenter identifies vetted production mills, harmonizes technical tolerances, negotiates volume pricing, and aligns trade finance documentation.',
      'For industrial buyers, this provides dependable access to established producers backed by a Singapore desk protecting delivery schedules and documentation accuracy. For producers, it expands export reach into manufacturing hubs across Asia, Europe, and North America.',
    ],
  },
  {
    id: 'sourcing-enquiry',
    tag: 'Sourcing',
    readTime: '3 min read',
    title: 'Preparing a high-efficiency raw material sourcing enquiry',
    summary:
      'Clear grade parameters, destination port, and indicative volume cut quote turnaround times and prevent specification mismatches.',
    body: [
      'The most actionable sourcing enquiries specify the product grade or yarn count, indicative monthly or spot volume, destination discharge port, target shipment window, and preferred payment terms (such as Letter of Credit or Telegraphic Transfer).',
      'Where production lines allow equivalent certified origins, noting acceptable specification ranges enables our trading desk to evaluate multiple producer allocations and competitive maritime freight options.',
    ],
  },
  {
    id: 'incoterms-docs',
    tag: 'Documentation',
    readTime: '4 min read',
    title: 'Incoterms & shipping documentation alignment before shipment',
    summary:
      'Clarifying maritime risk transfer, freight responsibility, and bank presentation documents prevents avoidable port delays.',
    body: [
      'International Commercial Terms (Incoterms) establish precisely when freight cost and transit risk shift between seller and buyer. Aligning whether a contract runs on FOB, CFR, or CIF terms before issuing Letters of Credit avoids documentary discrepancies.',
      'Standard trade coordination reviews Clean On Board Bills of Lading, Certificates of Analysis (COA), Certificates of Origin (COO), Commercial Invoices, and Packing Lists prior to bank presentation and vessel arrival.',
    ],
  },
  {
    id: 'yarn-parameters',
    tag: 'Textiles',
    readTime: '3 min read',
    title: 'Key technical parameters in industrial yarn & filament sourcing',
    summary:
      'Denier, filament count, intermingling, and spinning method determine downstream loom and knitting efficiency.',
    body: [
      'Industrial yarn procurement depends on accurate specification: denier or English count (Ne) defines linear density, filament count shapes fabric cover and hand feel, while intermingling (NIM, SIM, HIM) governs performance on high-speed air-jet or rapier looms.',
      'Sharing the downstream fabric application — such as circular knit jersey, warp-knit tricot, or heavyweight workwear twill — helps our Singapore desk align the right producer specification.',
    ],
  },
];

export const INSIGHT_STREAMS = [
  {
    id: 'market-materials',
    title: 'Market & Materials',
    description:
      'Practical perspectives on polyester feedstocks, polymer resins, and textile yarn specifications.',
  },
  {
    id: 'trade-supply',
    title: 'Trade & Supply',
    description:
      'Guidance on trade execution, Incoterms alignment, inspection, and cross-border shipping workflows.',
  },
  {
    id: 'company-updates',
    title: 'Company Updates',
    description:
      'Official announcements and operational notes from United Raw Material Pte. Ltd. in Singapore.',
  },
] as const;

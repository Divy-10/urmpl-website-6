export interface ImageAsset {
  src: string;
  alt: string;
}

export interface Vertical {
  id: string;
  order: number;
  slug: string;
  name: string;
  shortName: string;
  availability: 'active' | 'enquiry';
  summary: string;
  intro: string;
  highlights: string;
  image: ImageAsset;
}

export interface Product {
  id: string;
  order: number;
  slug: string;
  category: 'textile-yarns' | 'petrochemicals';
  crossListed?: Array<'textile-yarns' | 'petrochemicals'>;
  code?: string;
  name: string;
  shortDescription: string;
  overview: string;
  aliases: string[];
  industries: string[];
  featured: boolean;
  image: ImageAsset;
}

export interface Industry {
  id: string;
  order: number;
  slug: string;
  name: string;
  intro: string;
  description: string;
  categories: string[];
  featured: boolean;
  image: ImageAsset;
}

export const VERTICALS: Vertical[] = [
  {
    id: 'cat-textile',
    order: 1,
    slug: 'textile-yarns',
    name: 'Textile Fibres & Yarns',
    shortName: 'Textile Yarns',
    availability: 'active',
    summary: 'Cotton, polyester, viscose, nylon, and blended yarns for weaving and knitting.',
    intro:
      'Sourcing and trading of natural, synthetic, and blended textile yarns — spun, filament, and textured — for mills worldwide.',
    highlights: 'Cotton · Polyester · Viscose · Nylon · Blends',
    image: {
      src: '/images/cat-textile-1200.webp',
      alt: 'Precision wound textile yarn cones for weaving and knitting mills',
    },
  },
  {
    id: 'cat-petrochemicals',
    order: 2,
    slug: 'petrochemicals',
    name: 'Petrochemicals & Polymers',
    shortName: 'Petrochemicals',
    availability: 'active',
    summary: 'PTA, MEG, PVC resin, PET chips, and polyester filament and staple fibre.',
    intro:
      'Polyester feedstocks, polymer resins, and synthetic filament and fibre intermediates connecting petrochemical producers with industrial converters.',
    highlights: 'PTA · MEG · PVC · PET · POY · FDY · DTY · PSF',
    image: {
      src: '/images/cat-petrochemicals-1200.webp',
      alt: 'Petrochemical distillation and polymer manufacturing complex',
    },
  },
  {
    id: 'cat-chemicals',
    order: 3,
    slug: 'chemicals',
    name: 'Chemicals',
    shortName: 'Chemicals',
    availability: 'enquiry',
    summary: 'Industrial chemicals and intermediates for coatings, detergents, and formulators.',
    intro:
      'Industrial chemical sourcing for detergent, coatings, agrochemical, and pharmaceutical manufacturers on an enquiry basis.',
    highlights: 'Industrial Intermediates · On Enquiry',
    image: {
      src: '/images/cat-chemicals-1200.webp',
      alt: 'Industrial chemical drums and storage containers ready for export',
    },
  },
  {
    id: 'cat-minerals',
    order: 4,
    slug: 'minerals',
    name: 'Minerals',
    shortName: 'Minerals',
    availability: 'enquiry',
    summary: 'Industrial minerals and bulk raw material sourcing reviewed per buyer specification.',
    intro:
      'Industrial mineral requirements evaluated case by case for grade, origin, packing, and destination port logistics.',
    highlights: 'Industrial Minerals · On Enquiry',
    image: {
      src: '/images/cat-minerals-1200.webp',
      alt: 'Industrial mineral facets and raw bulk commodities',
    },
  },
  {
    id: 'cat-agro',
    order: 5,
    slug: 'agro',
    name: 'Agro & Forest Products',
    shortName: 'Agro & Forest',
    availability: 'enquiry',
    summary: 'Agricultural commodities and industrial timber sourced to contract specification.',
    intro:
      'Origin-matched agro and forestry raw materials coordinated through our Singapore desk; full range details confirmed on enquiry.',
    highlights: 'Agro & Timber · On Enquiry',
    image: {
      src: '/images/cat-agro-1200.webp',
      alt: 'Agricultural raw commodities and bulk produce',
    },
  },
  {
    id: 'cat-packaging',
    order: 6,
    slug: 'packaging',
    name: 'Paper & Packaging',
    shortName: 'Paper & Packaging',
    availability: 'enquiry',
    summary: 'Paper and packaging raw materials for mills, converters, and industrial wrapping.',
    intro:
      'Containerboard, packaging paper, and converting grades arranged for industrial packaging manufacturers on enquiry.',
    highlights: 'Packaging Media · On Enquiry',
    image: {
      src: '/images/cat-packaging-1200.webp',
      alt: 'Jumbo rolls of industrial packaging paper and board',
    },
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'prd-pta',
    order: 1,
    slug: 'pta',
    category: 'petrochemicals',
    code: 'PTA',
    name: 'Purified Terephthalic Acid',
    shortDescription:
      'The principal aromatic feedstock for polyester — fibre, filament, PET bottle resin, and film.',
    overview:
      'Purified Terephthalic Acid (PTA) serves as the primary precursor reacted with Monoethylene Glycol in continuous polyester polymerization. Grade, moisture/acid tolerances, and jumbo-bag or bulk container packing are confirmed per enquiry.',
    aliases: ['terephthalic acid', 'polyester feedstock'],
    industries: ['synthetic-fibres'],
    featured: true,
    image: {
      src: '/images/prd-pta-1200.webp',
      alt: 'Purified Terephthalic Acid (PTA) chemical feedstock',
    },
  },
  {
    id: 'prd-meg',
    order: 2,
    slug: 'meg',
    category: 'petrochemicals',
    code: 'MEG',
    name: 'Monoethylene Glycol',
    shortDescription:
      'Co-feedstock with PTA in polyester production; also utilized across industrial resins and coolants.',
    overview:
      'Monoethylene Glycol (MEG) is a fibre-grade liquid intermediate paired with PTA for polyester polymer chains. Drummed, ISO-tank, or bulk parcel availability and origin certificates are confirmed per enquiry.',
    aliases: ['ethylene glycol', 'glycol'],
    industries: ['synthetic-fibres'],
    featured: true,
    image: {
      src: '/images/prd-meg-1200.webp',
      alt: 'Monoethylene Glycol (MEG) processing and industrial tanks',
    },
  },
  {
    id: 'prd-pvc-resin',
    order: 3,
    slug: 'pvc-resin',
    category: 'petrochemicals',
    code: 'PVC',
    name: 'PVC Resin',
    shortDescription:
      'Polyvinyl chloride suspension resin for pipes, profiles, film, flooring, and cable compounds.',
    overview:
      'Suspension-grade PVC resin supplied to pipe extruders, window profile manufacturers, and cable compounders. Specific K-values, origin mills, and palletized bag packing are confirmed on enquiry.',
    aliases: ['polyvinyl chloride', 'vinyl', 'suspension pvc'],
    industries: ['resins-laminates'],
    featured: true,
    image: {
      src: '/images/prd-pvc-resin-1200.webp',
      alt: 'PVC suspension resin powder and polymer raw material',
    },
  },
  {
    id: 'prd-pet-chips',
    order: 4,
    slug: 'pet-chips',
    category: 'petrochemicals',
    crossListed: ['textile-yarns'],
    code: 'PET',
    name: 'PET Chips',
    shortDescription:
      'Polyethylene terephthalate polymer chips for fibre spinning, bottle preforms, and BOPET film.',
    overview:
      'PET resin chips spanning textile bright/semi-dull grades and bottle/film grades. Intrinsic viscosity (IV) targets, packing, and producer origin are confirmed for each enquiry.',
    aliases: ['polyethylene terephthalate', 'polyester chips', 'pet resin'],
    industries: ['synthetic-fibres', 'resins-laminates'],
    featured: true,
    image: {
      src: '/images/prd-pet-chips-1200.webp',
      alt: 'Clear PET resin polymer chips',
    },
  },
  {
    id: 'prd-poy',
    order: 5,
    slug: 'poy',
    category: 'petrochemicals',
    crossListed: ['textile-yarns'],
    code: 'POY',
    name: 'Partially Oriented Yarn',
    shortDescription:
      'Continuous polyester filament supplied as direct feedstock for draw-texturising into DTY.',
    overview:
      'Partially Oriented Yarn (POY) engineered for high-speed draw-texturising lines. Denier/filament combinations, lustre, and carton/pallet packing are confirmed per buyer specification.',
    aliases: ['polyester poy', 'polyester filament'],
    industries: ['weaving-texturising'],
    featured: true,
    image: {
      src: '/images/prd-poy-1200.webp',
      alt: 'Partially Oriented Yarn (POY) bobbins for texturising',
    },
  },
  {
    id: 'prd-fdy',
    order: 6,
    slug: 'fdy',
    category: 'petrochemicals',
    crossListed: ['textile-yarns'],
    code: 'FDY',
    name: 'Fully Drawn Yarn',
    shortDescription:
      'Fully drawn polyester filament yarn engineered for direct shuttleless weaving and warp knitting.',
    overview:
      'Fully Drawn Yarn (FDY) offering uniform tenacity and dye uptake for apparel, home furnishings, and technical fabrics. Denier, filament count, and lustre options are confirmed per enquiry.',
    aliases: ['polyester fdy', 'polyester filament'],
    industries: ['weaving-texturising'],
    featured: true,
    image: {
      src: '/images/prd-fdy-1200.webp',
      alt: 'Fully Drawn Yarn (FDY) polyester filament packages',
    },
  },
  {
    id: 'prd-dty',
    order: 7,
    slug: 'dty',
    category: 'petrochemicals',
    crossListed: ['textile-yarns'],
    code: 'DTY',
    name: 'Draw Textured Yarn',
    shortDescription:
      'Textured polyester filament with controlled bulk, crimp, and elasticity for weaving and knitting.',
    overview:
      'Draw Textured Yarn (DTY) in intermingled (NIM, SIM, HIM) and non-intermingled configurations for circular knitting, activewear, and upholstery fabrics. Exact specs are confirmed per enquiry.',
    aliases: ['polyester dty', 'textured yarn'],
    industries: ['weaving-texturising'],
    featured: true,
    image: {
      src: '/images/prd-dty-1200.webp',
      alt: 'Draw Textured Yarn (DTY) precision wound cones',
    },
  },
  {
    id: 'prd-psf',
    order: 8,
    slug: 'psf',
    category: 'petrochemicals',
    crossListed: ['textile-yarns'],
    code: 'PSF',
    name: 'Polyester Staple Fibre',
    shortDescription:
      'Precision-cut polyester staple fibre for ring/vortex spinning, non-wovens, and fibre fill.',
    overview:
      'Polyester Staple Fibre (PSF) sourced in virgin and hollow/solid variants across textile spinning and non-woven applications. Denier, cut length, and bale weight are confirmed on enquiry.',
    aliases: ['staple fibre', 'polyester fibre'],
    industries: ['synthetic-fibres', 'weaving-texturising'],
    featured: true,
    image: {
      src: '/images/prd-psf-1200.webp',
      alt: 'Polyester Staple Fibre (PSF) raw fibre material',
    },
  },
  {
    id: 'prd-cotton-yarn',
    order: 9,
    slug: 'cotton-yarn',
    category: 'textile-yarns',
    code: 'COT',
    name: 'Cotton Yarn',
    shortDescription:
      '100% natural combed, carded, and compact-spun cotton yarns for industrial weaving and knitting.',
    overview:
      'Natural spun cotton yarns arranged across weaving and hosiery counts for apparel, shirting, denim, and home textile mills. Count, twist, and origin mill details are confirmed per enquiry.',
    aliases: ['cotton', 'combed cotton', 'carded cotton'],
    industries: ['weaving-texturising'],
    featured: true,
    image: {
      src: '/images/prd-cotton-yarn-1200.webp',
      alt: '100% cotton spun yarn packages',
    },
  },
  {
    id: 'prd-polyester-filament-yarn',
    order: 10,
    slug: 'polyester-filament-yarn',
    category: 'textile-yarns',
    code: 'PFY',
    name: 'Polyester Filament Yarn',
    shortDescription:
      'Continuous synthetic polyester filament yarns tailored to high-speed knitting and weaving.',
    overview:
      'Continuous polyester filament yarns coordinated with certified regional filament producers for consistent tension and dye uniformity. Specification and packing are confirmed per enquiry.',
    aliases: ['polyester yarn', 'pfy'],
    industries: ['weaving-texturising'],
    featured: true,
    image: {
      src: '/images/prd-polyester-filament-yarn-1200.webp',
      alt: 'Polyester Filament Yarn (PFY) creels and bobbins',
    },
  },
  {
    id: 'prd-polyester-spun-yarn',
    order: 11,
    slug: 'polyester-spun-yarn',
    category: 'textile-yarns',
    code: 'PSY',
    name: 'Polyester Spun Yarn',
    shortDescription:
      'Yarns ring-spun or vortex-spun from polyester staple fibre for suiting, sewing, and apparel.',
    overview:
      '100% polyester spun yarns for industrial weaving, sewing thread conversion, and durable fabric manufacturing. Yarn counts, ply, and packing are confirmed per enquiry.',
    aliases: ['polyester yarn', 'psy', 'spun polyester'],
    industries: ['weaving-texturising'],
    featured: false,
    image: {
      src: '/images/prd-polyester-spun-yarn-1200.webp',
      alt: 'Polyester spun yarn cones on industrial rack',
    },
  },
  {
    id: 'prd-viscose-filament-yarn',
    order: 12,
    slug: 'viscose-filament-yarn',
    category: 'textile-yarns',
    code: 'VFY',
    name: 'Viscose Filament Yarn',
    shortDescription:
      'Continuous cellulosic viscose (rayon) filament yarns prized for drape, lustre, and vivid dyeing.',
    overview:
      'Viscose Filament Yarn (VFY) supplied to fashion dresswear, embroidery, and fine lining weavers. Denier, lustre, and origin specifications are confirmed per enquiry.',
    aliases: ['viscose yarn', 'rayon', 'vfy'],
    industries: ['weaving-texturising'],
    featured: false,
    image: {
      src: '/images/prd-viscose-filament-yarn-1200.webp',
      alt: 'Viscose Filament Yarn (VFY) spools',
    },
  },
  {
    id: 'prd-viscose-spun-yarn',
    order: 13,
    slug: 'viscose-spun-yarn',
    category: 'textile-yarns',
    code: 'VSY',
    name: 'Viscose Spun Yarn',
    shortDescription:
      'Regenerated cellulosic spun yarns offering soft hand feel, breathability, and smooth drape.',
    overview:
      'Ring-spun and vortex-spun viscose yarns tailored to circular knitwear and woven fashion fabrics. Counts, twist multiplier, and mill origin are confirmed per enquiry.',
    aliases: ['viscose yarn', 'rayon', 'spun viscose'],
    industries: ['weaving-texturising'],
    featured: false,
    image: {
      src: '/images/prd-viscose-spun-yarn-1200.webp',
      alt: 'Viscose Spun Yarn (VSY) packages',
    },
  },
  {
    id: 'prd-nylon-yarn',
    order: 14,
    slug: 'nylon-yarn',
    category: 'textile-yarns',
    code: 'PA',
    name: 'Nylon Yarn',
    shortDescription:
      'High-tenacity polyamide (Nylon 6 / 6.6) filament and textured yarns for activewear and technical textiles.',
    overview:
      'Polyamide filament and textured yarns providing abrasion resistance, tensile recovery, and fine hand feel for sportswear, hosiery, and industrial fabrics. Confirmed per enquiry.',
    aliases: ['polyamide', 'nylon 6'],
    industries: ['weaving-texturising'],
    featured: false,
    image: {
      src: '/images/prd-nylon-yarn-1200.webp',
      alt: 'Nylon polyamide yarn bobbins',
    },
  },
  {
    id: 'prd-poly-cotton-blended-yarn',
    order: 15,
    slug: 'poly-cotton-blended-yarn',
    category: 'textile-yarns',
    code: 'PC',
    name: 'Poly-Cotton Blended Yarn',
    shortDescription:
      'Intimately blended polyester and cotton yarns balancing natural comfort with dimensional stability.',
    overview:
      'Poly-Cotton (PC / CVC) blended yarns tailored to shirting, institutional uniforms, workwear, and bed linen weaving. Blend ratio, count, and packing are confirmed per enquiry.',
    aliases: ['blended yarn', 'pc yarn', 'cvc yarn'],
    industries: ['weaving-texturising'],
    featured: false,
    image: {
      src: '/images/prd-poly-cotton-blended-yarn-1200.webp',
      alt: 'Poly-Cotton blended yarn cones',
    },
  },
  {
    id: 'prd-poly-viscose-blended-yarn',
    order: 16,
    slug: 'poly-viscose-blended-yarn',
    category: 'textile-yarns',
    code: 'PV',
    name: 'Poly-Viscose Blended Yarn',
    shortDescription:
      'Polyester and viscose blended yarns engineered for crisp suiting, trousers, and uniform fabrics.',
    overview:
      'Poly-Viscose (PV / TR) ring-spun and siro-spun yarns combining polyester durability with viscose drape. Exact blend composition and count are confirmed per enquiry.',
    aliases: ['blended yarn', 'pv yarn', 'tr yarn'],
    industries: ['weaving-texturising'],
    featured: false,
    image: {
      src: '/images/prd-poly-viscose-blended-yarn-1200.webp',
      alt: 'Poly-Viscose blended yarn packages',
    },
  },
];

export const INDUSTRIES: Industry[] = [
  {
    id: 'ind-synthetic-fibres',
    order: 1,
    slug: 'synthetic-fibres',
    name: 'Synthetic Fibres',
    intro: 'Producers of polyester and other man-made fibres and continuous filament.',
    description:
      'Enterprises polymerizing PTA and MEG into polyester chips, staple fibres (PSF), and continuous filament yarns (POY, FDY, DTY) for global textile value chains.',
    categories: ['petrochemicals', 'textile-yarns'],
    featured: true,
    image: {
      src: '/images/ind-synthetic-fibres-1200.webp',
      alt: 'Synthetic fibre extrusion and polymerization plant',
    },
  },
  {
    id: 'ind-weaving',
    order: 2,
    slug: 'weaving-texturising',
    name: 'Weaving & Texturising',
    intro: 'Texturisers, shuttleless weavers, and circular knitters converting yarn into fabric.',
    description:
      'Apparel, denim, home textile, and technical fabric mills sourcing cotton, polyester, viscose, nylon, and blended yarns to exact count and tensile tolerances.',
    categories: ['textile-yarns', 'petrochemicals'],
    featured: true,
    image: {
      src: '/images/ind-weaving-texturising-1200.webp',
      alt: 'Industrial weaving looms and yarn texturising lines',
    },
  },
  {
    id: 'ind-resins',
    order: 3,
    slug: 'resins-laminates',
    name: 'Resins & Laminates',
    intro: 'Producers of PVC pipes, compounds, packaging resins, and industrial laminates.',
    description:
      'Plastic extruders, moulders, and film converters processing suspension PVC resin and PET polymer chips for construction, cable, and packaging products.',
    categories: ['petrochemicals'],
    featured: true,
    image: {
      src: '/images/ind-resins-laminates-1200.webp',
      alt: 'Polymer resins and industrial laminates manufacturing',
    },
  },
  {
    id: 'ind-pharma',
    order: 4,
    slug: 'pharmaceuticals',
    name: 'Pharmaceuticals',
    intro: 'Manufacturers of pharmaceutical intermediates and finished healthcare formulations.',
    description:
      'Chemical and pharmaceutical formulators whose sourcing requirements are reviewed individually against producer quality documentation and regulatory needs.',
    categories: ['petrochemicals', 'chemicals'],
    featured: true,
    image: {
      src: '/images/ind-pharmaceuticals-1200.webp',
      alt: 'Pharmaceutical cleanroom manufacturing facility',
    },
  },
  {
    id: 'ind-agrochem',
    order: 5,
    slug: 'agrochemicals',
    name: 'Agrochemicals & Pesticides',
    intro: 'Formulators of crop-protection, agricultural input, and pest-control products.',
    description:
      'Regional agrochemical formulators supported through enquiry-based chemical intermediate sourcing and compliant containerized shipping.',
    categories: ['petrochemicals', 'chemicals'],
    featured: true,
    image: {
      src: '/images/ind-agrochemicals-1200.webp',
      alt: 'Agrochemical production and formulation complex',
    },
  },
  {
    id: 'ind-paints',
    order: 6,
    slug: 'paints-coatings',
    name: 'Paints & Thinners',
    intro: 'Manufacturers of architectural coatings, industrial paints, and solvent thinners.',
    description:
      'Coatings and industrial resin manufacturers requiring dependable chemical intermediates, glycols, and solvents coordinated to production schedules.',
    categories: ['petrochemicals', 'chemicals'],
    featured: true,
    image: {
      src: '/images/ind-paints-coatings-1200.webp',
      alt: 'Paints and industrial coatings manufacturing',
    },
  },
  {
    id: 'ind-detergents',
    order: 7,
    slug: 'detergents',
    name: 'Detergents',
    intro: 'Manufacturers of household and industrial cleaning formulations.',
    description:
      'Home care and industrial detergent producers sourcing chemical intermediates on an enquiry and contract basis.',
    categories: ['petrochemicals', 'chemicals'],
    featured: true,
    image: {
      src: '/images/ind-detergents-1200.webp',
      alt: 'Detergent and industrial surfactant processing facility',
    },
  },
  {
    id: 'ind-lubricants',
    order: 8,
    slug: 'lubricants',
    name: 'Lubricants',
    intro: 'Blenders of automotive, marine, and industrial lubricants and coolants.',
    description:
      'Lubricant and heat-transfer fluid blenders utilizing monoethylene glycol (MEG) and base chemical intermediates.',
    categories: ['petrochemicals', 'chemicals'],
    featured: true,
    image: {
      src: '/images/ind-lubricants-1200.webp',
      alt: 'Industrial lubricant blending and storage plant',
    },
  },
  {
    id: 'ind-intermediates',
    order: 9,
    slug: 'chemical-intermediates',
    name: 'Chemical Intermediates',
    intro: 'Processors of basic organic and petrochemical intermediates.',
    description:
      'Downstream chemical synthesis plants connecting through URMPL for raw material feedstock procurement and maritime logistics.',
    categories: ['petrochemicals', 'chemicals'],
    featured: false,
    image: {
      src: '/images/ind-chemical-intermediates-1200.webp',
      alt: 'Chemical intermediates industrial processing plant',
    },
  },
];

export function getVertical(slug: string): Vertical | undefined {
  const normalized = slug === 'textile' ? 'textile-yarns' : slug;
  return VERTICALS.find((v) => v.slug === normalized);
}

export function productsInVertical(slug: string): Product[] {
  const normalized = slug === 'textile' ? 'textile-yarns' : slug;
  return PRODUCTS.filter(
    (p) => p.category === normalized || p.crossListed?.includes(normalized as 'textile-yarns' | 'petrochemicals'),
  );
}

export function getProduct(category: string, slug: string): Product | undefined {
  const normalized = category === 'textile' ? 'textile-yarns' : category;
  return PRODUCTS.find(
    (p) =>
      p.slug === slug &&
      (p.category === normalized || p.crossListed?.includes(normalized as 'textile-yarns' | 'petrochemicals')),
  );
}

export function getProductByRef(ref: string): Product | undefined {
  if (!ref) return undefined;
  if (ref.includes('/')) {
    const [cat, slug] = ref.split('/');
    return getProduct(cat, slug) ?? PRODUCTS.find((p) => p.slug === slug);
  }
  return PRODUCTS.find((p) => p.slug === ref || p.id === ref);
}

export function getIndustry(slug: string): Industry | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}

export function productsForIndustry(industrySlug: string): Product[] {
  return PRODUCTS.filter((p) => p.industries.includes(industrySlug));
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return PRODUCTS;
  return PRODUCTS.filter((p) =>
    [p.name, p.code ?? '', p.shortDescription, ...p.aliases].some((s) => s.toLowerCase().includes(q)),
  );
}

import type { MediaKey } from './media-gallery';

export type PropertyCategory = 'Penthouse' | 'Coastal Villa' | 'Townhouse';

export interface ResidenceListing {
  id: string;
  slug: string;
  name: string;
  category: PropertyCategory;
  neighborhood: string;
  city: string;
  price: string;
  priceValue: number;
  beds: number;
  baths: number;
  sqft: string;
  yearBuilt: number;
  architect: string;
  status: 'Exclusive' | 'Private Showing' | 'Off-Market';
  mediaKey: MediaKey;
  galleryKeys: MediaKey[];
  headline: string;
  summary: string;
  materials: string[];
  highlights: string[];
}

export interface NeighborhoodGuide {
  id: string;
  name: string;
  city: string;
  country: string;
  activeCount: number;
  medianPrice: string;
  avgSqft: string;
  mediaKey: MediaKey;
  character: string;
  overview: string;
  architecturalNotes: string[];
  featuredSlug: string;
}

export interface JournalArticle {
  id: string;
  title: string;
  category: 'Market Research' | 'Architecture' | 'Advisory';
  date: string;
  readTime: string;
  mediaKey: MediaKey;
  excerpt: string;
  body: string[];
}

export interface PrivateClosingRecord {
  residence: string;
  market: string;
  category: PropertyCategory;
  closedPrice: string;
  daysToMatch: string;
  structure: string;
}

export interface ClientNote {
  quote: string;
  name: string;
  role: string;
  market: string;
}

export const CONTACT_EMAIL = 'hello@meridianestates.co';

export const HERO_VIDEO_PATH = '/assets/hero-scrub-optimized.mp4?v=4';
export const HERO_VIDEO_MOBILE_PATH = '/assets/hero-scrub-mobile.mp4?v=1';
export const HERO_POSTER_PATH = '/assets/hero-poster.jpg?v=5';
export const PENTHOUSE_SHOWCASE_VIDEO_PATH =
  '/assets/penthouse-showcase-trimmed.mp4?v=1';
export const PENTHOUSE_SHOWCASE_MOBILE_VIDEO_PATH =
  '/assets/penthouse-showcase-mobile.mp4?v=1';
export const PENTHOUSE_SHOWCASE_POSTER_PATH =
  '/assets/penthouse-showcase-poster.jpg?v=2';

export const RESIDENCE_LISTINGS: ResidenceListing[] = [
  {
    id: 'mercer-penthouse',
    slug: '428-mercer-penthouse',
    name: '428 Mercer Sky Penthouse',
    category: 'Penthouse',
    neighborhood: 'SoHo',
    city: 'New York',
    price: '$14,900,000',
    priceValue: 14900000,
    beds: 4,
    baths: 4.5,
    sqft: '4,850 sq ft',
    yearBuilt: 2024,
    architect: 'Atelier K. Lindholm',
    status: 'Exclusive',
    mediaKey: 'penthouse',
    galleryKeys: ['penthouse', 'rooftop', 'kitchen'],
    headline: 'Corner glass residence suspended above the Manhattan skyline.',
    summary:
      'Spanning the entire 54th floor with 14-foot acoustic curtain walls, hand-troweled lime plaster ceilings, and direct keyed elevator entry overlooking Downtown and the Hudson.',
    materials: [
      'Low-iron triple-glazed curtain wall',
      'Smoked European oak plank flooring',
      'Honed Pietra Grey limestone kitchen monolith',
    ],
    highlights: [
      '270-degree unobstructed night and sunset skyline views',
      'Private loggia terrace with recessed radiant heating',
      'Dedicated 600-bottle temperature-controlled wine vault',
    ],
  },
  {
    id: 'villa-solis',
    slug: 'villa-solis-cap-dantibes',
    name: 'Villa Solis — Cap d’Antibes',
    category: 'Coastal Villa',
    neighborhood: 'Cap d’Antibes',
    city: 'Côte d’Azur',
    price: '$16,400,000',
    priceValue: 16400000,
    beds: 5,
    baths: 6,
    sqft: '6,400 sq ft',
    yearBuilt: 2025,
    architect: 'Studio Vermeer & Partners',
    status: 'Exclusive',
    mediaKey: 'villa',
    galleryKeys: ['villa', 'wellness', 'kitchen'],
    headline: 'Cantilevered travertine volumes floating above a silent infinity plane.',
    summary:
      'Anchored into a coastal ridge with ancient olive groves, Villa Solis pairs pale Roman travertine slabs with frameless motorized glazing that dissolves the boundary between salon and horizon.',
    materials: [
      'Unfilled Roman vein-cut travertine',
      'Anodized dark bronze window mullions',
      'Hand-waxed cedar soffits',
    ],
    highlights: [
      '24-meter saltwater cantilevered infinity pool',
      'Private coastal path and landscaped Mediterranean gardens',
      'Independent guest pavilion and subterranean thermal spa',
    ],
  },
  {
    id: 'kensington-limestone',
    slug: 'kensington-limestone-townhouse',
    name: '19 Campden Hill Residence',
    category: 'Townhouse',
    neighborhood: 'Kensington',
    city: 'London',
    price: '$13,900,000',
    priceValue: 13900000,
    beds: 5,
    baths: 5,
    sqft: '5,680 sq ft',
    yearBuilt: 2023,
    architect: 'Morrow & Hale Architects',
    status: 'Private Showing',
    mediaKey: 'kensington',
    galleryKeys: ['kensington', 'wellness', 'kitchen'],
    headline: 'Restored Victorian shell enclosing a serene five-level gallery interior.',
    summary:
      'Behind a discreet white stucco Kensington facade lies a newly excavated double-height atrium flooded with zenithal daylight, connecting formal entertaining rooms to a walled birch garden.',
    materials: [
      'Portland limestone cantilevered staircase',
      'Brushed unlacquered brass hardware',
      'Belgian bluestone garden paving',
    ],
    highlights: [
      'South-facing 55-foot private walled birch garden',
      'Subterranean 16m lap pool under a linear skylight shaft',
      'Acoustic-isolated private study and library floor',
    ],
  },
  {
    id: 'cliffside-pavilion',
    slug: 'big-sur-cliffside-pavilion',
    name: 'Point Lobos Glass Pavilion',
    category: 'Coastal Villa',
    neighborhood: 'Big Sur',
    city: 'California',
    price: '$18,200,000',
    priceValue: 18200000,
    beds: 4,
    baths: 5,
    sqft: '5,120 sq ft',
    yearBuilt: 2024,
    architect: 'Sato + Mercer Architecture',
    status: 'Off-Market',
    mediaKey: 'bigsur',
    galleryKeys: ['bigsur', 'kitchen', 'wellness'],
    headline: 'Board-formed concrete sanctuary perched over the Pacific swell.',
    summary:
      'Engineered for marine resilience and absolute solitude, this single-datum horizontal residence frames uninterrupted coastal fog and ocean vistas across four private acres.',
    materials: [
      'Architectural board-formed concrete',
      'Reclaimed Douglas fir ceiling slats',
      'Marine-grade blackened steel framing',
    ],
    highlights: [
      'Zero neighboring sightlines across 4.2 coastal acres',
      'Off-grid solar microgrid and architectural rainwater cistern',
      'Cantilevered fire courtyard overlooking kelp cove',
    ],
  },
  {
    id: 'tribeca-crown',
    slug: 'cortlandt-duplex-loft',
    name: 'The Cortlandt Duplex',
    category: 'Penthouse',
    neighborhood: 'Tribeca',
    city: 'New York',
    price: '$11,750,000',
    priceValue: 11750000,
    beds: 3,
    baths: 3.5,
    sqft: '4,120 sq ft',
    yearBuilt: 2025,
    architect: 'Bespoke Urban Studio',
    status: 'Private Showing',
    mediaKey: 'tribeca',
    galleryKeys: ['tribeca', 'rooftop', 'kitchen'],
    headline: 'Double-height loft proportions with sculpted concrete stairs and river light.',
    summary:
      'Occupying the upper two floors of a landmarked Tribeca warehouse conversion, featuring 22-foot corner living room ceilings, bespoke walnut millwork, and a planted roof deck.',
    materials: [
      'Cast architectural concrete & terrazzo slabs',
      'Quarter-sawn American black walnut',
      'Hand-patinated bronze pivot doors',
    ],
    highlights: [
      '1,400 sq ft landscaped rooftop terrace with linear fire pit',
      'Full-floor primary suite with monolithic marble soaking tub',
      '24-hour attended discreet private lobby',
    ],
  },
  {
    id: 'crosby-terrace',
    slug: 'crosby-twilight-penthouse',
    name: '72 Crosby Terrace Residence',
    category: 'Penthouse',
    neighborhood: 'SoHo',
    city: 'New York',
    price: '$15,600,000',
    priceValue: 15600000,
    beds: 4,
    baths: 4,
    sqft: '4,620 sq ft',
    yearBuilt: 2025,
    architect: 'Atelier K. Lindholm',
    status: 'Exclusive',
    mediaKey: 'rooftop',
    galleryKeys: ['rooftop', 'kitchen', 'tribeca'],
    headline: 'Full-floor cast-iron sanctuary crowned by a travertine skyline terrace.',
    summary:
      'A rare outdoor-forward Downtown penthouse uniting a 2,100 sq ft landscaped travertine terrace, sunken linear hearth, and museum-lit salon interiors beneath 13-foot ceilings.',
    materials: [
      'Honed travertine exterior deck slabs',
      'Blackened steel planter architecture',
      'Unlacquered brass culinary fittings',
    ],
    highlights: [
      'Direct unobstructed views of Midtown & Lower Manhattan towers',
      'Pergola-shaded outdoor dining room for 14 guests',
      'Private elevator vestibule opening into the main gallery',
    ],
  },
];

export const NEIGHBORHOOD_GUIDES: NeighborhoodGuide[] = [
  {
    id: 'soho-tribeca',
    name: 'SoHo & Tribeca',
    city: 'New York',
    country: 'United States',
    activeCount: 9,
    medianPrice: '$12.4M',
    avgSqft: '4,400 sq ft',
    mediaKey: 'rooftop',
    character: 'Cast-iron loft geometry & sky-high glass penthouses',
    overview:
      'Downtown Manhattan pairs 19th-century industrial proportion with contemporary glass towers. Meridian tracks every quiet full-floor offering before public market syndication.',
    architecturalNotes: [
      '12 to 22-foot clear ceiling heights in landmarked loft conversions',
      'Direct private elevator access and gallery-grade wall expanses',
      'Strong long-term scarcity due to strict historic district preservation',
    ],
    featuredSlug: '428-mercer-penthouse',
  },
  {
    id: 'california-coast',
    name: 'Malibu & Big Sur',
    city: 'California Coast',
    country: 'United States',
    activeCount: 6,
    medianPrice: '$17.1M',
    avgSqft: '5,350 sq ft',
    mediaKey: 'bigsur',
    character: 'Cantilevered concrete, travertine & uninterrupted ocean horizons',
    overview:
      'Along California’s dramatic coastal bluffs, coastal commission limits make truly architectural oceanfront homes irreplaceable generational holdings.',
    architecturalNotes: [
      'Marine-grade architectural concrete and monolithic stone envelopes',
      'Seamless indoor-outdoor pocket glazing oriented to prevailing breezes',
      'Private multi-acre bluff parcels with protected coastal viewsheds',
    ],
    featuredSlug: 'big-sur-cliffside-pavilion',
  },
  {
    id: 'kensington-marylebone',
    name: 'Kensington & Marylebone',
    city: 'London',
    country: 'United Kingdom',
    activeCount: 7,
    medianPrice: '$14.2M',
    avgSqft: '5,500 sq ft',
    mediaKey: 'kensington',
    character: 'Listed stucco facades concealing minimalist contemporary interiors',
    overview:
      'Prime Central London’s quietest garden squares combine timeless architectural restraint on the street with museum-quality contemporary renovations inside.',
    architecturalNotes: [
      'Deep subterranean wellness levels with natural light wells',
      'Walled private gardens designed by leading British landscape studios',
      'Freehold townhouse ownership in conservation enclaves',
    ],
    featuredSlug: 'kensington-limestone-townhouse',
  },
  {
    id: 'cote-dazur',
    name: 'Cap d’Antibes & Èze',
    city: 'Côte d’Azur',
    country: 'France',
    activeCount: 4,
    medianPrice: '$16.8M',
    avgSqft: '6,200 sq ft',
    mediaKey: 'villa',
    character: 'Sun-bleached limestone modernism above the Mediterranean',
    overview:
      'Rooted in Riviera modernist heritage, the peninsula’s finest villas marry cool stone shading, cantilevered terraces, and tranquil sea orientation.',
    architecturalNotes: [
      'Passive solar overhangs crafted from Roman travertine and cedar',
      'Mature olive and cypress grounds ensuring total visual privacy',
      'Direct access to private coves and 25-minute helicopter transfer to Monaco',
    ],
    featuredSlug: 'villa-solis-cap-dantibes',
  },
];

export const ADVISORY_METRICS = [
  { label: 'Closed Volume', value: '$1.84B', context: 'Last 36 months' },
  { label: 'Off-Market Share', value: '62%', context: 'Placed privately' },
  { label: 'Avg. Private Match', value: '19 Days', context: 'Mandate to offer' },
  { label: 'Advisory Desks', value: '04', context: 'NY · LA · LDN · FR' },
];

export const ADVISORY_PRINCIPLES = [
  {
    index: '01',
    title: 'Private & off-market access',
    detail:
      'Over 60% of Meridian placements occur quietly before public syndication through our global architectural and family-office network.',
  },
  {
    index: '02',
    title: 'Design-literate valuation',
    detail:
      'We underwrite provenance, daylight geometry, material longevity, and architect pedigree—never reducing singular homes to generic price-per-square-foot averages.',
  },
  {
    index: '03',
    title: 'Discreet end-to-end execution',
    detail:
      'Senior partners personally manage architectural due diligence, structural inspections, private viewings, and confidential closing coordination.',
  },
];

export const RECENT_CLOSINGS: PrivateClosingRecord[] = [
  {
    residence: 'Greene Street Full-Floor Loft',
    market: 'SoHo, New York',
    category: 'Penthouse',
    closedPrice: '$13,400,000',
    daysToMatch: '14 days',
    structure: 'Off-Market Mandate',
  },
  {
    residence: 'Carbon Beach Limestone House',
    market: 'Malibu, California',
    category: 'Coastal Villa',
    closedPrice: '$21,800,000',
    daysToMatch: '22 days',
    structure: 'Private Preview',
  },
  {
    residence: 'Holland Park Garden Villa',
    market: 'Kensington, London',
    category: 'Townhouse',
    closedPrice: '$15,100,000',
    daysToMatch: '17 days',
    structure: 'Off-Market Mandate',
  },
  {
    residence: 'Cap Ferrat Pinewood Pavilion',
    market: 'Côte d’Azur, France',
    category: 'Coastal Villa',
    closedPrice: '$17,950,000',
    daysToMatch: '26 days',
    structure: 'Direct Principal Match',
  },
];

export const CLIENT_NOTES: ClientNote[] = [
  {
    quote:
      'Meridian found our Tribeca duplex three weeks before it was scheduled for public photography and coordinated our architectural engineer on day two. We closed cleanly in 28 days.',
    name: 'Henrik Solberg',
    role: 'Managing Partner, Northlight Capital',
    market: 'New York Acquisition',
  },
  {
    quote:
      'Selling a custom concrete residence requires a broker who understands the craft. Meridian conducted four private viewings under NDA and achieved 99.2% of our confidential ask.',
    name: 'Claire Deschamps',
    role: 'Principal Collector & Estate Owner',
    market: 'Cap d’Antibes Disposition',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'inventory-report-2026',
    title: '2026 Architectural Inventory Report',
    category: 'Market Research',
    date: 'November 2026',
    readTime: '6 min read',
    mediaKey: 'tribeca',
    excerpt:
      'Why turnkey modernist residences with verified architectural provenance continue to outperform broader luxury residential benchmarks.',
    body: [
      'Across New York, Coastal California, and Prime Central London, buyers are drawing a sharper distinction between merely expensive real estate and enduring architectural works. Over the past 24 months, residences designed by recognized contemporary studios have traded 28% faster than conventional luxury inventory.',
      'Supply remains structurally constrained. Multi-year permitting timelines, elevated construction costs for bespoke stone and glazing assemblies, and stricter coastal and historic-district preservation guidelines mean newly completed architectural homes cannot be quickly replicated.',
      'For sellers, this scarcity rewards disciplined positioning: quiet pre-market previews to vetted architectural collectors frequently produce cleaner terms and stronger price realization than prolonged public listing cycles.',
    ],
  },
  {
    id: 'limestone-coastal-longevity',
    title: 'Limestone, Glass & Coastal Longevity',
    category: 'Architecture',
    date: 'October 2026',
    readTime: '5 min read',
    mediaKey: 'kitchen',
    excerpt:
      'Evaluating envelope resilience, marine-grade mullions, and passive solar overhangs when acquiring a cliffside or skyline residence.',
    body: [
      'A residence’s quiet beauty ten years after completion is decided inside its wall section long before furniture arrives. In marine environments like Big Sur or Cap d’Antibes, salt-laden winds quickly test exterior metals and sealants.',
      'During buyer due diligence, Meridian’s advisory desk reviews glazing specifications—prioritizing low-iron triple-glazed units, thermally broken bronze or marine-anodized aluminum frames, and dense honed travertine or board-formed concrete that ages with dignified patina rather than flaking coatings.',
      'Inside high-rise penthouses, acoustic laminated glazing and recessed mechanical channels preserve silence high above the city grid, turning panoramic night views into an effortless living backdrop.',
    ],
  },
  {
    id: 'anatomy-of-quiet-closings',
    title: 'The Anatomy of a Quiet Closing',
    category: 'Advisory',
    date: 'September 2026',
    readTime: '4 min read',
    mediaKey: 'wellness',
    excerpt:
      'How private dossiers, NDA-gated viewings, and direct principal-to-principal negotiation protect privacy for notable buyers and estates.',
    body: [
      'Public portals broadcast floor plans, interior photographs, and pricing history indefinitely—an exposure many owners and incoming buyers prefer to avoid. Yet true off-market transactions require far more than simply withholding a listing from the MLS.',
      'Effective quiet representation depends on curated intelligence: knowing which buyers have liquid capital, clear architectural taste, and immediate readiness in a specific neighborhood. Meridian prepares museum-grade private dossiers shared selectively under mutual confidentiality.',
      'The result is fewer, more purposeful showings—often leading directly from a first evening viewing to a clean, contingency-light closing.',
    ],
  },
];

export const OFFICE_DESKS = [
  {
    city: 'New York',
    address: '458 Broome Street, Floor 4, SoHo',
    phone: '+1 (212) 555-0194',
  },
  {
    city: 'Malibu',
    address: '23410 Civic Center Way, Suite B',
    phone: '+1 (310) 555-0148',
  },
  {
    city: 'London',
    address: '14 Mount Street, Mayfair, W1K',
    phone: '+44 20 7946 0821',
  },
];

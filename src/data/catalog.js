/**
 * Complete product, service, imagery, and corporate content catalog.
 * All image paths point to verified local generated assets.
 */

export const MEDIA_ASSETS = {
  heroFarmland: '/src/assets/images/hero_modern_farmland_1797517462626.jpg',
  storyAerialFarmland: '/src/assets/images/story_aerial_farmland_1797517462962.jpg',
  cashewNuts: '/src/assets/images/product_cashew_nuts_1797517464199.jpg',
  sheaButterOil: '/src/assets/images/product_shea_butter_oil_1797517463577.jpg',
  gingerSesame: '/src/assets/images/product_ginger_sesame_1797517463179.jpg',
  exportCargoPort: '/src/assets/images/export_cargo_port_1797517466690.jpg',
  cocoaBeans: '/src/assets/images/product_cocoa_beans_1797523888321.jpg',
  cocoaPowder: '/src/assets/images/product_cocoa_powder_1797523888186.jpg',
};

export const AGRICULTURAL_PRODUCTS = [
  {
    slug: 'cocoa-beans',
    name: 'Cocoa Beans',
    category: 'Cocoa & Confectionery',
    shortDescription:
      'Well-fermented, sun-dried Nigerian Grade 1 cocoa beans sorted for consistent bean count, rich chocolate aroma, and export moisture stability.',
    fullDescription:
      'Sourced from leading cocoa-producing belt cooperatives across Nigeria, our cocoa beans undergo controlled fermentation, sun-drying, and physical cut-test inspection before bagging. Supplied in bulk and containerized shipments for international chocolate makers, cocoa grinders, and confectionery processors.',
    image: MEDIA_ASSETS.cocoaBeans,
    imagePosition: 'object-center',
    exportForms: ['Main-Crop Fermented Dried Cocoa Beans', 'Light-Crop Export Cocoa Beans'],
    packaging: '62.5 kg food-grade jute export sacks in ventilated 20ft / 40ft container loads',
    supplyMode: 'Bulk & Containerized Shipments',
    origin: 'Nigeria',
    offeredBy: 'Zilova Nigeria Limited & Orenol Investment Limited',
    applications: [
      'Chocolate liquor, cocoa butter & cocoa cake processing',
      'Bean-to-bar craft chocolate and global confectionery manufacturing',
      'Industrial cocoa grinding and commodity trade supply',
    ],
  },
  {
    slug: 'cocoa-powder',
    name: 'Cocoa Powder',
    category: 'Cocoa & Confectionery',
    shortDescription:
      'Fine, rich natural and alkalized Nigerian cocoa powder milled for bakery, beverage, and commercial food formulation.',
    fullDescription:
      'Processed from select Nigerian cocoa beans, our export cocoa powder delivers dependable color depth, smooth solubility, and controlled fat percentage. Prepared under strict food-safety handling and packed in moisture-barrier export bags for bakeries, beverage blenders, and food manufacturers.',
    image: MEDIA_ASSETS.cocoaPowder,
    imagePosition: 'object-center',
    exportForms: ['Natural Cocoa Powder (10–12% Fat)', 'Alkalized / Dutched Export Cocoa Powder'],
    packaging: '25 kg multi-wall kraft bags with food-grade inner poly liners on export pallets',
    supplyMode: 'Bulk & Containerized Shipments',
    origin: 'Nigeria',
    offeredBy: 'Zilova Nigeria Limited & Orenol Investment Limited',
    applications: [
      'Commercial baking, cakes, biscuits & chocolate coatings',
      'Instant cocoa beverages, dairy drinks & dessert mixes',
      'Confectionery fillings, ice cream & foodservice distribution',
    ],
  },
  {
    slug: 'cashew-nuts',
    name: 'Cashew Nuts',
    category: 'Tree Nuts & Kernels',
    shortDescription:
      'Carefully graded raw Nigerian cashew nuts and processed kernels prepared for international food and confectionery buyers.',
    fullDescription:
      'Sourced directly from established farming cooperatives across Nigeria’s prime cashew belt, our cashew nuts undergo moisture screening, sizing, and foreign-matter inspection before export packaging. Available as raw cashew nuts in shell (RCN) and export-ready kernels in bulk or containerized shipments.',
    image: MEDIA_ASSETS.cashewNuts,
    imagePosition: 'object-right',
    exportForms: ['Raw Cashew Nuts in Shell (RCN)', 'Shelled Whole & Split Kernels'],
    packaging: 'Export-grade jute bags and vacuum-sealed cartons for 20ft / 40ft container loads',
    supplyMode: 'Bulk & Containerized Shipments',
    origin: 'Nigeria',
    offeredBy: 'Zilova Nigeria Limited & Orenol Investment Limited',
    applications: [
      'Nut roasting & consumer retail packaging',
      'Confectionery, bakery & plant-based dairy production',
      'Industrial food ingredient distribution',
    ],
  },
  {
    slug: 'shea-oil',
    name: 'Shea Oil',
    category: 'Natural Oils & Extracts',
    shortDescription:
      'Pure, cold-extracted golden shea oil refined for cosmetic, personal care, and specialty food formulations.',
    fullDescription:
      'Extracted from sustainably harvested Nigerian shea kernels, our shea oil delivers consistent clarity, mild natural aroma, and dependable fatty-acid composition. Prepared under strict hygiene controls for international skincare formulators and commercial oil blenders.',
    image: MEDIA_ASSETS.sheaButterOil,
    imagePosition: 'object-center',
    exportForms: ['Unrefined Cold-Pressed Shea Oil', 'Filtered Cosmetic-Grade Shea Oil'],
    packaging: 'Export food-grade drums, IBC totes, and containerized bulk vessels',
    supplyMode: 'Bulk & Containerized Shipments',
    origin: 'Nigeria',
    offeredBy: 'Zilova Nigeria Limited & Orenol Investment Limited',
    applications: [
      'Skincare serums, body oils & hair care formulations',
      'Pharmaceutical & dermatological emollient bases',
      'Specialty culinary and natural oil blending',
    ],
  },
  {
    slug: 'shea-butter',
    name: 'Shea Butter',
    category: 'Natural Oils & Extracts',
    shortDescription:
      'Rich unrefined and refined West African shea butter sourced through traceable women-led and farmer cooperatives.',
    fullDescription:
      'Our Nigerian shea butter is processed from hand-selected shea nuts to preserve natural vitamins and emollient richness. We supply both unrefined Grade A ivory/yellow shea butter and specification-filtered grades ready for European and global cosmetic and food manufacturers.',
    image: MEDIA_ASSETS.sheaButterOil,
    imagePosition: 'object-left',
    exportForms: ['Unrefined Grade A Shea Butter', 'Refined Deodorized Shea Butter'],
    packaging: 'Poly-lined export cartons (25 kg), drums, and full container loads',
    supplyMode: 'Bulk & Containerized Shipments',
    origin: 'Nigeria',
    offeredBy: 'Zilova Nigeria Limited & Orenol Investment Limited',
    applications: [
      'Global cosmetics, skincare creams & personal care lines',
      'Chocolate & confectionery cocoa butter equivalents',
      'Natural soap manufacturing and wellness products',
    ],
  },
  {
    slug: 'almond-seeds',
    name: 'Almond Seeds',
    category: 'Tree Nuts & Seeds',
    shortDescription:
      'Clean, sun-cured Nigerian almond seeds selected for uniform kernel quality, aroma, and commercial yield.',
    fullDescription:
      'Harvested at peak maturity and dried under controlled conditions, our almond seeds are sorted for size uniformity and clean kernel integrity. Prepared to satisfy international buyers across food processing, oil extraction, and wholesale commodity distribution.',
    image: MEDIA_ASSETS.gingerSesame,
    imagePosition: 'object-bottom',
    exportForms: ['Whole Dried Almond Seeds', 'Shelled Export-Grade Kernels'],
    packaging: 'Moisture-barrier woven polypropylene bags and containerized pallet loads',
    supplyMode: 'Bulk & Containerized Shipments',
    origin: 'Nigeria',
    offeredBy: 'Zilova Nigeria Limited & Orenol Investment Limited',
    applications: [
      'Nutritious snacking & wholesale nut distribution',
      'Almond oil pressing and botanical extracts',
      'Bakery, flour milling & confectionery ingredients',
    ],
  },
  {
    slug: 'ginger',
    name: 'Ginger',
    category: 'Spices & Botanicals',
    shortDescription:
      'Pungent, high-oleoresin Nigerian split dried and fresh ginger prized across European and global spice markets.',
    fullDescription:
      'Nigerian ginger is globally valued for its bold aroma and high oleoresin content. We source mature rhizomes from trusted farming partners, clean, split, and dry them to safe export moisture levels with zero artificial additives—ready for tea blenders, spice processors, and beverage producers.',
    image: MEDIA_ASSETS.gingerSesame,
    imagePosition: 'object-left',
    exportForms: ['Sun-Dried Split Ginger', 'Whole Cleaned Ginger Rhizomes'],
    packaging: '25 kg / 50 kg breathable polypropylene export sacks in 20ft or 40ft containers',
    supplyMode: 'Bulk & Containerized Shipments',
    origin: 'Nigeria',
    offeredBy: 'Zilova Nigeria Limited & Orenol Investment Limited',
    applications: [
      'Spice milling, seasonings & culinary manufacturing',
      'Ginger oleoresin & essential oil extraction',
      'Herbal teas, functional beverages & natural extracts',
    ],
  },
  {
    slug: 'sesame-seeds',
    name: 'Sesame Seeds',
    category: 'Oilseeds & Grains',
    shortDescription:
      'Machine-cleaned natural white and hulled sesame seeds offering high oil yield and consistent purity.',
    fullDescription:
      'Sourced from Northern and Central Nigerian growing corridors, our sesame seeds undergo thorough cleaning and sorting to minimize impurities and guarantee reliable oil content. Supplied in uniform export sacks for tahini makers, bakeries, and edible oil processors worldwide.',
    image: MEDIA_ASSETS.gingerSesame,
    imagePosition: 'object-right-top',
    exportForms: ['Natural Whitish Sesame Seeds', 'Hulled Export Sesame Seeds'],
    packaging: '25 kg / 50 kg multi-wall or PP export bags in containerized loads',
    supplyMode: 'Bulk & Containerized Shipments',
    origin: 'Nigeria',
    offeredBy: 'Zilova Nigeria Limited & Orenol Investment Limited',
    applications: [
      'Edible sesame oil pressing & refining',
      'Tahini paste, halva & specialty bakery toppings',
      'Global foodservice and wholesale grain trading',
    ],
  },
  {
    slug: 'walnuts',
    name: 'Walnuts',
    category: 'Tree Nuts & Seeds',
    shortDescription:
      'Select African walnuts carefully sorted, dried, and packed to retain natural flavor and nutritional density.',
    fullDescription:
      'We partner directly with local harvesting communities to gather and cure African walnuts at optimal ripeness. Each batch undergoes visual sorting and moisture verification before containerized dispatch to regional Sub-Saharan and European buyers.',
    image: MEDIA_ASSETS.gingerSesame,
    imagePosition: 'object-right-bottom',
    exportForms: ['Whole In-Shell Walnuts', 'Cleaned Halves & Kernel Pieces'],
    packaging: 'Ventilated export sacks and sealed commercial cartons',
    supplyMode: 'Bulk & Containerized Shipments',
    origin: 'Nigeria',
    offeredBy: 'Zilova Nigeria Limited & Orenol Investment Limited',
    applications: [
      'Wholesale nut distribution & retail packaging',
      'Specialty bakery and culinary preparations',
      'Natural oil extraction and nutrient formulations',
    ],
  },
  {
    slug: 'charcoal',
    name: 'Charcoal',
    category: 'Hardwood Biomass Fuel',
    shortDescription:
      'Dense, slow-burning Nigerian hardwood charcoal screened for low ash, low moisture, and clean export packing.',
    fullDescription:
      'Sourced from responsibly managed hardwood suppliers, our export charcoal is sieved to remove dust and fines, inspected for low moisture content, and packed in heavy-duty export bags suitable for European hospitality, restaurant grilling, and commercial energy distribution.',
    image: null,
    visualTheme: 'charcoal',
    exportForms: ['Restaurant-Grade Hardwood Lump Charcoal', 'Screened BBQ & Industrial Charcoal'],
    packaging: '10 kg / 20 kg / 25 kg heavy-duty PP or kraft bags, palletized or loose-loaded in 40ft HC containers',
    supplyMode: 'Bulk & Containerized Shipments',
    origin: 'Nigeria',
    offeredBy: 'Zilova Nigeria Limited & Orenol Investment Limited',
    applications: [
      'European hospitality, restaurant & catering grilling',
      'Retail barbecue fuel packaging & wholesale distribution',
      'Commercial heating and industrial biomass applications',
    ],
  },
];

export const ORENOL_SERVICES = [
  {
    slug: 'import-and-export',
    number: '01',
    name: 'Import & Export',
    shortDescription: 'Agricultural produce, solid minerals and general commodities.',
    iconName: 'Ship',
    fullDescription:
      'Orenol Investment Limited coordinates end-to-end cross-border trade across agricultural commodities, solid minerals, and commercial goods. We manage supplier vetting, export documentation, freight scheduling, and buyer delivery across Africa, Europe, and global trading corridors.',
    capabilities: [
      'Containerized & bulk agricultural commodity exports',
      'International commodity sourcing & commercial procurement',
      'Export compliance, customs documentation & port logistics',
      'B2B wholesale supply contracts across Sub-Saharan Africa & Europe',
    ],
    idealFor: 'International commodity buyers, industrial off-takers, and regional distributors.',
  },
  {
    slug: 'solid-minerals',
    number: '02',
    name: 'Solid Minerals',
    shortDescription: 'Sourcing, processing and export of certified mineral resources.',
    iconName: 'Gem',
    fullDescription:
      'Operating within Nigeria’s rich solid minerals sector, Orenol Investment Limited facilitates responsible mineral sourcing, preliminary processing, assay coordination, and compliant export logistics for industrial and commercial mineral buyers.',
    capabilities: [
      'Verified site sourcing and mineral aggregation',
      'Quality grading and laboratory assay coordination',
      'Export documentation and regulatory clearance',
      'Bulk maritime and overland freight arrangement',
    ],
    idealFor: 'Industrial manufacturers, mineral trading houses, and raw material importers.',
  },
  {
    slug: 'sports-management',
    number: '03',
    name: 'Sports Management',
    shortDescription: 'Athlete representation, event management and sponsorships.',
    iconName: 'Trophy',
    fullDescription:
      'Our Sports Management division supports emerging and established athletic talent alongside sporting events through structured representation, commercial sponsorship acquisition, tournament logistics, and career development.',
    capabilities: [
      'Athlete representation and contract advisory',
      'Corporate sponsorship structuring and brand partnerships',
      'Sporting event coordination and tournament logistics',
      'International scouting and talent placement support',
    ],
    idealFor: 'Professional athletes, sporting federations, event organizers, and corporate sponsors.',
  },
  {
    slug: 'entertainment',
    number: '04',
    name: 'Entertainment',
    shortDescription: 'Talent management, event production and brand promotions.',
    iconName: 'Film',
    fullDescription:
      'Orenol Investment Limited delivers commercial entertainment management covering creative talent representation, live event production, media activations, and brand-aligned cultural promotions across Nigeria and international audiences.',
    capabilities: [
      'Talent management and commercial bookings',
      'Live concert, showcase & corporate event production',
      'Brand entertainment partnerships and promotional tours',
      'Media coordination and audience engagement campaigns',
    ],
    idealFor: 'Recording artists, creative talent, corporate brands, and event promoters.',
  },
  {
    slug: 'insurance-brokerage',
    number: '05',
    name: 'Insurance Brokerage',
    shortDescription: 'Risk management and insurance solutions.',
    iconName: 'ShieldCheck',
    fullDescription:
      'We help businesses, cargo shippers, and private clients protect their assets through tailored insurance brokerage, commercial risk assessment, marine transit cover, and claims advocacy.',
    capabilities: [
      'Marine cargo & export transit risk coverage advisory',
      'Commercial property, engineering & liability policies',
      'Corporate risk assessment and policy structuring',
      'Claims coordination and renewal management',
    ],
    idealFor: 'Exporters, infrastructure contractors, SMEs, and corporate asset owners.',
  },
  {
    slug: 'engineering',
    number: '06',
    name: 'Engineering',
    shortDescription: 'Project consultancy, procurement and technical support.',
    iconName: 'Wrench',
    fullDescription:
      'Orenol’s Engineering division provides structured project consultancy, technical equipment procurement, site coordination, and operational support for commercial, agricultural, and civil infrastructure ventures.',
    capabilities: [
      'Technical project planning and engineering consultancy',
      'Industrial & agricultural machinery procurement',
      'Site supervision and vendor coordination',
      'Maintenance planning and operational support',
    ],
    idealFor: 'Agro-processing facilities, commercial developers, and industrial operators.',
  },
  {
    slug: 'marketing',
    number: '07',
    name: 'Marketing',
    shortDescription: 'Brand strategy, market entry and product promotion.',
    iconName: 'Megaphone',
    fullDescription:
      'We design practical brand positioning, Nigerian and West African market-entry strategies, and integrated product promotion campaigns that connect commercial brands with target buyers.',
    capabilities: [
      'Corporate brand positioning and visual communications',
      'Regional market-entry advisory and distribution launches',
      'B2B & consumer product promotional campaigns',
      'Trade showcase and corporate event activation',
    ],
    idealFor: 'Consumer brands, export-oriented enterprises, and market entrants in Africa.',
  },
  {
    slug: 'private-investigation',
    number: '08',
    name: 'Private Investigation',
    shortDescription: 'Corporate due diligence, background checks and security advisory.',
    iconName: 'SearchCheck',
    fullDescription:
      'Discreet, lawful intelligence and verification services tailored for commercial enterprises, international investors, and partner networks seeking verified counterparty confidence before committing capital or contracts.',
    capabilities: [
      'Corporate counterparty & vendor due diligence',
      'Executive & personnel background verification',
      'Asset verification and commercial risk intelligence',
      'Confidential security and compliance advisory',
    ],
    idealFor: 'International investors, legal teams, corporate boards, and trade partners.',
  },
];

export const WHY_PARTNER_ITEMS = [
  {
    title: 'Quality Assurance',
    description:
      'Every commodity batch undergoes rigorous physical inspection, moisture verification, and clean grading prior to dispatch.',
    iconName: 'Award',
  },
  {
    title: 'Reliable Logistics',
    description:
      'Coordinated overland haulage, port handling, and containerized ocean freight ensure dependable delivery schedules.',
    iconName: 'Truck',
  },
  {
    title: 'Direct Sourcing',
    description:
      'Strong partnerships with Nigerian farmers and primary producers eliminate unnecessary intermediaries and protect traceability.',
    iconName: 'Sprout',
  },
  {
    title: 'International Standards',
    description:
      'Processing, packaging, and export documentation aligned with destination market requirements across Europe and global ports.',
    iconName: 'Globe',
  },
  {
    title: 'Diversified Expertise',
    description:
      'Dedicated agricultural specialization through Zilova alongside multi-sector commercial capabilities through Orenol.',
    iconName: 'Layers',
  },
  {
    title: 'Customer-Centric Approach',
    description:
      'Responsive communication, transparent specifications, and tailored shipment volumes built around long-term partnerships.',
    iconName: 'Handshake',
  },
];

export const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Sourcing',
    description: 'Connecting with trusted farmers, suppliers and business partners.',
    iconName: 'Users',
  },
  {
    number: '02',
    title: 'Quality Control',
    description: 'Careful inspection, processing and preparation.',
    iconName: 'ClipboardCheck',
  },
  {
    number: '03',
    title: 'Documentation',
    description: 'Professional coordination and relevant export documentation.',
    iconName: 'FileCheck2',
  },
  {
    number: '04',
    title: 'Delivery',
    description: 'Reliable logistics and delivery to destination markets.',
    iconName: 'Ship',
  },
];

export const ORENOL_STORY_PARAGRAPHS = [
  'Orenol Investment Limited connects the heart of African agriculture to tables in Europe and communities across Sub-Saharan Africa.',
  'We specialize in the export of premium farm and agricultural produce: Cocoa Beans, Cocoa Powder, Cashew Nuts, Shea Oil & Butter, Almond Seeds, Ginger, Sesame Seeds, Walnuts, Charcoal, and more.',
  'Every product is carefully sourced from trusted farmers, processed to meet international standards, and shipped with a focus on quality, consistency, and traceability.',
  "But for us, it's more than trade.",
  'We believe in growing more than crops. We grow opportunities for farmers, strengthen food supply chains, and proudly put African produce on the world map.',
  'With Orenol, you get more than a supplier. You get a partner committed to integrity, reliability, and doing agriculture right.',
  'Rooted in Africa. Trusted Worldwide.',
];

export const MISSION_VISION = {
  mission:
    'To deliver high-quality agricultural produce, solid minerals, and professional services that meet global standards. We are committed to building trusted partnerships, empowering local farmers and communities, and creating sustainable value across Africa and international markets.',
  vision:
    'To be a leading African investment company recognized for excellence, integrity, and reliability in trade and diversified services — bridging local resources with global opportunities.',
};

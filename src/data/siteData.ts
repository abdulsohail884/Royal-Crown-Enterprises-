export const ASSETS = {
  heroStudio: '/src/assets/images/hero_luxury_studio_1797892562995.jpg',
  heroSilverSky: '/src/assets/images/hero_silver_sky_1798026666998.jpg',
  aboutCraftsmanship: '/src/assets/images/about_craftsmanship_1797892564197.jpg',
  paintingBooth: '/src/assets/images/service_painting_booth_1797892564259.jpg',
  dentingRepair: '/src/assets/images/service_denting_repair_1797892564172.jpg',
  beforePaint: '/src/assets/images/ba_before_paint_1797892564553.jpg',
  afterPaint: '/src/assets/images/ba_after_paint_1797892565683.jpg',
  productBasecoat3d: '/assets/aistudio/image_17760f93.png',
  productMixing3d: '/assets/aistudio/image_8bd95499.png',
  productCromax: '/assets/aistudio/image_8a6242e0.png',
  productClearcoat3d: '/src/assets/images/clearcoat_worker_1797946252569.jpg',
  productPrimer3d: '/src/assets/images/primer_worker_1797946254904.jpg',
  productThinner3d: '/src/assets/images/thinner_worker_1797946284354.jpg',
  productConsumables3d: '/src/assets/images/consumables_worker_1797946284879.jpg',
  mixingStudio3d: '/src/assets/images/duxone_rack_team_1798035694822.jpg',
  duxoneRackReal: '/assets/aistudio/image_f21f5e58.png',
  heroRackWatermark: '/assets/aistudio/DUXONE_Paint_Mixing_Rack_Display_fbca84c7.png',
  serviceCollision: '/src/assets/images/service_collision_work_1798035732393.jpg',
  serviceRefinishing: '/src/assets/images/service_refinish_work_1798035734975.jpg',
  serviceBumper: '/src/assets/images/service_bumper_work_1798035734722.jpg',
  aboutShopCounter: '/src/assets/images/about_shop_counter_1798036555174.jpg',
  aboutGlazeRed: '/src/assets/images/about_glaze_red_match_1798037142432.jpg',
} as const;

export const SITE_CONFIG = {
  brandName: 'Royal Crown Enterprises',
  tagline: 'Symbol of Excellence · Authorized · Trusted',
  partnerLabel: 'Authorized Channel Partner of Duxone®',
  locationKicker: 'Authorized Duxone® Partner · Bamboo Bazaar · Shivajinagar · Bengaluru',
  addressLines: [
    'Royal Crown Enterprises',
    'Ground Floor, Haines Road, 3, 1st Cross Rd,',
    'Sulthangunta, Shivaji Nagar, Bengaluru,',
    'Karnataka 560051',
  ],
  addressShort:
    'Ground Floor, Haines Road, 3, 1st Cross Rd, Sulthangunta, Shivaji Nagar, Bengaluru 560051',
  addressFull:
    'Ground Floor, Haines Road, 3, 1st Cross Rd, Sulthangunta, Shivaji Nagar, Bengaluru, Karnataka 560051',
  phoneDisplay: '+91 98447 19514',
  phoneTel: '+919844719514',
  phoneSecondaryDisplay: '+91 88928 57177',
  phoneSecondaryTel: '+918892857177',
  whatsappNumber: '919844719514',
  whatsappMessage:
    'Hello Royal Crown Enterprises, I would like to enquire about Duxone paints, custom colour mixing, and automotive paint materials. Please share availability and details.',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Ground+Floor%2C+Haines+Road%2C+3%2C+1st+Cross+Rd%2C+Sulthangunta%2C+Shivaji+Nagar%2C+Bengaluru%2C+Karnataka+560051',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Ground+Floor,+Haines+Road,+3,+1st+Cross+Rd,+Sulthangunta,+Shivaji+Nagar,+Bengaluru,+Karnataka+560051&t=&z=16&ie=UTF8&iwloc=&output=embed',
} as const;

export type ProductCategory = 'all' | 'coats' | 'prep' | 'consumables';
export type ProductGraphicKey = 'basecoat' | 'mixing' | 'clearcoat' | 'primer' | 'thinner' | 'consumables';

export interface ProductItem {
  id: string;
  index: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  title: string;
  shortDescription: string;
  detailDescription: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
  imageFit?: 'cover' | 'contain';
  graphicKey: ProductGraphicKey;
}

export const DUXONE_PRODUCTS: ProductItem[] = [
  {
    id: 'duxone-basecoats',
    index: '01',
    category: 'coats',
    categoryLabel: 'Colour & Coats',
    title: 'Duxone® Basecoats & Colour Systems',
    shortDescription:
      'Genuine Duxone® solid, metallic, and pearl automotive basecoats formulated for reliable coverage and colour depth.',
    detailDescription:
      'Complete Duxone® automotive paint systems supplied directly through our authorized Shivajinagar channel partnership. Formulated for smooth metallic laydown, predictable hiding power, and lasting finish quality across passenger and luxury vehicles.',
    highlights: [
      'Solid, metallic, pearl, and mica automotive colours',
      'Consistent batch-to-batch pigment accuracy',
      'Available in workshop-ready custom mix quantities',
    ],
    image: ASSETS.productBasecoat3d,
    imageAlt: 'Technician in blue gloves and apron holding a Duxone basecoat toner can above colour swatch charts in front of the Duxone mixing rack',
    imagePosition: 'object-[50%_15%]',
    graphicKey: 'basecoat',
  },
  {
    id: 'colour-mixing-matching',
    index: '02',
    category: 'coats',
    categoryLabel: 'Colour & Coats',
    title: 'Custom Colour Mixing & Code Matching',
    shortDescription:
      'In-house precision tinting and formula matching from OEM paint codes, fuel-flap samples, or existing panels.',
    detailDescription:
      'Our dedicated mixing counter prepares exact automotive paint batches for workshops, painters, and vehicle owners. Share your vehicle paint code or bring a physical sample for careful shade matching and verification.',
    highlights: [
      'OEM paint code formula retrieval and tinting',
      'Sample matching for aged or weathered panels',
      'Freshly mixed batches ready for spray-gun application',
    ],
    image: ASSETS.productMixing3d,
    imageAlt: 'Colour mixing technician pouring automotive paint from a blue Duxone toner can onto the mixing scale in front of the Duxone rack',
    imagePosition: 'object-[45%_20%]',
    graphicKey: 'mixing',
  },
  {
    id: 'custom-color-mixing-cromax',
    index: '03',
    category: 'coats',
    categoryLabel: 'Colour & Coats',
    title: 'Custom Color Mixing in Cromax™',
    shortDescription:
      'High-accuracy Cromax™ (Axalta) automotive colour mixing engineered for fast coverage, vivid pigments, and seamless OEM shade matching.',
    detailDescription:
      'Backed by our dedicated Cromax™ mixing bank at Royal Crown Enterprises, we formulate solid, metallic, and pearl finishes with dependable colour accuracy and fast turnaround. Ideal for professional body shops, collision repair panels, and custom resprays requiring consistent, repeatable results.',
    highlights: [
      'Genuine Cromax™ (Axalta Coating Systems) tinting bank',
      'Fast, accurate OEM formula and panel-sample matching',
      'Smooth metallic and pearl laydown for seamless blending',
    ],
    image: ASSETS.productCromax,
    imageAlt: 'Technician presenting the Cromax Axalta automotive colour mixing rack stocked with toner cans and 100% Color Match header',
    imagePosition: 'object-[50%_15%]',
    graphicKey: 'mixing',
  },
  {
    id: 'clear-coats-hardeners',
    index: '04',
    category: 'coats',
    categoryLabel: 'Colour & Coats',
    title: 'Clear Coats & Hardeners',
    shortDescription:
      'High-gloss 2K clear coats and matched activators built for crisp reflection, chemical resistance, and UV durability.',
    detailDescription:
      'Supplying matched Duxone® clear coat and hardener systems suited for spot repairs, single-panel blending, and full-body resprays in Bengaluru workshop conditions.',
    highlights: [
      'High-gloss 2K clear coats with deep wet-look clarity',
      'Matched standard and fast-cure hardeners/activators',
      'Smooth flow-out to minimize polishing effort',
    ],
    image: ASSETS.productClearcoat3d,
    imageAlt: 'Automotive painter wearing gloves and safety glasses preparing an HVLP spray gun next to clear coat and hardener tins and a glossy dark blue fender',
    graphicKey: 'clearcoat',
  },
  {
    id: 'primers-putties',
    index: '05',
    category: 'prep',
    categoryLabel: 'Prep & Chemicals',
    title: 'Primers, Surfacers & Body Putties',
    shortDescription:
      '2K filler surfacers, etch primers, anti-corrosion sealers, and smooth-sanding body putties for clean prep.',
    detailDescription:
      'Reliable surface foundation materials engineered to adhere strongly to bare metal, aluminum, and plastic substrates while sanding smoothly ahead of basecoat application.',
    highlights: [
      '2K high-build primer surfacers and sealers',
      'Adhesion promoters for bumpers and plastic trim',
      'Fine-grain polyester putties for pinhole-free leveling',
    ],
    image: ASSETS.productPrimer3d,
    imageAlt: 'Body shop technician spreading automotive body filler putty onto a sanded car fender panel beside primer and putty tins on a wooden bench',
    graphicKey: 'primer',
  },
  {
    id: 'thinners-reducers',
    index: '06',
    category: 'prep',
    categoryLabel: 'Prep & Chemicals',
    title: 'Thinners, Reducers & Degreasers',
    shortDescription:
      'Matched automotive reducers, surface cleaners, and wax-and-grease removers for spotless paint adhesion.',
    detailDescription:
      'Proper solvent balance prevents blushing, orange peel, and solvent pop. We stock matched thinners, panel wipe degreasers, and gun-cleaning solvents tailored to daily workshop use.',
    highlights: [
      'Matched reducers for basecoat, primer, and clear coat',
      'Silicone, wax, and grease removal panel wipes',
      'Spray-gun cleaning solvents for booth maintenance',
    ],
    image: ASSETS.productThinner3d,
    imageAlt: 'Prep technician in nitrile gloves wiping a sanded car door panel with degreaser and cloth beside blank thinner and reducer tins on a cart',
    graphicKey: 'thinner',
  },
  {
    id: 'workshop-consumables',
    index: '07',
    category: 'consumables',
    categoryLabel: 'Consumables',
    title: 'Refinishing Consumables & Supplies',
    shortDescription:
      'Abrasives, automotive masking tapes, tack cloths, polishing compounds, and paint-booth essentials.',
    detailDescription:
      'One-stop supply for daily auto body and paint shop essentials so your workshop can source coatings and prep consumables together from a single trusted Bengaluru counter.',
    highlights: [
      'Dry & wet sanding discs, sheets, and scuff pads',
      'Heat-resistant automotive masking tapes & paper',
      'Cutting compounds, finishing polishes, and pads',
    ],
    image: ASSETS.productConsumables3d,
    imageAlt: 'Refinishing technician machine-polishing a glossy dark blue car door behind a bench stocked with sanding discs, masking tape, microfiber cloth, and polish',
    graphicKey: 'consumables',
  },
];

export const COLOUR_MIXING_HIGHLIGHTS = [
  'OEM paint code & shade-card lookup',
  'Sample matching for faded panels',
  'Metallic, pearl & solid finishes',
  'Small touch-up to full-car quantities',
] as const;

export type ServiceGraphicKey = 'collision' | 'refinishing' | 'bumper';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  detailDescription: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  graphicKey?: ServiceGraphicKey;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'complete-car-painting',
    index: '01',
    title: 'Complete Car Painting',
    shortDescription:
      'Professional automotive repainting and colour restoration powered by genuine Duxone® systems.',
    detailDescription:
      'Full-body and panel-level automotive repainting inside a controlled environment, focusing on colour accuracy, smooth clear-coat depth, and factory-grade appearance.',
    highlights: [
      'Controlled downdraft spray booth application',
      'In-house custom colour mixing & code matching',
      'Multi-layer primer, basecoat, and high-gloss clear coat',
    ],
    image: ASSETS.paintingBooth,
    imageAlt: 'Technician applying automotive clear coat inside a downdraft spray booth',
  },
  {
    id: 'denting-body-repair',
    index: '02',
    title: 'Denting & Body Repair',
    shortDescription: 'Repair vehicle body damage and restore exterior panels to clean alignment.',
    detailDescription:
      'Precision sheet-metal denting, panel straightening, and contour restoration to bring exterior bodywork back to clean alignment.',
    highlights: [
      'Sheet-metal straightening and contour shaping',
      'Tight door, fender, and hood seam alignment',
      'Proper anti-corrosion surface preparation prior to paint',
    ],
    image: ASSETS.dentingRepair,
    imageAlt: 'Bodywork specialist precision-aligning a contoured metal car door and fender panel',
  },
  {
    id: 'scratch-removal',
    index: '03',
    title: 'Scratch Removal & Paint Correction',
    shortDescription: 'Improve the appearance of damaged, scratched and dull paint surfaces.',
    detailDescription:
      'Multi-stage polishing and paint correction designed to reduce swirl marks, surface scratches, and dullness while restoring gloss.',
    highlights: [
      'Swirl mark, haze, and light scuff reduction',
      'Multi-stage machine compounding and jewel polishing',
      'Studio LED inspection for uniform mirror reflection',
    ],
    image: ASSETS.afterPaint,
    imageAlt: 'Flawless obsidian black car door panel with mirror-gloss corrected paint finish',
  },
  {
    id: 'accident-damage-repair',
    index: '04',
    title: 'Accident Damage Repair',
    shortDescription: 'Bodywork and refinishing solutions for accident-damaged vehicles.',
    detailDescription:
      'Comprehensive collision bodywork, panel replacement or repair, and colour-matched refinishing for accident-damaged vehicles.',
    highlights: [
      'Structured damage inspection and transparent estimate',
      'Panel repair, replacement, and gap calibration',
      'Seamless adjacent-panel colour blending',
    ],
    image: ASSETS.serviceCollision,
    imageAlt: 'Auto body technician aligning a car door and fender panel with a straightedge and bodywork hammer',
    graphicKey: 'collision',
  },
  {
    id: 'automotive-refinishing',
    index: '05',
    title: 'Automotive Refinishing',
    shortDescription:
      "Professional refinishing solutions designed to restore the vehicle's exterior appearance.",
    detailDescription:
      'Dedicated exterior refinishing solutions tailored to restore lustre, surface uniformity, and protective clear-coat clarity.',
    highlights: [
      'OEM-inspired base and clear-coat layering discipline',
      'Dust-minimised curing and surface de-nibbing',
      'Deep wet-look clarity across curved body lines',
    ],
    image: ASSETS.serviceRefinishing,
    imageAlt: 'Paint technician inspecting a freshly painted metallic blue car hood under a handheld LED match lamp',
    graphicKey: 'refinishing',
  },
  {
    id: 'bumper-panel-repair',
    index: '06',
    title: 'Bumper & Panel Repair',
    shortDescription:
      'Repair and refinishing of damaged bumpers, doors, fenders and other body panels.',
    detailDescription:
      'Targeted repair and refinishing for scuffed, cracked, or dented bumpers, doors, fenders, and exterior trim panels.',
    highlights: [
      'Flexible plastic bumper reshaping and refinishing',
      'Spot repair and full-panel repainting options',
      'Clean trim masking, refitting, and final polish',
    ],
    image: ASSETS.serviceBumper,
    imageAlt: 'Automotive technician sanding and preparing a detached car bumper on a trestle stand',
    graphicKey: 'bumper',
  },
];

export const ABOUT_CAPABILITIES = [
  'Authorized Duxone® distributor',
  'Precision colour mixing shop',
  'Automotive paint materials',
  'Primers, clear coats & hardeners',
  'Workshop consumables supply',
  'Technical refinishing guidance',
] as const;

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: 'precision' | 'layers' | 'focus' | 'engineering' | 'support' | 'quality';
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    title: 'Authorized Duxone® Partner',
    description:
      'Genuine Duxone® basecoats, clear coats, primers, and hardeners sourced through an authorized channel.',
    icon: 'quality',
  },
  {
    title: 'Accurate Colour Mixing',
    description:
      'Reliable paint-code lookup and careful shade adjustment for seamless single-panel and full-body blends.',
    icon: 'focus',
  },
  {
    title: 'Complete Material Range',
    description:
      'Basecoats, 2K clears, surfacers, putties, thinners, and abrasives stocked together under one roof.',
    icon: 'layers',
  },
  {
    title: 'Workshop & Trade Support',
    description:
      'Practical application guidance for body shops, painters, and garages seeking consistent spray results.',
    icon: 'engineering',
  },
  {
    title: 'Dependable Batch Quality',
    description:
      'Freshly mixed coatings checked carefully before handover for reliable coverage and gloss retention.',
    icon: 'precision',
  },
  {
    title: 'Direct Counter Assistance',
    description:
      'Straightforward enquiries, honest product recommendations, and responsive WhatsApp and phone support.',
    icon: 'support',
  },
];

export interface ComparisonCategory {
  id: string;
  label: string;
  title: string;
  note: string;
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
}

export const BA_CATEGORIES: ComparisonCategory[] = [
  {
    id: 'full-body',
    label: 'Full Body Refinishing & Car Painting',
    title: 'Full Body Refinishing & Clear Coat',
    note: 'Side-by-side clear coat comparison showing hazy swirl oxidation versus mirror-gloss refinishing.',
    beforeImage: ASSETS.beforePaint,
    beforeAlt: 'Before vehicle paint restoration showing swirl marks, scratches, and dull clear coat',
    afterImage: ASSETS.afterPaint,
    afterAlt: 'After vehicle paint restoration showing flawless mirror-gloss obsidian finish',
  },
  {
    id: 'scratch-correction',
    label: 'Scratch Repair & Paint Correction',
    title: 'Scratch Removal & Gloss Correction',
    note: 'Multi-stage polishing removes surface marring and restores deep liquid reflection.',
    beforeImage: ASSETS.beforePaint,
    beforeAlt: 'Scratched and oxidized dark paint panel under studio ring light',
    afterImage: ASSETS.heroStudio,
    afterAlt: 'Restored luxury sedan with mirror-gloss corrected black paintwork',
  },
  {
    id: 'dent-accident',
    label: 'Dent & Accident Damage Restoration',
    title: 'Dent Repair & Panel Restoration',
    note: 'Bare-metal sheet straightening progressed through final inspection under linear lighting.',
    beforeImage: ASSETS.dentingRepair,
    beforeAlt: 'Bare-metal door and fender panel undergoing precision bodywork alignment',
    afterImage: ASSETS.aboutCraftsmanship,
    afterAlt: 'Completed glossy black fender undergoing final craftsman studio inspection',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-painting',
    title: 'Complete Car Painting',
    category: 'Duxone® Finish',
    caption: 'Complete Car Painting — Downdraft Spray Booth Finish',
    image: ASSETS.paintingBooth,
    alt: 'Complete car painting inside an illuminated downdraft spray booth',
  },
  {
    id: 'gal-denting',
    title: 'Panel Prep & Alignment',
    category: 'Bodywork',
    caption: 'Dent Repair Transformations — Precision Panel Alignment',
    image: ASSETS.dentingRepair,
    alt: 'Automotive dent repair specialist aligning bare-metal door panel',
  },
  {
    id: 'gal-correction',
    title: 'Mirror-Gloss Clear Coat',
    category: 'Clear Coat',
    caption: 'Mirror-Gloss Refinishing — Deep Clear-Coat Reflection',
    image: ASSETS.afterPaint,
    alt: 'Mirror-gloss obsidian black car door panel under inspection light',
  },
  {
    id: 'gal-inspection',
    title: 'Pre-Restoration Assessment',
    category: 'Inspection',
    caption: 'Pre-Restoration Assessment — Swirl & Oxidation Mapping',
    image: ASSETS.beforePaint,
    alt: 'Close-up inspection of weathered dark paint surface before correction',
  },
  {
    id: 'gal-craft',
    title: 'Colour & Finish Inspection',
    category: 'Quality Check',
    caption: 'Quality Check & Finishing — Linear LED Studio Inspection',
    image: ASSETS.aboutCraftsmanship,
    alt: 'Master craftsman inspecting glossy black fender under studio LED light bars',
  },
  {
    id: 'gal-showroom',
    title: 'Showroom Handover Finish',
    category: 'Full Body',
    caption: 'Showroom Handover Finish — Luxury Sedan Studio Presentation',
    image: ASSETS.heroStudio,
    alt: 'Completed obsidian black luxury sedan in dark automotive studio',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Share Code or Sample',
    description: 'Send your vehicle paint code, panel photo, or material requirement list.',
  },
  {
    step: '02',
    title: 'Colour Match & Mixing',
    description: 'We retrieve the formula and custom-mix your exact Duxone® batch at our counter.',
  },
  {
    step: '03',
    title: 'Pack Prep Materials',
    description: 'Pair your paint with matched hardeners, primers, thinners, and consumables.',
  },
  {
    step: '04',
    title: 'Pickup & Application Support',
    description: 'Collect ready-to-spray materials with practical mixing and curing guidance.',
  },
] as const;

export const VEHICLE_BRANDS = [
  { name: 'Mercedes-Benz', subtle: false },
  { name: 'BMW', subtle: false },
  { name: 'Audi', subtle: false },
  { name: 'Range Rover', subtle: false },
  { name: 'Porsche', subtle: false },
  { name: 'Toyota', subtle: false },
  { name: 'Hyundai', subtle: false },
  { name: 'All Passenger Cars', subtle: true },
] as const;

export const LOCAL_SPECIALTIES = [
  'Duxone Distributor in Bengaluru',
  'Automotive Colour Mixing Shop Shivajinagar',
  'Car Paint Material Supplier Bangalore',
  '2K Clear Coat & Primers Bengaluru',
  'Auto Refinishing Solutions Haines Road',
] as const;

export const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    body: 'Royal Crown Enterprises uses enquiry details shared via WhatsApp or phone (such as name, phone number, paint code, and material requirements) solely to respond to enquiries and prepare quotations. We do not sell or share your personal contact information with third parties.',
  },
  terms: {
    title: 'Terms and Conditions',
    body: 'Colour matching and paint material quantities are confirmed against the provided OEM paint code or physical sample at our Bamboo Bazaar, Shivajinagar, Bengaluru counter. Custom-mixed automotive paints are prepared specifically to order.',
  },
} as const;

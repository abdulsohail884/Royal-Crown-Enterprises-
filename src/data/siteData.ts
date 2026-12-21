export const ASSETS = {
  heroStudio: '/src/assets/images/hero_luxury_studio_1797892562995.jpg',
  aboutCraftsmanship: '/src/assets/images/about_craftsmanship_1797892564197.jpg',
  paintingBooth: '/src/assets/images/service_painting_booth_1797892564259.jpg',
  dentingRepair: '/src/assets/images/service_denting_repair_1797892564172.jpg',
  beforePaint: '/src/assets/images/ba_before_paint_1797892564553.jpg',
  afterPaint: '/src/assets/images/ba_after_paint_1797892565683.jpg',
} as const;

export const SITE_CONFIG = {
  brandName: 'Royal Crown Enterprise',
  tagline: 'Restoring Perfection. Redefining Excellence.',
  locationKicker: 'Bamboo Bazaar · Shivajinagar · Bengaluru',
  addressLines: [
    'Royal Crown Enterprise',
    'Ground Floor, Haines Road, 3, 1st Cross Rd,',
    'Sulthangunta, Shivaji Nagar, Bengaluru,',
    'Karnataka 560051',
  ],
  addressShort:
    'Ground Floor, Haines Road, 3, 1st Cross Rd, Sulthangunta, Shivaji Nagar, Bengaluru 560051',
  addressFull:
    'Ground Floor, Haines Road, 3, 1st Cross Rd, Sulthangunta, Shivaji Nagar, Bengaluru, Karnataka 560051',
  phoneDisplay: '+91 98447 19585',
  phoneTel: '+919844719585',
  whatsappNumber: '919844719585',
  whatsappMessage:
    'Hello Royal Crown Enterprise, I would like to enquire about your car painting and auto body repair services. Please share more details.',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Ground+Floor%2C+Haines+Road%2C+3%2C+1st+Cross+Rd%2C+Sulthangunta%2C+Shivaji+Nagar%2C+Bengaluru%2C+Karnataka+560051',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Ground+Floor,+Haines+Road,+3,+1st+Cross+Rd,+Sulthangunta,+Shivaji+Nagar,+Bengaluru,+Karnataka+560051&t=&z=16&ie=UTF8&iwloc=&output=embed',
} as const;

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
      'Professional automotive repainting and colour restoration with attention to finish and appearance.',
    detailDescription:
      'Full-body and panel-level automotive repainting inside a controlled environment, focusing on colour accuracy, smooth clear-coat depth, and factory-grade appearance.',
    highlights: [
      'Controlled downdraft spray booth application',
      'Spectrophotometric & visual colour matching',
      'Multi-layer primer, basecoat, and high-gloss clear coat',
    ],
    image: ASSETS.paintingBooth,
    imageAlt: 'Technician applying automotive clear coat inside a downdraft spray booth',
  },
  {
    id: 'denting-body-repair',
    index: '02',
    title: 'Denting & Body Repair',
    shortDescription: 'Repair vehicle body damage and restore exterior panels.',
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
    graphicKey: 'bumper',
  },
];

export const ABOUT_CAPABILITIES = [
  'Automotive body repair',
  'Professional car painting',
  'Paint refinishing',
  'Dent and scratch repair',
  'Vehicle restoration',
  'Quality-focused workmanship',
] as const;

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: 'precision' | 'layers' | 'focus' | 'engineering' | 'support' | 'quality';
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    title: 'Precision Workmanship',
    description: 'Accurate panel alignment, surface preparation, and disciplined repair execution.',
    icon: 'precision',
  },
  {
    title: 'Premium Paint Finishing',
    description:
      'Deep gloss, uniform colour tone, and clean clear-coat application across every panel.',
    icon: 'layers',
  },
  {
    title: 'Attention to Detail',
    description: 'Thorough inspection of edges, trim lines, and reflections under studio lighting.',
    icon: 'focus',
  },
  {
    title: 'Professional Body Repair',
    description:
      'Structured denting and panel restoration for minor scuffs and collision damage alike.',
    icon: 'engineering',
  },
  {
    title: 'Customer-Focused Service',
    description: 'Clear quotations, honest assessments, and direct communication throughout the job.',
    icon: 'support',
  },
  {
    title: 'Quality-Oriented Solutions',
    description: "Dedicated to restoring your vehicle's exterior integrity and lasting visual appeal.",
    icon: 'quality',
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
    category: 'Spray Booth',
    caption: 'Complete Car Painting — Downdraft Spray Booth Finish',
    image: ASSETS.paintingBooth,
    alt: 'Complete car painting inside an illuminated downdraft spray booth',
  },
  {
    id: 'gal-denting',
    title: 'Dent Repair Transformations',
    category: 'Sheet Metal',
    caption: 'Dent Repair Transformations — Precision Panel Alignment',
    image: ASSETS.dentingRepair,
    alt: 'Automotive dent repair specialist aligning bare-metal door panel',
  },
  {
    id: 'gal-correction',
    title: 'Mirror-Gloss Refinishing',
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
    title: 'Quality Check & Finishing',
    category: 'Craftsmanship',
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
    title: 'Vehicle Inspection',
    description: "Understand the vehicle's condition and repair requirements.",
  },
  {
    step: '02',
    title: 'Estimate & Consultation',
    description: 'Discuss the work required and provide a quotation.',
  },
  {
    step: '03',
    title: 'Repair & Refinishing',
    description: 'Carry out the agreed body repair and painting work.',
  },
  {
    step: '04',
    title: 'Quality Check & Delivery',
    description: 'Inspect the completed work and prepare the vehicle for handover.',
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
  { name: 'Passenger Vehicles', subtle: true },
] as const;

export const TESTIMONIALS = [
  {
    service: 'Complete Car Painting',
    quote:
      'Editable placeholder — replace with verified customer feedback for Complete Car Painting.',
    customer: '[Customer Name]',
    vehicle: '[Vehicle Brand & Model]',
  },
  {
    service: 'Denting & Body Repair',
    quote:
      'Editable placeholder — replace with verified customer feedback for Denting & Body Repair.',
    customer: '[Customer Name]',
    vehicle: '[Vehicle Brand & Model]',
  },
  {
    service: 'Automotive Refinishing',
    quote:
      'Editable placeholder — replace with verified customer feedback for Automotive Refinishing.',
    customer: '[Customer Name]',
    vehicle: '[Vehicle Brand & Model]',
  },
] as const;

export const LOCAL_SPECIALTIES = [
  'Auto Body Shop in Shivajinagar',
  'Car Painting in Bangalore',
  'Car Denting and Painting in Bengaluru',
  'Automotive Refinishing in Bangalore',
  'Car Accident Repair in Bengaluru',
] as const;

export const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    body: 'Royal Crown Enterprise uses enquiry details shared via WhatsApp or phone (such as name, phone number, and vehicle information) solely to respond to service enquiries and provide quotations. We do not sell or share your personal contact information with third parties.',
  },
  terms: {
    title: 'Terms and Conditions',
    body: 'All vehicle repair and painting quotations are confirmed after an in-person inspection at our Bamboo Bazaar, Shivajinagar, Bengaluru workshop. Estimated timelines and scope of work are agreed with the vehicle owner prior to commencing repairs.',
  },
} as const;

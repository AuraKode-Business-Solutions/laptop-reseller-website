export type ProductCategory =
  | 'Business Ultrabooks'
  | 'Apple MacBooks'
  | 'Creator & Workstation'
  | 'Student & Coding';

export type BrandName = 'Lenovo' | 'Apple' | 'Dell' | 'HP' | 'Asus';

export type ScreenSizeGroup = '13"' | '14"' | '15.6"';

export type ChassisVisualType =
  | 'thinkpad-x1'
  | 'thinkpad-t14'
  | 'macbook-air'
  | 'macbook-pro'
  | 'latitude'
  | 'xps'
  | 'elitebook'
  | 'zbook'
  | 'zenbook'
  | 'probook';

export type AccessoryCategory =
  | 'Chargers & Adapters'
  | 'RAM & SSD Upgrades'
  | 'Docks & Hubs'
  | 'Bags & Sleeves'
  | 'Keyboards & Mice';

export interface UpgradeOption {
  id: string;
  label: string;
  specValue: string;
  priceDelta: number;
}

export interface ProductDiagnostics {
  batteryHealthPct: number;
  chargeCycles: number;
  ssdHealthPct: number;
  displayCheck: string;
  motherboardStatus: string;
  adapterStatus: string;
  thermalPeakC: number;
  cosmeticGrade: string;
  serialPrefix: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  shortName: string;
  brand: BrandName;
  category: ProductCategory;
  screenSizeGroup: ScreenSizeGroup;
  visualType: ChassisVisualType;
  imageUrl: string;
  galleryImages: {
    front: string;
    profile: string;
    deck: string;
    thermal: string;
  };
  mrp: number;
  technoPrice: number;
  conditionGrade: string;
  originNote: string;
  processor: string;
  processorTier: 'i5' | 'i7' | 'Ryzen' | 'Apple M';
  processorGen: string;
  cpuBenchmarkTier: string;
  ramIncluded: string;
  ramGb: 8 | 16 | 32;
  ramUpgradable: boolean;
  ramUpgrades: UpgradeOption[];
  ssdIncluded: string;
  ssdGb: 256 | 512 | 1024;
  ssdUpgradable: boolean;
  ssdUpgrades: UpgradeOption[];
  display: string;
  graphics: string;
  weight: string;
  ports: string;
  os: string;
  recommendedUseCase: string;
  useCaseTags: string[];
  readyForDispatch: boolean;
  stockCount: number;
  featured: boolean;
  diagnostics: ProductDiagnostics;
  boxContents: string[];
  highlights: string[];
}

export interface AccessoryProduct {
  id: string;
  sku: string;
  name: string;
  shortName: string;
  brand: string;
  category: AccessoryCategory;
  imageUrl: string;
  mrp: number;
  price: number;
  specLine: string;
  compatibility: string;
  warranty: string;
  inStock: boolean;
  featuredOnHome: boolean;
}

export interface RepairServiceItem {
  id: string;
  title: string;
  rate: string;
  turnaround: string;
  warranty: string;
  desc: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  city: string;
  isLocalSiliguri: boolean;
  rating: number;
  productPurchased: string;
  verifiedType: string;
  comment: string;
  date: string;
}

export interface InspectionCheck {
  id: string;
  category:
    | 'Power & Battery'
    | 'Display & Hinges'
    | 'Motherboard & Thermals'
    | 'Input & Ports'
    | 'Firmware & Authenticity';
  title: string;
  method: string;
  passCriteria: string;
}

export interface BulkPackage {
  id: string;
  name: string;
  idealFor: string;
  minQty: number;
  unitSample: string;
  perUnitRate: number;
  retailMrp: number;
  specsSummary: string;
  includes: string[];
}

export interface WarrantyRecord {
  serial: string;
  model: string;
  purchaseDate: string;
  buyerCity: string;
  plan: '6-Month Store Testing Warranty' | '1-Year Extended Comprehensive Warranty';
  validUntil: string;
  qcEngineer: string;
  status: 'Active Coverage' | 'Showroom Verified';
}

export interface OrderTrackingRecord {
  orderId: string;
  placedDate: string;
  customerName: string;
  destination: string;
  itemSummary: string;
  paymentMethod: string;
  courierPartner: string;
  awbNumber: string;
  estimatedDelivery: string;
  currentStep: 1 | 2 | 3 | 4;
  timeline: Array<{
    step: string;
    detail: string;
    time: string;
    completed: boolean;
  }>;
}

const PHOTOS = {
  macbookProDark:
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=85',
  macbookAirDark:
    'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1200&q=85',
  darkUltrabook:
    'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=85',
  thinkpadBlack:
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1200&q=85',
  silverLaptopStudio:
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=85',
  codingDeckDark:
    'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1200&q=85',
  angledChassis:
    'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1200&q=85',
  thermalBench:
    'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?auto=format&fit=crop&w=1200&q=85',
  backlitKeyboard:
    'https://images.unsplash.com/photo-1548092390-991d752538dc?auto=format&fit=crop&w=1200&q=85',
  sleekLaptopBench:
    'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1200&q=85',
  zenbookDark:
    'https://images.unsplash.com/photo-1504707748692-419802cf939d?auto=format&fit=crop&w=1200&q=85',
  workstationStudio:
    'https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=1200&q=85',
  probookDesk:
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=85',
  chargerCable:
    'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1000&q=85',
  wirelessMouse:
    'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1000&q=85',
  laptopBackpack:
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=85',
  nvmeHardware:
    'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=1000&q=85',
  ramCircuit:
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85',
  keyboardDesk:
    'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=85',
  usbCDock:
    'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=1000&q=85',
  aluminumStand:
    'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1000&q=85',
};

export const STORE_INFO = {
  name: 'Techno Computech',
  tagline: 'The Best Deal Point',
  addressLine1: '12, Bimal Sinha Sarani, Opposite Dada Bhai Hotel',
  addressLine2: 'Ward 12, Hakim Para, Siliguri, West Bengal – 734001',
  fullAddress:
    '12, Bimal Sinha Sarani, Opposite Dada Bhai Hotel, Ward 12, Hakim Para, Siliguri, West Bengal – 734001',
  primaryPhone: '+91 98320 52895',
  secondaryPhone: '+91 94740 97300',
  whatsappDigits: '919832052895',
  hours: 'Online Store Open 24×7 · Siliguri Showroom: 10:30 AM – 8:30 PM',
  googleRating: '4.3★',
  googleReviewsCount: '130+',
  justdialRating: '4.2★',
  instagramHandle: '@technocomputechsiliguri',
  instagramUrl: 'https://instagram.com/technocomputechsiliguri',
  youtubeHandle: 'Techno Computech Siliguri',
  youtubeUrl: 'https://youtube.com/@technocomputechsiliguri',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Techno+Computech+12+Bimal+Sinha+Sarani+Hakim+Para+Siliguri+734001',
  email: 'sales@technocomputech.in',
  gstRegistered: true,
};

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function getSavingsPercent(mrp: number, price: number): number {
  if (mrp <= 0) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

export function getMonthlyEmi(amount: number, months = 12): number {
  return Math.round(amount / months);
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function checkPinCodeDelivery(pinInput: string): {
  valid: boolean;
  cityLabel: string;
  eta: string;
  insuredDelivery: boolean;
  sameDaySiliguri: boolean;
  courierNote: string;
} {
  const pin = pinInput.trim();
  if (!/^\d{6}$/.test(pin)) {
    return {
      valid: false,
      cityLabel: 'Invalid PIN Code',
      eta: 'Enter a valid 6-digit Indian PIN code',
      insuredDelivery: false,
      sameDaySiliguri: false,
      courierNote: '',
    };
  }

  if (pin.startsWith('734')) {
    return {
      valid: true,
      cityLabel: 'Siliguri & North Bengal',
      eta: 'Same-day express delivery or free Hakim Para showroom pickup',
      insuredDelivery: true,
      sameDaySiliguri: true,
      courierNote: 'Free local dispatch or walk-in pickup at our Hakim Para showroom.',
    };
  }

  const metroMap: Array<{ prefix: string; label: string; eta: string }> = [
    { prefix: '700', label: 'Kolkata Metro Hub', eta: '2–3 days insured air delivery' },
    { prefix: '781', label: 'Guwahati / Assam Hub', eta: '2–3 days insured air delivery' },
    { prefix: '110', label: 'Delhi NCR Metro Hub', eta: '3–4 days insured air delivery' },
    { prefix: '560', label: 'Bengaluru Tech Corridor', eta: '3–5 days insured air delivery' },
    { prefix: '400', label: 'Mumbai Metro Hub', eta: '3–5 days insured air delivery' },
    { prefix: '500', label: 'Hyderabad Metro Hub', eta: '3–5 days insured air delivery' },
    { prefix: '600', label: 'Chennai Metro Hub', eta: '4–5 days insured air delivery' },
    { prefix: '411', label: 'Pune Metro Hub', eta: '3–5 days insured air delivery' },
  ];

  const matched = metroMap.find((m) => pin.startsWith(m.prefix));
  if (matched) {
    return {
      valid: true,
      cityLabel: matched.label,
      eta: matched.eta,
      insuredDelivery: true,
      sameDaySiliguri: false,
      courierNote:
        'Shipped via Bluedart / Delhivery Air Insured with pre-dispatch video verification.',
    };
  }

  return {
    valid: true,
    cityLabel: `India PIN ${pin}`,
    eta: '3–6 business days insured courier',
    insuredDelivery: true,
    sameDaySiliguri: false,
    courierNote:
      'Insured pan-India express shipping via UPI, Cards, EMI, or NetBanking with GST invoice.',
  };
}

export const TECHNO_CATALOG: Product[] = [
  {
    id: 'tc-x1c-g10',
    slug: 'lenovo-thinkpad-x1-carbon-gen-10',
    sku: 'TC-X1C10-014',
    name: 'Lenovo ThinkPad X1 Carbon Gen 10',
    shortName: 'ThinkPad X1 Carbon',
    brand: 'Lenovo',
    category: 'Business Ultrabooks',
    screenSizeGroup: '14"',
    visualType: 'thinkpad-x1',
    imageUrl: PHOTOS.thinkpadBlack,
    galleryImages: {
      front: PHOTOS.thinkpadBlack,
      profile: PHOTOS.angledChassis,
      deck: PHOTOS.backlitKeyboard,
      thermal: PHOTOS.thermalBench,
    },
    mrp: 168900,
    technoPrice: 58500,
    conditionGrade: 'Showroom Display',
    originNote: 'Singapore Corporate Demo Unit · Zero Field Usage',
    processor: 'Intel Core i7-1265U vPro (10-Core, up to 4.8GHz)',
    processorTier: 'i7',
    processorGen: '12th Gen',
    cpuBenchmarkTier: 'Executive & Full-Stack Dev',
    ramIncluded: '16GB LPDDR5-5200',
    ramGb: 16,
    ramUpgradable: false,
    ramUpgrades: [
      { id: 'ram-16', label: '16GB LPDDR5 Included', specValue: '16GB LPDDR5-5200', priceDelta: 0 },
    ],
    ssdIncluded: '512GB Gen4 NVMe',
    ssdGb: 512,
    ssdUpgradable: true,
    ssdUpgrades: [
      { id: 'ssd-512', label: '512GB Gen4 NVMe Included', specValue: '512GB Gen4 NVMe', priceDelta: 0 },
      { id: 'ssd-1tb', label: 'Upgrade to 1TB Gen4 NVMe', specValue: '1TB Gen4 NVMe', priceDelta: 3500 },
    ],
    display: '14" WUXGA (1920×1200) IPS Anti-Glare 400nits 100% sRGB',
    graphics: 'Intel Iris Xe Graphics (96 EU)',
    weight: '1.12 kg Carbon Fiber',
    ports: '2× Thunderbolt 4, 2× USB-A 3.2, HDMI 2.0b, Audio Jack',
    os: 'Windows 11 Pro (OEM Digital License)',
    recommendedUseCase: 'Best Portability & Executive Coding',
    useCaseTags: ['Executive Ultrabooks', 'Coding & Engineering', 'Best Value'],
    readyForDispatch: true,
    stockCount: 4,
    featured: true,
    diagnostics: {
      batteryHealthPct: 98,
      chargeCycles: 12,
      ssdHealthPct: 100,
      displayCheck: 'Zero Dead Pixels · 400 nits uniform',
      motherboardStatus: '100% Unopened / Factory Seal Intact',
      adapterStatus: 'Original 65W Lenovo USB-C OEM Adapter',
      thermalPeakC: 71,
      cosmeticGrade: 'Mint 9.9/10',
      serialPrefix: 'PF3X1C10',
    },
    boxContents: [
      'Lenovo ThinkPad X1 Carbon Gen 10',
      'Original 65W Lenovo Type-C Power Adapter',
      'Signed 40-Point Hardware Check Sheet',
      '6-Month Store Warranty Certificate',
    ],
    highlights: [
      '1.12 kg aerospace carbon-weave chassis with zero keyboard shine',
      'Only 12 battery charge cycles verified in Lenovo Vantage diagnostics',
      'Save ₹1,10,400 compared to brand-new Indian enterprise MRP',
    ],
  },
  {
    id: 'tc-mba-m2',
    slug: 'apple-macbook-air-m2-13',
    sku: 'TC-MBA-M2-022',
    name: 'Apple MacBook Air 13.6" M2 (Midnight)',
    shortName: 'MacBook Air M2',
    brand: 'Apple',
    category: 'Apple MacBooks',
    screenSizeGroup: '13"',
    visualType: 'macbook-air',
    imageUrl: PHOTOS.macbookAirDark,
    galleryImages: {
      front: PHOTOS.macbookAirDark,
      profile: PHOTOS.angledChassis,
      deck: PHOTOS.backlitKeyboard,
      thermal: PHOTOS.macbookProDark,
    },
    mrp: 114900,
    technoPrice: 69900,
    conditionGrade: 'Showroom Display',
    originNote: 'Apple Authorised Retail Display Unit · Zero Repairs',
    processor: 'Apple M2 Chip (8-Core CPU, 8-Core GPU, 16-Core Neural Engine)',
    processorTier: 'Apple M',
    processorGen: 'Apple M2',
    cpuBenchmarkTier: 'Silent Efficiency & Creative',
    ramIncluded: '8GB Unified Memory',
    ramGb: 8,
    ramUpgradable: false,
    ramUpgrades: [
      { id: 'ram-8', label: '8GB Unified Included', specValue: '8GB Unified Memory', priceDelta: 0 },
    ],
    ssdIncluded: '256GB Apple NVMe',
    ssdGb: 256,
    ssdUpgradable: false,
    ssdUpgrades: [
      { id: 'ssd-256', label: '256GB Apple SSD Included', specValue: '256GB Apple NVMe', priceDelta: 0 },
    ],
    display: '13.6" Liquid Retina (2560×1664) 500nits P3 True Tone',
    graphics: '8-Core Apple GPU (ProRes Hardware Engine)',
    weight: '1.24 kg Unibody Aluminum',
    ports: 'MagSafe 3, 2× Thunderbolt / USB 4, 3.5mm High-Impedance',
    os: 'macOS Sequoia Ready (Clean Apple ID Unlocked)',
    recommendedUseCase: 'Best Battery & Studio Portability',
    useCaseTags: ['Apple MacBooks', 'Coding & Engineering'],
    readyForDispatch: true,
    stockCount: 3,
    featured: true,
    diagnostics: {
      batteryHealthPct: 99,
      chargeCycles: 9,
      ssdHealthPct: 100,
      displayCheck: 'Zero Dead Pixels · TrueTone Verified',
      motherboardStatus: '100% Untouched · Zero MDM / iCloud Lock',
      adapterStatus: 'Original Apple 30W USB-C + MagSafe 3 Cable',
      thermalPeakC: 64,
      cosmeticGrade: 'Mint 9.9/10',
      serialPrefix: 'C02MBA22',
    },
    boxContents: [
      'MacBook Air M2 Midnight Unit',
      'Original Apple MagSafe 3 Braided Cable & 30W Adapter',
      '40-Point Apple Diagnostics & MDM-Free Sheet',
      '6-Month Store Warranty Card',
    ],
    highlights: [
      '9 battery cycles with 99% Apple maximum capacity',
      '100% MDM-free & iCloud clean — verify live on WhatsApp video',
      'Fanless 15+ hour real-world battery backup for college & travel',
    ],
  },
  {
    id: 'tc-xps-9315',
    slug: 'dell-xps-13-9315-sky',
    sku: 'TC-XPS9315-019',
    name: 'Dell XPS 13 9315 (CNC Sky Blue)',
    shortName: 'Dell XPS 13',
    brand: 'Dell',
    category: 'Business Ultrabooks',
    screenSizeGroup: '13"',
    visualType: 'xps',
    imageUrl: PHOTOS.sleekLaptopBench,
    galleryImages: {
      front: PHOTOS.sleekLaptopBench,
      profile: PHOTOS.angledChassis,
      deck: PHOTOS.backlitKeyboard,
      thermal: PHOTOS.thermalBench,
    },
    mrp: 149990,
    technoPrice: 54000,
    conditionGrade: 'Showroom Display',
    originNote: 'Dubai Retail Flagship Display · Mint Chassis',
    processor: 'Intel Core i7-1250U (12th Gen, 10 Cores, 4.7GHz)',
    processorTier: 'i7',
    processorGen: '12th Gen',
    cpuBenchmarkTier: 'Ultra-Thin Design & Dev',
    ramIncluded: '16GB LPDDR5-5200',
    ramGb: 16,
    ramUpgradable: false,
    ramUpgrades: [
      { id: 'ram-16', label: '16GB LPDDR5 Included', specValue: '16GB LPDDR5-5200', priceDelta: 0 },
    ],
    ssdIncluded: '512GB NVMe',
    ssdGb: 512,
    ssdUpgradable: false,
    ssdUpgrades: [
      { id: 'ssd-512', label: '512GB NVMe Included', specValue: '512GB NVMe', priceDelta: 0 },
    ],
    display: '13.4" FHD+ (1920×1200) InfinityEdge 500nits',
    graphics: 'Intel Iris Xe Graphics',
    weight: '1.17 kg Machined Aluminum',
    ports: '2× Thunderbolt 4 (USB-C to A & Audio Dongles Included)',
    os: 'Windows 11 Home / Pro',
    recommendedUseCase: 'Best Ultra-Compact Flagship',
    useCaseTags: ['Executive Ultrabooks'],
    readyForDispatch: true,
    stockCount: 2,
    featured: true,
    diagnostics: {
      batteryHealthPct: 97,
      chargeCycles: 16,
      ssdHealthPct: 100,
      displayCheck: 'InfinityEdge Zero Bleed · 500nits',
      motherboardStatus: '100% Unopened · Factory Sealed',
      adapterStatus: 'Original Dell 45W Type-C + Dongles',
      thermalPeakC: 74,
      cosmeticGrade: 'Mint 9.9/10',
      serialPrefix: 'DX9315SK',
    },
    boxContents: [
      'Dell XPS 13 9315 Unit',
      'Original Dell 45W Type-C Charger + USB-C to USB-A Adapter',
      '40-Point Hardware Check Certificate',
      '6-Month Techno Store Warranty',
    ],
    highlights: [
      'Razor-thin 13.9mm machined CNC aluminum flagship',
      '500-nit InfinityEdge anti-reflective display with zero bezel bloat',
      'Saves ₹95,990 against Indian retail MRP',
    ],
  },
  {
    id: 'tc-lat-7430',
    slug: 'dell-latitude-7430-i7-12th',
    sku: 'TC-LAT7430-008',
    name: 'Dell Latitude 7430 Business Ultrabook',
    shortName: 'Dell Latitude 7430',
    brand: 'Dell',
    category: 'Business Ultrabooks',
    screenSizeGroup: '14"',
    visualType: 'latitude',
    imageUrl: PHOTOS.darkUltrabook,
    galleryImages: {
      front: PHOTOS.darkUltrabook,
      profile: PHOTOS.angledChassis,
      deck: PHOTOS.codingDeckDark,
      thermal: PHOTOS.thermalBench,
    },
    mrp: 138000,
    technoPrice: 41900,
    conditionGrade: 'Showroom Display',
    originNote: 'UK Enterprise Leasing Demo · Lightly Unboxed',
    processor: 'Intel Core i7-1265U (12th Gen, 10 Cores, 12 Threads)',
    processorTier: 'i7',
    processorGen: '12th Gen',
    cpuBenchmarkTier: 'High-Speed Coding & Multitasking',
    ramIncluded: '16GB DDR4-3200',
    ramGb: 16,
    ramUpgradable: true,
    ramUpgrades: [
      { id: 'ram-16', label: '16GB DDR4 Included', specValue: '16GB DDR4-3200', priceDelta: 0 },
      { id: 'ram-32', label: 'Upgrade to 32GB +₹3,800', specValue: '32GB DDR4-3200', priceDelta: 3800 },
    ],
    ssdIncluded: '512GB PCIe NVMe',
    ssdGb: 512,
    ssdUpgradable: true,
    ssdUpgrades: [
      { id: 'ssd-512', label: '512GB NVMe Included', specValue: '512GB PCIe NVMe', priceDelta: 0 },
      { id: 'ssd-1tb', label: 'Upgrade to 1TB +₹3,500', specValue: '1TB Gen4 NVMe', priceDelta: 3500 },
    ],
    display: '14" FHD (1920×1080) ComfortView Plus IPS Anti-Glare',
    graphics: 'Intel Iris Xe Graphics',
    weight: '1.22 kg Brushed Carbon/Alu',
    ports: '2× Thunderbolt 4, USB-A 3.2, HDMI 2.0, MicroSD, Audio',
    os: 'Windows 11 Pro (Activated)',
    recommendedUseCase: 'Best Value i7 12th Gen',
    useCaseTags: ['Executive Ultrabooks', 'Coding & Engineering', 'Under ₹45,000', 'Best Value'],
    readyForDispatch: true,
    stockCount: 7,
    featured: true,
    diagnostics: {
      batteryHealthPct: 97,
      chargeCycles: 18,
      ssdHealthPct: 100,
      displayCheck: 'Zero Dead Pixels · Anti-glare spotless',
      motherboardStatus: '100% Unopened / Zero Solder Work',
      adapterStatus: 'Original Dell 65W Type-C Adapter',
      thermalPeakC: 73,
      cosmeticGrade: 'Mint 9.8/10',
      serialPrefix: 'DL7430IN',
    },
    boxContents: [
      'Dell Latitude 7430 Unit',
      'Original Dell 65W ExpressCharge USB-C Adapter',
      '40-Point Hardware Check Certificate',
      '6-Month Store Warranty Slip',
    ],
    highlights: [
      '12th Gen i7 + 16GB RAM at 70% below Dell corporate list price',
      'ExpressCharge 0–80% in 40 mins with original Dell Type-C brick',
      'Upgradeable to 32GB RAM & 1TB Gen4 SSD before dispatch',
    ],
  },
  {
    id: 'tc-hp-840-g9',
    slug: 'hp-elitebook-840-g9',
    sku: 'TC-EB840G9-031',
    name: 'HP EliteBook 840 G9 (CNC Aluminum)',
    shortName: 'HP EliteBook 840 G9',
    brand: 'HP',
    category: 'Business Ultrabooks',
    screenSizeGroup: '14"',
    visualType: 'elitebook',
    imageUrl: PHOTOS.silverLaptopStudio,
    galleryImages: {
      front: PHOTOS.silverLaptopStudio,
      profile: PHOTOS.angledChassis,
      deck: PHOTOS.backlitKeyboard,
      thermal: PHOTOS.thermalBench,
    },
    mrp: 132000,
    technoPrice: 43500,
    conditionGrade: 'Showroom Display',
    originNote: 'US Showroom Floor Demo · Zero Field Travel',
    processor: 'Intel Core i5-1245U vPro (12th Gen, 10 Cores)',
    processorTier: 'i5',
    processorGen: '12th Gen',
    cpuBenchmarkTier: 'Corporate & Developer Daily',
    ramIncluded: '16GB DDR5-4800',
    ramGb: 16,
    ramUpgradable: true,
    ramUpgrades: [
      { id: 'ram-16', label: '16GB DDR5 Included', specValue: '16GB DDR5-4800', priceDelta: 0 },
      { id: 'ram-32', label: 'Upgrade to 32GB +₹4,400', specValue: '32GB DDR5-4800', priceDelta: 4400 },
    ],
    ssdIncluded: '512GB Gen4 NVMe',
    ssdGb: 512,
    ssdUpgradable: true,
    ssdUpgrades: [
      { id: 'ssd-512', label: '512GB NVMe Included', specValue: '512GB Gen4 NVMe', priceDelta: 0 },
      { id: 'ssd-1tb', label: 'Upgrade to 1TB +₹3,500', specValue: '1TB Gen4 NVMe', priceDelta: 3500 },
    ],
    display: '14" WUXGA (1920×1200) 16:10 IPS 400nits',
    graphics: 'Intel Iris Xe Graphics',
    weight: '1.36 kg CNC Aluminum',
    ports: '2× Thunderbolt 4, 2× USB-A, HDMI 2.0, Audio',
    os: 'Windows 11 Pro',
    recommendedUseCase: 'Best 16:10 Display & DDR5 Value',
    useCaseTags: ['Executive Ultrabooks', 'Coding & Engineering', 'Under ₹45,000'],
    readyForDispatch: true,
    stockCount: 5,
    featured: true,
    diagnostics: {
      batteryHealthPct: 98,
      chargeCycles: 14,
      ssdHealthPct: 100,
      displayCheck: 'Zero Dead Pixels · 16:10 Bright Panel',
      motherboardStatus: '100% Unopened / Factory Thermal Paste',
      adapterStatus: 'Original HP 65W USB-C Adapter',
      thermalPeakC: 70,
      cosmeticGrade: 'Mint 9.9/10',
      serialPrefix: 'HP840G9S',
    },
    boxContents: [
      'HP EliteBook 840 G9 Laptop',
      'Original HP 65W USB-C Adapter',
      '40-Point Diagnostic Printout',
      '6-Month Techno Store Warranty',
    ],
    highlights: [
      'Dual-slot upgradable DDR5 RAM (rare in modern 14" ultrabooks)',
      '5MP Auto-Frame IR webcam + Bang & Olufsen top-firing audio',
      'Tall 16:10 1920×1200 display ideal for coding & spreadsheets',
    ],
  },
  {
    id: 'tc-t14-g3',
    slug: 'lenovo-thinkpad-t14-gen-3',
    sku: 'TC-T14G3-017',
    name: 'Lenovo ThinkPad T14 Gen 3 (Business Workhorse)',
    shortName: 'ThinkPad T14 Gen 3',
    brand: 'Lenovo',
    category: 'Student & Coding',
    screenSizeGroup: '14"',
    visualType: 'thinkpad-t14',
    imageUrl: PHOTOS.codingDeckDark,
    galleryImages: {
      front: PHOTOS.codingDeckDark,
      profile: PHOTOS.thinkpadBlack,
      deck: PHOTOS.backlitKeyboard,
      thermal: PHOTOS.thermalBench,
    },
    mrp: 118500,
    technoPrice: 38900,
    conditionGrade: 'Showroom Display',
    originNote: 'European Corporate Demo Pool · Mint Keyboard',
    processor: 'Intel Core i5-1245U (12th Gen, 10 Cores, up to 4.4GHz)',
    processorTier: 'i5',
    processorGen: '12th Gen',
    cpuBenchmarkTier: 'Coding, Linux & Full-Stack',
    ramIncluded: '16GB DDR4-3200',
    ramGb: 16,
    ramUpgradable: true,
    ramUpgrades: [
      { id: 'ram-16', label: '16GB DDR4 Included', specValue: '16GB DDR4-3200', priceDelta: 0 },
      { id: 'ram-32', label: 'Upgrade to 32GB +₹3,800', specValue: '32GB DDR4-3200', priceDelta: 3800 },
    ],
    ssdIncluded: '512GB Gen4 NVMe',
    ssdGb: 512,
    ssdUpgradable: true,
    ssdUpgrades: [
      { id: 'ssd-512', label: '512GB NVMe Included', specValue: '512GB Gen4 NVMe', priceDelta: 0 },
      { id: 'ssd-1tb', label: 'Upgrade to 1TB +₹3,500', specValue: '1TB Gen4 NVMe', priceDelta: 3500 },
    ],
    display: '14" WUXGA (1920×1200) IPS Anti-Glare',
    graphics: 'Intel Iris Xe Graphics',
    weight: '1.32 kg MIL-STD-810H',
    ports: '2× Thunderbolt 4, 2× USB-A, RJ-45 Ethernet, HDMI 2.0b',
    os: 'Windows 11 Pro / Ubuntu Certified',
    recommendedUseCase: 'Best for Coding & Engineering Students',
    useCaseTags: ['Coding & Engineering', 'Executive Ultrabooks', 'Under ₹45,000', 'Best Value'],
    readyForDispatch: true,
    stockCount: 9,
    featured: true,
    diagnostics: {
      batteryHealthPct: 96,
      chargeCycles: 22,
      ssdHealthPct: 100,
      displayCheck: 'Zero Dead Pixels · Matte Anti-Glare',
      motherboardStatus: '100% Unopened / Factory Seal Intact',
      adapterStatus: 'Original Lenovo 65W Type-C Adapter',
      thermalPeakC: 72,
      cosmeticGrade: 'Mint 9.8/10',
      serialPrefix: 'PF4T14G3',
    },
    boxContents: [
      'Lenovo ThinkPad T14 Gen 3',
      'Original 65W Lenovo USB-C Adapter',
      '40-Point Hardware Health Certificate',
      '6-Month Techno Store Warranty',
    ],
    highlights: [
      'Full-size RJ-45 LAN + dual Thunderbolt 4 + spill-resistant keyboard',
      'Top choice for B.Tech CSE students, DevOps & Linux dual-boot',
      '9 matching units ready for immediate dispatch or team orders',
    ],
  },
  {
    id: 'tc-mbp-14-m1p',
    slug: 'apple-macbook-pro-14-m1-pro',
    sku: 'TC-MBP14-M1P-06',
    name: 'Apple MacBook Pro 14" M1 Pro (16GB / 512GB)',
    shortName: 'MacBook Pro 14 M1 Pro',
    brand: 'Apple',
    category: 'Creator & Workstation',
    screenSizeGroup: '14"',
    visualType: 'macbook-pro',
    imageUrl: PHOTOS.macbookProDark,
    galleryImages: {
      front: PHOTOS.macbookProDark,
      profile: PHOTOS.macbookAirDark,
      deck: PHOTOS.backlitKeyboard,
      thermal: PHOTOS.thermalBench,
    },
    mrp: 194900,
    technoPrice: 89500,
    conditionGrade: 'Showroom Display',
    originNote: 'Creative Studio Showcase Unit · Zero Repairs',
    processor: 'Apple M1 Pro (8-Core CPU, 14-Core GPU, 200GB/s Bandwidth)',
    processorTier: 'Apple M',
    processorGen: 'Apple M1 Pro',
    cpuBenchmarkTier: '4K DaVinci, Xcode & Docker',
    ramIncluded: '16GB Unified Memory',
    ramGb: 16,
    ramUpgradable: false,
    ramUpgrades: [
      { id: 'ram-16', label: '16GB Unified Included', specValue: '16GB Unified Memory', priceDelta: 0 },
    ],
    ssdIncluded: '512GB Ultra-Fast NVMe',
    ssdGb: 512,
    ssdUpgradable: false,
    ssdUpgrades: [
      { id: 'ssd-512', label: '512GB Apple SSD Included', specValue: '512GB Ultra-Fast NVMe', priceDelta: 0 },
    ],
    display: '14.2" Liquid Retina XDR Mini-LED 120Hz (1600 nits peak)',
    graphics: '14-Core Apple Pro GPU',
    weight: '1.60 kg Space Gray Aluminum',
    ports: 'MagSafe 3, 3× Thunderbolt 4, HDMI, SDXC Slot, Audio',
    os: 'macOS Sequoia (Clean Unlocked)',
    recommendedUseCase: 'Best for 4K Video Editing & Pro Creators',
    useCaseTags: ['Apple MacBooks', 'Creator & Workstation'],
    readyForDispatch: true,
    stockCount: 2,
    featured: true,
    diagnostics: {
      batteryHealthPct: 95,
      chargeCycles: 28,
      ssdHealthPct: 100,
      displayCheck: 'Mini-LED XDR 120Hz · Zero Blooming Defects',
      motherboardStatus: '100% Untouched · Zero MDM',
      adapterStatus: 'Original Apple 67W Adapter + MagSafe 3',
      thermalPeakC: 69,
      cosmeticGrade: 'Mint 9.8/10',
      serialPrefix: 'C02MBP14',
    },
    boxContents: [
      'MacBook Pro 14" M1 Pro Space Gray',
      'Original Apple 67W USB-C Power Brick & MagSafe 3 Cable',
      '40-Point Hardware Check Certificate',
      '6-Month Techno Store Warranty',
    ],
    highlights: [
      '120Hz Mini-LED XDR studio-grade reference display',
      'Built-in SDXC UHS-II reader + HDMI + 3× Thunderbolt 4',
      'Outperforms brand-new ₹1.2L thin-and-light laptops in 4K rendering',
    ],
  },
  {
    id: 'tc-hp-zbook-firefly',
    slug: 'hp-zbook-firefly-14-g9-workstation',
    sku: 'TC-ZB14G9-011',
    name: 'HP ZBook Firefly 14 G9 Mobile Workstation',
    shortName: 'HP ZBook Firefly 14',
    brand: 'HP',
    category: 'Creator & Workstation',
    screenSizeGroup: '14"',
    visualType: 'zbook',
    imageUrl: PHOTOS.workstationStudio,
    galleryImages: {
      front: PHOTOS.workstationStudio,
      profile: PHOTOS.angledChassis,
      deck: PHOTOS.backlitKeyboard,
      thermal: PHOTOS.thermalBench,
    },
    mrp: 164000,
    technoPrice: 56900,
    conditionGrade: 'Showroom Display',
    originNote: 'CAD Engineering Showroom Demo · ISV Certified',
    processor: 'Intel Core i7-1265U vPro + NVIDIA T550 4GB GDDR6',
    processorTier: 'i7',
    processorGen: '12th Gen',
    cpuBenchmarkTier: 'AutoCAD, Premiere & 3D Modeling',
    ramIncluded: '16GB DDR5-4800',
    ramGb: 16,
    ramUpgradable: true,
    ramUpgrades: [
      { id: 'ram-16', label: '16GB DDR5 Included', specValue: '16GB DDR5-4800', priceDelta: 0 },
      { id: 'ram-32', label: 'Upgrade to 32GB +₹4,400', specValue: '32GB DDR5-4800', priceDelta: 4400 },
    ],
    ssdIncluded: '512GB Gen4 NVMe',
    ssdGb: 512,
    ssdUpgradable: true,
    ssdUpgrades: [
      { id: 'ssd-512', label: '512GB NVMe Included', specValue: '512GB Gen4 NVMe', priceDelta: 0 },
      { id: 'ssd-1tb', label: 'Upgrade to 1TB +₹3,500', specValue: '1TB Gen4 NVMe', priceDelta: 3500 },
    ],
    display: '14" WUXGA (1920×1200) DreamColor-Class 100% sRGB',
    graphics: 'NVIDIA T550 4GB GDDR6 Dedicated Workstation GPU',
    weight: '1.47 kg CNC Magnesium-Alu',
    ports: '2× Thunderbolt 4, 2× USB-A 3.2, HDMI 2.0b, SmartCard',
    os: 'Windows 11 Pro for Workstations',
    recommendedUseCase: 'Best Dedicated GPU Windows Workstation',
    useCaseTags: ['Creator & Workstation', 'Executive Ultrabooks'],
    readyForDispatch: true,
    stockCount: 3,
    featured: false,
    diagnostics: {
      batteryHealthPct: 97,
      chargeCycles: 15,
      ssdHealthPct: 100,
      displayCheck: '100% sRGB Color Calibrated · Zero Dead Pixels',
      motherboardStatus: '100% Unopened / Dual-Fan Clean',
      adapterStatus: 'Original HP 65W / 90W Slim USB-C Adapter',
      thermalPeakC: 76,
      cosmeticGrade: 'Mint 9.9/10',
      serialPrefix: 'HPZB14G9',
    },
    boxContents: [
      'HP ZBook Firefly 14 G9 Workstation',
      'Original HP USB-C Workstation Adapter',
      '40-Point Thermal & GPU Stress Report',
      '6-Month Techno Store Warranty',
    ],
    highlights: [
      'Dedicated 4GB NVIDIA T550 GPU inside a 1.47 kg ultrabook frame',
      'ISV-certified for AutoCAD, SolidWorks, Blender & Premiere Pro',
      'DDR5 RAM upgradable up to 64GB',
    ],
  },
  {
    id: 'tc-zenbook-14-oled',
    slug: 'asus-zenbook-14-oled-ryzen-7',
    sku: 'TC-ZB14OLED-027',
    name: 'Asus Zenbook 14 OLED (Ryzen 7 7730U)',
    shortName: 'Zenbook 14 OLED',
    brand: 'Asus',
    category: 'Creator & Workstation',
    screenSizeGroup: '14"',
    visualType: 'zenbook',
    imageUrl: PHOTOS.zenbookDark,
    galleryImages: {
      front: PHOTOS.zenbookDark,
      profile: PHOTOS.angledChassis,
      deck: PHOTOS.backlitKeyboard,
      thermal: PHOTOS.thermalBench,
    },
    mrp: 104990,
    technoPrice: 44900,
    conditionGrade: 'Showroom Display',
    originNote: 'Retail Showcase Display Unit · Zero Burn-in',
    processor: 'AMD Ryzen 7 7730U (8 Cores, 16 Threads, up to 4.5GHz)',
    processorTier: 'Ryzen',
    processorGen: 'Ryzen 7000',
    cpuBenchmarkTier: 'Color-Accurate Design & Coding',
    ramIncluded: '16GB LPDDR4X',
    ramGb: 16,
    ramUpgradable: false,
    ramUpgrades: [
      { id: 'ram-16', label: '16GB Included', specValue: '16GB LPDDR4X', priceDelta: 0 },
    ],
    ssdIncluded: '512GB PCIe 4.0 NVMe',
    ssdGb: 512,
    ssdUpgradable: true,
    ssdUpgrades: [
      { id: 'ssd-512', label: '512GB NVMe Included', specValue: '512GB PCIe 4.0 NVMe', priceDelta: 0 },
      { id: 'ssd-1tb', label: 'Upgrade to 1TB +₹3,500', specValue: '1TB Gen4 NVMe', priceDelta: 3500 },
    ],
    display: '14" 2.8K (2880×1800) 90Hz Pantone Validated OLED HDR',
    graphics: 'AMD Radeon 8-Core Integrated Graphics',
    weight: '1.35 kg Jade Black Aluminum',
    ports: '2× USB-C 3.2 Gen 2, USB-A 3.2, HDMI 2.1, MicroSD',
    os: 'Windows 11 Home (Activated)',
    recommendedUseCase: 'Best OLED Display Under ₹45,000',
    useCaseTags: ['Creator & Workstation', 'Coding & Engineering', 'Under ₹45,000'],
    readyForDispatch: true,
    stockCount: 3,
    featured: true,
    diagnostics: {
      batteryHealthPct: 99,
      chargeCycles: 8,
      ssdHealthPct: 100,
      displayCheck: '2.8K 90Hz OLED · Zero Burn-in / Uniformity Pass',
      motherboardStatus: '100% Unopened · Factory Seal',
      adapterStatus: 'Original Asus 65W Type-C Adapter',
      thermalPeakC: 71,
      cosmeticGrade: 'Mint 9.9/10',
      serialPrefix: 'ASZB14OL',
    },
    boxContents: [
      'Asus Zenbook 14 OLED Unit',
      'Original Asus 65W USB-C Charger',
      '40-Point OLED & Thermal Check Sheet',
      '6-Month Techno Store Warranty',
    ],
    highlights: [
      '2.8K 90Hz Pantone-validated OLED display with 100% DCI-P3',
      '8-Core / 16-Thread Ryzen 7 handles heavy builds & Figma effortlessly',
      'Only 8 charge cycles — virtually untouched retail showcase machine',
    ],
  },
  {
    id: 'tc-lat-5420-budget',
    slug: 'dell-latitude-5420-i5-11th-student',
    sku: 'TC-LAT5420-041',
    name: 'Dell Latitude 5420 (Student & Coding Edition)',
    shortName: 'Dell Latitude 5420',
    brand: 'Dell',
    category: 'Student & Coding',
    screenSizeGroup: '14"',
    visualType: 'latitude',
    imageUrl: PHOTOS.angledChassis,
    galleryImages: {
      front: PHOTOS.angledChassis,
      profile: PHOTOS.darkUltrabook,
      deck: PHOTOS.backlitKeyboard,
      thermal: PHOTOS.thermalBench,
    },
    mrp: 96000,
    technoPrice: 24500,
    conditionGrade: 'Showroom Display',
    originNote: 'Corporate Conference Display Unit · Mint Matte Finish',
    processor: 'Intel Core i5-1145G7 (11th Gen, 4 Cores / 8 Threads, 4.4GHz)',
    processorTier: 'i5',
    processorGen: '11th Gen',
    cpuBenchmarkTier: 'Best Under ₹25,000 Coding',
    ramIncluded: '16GB DDR4-3200',
    ramGb: 16,
    ramUpgradable: true,
    ramUpgrades: [
      { id: 'ram-16', label: '16GB DDR4 Included', specValue: '16GB DDR4-3200', priceDelta: 0 },
      { id: 'ram-32', label: 'Upgrade to 32GB +₹3,800', specValue: '32GB DDR4-3200', priceDelta: 3800 },
    ],
    ssdIncluded: '256GB NVMe',
    ssdGb: 256,
    ssdUpgradable: true,
    ssdUpgrades: [
      { id: 'ssd-256', label: '256GB NVMe Included', specValue: '256GB NVMe', priceDelta: 0 },
      { id: 'ssd-512', label: 'Upgrade to 512GB +₹2,200', specValue: '512GB NVMe', priceDelta: 2200 },
      { id: 'ssd-1tb', label: 'Upgrade to 1TB +₹4,500', specValue: '1TB Gen4 NVMe', priceDelta: 4500 },
    ],
    display: '14" FHD (1920×1080) IPS Anti-Glare',
    graphics: 'Intel Iris Xe Graphics',
    weight: '1.37 kg Bio-Composite',
    ports: '2× Thunderbolt 4, 2× USB-A, HDMI 2.0, RJ-45, MicroSD',
    os: 'Windows 11 Pro',
    recommendedUseCase: 'Best Laptop Under ₹25,000',
    useCaseTags: ['Under ₹25,000', 'Under ₹45,000', 'Coding & Engineering', 'Best Value'],
    readyForDispatch: true,
    stockCount: 11,
    featured: false,
    diagnostics: {
      batteryHealthPct: 95,
      chargeCycles: 27,
      ssdHealthPct: 100,
      displayCheck: 'FHD IPS Spotless · Zero Backlight Bleed',
      motherboardStatus: '100% Unopened / Original Dell Board',
      adapterStatus: 'Original Dell 65W Type-C Adapter',
      thermalPeakC: 72,
      cosmeticGrade: 'Mint 9.7/10',
      serialPrefix: 'DL5420ST',
    },
    boxContents: [
      'Dell Latitude 5420 Laptop',
      'Original Dell 65W USB-C Adapter',
      '40-Point Hardware Check Report',
      '6-Month Techno Store Warranty',
    ],
    highlights: [
      'Beats every brand-new ₹45,000 plastic laptop in build & speed',
      'Thunderbolt 4 + 16GB RAM + Backlit Keyboard under ₹25,000',
      'Ready for immediate Siliguri pickup or insured pan-India delivery',
    ],
  },
  {
    id: 'tc-tp-l14-g3',
    slug: 'lenovo-thinkpad-l14-gen-3-ryzen-5',
    sku: 'TC-TPL14G3-029',
    name: 'Lenovo ThinkPad L14 Gen 3 (Ryzen 5 Pro)',
    shortName: 'ThinkPad L14 Gen 3',
    brand: 'Lenovo',
    category: 'Student & Coding',
    screenSizeGroup: '14"',
    visualType: 'thinkpad-t14',
    imageUrl: PHOTOS.backlitKeyboard,
    galleryImages: {
      front: PHOTOS.backlitKeyboard,
      profile: PHOTOS.thinkpadBlack,
      deck: PHOTOS.codingDeckDark,
      thermal: PHOTOS.thermalBench,
    },
    mrp: 98000,
    technoPrice: 29500,
    conditionGrade: 'Showroom Display',
    originNote: 'Showroom Briefing Unit · Virtually Unused',
    processor: 'AMD Ryzen 5 Pro 5675U (6 Cores / 12 Threads, 4.3GHz)',
    processorTier: 'Ryzen',
    processorGen: 'Ryzen 5000',
    cpuBenchmarkTier: 'Best Value Under ₹30,000',
    ramIncluded: '16GB DDR4-3200',
    ramGb: 16,
    ramUpgradable: true,
    ramUpgrades: [
      { id: 'ram-16', label: '16GB DDR4 Included', specValue: '16GB DDR4-3200', priceDelta: 0 },
      { id: 'ram-32', label: 'Upgrade to 32GB +₹3,800', specValue: '32GB DDR4-3200', priceDelta: 3800 },
    ],
    ssdIncluded: '512GB NVMe',
    ssdGb: 512,
    ssdUpgradable: true,
    ssdUpgrades: [
      { id: 'ssd-512', label: '512GB NVMe Included', specValue: '512GB NVMe', priceDelta: 0 },
      { id: 'ssd-1tb', label: 'Upgrade to 1TB +₹3,500', specValue: '1TB Gen4 NVMe', priceDelta: 3500 },
    ],
    display: '14" FHD (1920×1080) IPS Anti-Glare',
    graphics: 'AMD Radeon 7-Core Graphics',
    weight: '1.39 kg MIL-STD-810H',
    ports: '2× USB-C, 2× USB-A, RJ-45 LAN, HDMI 2.0, MicroSD',
    os: 'Windows 11 Pro',
    recommendedUseCase: 'Best 6-Core Multitasking Under ₹30,000',
    useCaseTags: ['Under ₹45,000', 'Coding & Engineering', 'Best Value'],
    readyForDispatch: true,
    stockCount: 8,
    featured: false,
    diagnostics: {
      batteryHealthPct: 97,
      chargeCycles: 19,
      ssdHealthPct: 100,
      displayCheck: 'FHD IPS Zero Dead Pixels',
      motherboardStatus: '100% Unopened / Factory Seal Intact',
      adapterStatus: 'Original Lenovo 65W Type-C Adapter',
      thermalPeakC: 69,
      cosmeticGrade: 'Mint 9.8/10',
      serialPrefix: 'PF3L14R5',
    },
    boxContents: [
      'Lenovo ThinkPad L14 Gen 3',
      'Original Lenovo 65W USB-C Charger',
      '40-Point Hardware Diagnostic Report',
      '6-Month Techno Store Warranty',
    ],
    highlights: [
      '12-thread Ryzen 5 Pro + 16GB + 512GB NVMe under ₹30,000',
      'Cool and quiet thermals with dual upgradable RAM slots',
      'Favorite pick for CA students, traders, and full-stack learners',
    ],
  },
  {
    id: 'tc-hp-450-g9',
    slug: 'hp-probook-450-g9-15-inch',
    sku: 'TC-PB450G9-033',
    name: 'HP ProBook 450 G9 15.6" (Full Numpad)',
    shortName: 'HP ProBook 450 G9',
    brand: 'HP',
    category: 'Student & Coding',
    screenSizeGroup: '15.6"',
    visualType: 'probook',
    imageUrl: PHOTOS.probookDesk,
    galleryImages: {
      front: PHOTOS.probookDesk,
      profile: PHOTOS.silverLaptopStudio,
      deck: PHOTOS.backlitKeyboard,
      thermal: PHOTOS.thermalBench,
    },
    mrp: 99500,
    technoPrice: 36500,
    conditionGrade: 'Showroom Display',
    originNote: 'Corporate Accounting Showroom Display · Full Numpad',
    processor: 'Intel Core i5-1235U (12th Gen, 10 Cores / 12 Threads)',
    processorTier: 'i5',
    processorGen: '12th Gen',
    cpuBenchmarkTier: '15.6" Tally, Finance & Coding',
    ramIncluded: '16GB DDR4-3200',
    ramGb: 16,
    ramUpgradable: true,
    ramUpgrades: [
      { id: 'ram-16', label: '16GB DDR4 Included', specValue: '16GB DDR4-3200', priceDelta: 0 },
      { id: 'ram-32', label: 'Upgrade to 32GB +₹3,800', specValue: '32GB DDR4-3200', priceDelta: 3800 },
    ],
    ssdIncluded: '512GB PCIe NVMe',
    ssdGb: 512,
    ssdUpgradable: true,
    ssdUpgrades: [
      { id: 'ssd-512', label: '512GB NVMe Included', specValue: '512GB PCIe NVMe', priceDelta: 0 },
      { id: 'ssd-1tb', label: 'Upgrade to 1TB +₹3,500', specValue: '1TB Gen4 NVMe', priceDelta: 3500 },
    ],
    display: '15.6" FHD (1920×1080) IPS Anti-Glare Narrow Bezel',
    graphics: 'Intel Iris Xe Graphics',
    weight: '1.74 kg Pike Silver Aluminum',
    ports: 'USB-C 3.2 Gen 2, 3× USB-A, HDMI 2.1, RJ-45 LAN, Audio',
    os: 'Windows 11 Pro',
    recommendedUseCase: 'Best 15.6" Display & Numpad Value',
    useCaseTags: ['Under ₹45,000', 'Coding & Engineering', 'Best Value'],
    readyForDispatch: true,
    stockCount: 6,
    featured: false,
    diagnostics: {
      batteryHealthPct: 97,
      chargeCycles: 15,
      ssdHealthPct: 100,
      displayCheck: '15.6" FHD IPS Spotless · Zero Dead Pixels',
      motherboardStatus: '100% Unopened / Factory Seal Intact',
      adapterStatus: 'Original HP 65W Adapter',
      thermalPeakC: 70,
      cosmeticGrade: 'Mint 9.8/10',
      serialPrefix: 'HPPB450G',
    },
    boxContents: [
      'HP ProBook 450 G9 15.6" Laptop',
      'Original HP 65W Adapter',
      '40-Point Hardware Check Report',
      '6-Month Techno Store Warranty',
    ],
    highlights: [
      'Full-size backlit keyboard with dedicated numeric keypad',
      'Large 15.6" anti-glare IPS panel ideal for Excel, Tally & IDEs',
      'Dual upgradable RAM & storage slots',
    ],
  },
];

export const ACCESSORIES_CATALOG: AccessoryProduct[] = [
  {
    id: 'acc-usbc-65w',
    sku: 'TC-ACC-CHG65',
    name: 'Original 65W USB-C PD Laptop Charger',
    shortName: '65W USB-C OEM Charger',
    brand: 'Lenovo / Dell OEM',
    category: 'Chargers & Adapters',
    imageUrl: PHOTOS.chargerCable,
    mrp: 3890,
    price: 1690,
    specLine: '65W USB-C Power Delivery · 3-Pin Indian Plug',
    compatibility: 'ThinkPad, Dell Latitude/XPS, HP EliteBook, MacBook Air',
    warranty: '6-Month Replacement Warranty',
    inStock: true,
    featuredOnHome: true,
  },
  {
    id: 'acc-magsafe-67w',
    sku: 'TC-ACC-MS67',
    name: 'Apple MagSafe 3 + 67W USB-C Power Kit',
    shortName: 'Apple 67W MagSafe Kit',
    brand: 'Apple Original',
    category: 'Chargers & Adapters',
    imageUrl: PHOTOS.chargerCable,
    mrp: 7900,
    price: 4490,
    specLine: '67W Fast Charge · 2m Woven MagSafe 3 Cable',
    compatibility: 'MacBook Air M2/M3 & MacBook Pro 14"/16"',
    warranty: '6-Month Replacement Warranty',
    inStock: true,
    featuredOnHome: false,
  },
  {
    id: 'acc-ssd-1tb',
    sku: 'TC-ACC-NVME1T',
    name: 'Samsung 980 Pro 1TB PCIe Gen4 NVMe SSD',
    shortName: 'Samsung 1TB Gen4 NVMe',
    brand: 'Samsung',
    category: 'RAM & SSD Upgrades',
    imageUrl: PHOTOS.nvmeHardware,
    mrp: 11490,
    price: 6890,
    specLine: 'Up to 7,000 MB/s Read · M.2 2280 Form Factor',
    compatibility: 'All Gen3/Gen4 Windows Laptops (Free install at Siliguri Lab)',
    warranty: '3-Year Warranty',
    inStock: true,
    featuredOnHome: true,
  },
  {
    id: 'acc-ram-16gb',
    sku: 'TC-ACC-RAM16',
    name: 'Crucial 16GB DDR4 / DDR5 Laptop RAM Stick',
    shortName: '16GB Laptop RAM Kit',
    brand: 'Crucial / Micron',
    category: 'RAM & SSD Upgrades',
    imageUrl: PHOTOS.ramCircuit,
    mrp: 5490,
    price: 3490,
    specLine: '3200MHz DDR4 or 4800MHz DDR5 SO-DIMM',
    compatibility: 'ThinkPad T14/L14, Latitude 5420/7430, EliteBook 840, ZBook',
    warranty: 'Lifetime Manufacturer Warranty',
    inStock: true,
    featuredOnHome: true,
  },
  {
    id: 'acc-stand-alu',
    sku: 'TC-ACC-STND',
    name: 'Anodized Aluminum Foldable Laptop Stand',
    shortName: 'Aluminum Laptop Stand',
    brand: 'Techno Studio Gear',
    category: 'Docks & Hubs',
    imageUrl: PHOTOS.aluminumStand,
    mrp: 1990,
    price: 890,
    specLine: '6-Angle Ergonomic Lift · CNC Aluminum + Silicone Pads',
    compatibility: 'Fits all 13" to 16" Laptops up to 10 kg',
    warranty: '1-Year Warranty',
    inStock: true,
    featuredOnHome: true,
  },
  {
    id: 'acc-hub-7in1',
    sku: 'TC-ACC-HUB7',
    name: '7-in-1 USB-C Multi-Port Dock (4K HDMI + 100W PD)',
    shortName: '7-in-1 USB-C 4K Hub',
    brand: 'Anker / Ugreen Class',
    category: 'Docks & Hubs',
    imageUrl: PHOTOS.usbCDock,
    mrp: 3490,
    price: 1790,
    specLine: '4K60 HDMI · 100W PD Pass-Through · Gigabit LAN · SD/TF',
    compatibility: 'MacBook Air/Pro, Dell XPS, ThinkPad, HP EliteBook',
    warranty: '1-Year Warranty',
    inStock: true,
    featuredOnHome: true,
  },
  {
    id: 'acc-backpack-15',
    sku: 'TC-ACC-PACK15',
    name: 'Water-Resistant 15.6" Executive Laptop Backpack',
    shortName: 'Executive Laptop Backpack',
    brand: 'Techno Travel',
    category: 'Bags & Sleeves',
    imageUrl: PHOTOS.laptopBackpack,
    mrp: 2990,
    price: 1290,
    specLine: 'Padded 16" Cradle · Anti-Theft Pocket · Luggage Strap',
    compatibility: 'Fits all 13.3", 14", and 15.6" Laptops',
    warranty: '1-Year Stitch Warranty',
    inStock: true,
    featuredOnHome: true,
  },
  {
    id: 'acc-sleeve-14',
    sku: 'TC-ACC-SLV14',
    name: 'Neoprene Magnetic 14" Protective Laptop Sleeve',
    shortName: '14" Protective Sleeve',
    brand: 'Techno Travel',
    category: 'Bags & Sleeves',
    imageUrl: PHOTOS.laptopBackpack,
    mrp: 1490,
    price: 590,
    specLine: 'Shock-Absorbing Microfiber Lining · Spill-Proof Exterior',
    compatibility: 'MacBook 13"/14", ThinkPad X1/T14, Latitude, XPS 13',
    warranty: '6-Month Warranty',
    inStock: true,
    featuredOnHome: false,
  },
  {
    id: 'acc-mouse-kb',
    sku: 'TC-ACC-MK1',
    name: 'Silent Multi-Device Wireless Mouse & Slim Keyboard',
    shortName: 'Wireless Mouse & Keyboard',
    brand: 'Logitech Class',
    category: 'Keyboards & Mice',
    imageUrl: PHOTOS.wirelessMouse,
    mrp: 2890,
    price: 1490,
    specLine: 'Bluetooth 5.1 + 2.4GHz Dongle · Rechargeable USB-C',
    compatibility: 'macOS, Windows 11, Linux',
    warranty: '1-Year Warranty',
    inStock: true,
    featuredOnHome: false,
  },
];

export const REPAIR_SERVICES: RepairServiceItem[] = [
  {
    id: 'srv-ram-ssd',
    title: 'RAM & Gen4 NVMe SSD Upgrade',
    rate: 'Starts ₹2,200',
    turnaround: '30 Mins Same-Day',
    warranty: '1–3 Yr OEM Warranty',
    desc: 'Crucial / Samsung OEM memory & NVMe upgrades with zero-data-loss OS cloning.',
  },
  {
    id: 'srv-battery',
    title: 'Original OEM Laptop Battery Replacement',
    rate: 'Starts ₹3,200',
    turnaround: '45 Mins',
    warranty: '6-Month Warranty',
    desc: 'Genuine Lenovo, Dell, HP, and Apple replacement cells calibrated in BIOS.',
  },
  {
    id: 'srv-screen',
    title: 'FHD IPS / 2.8K OLED Screen Replacement',
    rate: 'Starts ₹4,500',
    turnaround: 'Same-Day / 24 Hrs',
    warranty: '6-Month Zero-Dead-Pixel',
    desc: 'Original matte anti-glare IPS and Retina display assemblies with hinge alignment.',
  },
  {
    id: 'srv-thermal',
    title: 'Thermal Repasting & Fan Deep-Clean',
    rate: '₹999',
    turnaround: '45 Mins',
    warranty: '90-Day Thermal Guarantee',
    desc: 'PTM7950 / Arctic MX-6 thermal compound + ultrasonic heatsink & fan dust removal.',
  },
  {
    id: 'srv-keyboard',
    title: 'Backlit Keyboard & Trackpad Replacement',
    rate: 'Starts ₹1,850',
    turnaround: '2 Hours',
    warranty: '6-Month Warranty',
    desc: 'Precision backlit keyboard swaps for ThinkPad, Latitude, EliteBook & MacBooks.',
  },
  {
    id: 'srv-chip',
    title: 'Chip-Level Motherboard & USB-C IC Repair',
    rate: 'Free Diagnostics',
    turnaround: '24 – 48 Hrs',
    warranty: '3-Month Lab Warranty',
    desc: 'Microscope power-rail, no-power, and Thunderbolt PD controller repairs in Siliguri.',
  },
];

export const USP_COMPARISON_ROWS = [
  {
    metric: 'Price vs. Brand-New MRP',
    techno: '50% – 65% Below MRP (₹24.5K – ₹89.5K)',
    used: 'Cheap upfront, high hidden repair cost',
    brandNew: 'Full Retail MRP (₹85K – ₹1.95L)',
  },
  {
    metric: 'Physical & Chassis Condition',
    techno: 'Mint showroom condition · Zero dents or keyboard shine',
    used: 'Scratched lids, worn trackpads, repainted bodies',
    brandNew: 'Sealed Retail Box',
  },
  {
    metric: 'Motherboard & Repair History',
    techno: '100% Unopened · Zero solder or rework',
    used: 'Often repaired boards, swapped screens or third-party cells',
    brandNew: '100% Factory Untouched',
  },
  {
    metric: 'Battery Cycle Telemetry',
    techno: '8 – 28 Cycles Verified (95%–99% Original Health)',
    used: '250–600+ Cycles or aftermarket cells',
    brandNew: '0 – 3 Cycles',
  },
  {
    metric: 'Transparency Before Payment',
    techno: '2-Min Live WhatsApp Video Check + 40-Point Check Sheet',
    used: 'Stock photos only; no telemetry disclosed',
    brandNew: 'Sealed box (no pre-inspection)',
  },
  {
    metric: 'Warranty & Service Support',
    techno: '6-Month Store Warranty (Extendable to 1 Yr) + Siliguri Lab',
    used: '7-day seller assurance or none',
    brandNew: '1-Year OEM Warranty',
  },
];

export const INSPECTION_CHECKLIST: InspectionCheck[] = [
  {
    id: 'chk-01',
    category: 'Power & Battery',
    title: 'OEM Battery Cycle & Wear Telemetry',
    method: 'Lenovo Vantage / Apple System Report / Dell Power Manager',
    passCriteria: 'Health ≥ 95% and Cycle Count ≤ 30 on showroom units',
  },
  {
    id: 'chk-02',
    category: 'Power & Battery',
    title: 'USB-C PD & Original Adapter Load Test',
    method: '65W/90W Type-C Wattmeter & ExpressCharge verification',
    passCriteria: 'Stable 20V negotiation on every Thunderbolt / USB-C port',
  },
  {
    id: 'chk-03',
    category: 'Display & Hinges',
    title: 'Dead Pixel, Backlight Bleed & Color Uniformity',
    method: 'Full RGB/Gray/Black calibration patterns at 100% brightness',
    passCriteria: 'Zero dead/stuck pixels, zero pressure spots, zero OLED burn-in',
  },
  {
    id: 'chk-04',
    category: 'Display & Hinges',
    title: '180° Hinge Torque & Lid Alignment',
    method: 'Multi-angle open/close tension check',
    passCriteria: 'Zero wobble, smooth one-hand lift, zero creak',
  },
  {
    id: 'chk-05',
    category: 'Motherboard & Thermals',
    title: '20-Minute Cinebench / Prime95 Thermal Stress',
    method: 'Continuous 100% all-core load + IR thermal camera check',
    passCriteria: 'Zero thermal throttling shutdowns; peak CPU ≤ 78°C',
  },
  {
    id: 'chk-06',
    category: 'Motherboard & Thermals',
    title: 'Unopened Board & Original Seal Audit',
    method: 'Microscope screw-seal & factory thermal interface inspection',
    passCriteria: 'Zero flux residue, zero board rework, original OEM serial match',
  },
  {
    id: 'chk-07',
    category: 'Input & Ports',
    title: 'Keyboard Matrix, Backlight & Glass Trackpad',
    method: 'Automated 100% key actuation + multi-touch gesture test',
    passCriteria: 'Crisp tactile actuation on every key & uniform backlight',
  },
  {
    id: 'chk-08',
    category: 'Input & Ports',
    title: 'Thunderbolt 4, HDMI, Audio & Wi-Fi 6E Throughput',
    method: 'External 4K60 display handshake + NVMe external transfer test',
    passCriteria: 'Instant 4K display lock + full gigabit Wi-Fi throughput',
  },
  {
    id: 'chk-09',
    category: 'Firmware & Authenticity',
    title: 'BIOS Lock, Computrace & Apple MDM Audit',
    method: 'UEFI firmware reset + Apple Serial/MDM clean check',
    passCriteria: '100% unlocked BIOS, Computrace disabled, zero corporate MDM',
  },
  {
    id: 'chk-10',
    category: 'Firmware & Authenticity',
    title: 'NVMe SSD S.M.A.R.T. Health & Read/Write Benchmark',
    method: 'CrystalDiskInfo + sequential Gen4 speed pass',
    passCriteria: 'SSD Health 99–100%, zero bad sectors, <150 power-on hours',
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Subhajit Chakraborty',
    city: 'Hakim Para, Siliguri',
    isLocalSiliguri: true,
    rating: 5,
    productPurchased: 'Lenovo ThinkPad X1 Carbon Gen 10',
    verifiedType: 'Walk-In Showroom Buyer',
    comment:
      'Visited their Bimal Sinha Sarani showroom after seeing Reels. Checked battery cycles live in front of me — literally 12 cycles and not a single scratch. Saved over ₹1 Lakh vs new MRP.',
    date: '2 weeks ago',
  },
  {
    id: 'rev-2',
    name: 'Anirban Sen',
    city: 'Salt Lake, Kolkata',
    isLocalSiliguri: false,
    rating: 5,
    productPurchased: 'Apple MacBook Air M2',
    verifiedType: 'Pan-India Insured Delivery',
    comment:
      'Ordered online from Kolkata after a 4-minute WhatsApp video call showing the serial number, 9 cycles, and MDM-free reset. Reached Salt Lake in 48 hours double-bubble packed.',
    date: '1 month ago',
  },
  {
    id: 'rev-3',
    name: 'Rohan Deshmukh',
    city: 'HSR Layout, Bengaluru',
    isLocalSiliguri: false,
    rating: 5,
    productPurchased: 'Dell Latitude 7430 (32GB Upgraded)',
    verifiedType: 'Pan-India Insured Delivery',
    comment:
      'Got 32GB RAM upgraded in-house before dispatch for ₹3,800. Zero repair history, runs Docker & Kubernetes effortlessly. Feels genuinely brand new.',
    date: '3 weeks ago',
  },
  {
    id: 'rev-4',
    name: 'Pragya Sharma',
    city: 'South Delhi',
    isLocalSiliguri: false,
    rating: 5,
    productPurchased: 'Apple MacBook Pro 14" M1 Pro',
    verifiedType: 'Pan-India Insured Delivery',
    comment:
      'Checked Apple diagnostics live on video before paying via UPI. Original Mini-LED screen is flawless and battery health is 95% with 28 cycles.',
    date: '1 month ago',
  },
  {
    id: 'rev-5',
    name: 'Arindam Paul',
    city: 'Sevoke Road, Siliguri',
    isLocalSiliguri: true,
    rating: 5,
    productPurchased: 'Lenovo ThinkPad T14 Gen 3 (4 Units)',
    verifiedType: 'Siliguri Office Order',
    comment:
      'Bought 4 ThinkPad T14 laptops with GST invoice for our software agency. Clean condition, original Lenovo 65W chargers, and prompt local support.',
    date: '2 months ago',
  },
  {
    id: 'rev-6',
    name: 'Bikramjit Das',
    city: 'Zoo Road, Guwahati',
    isLocalSiliguri: false,
    rating: 5,
    productPurchased: 'HP EliteBook 840 G9',
    verifiedType: 'Northeast Express Dispatch',
    comment:
      'Received in Guwahati within 2 days. Aluminum body looks untouched, 40-point diagnostic sheet was inside the box with the original HP Type-C adapter.',
    date: '3 weeks ago',
  },
];

export const BULK_PACKAGES: BulkPackage[] = [
  {
    id: 'bulk-dev',
    name: 'Startup & Software Engineering Fleet',
    idealFor: 'Tech Startups, Agencies & Remote Dev Teams',
    minQty: 5,
    unitSample: 'Lenovo ThinkPad T14 Gen 3 / Dell Latitude 7430',
    perUnitRate: 36500,
    retailMrp: 118500,
    specsSummary: '12th Gen i5/i7 • 16GB RAM • 512GB NVMe • Thunderbolt 4',
    includes: [
      'Matched cosmetic batch (Mint 9.8/10)',
      '18% GST Tax Invoice for Input Credit',
      'Optional 32GB RAM pre-upgrade across all units',
      '6-Month Replacement SLA Warranty',
    ],
  },
  {
    id: 'bulk-lab',
    name: 'Coaching Institute & Computer Lab Pack',
    idealFor: 'EdTech Centers, Tally Institutes & Universities',
    minQty: 10,
    unitSample: 'Dell Latitude 5420 / Lenovo ThinkPad L14 Gen 3',
    perUnitRate: 23500,
    retailMrp: 96000,
    specsSummary: '11th/12th Gen i5 / Ryzen 5 • 16GB RAM • 256GB/512GB NVMe',
    includes: [
      'Pre-imaged Windows 11 Pro or Ubuntu OS',
      '18% GST Tax Invoice + Asset Tagging',
      'Zero-repaired motherboard guarantee',
      'On-site Siliguri setup or insured Pan-India freight',
    ],
  },
  {
    id: 'bulk-exec',
    name: 'Leadership & Creative Studio Pack',
    idealFor: 'Design Studios, Architecture Firms & CXOs',
    minQty: 5,
    unitSample: 'ThinkPad X1 Carbon G10 / MacBook Air M2 / ZBook Firefly',
    perUnitRate: 54500,
    retailMrp: 155000,
    specsSummary: 'i7 vPro / Apple M2 • 16GB • 512GB • 400–500nit Display',
    includes: [
      'Dedicated WhatsApp batch QC video walkthrough',
      '18% GST Tax Invoice & Corporate Dispatch Priority',
      'Original OEM Type-C / MagSafe Adapters',
      'Extendable 1-Year Priority Swap Warranty',
    ],
  },
];

export const DEMO_WARRANTY_RECORDS: WarrantyRecord[] = [
  {
    serial: 'TC-SIL-2026-X1C10',
    model: 'Lenovo ThinkPad X1 Carbon Gen 10 (i7-1265U / 16GB / 512GB)',
    purchaseDate: '14 Oct 2026',
    buyerCity: 'Siliguri, WB',
    plan: '1-Year Extended Comprehensive Warranty',
    validUntil: '13 Oct 2027',
    qcEngineer: 'A. Bose (Lead Diagnostics, Siliguri)',
    status: 'Active Coverage',
  },
  {
    serial: 'TC-PAN-2026-MBA22',
    model: 'Apple MacBook Air 13.6" M2 (8GB / 256GB Midnight)',
    purchaseDate: '02 Nov 2026',
    buyerCity: 'Kolkata, WB',
    plan: '6-Month Store Testing Warranty',
    validUntil: '01 May 2027',
    qcEngineer: 'R. Dutta (Apple Lab, Hakim Para)',
    status: 'Active Coverage',
  },
  {
    serial: 'TC-PAN-2026-L7430',
    model: 'Dell Latitude 7430 (i7-1265U / 32GB Upgraded / 1TB NVMe)',
    purchaseDate: '28 Nov 2026',
    buyerCity: 'Bengaluru, KA',
    plan: '1-Year Extended Comprehensive Warranty',
    validUntil: '27 Nov 2027',
    qcEngineer: 'A. Bose (Lead Diagnostics, Siliguri)',
    status: 'Active Coverage',
  },
];

export const DEMO_ORDERS: OrderTrackingRecord[] = [
  {
    orderId: 'TC-849201',
    placedDate: '14 Dec 2026 · 11:20 AM',
    customerName: 'Anirban Sen',
    destination: 'Salt Lake Sector V, Kolkata – 700091',
    itemSummary: 'Apple MacBook Air 13.6" M2 (Midnight) + 7-in-1 USB-C Hub',
    paymentMethod: 'UPI Instant Pay (Paid)',
    courierPartner: 'Bluedart Air Express (Insured)',
    awbNumber: 'BD774920184IN',
    estimatedDelivery: '17 Dec 2026 by 6:00 PM',
    currentStep: 3,
    timeline: [
      {
        step: 'Order Confirmed & 40-Point Check',
        detail: 'Passed final diagnostics & serial matched on WhatsApp video at Hakim Para.',
        time: '14 Dec · 12:15 PM',
        completed: true,
      },
      {
        step: 'Shockproof Air-Column Packing',
        detail: 'Anti-static wrap + double-box foam seal dispatched from Siliguri.',
        time: '14 Dec · 4:40 PM',
        completed: true,
      },
      {
        step: 'In Transit — Kolkata Hub',
        detail: 'Arrived at Kolkata Air Sorting Facility; out for hub scan.',
        time: '16 Dec · 8:10 AM',
        completed: true,
      },
      {
        step: 'Out for Insured Delivery',
        detail: 'OTP-verified handover to customer.',
        time: 'Expected 17 Dec',
        completed: false,
      },
    ],
  },
  {
    orderId: 'TC-512084',
    placedDate: '15 Dec 2026 · 09:45 PM',
    customerName: 'Rohan Deshmukh',
    destination: 'HSR Layout, Bengaluru – 560102',
    itemSummary: 'Dell Latitude 7430 (32GB RAM Upgraded + 1TB Gen4 NVMe)',
    paymentMethod: 'Easy Monthly EMI (12 Months)',
    courierPartner: 'Delhivery Air Insured',
    awbNumber: 'DL512084992IN',
    estimatedDelivery: '19 Dec 2026',
    currentStep: 2,
    timeline: [
      {
        step: 'Order Confirmed & RAM/SSD Upgraded',
        detail: '32GB DDR4 & 1TB Gen4 NVMe installed and stress-tested at Siliguri Lab.',
        time: '16 Dec · 10:30 AM',
        completed: true,
      },
      {
        step: 'Dispatched from Siliguri Hub',
        detail: 'Handed over to Delhivery Air Express via Bagdogra Cargo.',
        time: '16 Dec · 3:15 PM',
        completed: true,
      },
      {
        step: 'In Transit — Bengaluru Hub',
        detail: 'Air freight in transit.',
        time: 'Pending',
        completed: false,
      },
      {
        step: 'Delivered',
        detail: 'OTP-verified delivery.',
        time: 'Expected 19 Dec',
        completed: false,
      },
    ],
  },
];

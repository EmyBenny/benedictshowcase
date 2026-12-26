export type ProjectCategory =
  | 'All'
  | 'AI & SaaS'
  | 'Fintech'
  | 'Hospitality'
  | 'Logistics'
  | 'E-Commerce'
  | 'Social & Dating'
  | 'Tools & Games';

export type PreviewArchetype =
  | 'hotel'
  | 'ai'
  | 'fintech'
  | 'logistics'
  | 'commerce'
  | 'social'
  | 'portfolio'
  | 'game'
  | 'health';

export interface ProjectScreenshot {
  src: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  linkType?: 'live' | 'github';
  deployedDate: string;
  scope: string;
  screenshots: ProjectScreenshot[];
  featuredImage?: string;
  featured?: boolean;
  archetype: PreviewArchetype;
}

export interface ExpertiseItem {
  index: string;
  title: string;
  description: string;
  deliverables: string;
}

export interface PaletteToken {
  name: string;
  hex: string;
  role: string;
  textDark?: boolean;
}

export const HERO_IMAGE = '/src/assets/images/hero_editorial_desk.webp';

export const CONTACT = {
  name: 'Benedict Uzor',
  role: 'AI Product Engineer & Web Developer',
  tagline: 'Build · Innovate · Deploy',
  whatsappDisplay: '+234 806 665 7244',
  whatsappUrl: 'https://wa.me/2348066657244',
  email: 'uzorbenny51@gmail.com',
  portfolioUrl: 'https://benedict.click',
  githubUrl: 'https://github.com/emybenny',
};

export const EXTRACTED_PALETTE: PaletteToken[] = [
  { name: 'Wine Canvas', hex: '#57101f', role: 'Primary ground' },
  { name: 'Deep Velvet', hex: '#350812', role: 'Hero & header anchor' },
  { name: 'Raised Wine', hex: '#571522', role: 'Card surfaces' },
  { name: 'Antique Gold', hex: '#f3d36b', role: 'Primary accent & CTA', textDark: true },
  { name: 'Warm Cream', hex: '#fff8ed', role: 'Primary typography', textDark: true },
  { name: 'Rose Hairline', hex: '#81505a', role: 'Subtle borders' },
];

export const CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & SaaS',
  'Fintech',
  'Hospitality',
  'Logistics',
  'E-Commerce',
  'Social & Dating',
  'Tools & Games',
];

export const EXPERTISE: ExpertiseItem[] = [
  {
    index: '01',
    title: 'Web Development',
    description: 'Modern websites and responsive web apps engineered for speed and clarity.',
    deliverables: 'React · Next.js · TypeScript · Tailwind CSS',
  },
  {
    index: '02',
    title: 'AI Solutions',
    description: 'Intelligent assistants, workflow automation, and practical model integrations.',
    deliverables: 'Gemini & OpenAI APIs · Smart Workflows · Copilots',
  },
  {
    index: '03',
    title: 'Product Building',
    description: 'Early ideas shaped end-to-end into polished, launch-ready digital products.',
    deliverables: 'UX Strategy · Interface Systems · Rapid MVPs',
  },
  {
    index: '04',
    title: 'Backend & Cloud',
    description: 'Reliable APIs, structured databases, authentication, and production deployment.',
    deliverables: 'Node.js · PostgreSQL · Vercel · Cloud Services',
  },
];

export const PROJECTS: ProjectItem[] = [
  // --- New verified December 2026 live Vercel deployments ---
  {
    id: 'watersortedpuzzle',
    index: '01',
    title: 'Water Sort Puzzle',
    subtitle: 'Progressive Logic Puzzle Game',
    category: 'Tools & Games',
    description:
      'Sleek Water Sort Puzzle game built in a single self-contained HTML experience with unlimited progressive levels, sorted tube covers, daily challenges, adaptive difficulty, and smooth pouring animations.',
    highlights: [
      'Unlimited progressive levels with adaptive difficulty scaling',
      'Daily challenge mode and sorted tube seal feedback',
      'Smooth pouring animations in a lightweight single-file build',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    liveUrl: 'https://watersortedpuzzle.vercel.app/',
    deployedDate: 'Dec 2026',
    scope: 'Interactive Game',
    screenshots: [
      { src: '/src/assets/screenshots/watersortedpuzzle_1.webp', label: 'Homepage Hero' },
    ],
    archetype: 'game',
  },
  {
    id: 'blairtech',
    index: '02',
    title: 'Blair Tech',
    subtitle: 'Developer & Social Strategist Portfolio',
    category: 'AI & SaaS',
    description:
      'Portfolio showcasing web and mobile app engineering, interactive case studies, dynamic resume timeline, social media analytics dashboard, and an editorial journal.',
    highlights: [
      'Interactive case studies with engineering architecture notes',
      'Dynamic resume timeline and social analytics dashboard',
      'Editorial journal layout tuned for fast mobile browsing',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://blairtech.vercel.app/',
    deployedDate: 'Dec 2026',
    scope: 'Portfolio & Analytics',
    screenshots: [
      { src: '/src/assets/screenshots/blairtech_1.webp', label: 'Homepage Hero' },
    ],
    archetype: 'portfolio',
  },
  {
    id: 'miracletechhub',
    index: '03',
    title: 'Miracle Tech Hub',
    subtitle: 'Design Portfolio & Vercel Deployments',
    category: 'AI & SaaS',
    description:
      'Design portfolio for Miracle Tech Hub featuring live homepage previews of 25 Vercel deployments, interactive case studies, a dynamic skills matrix, and project inquiries.',
    highlights: [
      'Curated showcase spanning 25 live Vercel deployments',
      'Interactive case studies and dynamic technical skills matrix',
      'Integrated client project inquiry workflow',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://miracletechhub.vercel.app/',
    deployedDate: 'Dec 2026',
    scope: 'Studio Showcase',
    screenshots: [
      { src: '/src/assets/screenshots/miracletechhub_1.webp', label: 'Homepage Hero' },
    ],
    archetype: 'portfolio',
  },
  {
    id: 'primesystemgpcourier',
    index: '04',
    title: 'Prime System GP Courier',
    subtitle: 'International Air Express & Customs',
    category: 'Logistics',
    description:
      'Door-to-door international express parcel delivery portal featuring dedicated air cargo corridors, real-time parcel tracking, and bonded customs clearance across 195+ countries.',
    highlights: [
      'Dedicated international air cargo corridor tracking',
      'Bonded customs clearance workflows across 195+ countries',
      'Real-time shipment lookup built for mobile dispatch',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://primesystemgpcourier.vercel.app/',
    deployedDate: 'Dec 2026',
    scope: '195+ Countries',
    screenshots: [
      { src: '/src/assets/screenshots/primesystemgpcourier_1.webp', label: 'Homepage Hero' },
    ],
    archetype: 'logistics',
  },
  {
    id: 'globalcourierltd',
    index: '05',
    title: 'Global Courier Ltd',
    subtitle: 'Worldwide Courier & Air Express Portal',
    category: 'Logistics',
    description:
      'Global Courier Ltd logistics portal covering door-to-door international express parcel delivery, dedicated air cargo corridors, live parcel tracking, and customs clearance across 195+ countries.',
    highlights: [
      'Live consignment tracking with clear corridor milestones',
      'Door-to-door express quote and routing workflows',
      'Global coverage across 195+ destinations',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://globalcourierltd.vercel.app/',
    deployedDate: 'Dec 2026',
    scope: 'Worldwide Express',
    screenshots: [
      { src: '/src/assets/screenshots/globalcourierltd_1.webp', label: 'Homepage Hero' },
    ],
    archetype: 'logistics',
  },
  {
    id: 'rebukacompletekitchen',
    index: '06',
    title: 'R. Ebuka Complete Kitchen',
    subtitle: 'Appliances, Cylinders & Burners Store',
    category: 'E-Commerce',
    description:
      'Retail storefront for genuine kitchen appliances, LPG gas cylinders of all sizes, domestic and commercial burners, cookware, daily deals, and real-time order tracking.',
    highlights: [
      'Organized catalogue covering cylinders, burners, and cookware',
      'Daily deals merchandising with live cart and checkout',
      'Integrated real-time customer order tracking',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://rebukacompletekitchen.vercel.app/',
    deployedDate: 'Dec 2026',
    scope: 'Kitchen & LPG Retail',
    screenshots: [
      { src: '/src/assets/screenshots/rebukacompletekitchen_1.webp', label: 'Homepage Hero' },
    ],
    archetype: 'commerce',
  },
  {
    id: 'gaspump',
    index: '07',
    title: 'CalorGrid LPG',
    subtitle: 'LPG Plant Operations & Cashier POS',
    category: 'Fintech',
    description:
      'Cooking Gas (LPG) Plant Management System featuring Cashier POS billing, an attendant tablet queue, bulk tank inventory monitoring, and daily sales analytics.',
    highlights: [
      'Fast Cashier POS workflow with automated receipt totals',
      'Attendant tablet dispatch queue for refill bays',
      'Bulk tank level inventory and plant sales analytics',
    ],
    stack: ['React', 'TypeScript', 'POS Suite', 'Vercel'],
    liveUrl: 'https://gaspump.vercel.app/',
    deployedDate: 'Dec 2026',
    scope: 'LPG Operations Suite',
    screenshots: [
      { src: '/src/assets/screenshots/gaspump_1.webp', label: 'Homepage Hero' },
    ],
    archetype: 'fintech',
  },
  {
    id: 'ledgerchart',
    index: '08',
    title: 'LedgerCart',
    subtitle: 'Smart Supermarket Billing & Inventory',
    category: 'Fintech',
    description:
      'Smart supermarket and retail billing software with real-time multi-branch inventory management, digital receipts, offline sync, MFA security, and CSV/PDF accounting reports.',
    highlights: [
      'Multi-branch real-time stock tracking with offline sync',
      'MFA-protected access and digital customer receipts',
      'One-click CSV and PDF accounting report exports',
    ],
    stack: ['React', 'TypeScript', 'Offline Sync', 'Vercel'],
    liveUrl: 'https://ledgerchart.vercel.app/',
    deployedDate: 'Dec 2026',
    scope: 'Supermarket POS & ERP',
    screenshots: [
      { src: '/src/assets/screenshots/ledgerchart_1.webp', label: 'Homepage Hero' },
    ],
    archetype: 'fintech',
  },
  {
    id: 'inventory',
    index: '09',
    title: 'Techne Ledger',
    subtitle: 'Multi-Store Phone & Computer Inventory',
    category: 'Fintech',
    description:
      'Multi-location phone and computer shop inventory system with POS inflow/outflow tracking, automated low-stock alerts, daily revenue reports, staff RBAC, cloud backups, and CSV exports.',
    highlights: [
      'Cross-branch inflow/outflow stock tracking and alerts',
      'Role-based staff access control and daily revenue summaries',
      'Cloud backups and instant CSV accounting exports',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://inventory-tau-khaki.vercel.app/',
    deployedDate: 'Dec 2026',
    scope: 'Retail Inventory Suite',
    screenshots: [
      { src: '/src/assets/screenshots/inventory_1.webp', label: 'Homepage Hero' },
    ],
    archetype: 'fintech',
  },
  {
    id: 'coachwendy',
    index: '10',
    title: 'Coach Wendy',
    subtitle: 'Weight Loss, Meal Plans & Daily Fitness',
    category: 'Tools & Games',
    description:
      'Minimalist health coaching app for meal plan menus, weight loss and keep-fit training, daily progress tracking, wearable sync, offline plans, private progress photo vault, and community challenges.',
    highlights: [
      'Structured meal plan menus and daily fitness routines',
      'Progress tracking, offline plans, and wearable sync UI',
      'Private progress photo vault and accountability challenges',
    ],
    stack: ['React', 'TypeScript', 'Mobile PWA', 'Vercel'],
    liveUrl: 'https://coachwendy.vercel.app/',
    deployedDate: 'Dec 2026',
    scope: 'Health & Coaching App',
    screenshots: [
      { src: '/src/assets/screenshots/coachwendy_1.webp', label: 'Homepage Hero' },
    ],
    archetype: 'health',
  },

  // --- Verified deployed projects with real bundled homepage screenshots ---
  {
    id: 'winnershotel-suites',
    index: '11',
    title: 'Winners Hotel & Suites',
    subtitle: 'Hospitality Booking & Operations Suite',
    category: 'Hospitality',
    description:
      'Real-time room reservations, secure payment processing, guest loyalty rewards, and an integrated hotel operations dashboard built for Winners Hotel and Suites in Agbor, Delta State.',
    highlights: [
      'Real-time room availability and instant reservation flow',
      'Guest loyalty tier tracking and member perks',
      'Back-office room occupancy and operations dashboard',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://winnershotel-suites.vercel.app/',
    deployedDate: 'Nov 2026',
    scope: 'Agbor, Delta State',
    screenshots: [
      { src: '/src/assets/screenshots/winnershotel-suites_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/winnershotel-suites_2.webp', label: 'Page Overview' },
    ],
    featured: true,
    archetype: 'hotel',
  },
  {
    id: 'same',
    index: '12',
    title: 'Same — Coaching Platform',
    subtitle: 'Employee Growth & Professional Coaching',
    category: 'AI & SaaS',
    description:
      'B2B SaaS product design concept for employee development, executive coaching workflows, goal alignment, and privacy-preserving team capability insights.',
    highlights: [
      'Privacy-preserving team health and coaching analytics',
      'Structured 1-on-1 session planning and growth milestones',
      'Warm workspace hierarchy tailored for enterprise teams',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://same-wine.vercel.app/',
    deployedDate: 'Nov 2026',
    scope: 'B2B SaaS Concept',
    screenshots: [
      { src: '/src/assets/screenshots/same_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/same_2.webp', label: 'Page Overview' },
    ],
    featured: true,
    archetype: 'ai',
  },
  {
    id: 'apextrade',
    index: '13',
    title: 'ApexTrade Brokerages',
    subtitle: 'Multi-Asset Terminal & AI Co-Pilot',
    category: 'Fintech',
    description:
      'Multi-asset brokerage dashboard with precision real-time SVG candlestick charting, customizable leverage controls, open positions ledger, copy-trading, and an AI Market Co-pilot.',
    highlights: [
      'Interactive real-time SVG candlestick chart engine',
      'Leverage controls, positions ledger, and copy-trading',
      'Contextual AI Market Co-pilot for faster analysis',
    ],
    stack: ['React', 'TypeScript', 'SVG Charts', 'Vercel'],
    liveUrl: 'https://apex-trade-gold.vercel.app/',
    deployedDate: 'Jun 2026',
    scope: 'Trading & AI Co-Pilot',
    screenshots: [
      { src: '/src/assets/screenshots/apextrade_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/apextrade_2.webp', label: 'Page Overview' },
    ],
    featured: true,
    archetype: 'fintech',
  },
  {
    id: 'metroparcels',
    index: '14',
    title: 'Metro Parcel Service',
    subtitle: 'Real-Time GPS Parcel Tracking & PWA',
    category: 'Logistics',
    description:
      'Real-time GPS parcel tracking platform with geofencing arrival and deviation alerts, historical route playback, delivery analytics, and stamped receipts with offline PWA support.',
    highlights: [
      'Live GPS corridor tracking with geofence alert triggers',
      'Historical route playback and delivery telemetry',
      'Stamped digital receipts with offline PWA resilience',
    ],
    stack: ['React', 'PWA', 'TypeScript', 'Vercel'],
    liveUrl: 'https://metroparcels.vercel.app/',
    deployedDate: 'Nov 2026',
    scope: 'Global Logistics PWA',
    screenshots: [
      { src: '/src/assets/screenshots/metroparcels_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/metroparcels_2.webp', label: 'Page Overview' },
    ],
    featured: true,
    archetype: 'logistics',
  },
  {
    id: 'vinco-more',
    index: '15',
    title: 'Vinco & More',
    subtitle: 'Home Linen & Apparel Storefront',
    category: 'E-Commerce',
    description:
      'Curated marketplace for organic cotton towels, bathrobes, pyjamas, bedcovers, and blankets featuring live stock management and smooth Naira checkout.',
    highlights: [
      'Editorial product merchandising for home and bath collections',
      'Live stock state updates across sizes and colors',
      'Streamlined mobile cart drawer with Naira checkout',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://vinco-tawny.vercel.app/',
    deployedDate: 'Nov 2026',
    scope: 'Home & Lifestyle Retail',
    screenshots: [
      { src: '/src/assets/screenshots/vinco_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/vinco_2.webp', label: 'Page Overview' },
    ],
    featured: true,
    archetype: 'commerce',
  },
  {
    id: 'jokerhotel',
    index: '16',
    title: 'Joker Hotel & Suites',
    subtitle: 'Luxury Suite Reservations & Guest Portal',
    category: 'Hospitality',
    description:
      'End-to-end hospitality web platform featuring real-time suite reservations, secure payment checkout, guest rewards, and streamlined property management for Benin City.',
    highlights: [
      'Interactive suite gallery with instant date availability',
      'Integrated guest rewards and checkout confirmation',
      'Responsive staff operations overview panel',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://jokerhotel.vercel.app/',
    deployedDate: 'Nov 2026',
    scope: 'Benin City, Edo',
    screenshots: [
      { src: '/src/assets/screenshots/jokerhotel_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/jokerhotel_2.webp', label: 'Page Overview' },
    ],
    archetype: 'hotel',
  },
  {
    id: 'youglob',
    index: '17',
    title: 'YouGlob Technology',
    subtitle: 'Hardware & Workstation E-Commerce',
    category: 'E-Commerce',
    description:
      'Modern commerce storefront for high-performance laptops, custom desktop workstations, 4K monitors, mechanical keyboards, and storage with live stock and Naira checkout.',
    highlights: [
      'Real-time inventory indicators across hardware categories',
      'Naira-native cart and streamlined checkout drawer',
      'Specification comparison and accessory filtering',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://youglob.vercel.app/',
    deployedDate: 'Nov 2026',
    scope: 'Hardware Retail',
    screenshots: [
      { src: '/src/assets/screenshots/youglob_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/youglob_2.webp', label: 'Page Overview' },
    ],
    archetype: 'commerce',
  },
  {
    id: 'golden-courier',
    index: '18',
    title: 'Golden Courier',
    subtitle: 'GPS Parcel & Geofence Alert Platform',
    category: 'Logistics',
    description:
      'Express logistics tracking portal with live GPS coordinates, arrival and route-deviation geofence alerts, historical playback, and verifiable digital receipts.',
    highlights: [
      'Live tracking coordinates with instant corridor visibility',
      'Arrival and route-deviation notification controls',
      'Downloadable digital proof-of-delivery receipts',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://golden-seven-sandy.vercel.app/',
    deployedDate: 'Nov 2026',
    scope: 'Express Courier',
    screenshots: [
      { src: '/src/assets/screenshots/golden_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/golden_2.webp', label: 'Page Overview' },
    ],
    archetype: 'logistics',
  },
  {
    id: 'edex-express',
    index: '19',
    title: 'EDEX Express',
    subtitle: 'Consignment Tracking & Dispatch Hub',
    category: 'Logistics',
    description:
      'Real-time courier tracking dashboard with live shipment updates, instant dispatch notifications, rate quote estimation, and an interactive global hub finder.',
    highlights: [
      'Instant rate quote estimator by weight and destination',
      'Dispatch event timeline for every active consignment',
      'Interactive hub lookup across regional terminals',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://express-courier-puce.vercel.app/',
    deployedDate: 'Nov 2026',
    scope: 'Global Dispatch',
    screenshots: [
      { src: '/src/assets/screenshots/express-courier_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/express-courier_2.webp', label: 'Page Overview' },
    ],
    archetype: 'logistics',
  },
  {
    id: 'global-courier',
    index: '20',
    title: 'Global Courier',
    subtitle: 'International Air Express & Customs',
    category: 'Logistics',
    description:
      'Door-to-door international express parcel delivery portal covering dedicated air cargo corridors and bonded customs clearance across 195+ countries worldwide.',
    highlights: [
      'Dedicated air cargo corridor routing and status steps',
      'Customs documentation checklist and clearance tracking',
      'Coverage across 195+ international destinations',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://courier-khaki-zeta.vercel.app/',
    deployedDate: 'Nov 2026',
    scope: '195+ Countries',
    screenshots: [
      { src: '/src/assets/screenshots/courier_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/courier_2.webp', label: 'Page Overview' },
    ],
    archetype: 'logistics',
  },
  {
    id: 'prime-system-group',
    index: '21',
    title: 'Prime System Group',
    subtitle: 'Architectural Systems & Industrial Commerce',
    category: 'E-Commerce',
    description:
      'Japanese manufacturing and architectural systems showcase covering fabrication, security glass, aluminium doors and windows, ceilings, heavy machinery, and pool systems.',
    highlights: [
      'Structured product catalogue across six industrial divisions',
      'Technical specification sheets and inquiry workflow',
      'Precision editorial layout emphasizing build craft',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://primesystem-lilac.vercel.app/',
    deployedDate: 'Nov 2026',
    scope: 'Industrial & Architecture',
    screenshots: [
      { src: '/src/assets/screenshots/primesystem_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/primesystem_2.webp', label: 'Page Overview' },
    ],
    archetype: 'commerce',
  },
  {
    id: 'amora',
    index: '22',
    title: 'Amora',
    subtitle: 'Cross-Platform Dating & Matchmaking',
    category: 'Social & Dating',
    description:
      'Cross-platform dating and matchmaking web experience with fluid swipe interactions, compatibility chemistry scoring, profile filters, real-time messaging, and Flutter code export.',
    highlights: [
      'Fluid gesture-driven card stack and profile transitions',
      'Compatibility filters and real-time chat interface',
      'Cross-platform mobile UI architecture with Flutter export',
    ],
    stack: ['React', 'TypeScript', 'Mobile UI', 'Vercel'],
    liveUrl: 'https://amora-delta-sepia.vercel.app/',
    deployedDate: 'Nov 2026',
    scope: 'Cross-Platform Social',
    screenshots: [
      { src: '/src/assets/screenshots/amora_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/amora_2.webp', label: 'Page Overview' },
    ],
    archetype: 'social',
  },
  {
    id: 'ten9ja',
    index: '23',
    title: 'Ten9ja',
    subtitle: 'Naija Mobile-First Dating Platform',
    category: 'Social & Dating',
    description:
      'Warm, confident mobile-first dating experience crafted for Nigeria featuring interactive card swiping, OTP onboarding, verified profiles, real-time chat, and a community feed.',
    highlights: [
      'Thumb-zone mobile navigation with tactile card swipe',
      'OTP onboarding and verified profile safety checks',
      'Integrated messaging inbox and community feed',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://ten9ja.vercel.app/',
    deployedDate: 'Nov 2026',
    scope: 'Nigeria Social',
    screenshots: [
      { src: '/src/assets/screenshots/ten9ja_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/ten9ja_2.webp', label: 'Page Overview' },
    ],
    archetype: 'social',
  },
  {
    id: 'tender-9jadating',
    index: '24',
    title: 'Tender — 9jaDating',
    subtitle: 'Verified Matchmaking & Community App',
    category: 'Social & Dating',
    description:
      'Modern mobile-first Nigerian dating application with tactile card swiping, OTP phone onboarding, real-time messaging, verified profile checks, and full MVP architecture.',
    highlights: [
      'Streamlined OTP phone verification onboarding',
      'Interactive match queue and responsive messaging drawer',
      'Complete end-to-end social MVP foundation',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://9jadating.vercel.app/',
    deployedDate: 'Nov 2026',
    scope: 'Nigeria Social MVP',
    screenshots: [
      { src: '/src/assets/screenshots/9jadating_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/9jadating_2.webp', label: 'Page Overview' },
    ],
    archetype: 'social',
  },
  {
    id: 'invoicy',
    index: '25',
    title: 'Invoicy',
    subtitle: 'SME Business Receipt & Order Manager',
    category: 'Fintech',
    description:
      'Commercial receipt and customer order management system for SMEs featuring offline local persistence, automated tax and total calculations, and instant PDF receipt generation.',
    highlights: [
      'Offline-ready order ledger with automatic tax calculations',
      'Instant branded PDF receipt export for customers',
      'Built for fast day-to-day retail and SME bookkeeping',
    ],
    stack: ['React', 'TypeScript', 'PDF Export', 'Vercel'],
    liveUrl: 'https://invoicy-olive.vercel.app/',
    deployedDate: 'Oct 2026',
    scope: 'SME Business Suite',
    screenshots: [
      { src: '/src/assets/screenshots/invoicy_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/invoicy_2.webp', label: 'Page Overview' },
    ],
    archetype: 'fintech',
  },
  {
    id: 'unity-core-bank',
    index: '26',
    title: 'Unity Core Bank',
    subtitle: 'Digital Banking & Admin Platform',
    category: 'Fintech',
    description:
      'Modern online banking interface featuring customizable user and admin dashboards, multi-account balances, transaction ledgers, virtual card controllers, and financial charts.',
    highlights: [
      'Dual user and administrator banking dashboards',
      'Virtual card controls with instant freeze and limits',
      'Multi-account transaction ledger and spending charts',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://unity-core-bank.vercel.app/',
    deployedDate: 'Jun 2026',
    scope: 'Digital Banking',
    screenshots: [
      { src: '/src/assets/screenshots/unity-core-bank_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/unity-core-bank_2.webp', label: 'Page Overview' },
    ],
    archetype: 'fintech',
  },
  {
    id: 'africall',
    index: '27',
    title: 'AfriCall',
    subtitle: 'AI-Powered Low-Bandwidth Collaboration',
    category: 'AI & SaaS',
    description:
      'AI communication and collaboration platform engineered for African businesses—delivering low-bandwidth voice/video calls, live transcription, translation, and automated meeting notes.',
    highlights: [
      'Low-bandwidth adaptive voice and video meeting rooms',
      'Real-time transcription and multilingual translation',
      'Automated action-item summaries after every call',
    ],
    stack: ['React', 'AI Audio', 'TypeScript', 'Vercel'],
    liveUrl: 'https://afri-cal-amber.vercel.app/',
    deployedDate: 'Jun 2026',
    scope: 'Enterprise Comms AI',
    screenshots: [
      { src: '/src/assets/screenshots/africal_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/africal_2.webp', label: 'Page Overview' },
    ],
    archetype: 'ai',
  },
  {
    id: 'danvilla-hotel',
    index: '28',
    title: 'DanVilla Hotel',
    subtitle: 'Full-Stack Hotel Reservation Platform',
    category: 'Hospitality',
    description:
      'Full-stack hotel booking platform for DanVilla Hotel featuring real-time room availability checks, persistent reservation records, and a seamless checkout gateway.',
    highlights: [
      'Live room availability checks across room tiers',
      'Persistent reservation management and booking lookup',
      'Mobile-friendly checkout flow built for quick bookings',
    ],
    stack: ['React', 'Node.js', 'TypeScript', 'Vercel'],
    liveUrl: 'https://dan-villa-hotel.vercel.app/',
    deployedDate: 'Jun 2026',
    scope: 'Hotel Reservations',
    screenshots: [
      { src: '/src/assets/screenshots/danvillahotel_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/danvillahotel_2.webp', label: 'Page Overview' },
    ],
    archetype: 'hotel',
  },
  {
    id: 'international-matchmaking',
    index: '29',
    title: 'International Matchmaking',
    subtitle: 'Cross-Border Relationships Editorial Hub',
    category: 'Social & Dating',
    description:
      'Editorial resource and matchmaking portal focused on cross-cultural relationships, international dating guidance, and thoughtful insights for meaningful global connections.',
    highlights: [
      'Editorial reading experience with structured story guides',
      'Thoughtful cultural insights for cross-border couples',
      'Responsive typography optimized for mobile reading',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://matchmaking-tawny.vercel.app/',
    deployedDate: 'Jun 2026',
    scope: 'Global Matchmaking',
    screenshots: [
      { src: '/src/assets/screenshots/matchmaking_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/matchmaking_2.webp', label: 'Page Overview' },
    ],
    archetype: 'social',
  },
  {
    id: 'rias-scale-ai',
    index: '30',
    title: "Ria's Scale AI",
    subtitle: 'AI Business Growth Operating System',
    category: 'AI & SaaS',
    description:
      'AI-powered growth operating system for service professionals and agencies—generating qualified leads, outreach campaigns, tailored proposals, and managing prospects in an intelligent CRM.',
    highlights: [
      'Automated lead research and outreach campaign builder',
      'Tailored proposal drafting tuned to client briefs',
      'Unified prospect pipeline and follow-up reminders',
    ],
    stack: ['React', 'Gemini API', 'TypeScript', 'Vercel'],
    liveUrl: 'https://ria-s-scale-ai.vercel.app/',
    deployedDate: 'Jun 2026',
    scope: 'Agency Growth AI',
    screenshots: [
      { src: '/src/assets/screenshots/rias-scale-ai_1.webp', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/rias-scale-ai_2.webp', label: 'Page Overview' },
    ],
    archetype: 'ai',
  },

  // --- Verified public GitHub repositories awaiting public Vercel domain ---
  {
    id: 'youglobacademytech',
    index: '31',
    title: 'YouGlob Tech Academy',
    subtitle: 'International Tech Academy & Admissions',
    category: 'Tools & Games',
    description:
      'International tech academy platform for YouGlob Technology covering structured technical courses, online admissions applications, tuition guidance, and live tutoring.',
    highlights: [
      'International course directory and cohort schedules',
      'Streamlined online admissions and tuition overview',
      'Live tutoring workflows designed for remote learners',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'GitHub'],
    liveUrl: 'https://github.com/emybenny/youglobacademytech',
    linkType: 'github',
    deployedDate: 'Dec 2026',
    scope: 'Source on GitHub',
    screenshots: [
      { src: '/src/assets/screenshots/youglobacademytech_1.webp', label: 'Repository Overview' },
    ],
    archetype: 'portfolio',
  },
  {
    id: 'blackchair-swapking',
    index: '32',
    title: 'BlackChair (SwapKing)',
    subtitle: 'Multi-Chain Vault & Exchange Hub',
    category: 'Fintech',
    description:
      'Multi-chain non-custodial crypto vault and high-speed exchange execution hub designed for Bybit, Binance, and MEXC trading workflows alongside staking dashboards.',
    highlights: [
      'Non-custodial multi-chain vault interface architecture',
      'Unified execution hub for Bybit, Binance, and MEXC',
      'Staking dashboard and portfolio allocation overview',
    ],
    stack: ['React', 'TypeScript', 'Web3 UI', 'GitHub'],
    liveUrl: 'https://github.com/emybenny/swapking',
    linkType: 'github',
    deployedDate: 'Dec 2026',
    scope: 'Source on GitHub',
    screenshots: [
      { src: '/src/assets/screenshots/blackchair-swapking_1.webp', label: 'Repository Overview' },
    ],
    archetype: 'fintech',
  },
  {
    id: 'forexcontent-ai',
    index: '33',
    title: 'ForexContent AI',
    subtitle: 'AI Forex Content SaaS Platform',
    category: 'AI & SaaS',
    description:
      'AI-powered Forex content generation SaaS built with Next.js, Supabase, OpenAI GPT-4, and Stripe—producing social media posts, educational threads, and Telegram signal messages.',
    highlights: [
      'Generates 30 social posts, 10 threads, and 10 Telegram updates',
      'Supabase Auth with email/password session management',
      'Stripe integration for credit-package subscriptions',
    ],
    stack: ['Next.js', 'Supabase', 'OpenAI', 'Stripe'],
    liveUrl: 'https://github.com/emybenny/ForexContent-AI',
    linkType: 'github',
    deployedDate: 'May 2026',
    scope: 'Source on GitHub',
    screenshots: [
      { src: '/src/assets/screenshots/forexcontent-ai_1.webp', label: 'Repository Overview' },
    ],
    archetype: 'ai',
  },
];

export type ProjectCategory =
  | 'All'
  | 'AI & SaaS'
  | 'Fintech'
  | 'Hospitality'
  | 'Logistics'
  | 'E-Commerce'
  | 'Social & Dating';

export type PreviewArchetype =
  | 'hotel'
  | 'ai'
  | 'fintech'
  | 'logistics'
  | 'commerce'
  | 'social';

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

export const HERO_IMAGE = '/src/assets/images/hero_editorial_desk_1798300450555.jpg';

export const CONTACT = {
  name: 'Benedict Uzor',
  role: 'AI Product Engineer & Web Developer',
  tagline: 'Build · Innovate · Deploy',
  whatsappDisplay: '+234 806 665 7244',
  whatsappUrl: 'https://wa.me/2348066657244',
  email: 'uzorbenny51@gmail.com',
  portfolioUrl: 'https://benedict.click',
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
  {
    id: 'winnershotel-suites',
    index: '01',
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
      { src: '/src/assets/screenshots/winnershotel-suites_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/winnershotel-suites_2.jpg', label: 'Page Overview' },
    ],
    featuredImage: '/src/assets/images/proj_winners_hotel_1798300451448.jpg',
    featured: true,
    archetype: 'hotel',
  },
  {
    id: 'same',
    index: '02',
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
      { src: '/src/assets/screenshots/same_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/same_2.jpg', label: 'Page Overview' },
    ],
    featuredImage: '/src/assets/images/proj_same_coaching_1798300450835.jpg',
    featured: true,
    archetype: 'ai',
  },
  {
    id: 'apextrade',
    index: '03',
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
      { src: '/src/assets/screenshots/apextrade_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/apextrade_2.jpg', label: 'Page Overview' },
    ],
    featuredImage: '/src/assets/images/proj_apextrade_fintech_1798300451927.jpg',
    featured: true,
    archetype: 'fintech',
  },
  {
    id: 'metroparcels',
    index: '04',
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
      { src: '/src/assets/screenshots/metroparcels_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/metroparcels_2.jpg', label: 'Page Overview' },
    ],
    featuredImage: '/src/assets/images/proj_metro_logistics_1798300453692.jpg',
    featured: true,
    archetype: 'logistics',
  },
  {
    id: 'vinco-more',
    index: '05',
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
      { src: '/src/assets/screenshots/vinco_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/vinco_2.jpg', label: 'Page Overview' },
    ],
    featuredImage: '/src/assets/images/proj_vinco_ecommerce_1798300452860.jpg',
    featured: true,
    archetype: 'commerce',
  },
  {
    id: 'jokerhotel',
    index: '06',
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
      { src: '/src/assets/screenshots/jokerhotel_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/jokerhotel_2.jpg', label: 'Page Overview' },
    ],
    archetype: 'hotel',
  },
  {
    id: 'youglob',
    index: '07',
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
      { src: '/src/assets/screenshots/youglob_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/youglob_2.jpg', label: 'Page Overview' },
    ],
    archetype: 'commerce',
  },
  {
    id: 'golden-courier',
    index: '08',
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
      { src: '/src/assets/screenshots/golden_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/golden_2.jpg', label: 'Page Overview' },
    ],
    archetype: 'logistics',
  },
  {
    id: 'edex-express',
    index: '09',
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
      { src: '/src/assets/screenshots/express-courier_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/express-courier_2.jpg', label: 'Page Overview' },
    ],
    archetype: 'logistics',
  },
  {
    id: 'global-courier',
    index: '10',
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
      { src: '/src/assets/screenshots/courier_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/courier_2.jpg', label: 'Page Overview' },
    ],
    archetype: 'logistics',
  },
  {
    id: 'prime-system-group',
    index: '11',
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
      { src: '/src/assets/screenshots/primesystem_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/primesystem_2.jpg', label: 'Page Overview' },
    ],
    archetype: 'commerce',
  },
  {
    id: 'amora',
    index: '12',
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
      { src: '/src/assets/screenshots/amora_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/amora_2.jpg', label: 'Page Overview' },
    ],
    archetype: 'social',
  },
  {
    id: 'ten9ja',
    index: '13',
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
      { src: '/src/assets/screenshots/ten9ja_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/ten9ja_2.jpg', label: 'Page Overview' },
    ],
    archetype: 'social',
  },
  {
    id: 'tender-9jadating',
    index: '14',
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
      { src: '/src/assets/screenshots/9jadating_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/9jadating_2.jpg', label: 'Page Overview' },
    ],
    archetype: 'social',
  },
  {
    id: 'invoicy',
    index: '15',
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
      { src: '/src/assets/screenshots/invoicy_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/invoicy_2.jpg', label: 'Page Overview' },
    ],
    archetype: 'fintech',
  },
  {
    id: 'unity-core-bank',
    index: '16',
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
      { src: '/src/assets/screenshots/unity-core-bank_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/unity-core-bank_2.jpg', label: 'Page Overview' },
    ],
    archetype: 'fintech',
  },
  {
    id: 'africall',
    index: '17',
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
      { src: '/src/assets/screenshots/africal_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/africal_2.jpg', label: 'Page Overview' },
    ],
    archetype: 'ai',
  },
  {
    id: 'danvilla-hotel',
    index: '18',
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
      { src: '/src/assets/screenshots/danvillahotel_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/danvillahotel_2.jpg', label: 'Page Overview' },
    ],
    archetype: 'hotel',
  },
  {
    id: 'international-matchmaking',
    index: '19',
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
      { src: '/src/assets/screenshots/matchmaking_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/matchmaking_2.jpg', label: 'Page Overview' },
    ],
    archetype: 'social',
  },
  {
    id: 'rias-scale-ai',
    index: '20',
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
      { src: '/src/assets/screenshots/rias-scale-ai_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/rias-scale-ai_2.jpg', label: 'Page Overview' },
    ],
    archetype: 'ai',
  },
];

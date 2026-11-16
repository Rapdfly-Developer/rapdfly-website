import type { ImageMetadata } from 'astro';
import type { Visual } from '../components/ProductMedia.astro';
import cowField from '../assets/products/cow-band-field.png';
import cowCollar from '../assets/products/cow-band-collar.png';

export interface Fact { value?: string; count?: number; unit?: string; label: string }

/** A question in a product's demo request. `pick` = one answer, `multi` = any number. */
export interface DemoQuestion {
  id: string;
  label: string;
  type: 'pick' | 'multi' | 'text';
  options?: string[];
  placeholder?: string;
  required?: boolean;
  pass?: string;          // short label when the answer is shown on the demo pass
}
export interface DemoPlan {
  headline: string;       // demo page headline
  lead: string;           // demo page intro
  title: string;          // what the session is called
  length: string;
  formats: string[];      // how the demo can happen for this product
  agenda: string[];       // what we will show
  questions: DemoQuestion[];
}
export interface Product {
  id: string;            // also the demo form value
  slug: string;          // demo page address: /demo/<slug>
  accent: string;        // product colour used on its demo page
  name: string;
  type: string;
  icon: string;          // Phosphor icon name
  image?: ImageMetadata;
  /** Short name for tight spots such as the hero tabs (defaults to name). */
  tab?: string;
  /** A closer product shot for the demo page, when the main image is a scene. */
  uiImage?: ImageMetadata;
  /** A visual drawn in code instead of a photo (src/components/visuals). */
  visual?: Visual;
  alt: string;
  heroLine: string;      // completes "We build technology ..."
  short: string;
  description: string;
  heroFacts: Fact[];
  facts?: Fact[];
  specs?: string[];
  uses?: { icon: string; label: string }[];
  features?: string[];
  live?: boolean;
  links: { label: string; href: string; external?: boolean }[];
  demo: DemoPlan;
}

export const products: Product[] = [
  {
    id: 'Business OS',
    slug: 'business-os',
    accent: '#E81A1A',
    name: 'Business OS',
    type: 'Software',
    icon: 'app-window',
    visual: 'business-os',
    alt: 'Operations team using Rapdfly Business OS dashboards',
    heroLine: 'that runs as one.',
    short: 'Run the whole business from one login.',
    description:
      'CRM, projects, licenses and a client portal under one role-aware roof. Built from what we learned delivering ERP and CRM for others, and used every day at Rapdfly.',
    heroFacts: [
      { value: 'CRM', label: 'Sales and customers' },
      { value: 'Projects', label: 'Work and delivery' },
      { value: 'Portal', label: 'For your clients' },
    ],
    live: true,
    links: [{ label: 'Sign in', href: 'https://app.rapdfly.com/', external: true }],
    demo: {
      headline: 'See your whole business from one login.',
      lead: 'A 30 minute walkthrough of the CRM, projects, licenses and client portal, set up around how your team already works.',
      title: 'Business OS walkthrough',
      length: '30 min',
      formats: ['Video call', 'At your office'],
      agenda: [
        'Your sales pipeline in the CRM, from lead to deal',
        'Projects and tasks for delivery teams',
        'License tracking and renewals',
        "The client portal, from your customer's side",
        'Roles and access for each team',
      ],
      questions: [
        { id: 'industry', label: 'What does your business do?', type: 'pick', required: true, pass: 'Business', options: ['IT services', 'Manufacturing', 'Healthcare', 'Retail', 'Professional services', 'Something else'] },
        { id: 'modules', label: 'Which parts matter most to you?', type: 'multi', pass: 'Focus', options: ['CRM', 'Projects', 'Licenses', 'Client portal', 'Roles and access'] },
        { id: 'tools', label: 'What do you run on today?', type: 'multi', options: ['Spreadsheets', 'Zoho', 'Salesforce', 'Tally', 'Another tool', 'Nothing yet'] },
        { id: 'users', label: 'How many people would log in?', type: 'pick', pass: 'Users', options: ['1 to 10', '11 to 50', '51 to 250', '250+'] },
      ],
    },
  },
  {
    id: 'RF Health',
    slug: 'rf-health',
    accent: '#13877A',
    name: 'RF Health',
    type: 'Healthcare software',
    icon: 'heartbeat',
    visual: 'rf-health',
    alt: 'RF Health dashboard showing a doctor\'s OPD queue across two hospitals',
    heroLine: 'that follows every patient.',
    short: 'One login, every hospital. Records and OPD for visiting eye doctors.',
    description:
      'Practice management and medical records for ophthalmologists who consult at more than one hospital. Sign in once, switch between hospitals, and every patient keeps one record that follows them from visit to visit.',
    heroFacts: [
      { value: '1 login', label: 'Every hospital you visit' },
      { value: 'RE / LE', label: 'Eye-wise records' },
      { value: 'Audited', label: 'Every view logged' },
    ],
    features: [
      'Day view and live OPD queue for each hospital',
      'Visual acuity, refraction and findings for each eye',
      'One-line prescriptions, with tapering and protocols',
      'Surgery workflow with operative notes and consent',
      'Revenue and collections by hospital and month',
      'Role-based access and a full audit log',
    ],
    links: [{ label: 'ppmsai.com', href: 'https://ppmsai.com', external: true }],
    demo: {
      headline: 'One login for every hospital you visit.',
      lead: 'A 30 minute walkthrough of the OPD queue, eye-wise records and prescriptions, using sample patients, never yours.',
      title: 'RF Health walkthrough',
      length: '30 min',
      formats: ['Video call', 'At your clinic'],
      agenda: [
        'Your OPD queue across two hospitals, from one login',
        'An eye consultation: acuity, refraction, right and left eye',
        'Prescriptions with tapering doses and protocols',
        'Surgery notes, consent forms and printed summaries',
        'Practice insights, roles and the audit log',
      ],
      questions: [
        { id: 'role', label: 'What is your role?', type: 'pick', required: true, pass: 'Role', options: ['Ophthalmologist', 'Hospital or clinic admin', 'Optometrist', 'Front desk or billing', 'Something else'] },
        { id: 'hospitals', label: 'How many hospitals or clinics do you consult at?', type: 'pick', pass: 'Hospitals', options: ['1', '2 to 3', '4 or more'] },
        { id: 'opd', label: 'Roughly how many patients a day?', type: 'pick', pass: 'OPD a day', options: ['Under 20', '20 to 50', '50 to 100', 'Over 100'] },
        { id: 'focus', label: 'What should we focus on?', type: 'multi', pass: 'Focus', options: ['OPD and appointments', 'Eye records and refraction', 'Prescriptions', 'Surgery workflow', 'Billing and insights'] },
      ],
    },
  },
  {
    id: 'RF Power',
    slug: 'rf-power',
    accent: '#B7791F',
    name: 'RF Power',
    type: 'Clean energy hardware',
    icon: 'lightning',
    visual: 'rf-power',
    alt: "RF Power unit powering a survey team's equipment in the field",
    heroLine: 'that powers the field.',
    short: 'Silent 240V power that replaces the diesel generator.',
    description:
      'A professional portable power supply that replaces the diesel generator: 240V from a 16kg lithium unit, with no fumes, no noise and no grounding needed.',
    heroFacts: [
      { value: '1.2kWh', label: 'Energy capacity' },
      { value: '2000W', label: 'Peak output' },
      { value: '16kg', label: 'Carry it anywhere' },
    ],
    facts: [
      { count: 1.2, unit: 'kWh', label: 'energy capacity' },
      { count: 720, unit: 'L', label: 'fuel saved a year' },
      { count: 1690, unit: 'kg', label: 'CO₂ avoided a year' },
    ],
    specs: ['1000W rated, 2000W peak', '5-hour recharge', 'Full workday runtime', '10-year battery life', '4-year warranty', 'IEC Class II'],
    uses: [
      { icon: 'van', label: 'Food trucks' },
      { icon: 'hard-hat', label: 'Construction sites' },
      { icon: 'tent', label: 'Outdoor events' },
      { icon: 'first-aid-kit', label: 'Medical field stations' },
    ],
    links: [{ label: 'Full specifications', href: '/projects.html' }],
    demo: {
      headline: 'Run your site without the generator.',
      lead: 'Bring the equipment you actually use and we will run it live on RF Power: at your site, at our Bangalore office, or on a video call.',
      title: 'RF Power trial',
      length: '45 min',
      formats: ['On-site trial', 'At our Bangalore office', 'Video call'],
      agenda: [
        'A live run with the equipment you actually use',
        'Runtime estimate for your loads',
        'Charging, recharge time and swapping units',
        'Safety: IEC Class II, no fumes, no grounding',
        'Pricing, warranty and bulk orders',
      ],
      questions: [
        { id: 'use', label: 'Where would RF Power work for you?', type: 'pick', required: true, pass: 'Use', options: ['Food truck or catering', 'Construction site', 'Outdoor events', 'Medical field station', 'Something else'] },
        { id: 'loads', label: 'What would you plug in?', type: 'multi', pass: 'Loads', options: ['Lights', 'Cooking equipment', 'Power tools', 'Speakers and screens', 'Medical devices', 'Laptops and charging'] },
        { id: 'hours', label: 'How long does it need to run?', type: 'pick', options: ['Up to 4 hours', '4 to 8 hours', 'A full day or more'] },
        { id: 'units', label: 'How many units are you thinking of?', type: 'pick', pass: 'Units', options: ['1 unit', '2 to 5', '6 to 20', 'More than 20'] },
        { id: 'city', label: 'Which city would it be used in?', type: 'text', placeholder: 'For example, Bangalore' },
      ],
    },
  },
  {
    id: 'Husk Wood Platform',
    slug: 'husk-wood',
    accent: '#8A5A2B',
    name: 'Husk Wood Platform',
    type: 'Agri-tech and IoT',
    icon: 'plant',
    visual: 'husk-wood',
    alt: 'Boards pressed from agricultural husk on a factory line',
    heroLine: 'that turns waste into wood.',
    short: 'Agricultural husk in, wood-grade boards out.',
    description:
      'A waste-to-resource system that turns agricultural husk and biomass residue into wood-equivalent boards, with consistent quality and maximum yield.',
    heroFacts: [
      { value: '85%', label: 'Waste utilised' },
      { value: '60%', label: 'Lower cost' },
      { value: 'Zero', label: 'Landfill output' },
    ],
    facts: [
      { count: 85, unit: '%', label: 'waste utilisation' },
      { count: 60, unit: '%', label: 'cost reduction' },
      { value: 'Zero', label: 'landfill output' },
    ],
    features: [
      'Live temperature, moisture and pressure sensing',
      'AI quality control on every batch',
      '70% less manual handling',
      'Modular: farm, co-op or industrial scale',
      'Traceability dashboard for certification',
      'Earns verified carbon credits',
    ],
    links: [{ label: 'How it works', href: '/projects.html' }],
    demo: {
      headline: 'Watch husk become board.',
      lead: 'A 45 minute tour of the process, the sensors and the boards that come out, at the plant or over video.',
      title: 'Husk Wood process tour',
      length: '45 min',
      formats: ['Plant visit', 'Video call'],
      agenda: [
        'How husk becomes board, step by step',
        'Live sensor and AI quality-control dashboards',
        'Output grades and test results',
        'Plant sizing: farm, co-op or industrial',
        'Traceability and carbon credits',
      ],
      questions: [
        { id: 'role', label: 'Which best describes you?', type: 'pick', required: true, pass: 'You are', options: ['Farmer or co-op', 'Board or furniture maker', 'Agri processor', 'Investor', 'Government or NGO'] },
        { id: 'residue', label: 'Which residue do you have?', type: 'multi', pass: 'Residue', options: ['Rice husk', 'Coconut husk', 'Groundnut shell', 'Mixed biomass', 'Not sure yet'] },
        { id: 'volume', label: 'Roughly how much a month?', type: 'pick', pass: 'Volume', options: ['Under 10 tonnes', '10 to 100 tonnes', '100 to 1,000 tonnes', 'Over 1,000 tonnes', 'Not sure'] },
        { id: 'scale', label: 'What scale are you planning?', type: 'pick', options: ['Farm', 'Co-op', 'Industrial', 'Still deciding'] },
      ],
    },
  },
  {
    id: 'RF Cattle Smart Neck Band',
    slug: 'rf-cattle-neck-band',
    accent: '#3D7A2E',
    name: 'RF Cattle Smart Neck Band',
    tab: 'RF Cattle',
    type: 'Livestock IoT',
    icon: 'cow',
    image: cowField,
    uiImage: cowCollar,
    alt: 'A dairy cow in a field wearing the RF Cattle Smart Neck Band',
    heroLine: 'that watches every cow.',
    short: 'Track, monitor and protect every cow, one band at a time.',
    description:
      'A rugged neck band that reads each cow\'s body temperature, movement and location every few minutes, and alerts you on your phone when a reading crosses a safe limit, often before illness is visible.',
    heroFacts: [
      { value: 'Under 1 min', label: 'From reading to alert' },
      { value: 'LoRa', label: 'Several km, no SIM or Wi-Fi' },
      { value: 'IP65', label: 'Rugged and waterproof' },
    ],
    features: [
      'Live location of every cow on a map',
      'Body temperature and activity, day and night',
      'Colour-coded fever alerts, with SMS to the nearest vet',
      'Geo-fence alerts when a cow leaves the safe area',
      'Rechargeable, solar-assisted battery',
      'Long-range LoRa: no SIM or Wi-Fi on the band',
    ],
    uses: [
      { icon: 'drop', label: 'Dairy farms' },
      { icon: 'tree', label: 'Grazing herds' },
      { icon: 'shield-check', label: 'Cattle insurance' },
      { icon: 'users-three', label: 'Cooperatives and FPOs' },
    ],
    links: [],
    demo: {
      headline: 'See every cow on one screen.',
      lead: 'A 30 minute walkthrough of the band, the farm dashboard and the fever alerts, with a band in hand at your farm or over a video call.',
      title: 'RF Cattle Smart Neck Band walkthrough',
      length: '30 min',
      formats: ['Farm visit', 'Video call'],
      agenda: [
        'The band itself: sensors, status lights and battery',
        'Live map, geo-fences and each cow\'s history',
        'How fever alerts work, from blue to red',
        'Range, receivers and coverage for your land',
        'Pricing for your herd, and how to start a pilot',
      ],
      questions: [
        { id: 'who', label: 'Which best describes you?', type: 'pick', required: true, pass: 'You are', options: ['Dairy farmer', 'Grazing herd owner', 'Cooperative or FPO', 'Cattle insurer', 'Veterinary service', 'Something else'] },
        { id: 'herd', label: 'How many cattle would wear a band?', type: 'pick', pass: 'Herd', options: ['Under 20', '20 to 100', '100 to 500', 'Over 500'] },
        { id: 'focus', label: 'What matters most to you?', type: 'multi', pass: 'Focus', options: ['Early fever alerts', 'Live location', 'Geo-fence alerts', 'Health history for insurance', 'Monitoring many small herds'] },
        { id: 'place', label: 'Where are the animals kept?', type: 'text', placeholder: 'Village and district' },
      ],
    },
  },
];

/** Shown only when someone asks for early access to an unreleased product. */
export const earlyAccess = {
  id: 'Early access',
  slug: 'early-access',
  accent: '#E81A1A',
  icon: 'package',
  alt: '',
  name: 'Early access',
  type: 'Coming soon',
  visual: 'early-access' as Visual,
  short: 'An early look at what we are building next.',
  demo: {
    headline: 'Get an early look at what is next.',
    lead: 'A short call about the products we are building, pilot programmes and how partners work with us.',
    title: 'Early access call',
    length: '20 min',
    formats: ['Video call'],
    agenda: ['What we are building next', 'Pilot programmes and timelines', 'How partners work with us'],
    questions: [
      { id: 'interest', label: 'What are you interested in?', type: 'multi', required: true, pass: 'Interest', options: ['Product roadmap', 'Pilot programme', 'Partnership', 'Investment'] },
      { id: 'area', label: 'Which area?', type: 'pick', options: ['Software', 'Clean energy', 'Agri-tech', 'Anything new'] },
    ],
  } as DemoPlan,
};

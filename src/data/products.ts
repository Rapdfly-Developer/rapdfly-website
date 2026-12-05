import type { ImageMetadata } from 'astro';
import type { Visual } from '../components/ProductMedia.astro';
import rfp1 from '../assets/products/rf-power-1kwh.png';
import rfp2 from '../assets/products/rf-power-2kwh.png';
import rfp3 from '../assets/products/rf-power-3kwh.png';
import rfp4 from '../assets/products/rf-power-4kwh.png';
import rfp5 from '../assets/products/rf-power-5kwh.png';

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
  /** Shown in the hero showcase (only the flagship products). */
  featured?: boolean;
  /** A short highlight shown on the product's card and tab, e.g. a first. */
  badge?: string;
  /** The rules the product is built to, shown as small marks. */
  rules?: string[];
  /** Short name for tight spots such as the hero tabs (defaults to name). */
  tab?: string;
  /** Title in the hero panel when it should name the service, not the product (defaults to name). */
  heroTitle?: string;
  /** Words on the hero panel's button (defaults to Request demo). */
  heroCta?: string;
  /** A closer product shot for the demo page, when the main image is a scene. */
  uiImage?: ImageMetadata;
  /** A real screenshot of the product, shown framed on a tinted stage. */
  shot?: ImageMetadata;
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
  /** A range of models: shown on the product card and chosen on the demo page. */
  models?: { name: string; image: ImageMetadata; capacity: string; rated: string; weight: string; size: string; wheels?: boolean }[];
  links: { label: string; href: string; external?: boolean }[];
  demo: DemoPlan;
}

export const products: Product[] = [
  {
    id: 'RF Tessera',
    slug: 'rf-tessera',
    accent: '#2F4BFF',
    name: 'RF Tessera',
    featured: true,
    tab: 'Passports',
    heroTitle: 'Digital Product Passports',
    heroCta: 'Talk to us',
    rules: ['EU Battery Regulation 2023/1542', 'ESPR 2024/1781', 'GDPR'],
    type: 'Digital Product Passport platform',
    icon: 'qr-code',
    visual: 'rf-tessera',
    alt: 'A Digital Product Passport: the QR label on a sample e-bike battery and the passport it opens on a phone',
    heroLine: 'that makes products EU passport-ready.',
    short: "India's first Digital Product Passport service provider. We get your products passport-ready for the EU, on RF Tessera, our own platform.",
    description:
      "The platform behind our Digital Product Passport service. RF Tessera gathers your product data and evidence, checks it against the EU Battery Regulation and the ESPR, and publishes a signed passport behind a QR code, with the right view for buyers, repairers, recyclers and authorities.",
    heroFacts: [
      { value: '18 Feb 2027', label: 'Battery passports become mandatory' },
      { value: 'QR + GS1', label: 'A Digital Link on every item' },
      { value: '4 levels', label: 'Who sees what, as the law sets it' },
    ],
    features: [
      'Data and evidence in one place, with every value traced to its source document',
      'Gaps checked against the rules before anything is published',
      'Requests to suppliers for the data only they have',
      'Signed, versioned passports behind a QR code on each battery',
      'Repair, second life and recycling recorded over the battery\'s life',
    ],
    links: [],
    demo: {
      headline: 'Get your batteries passport-ready before February 2027.',
      lead: 'We walk through RF Tessera with one of your battery models: what the passport needs, what you already have, and what your suppliers still owe you.',
      title: 'RF Tessera walkthrough',
      length: '45 min',
      formats: ['Video call', 'At our Bangalore office', 'At your site'],
      agenda: [
        'What the EU Battery Regulation asks of your batteries, and by when',
        'Your model in RF Tessera: the fields, the evidence and the gaps',
        'Supplier data requests and who sees what',
        'The public passport behind the QR code',
        'Timeline and pricing for your range',
      ],
      questions: [
        { id: 'category', label: 'What kind of batteries do you make or sell?', type: 'pick', required: true, pass: 'Batteries', options: ['E-bike, scooter or other light vehicle (LMT)', 'Industrial, above 2 kWh', 'Electric vehicle', 'Something else'] },
        { id: 'market', label: 'Do you sell them in the EU today?', type: 'pick', pass: 'EU market', options: ['Yes, already', 'From 2027', 'We supply someone who does', 'Not sure yet'] },
        { id: 'role', label: 'Which of these describes you?', type: 'pick', pass: 'Role', options: ['Manufacturer', 'Importer or distributor', 'Cell or component supplier', 'Something else'] },
        { id: 'models', label: 'How many battery models?', type: 'pick', pass: 'Models', options: ['1 to 5', '6 to 20', 'More than 20'] },
        { id: 'today', label: 'Where does your product data live today?', type: 'multi', options: ['ERP', 'PLM', 'Spreadsheets', 'With our suppliers', 'Not sure'] },
      ],
    },
  },
  {
    id: 'RF Power',
    slug: 'rf-power',
    accent: '#B7791F',
    name: 'RF Power',
    featured: true,
    type: 'Clean energy hardware',
    icon: 'lightning',
    visual: 'rf-power',
    alt: 'The RF Power range: five portable power stations from 1 to 5 kWh, the larger three on wheels',
    heroLine: 'that powers the field.',
    short: 'Portable power stations from 1 to 5 kWh, built for industrial use.',
    description:
      'Portable LiFePO4 power stations for industrial work. Five models, from a 9kg 1 kWh unit to a 5 kWh unit on rolling wheels, each giving 220V AC power with no fuel and no fumes.',
    heroFacts: [
      { value: '1 to 5 kWh', label: 'Five models' },
      { value: 'LiFePO4', label: 'Long-life battery' },
      { value: 'From 9kg', label: 'Lightest model' },
    ],
    specs: ['220V AC, 50/60Hz', 'LiFePO4 battery', 'Battery management system', 'Rolling wheels on 3 to 5 kWh', 'Industrial grade'],
    models: [
      { name: 'RF 1kWh', image: rfp1, capacity: '1004.8Wh', rated: '500W', weight: '9kg', size: '258 × 212 × 208 mm' },
      { name: 'RF 2kWh', image: rfp2, capacity: '2016Wh', rated: '1000W', weight: '17kg', size: '258 × 260 × 268 mm' },
      { name: 'RF 3kWh', image: rfp3, capacity: '3024Wh', rated: '1500W', weight: '26kg', size: '458 × 260 × 268 mm', wheels: true },
      { name: 'RF 4kWh', image: rfp4, capacity: '4032Wh', rated: '2000W', weight: '35kg', size: '558 × 260 × 268 mm', wheels: true },
      { name: 'RF 5kWh', image: rfp5, capacity: '5040Wh', rated: '2500W', weight: '45kg', size: '658 × 260 × 268 mm', wheels: true },
    ],
    uses: [
      { icon: 'van', label: 'Food trucks' },
      { icon: 'hard-hat', label: 'Construction sites' },
      { icon: 'tent', label: 'Outdoor events' },
      { icon: 'first-aid-kit', label: 'Medical field stations' },
    ],
    links: [],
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
        'Choosing a model, 1 to 5 kWh, for your loads',
        'Quotes and bulk orders',
      ],
      questions: [
        { id: 'use', label: 'Where would RF Power work for you?', type: 'pick', required: true, pass: 'Use', options: ['Food truck or catering', 'Construction site', 'Outdoor events', 'Medical field station', 'Something else'] },
        { id: 'loads', label: 'What would you plug in?', type: 'multi', pass: 'Loads', options: ['Lights', 'Cooking equipment', 'Power tools', 'Speakers and screens', 'Medical devices', 'Laptops and charging'] },
        { id: 'hours', label: 'How long does it need to run?', type: 'pick', options: ['Up to 4 hours', '4 to 8 hours', 'A full day or more'] },
        { id: 'model', label: 'Which size are you looking at?', type: 'pick', pass: 'Model', options: ['RF 1kWh', 'RF 2kWh', 'RF 3kWh', 'RF 4kWh', 'RF 5kWh', 'Not sure yet'] },
        { id: 'units', label: 'How many units are you thinking of?', type: 'pick', pass: 'Units', options: ['1 unit', '2 to 5', '6 to 20', 'More than 20'] },
        { id: 'city', label: 'Which city would it be used in?', type: 'text', placeholder: 'For example, Bangalore' },
      ],
    },
  },
  {
    id: 'Business OS',
    slug: 'business-os',
    accent: '#E81A1A',
    name: 'Business OS',
    featured: true,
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
    featured: true,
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
    id: 'EduSphere 360',
    slug: 'edusphere-360',
    accent: '#2563EB',
    name: 'EduSphere 360',
    tab: 'EduSphere',
    type: 'School software',
    icon: 'graduation-cap',
    visual: 'edusphere',
    alt: 'One student record in EduSphere 360, read by six portals for students, teachers, families and school leaders',
    heroLine: 'that runs the whole school.',
    short: 'One platform for IB World Schools, from PYP to the Diploma.',
    description:
      'School software built for IB World Schools. Grades on the IB 1 to 7 scale, MYP criteria and the Diploma core, with one record shared by students, teachers, families and leadership, and AI tools that a teacher always reviews.',
    heroFacts: [
      { value: 'PYP · MYP · DP', label: 'All three IB programmes' },
      { value: '6 portals', label: 'One for every role' },
      { value: '1 to 7', label: 'IB grading, built in' },
    ],
    features: [
      'PYP, MYP and DP in one system',
      'MYP criteria A to D with IB grade boundaries',
      'Current and predicted grades for every DP subject',
      'TOK, Extended Essay and CAS tracking',
      'Portals for students, teachers, families and leaders',
      'AI drafts that a teacher reviews before anyone sees them',
    ],
    links: [{ label: 'Visit EduSphere', href: 'https://eduproject24.vercel.app/', external: true }],
    demo: {
      headline: 'See your whole school in one place.',
      lead: 'A 30 minute walkthrough of grading, the Diploma core and the six portals, using a sample school, never yours.',
      title: 'EduSphere 360 walkthrough',
      length: '30 min',
      formats: ['Video call', 'At your school'],
      agenda: [
        'One student record, seen from six portals',
        'MYP criteria and IB grade boundaries',
        'Current and predicted DP grades',
        'TOK, Extended Essay and CAS',
        'The AI tools, and how teachers stay in control',
      ],
      questions: [
        { id: 'role', label: 'What is your role?', type: 'pick', required: true, pass: 'Role', options: ['Head of school or principal', 'IB coordinator', 'Teacher', 'School operations', 'Something else'] },
        { id: 'programmes', label: 'Which programmes does your school run?', type: 'multi', pass: 'Programmes', options: ['PYP', 'MYP', 'DP', 'Not an IB school yet'] },
        { id: 'students', label: 'How many students?', type: 'pick', pass: 'Students', options: ['Under 300', '300 to 1,000', '1,000 to 3,000', 'Over 3,000'] },
        { id: 'focus', label: 'What should we focus on?', type: 'multi', options: ['Grading and reports', 'The Diploma core', 'Family communication', 'AI tools', 'Operations and transport'] },
      ],
    },
  },
  {
    id: 'RF SlipStream',
    slug: 'rf-slipstream',
    accent: '#4F46E5',
    name: 'RF SlipStream',
    tab: 'SlipStream',
    type: 'EV charging software',
    icon: 'charging-station',
    visual: 'slipstream',
    alt: 'A charge point connected through RF SlipStream to a driver app showing a live charging session',
    heroLine: 'that connects every charger.',
    short: 'One API that connects any EV charging network to any app.',
    description:
      'A connector SDK for EV charging. Link charge point networks to mobile and web apps through one API, with OCPP, OCPI and eMIP support, a real-time wallet, roaming between networks, and portals for drivers, operators and developers.',
    heroFacts: [
      { value: '1 API', label: 'Any charger, any app' },
      { value: 'OCPP · OCPI', label: 'Plus eMIP roaming' },
      { value: '32+', label: 'API endpoints' },
    ],
    features: [
      'OCPP 1.6J and 2.0.1 charger connections',
      'OCPI 2.2 and eMIP for roaming between networks',
      'Real-time wallet that bills as energy is used',
      'Tariffs, charge records and automated invoicing',
      'Portals for drivers, operators and developers',
      'Encryption, audit logs and GDPR-ready data handling',
    ],
    links: [{ label: 'Developer portal', href: 'https://rf-slipstream.vercel.app/', external: true }],
    demo: {
      headline: 'Connect your chargers to any app.',
      lead: 'A 30 minute walkthrough of the API, the operator portal and roaming, with a live session in the sandbox.',
      title: 'RF SlipStream walkthrough',
      length: '30 min',
      formats: ['Video call'],
      agenda: [
        'Starting a charging session through the API',
        'The operator portal: chargers, tariffs and supervision',
        'Roaming with OCPI and eMIP',
        'Wallet, charge records and invoicing',
        'Sandbox access and going live',
      ],
      questions: [
        { id: 'who', label: 'Which best describes you?', type: 'pick', required: true, pass: 'You are', options: ['Charge point operator', 'EV app or mobility service', 'Charger maker', 'Fleet operator', 'Something else'] },
        { id: 'chargers', label: 'How many charge points?', type: 'pick', pass: 'Chargers', options: ['Under 50', '50 to 500', '500 to 5,000', 'Over 5,000', 'None yet'] },
        { id: 'needs', label: 'What do you need?', type: 'multi', pass: 'Focus', options: ['OCPP connection', 'Roaming', 'Payments and wallet', 'Billing and invoicing', 'A driver app'] },
        { id: 'region', label: 'Where do you operate?', type: 'text', placeholder: 'Countries or regions' },
      ],
    },
  },
  {
    id: 'AgriTrail',
    slug: 'agritrail',
    accent: '#3F6B35',
    name: 'AgriTrail',
    type: 'Agri traceability',
    icon: 'leaf',
    visual: 'agritrail',
    alt: 'A batch of produce traced through six AgriTrail checkpoints, from farm enrolment to dispatch',
    heroLine: 'that traces every harvest.',
    short: 'Soil to shelf traceability for every batch of produce.',
    description:
      'One digital record that follows a crop from the farm plot to the shelf: enrolment, sowing, growth, harvest, factory intake and dispatch, with quality checks logged at every stage and a code buyers can scan to see the whole journey.',
    heroFacts: [
      { value: '6', label: 'Checkpoints, soil to shelf' },
      { value: 'Lot ID', label: 'On every batch' },
      { value: 'Scan', label: 'To trace any pack' },
    ],
    features: [
      'Farm and plot enrolment with GPS and soil data',
      'Nursery, growth and harvest records for each batch',
      'Intake checks for moisture and residues',
      'Lot IDs that follow produce through processing',
      'Dispatch records tied to every shipment',
      'A scan-to-trace page for buyers and shoppers',
    ],
    links: [{ label: 'agritrail.in', href: 'https://www.agritrail.in/', external: true }],
    demo: {
      headline: 'Follow one batch from soil to shelf.',
      lead: 'A 30 minute walkthrough of a batch moving through all six checkpoints, from farm enrolment to the scan a buyer sees.',
      title: 'AgriTrail walkthrough',
      length: '30 min',
      formats: ['Video call', 'At your facility'],
      agenda: [
        'Enrolling farms and plots',
        'Recording growth and harvest for a batch',
        'Intake quality checks and Lot IDs',
        'Dispatch and shipment records',
        'What a buyer sees when they scan',
      ],
      questions: [
        { id: 'who', label: 'Which best describes you?', type: 'pick', required: true, pass: 'You are', options: ['Food or agri processor', 'Exporter', 'Farmer group or FPO', 'Retailer or brand', 'Something else'] },
        { id: 'crop', label: 'Which produce?', type: 'text', placeholder: 'For example, coconut', pass: 'Produce' },
        { id: 'farms', label: 'How many farms supply you?', type: 'pick', pass: 'Farms', options: ['Under 50', '50 to 500', 'Over 500', 'Not sure'] },
        { id: 'focus', label: 'What matters most?', type: 'multi', options: ['Export compliance', 'Organic certification', 'Quality checks', 'Telling buyers the story'] },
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
    links: [],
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
    featured: true,
    tab: 'RF Cattle',
    type: 'Livestock IoT',
    icon: 'cow',
    visual: 'rf-cattle',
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

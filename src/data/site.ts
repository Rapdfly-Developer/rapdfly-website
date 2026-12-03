import { practices } from './services';
export const site = {
  name: 'Rapdfly',
  legal: 'Rapdfly Private Limited',
  url: 'https://www.rapdfly.com',
  title: 'Rapdfly | ERP, AI, IoT and Cloud Company in Bangalore, India',
  description:
    'ISO-certified technology company in Bangalore. ERP, SAP, Odoo, Salesforce, AI, IoT and cloud for enterprises in India, Germany and the US, plus RF Power.',
  founded: 2018,
};

export const contact = {
  phone: '+91 96290 51083',
  tel: '+919629051083',
  email: 'gowtham@rapdfly.com',
  hours: 'Mon to Fri, 9:00 to 18:30 IST',
  area: 'HSR Layout, Bangalore',
  address: 'No. 29/A (E), 27th Main Rd, 1st Sector, HSR Layout, Bangalore 560102',
  /** Germany office */
  deArea: 'Frankfurt am Main, Germany',
  deAddress: 'Mathilde-Maier-Str. 8, 60326 Frankfurt am Main, Germany',
  /** The same address without the country, for places that show a flag instead */
  deStreet: 'Mathilde-Maier-Str. 8, 60326 Frankfurt am Main',
  linkedin: 'https://www.linkedin.com/in/rapdfly-private-limited-60b169230',
  instagram: 'https://www.instagram.com/rapdfly_private_limited',
  businessOs: 'https://app.rapdfly.com/',
};

/** Sections of the home page. Nav links point at the ones with `nav: true`. */
export const sections = [
  { id: 'top', name: 'Home' },
  { id: 'products', name: 'Products', nav: true },
  { id: 'services', name: 'Services', nav: true },
  { id: 'process', name: 'How we work', nav: true },
  { id: 'certifications', name: 'Certifications' },
  { id: 'contact', name: 'Contact' },
];

export const stats = [
  { value: '2018', label: 'Founded in Bangalore' },
  { count: 50, suffix: '+', label: 'Projects delivered' },
  { count: practices.reduce((n, p) => n + p.services.length, 0), label: 'Services across four practices' },
  { count: 99, suffix: '%', label: 'Client satisfaction' },
];

/** Platforms strip. `logo` is a file in src/assets/logos (official Simple Icons marks).
    `label` adds the product name beside marks that are a symbol only.
    `scale` evens out optical size between wide wordmarks and square symbols. */
export const platforms = [
  { name: 'Amazon Web Services', logo: 'amazonwebservices', color: '#FF9900', scale: 1.15 },
  { name: 'IBM Cloud', logo: 'ibm', color: '#0F62FE', scale: 0.9, label: 'Cloud' },
  { name: 'Microsoft Azure', logo: 'microsoftazure', color: '#0078D4', scale: 0.85, label: 'Microsoft Azure' },
  { name: 'Google Cloud', logo: 'googlecloud', color: '#4285F4', scale: 0.85, label: 'Google Cloud' },
  { name: 'Salesforce', logo: 'salesforce', color: '#00A1E0', scale: 1, label: 'Salesforce' },
  { name: 'SAP', logo: 'sap', color: '#0FAAFF', scale: 1 },
  { name: 'Zoho', logo: 'zoho', color: '#E42527', scale: 0.95 },
  { name: 'Odoo', logo: 'odoo', color: '#714B67', scale: 0.8 },
  { name: 'UiPath', logo: 'uipath', color: '#FA4616', scale: 0.85 },
  { name: 'Power BI', logo: 'powerbi', color: '#F2C811', scale: 0.85, label: 'Power BI' },
];

/** Clients. `slug` is the logo file in src/assets/clients. `scale` evens out
    optical size; `white` marks a logo made for dark backgrounds. */
export interface Client { name: string; slug: string; makes: string; country: string; region: 'Europe' | 'United States'; scale?: number; white?: boolean }
export const clients: Client[] = [
  { name: 'Otto Zimmermann', slug: 'otto-zimmermann', makes: 'Brake discs and pads', country: 'Germany', region: 'Europe' },
  { name: 'REINER', slug: 'reiner', makes: 'Marking and stamping devices', country: 'Germany', region: 'Europe' },
  { name: 'InfraTec', slug: 'infratec', makes: 'Infrared cameras and sensors', country: 'Germany', region: 'Europe' },
  { name: 'Lutz-Jesco', slug: 'lutz-jesco', makes: 'Dosing pumps and water treatment', country: 'Germany', region: 'Europe', scale: 1.2 },
  { name: 'Heinrichs', slug: 'heinrichs', makes: 'Flow measurement', country: 'Germany', region: 'Europe' },
  { name: 'Blechwarenfabrik Limburg', slug: 'blechwaren-limburg', makes: 'Metal packaging', country: 'Germany', region: 'Europe', scale: 1.5 },
  { name: 'Ecolean', slug: 'ecolean', makes: 'Liquid food packaging', country: 'Sweden', region: 'Europe' },
  { name: 'Dallas Plastics', slug: 'dallas-plastics', makes: 'Plastic film packaging', country: 'United States', region: 'United States', scale: 1.5 },
  { name: 'Fredon', slug: 'fredon', makes: 'Precision machined parts', country: 'United States', region: 'United States', white: true },
  { name: 'Flexial', slug: 'flexial', makes: 'Flexible metal hose', country: 'United States', region: 'United States', white: true },
  { name: 'actnano', slug: 'actnano', makes: 'Protective nanocoatings', country: 'United States', region: 'United States' },
  { name: 'Scholle IPN', slug: 'scholle-ipn', makes: 'Bag-in-box packaging', country: 'United States', region: 'United States' },
];

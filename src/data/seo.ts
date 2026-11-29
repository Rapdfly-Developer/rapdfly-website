/* Search and answer-engine data. Everything here is built from the same content
   the pages show, so the structured data never says something the page does not.
   - faq: shown on the home page and published as FAQPage, written as short,
     direct answers that search and AI assistants can quote as they are.
   - organization / website: on every page.
   - helpers for products, services and breadcrumbs. */
import { site, contact, clients } from './site';
import { practices } from './services';
import { products } from './products';
import { founders } from './about';

const url = site.url;
const countries = [...new Set(clients.map(c => c.country))];
const allServices = practices.flatMap(p => p.services.map(s => s.name));

export const faq = [
  {
    q: 'What does Rapdfly do?',
    a: `Rapdfly is an ISO-certified technology company in Bangalore, India. It implements and supports enterprise systems (ERP, CRM, SAP, Odoo, Salesforce and Zoho), builds AI, IoT, robotic process automation and digital twin solutions, runs cloud on AWS and IBM Cloud, and makes its own products, including RF Power portable power stations, Business OS and RF Health.`,
  },
  {
    q: 'Where is Rapdfly based?',
    a: `Rapdfly Private Limited is based in HSR Layout, Bangalore, Karnataka, India, with an office in Frankfurt am Main, Germany, and has been in business since ${site.founded}. It works with clients in India, ${countries.filter(c => c !== 'India').join(', ').replace(/, ([^,]*)$/, ' and $1')}.`,
  },
  {
    q: 'Does Rapdfly work with clients outside India?',
    a: `Yes. Rapdfly works with manufacturers in Germany, the United States and Sweden, including ${clients.slice(0, 5).map(c => c.name).join(', ')}, and others. Teams work on site, remotely or both.`,
  },
  {
    q: 'Is Rapdfly ISO certified?',
    a: 'Yes. Rapdfly is certified to ISO 9001:2015 for quality management and ISO/IEC 27001:2022 for information security management, both independently assessed by QRO and valid until November 2029.',
  },
  {
    q: 'Which ERP and CRM platforms does Rapdfly implement?',
    a: 'Rapdfly implements, migrates and supports SAP (including S/4HANA and RISE), Odoo, Salesforce and Zoho, and builds custom ERP, hospital management (HMIS) and maintenance management (CMMS) systems.',
  },
  {
    q: 'What is RF Power?',
    a: 'RF Power is a range of five portable LiFePO4 power stations from Rapdfly, from 1 kWh to 5 kWh, giving 220V AC output with no fuel and no fumes. The lightest weighs 9 kg; the 3, 4 and 5 kWh models are on wheels. They are built for construction sites, events, food trucks and field work.',
  },
  {
    q: 'How does an engagement with Rapdfly work?',
    a: 'Every project follows four steps: discovery, a written proposal with timeline and fixed budget, a named team, then delivery with handover and support after go-live. Clients can choose an on-demand team, a dedicated team, a hybrid team or consulting only.',
  },
  {
    q: 'How do I contact Rapdfly?',
    a: `Email ${contact.email} or call ${contact.phone}, ${contact.hours}. You can also book a product demo on rapdfly.com.`,
  },
];

export const organization = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': `${url}/#organization`,
  name: site.name,
  legalName: site.legal,
  url,
  logo: `${url}/logo.svg`,
  image: `${url}/og.png`,
  description: site.description,
  foundingDate: String(site.founded),
  email: contact.email,
  telephone: contact.phone,
  address: [
    {
      '@type': 'PostalAddress',
      streetAddress: 'No. 29/A (E), 27th Main Rd, 1st Sector, HSR Layout',
      addressLocality: 'Bangalore',
      addressRegion: 'Karnataka',
      postalCode: '560102',
      addressCountry: 'IN',
    },
    {
      '@type': 'PostalAddress',
      streetAddress: 'Mathilde-Maier-Str. 8',
      addressLocality: 'Frankfurt am Main',
      addressRegion: 'Hesse',
      postalCode: '60326',
      addressCountry: 'DE',
    },
  ],
  areaServed: ['India', ...countries].map(name => ({ '@type': 'Country', name })),
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: contact.email, telephone: contact.phone, availableLanguage: ['English'] },
  sameAs: [contact.linkedin, contact.instagram],
  founder: founders.map(f => ({ '@type': 'Person', name: f.name, jobTitle: f.role, sameAs: f.linkedin })),
  knowsAbout: allServices,
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', name: 'ISO 9001:2015 Quality Management System', credentialCategory: 'certification', recognizedBy: { '@type': 'Organization', name: 'QRO' } },
    { '@type': 'EducationalOccupationalCredential', name: 'ISO/IEC 27001:2022 Information Security Management System', credentialCategory: 'certification', recognizedBy: { '@type': 'Organization', name: 'QRO' } },
  ],
};

export const website = {
  '@type': 'WebSite',
  '@id': `${url}/#website`,
  url,
  name: site.name,
  publisher: { '@id': `${url}/#organization` },
  inLanguage: 'en',
};

export const faqPage = {
  '@type': 'FAQPage',
  mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export const serviceCatalog = {
  '@type': 'OfferCatalog',
  name: 'Rapdfly services',
  itemListElement: practices.map(p => ({
    '@type': 'OfferCatalog',
    name: p.name,
    itemListElement: p.services.map(s => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.name, description: s.description, provider: { '@id': `${url}/#organization` }, areaServed: ['India', ...countries] },
    })),
  })),
};

export const productNode = (p: (typeof products)[number]) => ({
  '@type': 'Product',
  '@id': `${url}/demo/${p.slug}#product`,
  name: p.name,
  description: p.description,
  category: p.type,
  brand: { '@type': 'Brand', name: site.name },
  manufacturer: { '@id': `${url}/#organization` },
  url: `${url}/demo/${p.slug}`,
});

export const productList = {
  '@type': 'ItemList',
  name: 'Rapdfly products',
  itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: productNode(p) })),
};

export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: `${url}${t.path}` })),
});

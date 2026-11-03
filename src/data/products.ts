import type { ImageMetadata } from 'astro';
import bosImg from '../assets/images/hero-built-for-enterprise.webp';
import powerImg from '../assets/images/rfpower-hero.png';
import huskImg from '../assets/images/husk-wood-hero.png';
import earlyImg from '../assets/images/hero-connected-everything.webp';
import foodtruck from '../assets/images/rfpower-foodtruck.png';
import construction from '../assets/images/rfpower-construction.png';
import outdoor from '../assets/images/rfpower-outdoor.png';
import medical from '../assets/images/rfpower-medical.png';

export interface Fact { value?: string; count?: number; unit?: string; label: string }
export interface Product {
  id: string;            // also the demo form value
  name: string;
  type: string;
  icon: string;          // Phosphor icon name
  image: ImageMetadata;
  alt: string;
  heroLine: string;      // completes "We build technology ..."
  short: string;
  description: string;
  heroFacts: Fact[];
  facts?: Fact[];
  specs?: string[];
  uses?: { image: ImageMetadata; label: string }[];
  features?: string[];
  live?: boolean;
  links: { label: string; href: string; external?: boolean }[];
  demoTopics: string[];
}

export const products: Product[] = [
  {
    id: 'Business OS',
    name: 'Business OS',
    type: 'Software',
    icon: 'app-window',
    image: bosImg,
    alt: 'Operations team using Rapdfly Business OS dashboards',
    heroLine: 'that runs as one.',
    short: 'Customers, operations and reporting in one workspace.',
    description:
      'Our operating system for growing companies: customers, operations and reporting in one place, built from what we learned delivering ERP and CRM for others.',
    heroFacts: [
      { value: 'CRM', label: 'Sales and customers' },
      { value: 'Ops', label: 'Day-to-day operations' },
      { value: 'Live', label: 'app.rapdfly.com' },
    ],
    live: true,
    links: [{ label: 'Sign in', href: 'https://app.rapdfly.com/', external: true }],
    demoTopics: ['CRM and sales', 'Operations', 'Reporting', 'Integrations', 'Pricing'],
  },
  {
    id: 'RF Power',
    name: 'RF Power',
    type: 'Clean energy hardware',
    icon: 'lightning',
    image: powerImg,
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
      { image: foodtruck, label: 'Food trucks' },
      { image: construction, label: 'Construction sites' },
      { image: outdoor, label: 'Outdoor events' },
      { image: medical, label: 'Medical field stations' },
    ],
    links: [{ label: 'Full specifications', href: '/projects.html' }],
    demoTopics: ['Runtime and loads', 'On-site trial', 'Bulk orders', 'Charging', 'Pricing'],
  },
  {
    id: 'Husk Wood Platform',
    name: 'Husk Wood Platform',
    type: 'Agri-tech and IoT',
    icon: 'plant',
    image: huskImg,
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
    demoTopics: ['Process walkthrough', 'Output quality', 'Plant setup', 'Carbon credits', 'Pricing'],
  },
];

/** Shown only when someone asks for early access to an unreleased product. */
export const earlyAccess = {
  id: 'Early access',
  name: 'Early access',
  type: 'Coming soon',
  image: earlyImg,
  short: 'An early look at what we are building next.',
  demoTopics: ['Product roadmap', 'Pilot programme', 'Partnership'],
};

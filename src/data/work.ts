import type { ImageMetadata } from 'astro';

const img = import.meta.glob<{ default: ImageMetadata }>('../assets/images/services/*.png', { eager: true });
const pic = (name: string) => img[`../assets/images/services/${name}.png`].default;

export interface CaseStudy {
  sector: string; title: string; client: string; image: ImageMetadata;
  count: number; unit: string; outcome: string; second: string; stack: string[];
}

export const cases: CaseStudy[] = [
  { sector: 'Healthcare', title: 'Hospital network EHR platform', client: 'Multi-location hospital group, 500+ beds', image: pic('hmms'), count: 50, unit: '%', outcome: 'shorter patient waits, with smart scheduling, live patient tracking, pharmacy and insurance billing in one system.', second: '99.9% uptime across 3 hospitals, fully HL7/FHIR compliant.', stack: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'HL7/FHIR'] },
  { sector: 'Manufacturing', title: 'Manufacturing ERP suite', client: 'Mid-size manufacturing firm', image: pic('erp'), count: 35, unit: '%', outcome: 'lower operational overhead in the first year, across procurement, production, inventory and finance.', second: 'Real-time inventory accuracy up to 98%.', stack: ['Vue.js', 'Python', 'Oracle DB', 'Azure'] },
  { sector: 'Banking and finance', title: 'Enterprise risk dashboard', client: 'Leading NBFC', image: pic('erm'), count: 60, unit: '%', outcome: 'faster risk identification, with live compliance tracking and risk heat maps.', second: '12 regulatory reports automated every month.', stack: ['Angular', 'Java', 'MongoDB', 'Power BI'] },
  { sector: 'Real estate', title: 'Smart facility operations', client: 'Commercial portfolio, 2M sq ft', image: pic('fmms'), count: 28, unit: '%', outcome: 'lower energy costs, with IoT sensors and predictive maintenance alerts across every building.', second: 'Maintenance response time halved.', stack: ['React Native', 'Node.js', 'InfluxDB', 'IoT'] },
  { sector: 'Retail', title: 'AI-powered sales CRM', client: 'Fast-growing retail brand', image: pic('crm'), count: 42, unit: '%', outcome: 'more sales conversions, with AI lead scoring, a 360° customer view and automated WhatsApp and email follow-ups.', second: 'Customer response time under 2 minutes.', stack: ['Next.js', 'FastAPI', 'Redis', 'Salesforce API'] },
  { sector: 'Wholesale distribution', title: 'Executive intelligence system', client: 'Wholesale distribution group', image: pic('eis'), count: 4, unit: ' hrs', outcome: 'for board reporting, down from 3 days, with cross-department KPI dashboards and predictive analytics.', second: '12 departments unified on one data platform.', stack: ['Power BI', 'Azure Synapse', 'Python', 'SQL Server'] },
];

export const steps = [
  { label: 'Discovery', title: 'We listen first.', text: 'Requirements and scope, then the solution options that genuinely fit your goals, budget and constraints.', gets: [['file-text', 'Scope summary'], ['list-checks', 'Options']] },
  { label: 'Proposal', title: 'Everything on paper.', text: 'Technology, timeline, budget and team composition, documented and shared before any work starts. No hidden costs.', gets: [['calendar-check', 'Timeline'], ['currency-inr', 'Fixed budget']] },
  { label: 'Resourcing', title: 'The right people.', text: 'A team assembled for the exact skills your project needs, on site, remote or both.', gets: [['users-three', 'Named team']] },
  { label: 'Engagement', title: 'Delivery, then we stay.', text: 'Regular reviews and milestones, a formal handover with knowledge transfer, and support after go-live.', gets: [['handshake', 'Handover'], ['lifebuoy', 'Support']] },
];

export const models = ['On demand team', 'Dedicated team', 'Hybrid', 'Consulting'];

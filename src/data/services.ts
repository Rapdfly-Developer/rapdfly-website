import type { ImageMetadata } from 'astro';

const img = import.meta.glob<{ default: ImageMetadata }>('../assets/images/services/*.png', { eager: true });
const pic = (name: string) => img[`../assets/images/services/${name}.png`].default;

export interface Service { name: string; icon: string; image: ImageMetadata; description: string; points: string[]; isNew?: boolean; logo?: string }
export interface Practice { id: string; name: string; services: Service[] }

export const practices: Practice[] = [
  {
    id: 'enterprise',
    name: 'Enterprise IT',
    services: [
      { name: 'ERP', icon: 'tree-structure', image: pic('erp'), description: 'Unify finance, supply chain, manufacturing, HR and operations on one platform, with full visibility and control.', points: ['Finance and accounting', 'Supply chain and inventory', 'HR, payroll and workforce', 'Real-time analytics'] },
      { name: 'HMMS', icon: 'first-aid-kit', image: pic('hmms'), description: 'End-to-end hospital management: patient records, appointments, pharmacy, labs and billing in one platform.', points: ['EMR / EHR records', 'Appointments and scheduling', 'Pharmacy and labs', 'Insurance and billing'] },
      { name: 'FMMS', icon: 'buildings', image: pic('fmms'), description: 'Assets, maintenance, space planning and energy monitoring for commercial and industrial facilities.', points: ['Asset lifecycle', 'Preventive maintenance', 'Work orders', 'Energy monitoring and IoT'] },
      { name: 'EIS', icon: 'chart-line-up', image: pic('eis'), description: 'Decision support from integrated enterprise data: executive dashboards and cross-department intelligence.', points: ['Executive dashboards', 'KPI and OKR monitoring', 'Data warehousing', 'Predictive reporting'] },
      { name: 'ERM', icon: 'shield-check', image: pic('erm'), description: 'Identify, assess and reduce risk with automated compliance tracking, audits and live risk heat maps.', points: ['Risk assessment', 'Compliance and audit', 'Incident management', 'Regulatory reporting'] },
    ],
  },
  {
    id: 'tech',
    name: 'Technology',
    services: [
      { name: 'Artificial intelligence', icon: 'sparkle', image: pic('artificial-intelligence'), description: 'Machine learning built for your context, from training data pipelines to production systems.', points: ['Model development', 'Training and optimisation', 'NLP and computer vision', 'AI integration and APIs'] },
      { name: 'Internet of Things', icon: 'cpu', image: pic('iot'), description: 'Connected devices and data pipelines that turn raw sensor signals into decisions and automation.', points: ['IoT architecture', 'Device firmware', 'Real-time pipelines', 'Dashboards and alerts'] },
      { name: 'Robotics and RPA', icon: 'robot', image: pic('robotics-rpa'), description: 'Bots that remove repetitive manual work, cut errors and free your team for higher-value work.', points: ['Bot development', 'Process design', 'UiPath / Automation Anywhere', 'Workflow orchestration'] },
      { name: 'Salesforce', icon: 'handshake', image: pic('salesforce'), description: 'Full-lifecycle Salesforce: health checks, implementation, migrations, integration and configuration.', points: ['Health checks', 'Implementation and migration', 'Custom configuration', 'Integration'] },
      { name: 'SAP', icon: 'stack', image: pic('sap'), description: 'SAP implementations, roll-outs, cloud migrations and upgrades for businesses of every size.', points: ['S/4HANA implementation', 'Cloud migration (RISE)', 'Upgrades and roll-outs', 'Module configuration'] },
      { name: 'Zoho', icon: 'squares-four', image: pic('zoho'), description: 'The full Zoho suite implemented and tuned, from CRM and sales automation to migrations.', points: ['Zoho CRM', 'Sales and marketing automation', 'Migration and health checks', 'Custom workflows'] },
      { name: 'Odoo', icon: 'circles-four', image: pic('erp'), isNew: true, description: 'Odoo ERP and CRM implemented, customised, migrated and integrated with the systems you already run.', points: ['Implementation', 'Custom modules', 'Migration and upgrades', 'Integrations'] },
    ],
  },
  {
    id: 'consult',
    name: 'Consulting',
    services: [
      { name: 'E-Commerce', icon: 'storefront', image: pic('e-commerce'), description: 'A robust commerce platform and the strategy to grow a digital business in a fast-moving market.', points: ['Platform architecture', 'Commerce strategy', 'Conversion optimisation', 'Marketplace integrations'] },
      { name: 'Sales and marketing', icon: 'megaphone-simple', image: pic('sales-marketing'), description: 'Targeted strategies across online and offline channels for organic growth and measurable ROI.', points: ['Go-to-market strategy', 'Market research', 'Campaigns', 'Lead generation'] },
      { name: 'Branding', icon: 'pen-nib', image: pic('branding'), description: 'The building blocks of your brand: identity, visual language, motion and messaging.', points: ['Brand identity', 'Style guides', 'Animation and motion', 'Brand voice'] },
      { name: 'CRM', icon: 'users-three', image: pic('crm'), description: 'CRM that changes how you attract, keep and delight customers, and raises lifetime value.', points: ['CRM setup', 'Customer journey mapping', 'Retention strategy', 'Analytics'] },
      { name: 'Logistics and supply chain', icon: 'truck', image: pic('logistics-supply-chain'), description: 'From packaging to last mile, process flows and team coordination that hold up under pressure.', points: ['Supply chain mapping', 'Last-mile strategy', 'Process optimisation', 'Vendor management'] },
      { name: 'Website development', icon: 'browser', image: pic('website-development'), description: 'Websites that carry your brand and values, fast and responsive on every device.', points: ['UI/UX design', 'Responsive build', 'CMS integration', 'SEO and performance'] },
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud',
    services: [
      { name: 'AWS', icon: 'cloud', logo: 'amazonwebservices', image: pic('cloud-solutions'), description: 'Accounts, landing zones and workloads provisioned through Rapdfly, then migrated, secured and run by the same team.', points: ['Provisioning and billing through us', 'Migration and modernisation', '24/7 monitoring', 'Monthly cost reviews'] },
      { name: 'IBM Cloud', icon: 'cloud', logo: 'ibm', image: pic('cloud-solutions'), description: 'IBM Cloud capacity for regulated and hybrid workloads, set up and managed end to end.', points: ['Provisioning and billing through us', 'Hybrid and on-premise connectivity', 'Compliance-ready architecture', 'Managed operations'] },
      { name: 'Azure and Google Cloud', icon: 'arrows-left-right', image: pic('cloud-solutions'), description: 'Migrations to Microsoft Azure or Google Cloud when that is the right home for a workload.', points: ['Migration strategy', 'Lift and shift or re-platform', 'Data migration', 'Cut-over planning'] },
      { name: 'Infrastructure as code', icon: 'code', image: pic('cloud-solutions'), description: 'Repeatable environments defined in code and reviewed like any other change.', points: ['Terraform and CloudFormation', 'CI/CD pipelines', 'Environment parity', 'Change review'] },
      { name: 'Cost optimisation', icon: 'coins', image: pic('cloud-solutions'), description: 'Find and cut waste across any cloud, without slowing teams down.', points: ['Usage and spend audit', 'Rightsizing', 'Reserved capacity planning', 'Budget alerts'] },
    ],
  },
];

/** Grouped list for the contact form's service dropdown. */
export const serviceOptions = practices.map(p => ({ group: p.name, options: p.services.map(s => s.name) }));

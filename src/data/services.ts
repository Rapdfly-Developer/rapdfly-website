
export interface Service { name: string; icon: string; description: string; points: string[]; isNew?: boolean; logo?: string; link?: { label: string; href: string } }
export interface Practice { id: string; name: string; services: Service[] }

export const practices: Practice[] = [
  {
    id: 'enterprise',
    name: 'Enterprise IT',
    services: [
      { name: 'Digital Product Passport', icon: 'qr-code', description: 'Passports for products sold in the EU, battery passports first: we gather the data and proof, check it against the rules and publish a signed passport behind a QR code.', points: ['EU Battery Regulation and ESPR', 'Supplier data and evidence', 'QR code on every item', "Kept current over the product's life"], link: { label: 'How our passport service works', href: '/#dpp' } },
      { name: 'ERP', icon: 'tree-structure', description: 'Unify finance, supply chain, manufacturing, HR and operations on one platform, with full visibility and control.', points: ['Finance and accounting', 'Supply chain and inventory', 'HR, payroll and workforce', 'Real-time analytics'] },
      { name: 'HMIS', icon: 'first-aid-kit', description: 'End-to-end hospital management: patient records, appointments, pharmacy, labs and billing in one platform.', points: ['EMR / EHR records', 'Appointments and scheduling', 'Pharmacy and labs', 'Insurance and billing'] },
      { name: 'CMMS', icon: 'buildings', description: 'Assets, maintenance, space planning and energy monitoring for commercial and industrial facilities.', points: ['Asset lifecycle', 'Preventive maintenance', 'Work orders', 'Energy monitoring and IoT'] },
      { name: 'EIS', icon: 'chart-line-up', description: 'Decision support from integrated enterprise data: executive dashboards and cross-department intelligence.', points: ['Executive dashboards', 'KPI and OKR monitoring', 'Data warehousing', 'Predictive reporting'] },
      { name: 'ERM', icon: 'shield-check', description: 'Identify, assess and reduce risk with automated compliance tracking, audits and live risk heat maps.', points: ['Risk assessment', 'Compliance and audit', 'Incident management', 'Regulatory reporting'] },
      { name: 'SAP', icon: 'stack', description: 'SAP implementations, roll-outs, cloud migrations and upgrades for businesses of every size.', points: ['S/4HANA implementation', 'Cloud migration (RISE)', 'Upgrades and roll-outs', 'Module configuration'] },
      { name: 'Odoo', icon: 'circles-four', description: 'Odoo ERP and CRM implemented, customised, migrated and integrated with the systems you already run.', points: ['Implementation', 'Custom modules', 'Migration and upgrades', 'Integrations'] },
    ],
  },
  {
    id: 'tech',
    name: 'Technology',
    services: [
      { name: 'Artificial intelligence', icon: 'sparkle', description: 'Machine learning built for your context, from training data pipelines to production systems.', points: ['Model development', 'Training and optimisation', 'NLP and computer vision', 'AI integration and APIs'] },
      { name: 'Internet of Things', icon: 'cpu', description: 'Connected devices and data pipelines that turn raw sensor signals into decisions and automation.', points: ['IoT architecture', 'Device firmware', 'Real-time pipelines', 'Dashboards and alerts'] },
      { name: 'Robotics and RPA', icon: 'robot', description: 'Bots that remove repetitive manual work, cut errors and free your team for higher-value work.', points: ['Bot development', 'Process design', 'UiPath / Automation Anywhere', 'Workflow orchestration'] },
      { name: 'Salesforce', icon: 'handshake', description: 'Full-lifecycle Salesforce: health checks, implementation, migrations, integration and configuration.', points: ['Health checks', 'Implementation and migration', 'Custom configuration', 'Integration'] },
      { name: 'Zoho', icon: 'squares-four', description: 'The full Zoho suite implemented and tuned, from CRM and sales automation to migrations.', points: ['Zoho CRM', 'Sales and marketing automation', 'Migration and health checks', 'Custom workflows'] },
      { name: 'Industry 5.0', icon: 'factory', description: 'Factories built around the people who run them: human-centric, sustainable and resilient, as set out in the Industry 5.0 approach of the European Commission.', points: ['People and cobots working together', 'Energy and resource tracking', 'Resilient, traceable supply chains', 'Worker safety and skills tools'], link: { label: 'Industry 5.0 at the European Commission', href: 'https://research-and-innovation.ec.europa.eu/research-area/industrial-research-and-innovation/industry-50_en' } },
      { name: 'Digital twin', icon: 'cube-transparent', description: 'A live virtual copy of your plant, assets or process, fed by real sensor data, so you can test a change before you make it.', points: ['Asset and plant models', 'Live IoT data sync', 'What-if simulation', 'Predictive maintenance'] },
    ],
  },
  {
    id: 'consult',
    name: 'Consulting',
    services: [
      { name: 'E-Commerce', icon: 'storefront', description: 'A robust commerce platform and the strategy to grow a digital business in a fast-moving market.', points: ['Platform architecture', 'Commerce strategy', 'Conversion optimisation', 'Marketplace integrations'] },
      { name: 'Sales and marketing', icon: 'megaphone-simple', description: 'Targeted strategies across online and offline channels for organic growth and measurable ROI.', points: ['Go-to-market strategy', 'Market research', 'Campaigns', 'Lead generation'] },
      { name: 'Branding', icon: 'pen-nib', description: 'The building blocks of your brand: identity, visual language, motion and messaging.', points: ['Brand identity', 'Style guides', 'Animation and motion', 'Brand voice'] },
      { name: 'CRM', icon: 'users-three', description: 'CRM that changes how you attract, keep and delight customers, and raises lifetime value.', points: ['CRM setup', 'Customer journey mapping', 'Retention strategy', 'Analytics'] },
      { name: 'Logistics and supply chain', icon: 'truck', description: 'From packaging to last mile, process flows and team coordination that hold up under pressure.', points: ['Supply chain mapping', 'Last-mile strategy', 'Process optimisation', 'Vendor management'] },
      { name: 'Website development', icon: 'browser', description: 'Websites that carry your brand and values, fast and responsive on every device.', points: ['UI/UX design', 'Responsive build', 'CMS integration', 'SEO and performance'] },
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud',
    services: [
      { name: 'AWS', icon: 'cloud', logo: 'amazonwebservices', description: 'Accounts, landing zones and workloads provisioned through Rapdfly, then migrated, secured and run by the same team.', points: ['Provisioning and billing through us', 'Migration and modernisation', '24/7 monitoring', 'Monthly cost reviews'] },
      { name: 'IBM Cloud', icon: 'cloud', logo: 'ibm', description: 'IBM Cloud capacity for regulated and hybrid workloads, set up and managed end to end.', points: ['Provisioning and billing through us', 'Hybrid and on-premise connectivity', 'Compliance-ready architecture', 'Managed operations'] },
      { name: 'Azure and Google Cloud', icon: 'arrows-left-right', description: 'Migrations to Microsoft Azure or Google Cloud when that is the right home for a workload.', points: ['Migration strategy', 'Lift and shift or re-platform', 'Data migration', 'Cut-over planning'] },
      { name: 'Infrastructure as code', icon: 'code', description: 'Repeatable environments defined in code and reviewed like any other change.', points: ['Terraform and CloudFormation', 'CI/CD pipelines', 'Environment parity', 'Change review'] },
      { name: 'Cost optimisation', icon: 'coins', description: 'Find and cut waste across any cloud, without slowing teams down.', points: ['Usage and spend audit', 'Rightsizing', 'Reserved capacity planning', 'Budget alerts'] },
    ],
  },
];

/** Grouped list for the contact form's service dropdown. */
export const serviceOptions = practices.map(p => ({ group: p.name, options: p.services.map(s => s.name) }));

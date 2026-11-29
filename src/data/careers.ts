/** Open roles. Leave empty when nothing is open; the page is designed for both. */
export interface Role {
  title: string;
  type: string;
  summary: string;
  skills: string[];
  aiPlus: string;
}
export const openRoles: Role[] = [];

/** Roles we hire for most often. Shown as "not open right now" when openRoles is empty. */
export const usualRoles: Role[] = [
  {
    title: 'Frontend developer',
    type: 'Full-time, freshers and experienced',
    summary: 'Build fast, careful interfaces for enterprise web apps, working closely with designers and backend engineers.',
    skills: ['HTML, CSS and modern JavaScript', 'React or Vue', 'Responsive, cross-browser work', 'REST APIs and JSON', 'Git', 'An eye for UI detail'],
    aiPlus: 'AI-assisted development tools, LLM-powered UI, conversational interfaces.',
  },
  {
    title: 'Backend developer',
    type: 'Full-time, freshers and experienced',
    summary: 'Design the APIs, databases and services behind platforms that large organisations depend on.',
    skills: ['Python, Node.js, Java or similar', 'REST API design', 'PostgreSQL, MySQL or NoSQL', 'AWS, Azure or GCP', 'Security and data protection', 'Microservices, a plus'],
    aiPlus: 'LLM APIs, RAG pipelines, vector databases, ML models in production.',
  },
  {
    title: 'Project manager',
    type: 'Full-time, freshers and experienced',
    summary: 'Lead enterprise projects from kickoff to go-live: teams, timelines, risks and client expectations.',
    skills: ['Planning and stakeholder communication', 'Agile, Scrum or Waterfall', 'Timelines, risk and resourcing', 'Jira, Trello, Asana or MS Project', 'Client-facing experience', 'PMP, PRINCE2 or CSM, a plus'],
    aiPlus: 'AI-powered PM tools, LLMs for documentation and reporting, AI/ML project delivery.',
  },
];

/** What working at Rapdfly is like, from the current careers page. */
export const life = [
  { icon: 'briefcase', title: 'Real projects from day one', text: 'Everyone, freshers included, works on live enterprise systems for paying clients.' },
  { icon: 'sparkle', title: 'AI tools at work', text: 'Every role uses AI tools day to day, and we show you how we use them.' },
  { icon: 'chalkboard-teacher', title: 'Mentorship and growth', text: 'You learn from the founders and senior engineers, with certifications and regular knowledge sessions.' },
  { icon: 'users-three', title: 'Direct access', text: 'No layers of managers. You talk to the founders and the client team directly.' },
  { icon: 'clock-countdown', title: 'Flexible working', text: 'We judge the work, not the hours. Timings are flexible as long as deliveries land.' },
  { icon: 'buildings', title: 'Enterprise exposure', text: 'ERP, cloud, CRM and AI projects for mid-sized and large companies, the kind of work that is hard to get early in a career.' },
];

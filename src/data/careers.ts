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
  { icon: 'briefcase', title: 'Real projects from day one', text: 'No make-work tasks. Freshers and veterans alike work on live enterprise systems for real clients.' },
  { icon: 'sparkle', title: 'AI-first culture', text: 'Every role uses AI tools. We help you learn the latest AI-assisted ways of working, so you grow faster.' },
  { icon: 'chalkboard-teacher', title: 'Mentorship and growth', text: 'Learn directly from the founders and senior engineers, with knowledge sessions, certifications and hands-on guidance.' },
  { icon: 'users-three', title: 'A collaborative team', text: 'Flat hierarchy and open communication. Your ideas are heard and your wins are celebrated as a team.' },
  { icon: 'clock-countdown', title: 'Flexible working', text: 'Outcomes over hours. Flexible timings with a focus on delivery, so you can do your best work without burning out.' },
  { icon: 'buildings', title: 'Enterprise exposure', text: 'ERP, cloud, CRM and AI integrations for mid-to-large enterprises: experience that sets a career apart.' },
];

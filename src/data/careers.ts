/** Open roles. Leave empty when nothing is open; the page is designed for both. */
export interface Role {
  title: string;
  type: string;
  summary: string;
  skills: string[];
  aiPlus: string;
  /** How many people we're hiring for this role (open roles only) */
  openings?: number;
  /** The experience we're looking for, in plain words */
  experience?: string;
  /** Overrides "AI skills, added advantage." for roles where AI is the job */
  plusLabel?: string;
}
export const openRoles: Role[] = [
  {
    title: 'AI and prompt engineer',
    type: 'Full-time · Bangalore',
    openings: 1,
    experience: '2 years building with LLMs',
    summary: 'Design, test and ship the prompts, agents and AI features inside our products and client projects, and make sure they behave the same way every time.',
    skills: ['Prompt design and evaluation', 'LLM APIs: OpenAI, Claude, Gemini or open models', 'Python or TypeScript', 'RAG, embeddings and vector databases', 'Testing and measuring AI output', 'Clear writing'],
    plusLabel: 'Good to have.',
    aiPlus: 'Agent frameworks, fine-tuning, and a working knowledge of the EU AI Act and GDPR.',
  },
  {
    title: 'Sales manager',
    type: 'Full-time · Bangalore',
    openings: 1,
    experience: 'Experience selling medical software',
    summary: 'Lead the sales of RF Health, our software for hospitals and clinics: build the pipeline, run demos with doctors and hospital teams, and guide two sales executives.',
    skills: ['Medical or hospital software sales', 'Selling to hospitals, clinics and doctors', 'Demos, proposals and closing', 'Pipeline and CRM discipline', 'Leading a small team'],
    aiPlus: 'Using AI tools for research, outreach and proposals.',
  },
  {
    title: 'Sales executive',
    type: 'Full-time · Bangalore',
    openings: 2,
    experience: 'Experience selling medical software',
    summary: 'Find and win hospitals and clinics for RF Health: first calls, visits, demos and follow-up, working closely with the sales manager.',
    skills: ['Medical or hospital software sales', 'Field visits and outreach', 'Product demos', 'Follow-ups in a CRM', 'Clear spoken English'],
    aiPlus: 'Using AI tools to prepare for meetings and follow up faster.',
  },
  {
    title: 'Intern',
    type: 'Internship · Bangalore',
    openings: 2,
    experience: 'Students and recent graduates',
    summary: 'Work on real client and product work in engineering, AI or sales, with a mentor beside you from the first day.',
    skills: ['Curiosity and follow-through', 'Basics of programming, or a knack for talking to customers', 'Good written English', 'Comfort with AI tools'],
    aiPlus: 'Anything you have built or tried with AI tools.',
  },
];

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

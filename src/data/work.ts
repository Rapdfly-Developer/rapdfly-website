/* How we work. `span` places each step on the plan: where its bar starts and
   ends, as a share of the project from first call (0) to after go-live (100). */
export const steps = [
  { label: 'Discovery', title: 'We listen first.', text: 'Requirements and scope, then the solution options that genuinely fit your goals, budget and constraints.', gets: [['file-text', 'Scope summary'], ['list-checks', 'Options']], span: [0, 22] },
  { label: 'Proposal', title: 'Everything on paper.', text: 'Technology, timeline, budget and team, documented and shared before any work starts. No hidden costs.', gets: [['calendar-check', 'Timeline'], ['currency-inr', 'Fixed budget']], span: [16, 36] },
  { label: 'Resourcing', title: 'The right people.', text: 'A team assembled for the exact skills your project needs, on site, remote or both.', gets: [['users-three', 'Named team']], span: [30, 48] },
  { label: 'Engagement', title: 'Delivery, then we stay.', text: 'Regular reviews and milestones, a formal handover with knowledge transfer, and support after go-live.', gets: [['handshake', 'Handover'], ['lifebuoy', 'Support']], span: [42, 100] },
];

/** Where go-live sits on the plan, as a share of the whole. */
export const goLive = 80;

export const models = [
  { name: 'On demand team', icon: 'lightning', text: 'Specialists when you need them, for as long as you need them.' },
  { name: 'Dedicated team', icon: 'users-three', text: 'A full team that works only on your project.' },
  { name: 'Hybrid', icon: 'arrows-left-right', text: 'Some of the team at your site, the rest remote.' },
  { name: 'Consulting', icon: 'compass', text: 'Advice and architecture; your own team builds.' },
];

import type { Education, Experience, ProcessStep, Service, SkillGroup } from '../../domain/entities/Career';

export const experience: readonly Experience[] = [
  {
    role: 'Head of Marketing & Design',
    company: 'Preesoft',
    start: { year: 2025, month: 1 },
    highlights: [
      'Lead a cross-functional UI/UX team delivering SaaS and enterprise products from discovery to development.',
      'Build and maintain scalable Figma design systems with reusable components and design tokens.',
      'Conduct UX audits, usability testing and user research to identify friction points and improve user experience.',
      'Collaborate closely with product managers and developers to ensure pixel-perfect implementation.',
      'Mentor junior designers through design reviews and establish consistent design standards.',
    ],
  },
  {
    role: 'Senior UI/UX Designer',
    company: 'Tecaudex',
    start: { year: 2023, month: 4 },
    end: { year: 2024, month: 12 },
    highlights: [
      'Designed responsive web and mobile applications for logistics, healthcare, education and SaaS products.',
      'Produced user flows, wireframes, interactive prototypes and high-fidelity interfaces.',
      'Worked with Agile teams throughout product discovery, iteration and release cycles.',
      'Improved design consistency by implementing reusable component libraries.',
    ],
  },
  {
    role: 'UI/UX Designer',
    company: 'Pixel Mania Studio',
    note: 'Intern → Full-time',
    start: { year: 2021, month: 6 },
    end: { year: 2023, month: 4 },
    highlights: [
      'Created wireframes, UI designs and interactive prototypes for client websites and mobile applications.',
      'Worked directly with clients to gather requirements and translate business goals into user-centered designs.',
      'Supported developers with design specifications and asset preparation.',
    ],
  },
];

export const education: readonly Education[] = [
  { degree: 'Master in Information Technology (MIT)', completed: { year: 2022, month: 12 } },
];

export const skillGroups: readonly SkillGroup[] = [
  {
    title: 'Design',
    skills: ['Figma', 'FigJam', 'Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'Design Systems', 'Auto Layout', 'Variables', 'Components', 'Responsive Design'],
  },
  {
    title: 'UX',
    skills: ['UX Research', 'User Personas', 'Journey Mapping', 'Information Architecture', 'User Flows', 'Wireframing', 'Prototyping', 'Usability Testing', 'UX Audit', 'Accessibility'],
  },
  {
    title: 'AI Tools & Workflow',
    skills: ['ChatGPT', 'Claude', 'Gemini', 'Figma Make', 'Google Stitch', 'Lovable', 'Relume AI', 'Vercel v0'],
    practices: ['AI-assisted UX Research', 'AI-assisted Wireframing', 'AI-assisted Prototyping', 'AI-assisted Content Generation', 'Prompt Engineering'],
  },
  {
    title: 'Collaboration',
    skills: ['Agile', 'Scrum', 'Client Communication', 'Team Leadership', 'Developer Handoff', 'Stakeholder Management'],
  },
  { title: 'Development', skills: ['HTML', 'CSS', 'Bootstrap', 'Webflow', 'WordPress'] },
];

export const services: readonly Service[] = [
  { title: 'Product design', description: 'SaaS, B2B, web and mobile products taken from first concept through to production.' },
  { title: 'Design systems', description: 'Scalable Figma libraries with reusable components, variables and design tokens.' },
  { title: 'UX research & audits', description: 'User research, usability testing and audits that locate friction and prioritize fixes.' },
  { title: 'Design leadership', description: 'Leading designers, running design reviews and aligning product, engineering and stakeholders.' },
];

export const processSteps: readonly ProcessStep[] = [
  {
    title: 'Discover',
    description: 'Understand the business goals and the people using the product before drawing anything.',
    deliverables: ['UX research', 'UX audit', 'Personas'],
  },
  {
    title: 'Define',
    description: 'Shape the structure: what users need to do, and the clearest path to doing it.',
    deliverables: ['Journey maps', 'Information architecture', 'User flows'],
  },
  {
    title: 'Design',
    description: 'Move from wireframes to high-fidelity interfaces built on reusable components.',
    deliverables: ['Wireframes', 'High-fidelity UI', 'Design system'],
  },
  {
    title: 'Validate & deliver',
    description: 'Test with prototypes, iterate on feedback, then work with developers until it ships right.',
    deliverables: ['Prototypes', 'Usability testing', 'Developer handoff'],
  },
];

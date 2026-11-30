import type { Profile } from '../../domain/entities/Profile';

export const profile: Omit<Profile, 'photos'> = {
  name: 'Fakhar Abbas',
  title: 'Senior UI/UX & Product Designer',
  headline: 'Designing complex products that feel clear and effortless.',
  summary:
    'I design SaaS, B2B, web and mobile products from concept to production, turning business challenges into user-centered, research-driven solutions.',
  about: [
    'I am a focused, detail-oriented designer with 5+ years of experience creating SaaS, B2B, web and mobile products. I collect and evaluate user feedback carefully, and use it to make design decisions that improve product usability.',
    'I lead cross-functional teams, drive product design, and build working relationships with developers and stakeholders so that what ships matches what was designed.',
  ],
  email: 'itsfakhar1997@gmail.com',
  phone: '+92 318 4363651',
  resumeSummary:
    'Focused, detail-oriented and committed designer with 5+ years of experience creating SaaS, B2B, web and mobile products from concept to production, addressing business challenges and building user-centered solutions with industry-standard design tools to optimize product usability. Strong analytical abilities, diligently collecting and evaluating user feedback and offering effective, research-driven design solutions. Communicates effectively, leads cross-functional teams, drives product design, builds relationships with developers and stakeholders, and delivers in fast-paced settings that encourage continuous improvement and high performance.',
  yearsOfExperience: 5,
  socials: [
    { platform: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/fakhar-abbas-303b5a274' },
    { platform: 'behance', label: 'Behance', url: 'https://www.behance.net/fakharabbas26' },
    { platform: 'whatsapp', label: 'WhatsApp', url: 'https://wa.me/923184363651' },
  ],
};

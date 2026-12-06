export interface PrincipleItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  detail: string;
}

export const whyChooseUsMeta = {
  eyebrow: 'Our Guiding Standards',
  heading: 'Your Goals. Our Guidance.',
  subtitle:
    'Built in Timergara to offer students and families clear, honest, and attentive counsel for international academic planning.',
};

export const principles: PrincipleItem[] = [
  {
    id: 'student-focused',
    index: '01',
    title: 'Student-Focused Approach',
    summary: 'Every recommendation begins with the student.',
    detail:
      'We listen carefully to your academic history, preferred field of study, and family considerations rather than pushing one-size-fits-all options.',
  },
  {
    id: 'personalised-guidance',
    index: '02',
    title: 'Personalised Guidance',
    summary: 'Tailored pathways rather than generic checklists.',
    detail:
      'From initial career conversations to pre-departure readiness, each milestone is adapted to your timeline, readiness, and target intake.',
  },
  {
    id: 'transparent-communication',
    index: '03',
    title: 'Transparent Communication',
    summary: 'Honest clarity at every decision point.',
    detail:
      'We explain requirements, timelines, and expectations openly with both students and parents—without inflated promises or hidden steps.',
  },
  {
    id: 'professional-assistance',
    index: '04',
    title: 'Professional Assistance',
    summary: 'Structured, respectful, and reliable support.',
    detail:
      'Every application file is approached with care, discretion, and attention to detail from our office in MA Tower, Timergara.',
  },
];

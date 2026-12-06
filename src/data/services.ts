export type ServiceIconKey =
  | 'compass'
  | 'graduation-cap'
  | 'file-check'
  | 'folder-kanban'
  | 'award'
  | 'shield-check';

export interface ServiceItem {
  id: string;
  title: string;
  shortPhrase: string;
  shortTag: string;
  description: string;
  icon: ServiceIconKey;
  /**
   * Set to false if the owner wishes to hide an unconfirmed service prior to launch.
   */
  published: boolean;
}

export const servicesSectionMeta = {
  eyebrow: 'Our Services',
  heading: 'Guidance for Every Step of Your Journey.',
  confirmationNote:
    'Advisory areas structured for one-on-one counselling at our Timergara office and subject to confirmation by YZ Consultant.',
};

export const services: ServiceItem[] = [
  {
    id: 'career-counselling',
    title: 'Career Counselling',
    shortPhrase: 'Clarify your study direction.',
    shortTag: 'Academic Alignment',
    description:
      'One-on-one discussions to align your academic background, personal strengths, and long-term career aspirations before choosing a study path.',
    icon: 'compass',
    published: true,
  },
  {
    id: 'university-selection',
    title: 'University Selection',
    shortPhrase: 'Compare fitting programmes.',
    shortTag: 'Programme Matching',
    description:
      'Structured shortlisting of international institutions and degree programmes tailored to your academic profile, budget, and preferences.',
    icon: 'graduation-cap',
    published: true,
  },
  {
    id: 'admission-assistance',
    title: 'Admission Assistance',
    shortPhrase: 'Apply with clear preparation.',
    shortTag: 'Application Support',
    description:
      'Step-by-step guidance through university application portals, submission timelines, and clear communication with admissions offices.',
    icon: 'file-check',
    published: true,
  },
  {
    id: 'documentation-guidance',
    title: 'Documentation Guidance',
    shortPhrase: 'Organise complete records.',
    shortTag: 'File Preparation',
    description:
      'Careful organisation and review checklists for academic transcripts, personal statements, references, and supporting application records.',
    icon: 'folder-kanban',
    published: true,
  },
  {
    id: 'scholarship-guidance',
    title: 'Scholarship Guidance',
    shortPhrase: 'Explore funding pathways.',
    shortTag: 'Funding Pathways',
    description:
      'Information and guidance on identifying merit-based bursaries, institutional grants, and publicly available funding opportunities.',
    icon: 'award',
    published: true,
  },
  {
    id: 'student-visa-guidance',
    title: 'Student Visa Guidance',
    shortPhrase: 'Prepare compliant visa files.',
    shortTag: 'Compliance Readiness',
    description:
      'Clear orientation on published embassy checklists, financial documentation requirements, and preparation steps for your visa submission.',
    icon: 'shield-check',
    published: true,
  },
];

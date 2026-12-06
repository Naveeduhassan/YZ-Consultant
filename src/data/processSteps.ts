import step1Img from '../assets/images/process-1-consultation.jpg';
import step2Img from '../assets/images/process-2-assessment.jpg';
import step3Img from '../assets/images/process-3-selection.jpg';
import step4Img from '../assets/images/process-4-application.jpg';
import step5Img from '../assets/images/process-5-departure.jpg';

export interface ProcessStep {
  stepNumber: number;
  roman: string;
  title: string;
  subtitle: string;
  description: string;
  deliverable: string;
  imageSrc: string;
  imageAlt: string;
}

export const processSectionMeta = {
  eyebrow: 'The Student Folio',
  heading: 'From Your Dreams to Your Destination.',
  subtitle:
    'Turn through each chapter of our structured five-stage advisory journey—designed to keep every decision clear, calm, and well-prepared.',
};

export const processSteps: ProcessStep[] = [
  {
    stepNumber: 1,
    roman: 'Chapter I',
    title: 'Initial Consultation',
    subtitle: 'Listening First, Planning Together',
    description:
      'We begin with an unhurried conversation at our Timergara office or via phone to understand your academic background, career ambitions, preferred study regions, and family expectations.',
    deliverable: 'Outcome: A clear baseline of your goals, intake horizon, and questions.',
    imageSrc: step1Img,
    imageAlt: 'Consultancy meeting table with leather-bound planner and morning window light',
  },
  {
    stepNumber: 2,
    roman: 'Chapter II',
    title: 'Profile Assessment',
    subtitle: 'Evaluating Readiness & Fit',
    description:
      'We review your transcripts, certificates, language proficiency status, and academic interests to map realistic pathways, entry requirements, and preparation timelines.',
    deliverable: 'Outcome: Honest readiness overview and document preparation checklist.',
    imageSrc: step2Img,
    imageAlt: 'Organized scholar desk with academic folders and brass desk lamp',
  },
  {
    stepNumber: 3,
    roman: 'Chapter III',
    title: 'University Selection',
    subtitle: 'Curating Meaningful Options',
    description:
      'Based on your profile assessment, we help you compare institutions, degree structures, tuition expectations, and publicly listed scholarship opportunities.',
    deliverable: 'Outcome: Focused shortlist aligned with your academic and financial plans.',
    imageSrc: step3Img,
    imageAlt: 'Sunlight streaming through tall arched windows of a university reading room',
  },
  {
    stepNumber: 4,
    roman: 'Chapter IV',
    title: 'Application Assistance',
    subtitle: 'Precision & Careful Review',
    description:
      'We guide you through organising supporting documents, reviewing personal statements for clarity, tracking portal deadlines, and preparing for next-stage visa checklists.',
    deliverable: 'Outcome: Well-structured, timely submissions with transparent status tracking.',
    imageSrc: step4Img,
    imageAlt: 'Travel passport resting beside a neat document dossier on an ivory stone desk',
  },
  {
    stepNumber: 5,
    roman: 'Chapter V',
    title: 'Pre-Departure Guidance',
    subtitle: 'Stepping Forward with Confidence',
    description:
      'Before you travel, we walk through practical arrival checklists, accommodation orientation, essential travel documents, and cultural readiness for life on campus.',
    deliverable: 'Outcome: Prepared transition from Dir Lower to your international campus.',
    imageSrc: step5Img,
    imageAlt: 'Airplane wing soaring above sunlit clouds during an international departure flight',
  },
];

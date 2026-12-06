import founderPhoto from '../assets/images/Founder.jpeg';

export interface AboutData {
  eyebrow: string;
  heading: string;
  introParagraph: string;
  secondaryParagraph: string;
  mission: {
    label: string;
    text: string;
  };
  vision: {
    label: string;
    text: string;
  };
  founder: {
    sectionLabel: string;
    name: string;
    role: string;
    bio: string;
    photoSrc: string | null;
    badgeLabel: string;
  };
}

export const aboutData: AboutData = {
  eyebrow: 'About YZ Consultant',
  heading: 'Building Futures Beyond Borders.',
  introParagraph:
    'YZ Consultant is an international education and career consultancy located at Office 8, 1st Floor, MA Tower, Near Public Library, Bypass Road, Timergara, Dir Lower, Khyber Pakhtunkhwa, Pakistan.',
  secondaryParagraph:
    'Established to serve aspiring students and families in Timergara and across the wider region, our consultancy provides a thoughtful, welcoming space where global academic ambitions are explored with clarity and respect.',
  mission: {
    label: 'Our Mission',
    text: 'To guide students towards well-matched international education and career pathways through honest advice, careful preparation, and dedicated personal support.',
  },
  vision: {
    label: 'Our Vision',
    text: 'To serve as a trusted bridge between ambitious learners in Dir Lower and meaningful academic opportunities around the world—guiding dreams and building futures with integrity.',
  },
  founder: {
    sectionLabel: 'Founder & Leadership',
    name: 'Yaseen Ahmad',
    role: 'Founder, YZ Consultant',
    bio: 'Yaseen Ahmad founded YZ Consultant in Timergara, Dir Lower to offer local students and families honest, accessible, and well-structured guidance for international education and career planning. Additional biography details and an opening message can be updated here whenever provided.',
    photoSrc: founderPhoto,
    badgeLabel: 'Founder & Leadership',
  },
};

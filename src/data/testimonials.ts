export interface TestimonialItem {
  id: string;
  studentName: string;
  destination: string;
  programme: string;
  quote: string;
  verifiedByOwner: boolean;
}

export const testimonialsMeta = {
  eyebrow: 'Student Stories',
  heading: 'Voices of Future Scholars.',
  emptyTitle: 'Student Stories Will Appear Here',
  emptyDescription:
    'As YZ Consultant begins its journey with students from Timergara and Dir Lower, verified testimonials and academic stories will be published here with each student’s explicit consent.',
  emptyBadge: 'Awaiting Verified Student Stories',
};

/**
 * Intentionally empty until the business owner supplies genuine student testimonials
 * and written permission to publish them.
 */
export const testimonials: TestimonialItem[] = [];

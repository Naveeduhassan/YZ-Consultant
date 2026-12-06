import { siteConfig } from '../data/siteConfig';

export interface EnquiryFormPayload {
  studentName: string;
  phoneNumber: string;
  destination: string;
  educationLevel: string;
  message: string;
}

/**
 * Builds a properly encoded WhatsApp URL containing the student's enquiry details.
 * No enquiry data is sent to or stored in any backend database.
 */
export function buildWhatsAppEnquiryUrl(payload: EnquiryFormPayload): string {
  const lines = [
    'Assalam-o-Alaikum YZ Consultant,',
    '',
    'I would like to request a study-abroad consultation via your website:',
    `• Student Name: ${payload.studentName.trim()}`,
    `• Phone Number: ${payload.phoneNumber.trim()}`,
    `• Interested Destination: ${payload.destination.trim() || 'Not decided yet'}`,
    `• Education Level: ${payload.educationLevel.trim()}`,
    `• Message: ${payload.message.trim() || 'Requesting general guidance.'}`,
  ];

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}

export function buildGeneralWhatsAppUrl(customGreeting?: string): string {
  const text = encodeURIComponent(
    customGreeting ??
      'Assalam-o-Alaikum YZ Consultant, I would like to book an international education consultation.',
  );
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}

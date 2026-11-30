import type { Inquiry } from '../../domain/entities/Inquiry';
import type { InquiryMessage, InquirySender } from '../../domain/repositories/InquirySender';

export type InquiryErrors = Partial<Record<keyof Inquiry, string>>;

export const MESSAGE_LIMITS = { min: 20, max: 1500 };

export const emptyInquiry: Inquiry = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  location: '',
  website: '',
  message: '',
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s().-]+$/;

export function validateInquiry(inquiry: Inquiry): InquiryErrors {
  const errors: InquiryErrors = {};
  const phone = inquiry.phone.trim();
  const message = inquiry.message.trim();

  if (inquiry.fullName.trim().length < 2) errors.fullName = 'Please enter your full name.';
  if (!EMAIL.test(inquiry.email.trim())) errors.email = 'Please enter a valid email address.';
  if (phone && (!PHONE.test(phone) || phone.replace(/\D/g, '').length < 7)) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (message.length < MESSAGE_LIMITS.min) {
    errors.message = `Tell me a little more (at least ${MESSAGE_LIMITS.min} characters).`;
  }
  return errors;
}

/** The inquiry as readable text, leaving out anything the client skipped. */
export function formatInquiry(inquiry: Inquiry): InquiryMessage {
  const rows: [string, string][] = [
    ['Name', inquiry.fullName],
    ['Email', inquiry.email],
    ['Phone', inquiry.phone],
    ['Company', inquiry.company],
    ['Location', inquiry.location],
    ['Website', inquiry.website],
    ['Project details', inquiry.message],
  ];
  const fields = rows.map(([label, value]) => [label, value.trim()] as const).filter(([, value]) => value);

  return {
    subject: `Project inquiry from ${inquiry.fullName.trim()}`,
    body: fields.map(([label, value]) => `${label}: ${value}`).join('\n'),
    fields,
  };
}

export const whatsappLink = (chatUrl: string, { subject, body }: Pick<InquiryMessage, 'subject' | 'body'>) =>
  `${chatUrl}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`;

export const submitInquiry = (sender: InquirySender, inquiry: Inquiry) =>
  sender.send(inquiry, formatInquiry(inquiry));

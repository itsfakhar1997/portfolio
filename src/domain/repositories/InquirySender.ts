import type { Inquiry } from '../entities/Inquiry';

export interface InquiryMessage {
  subject: string;
  body: string;
  /** Labelled answers, in order, without the ones the client skipped. */
  fields: readonly (readonly [label: string, value: string])[];
}

/** The delivery service is waiting for the inbox owner to confirm the address. */
export class ActivationRequiredError extends Error {
  override name = 'ActivationRequiredError';
}

/** Delivers an inquiry, rejecting if it was not accepted. */
export interface InquirySender {
  send(inquiry: Inquiry, message: InquiryMessage): Promise<void>;
}

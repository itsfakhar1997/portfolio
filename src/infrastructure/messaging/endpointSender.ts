import { ActivationRequiredError, type InquirySender } from '../../domain/repositories/InquirySender';

const TIMEOUT_MS = 20_000;

/** FormSubmit emails each submission to the address in the URL. */
export const formSubmitEndpoint = (email: string) => `https://formsubmit.co/ajax/${email}`;

/** Posts the inquiry as JSON to a form service or your own API. */
export const createEndpointSender = (endpoint: string, request: typeof fetch = (...args) => fetch(...args)): InquirySender => ({
  async send(inquiry, { subject, fields }) {
    const response = await request(endpoint, {
      method: 'POST',
      // Never leave the visitor waiting on a stalled connection.
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...Object.fromEntries(fields.filter(([label]) => label !== 'Email')),
        // This exact key lets the service set Reply-To, so you can answer the client directly.
        email: inquiry.email.trim(),
        _subject: subject,
        _template: 'table',
        _captcha: 'false',
      }),
    });
    if (!response.ok) throw new Error(`Inquiry could not be sent (${response.status}).`);
    // Some services answer 200 and report the problem in the body.
    const result = (await response.json().catch(() => null)) as { success?: unknown; message?: string } | null;
    if (result && String(result.success) === 'false') {
      const reason = result.message ?? 'Inquiry was not accepted.';
      throw /activat/i.test(reason) ? new ActivationRequiredError(reason) : new Error(reason);
    }
  },
});

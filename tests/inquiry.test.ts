import { describe, expect, it, vi } from 'vitest';
import { emptyInquiry, formatInquiry, submitInquiry, validateInquiry, whatsappLink } from '../src/application/use-cases/inquiry';
import { ActivationRequiredError } from '../src/domain/repositories/InquirySender';
import { createEndpointSender, formSubmitEndpoint } from '../src/infrastructure/messaging/endpointSender';

const complete = {
  ...emptyInquiry,
  fullName: 'Sara Khan',
  email: 'sara@example.com',
  message: 'We need a design system for our web app & mobile app.',
};
const reply = (body: string, status = 200) => vi.fn(async () => new Response(body, { status }));

describe('inquiry rules', () => {
  it('requires name, email and enough detail', () => {
    expect(Object.keys(validateInquiry(emptyInquiry))).toEqual(['fullName', 'email', 'message']);
    expect(validateInquiry(complete)).toEqual({});
  });

  it('keeps the phone optional but checks it when given', () => {
    expect(validateInquiry({ ...complete, phone: 'call me' }).phone).toBeDefined();
    expect(validateInquiry({ ...complete, phone: '+92 300 1234567' })).toEqual({});
  });

  it('includes answered fields and omits skipped ones', () => {
    const { subject, body } = formatInquiry(complete);
    expect(subject).toBe('Project inquiry from Sara Khan');
    expect(body).toContain(complete.message);
    expect(body).not.toContain('Company');
  });
});

describe('inquiry delivery', () => {
  const url = formSubmitEndpoint('me@example.com');

  it('posts labelled answers to the email endpoint', async () => {
    const request = reply('{"success":"true"}');
    await submitInquiry(createEndpointSender(url, request), complete);
    const [target, init] = request.mock.calls[0] as unknown as [string, RequestInit];
    expect(target).toBe('https://formsubmit.co/ajax/me@example.com');
    expect(JSON.parse(init.body as string)).toMatchObject({
      Name: 'Sara Khan', email: complete.email, 'Project details': complete.message, _subject: 'Project inquiry from Sara Khan',
    });
  });

  it('fails on an error status or a refusal in the body', async () => {
    await expect(submitInquiry(createEndpointSender(url, reply('', 500)), complete)).rejects.toThrow('500');
    await expect(submitInquiry(createEndpointSender(url, reply('{"success":"false","message":"Needs activation"}')), complete)).rejects.toThrow('Needs activation');
  });

  it('says when the inbox still needs activating', async () => {
    const request = reply('{"success":"false","message":"This form needs Activation."}');
    await expect(submitInquiry(createEndpointSender(url, request), complete)).rejects.toBeInstanceOf(ActivationRequiredError);
  });

  it('builds a WhatsApp link with the message', () => {
    expect(whatsappLink('https://wa.me/1', { subject: 'Hi', body: 'A & B' })).toBe('https://wa.me/1?text=Hi%0A%0AA%20%26%20B');
  });
});

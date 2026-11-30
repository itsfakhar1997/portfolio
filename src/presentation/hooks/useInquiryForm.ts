import { useState, type FormEvent } from 'react';
import { emptyInquiry, formatInquiry, submitInquiry, validateInquiry, type InquiryErrors } from '@application/use-cases/inquiry';
import type { Inquiry } from '@domain/entities/Inquiry';
import { ActivationRequiredError } from '@domain/repositories/InquirySender';
import { useInquirySender } from '../context/InquiryContext';

export type SubmitStatus = 'idle' | 'sending' | 'sent' | 'activation' | 'failed';

/** Form state: values, errors shown after the first attempt, and delivery status. */
export function useInquiryForm() {
  const sender = useInquirySender();
  const [values, setValues] = useState<Inquiry>(emptyInquiry);
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>('idle');
  /** Hidden field that people never see; only automated spam fills it in. */
  const [trap, setTrap] = useState('');

  const found = validateInquiry(values);
  const errors: InquiryErrors = attempted ? found : {};

  const set = <K extends keyof Inquiry>(key: K, value: Inquiry[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setStatus('idle');
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    setAttempted(true);
    const first = Object.keys(found)[0];
    if (first) {
      event.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (trap) {
      setStatus('sent');
      return;
    }
    setStatus('sending');
    try {
      await submitInquiry(sender, values);
      setValues(emptyInquiry);
      setAttempted(false);
      setStatus('sent');
    } catch (error) {
      console.warn('Inquiry not delivered:', error);
      setStatus(error instanceof ActivationRequiredError ? 'activation' : 'failed');
    }
  };

  return {
    values,
    errors,
    status,
    set,
    submit,
    trap,
    setTrap,
    isValid: Object.keys(found).length === 0,
    message: formatInquiry(values),
  };
}

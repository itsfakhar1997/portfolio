import { MESSAGE_LIMITS, whatsappLink } from '@application/use-cases/inquiry';
import { usePortfolio } from '../../context/PortfolioContext';
import { useInquiryForm, type SubmitStatus } from '../../hooks/useInquiryForm';
import { Button } from '../ui/Button';
import { TextArea, TextField } from './Fields';

export function InquiryForm() {
  const repo = usePortfolio();
  const profile = repo.getProfile();
  const { values, errors, status, set, submit, trap, setTrap, isValid, message } = useInquiryForm();
  const whatsapp = profile.socials.find((social) => social.platform === 'whatsapp');
  const errorCount = Object.keys(errors).length;

  const notices: Partial<Record<SubmitStatus, string>> = {
    sent: 'Thank you. Your inquiry has been sent, and I’ll be in touch soon.',
    activation: `This form is waiting to be activated, so your message has not been delivered yet. Please use WhatsApp or email ${profile.email}.`,
    failed: `Sorry, that didn’t go through. Please try again, use WhatsApp, or email ${profile.email}.`,
  };

  return (
    <form className="inquiry" noValidate onSubmit={submit} aria-labelledby="inquiry-title">
      <p className="inquiry__hint">Fields marked * are required.</p>

      <div className="inquiry__row">
        <TextField name="fullName" label="Full name" required autoComplete="name" placeholder="Your name" maxLength={80} value={values.fullName} error={errors.fullName} onChange={(v) => set('fullName', v)} />
        <TextField name="email" label="Email" required type="email" autoComplete="email" placeholder="you@company.com" maxLength={120} value={values.email} error={errors.email} onChange={(v) => set('email', v)} />
        <TextField name="phone" label="Phone / WhatsApp" type="tel" autoComplete="tel" placeholder="+1 555 000 0000" maxLength={30} value={values.phone} error={errors.phone} onChange={(v) => set('phone', v)} />
        <TextField name="company" label="Company" autoComplete="organization" placeholder="Company or brand" maxLength={80} value={values.company} error={errors.company} onChange={(v) => set('company', v)} />
        <TextField name="location" label="Country / city" autoComplete="country-name" placeholder="Where you’re based" maxLength={80} value={values.location} error={errors.location} onChange={(v) => set('location', v)} />
        <TextField name="website" label="Website or app link" type="url" autoComplete="url" placeholder="https://" maxLength={200} value={values.website} error={errors.website} onChange={(v) => set('website', v)} />
      </div>

      <TextArea name="message" label="Project details" max={MESSAGE_LIMITS.max} placeholder="What are you building, who is it for, and what should the design achieve?" value={values.message} error={errors.message} onChange={(v) => set('message', v)} />

      <label className="inquiry__trap" aria-hidden="true">
        Leave this empty
        <input type="text" name="fax_number" tabIndex={-1} autoComplete="off" value={trap} onChange={(event) => setTrap(event.target.value)} />
      </label>

      <div className="actions">
        <Button type="submit" icon="arrowRight">
          {status === 'sending' ? 'Sending…' : 'Send inquiry'}
        </Button>
        {whatsapp && isValid && (
          <Button variant="ghost" icon="arrowUpRight" href={whatsappLink(whatsapp.url, message)}>Send on WhatsApp</Button>
        )}
      </div>

      <p className={`inquiry__notice inquiry__notice--${status}`} role="status">
        {notices[status] ?? (errorCount ? `Please check ${errorCount === 1 ? 'the highlighted field' : `the ${errorCount} highlighted fields`}.` : '')}
      </p>
    </form>
  );
}

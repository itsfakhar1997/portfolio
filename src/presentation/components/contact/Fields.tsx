import type { InputHTMLAttributes } from 'react';

const Error = ({ id, children }: { id: string; children?: string }) =>
  children ? <p id={id} className="field__error" role="alert">{children}</p> : null;

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  name: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export function TextField({ name, label, error, required, onChange, ...input }: TextFieldProps) {
  const id = `inquiry-${name}`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}{required ? <b aria-hidden="true"> *</b> : <small> optional</small>}</label>
      <input {...input} id={id} name={name} aria-required={required} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} onChange={(event) => onChange(event.target.value)} />
      <Error id={`${id}-error`}>{error}</Error>
    </div>
  );
}

export function TextArea({ name, label, value, error, max, placeholder, onChange }: { name: string; label: string; value: string; error?: string; max: number; placeholder: string; onChange: (value: string) => void }) {
  const id = `inquiry-${name}`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}<b aria-hidden="true"> *</b></label>
      <textarea id={id} name={name} rows={3} maxLength={max} placeholder={placeholder} value={value} data-lenis-prevent aria-required aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} onChange={(event) => onChange(event.target.value)} />
      <span className="field__count">{value.length} / {max}</span>
      <Error id={`${id}-error`}>{error}</Error>
    </div>
  );
}

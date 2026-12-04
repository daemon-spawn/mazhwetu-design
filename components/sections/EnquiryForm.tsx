'use client';

import { useState } from 'react';
import { enquiry, site } from '@/content/site';

type Errors = Partial<Record<'name' | 'contact' | 'message', string>>;

/**
 * No mail service is connected yet, so the form composes an email to
 * info@mazhwetu.com with the details filled in. Swap handleSubmit for a
 * POST to an API route (e.g. Resend or Formspree) when one is chosen.
 */
export function EnquiryForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? '').trim();
    const next: Errors = {};
    if (!get('name')) next.name = 'Enter your name.';
    if (!get('email') && !get('phone')) next.contact = 'Add an email address or phone number so we can reply.';
    if (!get('message')) next.message = 'Tell us a little about the project.';
    setErrors(next);
    if (Object.keys(next).length) return;

    const lines = [
      `Name: ${get('name')}`,
      `Company / organisation: ${get('company') || '-'}`,
      `Email: ${get('email') || '-'}`,
      `Phone: ${get('phone') || '-'}`,
      `Project type: ${get('type') || '-'}`,
      `Project location: ${get('location') || '-'}`,
      '',
      get('message'),
    ];
    const subject = `Project enquiry: ${get('type') || 'New project'}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="form-done" role="status">
        <p className="form-done__title">Your email is ready to send.</p>
        <p className="body body--dark">
          We’ve opened your email app with the details filled in. If nothing opened, email {site.email} or call {site.phone}.
        </p>
        <button type="button" className="btn btn--ghost-dark" onClick={() => setSent(false)}>
          Edit enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h3 className="h3">{enquiry.title}</h3>
      <p className="body body--dark">{enquiry.body}</p>
      <div className="form__grid">
        <Field name="name" label="Name" autoComplete="name" error={errors.name} />
        <Field name="company" label="Company / organisation (optional)" autoComplete="organization" />
        <Field name="email" label="Email" type="email" autoComplete="email" error={errors.contact} />
        <Field name="phone" label="Phone" type="tel" autoComplete="tel" />
        <label className="field">
          <span>Project type</span>
          <select name="type" defaultValue="">
            <option value="">Choose the closest match</option>
            {enquiry.projectTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <Field name="location" label="Project location" />
        <label className="field field--full">
          <span>Tell us about your project</span>
          <textarea name="message" rows={4} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'err-message' : undefined} />
          {errors.message && (
            <em id="err-message" className="field__error">
              {errors.message}
            </em>
          )}
        </label>
      </div>
      <button type="submit" className="btn btn--primary form__submit">
        Send enquiry
      </button>
    </form>
  );
}

function Field({
  name,
  label,
  type = 'text',
  autoComplete,
  error,
}: {
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  error?: string;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <input name={name} type={type} autoComplete={autoComplete} aria-invalid={!!error} aria-describedby={error ? `err-${name}` : undefined} />
      {error && (
        <em id={`err-${name}`} className="field__error">
          {error}
        </em>
      )}
    </label>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { contactPage } from '../content/pages.js';
import { site } from '../content/site.js';

// Set this to the URL that should receive submissions (a form service, a
// serverless function, or your CRM's inbound endpoint). While it is null the
// form validates but refuses to submit, rather than silently losing enquiries.
const FORM_ENDPOINT = null;

const fieldBase =
  'mt-1.5 block w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-[0.9375rem] text-ink ' +
  'placeholder:text-ink-soft focus:border-ember-500 focus:outline-none focus:ring-2 focus:ring-ember-500/30';

function Field({ label, name, type = 'text', required = false, autoComplete, placeholder, error, children, hint }) {
  const id = `f-${name}`;
  return (
    <div>
      <label htmlFor={id} className="block text-[0.9375rem] font-medium text-ink">
        {label}
        {required ? (
          <span className="text-ember-700" aria-hidden="true">
            {' '}
            *
          </span>
        ) : (
          <span className="font-normal text-ink-soft"> (optional)</span>
        )}
      </label>
      {children ? (
        children(id)
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          aria-invalid={error ? 'true' : undefined}
          className={fieldBase}
        />
      )}
      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-ink-soft">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function ContactForm() {
  const router = useRouter();
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | blocked | error
  const { form } = contactPage;

  const validate = (data) => {
    const next = {};
    if (!data.get('name')?.trim()) next.name = 'Please enter your name.';
    const email = data.get('email')?.trim();
    if (!email) next.email = 'Please enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) next.email = 'Please check this email address.';
    if (!data.get('service')) next.service = 'Please choose what you are interested in.';
    if (!data.get('consent')) next.consent = 'Please confirm this so we can reply to you.';
    return next;
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      // Move focus to the first problem for keyboard and screen-reader users.
      document.getElementById(`f-${Object.keys(found)[0]}`)?.focus();
      return;
    }

    if (!FORM_ENDPOINT) {
      setStatus('blocked');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: data });
      if (!res.ok) throw new Error(String(res.status));
      router.push('/contact/thank-you/');
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="card">
      <h2 className="h3">{form.heading}</h2>
      <p className="mt-2 text-[0.9375rem] text-ink-muted">
        Fields marked <span className="text-ember-700">*</span> are required.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" required autoComplete="name" error={errors.name} />
        <Field label="Business name" name="business" autoComplete="organization" />
        <Field label="Email" name="email" type="email" required autoComplete="email" error={errors.email} />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" />

        <Field label="What are you interested in?" name="service" required error={errors.service}>
          {(id) => (
            <select id={id} name="service" required defaultValue="" className={fieldBase}>
              <option value="" disabled>
                Choose one
              </option>
              {form.serviceOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          )}
        </Field>

        <Field
          label="Monthly transaction volume"
          name="volume"
          hint="A rough figure is fine. It drives the bookkeeping package."
        >
          {(id) => (
            <select id={id} name="volume" defaultValue="" className={fieldBase}>
              <option value="">Choose one</option>
              {form.volumeOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          )}
        </Field>

        <div className="sm:col-span-2">
          <Field label="Message" name="message" hint="What you need, and anything we should know about the records.">
            {(id) => <textarea id={id} name="message" rows={5} className={fieldBase} />}
          </Field>
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <input
              id="f-consent"
              name="consent"
              type="checkbox"
              className="mt-1 h-4 w-4 rounded border-line text-ember-700 focus:ring-2 focus:ring-ember-500/30"
              aria-invalid={errors.consent ? 'true' : undefined}
              aria-describedby={errors.consent ? 'f-consent-error' : undefined}
            />
            <label htmlFor="f-consent" className="text-[0.9375rem] leading-relaxed text-ink-muted">
              {form.consent}{' '}
              <Link href="/privacy-policy/" className="link-inline">
                Privacy policy
              </Link>
              .
            </label>
          </div>
          {errors.consent ? (
            <p id="f-consent-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.consent}
            </p>
          ) : null}
        </div>
      </div>

      <button type="submit" className="btn-primary mt-6 w-full sm:w-auto" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : form.submit}
      </button>

      <div aria-live="polite" className="mt-4">
        {status === 'blocked' ? (
          <div className="rounded-lg border-2 border-amber-300 bg-amber-50 p-4 text-[0.9375rem] leading-relaxed text-amber-950">
            <p className="font-semibold">Not sent — the form endpoint is not configured yet.</p>
            <p className="mt-1.5">
              The form validated correctly, but nothing has been transmitted. Set <code>FORM_ENDPOINT</code> in{' '}
              <code>components/ContactForm.js</code> before launch. In the meantime, email{' '}
              <a href={`mailto:${site.contact.email}`} className="underline underline-offset-4">
                {site.contact.email}
              </a>
              .
            </p>
            <p className="mt-1.5">
              <Link href="/contact/thank-you/" className="underline underline-offset-4">
                Preview the thank-you page
              </Link>
            </p>
          </div>
        ) : null}
        {status === 'error' ? (
          <div className="rounded-lg border-2 border-red-300 bg-red-50 p-4 text-[0.9375rem] text-red-900">
            Something went wrong sending your enquiry. Please email{' '}
            <a href={`mailto:${site.contact.email}`} className="underline underline-offset-4">
              {site.contact.email}
            </a>{' '}
            and we will pick it up from there.
          </div>
        ) : null}
      </div>
    </form>
  );
}

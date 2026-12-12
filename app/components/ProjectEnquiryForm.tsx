'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { submitProjectEnquiry, type EnquiryState } from '../actions/project-enquiry';
import type { EnquirySource } from '../../lib/project-contact';
import './project-enquiry.css';

const initialState: EnquiryState = { status:'idle' };

export default function ProjectEnquiryForm({ source, preview, enabled }: { source: EnquirySource; preview: boolean; enabled: boolean }) {
  const [state, action, pending] = useActionState(submitProjectEnquiry.bind(null, source), initialState);
  const [fields, setFields] = useState({ name:'', email:'', store:'', message:'' });
  const result = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (state.status === 'sent') setFields({ name:'', email:'', store:'', message:'' });
    if (state.status !== 'idle') result.current?.focus();
  }, [state]);

  const update = (field: keyof typeof fields, value: string) => setFields(current => ({ ...current, [field]:value }));
  const fieldError = (field: keyof typeof fields) => state.errors?.[field];

  return <form action={action} className="project-enquiry" aria-label="Shopify project enquiry" aria-busy={pending} data-clarity-mask="true">
    <p className="project-enquiry-note" id="enquiry-privacy">
      Please leave passwords and customer information out of your brief. <a href="/privacy#enquiries">How enquiries are handled</a>.
    </p>
    {preview && <p className="project-enquiry-note">Preview mode. The form checks your entry without sending it.</p>}
    {!enabled && !preview && <p className="project-enquiry-note">Online enquiries are currently unavailable. You can still send an email.</p>}
    <fieldset disabled={pending || (!enabled && !preview)}>
      <legend className="project-enquiry-legend">Your project details</legend>
      <div className="project-enquiry-fields">
        <div><label htmlFor="enquiry-name">Name</label>
          <input id="enquiry-name" name="name" autoComplete="name" required maxLength={100} value={fields.name}
            onChange={event => update('name', event.target.value)} aria-invalid={!!fieldError('name')} aria-describedby={fieldError('name') ? 'enquiry-name-error' : undefined} />
          {fieldError('name') && <p id="enquiry-name-error" className="project-enquiry-error">{fieldError('name')}</p>}
        </div>
        <div><label htmlFor="enquiry-email">Email</label>
          <input id="enquiry-email" name="email" type="email" autoComplete="email" required maxLength={254} value={fields.email}
            onChange={event => update('email', event.target.value)} aria-invalid={!!fieldError('email')} aria-describedby={fieldError('email') ? 'enquiry-email-error' : undefined} />
          {fieldError('email') && <p id="enquiry-email-error" className="project-enquiry-error">{fieldError('email')}</p>}
        </div>
      </div>
      <div><label htmlFor="enquiry-store">Public store URL <span>(optional)</span></label>
        <input id="enquiry-store" name="store" type="url" autoComplete="url" maxLength={300} value={fields.store}
          onChange={event => update('store', event.target.value)} aria-invalid={!!fieldError('store')} aria-describedby={fieldError('store') ? 'enquiry-store-error' : undefined} />
        {fieldError('store') && <p id="enquiry-store-error" className="project-enquiry-error">{fieldError('store')}</p>}
      </div>
      <div><label htmlFor="enquiry-message">What do you need help with?</label>
        <textarea id="enquiry-message" name="message" required rows={4} minLength={10} maxLength={1500} value={fields.message}
          onChange={event => update('message', event.target.value)} aria-invalid={!!fieldError('message')}
          aria-describedby={fieldError('message') ? 'enquiry-privacy enquiry-message-error' : 'enquiry-privacy'} />
        {fieldError('message') && <p id="enquiry-message-error" className="project-enquiry-error">{fieldError('message')}</p>}
      </div>
      <div hidden><label htmlFor="enquiry-company-fax">Leave this field empty</label><input id="enquiry-company-fax" name="companyFax" autoComplete="off" tabIndex={-1} /></div>
      <button className="project-enquiry-submit" type="submit">{pending ? 'Sending…' : 'Send project enquiry'}</button>
    </fieldset>
    <p ref={result} tabIndex={-1} role="status" className={state.status === 'error' ? 'project-enquiry-error' : 'project-enquiry-status'}>{state.message}</p>
    <p className="project-enquiry-note">Prefer email? <a href="mailto:hello@jrvallite.com?subject=Shopify%20project%20enquiry"
      data-jrv-track="email" data-jrv-intent="project" data-jrv-source={source === 'homepage' ? 'homepage_form' : 'service_page'}>Open email draft</a> or write to <strong>hello@jrvallite.com</strong>.</p>
  </form>;
}

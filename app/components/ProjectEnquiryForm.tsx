'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { EnquirySource } from '../../lib/project-contact';
import { enquiryEndpoint, enquirySubject, validateProjectEnquiry } from '../../lib/project-enquiry';
import './project-enquiry.css';

type EnquiryState = {
  status: 'idle' | 'error' | 'sent' | 'preview';
  message?: string;
  errors?: ReturnType<typeof validateProjectEnquiry>['errors'];
};
const initialState: EnquiryState = { status:'idle' };

export default function ProjectEnquiryForm({ source, preview, accessKey }: { source: EnquirySource; preview: boolean; accessKey?: string }) {
  const [state, setState] = useState(initialState);
  const [pending, setPending] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const inFlight = useRef(false);
  const result = useRef<HTMLParagraphElement>(null);
  useEffect(() => setHydrated(true), []);
  useEffect(() => {
    if (state.status !== 'idle') result.current?.focus();
  }, [state]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const { fields, errors, botcheck } = validateProjectEnquiry(new FormData(form));
    if (botcheck) {
      setState({ status:'error', message:'This enquiry could not be submitted. Please contact me by email.' });
      return;
    }
    if (Object.keys(errors).length) {
      setState({ status:'error', message:'Check the highlighted fields and try again.', errors });
      return;
    }
    if (preview) {
      setState({ status:'preview', message:'Preview complete. No enquiry was sent.' });
      return;
    }
    if (!accessKey) return;

    // Web3Forms expects submissions from the visitor's browser. Its access key
    // is a public form identifier, supplied by deployment configuration.
    const payload = new FormData();
    for (const [field, value] of Object.entries(fields)) payload.set(field, value);
    payload.set('access_key', accessKey);
    payload.set('subject', enquirySubject);
    payload.set('source', source);
    inFlight.current = true;
    setPending(true);
    setState(initialState);
    try {
      const response = await fetch(enquiryEndpoint, {
        method:'POST', headers:{ Accept:'application/json' }, body:payload,
        credentials:'omit', signal:AbortSignal.timeout(12000),
      });
      if (response.ok && (await response.json()).success === true) {
        form.reset();
        setState({ status:'sent', message:'Your enquiry was submitted. I’ll reply to the email address you provided.' });
        return;
      }
    } catch {
      // A provider failure or timeout can leave delivery uncertain.
    } finally {
      inFlight.current = false;
      setPending(false);
    }
    setState({ status:'error', message:'Delivery could not be confirmed. Please try again or contact me by email.' });
  }

  const fieldError = (field: keyof NonNullable<EnquiryState['errors']>) => state.errors?.[field];

  return <form onSubmit={submit} action={accessKey && !preview ? enquiryEndpoint : undefined} method="post" encType="multipart/form-data"
    className="project-enquiry" aria-label="Shopify project enquiry" aria-busy={pending} data-clarity-mask="true">
    <p className="project-enquiry-note" id="enquiry-privacy">
      Please leave passwords and customer information out of your brief. <a href="/privacy#enquiries">How enquiries are handled</a>.
    </p>
    {preview && <p className="project-enquiry-note">Preview mode. The form checks your entry without sending it.</p>}
    {!accessKey && !preview && <p className="project-enquiry-note">Online enquiries are currently unavailable. You can still send an email.</p>}
    {accessKey && !preview && <>
      <input type="hidden" name="access_key" value={accessKey} />
      <input type="hidden" name="subject" value={enquirySubject} />
      <input type="hidden" name="source" value={source} />
    </>}
    <fieldset disabled={pending || (!accessKey && !(preview && hydrated))}>
      <legend className="project-enquiry-legend">Your project details</legend>
      <div className="project-enquiry-fields">
        <div><label htmlFor="enquiry-name">Name</label>
          <input id="enquiry-name" name="name" autoComplete="name" required maxLength={100}
            aria-invalid={!!fieldError('name')} aria-describedby={fieldError('name') ? 'enquiry-name-error' : undefined} />
          {fieldError('name') && <p id="enquiry-name-error" className="project-enquiry-error">{fieldError('name')}</p>}
        </div>
        <div><label htmlFor="enquiry-email">Email</label>
          <input id="enquiry-email" name="email" type="email" autoComplete="email" required maxLength={254}
            aria-invalid={!!fieldError('email')} aria-describedby={fieldError('email') ? 'enquiry-email-error' : undefined} />
          {fieldError('email') && <p id="enquiry-email-error" className="project-enquiry-error">{fieldError('email')}</p>}
        </div>
      </div>
      <div><label htmlFor="enquiry-store">Public store URL <span>(optional)</span></label>
        <input id="enquiry-store" name="store" type="url" autoComplete="url" maxLength={300}
          aria-invalid={!!fieldError('store')} aria-describedby={fieldError('store') ? 'enquiry-store-error' : undefined} />
        {fieldError('store') && <p id="enquiry-store-error" className="project-enquiry-error">{fieldError('store')}</p>}
      </div>
      <div><label htmlFor="enquiry-message">What do you need help with?</label>
        <textarea id="enquiry-message" name="message" required rows={4} minLength={10} maxLength={1500}
          aria-invalid={!!fieldError('message')}
          aria-describedby={fieldError('message') ? 'enquiry-privacy enquiry-message-error' : 'enquiry-privacy'} />
        {fieldError('message') && <p id="enquiry-message-error" className="project-enquiry-error">{fieldError('message')}</p>}
      </div>
      <div hidden><label htmlFor="enquiry-botcheck">Leave this field empty</label><input id="enquiry-botcheck" name="botcheck" autoComplete="off" tabIndex={-1} /></div>
      <button className="project-enquiry-submit" type="submit">{pending ? 'Sending…' : 'Send project enquiry'}</button>
    </fieldset>
    <p ref={result} tabIndex={-1} role="status" className={state.status === 'error' ? 'project-enquiry-error' : 'project-enquiry-status'}>{state.message}</p>
    <p className="project-enquiry-note">Prefer email? <a href="mailto:hello@jrvallite.com?subject=Shopify%20project%20enquiry"
      data-jrv-track="email" data-jrv-intent="project" data-jrv-source={source === 'homepage' ? 'homepage_form' : 'service_page'}>Open email draft</a> or write to <strong>hello@jrvallite.com</strong>.</p>
  </form>;
}

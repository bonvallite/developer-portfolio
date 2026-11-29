'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowUpRight, Copy, Mail, ShieldCheck } from 'lucide-react';

// No lead database, third-party form, or tracking of visitor-entered text.
// The brief stays in React memory and is passed to the visitor's email app.
// The link's DOM href contains only the fixed email template, never a typed
// brief: an enabled vendor click tag might otherwise capture the full URL.
// For normal left clicks, optional text is added only during the email handoff.
// Fixed intent/source markers are handled by the consent-gated click counter;
// clicking is not a sent enquiry. The optional ?intent=hiring URL marker
// selects a fixed, non-identifying hiring template; it cannot carry free text.
const mailbox = 'hello@jrvallite.com';
const choices = {
  project: {
    label: 'I have a Shopify project',
    subject: 'Shopify project enquiry | JRV',
    questions: 'Store or business (optional public URL):\nProject type:\nCurrent challenge:\nScope and intended outcome:\nTimeline and budget range (optional):\n',
  },
  role: {
    label: 'I am hiring',
    subject: 'Shopify / ecommerce role enquiry | JRV',
    questions: 'Company:\nRole and responsibilities:\nEmployment arrangement:\nNext step:\n',
  },
} as const;

export default function LeadComposer() {
  const [intent, setIntent] = useState<keyof typeof choices>('project');
  // Separate local drafts prevent project details leaking into a hiring email.
  const [briefs, setBriefs] = useState({project:'',role:''});
  const brief = briefs[intent];
  const setBrief = (value:string) => setBriefs(previous=>({...previous,[intent]:value}));
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'unavailable'>('idle');
  useEffect(() => {
    // Only the exact public hiring marker changes the local choice. Never
    // ingest arbitrary query values into the draft or analytics payload.
    if (new URLSearchParams(window.location.search).get('intent') === 'hiring') setIntent('role');
  }, []);
  const selected = choices[intent];
  const safeMailto = 'mailto:' + mailbox + '?subject=' + encodeURIComponent(selected.subject) +
    '&body=' + encodeURIComponent(selected.questions);
  const mailto = 'mailto:' + mailbox + '?subject=' + encodeURIComponent(selected.subject) +
    '&body=' + encodeURIComponent(selected.questions + (brief.trim() ? '\nAdditional context:\n' + brief.trim() + '\n' : ''));

  function openDraft(event: MouseEvent<HTMLAnchorElement>) {
    // Preserve native mailto and no-JavaScript fallback for the fixed template.
    // A capture-phase test or another consumer may cancel navigation safely.
    if (event.defaultPrevented || !brief.trim()) return;
    event.preventDefault();
    window.location.assign(mailto);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(mailbox);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('unavailable');
    }
  }

  return <div className="jrv2-lead" aria-labelledby="jrv2-lead-heading">
    <div className="jrv2-lead-intro">
      <span className="jrv2-overline">YOUR NEXT STEP / DIRECT CONTACT</span>
      <h3 id="jrv2-lead-heading">{intent === 'role' ? 'Tell me about the role.' : 'Start with the challenge.'}</h3>
      <p>Contact me directly, or choose the kind of conversation and open a pre-filled email. No account or server-side submission. Optional details stay in local component memory until email handoff.</p>
      {/* Fixed public contact destinations; never append visitor brief text or email analytics markers. */}
      <div className="jrv2-lead-actions" role="group" aria-label="Direct contact options">
        <a className="jrv2-cta jrv2-cta-primary" href="https://wa.me/639075480000">WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></a>
        <a className="jrv2-cta jrv2-cta-primary" href="facetime:+639075480000">FaceTime <ArrowUpRight size={16} aria-hidden="true" /></a>
        <a className="jrv2-cta jrv2-cta-primary" href="sms:+639075480000">iMessage / SMS <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
      <p>+63 907 548 0000 · Opens your messaging or calling app. Availability depends on your device.</p>
      <div className="jrv2-lead-promise"><ShieldCheck size={19} aria-hidden="true" /> The website does not submit your brief. Your email app handles the draft and sending.</div>
    </div>
    <div className="jrv2-lead-form">
      <fieldset className="jrv2-lead-choices"><legend>What brings you here?</legend>
        {(Object.keys(choices) as Array<keyof typeof choices>).map(value =>
          <button key={value} type="button" className={'jrv2-lead-choice' + (intent === value ? ' is-selected' : '')}
            aria-pressed={intent === value} onClick={() => setIntent(value)}>{choices[value].label}</button>
        )}
      </fieldset>
      <p id="jrv2-brief-guide">{intent === 'role' ? 'Include the role, responsibilities and employment arrangement.' : 'Useful details: public store URL, theme or integration needs, current problem, desired outcome, timeline and optional budget range.'}</p>
      <label htmlFor="jrv2-project-brief">{intent === 'role' ? 'Optional: role details' : 'Optional: a short project description'}</label>
      <textarea id="jrv2-project-brief" value={brief} onChange={event => setBrief(event.target.value)}
        aria-describedby="jrv2-brief-guide jrv2-brief-count" rows={3} maxLength={600} placeholder={intent === 'role'
          ? 'Role, responsibilities and employment arrangement. Do not include personal or confidential information.'
          : 'Tell me what you need help with. Do not include passwords, customer information or confidential data.'} />
      <p id="jrv2-brief-count">{brief.length} / 600 characters</p>
      <div className="jrv2-lead-actions">
        <a className="jrv2-cta jrv2-cta-primary" href={safeMailto} onClick={openDraft} data-jrv-track="email" data-jrv-intent={intent === 'role' ? 'hiring' : 'project'} data-jrv-source="homepage_form"><Mail size={18} aria-hidden="true" /> Open email draft <ArrowUpRight size={18} aria-hidden="true" /></a>
        <button type="button" className="jrv2-copy" onClick={copyEmail}><Copy size={16} aria-hidden="true" /> Copy email</button>
      </div>
      <p className="jrv2-lead-email" aria-live="polite">{copyStatus === 'copied' ? 'Copied: ' : copyStatus === 'unavailable' ? 'Copy unavailable. Email: ' : 'Or email directly: '}<strong>{mailbox}</strong></p>
    </div>
  </div>;
}

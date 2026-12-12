'use server';

import { enquirySources, getProjectContact, type EnquirySource } from '../../lib/project-contact';

type Field = 'name' | 'email' | 'store' | 'message';
export type EnquiryState = {
  status: 'idle' | 'error' | 'sent' | 'preview';
  message?: string;
  errors?: Partial<Record<Field, string>>;
};

export async function submitProjectEnquiry(source: EnquirySource, _previous: EnquiryState, data: FormData): Promise<EnquiryState> {
  const value = (field: string) => {
    const entry = data.get(field);
    return typeof entry === 'string' ? entry.trim() : '';
  };
  if (!enquirySources.includes(source) || value('companyFax')) {
    return { status:'error', message:'This enquiry could not be submitted. Please contact me by email.' };
  }
  const name = value('name');
  const email = value('email');
  const store = value('store');
  const message = value('message');
  const errors: Partial<Record<Field, string>> = {};
  if (!name || name.length > 100) errors.name = 'Enter a name of up to 100 characters.';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.';
  if (store) {
    try {
      const url = new URL(store);
      if (store.length > 300 || !['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw new Error();
    } catch {
      errors.store = 'Enter a public URL beginning with https:// or http://.';
    }
  }
  if (message.length < 10 || message.length > 1500) errors.message = 'Describe your project in 10 to 1,500 characters.';
  if (Object.keys(errors).length) return { status:'error', message:'Check the highlighted fields and try again.', errors };

  const { delivery, preview } = getProjectContact();
  if (preview) return { status:'preview', message:'Preview complete. No enquiry was sent.' };
  if (!delivery) return { status:'error', message:'Online enquiries are currently unavailable. Please contact me by email.' };

  // Send only allowlisted fields to the configured provider. Keep form values,
  // the provider response and errors out of analytics, URLs and application logs.
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method:'POST',
      headers:{ Accept:'application/json', 'Content-Type':'application/json' },
      body:JSON.stringify({ access_key: delivery, subject:'Shopify project enquiry | JRV', name, email, store, message, source }),
      cache:'no-store', redirect:'error', signal:AbortSignal.timeout(8000),
    });
    if (response.ok && (await response.json()).success === true) {
      return { status:'sent', message:'Your enquiry was submitted. I’ll reply to the email address you provided.' };
    }
  } catch {
    // Provider failures and timeouts can leave delivery uncertain.
  }
  return { status:'error', message:'Delivery could not be confirmed. Please try again or contact me by email.' };
}

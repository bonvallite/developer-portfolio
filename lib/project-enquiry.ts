export const enquiryEndpoint = 'https://api.web3forms.com/submit';
export const enquirySubject = 'Shopify project enquiry | JRV';

type EnquiryField = 'name' | 'email' | 'store' | 'message';

export function validateProjectEnquiry(data: FormData) {
  const value = (field: string) => {
    const entry = data.get(field);
    return typeof entry === 'string' ? entry.trim() : '';
  };
  const name = value('name');
  const email = value('email');
  const store = value('store');
  const message = value('message');
  const errors: Partial<Record<EnquiryField, string>> = {};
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
  return { fields: { name, email, store, message }, errors, botcheck: value('botcheck') };
}

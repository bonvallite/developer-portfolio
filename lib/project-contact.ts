export const enquirySources = ['homepage', 'shopify-developer', 'ecommerce-management', 'shopify-cro', 'shopify-app-development'] as const;
export type EnquirySource = typeof enquirySources[number];

export function getProjectContact() {
  const endpoint = process.env.JRV_FORMSPREE_ENDPOINT?.trim();
  const delivery = endpoint && /^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(endpoint) ? endpoint : undefined;
  let booking: string | undefined;
  try {
    const url = new URL(process.env.JRV_BOOKING_URL ?? 'https://calendly.com/jrvallite/15min');
    if (url.protocol === 'https:' && !url.username && !url.password) booking = url.href;
  } catch {
    // An unconfigured booking button stays unavailable.
  }
  return { booking, delivery, preview: process.env.VERCEL_ENV === 'preview' };
}

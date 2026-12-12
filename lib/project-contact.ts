export const enquirySources = ['homepage', 'shopify-developer', 'ecommerce-management', 'shopify-cro', 'shopify-app-development'] as const;
export type EnquirySource = typeof enquirySources[number];

export function getProjectContact() {
  const accessKey = process.env.JRV_WEB3FORMS_ACCESS_KEY?.trim();
  const preview = process.env.VERCEL_ENV === 'preview';
  const delivery = !preview && accessKey && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(accessKey) ? accessKey : undefined;
  let booking: string | undefined;
  try {
    const url = new URL(process.env.JRV_BOOKING_URL ?? 'https://calendly.com/jrvallite/15min');
    if (url.protocol === 'https:' && !url.username && !url.password) booking = url.href;
  } catch {
    // An unconfigured booking button stays unavailable.
  }
  return { booking, delivery, preview };
}

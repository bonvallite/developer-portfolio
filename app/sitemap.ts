import type { MetadataRoute } from 'next';

// Curate public pages that explain Shopify capabilities and documented projects.
// Only include paths that correspond to existing, indexable site routes.
// Include the published privacy notice so crawlers can discover it.
// Service routes, the analytics engineering case study, and the privacy notice
// declare self-referencing canonicals. Keep flagship client-only lab routes in
// sync with the adjacent server layouts that own their route metadata.
// Resume pages and the unlisted /FengShui personal reading menu deliberately remain noindex and absent from this sitemap.
// 22 Nov 2026: Stage the new engineering case study for future production
// indexing only. Vercel preview builds exclude it, matching the route's
// preview-specific noindex metadata. Existing carrier system stays published.
const isVercelPreview = process.env.VERCEL_ENV === 'preview';
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/', '/shopify-developer', '/ecommerce-management', '/shopify-cro', '/shopify-app-development',
    '/experience', '/analytics-lab', '/projects/spend-and-save', '/b2b-modernisation',
    '/carrier-system-integration', '/conversion-audit',
    '/shipping-integration', '/shopify-flow', '/b2b-demo', '/eve-curls',
    '/editorial-homepage-demo', '/chilled-delivery-demo', '/engineering-standards',
    // Public storefront case study is self-canonical and explicitly indexable.
    '/projects/storefront-engineering', '/css-lab', '/python-automation', '/data-extraction-automation', '/privacy',
    // Published engineering showcases are included in production only.
    ...(!isVercelPreview ? ['/theme-engineering'] : []),
    ...(!isVercelPreview ? ['/projects/commerce-integration-engineering'] : []),
    // 11 Dec: the complete commercial case study has its own canonical.
    ...(!isVercelPreview ? ['/projects/black-friday-case-study'] : []),
  ];
  return paths.map((path) => ({
    url: new URL(path, 'https://www.jrvallite.com').toString(),
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/privacy' ? 0.3 : path === '/' ? 1 : path === '/experience' || ['/shopify-developer', '/ecommerce-management', '/shopify-cro', '/shopify-app-development'].includes(path) ? 0.9 : 0.7,
  }));
}

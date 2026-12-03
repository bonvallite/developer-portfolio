// Read-only Lighthouse CI against the public production site; never a local build.
// AUDIT_DEVICE selects the desktop preset or default mobile throttling.
// Three samples per route/device; median targets are advisory for the baseline.
const desktop = process.env.AUDIT_DEVICE === 'desktop';
const origin = 'https://www.jrvallite.com';
module.exports = {
  ci: {
    collect: {
      url: ['/', '/cartoncloud-integration', '/analytics-lab',
        '/b2b-modernisation', '/projects/spend-and-save',
        '/projects/commerce-integration-engineering'].map(path => origin + path),
      numberOfRuns: 3,
      settings: desktop ? { preset: 'desktop' } : {},
    },
    assert: {
      assertions: {
        'categories:performance': ['warn', { minScore: 0.95, aggregationMethod: 'median' }],
        'categories:accessibility': ['warn', { minScore: 1, aggregationMethod: 'median' }],
        'categories:best-practices': ['warn', { minScore: 1, aggregationMethod: 'median' }],
        'categories:seo': ['warn', { minScore: 1, aggregationMethod: 'median' }],
        'largest-contentful-paint': ['warn', { maxNumericValue: 2500, aggregationMethod: 'median' }],
        'cumulative-layout-shift': ['warn', { maxNumericValue: 0.1, aggregationMethod: 'median' }],
        'total-blocking-time': ['warn', { maxNumericValue: 200, aggregationMethod: 'median' }],
      },
    },
    // Reports stay in the workflow artefact, not LHCI public temporary storage.
    upload: { target: 'filesystem', outputDir: './artifacts/lighthouse' },
  },
};

import { site } from '../content/site.js';
import { services } from '../content/services.js';

/**
 * Generates /sitemap.xml at build time (works with `output: 'export'`).
 * The thank-you page is deliberately excluded: it is noindex.
 */
export default function sitemap() {
  const base = site.baseUrl.replace(/\/$/, '');
  const now = new Date('2026-12-10');

  const entries = [
    { path: '/', priority: 1.0, changeFrequency: 'monthly' },
    { path: '/services/', priority: 0.9, changeFrequency: 'monthly' },
    ...services.map((s) => ({ path: s.slug, priority: 0.9, changeFrequency: 'monthly' })),
    { path: '/accounting-software/', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/pricing/', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/about/', priority: 0.7, changeFrequency: 'yearly' },
    { path: '/how-we-work/', priority: 0.7, changeFrequency: 'yearly' },
    { path: '/faq/', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/contact/', priority: 0.8, changeFrequency: 'yearly' },
    { path: '/privacy-policy/', priority: 0.3, changeFrequency: 'yearly' },
    { path: '/terms-of-service/', priority: 0.3, changeFrequency: 'yearly' },
    { path: '/disclaimer/', priority: 0.3, changeFrequency: 'yearly' },
  ];

  return entries.map((e) => ({
    url: `${base}${e.path}`,
    lastModified: now,
    changeFrequency: e.changeFrequency,
    priority: e.priority,
  }));
}

export const dynamic = 'force-static';

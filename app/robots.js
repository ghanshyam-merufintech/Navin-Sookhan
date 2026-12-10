import { site } from '../content/site.js';

/**
 * Generates /robots.txt at build time.
 *
 * While `site.indexable` is false the whole site is disallowed and no sitemap
 * is advertised. Flip that one flag in content/site.js at launch.
 */
export default function robots() {
  const base = site.baseUrl.replace(/\/$/, '');

  if (!site.indexable) {
    return {
      rules: [{ userAgent: '*', disallow: '/' }],
    };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/contact/thank-you/'],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}

export const dynamic = 'force-static';

import { site } from '../content/site.js';

/** Generates /robots.txt at build time. */
export default function robots() {
  const base = site.baseUrl.replace(/\/$/, '');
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

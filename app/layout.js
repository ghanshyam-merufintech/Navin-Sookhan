import './globals.css';
import { site } from '../content/site.js';
import { organizationSchema, abs } from '../lib/seo.js';
import Header from '../components/Header.js';
import Footer from '../components/Footer.js';
import StickyCta from '../components/StickyCta.js';
import CookieBanner from '../components/CookieBanner.js';
import JsonLd from '../components/JsonLd.js';

export const metadata = {
  metadataBase: new URL(site.baseUrl.includes('[') ? 'https://example.com' : site.baseUrl),
  title: {
    default: `${site.brand} — ${site.tagline}`,
    template: '%s',
  },
  description: site.coreMessage,
  applicationName: site.brand,
  authors: [{ name: site.principal }],
  formatDetection: { telephone: true, address: false, email: false },
  alternates: { canonical: abs('/') },
  // Site-wide default, so any route that does not go through pageMeta()
  // is still covered by the launch switch.
  robots: site.indexable
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  // Browser UI tint on mobile. The logo's indigo, so the chrome around the
  // page matches the wordmark rather than the old blue palette.
  themeColor: '#2E3192',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-US">
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StickyCta />
        {site.cookieBanner.enabled ? <CookieBanner /> : null}
        <p id="placeholder-note" className="sr-only">
          Links and figures shown in square brackets are unconfirmed placeholders and are not yet active.
        </p>
        <JsonLd data={organizationSchema()} />
      </body>
    </html>
  );
}

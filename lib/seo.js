import { site } from '../content/site.js';
import { primary, supporting } from '../content/keywords.js';

const BASE = site.baseUrl;

export const abs = (path = '/') => `${BASE}${path}`;

/**
 * Build a Next.js Metadata object for a page.
 * Enforces the brief's limits at build time: title < 60 chars, description < 155.
 */
export function pageMeta({ title, description, path = '/', keywords, noindex = false, ogType = 'website' }) {
  if (title && title.length >= 60) {
    throw new Error(`SEO title is ${title.length} chars (must be under 60): "${title}"`);
  }
  if (description && description.length >= 155) {
    throw new Error(`Meta description is ${description.length} chars (must be under 155): "${title}"`);
  }

  /*
   * Keywords come from the researched map in content/keywords.js unless the
   * page overrides them. Resolving them here rather than copying them into
   * each page keeps one source of truth: if the map changes, every page
   * follows, and a page cannot quietly drift onto a term nobody researched.
   *
   * The primary term is placed first because that is the page's single
   * intent; supporting terms follow in the order the map lists them.
   */
  const mapped = [primary[path], ...(supporting[path] ?? [])].filter(Boolean);
  const resolvedKeywords = keywords ?? (mapped.length ? mapped : undefined);

  // While site.indexable is false the whole site is held out of search,
  // whatever an individual page asks for.
  const blocked = noindex || !site.indexable;

  return {
    title,
    description,
    keywords: resolvedKeywords,
    alternates: { canonical: abs(path) },
    robots: blocked
      ? {
          index: false,
          follow: false,
          nocache: true,
          googleBot: { index: false, follow: false, noimageindex: true },
        }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      type: ogType,
      siteName: site.brand,
      title,
      description,
      url: abs(path),
      locale: 'en_US',
      images: [{ url: abs('/og/default.png'), width: 1200, height: 630, alt: `${site.brand} — ${site.tagline}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [abs('/og/default.png')],
    },
  };
}

// ---------------------------------------------------------------------------
// JSON-LD builders
// ---------------------------------------------------------------------------

// Only emit a PostalAddress once it is real. Publishing placeholder values in
// structured data is worse than omitting the property: Google reads it.
const hasAddress = !site.contact.address.street.includes('[');

const postalAddress = hasAddress
  ? {
      '@type': 'PostalAddress',
      streetAddress: site.contact.address.street,
      addressLocality: site.contact.address.locality,
      addressRegion: site.contact.address.region,
      postalCode: site.contact.address.postalCode,
      addressCountry: site.contact.address.country,
    }
  : undefined;

/** Organization + ProfessionalService, emitted site-wide from the root layout. */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': abs('/#organization'),
        name: site.brand,
        legalName: site.legalEntity,
        url: abs('/'),
        slogan: site.tagline,
        description: site.coreMessage,
        email: site.contact.email,
        telephone: site.contact.phone,
        address: postalAddress,
        founder: { '@type': 'Person', '@id': abs('/about/#naveen-sukhan') },
        sameAs: site.social.map((s) => s.href).filter((href) => !href.includes('[')),
      },
      {
        // ProfessionalService is the applicable LocalBusiness subtype for an
        // accounting and advisory practice.
        '@type': ['ProfessionalService', 'AccountingService'],
        '@id': abs('/#practice'),
        name: site.brand,
        url: abs('/'),
        description: site.coreMessage,
        email: site.contact.email,
        telephone: site.contact.phone,
        address: postalAddress,
        areaServed: { '@type': 'Country', name: site.market },
        priceRange: `${site.pricing.bookkeepingFrom}+`,
        parentOrganization: { '@id': abs('/#organization') },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Finance services',
          itemListElement: [
            'Bookkeeping',
            'Accounting and monthly management reports',
            'Financial advisory',
            'Investment and wealth planning',
          ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': abs('/#website'),
        url: abs('/'),
        name: site.brand,
        publisher: { '@id': abs('/#organization') },
        inLanguage: 'en-US',
      },
    ],
  };
}

export function serviceSchema({ name, description, path, serviceType }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': abs(`${path}#service`),
    name,
    description,
    serviceType: serviceType || name,
    url: abs(path),
    provider: { '@id': abs('/#practice') },
    areaServed: { '@type': 'Country', name: site.market },
    audience: { '@type': 'BusinessAudience', name: 'Small and mid-sized businesses' },
  };
}

export function faqSchema(items, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': abs(`${path}#faq`),
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

/** Product + Offer for SookhanBooks Pro at 99 USD per month. */
export function softwareProductSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': abs('/accounting-software/#product'),
    name: site.pricing.softwarePlanName,
    description:
      'AI-native accounting and finance automation software for small and mid-sized businesses, supplied under the Navin Sookhan & Co. banner.',
    category: 'Accounting software',
    brand: { '@type': 'Brand', name: 'SookhanBooks' },
    url: abs('/accounting-software/'),
    offers: {
      '@type': 'Offer',
      '@id': abs('/accounting-software/#offer'),
      price: site.pricing.softwarePriceNumeric,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: site.links.signUp,
      seller: { '@id': abs('/#organization') },
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: site.pricing.softwarePriceNumeric,
        priceCurrency: 'USD',
        unitText: 'MONTH',
        billingDuration: 1,
        billingIncrement: 1,
      },
    },
  };
}

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': abs('/about/#naveen-sukhan'),
    name: site.principal,
    // Left as a placeholder on purpose: no credentials were confirmed.
    jobTitle: 'Financial Consultant and Educator',
    worksFor: { '@id': abs('/#organization') },
    url: abs('/about/'),
  };
}

export function breadcrumbSchema(trail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      item: abs(item.href),
    })),
  };
}

export function contactPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': abs('/contact/#contactpage'),
    url: abs('/contact/'),
    name: 'Contact and book a consultation',
    about: { '@id': abs('/#practice') },
  };
}

// ---------------------------------------------------------------------------
// SINGLE SOURCE OF TRUTH FOR BRAND, CONTACT AND COMMERCIAL FACTS
//
// Everything wrapped in [SQUARE BRACKETS] is an unconfirmed placeholder.
// Search the repo for "[" to find every one of them. They render visibly on
// the page on purpose, so nothing unverified can ship by accident.
// ---------------------------------------------------------------------------

export const site = {
  brand: 'Navin Sookhan & Co.',
  shortBrand: 'Navin Sookhan & Co.',
  principal: 'Navin Sookhan',
  legalEntity: '[LEGAL ENTITY NAME]',

  // Tagline option 1 of 3 (see docs/assumptions-and-open-questions.md).
  tagline: 'One partner for your books, your numbers and your growth.',

  coreMessage:
    'Bookkeeping, accounting, financial advisory and accounting software, in one place.',

  market: 'United States',
  currency: 'USD',
  currencySymbol: '$',
  locale: 'en-US',
  spelling: 'US English',

  // ---------------------------------------------------------------------
  // SEARCH ENGINE INDEXING — THE LAUNCH SWITCH
  //
  // false: every page sends `noindex, nofollow`, robots.txt disallows the
  // whole site, and sitemap.xml is not advertised. This is correct while the
  // site still carries placeholders, sample testimonials and unreviewed legal
  // pages — none of that should be in a search index under Navin's name.
  //
  // Set to true at launch, once the blockers in
  // docs/assumptions-and-open-questions.md are closed. Nothing else to change.
  // ---------------------------------------------------------------------
  indexable: false,

  // Canonical base URL. Swap before launch; used by canonical tags,
  // sitemap.xml, robots.txt and every JSON-LD @id.
  baseUrl: 'https://[DOMAIN].com',

  contact: {
    // From nsookhanfinancialconsultant.my.canva.site (read 10 December 2026).
    // NOTE: a hotmail address weakens trust on a finance site. Recommend
    // moving to an address on the practice domain before launch.
    email: 'nsookhan80@hotmail.com',
    phone: '+1 868 326 9414',
    phoneHref: 'tel:+18683269414',
    address: {
      // +1 868 is Trinidad and Tobago, which does not match the United States
      // market selected for this build. See open question 0.
      street: '[STREET ADDRESS]',
      locality: '[CITY]',
      region: '[STATE / REGION]',
      postalCode: '[POSTAL CODE]',
      country: '[COUNTRY CODE]',
      countryName: '[COUNTRY]',
    },
    hours: '[BUSINESS HOURS]',
    meetings: 'In person or online.',
  },

  links: {
    // CRITICAL: this is the sign-up link, not a free trial link.
    signUp: '[SIGN_UP_URL]',
    demo: '[DEMO_URL]',
    calendar: '[CALENDAR_URL]',
    // The product sits on this site, so there is no separate product site.
    softwareSite: '/accounting-software/',
    // Country pricing page. Only used when the market is not the US.
    countryPricing: null,
  },

  social: [
    { label: 'LinkedIn', href: '[LINKEDIN_URL]' },
    { label: 'X', href: '[X_URL]' },
    { label: 'YouTube', href: '[YOUTUBE_URL]' },
  ],

  // Trust strip. Figures were NOT supplied, so they stay as placeholders.
  // Do not replace with estimates.
  // Trust strip. Every figure here must be defensible without a caveat.
  // Client counts and country counts were never supplied, and inventing them
  // on a finance site is a misrepresentation risk, so the strip uses three
  // facts that are true today instead of two numbers nobody can stand behind.
  // Swap in real client/country figures when they exist — the labels below
  // are the ones to replace first.
  trust: [
    // Stated on nsookhanfinancialconsultant.my.canva.site — treated as confirmed.
    { figure: '20+', label: 'Years in the financial industry' },
    // Bookkeeping, accounting and reporting, advisory, investment and wealth planning.
    { figure: '4', label: 'Services under one roof' },
    // The whole proposition: one ledger feeds the books, the reports and the advice.
    { figure: '1', label: 'Ledger behind every number' },
  ],

  credentials: [
    'Financial Consultant and Educator, 20+ years in the financial industry',
    '[CREDENTIAL 2, e.g. professional body membership and number]',
    '[CREDENTIAL 3, e.g. licence or certification]',
  ],

  responseTimes: {
    email: '[CONFIRM: e.g. same business day]',
    urgent: '[CONFIRM: e.g. within 2 business hours]',
    reporting: '[CONFIRM: e.g. by the 10th business day of the following month]',
  },

  pricing: {
    bookkeepingFrom: '$399',
    bookkeepingFromLabel: '$399 per month',
    softwarePlanName: 'SookhanBooks Pro',
    softwarePrice: '$99',
    softwarePriceLabel: '$99 per month',
    softwarePriceNumeric: '99',
    advisory: 'Quote-based',
    taxNote: 'Prices exclude taxes where applicable.',
    // "Cancel anytime" is a commercial commitment that was never confirmed, so
    // it is not claimed. Put it back once the notice period is agreed.
    cancelNote: '',
  },

  cookieBanner: {
    // The market is the United States. A consent banner is included because
    // several US states (CA, CO, CT, VA and others) give visitors opt-out
    // rights over sale/sharing and targeted advertising.
    enabled: true,
  },
};

export const software = {
  name: 'SookhanBooks',
  // Positioning line required by the brief.
  // The product is presented as the practice's own. The underlying platform
  // is not named on the front end; it is covered generically in the terms and
  // the disclaimer, which is where it legally matters.
  positioning: `Your own accounting software, under the ${site.brand} banner.`,
  // ---------------------------------------------------------------------
  // The feature list no longer lives here.
  //
  // It was a placeholder set invented as scaffolding. On 10 December 2026 it
  // was replaced by content/software.js, which is sourced from the platform's
  // own feature registry and carries its provenance in the file. Do not add a
  // `features` array back to this file: software.js imports site.js, so the
  // dependency only runs one way, and splitting the feature data across both
  // is how the two drift apart.
  //
  // featuresConfirmed is kept as `true` because the replacement data is real.
  // ---------------------------------------------------------------------
  featuresConfirmed: true,
  logo: {
    // The real product lockup — mark plus wordmark. Supplied by the client
    // on 10 December 2026, so this is no longer a placeholder.
    // Generated from public/brand/src/ by scripts/make-brand-assets.py.
    path: '/brand/sookhanbooks-logo.png',
    present: true,
    alt: 'SookhanBooks',
    width: 817,
    height: 256,
  },
  // The mark on its own, used for the header, the favicon and the social card.
  mark: {
    path: '/brand/sookhanbooks-mark.png',
    present: true,
    alt: 'SookhanBooks',
    width: 512,
    height: 512,
  },
};

export const nav = {
  primary: [
    {
      label: 'Services',
      href: '/services/',
      children: [
        { label: 'Bookkeeping', href: '/services/bookkeeping/' },
        { label: 'Accounting and monthly management reports', href: '/services/accounting-and-management-reports/' },
        { label: 'Financial advisory', href: '/services/financial-advisory/' },
        { label: 'Investment and wealth planning', href: '/services/investment-and-wealth-planning/' },
      ],
    },
    { label: 'Accounting Software', href: '/accounting-software/' },
    { label: 'Pricing', href: '/pricing/' },
    { label: 'About', href: '/about/' },
    { label: 'FAQ', href: '/faq/' },
  ],
  footerServices: [
    { label: 'Bookkeeping', href: '/services/bookkeeping/' },
    { label: 'Accounting and management reports', href: '/services/accounting-and-management-reports/' },
    { label: 'Financial advisory', href: '/services/financial-advisory/' },
    { label: 'Investment and wealth planning', href: '/services/investment-and-wealth-planning/' },
    { label: 'SookhanBooks software', href: '/accounting-software/' },
  ],
  footerCompany: [
    { label: 'About Navin', href: '/about/' },
    { label: 'How we work', href: '/how-we-work/' },
    { label: 'Pricing', href: '/pricing/' },
    { label: 'FAQ', href: '/faq/' },
    { label: 'Contact', href: '/contact/' },
  ],
  footerLegal: [
    { label: 'Privacy policy', href: '/privacy-policy/' },
    { label: 'Terms of service', href: '/terms-of-service/' },
    { label: 'Disclaimer', href: '/disclaimer/' },
  ],
};

export const disclaimer =
  'Information on this website is for general information only and does not constitute investment, legal or tax advice. ' +
  `${site.brand} is not a registered investment adviser unless stated otherwise. ` +
  'Past performance and forecasts are not guarantees of future results.';

// Last substantive content review. Absolute dates only — never "recently".
export const lastReviewed = '10 December 2026';

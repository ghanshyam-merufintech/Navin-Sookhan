/*
 * KEYWORD MAP — United States
 *
 * WHAT THIS DATA IS, AND WHAT IT IS NOT
 *
 * Every phrase below was pulled from live Google and Bing autocomplete and
 * "People also ask" data for the United States on 10 December 2026. They are
 * real queries that real people type. That part is measured.
 *
 * There are NO SEARCH VOLUME FIGURES here, deliberately. Volume was not
 * available at the time of writing:
 *
 *   - Ahrefs:  Free plan, workspace unit limit 0
 *   - Semrush: every keyword report returned "no API units left"
 *   - KeywordTool: guest access returns keyword text only
 *
 * Inventing plausible-looking numbers would have been easy and would have
 * made this file worse than useless, because the page priorities below would
 * then rest on fiction. Autocomplete tells you what people ask; it does not
 * tell you how many. Treat the ordering here as an intent map, not a traffic
 * forecast, and revalidate it against Search Console once the site is indexed
 * and has ninety days of data. See docs/assumptions-and-open-questions.md.
 *
 * WHAT THE DATA SHOWED
 *
 * 1. Bookkeeping queries are overwhelmingly COST-led. "how much do bookkeeping
 *    services cost", "outsourced bookkeeping cost", "what to charge for
 *    bookkeeping services", "how much are monthly bookkeeping services". The
 *    pricing page is therefore a primary entry point, not a late-funnel page,
 *    and hiding prices behind "contact us" would forfeit the whole cluster.
 *
 * 2. "near me" runs through every small-business variant. That is local
 *    intent, and it cannot be won without a confirmed service address and a
 *    Google Business Profile. Flagged as a blocker rather than targeted.
 *
 * 3. AI queries are ANXIETY-led, not feature-led. "will ai replace
 *    accountants", "are accountants safe from ai", "can ai do accounting",
 *    "how is ai used in accounting". The software page answers these head-on
 *    in content/software.js rather than talking past them.
 *
 * 4. Software buyers self-qualify by segment: "for small business", "for
 *    accountants", "for accounting firms". Those are distinct intents and
 *    want distinct sections, not one generic page.
 */

/** Primary term per route. One page, one primary intent — no two pages compete. */
export const primary = {
  '/': 'AI bookkeeping and accounting services',
  '/accounting-software/': 'AI bookkeeping software for small business',
  '/services/': 'small business bookkeeping and accounting services',
  '/services/bookkeeping/': 'outsourced bookkeeping for small business',
  '/services/accounting-and-management-reports/': 'monthly management reports',
  '/services/financial-advisory/': 'cash flow forecasting for small business',
  '/services/investment-and-wealth-planning/': 'investment and wealth planning support',
  '/pricing/': 'bookkeeping services cost',
  '/about/': 'Navin Sookhan financial consultant',
  '/how-we-work/': 'how outsourced bookkeeping works',
  '/faq/': 'bookkeeping and AI accounting questions',
  '/contact/': 'book a bookkeeping consultation',
};

/**
 * Supporting terms per route. Drawn from autocomplete; phrased as people
 * actually type them, including the ones that are grammatically awkward.
 */
export const supporting = {
  '/': [
    'AI bookkeeping software',
    'AI accounting software for small business',
    'bookkeeping and accounting services',
    'outsourced bookkeeping and accounting',
  ],
  '/accounting-software/': [
    'AI accounting software',
    'best AI bookkeeping software for small business',
    'AI bookkeeping software for accountants',
    'AI powered bookkeeping software',
    'bookkeeping software with AI',
    'AI bookkeeping tools',
    'accounting software with advanced features',
  ],
  '/services/': [
    'what services are included in bookkeeping',
    'what do bookkeeping services include',
    'accounting and bookkeeping services',
  ],
  '/services/bookkeeping/': [
    'outsourced bookkeeping services',
    'outsourced bookkeeping companies',
    'outsource bookkeeping for small business',
    'bank reconciliation services',
    'accounts payable processing',
  ],
  '/services/accounting-and-management-reports/': [
    'month-end close',
    'management accounts for small business',
    'monthly financial reporting',
  ],
  '/services/financial-advisory/': [
    'cash flow forecasting',
    'budgeting for small business',
    'financial forecasting services',
  ],
  '/services/investment-and-wealth-planning/': [
    'goal based planning',
    'surplus cash planning',
    'investment planning framework',
  ],
  '/pricing/': [
    'how much do bookkeeping services cost',
    'outsourced bookkeeping cost',
    'monthly bookkeeping services cost',
    'AI accounting software pricing',
  ],
  '/about/': ['financial consultant', 'financial educator', 'bookkeeping practice'],
  '/how-we-work/': [
    'how do bookkeeping services work',
    'bookkeeping onboarding process',
    'monthly reporting cadence',
  ],
  '/faq/': [
    'will AI replace accountants',
    'can AI do accounting',
    'how is AI used in accounting',
    'is my data safe with AI accounting software',
  ],
  '/contact/': ['contact a bookkeeper', 'bookkeeping consultation'],
};

/**
 * Real questions from "People also ask" and autocomplete, by theme. Used to
 * shape FAQ content — these are the exact phrasings, not cleaned-up versions,
 * because matching the question as asked is the point.
 */
export const questions = {
  cost: [
    'How much do bookkeeping services cost?',
    'How much are monthly bookkeeping services?',
    'What do bookkeeping services include?',
  ],
  scope: [
    'What are basic bookkeeping services?',
    'What are outsourced bookkeeping services?',
    'How do bookkeeping services work?',
  ],
  ai: [
    'Will AI replace accountants?',
    'Can AI do accounting?',
    'How is AI used in accounting?',
    'Does AI do bookkeeping?',
  ],
};

/**
 * Deliberately NOT targeted, and why. Kept in the file so the decision is
 * revisited on purpose rather than forgotten.
 */
export const excluded = [
  {
    term: 'bookkeeping services near me',
    reason:
      'Strong, repeated local intent — but it cannot be won without a confirmed service address and a Google Business Profile, and neither exists yet. Targeting it now would produce a page that ranks for nothing. Revisit once the address is confirmed.',
  },
  {
    term: 'free bookkeeping software / bookkeeping ai free',
    reason: 'High volume, wrong intent. The product is paid; this traffic does not convert and dilutes the page.',
  },
  {
    term: 'investment management / wealth management / grow your wealth',
    reason:
      'Confirmed excluded on 10 December 2026. Note the distinction the site relies on: investment and wealth PLANNING SUPPORT is offered and targeted; investment MANAGEMENT is not, and neither is any language implying a return. The Canva site used "grow and protect your wealth" — that wording is deliberately not carried across. See /services/investment-and-wealth-planning/ and the disclaimer.',
  },
  {
    term: 'is bookkeeping dying / is bookkeeping a dying industry',
    reason: 'Industry-anxiety queries from practitioners, not from buyers. Wrong audience entirely.',
  },
];

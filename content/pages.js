import { site, software, disclaimer } from './site.js';

// ---------------------------------------------------------------------------
// PAGE COPY (everything except the four service pages, which live in
// content/services.js). docs/copy.md is generated from these modules by
// `npm run export:copy`, so the copy deck and the site can never drift.
// ---------------------------------------------------------------------------

export const home = {
  slug: '/',
  seo: {
    // Primary: "AI bookkeeping and accounting services" (content/keywords.js).
    title: 'AI Accounting Software & Bookkeeping | Navin Sookhan',
    description:
      'AI accounting software with a real bookkeeper behind it. SookhanBooks from $99 a month, bookkeeping from $399. Reviewed and signed off by a person.',
  },
  hero: {
    // The positioning turns on the second clause, not the first. Plenty of
    // products claim the AI; almost none of them put a named accountable
    // person behind the output. The US search data is full of "will AI
    // replace accountants" — this answers that in the H1 rather than
    // waiting for the FAQ.
    h1: `${software.name}: AI accounting software, with a real bookkeeper behind it.`,
    sub: 'The software reads your bills, matches your bank lines and categorizes as it goes. We review what it did, close your month and sign it off. You get the speed of automation without having to trust it blindly.',
    primaryCta: { label: `Sign Up for ${software.name}`, href: site.links.signUp },
    secondaryCta: { label: 'Book a Consultation', href: '/contact/' },
    note: `${site.pricing.softwarePlanName} is ${site.pricing.softwarePriceLabel}. Bookkeeping packages start from ${site.pricing.bookkeepingFromLabel}.`,
    // Short, checkable statements. No figures, because none are confirmed.
    proof: [
      'Read-only bank connections',
      'Nothing files without approval',
      'A person closes every month',
    ],
  },

  /**
   * The AI section. Leads the page, because the software is now the headline
   * product. The capability tiles come from content/software.js, which is
   * sourced from the platform's own feature registry.
   */
  aiSection: {
    eyebrow: 'What the software does',
    heading: 'The repetitive half of bookkeeping, done as it happens',
    sub: 'Not a chatbot bolted onto a ledger. The automation sits inside the workflow, so the books are close to current rather than reconstructed at month end.',
    cta: { label: `Explore ${software.name}`, href: '/accounting-software/' },
  },

  /**
   * Answers the anxiety queries directly — "will AI replace accountants",
   * "can AI do accounting". Published on the home page rather than buried,
   * because it is the objection that decides the sale.
   */
  aiHonesty: {
    eyebrow: 'The honest version',
    heading: 'What the AI does not do',
    sub: 'Every automated finance product is cheerful about its capabilities. The boundaries matter more, so here they are.',
  },
  fourWays: {
    heading: 'Four ways we work with you',
    sub: 'Take one. Take all four. The numbers are the same either way, because they come from the same ledger.',
  },
  whyOnePartner: {
    heading: 'Why one partner',
    sub: 'Splitting finance across a bookkeeper, an accountant, an adviser and a software vendor is how small discrepancies become expensive ones.',
    points: [
      {
        title: 'Fewer vendors to manage',
        body: 'One engagement, one point of contact, one invoice. Nobody has to be introduced to your business twice, and no question falls between two providers who each assumed the other had it.',
      },
      {
        title: 'One set of numbers',
        body: 'The ledger, the management report and the forecast are built from the same data. When a figure changes, it changes everywhere, so you are never reconciling two versions of the same month.',
      },
      {
        title: 'Advice based on your real books',
        body: 'Because we keep the records, advisory work starts from what actually happened rather than from a spreadsheet rebuilt from memory. That makes the answer faster and the assumptions checkable.',
      },
    ],
  },
  // Navin's own welcome statement, reproduced verbatim from
  // nsookhanfinancialconsultant.my.canva.site. Do not paraphrase it: it is a
  // direct quote and is presented as one.
  founder: {
    eyebrow: 'Meet Navin',
    heading: 'Financial success starts here: expertise, education, excellence.',
    quote:
      'Welcome! I’m Navin Sookhan, a seasoned Financial Consultant/Educator with over 20 years of experience in the financial industry. My mission is to empower individuals and businesses to take control of their financial future through tailored strategies, actionable insights, and expert guidance. Whether you’re looking to optimize your investments, grow your business, or achieve personal financial success, I’m here to help you turn your goals into tangible results. Let’s create a brighter financial future together.',
    name: 'Navin Sookhan',
    role: 'Financial Consultant and Educator',
    photo: {
      // Taken from Navin's own published Canva site on 10 December 2026.
      // 56 KB, 535x799. Replace with a higher-resolution headshot when one
      // exists: this is the only photograph on the site, so it carries weight.
      path: '/brand/navin-sookhan.jpg',
      present: true,
      alt: 'Navin Sookhan, Financial Consultant and Educator',
      width: 535,
      height: 799,
    },
    cta: { label: 'More about Navin', href: '/about/' },
  },

  pricingTeaser: {
    heading: 'Straightforward pricing',
    sub: 'Services and software are priced separately. Taking one does not commit you to the other.',
    cards: [
      {
        title: 'Bookkeeping',
        price: `from ${site.pricing.bookkeepingFrom}`,
        unit: 'per month',
        body: 'Categorization, reconciliation, payables and receivables, on a weekly rhythm. Final package depends on transaction volume and connected accounts.',
        cta: { label: 'See bookkeeping packages', href: '/pricing/' },
      },
      {
        title: site.pricing.softwarePlanName,
        price: site.pricing.softwarePrice,
        unit: 'per month',
        body: 'One plan, with all Pro features included. Your own accounting software, under our banner, running the same ledger our team works in.',
        cta: { label: 'Sign Up', href: site.links.signUp, primary: true },
        featured: true,
      },
      {
        title: 'Advisory and reporting',
        price: 'Quote',
        unit: 'based on scope',
        body: 'Monthly management reporting, cash flow forecasting, budgeting and planning. Scoped and quoted in writing before work starts.',
        cta: { label: 'Book a Consultation', href: '/contact/' },
      },
    ],
  },
  testimonials: {
    heading: 'What clients say',
    sub: 'Three slots, sized for 25 to 45 words each.',
    // ------------------------------------------------------------------
    // SAMPLE CONTENT, NOT REAL CLIENTS.
    // These exist so the section renders at the right length and the layout
    // can be approved. Every card renders with a visible "Sample" tag and the
    // section carries a replace-before-launch banner, because an unlabelled
    // invented testimonial on a finance site is a misrepresentation risk.
    // Replace with real quotes only once you have written permission AND the
    // client has approved the exact wording. Then set `isSample: false`,
    // which removes the tags and the banner.
    // ------------------------------------------------------------------
    isSample: true,
    sampleNotice:
      'Sample content. These are not real clients and must be replaced with approved quotes, or the section removed, before launch.',
    slots: [
      {
        quote:
          'We were four months behind and dreading year-end. They told us exactly what state the books were in, gave us a date we would be current by, and hit it. The weekly update means I never have to ask.',
        name: 'Sample name',
        business: 'Sample business, industry',
        // Client logo, not a headshot: a business can supply a logo, and a
        // stock portrait beside an endorsement reads as invented.
        logo: { present: false, path: null, alt: null },
      },
      {
        quote:
          'The management report is the first one I have actually read. Three numbers I care about, the variance, and a paragraph telling me why it moved. It takes five minutes and I know where we stand.',
        name: 'Sample name',
        business: 'Sample business, industry',
        // Client logo, not a headshot: a business can supply a logo, and a
        // stock portrait beside an endorsement reads as invented.
        logo: { present: false, path: null, alt: null },
      },
      {
        quote:
          'We nearly took on two hires we could not have afforded past March. The 13-week cash flow made that obvious before we signed anything, and it was built from our own books rather than a guess.',
        name: 'Sample name',
        business: 'Sample business, industry',
        // Client logo, not a headshot: a business can supply a logo, and a
        // stock portrait beside an endorsement reads as invented.
        logo: { present: false, path: null, alt: null },
      },
    ],
  },
  faqTeaser: {
    heading: 'Common questions',
    keys: ['bookkeeping-included', 'software-without-services', 'outside-market', 'get-started'],
  },
};

export const servicesOverview = {
  slug: '/services/',
  seo: {
    title: 'Accounting & Bookkeeping Services | Navin Sookhan',
    description:
      'Bookkeeping, accounting and monthly management reports, financial advisory, and investment and wealth planning support for small and mid-sized businesses.',
  },
  h1: 'Services',
  promise: 'Four services, one ledger, one point of contact.',
  intro:
    'Each service below works on its own. Together they remove the handovers: the books feed the reports, the reports feed the advice, and nobody has to reconcile two versions of the same month. The software is the ledger underneath all of it, and we run it for you.',
  howItFits: {
    heading: 'How the four fit together',
    steps: [
      {
        title: 'Bookkeeping keeps the record',
        body: 'Transactions coded, accounts reconciled, payables and receivables current. Everything downstream depends on this being right.',
      },
      {
        title: 'Accounting turns it into a report',
        body: 'Month-end close, the three statements, and a management report with commentary on what changed and why.',
      },
      {
        title: 'Advisory turns the report into decisions',
        body: 'Cash flow forecasting, budgeting, scenario models and planning, built on closed books rather than estimates.',
      },
      {
        title: 'Planning handles the surplus',
        body: 'When the business generates more cash than it needs, a documented framework for what that cash is for.',
      },
    ],
  },
};

export const softwarePage = {
  slug: '/accounting-software/',
  seo: {
    // Primary: "AI bookkeeping software for small business".
    title: 'AI Bookkeeping Software for Small Business | SookhanBooks',
    description:
      'AI bookkeeping software for small business: bills read, bank lines matched, books kept current. SookhanBooks Pro is $99 a month, reviewed by a person.',
  },
  h1: 'AI bookkeeping software for small business',
  promise: software.positioning,
  intro:
    'SookhanBooks reads your bills, matches your bank lines and categorizes as it goes, so the books stay close to current instead of being rebuilt at month end. The automation handles the mechanical work. The judgement — what the numbers mean and what to do about them — stays with people. You can run it yourself, or have our team run it for you.',
  featuresHeading: 'What the software does',
  featuresNote:
    'Every capability below is a real feature of the platform, listed in content/software.js with its provenance. Nothing here is aspirational.',

  /**
   * Answers the four questions US searchers actually ask about AI and
   * accounting. Sourced from live autocomplete — see content/keywords.js.
   * These sit high on the page rather than in a footer FAQ, because they are
   * the objection that decides whether the rest of the page gets read.
   */
  aiExplainer: {
    eyebrow: 'Straight answers',
    heading: 'What the AI is, and what it is not',
    sub: 'The most-searched questions about AI in accounting are not about features. They are about whether any of it can be trusted. Those deserve a direct answer.',
  },

  boundaries: {
    heading: 'Where the automation stops',
    sub: 'Four hard limits. They are deliberate, and they are why a person still signs off your month.',
  },
  plan: {
    heading: 'One plan',
    name: site.pricing.softwarePlanName,
    price: site.pricing.softwarePrice,
    unit: 'per month',
    // Brief rule: never write "starting from" on Pro.
    line: 'All Pro features included.',
    ctaPrimary: { label: 'Sign Up', href: site.links.signUp },
    ctaSecondary: { label: 'Book a Demo', href: site.links.demo },
    footnote: `${site.pricing.taxNote} ${site.pricing.cancelNote}`,
  },
  connection: {
    heading: 'How the software and the services connect',
    sub: 'The software is not a separate product line sitting next to the services. It is the ledger the services run on.',
    points: [
      {
        title: 'The software is the ledger',
        body: 'Bank feeds, coded transactions, bills, invoices and reconciliations all live in SookhanBooks. It is the single record of what happened.',
      },
      {
        title: 'The team runs it for you',
        body: 'You can operate it yourself, or our bookkeeping service does the daily and weekly work inside it while you keep full access and ownership of the data.',
      },
      {
        title: 'Advisory uses the same numbers',
        body: 'Management reports and forecasts are built from that same ledger, so there is no export, no rebuild and no second version of the month to reconcile.',
      },
    ],
  },
  faq: [
    {
      q: 'Can I use the software without your services?',
      a: 'Yes. SookhanBooks Pro is $99 per month and stands alone, with all Pro features included. Plenty of clients run it themselves and only come to us for year-end or advisory work. The services are priced separately, so you can add bookkeeping later without changing your software plan.',
    },
    {
      q: 'Is SookhanBooks built by you?',
      a: 'SookhanBooks is our product, supplied and supported by us, and it runs on infrastructure operated by a third-party platform provider. That arrangement is set out in the terms of service. What it means in practice is that you deal with one provider for both the software and the people running it.',
    },
    {
      q: 'Can I move my existing data in?',
      a: 'Yes. QuickBooks, Xero, Zoho and Wave are supported directly: transactions, contacts, items and opening balances come across, and a dry run shows exactly what will land before anything is committed. If the result is not what you expected, it rolls back. We scope the cut-over with you first and tell you plainly what will and will not carry over.',
    },
  ],
};

export const pricingPage = {
  slug: '/pricing/',
  seo: {
    title: 'Pricing: Bookkeeping & Software Plans',
    description:
      'Bookkeeping packages from $399 per month. SookhanBooks Pro at $99 per month with all Pro features. Advisory and management reporting quoted to scope.',
  },
  h1: 'Pricing',
  promise: 'Three things to buy, priced separately, with no bundle you have to take to get one of them.',
  intro:
    'Bookkeeping is packaged by transaction volume. The software is a single plan at a single price. Advisory and management reporting are quoted against scope, because a 13-week cash flow forecast for a business with two bank accounts is not the same job as one for a business with twelve.',
  bookkeeping: {
    heading: 'Bookkeeping packages',
    sub: `From ${site.pricing.bookkeepingFromLabel}. Package names and limits below are placeholders pending confirmation.`,
    // Only $399 is a confirmed figure. Everything marked [CONFIRM] is not.
    columns: ['[PACKAGE 1]', '[PACKAGE 2]', '[PACKAGE 3]'],
    priceRow: [site.pricing.bookkeepingFromLabel, '[PRICE] per month', '[PRICE] per month'],
    rows: [
      { label: 'Monthly transaction limit', values: ['[CONFIRM]', '[CONFIRM]', '[CONFIRM]'] },
      { label: 'Connected accounts', values: ['[CONFIRM]', '[CONFIRM]', '[CONFIRM]'] },
      { label: 'Transaction categorization', values: ['Weekly', 'Weekly', 'Daily'] },
      { label: 'Bank reconciliation', values: ['Monthly', 'Monthly', 'Monthly'] },
      { label: 'Accounts payable processing', values: [false, true, true] },
      { label: 'Accounts receivable tracking and reminders', values: [false, true, true] },
      { label: 'Payroll journal entries', values: [false, '[CONFIRM]', true] },
      { label: 'Sales tax tracking', values: ['[CONFIRM]', '[CONFIRM]', '[CONFIRM]'] },
      { label: 'Profit and loss and balance sheet', values: [true, true, true] },
      { label: 'Monthly management report with commentary', values: [false, false, true] },
      { label: 'Written work updates', values: ['Weekly', 'Weekly', 'Daily'] },
    ],
    cta: { label: 'Book a Consultation', href: '/contact/' },
    note: 'Final package and price depend on monthly transaction volume and the number of connected accounts. We confirm both in writing before work starts. Historical clean-up is quoted separately as a one-off.',
  },
  softwareBlock: {
    heading: site.pricing.softwarePlanName,
    price: site.pricing.softwarePrice,
    unit: 'per month',
    line: 'All Pro features included.',
    cta: { label: 'Sign Up', href: site.links.signUp },
    secondary: { label: 'Book a Demo', href: site.links.demo },
    link: { label: 'See what is in Pro', href: '/accounting-software/' },
  },
  advisoryBlock: {
    heading: 'Advisory and management reporting',
    price: site.pricing.advisory,
    unit: 'scoped per engagement',
    body: 'Monthly management reporting, 13-week cash flow forecasting, budgeting, forecasting, business and strategy planning, and investment and wealth planning support.',
    bullets: [
      'Fixed monthly fee for ongoing reporting and review cadence.',
      'Fixed fee for defined one-off projects such as an annual budget build.',
      'Scope, deliverables and fee agreed in writing before work starts.',
    ],
    cta: { label: 'Book a Consultation', href: '/contact/' },
  },
  everyPlan: {
    heading: 'What is included in every plan',
    items: [
      'A named point of contact who knows your business.',
      'Written work updates on an agreed cadence.',
      `Questions answered ${site.responseTimes.email}.`,
      'Your data stays yours, exportable at any time.',
      'Scope and fee agreed in writing before any work starts.',
      'No long-term contract. [CONFIRM]',
    ],
  },
  footnote: `${site.pricing.taxNote} ${site.pricing.cancelNote} All prices in ${site.currency}.`,
};

export const aboutPage = {
  slug: '/about/',
  seo: {
    title: 'About Navin Sookhan | Navin Sookhan & Co.',
    description:
      'Navin Sookhan, Financial Consultant and Educator with 20+ years in finance. Bookkeeping, accounting, advisory and accounting software for businesses.',
  },
  h1: 'Navin Sookhan, Financial Consultant and Educator',
  promise: site.tagline,
  // Facts taken from nsookhanfinancialconsultant.my.canva.site (10 December
  // 2026): name, title, 20+ years, and the mission statement in his own words.
  // Everything still marked is a gap only Navin can fill. Nothing is invented.
  bioConfirmed: false,
  bio: [
    'Navin Sookhan is a Financial Consultant and Educator with over 20 years of experience in the financial industry, working with [SECTORS SERVED] on bookkeeping, accounting and financial advisory. [PRIOR EXPERIENCE: roles and context, as confirmed.]',
    'His stated mission is to empower individuals and businesses to take control of their financial future through tailored strategies, actionable insights and expert guidance. Alongside the advisory work, he teaches: financial education, coaching and training for owners and their teams. [CONFIRM: how much weight the education side should carry on this site.]',
    'The practice brings the whole of that work under one roof. Businesses were paying three or four providers for finance work and none of them held the full picture, so the books, the monthly management report and the advisory all run off one ledger in SookhanBooks. Advice starts from closed numbers rather than estimates. [CONFIRM: Navin’s own wording for why he built the practice.]',
  ],
  delivery: {
    heading: 'Where the work is done',
    body: 'Clients are based in [CLIENT MARKETS — CONFIRM]. The delivery team is based in [TEAM LOCATION — CONFIRM]. We say this plainly because it matters for time zones, for turnaround and for where your data is processed. [CONFIRM: whether any work is performed outside the client’s market, and disclose it here.]',
  },
  photo: {
    required: true,
    alt: 'Navin Sookhan, founder of Navin Sookhan & Co.',
    note: 'Currently the photo from the existing Canva site (535x799). Replace with a higher-resolution professional headshot when one is available.',
    path: '/brand/navin-sookhan.jpg',
    present: true,
    width: 535,
    height: 799,
  },
  values: {
    heading: 'How the practice works',
    items: [
      {
        title: 'Say the number',
        body: 'If the answer is uncertain, we say how uncertain and why, rather than presenting a single figure with false confidence.',
      },
      {
        title: 'Write it down',
        body: 'Assumptions, decisions and open questions go in writing, so nobody is relying on what they think was said on a call.',
      },
      {
        title: 'No surprises on fees',
        body: 'Scope and fee agreed before work starts. If scope changes, we re-quote before doing the work, not after.',
      },
    ],
  },
};

export const howWeWork = {
  slug: '/how-we-work/',
  seo: {
    title: 'How We Work: Onboarding & Reporting',
    description:
      'Onboarding in four steps, written daily or weekly work updates, a fixed monthly reporting cadence, and named response times for every channel.',
  },
  h1: 'How we work',
  promise: 'A fixed routine, written updates, and a date you can hold us to.',
  intro:
    'Most of the frustration in outsourced finance comes from not knowing where things stand. The routine below is the same for every client, so you always know what has happened, what is waiting on you and when the next report lands.',
  onboarding: {
    heading: 'Onboarding in four steps',
    steps: [
      {
        title: 'Connect accounts',
        body: 'We set up your ledger, connect bank, card and payment accounts, agree your chart of accounts and coding rules, and confirm who approves what. [CONFIRM: typical duration.]',
      },
      {
        title: 'Clean-up',
        body: 'We review the existing records, tell you plainly what shape they are in, quote any historical clean-up as a one-off, and bring the books current to an agreed cut-off date.',
      },
      {
        title: 'Monthly routine',
        body: 'Categorization and reconciliation run on your agreed cadence. Payables and receivables are worked through the month. Open questions are raised as they arise, not at month end.',
      },
      {
        title: 'Reporting',
        body: `Month-end close on a fixed calendar, then the management report ${site.responseTimes.reporting}, with written commentary before any meeting.`,
      },
    ],
  },
  updates: {
    heading: 'What your daily work update contains',
    sub: 'Daily for high-volume accounts, weekly for most clients. Same format every time, so it is quick to read.',
    items: [
      'Work completed, and the date the books are now current to.',
      'Items we could not code, each with the specific question we need answered.',
      'Bills captured and awaiting approval, with amounts and due dates.',
      'Invoices that moved into a later aging bracket.',
      'Anything unusual that is worth a second look.',
      'What is next, and what is waiting on you.',
    ],
  },
  comms: {
    heading: 'Communication and response times',
    sub: 'All response times below need confirming before launch.',
    rows: [
      {
        channel: 'Email',
        use: 'Default channel for anything that should be on the record.',
        target: site.responseTimes.email,
      },
      {
        channel: '[CONFIRM: Slack or WhatsApp]',
        use: 'Quick questions and approvals during the working day.',
        target: '[CONFIRM]',
      },
      {
        channel: 'Scheduled call',
        use: 'Monthly report walkthrough and quarterly planning.',
        target: 'Booked in advance',
      },
      {
        channel: 'Urgent',
        use: 'Payment about to be missed, bank issue, anything time-critical.',
        target: site.responseTimes.urgent,
      },
    ],
    hours: site.contact.hours,
  },
};

export const faqPage = {
  slug: '/faq/',
  seo: {
    title: 'Bookkeeping & Software FAQ | Navin Sookhan',
    description:
      'What bookkeeping includes, using SookhanBooks on its own, working with clients outside the US, getting started, data security and cancellation.',
  },
  h1: 'Frequently asked questions',
  promise: 'Straight answers to the eight questions we are asked most.',
  items: [
    {
      key: 'bookkeeping-included',
      q: 'What is included in bookkeeping?',
      a: 'Transaction categorization on a daily or weekly cadence, bank reconciliation for every connected account, accounts payable processing from bill capture through to payment tracking, accounts receivable tracking with reminders, payroll journal entries and sales tax tracking where they apply, and a clean general ledger your accountant can file from. You also get a written work update on an agreed cadence.',
    },
    {
      key: 'software-without-services',
      q: 'Can I use SookhanBooks without using your services?',
      a: 'Yes. SookhanBooks Pro is $99 per month with all Pro features included, and it stands on its own. Many clients run the software themselves and only engage us for year-end support or advisory work. The software and the services are priced separately, so you can add bookkeeping later without changing your software plan.',
    },
    {
      key: 'outside-market',
      q: 'Do you work with clients outside the United States?',
      a: 'Yes. We work with clients in [CONFIRM: MARKETS SERVED], and the delivery team is based in [TEAM LOCATION — CONFIRM]. What we do not do is file tax returns in jurisdictions where we are not licensed. In those cases we keep the books and the reporting and coordinate with a local tax preparer, which is how most cross-border engagements work.',
    },
    {
      key: 'get-started',
      q: 'How do I get started?',
      a: `Book a consultation and we will talk through your transaction volume, your accounts and the state of your records. You get a written scope and fee within [CONFIRM: TIMEFRAME]. Once you accept, onboarding starts: accounts connected, chart of accounts agreed and a cut-off date set for any clean-up. Email ${site.contact.email} if you would rather write first.`,
    },
    {
      key: 'data-security',
      q: 'Is my data secure?',
      a: 'Your data stays yours and is exportable at any time. Access is limited to the people working on your account, each with their own credentials. Beyond that, we will only describe controls we can evidence: [CONFIRM: encryption in transit and at rest, multi-factor authentication, hosting region, backup schedule, data processing agreement, any certifications]. We would rather confirm these than claim them.',
    },
    {
      key: 'existing-accountant',
      q: 'Can you work with my existing accountant or tax preparer?',
      a: 'Yes, and it is a common arrangement. We run the books and the monthly reporting; they keep the filings and the tax position. We give them a reconciled year-end file with the schedules they normally have to ask for, and we answer their queries directly so you are not relaying questions between two providers.',
    },
    {
      key: 'what-to-provide',
      q: 'What do I need to provide?',
      a: 'Read access to your bank, card and payment accounts, your existing ledger if you have one, your last filed accounts, payroll reports from your provider, and a named person who can answer coding questions and approve bills. Beyond that, answers to the open questions in your work update. That is genuinely the whole list.',
    },
    {
      key: 'cancel',
      q: 'Can I cancel?',
      a: 'Yes. [CONFIRM: notice period, e.g. 30 days written notice.] On cancellation we bring the books current to an agreed date, hand over a full export of your data and the supporting documents, and provide a written summary of anything left open. There is no exit fee. [CONFIRM: terms for the software subscription, which is billed separately.]',
    },
  ],
};

export const contactPage = {
  slug: '/contact/',
  seo: {
    title: 'Contact & Book a Consultation | Navin Sookhan',
    description:
      'Book a consultation about bookkeeping, accounting, advisory or SookhanBooks software, or send us the details and we will reply with a written scope.',
  },
  h1: 'Book a consultation',
  promise: 'Tell us your transaction volume and what you need. You get a written scope and fee, not a sales call.',
  intro:
    'A first conversation takes about 30 minutes. We will ask what your records look like, how many transactions you process and what you are trying to decide. If we are not the right fit, we will say so and tell you what to look for instead.',
  form: {
    heading: 'Send us the details',
    serviceOptions: [
      'Bookkeeping',
      'Accounting and monthly management reports',
      'Financial advisory',
      'Investment and wealth planning',
      'SookhanBooks accounting software',
      'More than one of the above',
      'Not sure yet',
    ],
    volumeOptions: [
      'Under 50 a month',
      '50 to 200 a month',
      '200 to 500 a month',
      '500 to 1,000 a month',
      'Over 1,000 a month',
      'I do not know',
    ],
    consent: 'I agree that my details may be used to respond to this enquiry, as described in the privacy policy.',
    submit: 'Send enquiry',
    endpointNote: 'FORM_ENDPOINT not yet configured. [CONFIRM: where submissions should be delivered.]',
  },
  booking: {
    heading: 'Or book a time directly',
    body: 'Pick a slot that suits you. The calendar embed goes here.',
    url: site.links.calendar,
  },
  details: {
    heading: 'Contact details',
  },
};

export const thankYouPage = {
  slug: '/contact/thank-you/',
  seo: {
    title: 'Thank You | Navin Sookhan & Co.',
    description: 'Your enquiry has been received. We will reply with next steps.',
    noindex: true,
  },
  h1: 'Thank you. Your enquiry has been received.',
  promise: `We will reply ${site.responseTimes.email}.`,
  next: {
    heading: 'What happens next',
    steps: [
      {
        title: 'We read it properly',
        body: 'A person reads your enquiry, not an autoresponder. If anything is unclear we will ask before quoting.',
      },
      {
        title: 'You get a written scope',
        body: 'A scope and fee in writing within [CONFIRM: TIMEFRAME], covering what is included, what is not, and the cadence.',
      },
      {
        title: 'You decide',
        body: 'No obligation. If we are not the right fit we will tell you what to look for instead.',
      },
    ],
  },
  meanwhile: {
    heading: 'While you wait',
    links: [
      { label: 'How we work', href: '/how-we-work/' },
      { label: 'Pricing', href: '/pricing/' },
      { label: 'Frequently asked questions', href: '/faq/' },
    ],
  },
};

// ---------------------------------------------------------------------------
// LEGAL PAGES
// These are PLACEHOLDER drafts. Every page is flagged for legal review.
// ---------------------------------------------------------------------------

export const legalPages = {
  privacy: {
    slug: '/privacy-policy/',
    seo: {
      title: 'Privacy Policy | Navin Sookhan & Co.',
      description:
        'How Navin Sookhan & Co. collects, uses, shares and retains personal information, and the choices available to visitors and clients.',
    },
    h1: 'Privacy policy',
    promise: 'Placeholder draft. Last reviewed: [DATE]. Requires review by a qualified attorney before launch.',
    lawyerFlag:
      'This is a scaffold, not a legal document. It must be reviewed by an attorney qualified in the United States, and in any state whose law applies, before publication. Items marked [CONFIRM] are factual gaps only you can fill. The sections on state privacy rights, data transfers and sub-processors are the ones most likely to need substantive change.',
    sections: [
      {
        h: 'Who we are',
        body: `${site.brand}, ${site.legalEntity}, of ${site.contact.address.street}, ${site.contact.address.locality}, ${site.contact.address.region} ${site.contact.address.postalCode}. Contact: ${site.contact.email}.`,
      },
      {
        h: 'What we collect',
        body: 'Information you give us through forms on this site (name, business name, email, phone, service interest, transaction volume, message); information you give us during an engagement, including financial records; and technical information collected automatically, such as IP address, device and browser type, and pages visited. [CONFIRM: analytics and any other tracking in use.]',
      },
      {
        h: 'Why we use it',
        body: 'To respond to enquiries, to provide and administer our services, to meet legal and regulatory obligations including anti-money-laundering and record-retention requirements, and to improve the site. We do not sell personal information. [CONFIRM.]',
      },
      {
        h: 'Cookies and similar technologies',
        body: 'Essential cookies are required for the site to function. Analytics and any advertising cookies are set only where you have allowed them through the consent banner, and you can change that choice at any time. [CONFIRM: list each cookie, its purpose and its lifetime.]',
      },
      {
        h: 'Who we share it with',
        body: 'Service providers who process data on our behalf, under contract and on our instructions: [CONFIRM: list sub-processors, including the accounting software platform, hosting, email and any analytics provider, with the country each operates in]. We also share information where the law requires it.',
      },
      {
        h: 'Where it is processed',
        body: 'Personal information may be processed in [CONFIRM: countries], including by members of our delivery team based in [TEAM LOCATION — CONFIRM]. Where information leaves the United States we rely on [CONFIRM: transfer mechanism and safeguards].',
      },
      {
        h: 'How long we keep it',
        body: 'Enquiries that do not become engagements: [CONFIRM] months. Client records: [CONFIRM] years after the engagement ends, to meet professional and tax record-retention obligations. [CONFIRM: exact periods and the obligation each relies on.]',
      },
      {
        h: 'Your rights',
        body: `Depending on where you live, you may have the right to access, correct, delete or obtain a copy of your personal information, to opt out of its sale or sharing and of targeted advertising, to limit the use of sensitive information, and not to be discriminated against for exercising those rights. Residents of California, Colorado, Connecticut, Virginia and other states with comprehensive privacy laws have specific rights. To make a request, email ${site.contact.email}. [CONFIRM: verification process, response times, appeal process and authorized-agent handling.]`,
      },
      {
        h: 'Children',
        body: 'This site is not directed to children and we do not knowingly collect information from anyone under 16.',
      },
      {
        h: 'Changes',
        body: 'We will post any change to this policy on this page and update the date above. [CONFIRM: whether material changes will be notified by email.]',
      },
    ],
  },
  terms: {
    slug: '/terms-of-service/',
    seo: {
      title: 'Terms of Service | Navin Sookhan & Co.',
      description:
        'The terms governing use of this website and, where applicable, the provision of bookkeeping, accounting, advisory and software services.',
    },
    h1: 'Terms of service',
    promise: 'Placeholder draft. Last reviewed: [DATE]. Requires review by a qualified attorney before launch.',
    lawyerFlag:
      'This is a scaffold, not a legal document. An attorney must review it before publication. The clauses on limitation of liability, indemnities, professional-services scope, software subscription terms, and governing law and venue are the ones most likely to need substantive change, and limitation-of-liability wording that is unenforceable in your state is worse than none. Note also that the software is supplied on a platform operated by a third party; the relationship between these terms and the platform terms must be settled explicitly.',
    sections: [
      {
        h: 'These terms',
        body: 'These terms govern your use of this website. Services are provided under a separate written engagement letter, which takes precedence over these terms where the two conflict. The software subscription is governed by [CONFIRM: SookhanBooks terms, and how they interact with these].',
      },
      {
        h: 'Who we are',
        body: `${site.brand}, ${site.legalEntity}. [CONFIRM: entity type, state of formation and registration number.]`,
      },
      {
        h: 'Use of the site',
        body: 'You may use this site for lawful purposes only. You may not attempt to gain unauthorized access to it, interfere with its operation, or copy its content for commercial use without permission.',
      },
      {
        h: 'Information on the site',
        body: 'Content on this site is general information, not advice for your situation. It does not create a client relationship. Figures, prices and features are subject to change, and the version in your engagement letter governs.',
      },
      {
        h: 'Services and fees',
        body: 'Scope, deliverables, cadence and fees are set out in the engagement letter. Prices shown on this site exclude taxes where applicable. [CONFIRM: billing cycle, payment terms, late-payment terms, price-change notice period.]',
      },
      {
        h: 'Your responsibilities',
        body: 'You agree to provide complete and accurate information, timely access to the records and accounts we need, and timely answers to the questions in our work updates. The accuracy of filings based on records you supply remains your responsibility and your tax preparer’s.',
      },
      {
        h: 'Cancellation',
        body: 'Services: [CONFIRM: notice period]. Software subscription: [CONFIRM: cancellation and refund terms]. On termination we will bring records current to an agreed date and provide a full export.',
      },
      {
        h: 'Limitation of liability',
        body: '[CONFIRM — ATTORNEY TO DRAFT. Must be enforceable in the governing-law state and consistent with any professional indemnity insurance in place.]',
      },
      {
        h: 'Governing law',
        body: 'These terms are governed by the laws of [CONFIRM: STATE], United States, and the courts of [CONFIRM: VENUE] have exclusive jurisdiction.',
      },
    ],
  },
  disclaimer: {
    slug: '/disclaimer/',
    seo: {
      title: 'Disclaimer | Navin Sookhan & Co.',
      description:
        'Information on this website is general information only and does not constitute investment, legal or tax advice.',
    },
    h1: 'Disclaimer',
    promise: 'Read this alongside the investment and wealth planning page.',
    lawyerFlag:
      'The core disclaimer wording below is as supplied and should not be altered without legal input. The licensing statement must be made factually correct before launch: if the practice is registered, say so and give the registration; if it is not, the sentence stands as written.',
    sections: [
      { h: 'General information only', body: disclaimer },
      {
        h: 'No investment advice',
        body: `${site.brand} does not provide personalized securities recommendations and does not claim, imply or promise any investment return. Where a decision requires regulated investment advice, we refer you to a licensed adviser. Licensing status: [LICENSING STATUS — CONFIRM].`,
      },
      {
        h: 'No tax or legal advice',
        body: 'Nothing on this site is tax or legal advice for your situation. Tax treatment depends on your individual circumstances and on legislation that changes. Obtain advice from a qualified professional before acting.',
      },
      {
        h: 'Forecasts and forward-looking statements',
        body: 'Forecasts, budgets, models and scenarios prepared for clients rest on assumptions that will change. They are planning tools, not predictions, and they are not guarantees of results.',
      },
      {
        h: 'Third-party software',
        body: 'The accounting software offered on this site is operated on a platform provided by a third party. We are not responsible for that platform’s availability or for changes to its features. [CONFIRM: how service levels are handled between us and the platform.]',
      },
      { h: 'External links', body: 'We are not responsible for the content of websites we link to.' },
    ],
  },
};

export const ctaBlock = {
  heading: 'One partner for your books, your numbers and your growth',
  body: 'Sign up for the software, or book a consultation and we will tell you plainly what your records need and what it costs.',
  primary: { label: 'Sign Up for Accounting Software', href: site.links.signUp },
  secondary: { label: 'Book a Consultation', href: '/contact/' },
};

import { site } from './site.js';

// ---------------------------------------------------------------------------
// SERVICE PAGE COPY
// Structure per the brief: H1, one-line promise, what is included,
// how it works (3 steps), who it is for, FAQ (3 questions), CTA.
// ---------------------------------------------------------------------------

export const services = [
  {
    key: 'bookkeeping',
    slug: '/services/bookkeeping/',
    navLabel: 'Bookkeeping',
    cardTitle: 'Bookkeeping',
    cardBody:
      'Your transactions categorized, your accounts reconciled and your ledger clean, every month. No backlog to clear before anyone can read the numbers.',
    seo: {
      title: 'Outsourced Bookkeeping Services | Navin Sookhan',
      description:
        'Outsourced bookkeeping: weekly categorization, bank reconciliation, payables and receivables, and a clean general ledger. From $3.99 per month.',
      keywords: ['bookkeeping services', 'outsourced bookkeeping', 'bank reconciliation services', 'accounts payable processing'],
    },
    h1: 'Bookkeeping services',
    promise: 'Accurate, up-to-date books, every month, without the backlog.',
    intro:
      'Most bookkeeping problems are timing problems. Transactions sit uncategorized, reconciliations slip, and by the time anyone looks at the numbers the month is long gone. We run the books on a weekly rhythm so the ledger is current when you need it, not three weeks after you asked.',
    included: {
      heading: 'What is included',
      items: [
        {
          title: 'Daily or weekly transaction categorization',
          body: 'Every transaction coded against your chart of accounts. You pick the cadence: daily for high-volume accounts, weekly for most businesses.',
        },
        {
          title: 'Bank reconciliation for every connected account',
          body: 'Bank, credit card, loan and merchant accounts reconciled to statement. Differences are investigated and cleared, not carried forward.',
        },
        {
          title: 'Accounts payable processing',
          body: 'Bill capture, coding, approval workflow and payment tracking. You see what is due, what is approved and what has been paid.',
        },
        {
          title: 'Accounts receivable tracking and reminders',
          body: 'Open invoices tracked by age, with reminders sent on a schedule you set. You get a weekly view of who owes what.',
        },
        {
          title: 'Payroll journal entries and sales tax tracking',
          body: 'Payroll posted from your provider’s reports into the ledger. Sales tax tracked by jurisdiction so filing is a reporting exercise, not a reconstruction. Scope depends on where you are registered.',
        },
        {
          title: 'A clean general ledger, ready for filing',
          body: 'The ledger is kept in a state your accountant or tax preparer can work from directly, with supporting documents attached to the entries.',
        },
      ],
    },
    steps: {
      heading: 'How it works',
      items: [
        {
          title: 'Connect and review',
          body: 'We connect your bank, card and payment accounts, agree your chart of accounts and coding rules, and tell you plainly what shape the books are in.',
        },
        {
          title: 'Clear the backlog',
          body: 'If there is history to fix, we quote it separately and clear it to a defined cut-off date before the monthly routine starts.',
        },
        {
          title: 'Run the weekly routine',
          body: 'Categorization, reconciliation, payables and receivables run on a fixed cadence, with a written update each day or week and a closed ledger each month.',
        },
      ],
    },
    audience: {
      heading: 'Who it is for',
      body: 'Owner-managed businesses that have outgrown doing the books themselves but do not need a full-time bookkeeper. It fits best when you have between [CONFIRM: LOWER BOUND] and [CONFIRM: UPPER BOUND] transactions a month across a handful of connected accounts, and you want someone accountable for the ledger rather than occasional help.',
      bullets: [
        'You are behind and want a defined date by which you are current.',
        'Your accountant keeps asking for information you cannot produce quickly.',
        'You want to read your own numbers without first asking what they mean.',
      ],
    },
    pricingCallout: {
      heading: 'Pricing',
      body: `Bookkeeping packages start from ${site.pricing.bookkeepingFromLabel}.`,
      note:
        'Final package scope depends on your monthly transaction volume and the number of connected accounts. We confirm scope and price in writing before any work starts.',
    },
    extras: [
      {
        type: 'updates',
        heading: 'Daily work updates',
        body: 'You should never have to ask what we did this week. Every client gets a written update on an agreed cadence.',
        list: [
          'What was categorized and reconciled, and up to which date.',
          'Anything we could not code, and the specific question we need answered.',
          'Bills captured and awaiting your approval.',
          'Invoices that moved into a later aging bracket.',
          'Anything that looks wrong and is worth a second look.',
        ],
        footer: `Updates arrive by email, and by [CONFIRM: CHANNEL, e.g. Slack or WhatsApp] if you prefer. Questions go to ${site.contact.email} and are answered ${site.responseTimes.email}.`,
      },
    ],
    faq: [
      {
        q: 'How far back can you clean up my books?',
        a: 'As far back as you have records for. We scope clean-up work separately from the monthly service, quote it as a one-off, and agree a cut-off date you are current to. Clean-up usually runs alongside the first month of regular bookkeeping rather than blocking it, so you are not waiting on history before current months are handled.',
      },
      {
        q: 'Do I have to move to HelloBooks.ai to use your bookkeeping?',
        a: 'No. We work in the ledger you already use. HelloBooks.ai is available if you want it, and the services and software are priced separately, so taking one does not commit you to the other. If moving would genuinely make your month-end faster we will say so, and we will tell you what the migration involves before you decide.',
      },
      {
        q: 'Who is responsible if something is coded wrongly?',
        a: 'We are, for the coding decisions we make. We correct them and tell you what changed and why. Where a transaction depends on information only you have, we ask rather than guess, and anything still open appears in your update until it is resolved. Final responsibility for the accuracy of your filings stays with you and your tax preparer.',
      },
    ],
    related: ['accounting-and-management-reports', 'financial-advisory'],
  },

  {
    key: 'accounting-and-management-reports',
    slug: '/services/accounting-and-management-reports/',
    navLabel: 'Accounting and monthly management reports',
    cardTitle: 'Accounting and reporting',
    cardBody:
      'A month-end close that finishes in days, and a monthly management report that tells you what changed, by how much and why.',
    seo: {
      title: 'Monthly Management Reports & Accounting',
      description:
        'Month-end close, profit and loss, balance sheet and cash flow, plus a monthly management report with KPIs, budget variance and written commentary.',
      keywords: ['monthly management reports', 'month-end close', 'management accounts', 'accounting for small business'],
    },
    h1: 'Accounting and monthly management reports',
    promise: 'Close your month in days, not weeks, and see the numbers that matter.',
    intro:
      'A set of statements is not a report. Statements tell you what happened; a report tells you what changed, by how much, against what you expected, and what you might do about it. We produce both, on a fixed timetable, so the conversation each month starts from the same page.',
    included: {
      heading: 'What is included',
      items: [
        {
          title: 'Month-end close',
          body: 'Accruals, prepayments, depreciation, intercompany and balance sheet reconciliations, run against a written close checklist so the same work happens in the same order every month.',
        },
        {
          title: 'Profit and loss, balance sheet, cash flow statement',
          body: 'The three statements, prepared consistently month to month with comparatives, so period-on-period movements mean something.',
        },
        {
          title: 'Monthly management report',
          body: 'The KPIs you actually run the business on, variance against budget, and written commentary on what moved and why. Not a data dump.',
        },
        {
          title: 'Year-end preparation support',
          body: 'A year-end file your tax advisor can work from: reconciled balances, schedules, and answers to the questions they usually have to ask. We coordinate with them directly if you want us to.',
        },
      ],
    },
    steps: {
      heading: 'How it works',
      items: [
        {
          title: 'Agree the close calendar and the report',
          body: 'We set the close date, decide which KPIs belong on the report, and agree who sees it. Three to six measures beat twenty.',
        },
        {
          title: 'Close the month',
          body: 'The close checklist runs on fixed dates. Open items are chased during the month, not discovered on the last day of it.',
        },
        {
          title: 'Report and discuss',
          body: `The report lands ${site.responseTimes.reporting}, with commentary written before the meeting. We walk through it on a call if you want one.`,
        },
      ],
    },
    audience: {
      heading: 'Who it is for',
      body: 'Businesses past the point where the bank balance is a sufficient management report. Typically that is when you have a budget to hold people to, more than one revenue line, or a lender, investor or board who expects numbers on a schedule.',
      bullets: [
        'You want a management pack on a fixed date, not when there is time.',
        'You are explaining the same variance twice because nobody wrote it down.',
        'Year-end is a scramble and you would like it not to be.',
      ],
    },
    extras: [
      {
        type: 'sample-report',
        heading: 'What the management report looks like',
        body: 'The layout below is the standard structure. The measures are chosen with you; the figures in your report are your own. Nothing here is a real client’s data.',
        note: 'Illustrative layout only. No figures shown.',
      },
    ],
    faq: [
      {
        q: 'How quickly can you close a month?',
        a: 'For a business with clean, current bookkeeping, a close within five to ten business days of month end is a realistic target, and we agree the exact date with you in advance. The constraint is almost never the close itself. It is how current the underlying books are and how quickly open questions get answered.',
      },
      {
        q: 'Can you work alongside my existing accountant?',
        a: 'Yes, and it is a common arrangement. We run the books and the monthly reporting; your accountant or tax preparer keeps the filings and the tax position. We give them a reconciled year-end file and answer their queries directly, so you are not relaying questions between two parties.',
      },
      {
        q: 'What if I do not have a budget to report against?',
        a: 'Then variance reporting starts with prior periods rather than a budget, which still tells you what moved. If you want a budget, that is part of financial advisory: we build an annual budget with you and the monthly report switches to budget variance from the month it takes effect.',
      },
    ],
    related: ['bookkeeping', 'financial-advisory'],
  },

  {
    key: 'financial-advisory',
    slug: '/services/financial-advisory/',
    navLabel: 'Financial advisory',
    cardTitle: 'Financial advisory',
    cardBody:
      'Cash flow forecasting, budgeting, scenario models and planning, built on the books we already keep. Advice from your actual numbers.',
    seo: {
      title: 'Financial Advisory for Small Business',
      description:
        'Cash flow management, 13-week forecasting, budgeting, scenario models and business planning for small businesses, built on your own accounting records.',
      keywords: ['financial advisory for small business', 'cash flow forecasting', 'budgeting', 'financial forecasting'],
    },
    h1: 'Financial advisory',
    promise: 'Decisions backed by real numbers, not guesses.',
    intro:
      'Advisory work only means something when it sits on reliable records. Because we keep the books, the forecast starts from the ledger rather than from a spreadsheet somebody rebuilt from memory. When the assumptions change, the model changes with them.',
    included: {
      heading: 'What is included',
      items: [
        {
          title: 'Cash flow management and 13-week forecasting',
          body: 'A rolling 13-week view of money in and money out, built from open invoices, scheduled bills, payroll and committed spend. Updated weekly so it is a working document, not a one-off exercise.',
        },
        {
          title: 'Budgeting',
          body: 'An annual budget built with you, broken down by month, then reviewed monthly against actuals with the variances explained in writing.',
        },
        {
          title: 'Financial forecasting',
          body: 'Revenue, cost and scenario models. We model the downside explicitly, not only the plan, and show which assumptions the answer actually depends on.',
        },
        {
          title: 'Business planning',
          body: 'The financial plan behind a growth push, a funding conversation or a new product: unit economics, funding requirement, break-even and the timeline to get there.',
        },
        {
          title: 'Strategy planning',
          body: 'A financial lens on the decisions in front of you, including pricing, hiring, expansion and where to cut. We tell you what the numbers support and where they are silent.',
        },
      ],
    },
    steps: {
      heading: 'How it works',
      items: [
        {
          title: 'Establish the baseline',
          body: 'We start from closed, reconciled books and agree what is actually true today: margins, fixed cost base, working capital cycle and cash runway.',
        },
        {
          title: 'Build the model',
          body: 'We build the forecast or budget with the assumptions written down and attributed, so anyone can see what drives the output and challenge it.',
        },
        {
          title: 'Review on a cadence',
          body: 'Weekly for cash, monthly for budget variance, quarterly for the plan. Each review ends with decisions and owners, not just an updated file.',
        },
      ],
    },
    audience: {
      heading: 'Who it is for',
      body: 'Businesses making decisions big enough that being wrong is expensive: taking on headcount, raising or servicing debt, changing prices, opening a new line or market. It also fits businesses that are profitable on paper and still short of cash, which is usually a working capital problem rather than a profit problem.',
      bullets: [
        'You need to know how long your cash lasts, and on what assumptions.',
        'You are about to commit to a hire, a lease, a loan or a launch.',
        'You have a plan in your head and need it in numbers someone else can read.',
      ],
    },
    extras: [
      {
        type: 'note',
        heading: 'What this is, and is not',
        body: 'These are advisory services based on the financial information you provide and the records we maintain. They are not a guarantee of results. Forecasts depend on assumptions that will change, and we will tell you which assumptions matter most. Nothing on this page is investment, legal or tax advice.',
      },
    ],
    faq: [
      {
        q: 'Do I need your bookkeeping to get advisory work?',
        a: 'No, but the work is better and cheaper when the records are reliable. If you keep your own books or use another provider, we will review the data quality first and tell you what has to be fixed before a forecast means anything. Where the records cannot support a conclusion, we say so rather than modelling on top of them.',
      },
      {
        q: 'How is a 13-week cash flow forecast different from a budget?',
        a: 'A budget is annual and looks at profit by month. A 13-week forecast is weekly and looks only at cash: what clears the bank, and when. A business can be on budget and still run out of money in week six. The two answer different questions, which is why most clients end up running both.',
      },
      {
        q: 'How often do we actually meet?',
        a: 'For cash-focused engagements, a short weekly review works best. For budget and planning work, monthly after the management report lands, with a longer quarterly session on the plan. We agree the cadence up front and keep it, because advisory work loses most of its value when reviews slip.',
      },
    ],
    related: ['accounting-and-management-reports', 'investment-and-wealth-planning'],
  },

  {
    key: 'investment-and-wealth-planning',
    slug: '/services/investment-and-wealth-planning/',
    navLabel: 'Investment and wealth planning',
    cardTitle: 'Investment and wealth planning',
    cardBody:
      'A framework for business and personal surplus cash: what it is for, when you need it, and how to decide. Planning support, with licensed advisers where required.',
    seo: {
      title: 'Investment & Wealth Planning Support',
      description:
        'Planning support for business and personal surplus cash: a goal-based framework, documented decisions, and referral to a licensed adviser where needed.',
      keywords: ['investment planning', 'wealth planning', 'goal based planning', 'surplus cash planning'],
    },
    h1: 'Investment and wealth planning',
    promise: 'A clear plan for business and personal surplus cash.',
    intro:
      'Surplus cash tends to sit still because no one has decided what it is for. The useful work is upstream of any product decision: separating operating reserve from genuine surplus, naming the goals, and setting the time horizon for each. That is the work we do.',
    included: {
      heading: 'What is included',
      items: [
        {
          title: 'Investment planning framework',
          body: 'We separate working capital and operating reserve from genuine surplus, set a time horizon against each goal, and document the constraints before any product or allocation question is raised.',
        },
        {
          title: 'Goal-based planning',
          body: 'Named goals with amounts and dates: a tax reserve, a property deposit, a retirement target, a buy-out. Each one gets its own horizon rather than being pooled into a single pot.',
        },
        {
          title: 'Wealth planning review',
          body: 'A periodic review of whether the plan still matches the business and the household: what has changed, what is now over- or under-funded, and what needs a decision.',
        },
        {
          title: 'Working with a licensed adviser',
          body: 'Where a decision requires regulated investment advice, we refer you to a licensed adviser and work alongside them, bringing the financial picture they need. We do not make product or securities recommendations.',
        },
      ],
    },
    steps: {
      heading: 'How it works',
      items: [
        {
          title: 'Establish the position',
          body: 'Business and personal balance sheets, committed obligations, tax reserves and a defensible operating reserve. Only what is left after that is surplus.',
        },
        {
          title: 'Set the goals and horizons',
          body: 'Each goal gets an amount, a date and a priority. Where goals compete, we make the trade-off explicit rather than leaving it implied.',
        },
        {
          title: 'Review and adjust',
          body: 'We review on an agreed cadence, and whenever something material changes in the business or the household. Decisions get written down with the reasoning.',
        },
      ],
    },
    audience: {
      heading: 'Who it is for',
      body: 'Owners whose business now generates more cash than it needs, and who want the business and personal picture considered together rather than in separate conversations. It suits people who want a documented framework and an honest view of their position before they speak to a licensed adviser about products.',
      bullets: [
        'Cash is accumulating and no decision has been made about it.',
        'Business and personal finances are tangled and you want them separated clearly.',
        'You want planning support and a licensed adviser, not a product pitch.',
      ],
    },
    extras: [
      {
        type: 'compliance',
        heading: 'Important',
        body: `This page describes planning support only. ${site.brand} does not provide personalized securities recommendations and does not claim, imply or promise any investment return. Where regulated advice is required, we refer you to a licensed adviser. Licensing status: [LICENSING STATUS — CONFIRM].`,
      },
    ],
    faq: [
      {
        q: 'Do you recommend specific investments?',
        a: 'No. We provide planning support: separating reserve from surplus, naming goals, setting horizons and documenting constraints. Personalized recommendations about specific securities or products require a licensed adviser, and we refer you to one and work alongside them. We receive [CONFIRM: referral arrangement] for referrals.',
      },
      {
        q: 'Can you tell me what return I should expect?',
        a: 'No, and you should be wary of anyone who does. We will not claim, imply or promise a return. What we can do is show you what your plan requires in order to work, how sensitive it is to assumptions, and what happens to each goal if returns fall short of the figure a licensed adviser has discussed with you.',
      },
      {
        q: 'How does this relate to my business accounts?',
        a: 'Directly. Surplus is whatever remains after working capital, committed spend and a defensible operating reserve, and those come out of the ledger we already maintain. Planning this from the books rather than from a bank balance is the difference between a plan that holds and one that breaks the first time a quarter is slow.',
      },
    ],
    related: ['financial-advisory', 'accounting-and-management-reports'],
  },
];

export const serviceByKey = Object.fromEntries(services.map((s) => [s.key, s]));

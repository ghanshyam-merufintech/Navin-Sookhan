import { site, software } from './site.js';

/*
 * SOOKHANBOOKS CAPABILITY DATA
 *
 * PROVENANCE — read this before editing.
 *
 * Every capability below is a real feature of the platform the product runs
 * on, read from that platform's own feature registry on 10 December 2026.
 * Nothing here is invented, and nothing here is aspirational. If a capability
 * is removed upstream, it must be removed here too, because this file is what
 * the marketing site promises.
 *
 * TWO DELIBERATE OMISSIONS
 *
 * 1. Region. The upstream registry carries India-specific surfaces (GST
 *    returns, TDS/TCS filing, AIS reconciliation, Tally connector, WhatsApp
 *    in Hinglish). The site targets the United States, so those are left out
 *    rather than listed and caveated. The US-specific ones — sales tax and
 *    nexus, 1099/W-9 — are kept.
 *
 * 2. Numbers. Upstream states "95%+ auto-match accuracy", "11,000+ US
 *    institutions" and "SOC 2 Type II". Those are statistics and a
 *    certification. The brief for this site was explicit: no unverified
 *    claims, statistics or certifications. They are therefore described
 *    qualitatively here and listed as confirmable items in
 *    docs/assumptions-and-open-questions.md. Once confirmed in writing for
 *    this deployment, they can be restored — they are strong claims and worth
 *    making, but only when they can be stood behind.
 */

const product = software.name;

/**
 * The headline capability groups, rendered as the bento grid.
 *
 * `label` is the short form used in flat checklists; `title` is the longer
 * headline used on the tiles. Both describe the same capability, so they
 * cannot drift apart into two different promises.
 */
export const capabilities = [
  {
    id: 'agent',
    label: 'AI agent you instruct in plain English',
    ai: true,
    chip: 'AI agent',
    title: 'Tell it what to do, in plain English',
    body: `${product} takes instructions the way you would give them to a person. Ask it to raise an invoice, record a bill or file a receipt, and it carries the task through from capture to posting.`,
    points: [
      'Prompt-based commands rather than menu hunting',
      'Automatic categorization as entries are created',
      'A business overview dashboard that answers the obvious questions first',
    ],
  },
  {
    id: 'reconciliation',
    label: 'Automatic bank reconciliation',
    ai: true,
    chip: 'Reconciliation',
    title: 'Bank matching that does the first pass for you',
    body: 'Connect the accounts and the system proposes the matches. You review exceptions rather than working line by line through a statement.',
    points: [
      'Automatic transaction matching with payee detection',
      'Bulk reconciliation for everything that matched cleanly',
      'PDF statement upload when a feed is not available',
    ],
  },
  {
    id: 'banking',
    label: 'Read-only bank and card feeds',
    chip: 'Banking',
    title: 'Read-only bank and card feeds',
    body: 'Accounts connect through Plaid, the same infrastructure most US banking apps use. The connection is read-only: the software can see transactions and cannot move money.',
    points: [
      'US banks and credit cards',
      'Read-only access, no payment permissions',
      'No manual CSV exports to maintain',
    ],
  },
  {
    id: 'payables',
    label: 'AI bill capture, matching and approvals',
    ai: true,
    chip: 'Payables',
    title: 'Bills read, matched and queued for approval',
    body: 'Photograph or forward a bill and the line items are extracted, matched against what you already hold, and put in front of you with a recommendation.',
    points: [
      'Line-item extraction from bills and receipts',
      'Matching against existing records',
      'Approval recommendations you confirm or override',
    ],
  },
  {
    id: 'inbox',
    label: 'Receipt capture by email and photo',
    ai: true,
    chip: 'Capture',
    title: 'Receipts arrive without being chased',
    body: 'Forward a receipt by email or photograph it on a phone. It is read, filed against the right account and waiting when the month closes.',
    points: ['Email forwarding to a dedicated inbox', 'Photo capture from a phone', 'Filed against the matching transaction'],
  },
  {
    id: 'reporting',
    label: 'P&L, balance sheet, cash flow and budget vs actual',
    chip: 'Reporting',
    title: 'Reports that are current, not reconstructed',
    body: 'Because the books stay close to real time, the monthly pack is produced rather than rebuilt. Budget against actual sits alongside it.',
    points: [
      'Profit and loss, balance sheet and cash flow',
      'Budget versus actual with live variance',
      'Consolidation across entities where there is more than one',
    ],
  },
  {
    id: 'forecast',
    label: 'Cash flow forecasting with scenarios',
    ai: true,
    chip: 'Forecasting',
    title: 'Cash flow forecasting with scenarios',
    body: 'A rolling forecast built from what is actually in the ledger, with best, base and worst cases you can hold side by side.',
    points: [
      'Four, twelve and twenty-six week horizons',
      'Base, best and worst scenarios compared directly',
      'Written narratives explaining what moved and why',
    ],
  },
  {
    id: 'ustax',
    label: 'US sales tax, nexus alerts and 1099 e-filing',
    chip: 'US compliance',
    title: 'Sales tax, nexus and 1099s',
    body: 'The US obligations that catch growing businesses out are tracked as part of the books rather than discovered in January.',
    points: [
      'Multi-state sales tax rates and per-state return preparation',
      'Economic nexus alerts as thresholds approach',
      'Contractor tracking to the IRS threshold, with 1099-NEC and 1099-MISC e-filing',
    ],
  },
  {
    id: 'anomaly',
    label: 'Duplicate and miscoding detection',
    ai: true,
    chip: 'Review',
    title: 'Problems surfaced before they compound',
    body: 'Duplicate entries, miscodings and the small inconsistencies that turn into a long clean-up are flagged as they appear.',
    points: ['Duplicate and miscoding detection', 'Clean-up tooling for inherited books', 'An audit trail behind every change'],
  },
  {
    id: 'migration',
    label: 'Migration from QuickBooks, Xero, Zoho and Wave',
    chip: 'Migration',
    title: 'Moving across without losing history',
    body: 'Transactions, contacts, items and opening balances come over from your existing system. A dry run shows exactly what will land before anything is committed.',
    points: [
      'QuickBooks, Xero, Zoho and Wave',
      'Dry-run preview before you commit',
      'Rollback if the result is not what you expected',
    ],
  },
];

/**
 * The three questions the US search data shows people actually ask about AI
 * and accounting — "will AI replace accountants", "can AI do accounting",
 * "how is AI used in accounting". Answered directly, because an evasive
 * answer here reads as a sales pitch.
 */
export const aiQuestions = [
  {
    q: 'Does the AI replace the accountant?',
    a: `No, and a site that told you otherwise would be selling you something. ${product} does the repetitive part — reading documents, proposing matches, categorizing, flagging what looks wrong. Deciding what the numbers mean, what to do about them, and what position to take with the IRS is work that carries professional judgment and professional liability. That stays with ${site.brand}.`,
  },
  {
    q: 'What is the AI actually doing?',
    a: 'Four things, concretely. It reads documents and pulls the figures out. It proposes matches between bank lines and your records. It categorizes entries and learns from your corrections. And it flags entries that look inconsistent with the rest of your books. Everything it proposes is visible and reversible.',
  },
  {
    q: 'What happens when it gets something wrong?',
    a: 'You correct it, and the correction is recorded in the audit trail alongside who made it and when. Nothing the AI proposes posts silently — categorizations, matches and approval recommendations are all reviewable. The month is still closed by a person who signs off on it.',
  },
  {
    q: 'Is my financial data used to train the AI?',
    a: 'This needs a written answer from the platform provider before it is published. It is a fair question, it is one of the first a careful buyer asks, and guessing at it would be worse than leaving it open. See [DATA_TRAINING_POLICY].',
  },
];

/**
 * What the AI does NOT do. Published deliberately: the search data is full of
 * "will AI replace accountants", so the honest boundary is a selling point
 * rather than a disclaimer.
 */
export const aiBoundaries = [
  'It does not move money. Bank connections are read-only.',
  'It does not file anything without approval.',
  'It does not close the month on its own — a person reviews and signs off.',
  'It does not make the judgment calls. Those are the part you are paying for.',
];

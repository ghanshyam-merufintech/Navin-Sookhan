/**
 * Illustrative layout of the monthly management report.
 * Deliberately contains NO figures: no invented client numbers anywhere.
 */
export default function SampleReport() {
  const sections = [
    {
      title: '1. Headline',
      lines: [
        'Revenue, gross margin, operating profit and closing cash for the month, each against budget and against the same month last year.',
        'One sentence per measure saying whether it is ahead, behind or in line.',
      ],
    },
    {
      title: '2. KPIs',
      lines: [
        'The three to six measures you run the business on. Chosen with you, fixed for the year so the trend means something.',
        'Each shown as: actual, budget, variance, and the variance as a percentage.',
      ],
    },
    {
      title: '3. Profit and loss',
      lines: [
        'Month and year to date, with budget and prior-year comparatives.',
        'Lines that moved more than an agreed threshold are flagged for commentary.',
      ],
    },
    {
      title: '4. Balance sheet and working capital',
      lines: [
        'Balance sheet with movement on the prior month.',
        'Debtor days, creditor days and inventory days where they apply.',
      ],
    },
    {
      title: '5. Cash flow',
      lines: [
        'Cash flow statement for the month, then the closing position reconciled to the bank.',
        'The 13-week forecast, if your engagement includes forecasting.',
      ],
    },
    {
      title: '6. Commentary',
      lines: [
        'What changed, by how much and why, written in plain sentences.',
        'What we expect next month, and what we need a decision on.',
      ],
    },
  ];

  return (
    <div className="mt-8 overflow-hidden rounded-xl border border-line bg-white">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line bg-brand-900 px-5 py-4 sm:px-6">
        <p className="font-semibold text-white">Monthly management report</p>
        <p className="text-sm text-brand-200">Structure only — no figures shown</p>
      </div>
      <dl className="divide-y divide-line">
        {sections.map((s) => (
          <div key={s.title} className="grid gap-2 px-5 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6 sm:px-6 sm:py-5">
            <dt className="font-semibold text-ink">{s.title}</dt>
            <dd>
              <ul className="space-y-1.5">
                {s.lines.map((line, i) => (
                  <li key={i} className="body text-[0.9375rem]">
                    {line}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
      <p className="border-t border-line bg-surface px-5 py-4 text-sm text-ink-muted sm:px-6">
        Delivered as a PDF and as a live view in the software. The commentary is written before the meeting, not during
        it.
      </p>
    </div>
  );
}

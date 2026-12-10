import Link from 'next/link';
import { howWeWork } from '../../content/pages.js';
import { site } from '../../content/site.js';
import { pageMeta, breadcrumbSchema, abs } from '../../lib/seo.js';
import { Section, SectionHead, Steps, Checklist, Txt, Note } from '../../components/ui.js';
import { LedgerMotif } from '../../components/Visuals.js';
import PageHero from '../../components/PageHero.js';
import CtaSection from '../../components/CtaSection.js';
import JsonLd from '../../components/JsonLd.js';

export const metadata = pageMeta({ ...howWeWork.seo, path: howWeWork.slug });

const trail = [
  { label: 'Home', href: '/' },
  { label: 'How we work', href: '/how-we-work/' },
];

export default function HowWeWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="How we work"
        h1={howWeWork.h1}
        promise={howWeWork.promise}
        intro={howWeWork.intro}
        trail={trail}
        Visual={LedgerMotif}
        primaryCta={{ label: 'Book a Consultation', href: '/contact/', dataCta: 'how-hero-consultation' }}
        secondaryCta={{ label: 'Sign Up', href: site.links.signUp }}
      />

      <Section>
        <SectionHead heading={howWeWork.onboarding.heading} />
        <Steps items={howWeWork.onboarding.steps} columns={4} />
      </Section>

      <Section tone="surface">
        <SectionHead heading={howWeWork.updates.heading} sub={howWeWork.updates.sub} />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_1fr]">
          <Checklist items={howWeWork.updates.items} />
          <div className="overflow-hidden rounded-xl border border-line bg-white">
            <p className="border-b border-line bg-night-900 px-5 py-3 text-sm font-semibold text-white">
              Example update format
            </p>
            <dl className="divide-y divide-line text-[0.9375rem]">
              {[
                ['Books current to', '[DATE]'],
                ['Completed', 'Categorization, reconciliation on all connected accounts'],
                ['Needs you', '2 transactions to identify, 1 bill to approve'],
                ['Receivables', '1 invoice moved past 30 days'],
                ['Next', 'Month-end close begins [DATE]'],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-1 px-5 py-3 sm:grid-cols-[9rem_1fr] sm:gap-4">
                  <dt className="font-semibold text-ink">{k}</dt>
                  <dd className="text-ink-muted">
                    <Txt>{v}</Txt>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="border-t border-line bg-surface px-5 py-3 text-xs text-ink-soft">
              Structure only. No real client data.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead heading={howWeWork.comms.heading} sub={howWeWork.comms.sub} />
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-left">
            <caption className="sr-only">Communication channels, what each is used for, and the response target.</caption>
            <thead>
              <tr className="border-b-2 border-line">
                <th scope="col" className="py-3 pr-4 text-sm font-semibold uppercase tracking-wide text-ink-soft">
                  Channel
                </th>
                <th scope="col" className="py-3 pr-4 text-sm font-semibold uppercase tracking-wide text-ink-soft">
                  What it is for
                </th>
                <th scope="col" className="py-3 text-sm font-semibold uppercase tracking-wide text-ink-soft">
                  Response target
                </th>
              </tr>
            </thead>
            <tbody>
              {howWeWork.comms.rows.map((row) => (
                <tr key={row.channel} className="border-b border-line">
                  <th scope="row" className="py-3.5 pr-4 font-medium text-ink">
                    <Txt>{row.channel}</Txt>
                  </th>
                  <td className="py-3.5 pr-4 text-[0.9375rem] text-ink-muted">{row.use}</td>
                  <td className="py-3.5 text-[0.9375rem] text-ink-muted">
                    <Txt>{row.target}</Txt>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-[0.9375rem] text-ink-muted">
          Working hours: <Txt>{howWeWork.comms.hours}</Txt>
        </p>
        <Note tone="warn" heading="Confirm before launch">
          Every response time on this page is a placeholder. Publishing a target you cannot hit is worse than publishing
          none, so these must be set by the person who will be answering.
        </Note>
      </Section>

      <Section tone="surface">
        <SectionHead heading="Where to go next" />
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/services/bookkeeping/" className="link-inline">
            What bookkeeping covers
            <span aria-hidden="true"> →</span>
          </Link>
          <Link href="/services/accounting-and-management-reports/" className="link-inline">
            The monthly management report
            <span aria-hidden="true"> →</span>
          </Link>
          <Link href="/pricing/" className="link-inline">
            Pricing
            <span aria-hidden="true"> →</span>
          </Link>
          <Link href="/faq/" className="link-inline">
            FAQ
            <span aria-hidden="true"> →</span>
          </Link>
        </div>
      </Section>

      <CtaSection />

      <JsonLd data={breadcrumbSchema(trail)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          '@id': abs('/how-we-work/#onboarding'),
          name: 'Onboarding with Navin Sookhan & Co.',
          description: 'How a new bookkeeping and accounting engagement starts, in four steps.',
          step: howWeWork.onboarding.steps.map((s, i) => ({
            '@type': 'HowToStep',
            position: i + 1,
            name: s.title,
            text: s.body,
          })),
        }}
      />
    </>
  );
}

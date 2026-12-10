import Link from 'next/link';
import { thankYouPage } from '../../../content/pages.js';
import { site } from '../../../content/site.js';
import { pageMeta } from '../../../lib/seo.js';
import { Section, SectionHead, Steps, Btn, Txt } from '../../../components/ui.js';
import CtaSection from '../../../components/CtaSection.js';

export const metadata = pageMeta({ ...thankYouPage.seo, path: thankYouPage.slug, noindex: true });

export default function ThankYouPage() {
  return (
    <>
      <section className="border-b border-line bg-surface pb-12 pt-12 sm:pb-16 sm:pt-16">
        <div className="wrap max-w-prose text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-600">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-7 w-7 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 13l4 4 10-11" />
            </svg>
          </span>
          <h1 className="h1 mt-6 text-balance">{thankYouPage.h1}</h1>
          <p className="mt-5 text-xl font-medium leading-snug text-brand-700">
            <Txt>{thankYouPage.promise}</Txt>
          </p>
          <p className="mt-5 text-[0.9375rem] text-ink-muted">
            If it is urgent, email{' '}
            <a href={`mailto:${site.contact.email}`} className="link-inline">
              <Txt>{site.contact.email}</Txt>
            </a>
            .
          </p>
        </div>
      </section>

      <Section>
        <SectionHead heading={thankYouPage.next.heading} align="center" />
        <Steps items={thankYouPage.next.steps} columns={3} />
      </Section>

      <Section tone="surface">
        <SectionHead heading={thankYouPage.meanwhile.heading} align="center" />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {thankYouPage.meanwhile.links.map((l) => (
            <Btn key={l.href} href={l.href} variant="secondary">
              {l.label}
            </Btn>
          ))}
        </div>
      </Section>

      <CtaSection
        heading="While you are here, the software is ready when you are"
        body={`${site.pricing.softwarePlanName} is ${site.pricing.softwarePriceLabel} with all Pro features included.`}
      />
    </>
  );
}

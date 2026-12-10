import Link from 'next/link';
import { softwarePage } from '../../content/pages.js';
import { site, software } from '../../content/site.js';
import { pageMeta, softwareProductSchema, faqSchema, breadcrumbSchema } from '../../lib/seo.js';
import {
  Section,
  SectionHead,
  Btn,
  Txt,
  CheckIcon,
  Note,
  ImagePlaceholder,
  TileGrid,
} from '../../components/ui.js';
import { capabilities, aiQuestions, aiBoundaries } from '../../content/software.js';
import { SoftwareMotif } from '../../components/Visuals.js';
import PageHero from '../../components/PageHero.js';
import Faq from '../../components/Faq.js';
import CtaSection from '../../components/CtaSection.js';
import JsonLd from '../../components/JsonLd.js';

export const metadata = pageMeta({ ...softwarePage.seo, path: softwarePage.slug });

const trail = [
  { label: 'Home', href: '/' },
  { label: 'Accounting software', href: '/accounting-software/' },
];

/**
 * The product lockup. A real logo asset only, never a typed wordmark.
 * Supplied 10 December 2026; the placeholder branch below is kept so the
 * page still degrades honestly if the asset is ever removed.
 */
function SoftwareLogo() {
  if (software.logo.present) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={software.logo.path}
        alt={software.logo.alt}
        width={software.logo.width}
        height={software.logo.height}
        loading="lazy"
        decoding="async"
        className="h-auto w-full max-w-[17rem]"
      />
    );
  }
  return (
    <ImagePlaceholder
      label="SookhanBooks logo"
      note="Regenerate the brand assets with scripts/make-brand-assets.py. Do not substitute a typed wordmark."
      ratio="aspect-[5/1]"
      className="max-w-xs"
    />
  );
}

export default function SoftwarePage() {
  return (
    <>
      <PageHero
        eyebrow="Software"
        h1={softwarePage.h1}
        promise={softwarePage.promise}
        intro={softwarePage.intro}
        trail={trail}
        Visual={SoftwareMotif}
        primaryCta={{ label: 'Sign Up', href: site.links.signUp, dataCta: 'software-hero-signup' }}
        secondaryCta={{ label: 'Book a Demo', href: site.links.demo }}
      >
        <div className="mt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">The software</p>
          <div className="mt-3">
            <SoftwareLogo />
          </div>
        </div>
      </PageHero>

      {/* Capabilities.
          Sourced from the platform's own feature registry via
          content/software.js. Region-filtered to the US and stripped of
          unverified statistics — see the provenance note in that file. */}
      <Section tone="ai">
        <SectionHead heading={softwarePage.featuresHeading} sub={softwarePage.featuresNote} />
        <TileGrid items={capabilities} className="mt-10" />
      </Section>

      {/* Straight answers to the most-searched AI questions. */}
      <Section>
        <SectionHead
          eyebrow={softwarePage.aiExplainer.eyebrow}
          heading={softwarePage.aiExplainer.heading}
          sub={softwarePage.aiExplainer.sub}
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {aiQuestions.map((item) => (
            <article key={item.q} className="card">
              <h3 className="h3">
                <Txt>{item.q}</Txt>
              </h3>
              <p className="body mt-3 text-[0.9375rem]">
                <Txt>{item.a}</Txt>
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* The hard limits. */}
      <Section tone="night">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <SectionHead heading={softwarePage.boundaries.heading} sub={softwarePage.boundaries.sub} />
          <ul className="space-y-3">
            {aiBoundaries.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-xl border border-line bg-white px-5 py-4 shadow-card"
              >
                <span aria-hidden="true" className="mt-[0.4rem] h-2 w-2 flex-none rounded-full bg-ember-500" />
                <span className="text-[0.9375rem] leading-relaxed text-ink">
                  <Txt>{item}</Txt>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* The plan */}
      <Section tone="surface" id="plan">
        <SectionHead
          heading={softwarePage.plan.heading}
          sub="One plan, one price, every Pro feature included. Nothing is held back for a higher tier."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="card ring-2 ring-ember-500 ring-offset-2">
            <h3 className="h3">{softwarePage.plan.name}</h3>
            <p className="mt-4 flex items-baseline gap-2">
              <span className="text-4xl font-semibold tracking-tight text-ink">{softwarePage.plan.price}</span>
              <span className="text-sm text-ink-soft">{softwarePage.plan.unit}</span>
            </p>
            {/* Deliberately not "starting from". */}
            <p className="mt-2 font-medium text-ink">{softwarePage.plan.line}</p>
            <div className="mt-6 grid gap-3">
              <Btn href={softwarePage.plan.ctaPrimary.href} variant="primary" dataCta="software-plan-signup">
                {softwarePage.plan.ctaPrimary.label}
              </Btn>
              <Btn href={softwarePage.plan.ctaSecondary.href} variant="secondary" dataCta="software-plan-demo">
                {softwarePage.plan.ctaSecondary.label}
              </Btn>
            </div>
            <p className="mt-4 text-sm text-ink-soft">
              <Txt>{softwarePage.plan.footnote}</Txt>
            </p>
          </div>
          <div>
            <h3 className="h3">Everything in Pro</h3>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {capabilities.map((f) => (
                <li key={f.id} className="flex gap-2.5">
                  <CheckIcon className="mt-0.5 text-ember-600" />
                  <span className="text-[0.9375rem] text-ink">
                    <Txt>{f.label}</Txt>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.9375rem] leading-relaxed text-ink-muted">
              Want the software and someone to run it? Bookkeeping packages start from{' '}
              {site.pricing.bookkeepingFromLabel} and are priced separately.{' '}
              <Link href="/pricing/" className="link-inline">
                See pricing
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      {/* How software and services connect */}
      <Section>
        <SectionHead heading={softwarePage.connection.heading} sub={softwarePage.connection.sub} />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {softwarePage.connection.points.map((point, i) => (
            <div key={point.title} className="card">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ember-600 text-sm font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="h3 mt-4">{point.title}</h3>
              <p className="body mt-2.5 text-[0.9375rem]">{point.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/services/bookkeeping/" className="link-inline">
            Bookkeeping service
            <span aria-hidden="true"> →</span>
          </Link>
          <Link href="/services/accounting-and-management-reports/" className="link-inline">
            Monthly management reports
            <span aria-hidden="true"> →</span>
          </Link>
          <Link href="/how-we-work/" className="link-inline">
            How we work
            <span aria-hidden="true"> →</span>
          </Link>
        </div>
      </Section>

      <Section tone="surface">
        <SectionHead eyebrow="FAQ" heading="Questions about the software" />
        <Faq items={softwarePage.faq} />
      </Section>

      <CtaSection
        heading="Your own accounting software, running on numbers you can trust"
        body={`${site.pricing.softwarePlanName} is ${site.pricing.softwarePriceLabel} with all Pro features included. Sign up, or book a demo and we will walk you through it.`}
      />

      <JsonLd data={softwareProductSchema()} />
      <JsonLd data={faqSchema(softwarePage.faq, softwarePage.slug)} />
      <JsonLd data={breadcrumbSchema(trail)} />
    </>
  );
}

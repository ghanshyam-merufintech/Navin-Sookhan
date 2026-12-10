import Link from 'next/link';
import { pricingPage } from '../../content/pages.js';
import { site } from '../../content/site.js';
import { pageMeta, breadcrumbSchema, softwareProductSchema } from '../../lib/seo.js';
import { Section, SectionHead, Btn, Txt, Checklist, CheckIcon } from '../../components/ui.js';
import { ForecastMotif } from '../../components/Visuals.js';
import PageHero from '../../components/PageHero.js';
import CtaSection from '../../components/CtaSection.js';
import JsonLd from '../../components/JsonLd.js';

export const metadata = pageMeta({ ...pricingPage.seo, path: pricingPage.slug });

const trail = [
  { label: 'Home', href: '/' },
  { label: 'Pricing', href: '/pricing/' },
];

/** Renders a cell value: true/false become icons, strings render as text. */
function Cell({ value }) {
  if (value === true) {
    return (
      <>
        <CheckIcon className="mx-auto text-brand-600" />
        <span className="sr-only">Included</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <span aria-hidden="true" className="text-ink-soft">
          —
        </span>
        <span className="sr-only">Not included</span>
      </>
    );
  }
  return (
    <span className="text-[0.9375rem]">
      <Txt>{value}</Txt>
    </span>
  );
}

export default function PricingPage() {
  const bk = pricingPage.bookkeeping;

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        h1={pricingPage.h1}
        promise={pricingPage.promise}
        intro={pricingPage.intro}
        trail={trail}
        Visual={ForecastMotif}
        primaryCta={{ label: 'Sign Up', href: site.links.signUp, dataCta: 'pricing-hero-signup' }}
      />

      {/* 1. Bookkeeping packages */}
      <Section id="bookkeeping">
        <SectionHead eyebrow="1. Services" heading={bk.heading} sub={bk.sub} />

        {/* Desktop: comparison table. Mobile: stacked cards. */}
        <div className="mt-8 hidden overflow-x-auto lg:block">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              Bookkeeping package comparison. Columns are packages; rows are what each one includes.
            </caption>
            <thead>
              <tr>
                <th scope="col" className="w-[22rem] border-b-2 border-line py-4 pr-4 align-bottom text-sm font-semibold uppercase tracking-wide text-ink-soft">
                  What is included
                </th>
                {bk.columns.map((col, i) => (
                  <th
                    key={col}
                    scope="col"
                    className="border-b-2 border-line px-4 py-4 align-bottom text-center"
                  >
                    <span className="block text-lg font-semibold text-ink">
                      <Txt>{col}</Txt>
                    </span>
                    <span className="mt-1 block text-[0.9375rem] font-medium text-brand-700">
                      <Txt>{bk.priceRow[i]}</Txt>
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bk.rows.map((row) => (
                <tr key={row.label} className="border-b border-line">
                  <th scope="row" className="py-3.5 pr-4 text-[0.9375rem] font-medium text-ink">
                    {row.label}
                  </th>
                  {row.values.map((value, i) => (
                    <td key={i} className="px-4 py-3.5 text-center text-ink-muted">
                      <Cell value={value} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td />
                {bk.columns.map((col) => (
                  <td key={col} className="px-4 pt-6 text-center">
                    <Btn href={bk.cta.href} variant="secondary" className="w-full" dataCta="pricing-table-consultation">
                      {bk.cta.label}
                    </Btn>
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:hidden">
          {bk.columns.map((col, idx) => (
            <div key={col} className="card">
              <h3 className="h3">
                <Txt>{col}</Txt>
              </h3>
              <p className="mt-2 text-lg font-medium text-brand-700">
                <Txt>{bk.priceRow[idx]}</Txt>
              </p>
              <dl className="mt-5 space-y-2.5 border-t border-line pt-5">
                {bk.rows.map((row) => (
                  <div key={row.label} className="flex items-start justify-between gap-4 text-[0.9375rem]">
                    <dt className="text-ink-muted">{row.label}</dt>
                    <dd className="flex-none text-right font-medium text-ink">
                      <Cell value={row.values[idx]} />
                    </dd>
                  </div>
                ))}
              </dl>
              <Btn href={bk.cta.href} variant="secondary" className="mt-6 w-full">
                {bk.cta.label}
              </Btn>
            </div>
          ))}
        </div>

        <p className="mt-6 max-w-prose text-sm leading-relaxed text-ink-muted">
          <Txt>{bk.note}</Txt>
        </p>
      </Section>

      {/* 2. Software, 3. Advisory */}
      <Section tone="surface">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card flex flex-col ring-2 ring-brand-500 ring-offset-2" id="software">
            <p className="eyebrow">2. Software</p>
            <h2 className="h3 mt-3">{pricingPage.softwareBlock.heading}</h2>
            <p className="mt-4 flex items-baseline gap-2">
              <span className="text-4xl font-semibold tracking-tight text-ink">{pricingPage.softwareBlock.price}</span>
              <span className="text-sm text-ink-soft">{pricingPage.softwareBlock.unit}</span>
            </p>
            <p className="mt-2 font-medium text-brand-700">{pricingPage.softwareBlock.line}</p>
            <div className="mt-6 grid gap-3">
              <Btn href={pricingPage.softwareBlock.cta.href} variant="primary" dataCta="pricing-software-signup">
                {pricingPage.softwareBlock.cta.label}
              </Btn>
              <Btn href={pricingPage.softwareBlock.secondary.href} variant="secondary" dataCta="pricing-software-demo">
                {pricingPage.softwareBlock.secondary.label}
              </Btn>
            </div>
            <Link href={pricingPage.softwareBlock.link.href} className="link-inline mt-5 self-start text-[0.9375rem]">
              {pricingPage.softwareBlock.link.label}
              <span aria-hidden="true"> →</span>
            </Link>
          </div>

          <div className="card flex flex-col" id="advisory">
            <p className="eyebrow">3. Advisory</p>
            <h2 className="h3 mt-3">{pricingPage.advisoryBlock.heading}</h2>
            <p className="mt-4 flex items-baseline gap-2">
              <span className="text-4xl font-semibold tracking-tight text-ink">{pricingPage.advisoryBlock.price}</span>
              <span className="text-sm text-ink-soft">{pricingPage.advisoryBlock.unit}</span>
            </p>
            <p className="body mt-3 text-[0.9375rem]">{pricingPage.advisoryBlock.body}</p>
            <Checklist items={pricingPage.advisoryBlock.bullets} className="mt-5" />
            <Btn
              href={pricingPage.advisoryBlock.cta.href}
              variant="secondary"
              className="mt-6"
              dataCta="pricing-advisory-consultation"
            >
              {pricingPage.advisoryBlock.cta.label}
            </Btn>
          </div>
        </div>
      </Section>

      {/* What is included in every plan */}
      <Section>
        <SectionHead heading={pricingPage.everyPlan.heading} />
        <Checklist items={pricingPage.everyPlan.items} columns={2} className="mt-8" />
        <p className="mt-10 max-w-prose border-t border-line pt-6 text-sm leading-relaxed text-ink-muted">
          <Txt>{pricingPage.footnote}</Txt>
        </p>
      </Section>

      <CtaSection />

      <JsonLd data={softwareProductSchema()} />
      <JsonLd data={breadcrumbSchema(trail)} />
    </>
  );
}

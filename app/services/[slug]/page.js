import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services, serviceByKey } from '../../../content/services.js';
import { site } from '../../../content/site.js';
import { pageMeta, serviceSchema, faqSchema, breadcrumbSchema } from '../../../lib/seo.js';
import { Section, SectionHead, Steps, IncludedList, Checklist, Note, Txt, Btn } from '../../../components/ui.js';
import { serviceMotifs } from '../../../components/Visuals.js';
import PageHero from '../../../components/PageHero.js';
import Faq from '../../../components/Faq.js';
import SampleReport from '../../../components/SampleReport.js';
import CtaSection from '../../../components/CtaSection.js';
import JsonLd from '../../../components/JsonLd.js';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.key }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = serviceByKey[slug];
  if (!service) return {};
  return pageMeta({ ...service.seo, path: service.slug });
}

/** Renders the extra blocks each service page needs (per the brief). */
function Extras({ service }) {
  return (service.extras || []).map((extra, i) => {
    if (extra.type === 'updates') {
      return (
        <Section key={i} tone="surface">
          <SectionHead eyebrow="Communication" heading={extra.heading} sub={extra.body} />
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
            <Checklist items={extra.list} />
            <div className="card bg-brand-50">
              <h3 className="h3">How to reach us</h3>
              <p className="body mt-2.5 text-[0.9375rem]">
                <Txt>{extra.footer}</Txt>
              </p>
              <Link href="/how-we-work/" className="link-inline mt-4 inline-block text-[0.9375rem]">
                See the full routine
                <span aria-hidden="true"> →</span>
              </Link>
            </div>
          </div>
        </Section>
      );
    }
    if (extra.type === 'sample-report') {
      return (
        <Section key={i} tone="surface">
          <SectionHead eyebrow="The deliverable" heading={extra.heading} sub={extra.body} />
          <SampleReport />
        </Section>
      );
    }
    if (extra.type === 'note') {
      return (
        <Section key={i}>
          <div className="max-w-prose">
            <h2 className="h2">{extra.heading}</h2>
            <p className="body mt-4">
              <Txt>{extra.body}</Txt>
            </p>
          </div>
        </Section>
      );
    }
    if (extra.type === 'compliance') {
      return (
        <Section key={i}>
          <div className="max-w-prose rounded-xl border-2 border-amber-300 bg-amber-50 p-6">
            <h2 className="text-lg font-semibold text-amber-950">{extra.heading}</h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-amber-950">
              <Txt>{extra.body}</Txt>
            </p>
            <Link href="/disclaimer/" className="mt-4 inline-block text-[0.9375rem] font-medium text-amber-950 underline underline-offset-4">
              Read the full disclaimer
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
        </Section>
      );
    }
    return null;
  });
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = serviceByKey[slug];
  if (!service) notFound();

  const Motif = serviceMotifs[service.key];
  const related = (service.related || []).map((k) => serviceByKey[k]).filter(Boolean);
  const trail = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services/' },
    { label: service.cardTitle, href: service.slug },
  ];

  return (
    <>
      <PageHero
        eyebrow="Service"
        h1={service.h1}
        promise={service.promise}
        intro={service.intro}
        trail={trail}
        Visual={Motif}
        primaryCta={{ label: 'Book a Consultation', href: '/contact/', dataCta: `${service.key}-hero-consultation` }}
        secondaryCta={{ label: 'Sign Up', href: site.links.signUp }}
      />

      {/* What is included */}
      <Section>
        <SectionHead heading={service.included.heading} />
        <IncludedList items={service.included.items} />
        {service.pricingCallout ? (
          <div className="mt-10 rounded-xl border border-brand-200 bg-brand-50 p-6 sm:flex sm:items-center sm:justify-between sm:gap-8">
            <div className="max-w-xl">
              <h3 className="h3 text-brand-900">{service.pricingCallout.heading}</h3>
              <p className="mt-2 text-lg font-medium text-brand-800">
                <Txt>{service.pricingCallout.body}</Txt>
              </p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-brand-800">
                <Txt>{service.pricingCallout.note}</Txt>
              </p>
            </div>
            <Btn href="/pricing/" variant="secondary" className="mt-5 w-full sm:mt-0 sm:w-auto sm:flex-none">
              See packages
            </Btn>
          </div>
        ) : null}
      </Section>

      {/* How it works */}
      <Section tone="surface">
        <SectionHead heading={service.steps.heading} />
        <Steps items={service.steps.items} columns={3} />
      </Section>

      {/* Who it is for */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h2 className="h2">{service.audience.heading}</h2>
            <p className="body mt-4 text-[1.0625rem]">
              <Txt>{service.audience.body}</Txt>
            </p>
          </div>
          <div className="card bg-surface">
            <h3 className="h3">It is probably a fit if</h3>
            <Checklist items={service.audience.bullets} className="mt-4" />
          </div>
        </div>
      </Section>

      <Extras service={service} />

      {/* FAQ */}
      <Section tone="surface">
        <SectionHead eyebrow="FAQ" heading="Questions about this service" />
        <Faq items={service.faq} />
        <p className="mt-6">
          <Link href="/faq/" className="link-inline">
            All frequently asked questions
            <span aria-hidden="true"> →</span>
          </Link>
        </p>
      </Section>

      {/* Related services — internal linking */}
      {related.length ? (
        <Section>
          <SectionHead heading="Related services" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {related.map((r) => (
              <article key={r.key} className="card">
                <h3 className="h3">{r.cardTitle}</h3>
                <p className="body mt-2.5 text-[0.9375rem]">{r.cardBody}</p>
                <Link href={r.slug} className="link-inline mt-4 inline-block text-[0.9375rem]">
                  {r.navLabel}
                  <span aria-hidden="true"> →</span>
                </Link>
              </article>
            ))}
            <article className="card bg-brand-50">
              <h3 className="h3">Accounting software</h3>
              <p className="body mt-2.5 text-[0.9375rem]">
                The ledger all of this runs on. {site.pricing.softwarePlanName} is {site.pricing.softwarePriceLabel},
                with all Pro features included.
              </p>
              <Link href="/accounting-software/" className="link-inline mt-4 inline-block text-[0.9375rem]">
                HelloBooks.ai software
                <span aria-hidden="true"> →</span>
              </Link>
            </article>
          </div>
        </Section>
      ) : null}

      <CtaSection />

      <JsonLd
        data={serviceSchema({
          name: service.navLabel,
          description: service.seo.description,
          path: service.slug,
          serviceType: service.seo.keywords?.[0],
        })}
      />
      <JsonLd data={faqSchema(service.faq, service.slug)} />
      <JsonLd data={breadcrumbSchema(trail)} />
    </>
  );
}

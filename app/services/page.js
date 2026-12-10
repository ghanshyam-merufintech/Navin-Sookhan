import Link from 'next/link';
import { servicesOverview } from '../../content/pages.js';
import { services } from '../../content/services.js';
import { site } from '../../content/site.js';
import { pageMeta, breadcrumbSchema, abs } from '../../lib/seo.js';
import { Section, SectionHead, Steps, Txt, Checklist } from '../../components/ui.js';
import { HeroVisual, serviceMotifs } from '../../components/Visuals.js';
import PageHero from '../../components/PageHero.js';
import CtaSection from '../../components/CtaSection.js';
import JsonLd from '../../components/JsonLd.js';

export const metadata = pageMeta({ ...servicesOverview.seo, path: servicesOverview.slug });

const trail = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/' },
];

export default function ServicesOverviewPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        h1={servicesOverview.h1}
        promise={servicesOverview.promise}
        intro={servicesOverview.intro}
        trail={trail}
        Visual={HeroVisual}
        primaryCta={{ label: 'Book a Consultation', href: '/contact/', dataCta: 'services-hero-consultation' }}
        secondaryCta={{ label: 'Sign Up', href: site.links.signUp }}
      />

      <Section>
        <SectionHead heading="The four services" />
        <div className="mt-10 grid gap-8">
          {services.map((service, i) => {
            const Motif = serviceMotifs[service.key];
            return (
              <article
                key={service.key}
                className={`grid items-center gap-8 rounded-xl border border-line bg-white p-6 shadow-card lg:grid-cols-[1fr_1.1fr] lg:p-8 ${
                  i % 2 ? 'lg:[&>div:first-child]:order-last' : ''
                }`}
              >
                <div>{Motif ? <Motif className="h-auto w-full rounded-lg" /> : null}</div>
                <div>
                  <h3 className="h2 text-2xl sm:text-[1.75rem]">{service.cardTitle}</h3>
                  <p className="mt-3 text-lg font-medium leading-snug text-brand-700">
                    <Txt>{service.promise}</Txt>
                  </p>
                  <p className="body mt-3">{service.cardBody}</p>
                  <Checklist
                    items={service.included.items.slice(0, 3).map((item) => item.title)}
                    className="mt-5"
                  />
                  <Link href={service.slug} className="link-inline mt-5 inline-block">
                    {service.navLabel}
                    <span aria-hidden="true"> →</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section tone="surface">
        <SectionHead
          heading={servicesOverview.howItFits.heading}
          sub="The order matters. Advice built on records nobody has reconciled is guesswork with a spreadsheet attached."
        />
        <Steps items={servicesOverview.howItFits.steps} columns={4} />
        <div className="mt-10 rounded-xl border border-brand-200 bg-brand-50 p-6">
          <h3 className="h3 text-brand-900">And the software underneath</h3>
          <p className="mt-2 max-w-prose text-[0.9375rem] leading-relaxed text-brand-800">
            {site.pricing.softwarePlanName} is the ledger all four services run on, at {site.pricing.softwarePriceLabel}{' '}
            with all Pro features included. You can take the software on its own, or have our team run it for you.
          </p>
          <Link href="/accounting-software/" className="link-inline mt-4 inline-block text-[0.9375rem]">
            Accounting software
            <span aria-hidden="true"> →</span>
          </Link>
        </div>
      </Section>

      <CtaSection />

      <JsonLd data={breadcrumbSchema(trail)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          '@id': abs('/services/#list'),
          name: 'Services',
          itemListElement: services.map((s, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: s.navLabel,
            url: abs(s.slug),
          })),
        }}
      />
    </>
  );
}

import Link from 'next/link';
import { faqPage } from '../../content/pages.js';
import { site } from '../../content/site.js';
import { pageMeta, faqSchema, breadcrumbSchema } from '../../lib/seo.js';
import { Section, SectionHead, Breadcrumbs, Btn, Txt } from '../../components/ui.js';
import Faq from '../../components/Faq.js';
import CtaSection from '../../components/CtaSection.js';
import JsonLd from '../../components/JsonLd.js';

export const metadata = pageMeta({ ...faqPage.seo, path: faqPage.slug });

const trail = [
  { label: 'Home', href: '/' },
  { label: 'FAQ', href: '/faq/' },
];

export default function FaqPage() {
  return (
    <>
      <section className="border-b border-line bg-surface pb-12 pt-8 sm:pb-14 sm:pt-10">
        <div className="wrap">
          <Breadcrumbs trail={trail} />
          <p className="eyebrow">FAQ</p>
          <h1 className="h1 mt-3 max-w-3xl">{faqPage.h1}</h1>
          <p className="mt-5 max-w-xl text-xl font-medium leading-snug text-brand-700">{faqPage.promise}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Btn href="/contact/" variant="primary" dataCta="faq-hero-consultation">
              Book a Consultation
            </Btn>
            <Btn href={site.links.signUp} variant="secondary" dataCta="faq-hero-signup">
              Sign Up
            </Btn>
          </div>
        </div>
      </section>

      <Section>
        <Faq items={faqPage.items} className="mt-0" />
        <div className="mt-10 rounded-xl border border-brand-200 bg-brand-50 p-6">
          <h2 className="h3 text-brand-900">Still have a question?</h2>
          <p className="mt-2 max-w-prose text-[0.9375rem] leading-relaxed text-brand-800">
            Email <Txt>{site.contact.email}</Txt> or book a consultation. If it is something we should have answered
            here, we will add it.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/how-we-work/" className="link-inline">
              How we work
              <span aria-hidden="true"> →</span>
            </Link>
            <Link href="/pricing/" className="link-inline">
              Pricing
              <span aria-hidden="true"> →</span>
            </Link>
            <Link href="/services/" className="link-inline">
              Services
              <span aria-hidden="true"> →</span>
            </Link>
            <Link href="/accounting-software/" className="link-inline">
              Accounting software
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
        </div>
      </Section>

      <CtaSection />

      <JsonLd data={faqSchema(faqPage.items, faqPage.slug)} />
      <JsonLd data={breadcrumbSchema(trail)} />
    </>
  );
}

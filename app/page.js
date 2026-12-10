import Link from 'next/link';
import { site } from '../content/site.js';
import { home, faqPage } from '../content/pages.js';
import { capabilities, aiBoundaries } from '../content/software.js';
import { services } from '../content/services.js';
import { pageMeta, breadcrumbSchema } from '../lib/seo.js';
import {
  Section,
  SectionHead,
  Btn,
  Txt,
  Checklist,
  ImagePlaceholder,
  TileGrid,
  ClientLogo,
  Chip,
  CheckIcon,
} from '../components/ui.js';
import { HeroVisual, serviceMotifs } from '../components/Visuals.js';
import Faq from '../components/Faq.js';
import CtaSection from '../components/CtaSection.js';
import JsonLd from '../components/JsonLd.js';

export const metadata = pageMeta({ ...home.seo, path: '/' });

export default function HomePage() {
  const teaserFaqs = home.faqTeaser.keys.map((key) => faqPage.items.find((i) => i.key === key)).filter(Boolean);

  return (
    <>
      {/* Hero. Light surface throughout — the depth comes from the two
          radial washes and the masked grid behind the content, not from
          inverting to a dark panel. All three layers are decorative and
          sit behind the text, so contrast is unaffected. */}
      <section className="relative overflow-hidden border-b border-line bg-white pb-14 pt-10 sm:pb-16 lg:pb-24 lg:pt-16">
        <div className="pointer-events-none absolute inset-0 grid-faint" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 wash-ember" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 wash-signal" aria-hidden="true" />
        <div className="wrap relative">
          <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_1fr] lg:gap-14">
            <div>
              <Chip tone="ai">{site.tagline}</Chip>
              <h1 className="h1 mt-5 max-w-3xl">{home.hero.h1}</h1>
              <p className="lede mt-5 max-w-xl">{home.hero.sub}</p>

              {/* Checkable statements, not statistics. */}
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                {home.hero.proof.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-ink-muted">
                    <CheckIcon className="h-4 w-4 text-ember-400" />
                    <Txt>{item}</Txt>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Btn href={home.hero.primaryCta.href} variant="primary" dataCta="home-hero-signup">
                  {home.hero.primaryCta.label}
                </Btn>
                <Btn href={home.hero.secondaryCta.href} variant="secondary" dataCta="home-hero-consultation">
                  {home.hero.secondaryCta.label}
                </Btn>
              </div>
              <p className="mt-4 text-sm text-ink-soft">
                <Txt>{home.hero.note}</Txt>
              </p>
            </div>
            <div className="order-first lg:order-last">
              <HeroVisual className="h-auto w-full" />
            </div>
          </div>

          {/* Trust strip — figures not supplied, placeholders only */}
          <dl className="mt-12 grid gap-4 rounded-2xl border border-line bg-white p-6 shadow-card sm:mt-16 sm:grid-cols-3 sm:gap-8">
            {site.trust.map((item) => (
              <div key={item.label} className="sm:text-center">
                <dt className="order-2 text-sm font-medium text-ink-muted sm:mt-1">{item.label}</dt>
                <dd className="order-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  <Txt>{item.figure}</Txt>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The software — the headline product, so it leads the page.
          Capability tiles come from content/software.js, which is sourced
          from the platform's own feature registry. Nothing here is
          aspirational and nothing carries an unverified figure. */}
      <Section tone="ai" id="software">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            eyebrow={home.aiSection.eyebrow}
            heading={home.aiSection.heading}
            sub={home.aiSection.sub}
          />
          <div className="flex-none">
            <Btn href={home.aiSection.cta.href} variant="secondary" dataCta="home-ai-explore">
              {home.aiSection.cta.label}
            </Btn>
          </div>
        </div>
        <TileGrid items={capabilities.slice(0, 6)} className="mt-10" />
      </Section>

      {/* What the AI does not do.
          US search data for this category is dominated by "will AI replace
          accountants" and "can AI do accounting". Answering that plainly, on
          the home page, is worth more than another capability claim. */}
      <Section tone="night">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <SectionHead
            eyebrow={home.aiHonesty.eyebrow}
            heading={home.aiHonesty.heading}
            sub={home.aiHonesty.sub}
          />
          <ul className="space-y-3">
            {aiBoundaries.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-xl border border-line bg-white px-5 py-4 shadow-card"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.4rem] h-2 w-2 flex-none rounded-full bg-ember-500"
                />
                <span className="text-[0.9375rem] leading-relaxed text-ink">
                  <Txt>{item}</Txt>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Four ways we work with you */}
      <Section>
        <SectionHead eyebrow="Services" heading={home.fourWays.heading} sub={home.fourWays.sub} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Motif = serviceMotifs[service.key];
            return (
              <article key={service.key} className="card flex flex-col">
                {Motif ? <Motif className="h-auto w-full rounded-lg" /> : null}
                <h3 className="h3 mt-5">{service.cardTitle}</h3>
                <p className="body mt-2.5 flex-1 text-[0.9375rem]">{service.cardBody}</p>
                <Link href={service.slug} className="link-inline mt-4 self-start text-[0.9375rem]">
                  {service.navLabel === service.cardTitle ? `More on ${service.cardTitle.toLowerCase()}` : service.navLabel}
                  <span aria-hidden="true"> →</span>
                </Link>
              </article>
            );
          })}
        </div>
        <div className="mt-8">
          <Link href="/accounting-software/" className="link-inline">
            SookhanBooks: your own accounting software
            <span aria-hidden="true"> →</span>
          </Link>
        </div>
      </Section>

      {/* Why one partner */}
      <Section tone="surface">
        <SectionHead eyebrow="Why one partner" heading={home.whyOnePartner.heading} sub={home.whyOnePartner.sub} />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {home.whyOnePartner.points.map((point, i) => (
            <div key={point.title} className="card">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ember-600 text-sm font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="h3 mt-4">{point.title}</h3>
              <p className="body mt-2.5 text-[0.9375rem]">{point.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Meet Navin — his own welcome statement, quoted verbatim */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-14">
          <div>
            {home.founder.photo.present ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={home.founder.photo.path}
                alt={home.founder.photo.alt}
                width={home.founder.photo.width}
                height={home.founder.photo.height}
                loading="lazy"
                decoding="async"
                className="mx-auto h-auto w-full max-w-[17rem] rounded-xl border border-line object-cover shadow-card sm:max-w-xs lg:max-w-none"
              />
            ) : (
              <ImagePlaceholder
                label="Navin Sookhan — headshot"
                note="Save the supplied photo to public/brand/navin-sookhan.jpg, then set founder.photo.present to true in content/pages.js."
                ratio="aspect-[3/4]"
              />
            )}
          </div>
          <div>
            <p className="eyebrow">{home.founder.eyebrow}</p>
            <h2 className="h2 mt-3 max-w-xl">{home.founder.heading}</h2>
            <blockquote className="mt-6 border-l-4 border-line pl-5">
              <p className="text-[1.0625rem] leading-relaxed text-ink-muted sm:text-lg">{home.founder.quote}</p>
            </blockquote>
            <p className="mt-5 text-[0.9375rem]">
              <span className="font-semibold text-ink">{home.founder.name}</span>
              <span className="text-ink-soft"> — {home.founder.role}</span>
            </p>
            <Link href={home.founder.cta.href} className="link-inline mt-5 inline-block">
              {home.founder.cta.label}
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
        </div>
      </Section>

      {/* Pricing teaser */}
      <Section tone="surface">
        <SectionHead eyebrow="Pricing" heading={home.pricingTeaser.heading} sub={home.pricingTeaser.sub} />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {home.pricingTeaser.cards.map((card) => (
            <div
              key={card.title}
              className={`card flex flex-col ${card.featured ? 'ring-2 ring-ember-500 ring-offset-2' : ''}`}
            >
              {card.featured ? (
                <p className="mb-3 inline-flex self-start rounded-full bg-surface px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink">
                  Software
                </p>
              ) : null}
              <h3 className="h3">{card.title}</h3>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-semibold tracking-tight text-ink">{card.price}</span>
                <span className="text-sm text-ink-soft">{card.unit}</span>
              </p>
              <p className="body mt-3 flex-1 text-[0.9375rem]">{card.body}</p>
              <Btn
                href={card.cta.href}
                variant={card.cta.primary ? 'primary' : 'secondary'}
                className="mt-6 w-full"
                dataCta={`home-pricing-${card.cta.primary ? 'signup' : 'secondary'}`}
              >
                {card.cta.label}
              </Btn>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-ink-soft">
          <Txt>{`${site.pricing.taxNote} ${site.pricing.cancelNote}`}</Txt>{' '}
          <Link href="/pricing/" className="link-inline">
            Full pricing
          </Link>
        </p>
      </Section>

      {/* Testimonials. While isSample is true these are NOT real clients and
          every card says so on its face. */}
      <Section>
        <SectionHead eyebrow="Clients" heading={home.testimonials.heading} sub={home.testimonials.sub} />
        {home.testimonials.isSample ? (
          <p className="mt-6 rounded-xl border-2 border-amber-300 bg-amber-50 px-5 py-4 text-[0.9375rem] font-medium leading-relaxed text-amber-950">
            {home.testimonials.sampleNotice}
          </p>
        ) : null}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {home.testimonials.slots.map((slot, i) => (
            <figure key={i} className="card flex flex-col">
              {home.testimonials.isSample ? (
                <p className="mb-3 inline-flex self-start rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-amber-900 ring-1 ring-inset ring-amber-300">
                  Sample
                </p>
              ) : null}
              <blockquote className="flex-1">
                <p className="text-[1.0625rem] leading-relaxed text-ink">
                  <Txt>{slot.quote}</Txt>
                </p>
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-5">
                <ClientLogo logo={slot.logo} business={slot.business} />
                <span className="text-sm">
                  <span className="block font-semibold text-ink">
                    <Txt>{slot.name}</Txt>
                  </span>
                  <span className="block text-ink-soft">
                    <Txt>{slot.business}</Txt>
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* FAQ teaser */}
      <Section>
        <SectionHead eyebrow="FAQ" heading={home.faqTeaser.heading} />
        <Faq items={teaserFaqs} />
        <p className="mt-6">
          <Link href="/faq/" className="link-inline">
            All frequently asked questions
            <span aria-hidden="true"> →</span>
          </Link>
        </p>
      </Section>

      <CtaSection />
      <JsonLd data={breadcrumbSchema([{ label: 'Home', href: '/' }])} />
    </>
  );
}

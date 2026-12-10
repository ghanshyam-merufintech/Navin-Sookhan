import Link from 'next/link';
import { aboutPage } from '../../content/pages.js';
import { site } from '../../content/site.js';
import { pageMeta, personSchema, breadcrumbSchema } from '../../lib/seo.js';
import { Section, SectionHead, Btn, Txt, Note, ImagePlaceholder, Breadcrumbs } from '../../components/ui.js';
import CtaSection from '../../components/CtaSection.js';
import JsonLd from '../../components/JsonLd.js';

export const metadata = pageMeta({ ...aboutPage.seo, path: aboutPage.slug, ogType: 'profile' });

const trail = [
  { label: 'Home', href: '/' },
  { label: 'About Navin', href: '/about/' },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-line bg-surface pb-12 pt-8 sm:pb-16 sm:pt-10 lg:pb-20">
        <div className="wrap">
          <Breadcrumbs trail={trail} />
          <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
            <div>
              <p className="eyebrow">About</p>
              <h1 className="h1 mt-3">
                <Txt>{aboutPage.h1}</Txt>
              </h1>
              <p className="mt-5 max-w-xl text-xl font-medium leading-snug text-brand-700">
                <Txt>{aboutPage.promise}</Txt>
              </p>
              <div className="mt-6 max-w-prose space-y-4">
                {aboutPage.bio.map((para, i) => (
                  <p key={i} className="body text-[1.0625rem]">
                    <Txt>{para}</Txt>
                  </p>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Btn href="/contact/" variant="primary" dataCta="about-hero-consultation">
                  Book a Consultation
                </Btn>
                <Btn href={site.links.signUp} variant="secondary" dataCta="about-hero-signup">
                  Sign Up
                </Btn>
              </div>
            </div>
            <div className="order-first lg:order-last">
              {aboutPage.photo.present ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={aboutPage.photo.path}
                  alt={aboutPage.photo.alt}
                  width={aboutPage.photo.width}
                  height={aboutPage.photo.height}
                  decoding="async"
                  className="mx-auto h-auto w-full max-w-[17rem] rounded-xl border border-line object-cover shadow-card sm:max-w-xs lg:max-w-none"
                />
              ) : (
                <ImagePlaceholder
                  label="Professional headshot — required"
                  note={aboutPage.photo.note}
                  ratio="aspect-[4/5]"
                />
              )}
              <p className="mt-3 text-xs leading-relaxed text-ink-soft">{aboutPage.photo.note}</p>
            </div>
          </div>
        </div>
      </section>

      {!aboutPage.bioConfirmed ? (
        <div className="wrap pt-10">
          <Note tone="warn" heading="Biography not yet confirmed">
            No biographical facts were supplied for this page, so every factual slot is marked. Qualifications,
            employers, sectors and client names must come from Navin directly. Nothing here has been inferred or
            invented.
          </Note>
        </div>
      ) : null}

      {/* Credentials strip */}
      <Section>
        <SectionHead
          heading="Credentials"
          sub="Nothing is listed here until it can be evidenced. Memberships, licenses and certifications must be confirmed with registration numbers before launch."
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {site.credentials.map((c, i) => (
            <li key={i} className="card text-[0.9375rem]">
              <Txt>{c}</Txt>
            </li>
          ))}
        </ul>
      </Section>

      {/* Where the work is done */}
      <Section tone="surface">
        <div className="max-w-prose">
          <h2 className="h2">{aboutPage.delivery.heading}</h2>
          <p className="body mt-4 text-[1.0625rem]">
            <Txt>{aboutPage.delivery.body}</Txt>
          </p>
        </div>
      </Section>

      {/* How the practice works */}
      <Section>
        <SectionHead heading={aboutPage.values.heading} />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {aboutPage.values.items.map((item) => (
            <div key={item.title} className="card">
              <h3 className="h3">{item.title}</h3>
              <p className="body mt-2.5 text-[0.9375rem]">{item.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/how-we-work/" className="link-inline">
            How we work, step by step
            <span aria-hidden="true"> →</span>
          </Link>
          <Link href="/services/" className="link-inline">
            The four services
            <span aria-hidden="true"> →</span>
          </Link>
        </div>
      </Section>

      <CtaSection />

      <JsonLd data={personSchema()} />
      <JsonLd data={breadcrumbSchema(trail)} />
    </>
  );
}

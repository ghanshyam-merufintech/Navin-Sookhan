import { contactPage } from '../../content/pages.js';
import { site } from '../../content/site.js';
import { pageMeta, contactPageSchema, breadcrumbSchema } from '../../lib/seo.js';
import { Section, Breadcrumbs, Txt, Note, isPlaceholder } from '../../components/ui.js';
import ContactForm from '../../components/ContactForm.js';
import CtaSection from '../../components/CtaSection.js';
import JsonLd from '../../components/JsonLd.js';

export const metadata = pageMeta({ ...contactPage.seo, path: contactPage.slug });

const trail = [
  { label: 'Home', href: '/' },
  { label: 'Contact', href: '/contact/' },
];

export default function ContactPageView() {
  const { address } = site.contact;
  return (
    <>
      <section className="border-b border-line bg-surface pb-12 pt-8 sm:pb-14 sm:pt-10">
        <div className="wrap">
          <Breadcrumbs trail={trail} />
          <p className="eyebrow">Contact</p>
          <h1 className="h1 mt-3 max-w-3xl">{contactPage.h1}</h1>
          <p className="mt-5 max-w-2xl text-xl font-medium leading-snug text-brand-700">{contactPage.promise}</p>
          <p className="body mt-5 max-w-2xl text-[1.0625rem]">{contactPage.intro}</p>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
          <ContactForm />

          <div className="space-y-8">
            {/* Booking embed placeholder */}
            <div>
              <h2 className="h3">{contactPage.booking.heading}</h2>
              <p className="body mt-2 text-[0.9375rem]">{contactPage.booking.body}</p>
              <div className="mt-4 flex min-h-[18rem] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-brand-300 bg-brand-50 p-6 text-center">
                <p className="text-sm font-semibold text-brand-800">Calendar embed</p>
                <p className="text-xs leading-relaxed text-brand-700">
                  Drop the booking iframe or script here.
                  <br />
                  <span className="ph">{site.links.calendar}</span>
                </p>
              </div>
            </div>

            <div className="card">
              <h2 className="h3">{contactPage.details.heading}</h2>
              <address className="mt-4 space-y-3 text-[0.9375rem] not-italic text-ink-muted">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-ink-soft">Email</span>
                  <a href={`mailto:${site.contact.email}`} className="link-inline">
                    <Txt>{site.contact.email}</Txt>
                  </a>
                </div>
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-ink-soft">Phone</span>
                  <a href={site.contact.phoneHref} className="link-inline">
                    <Txt>{site.contact.phone}</Txt>
                  </a>
                </div>
                {!isPlaceholder(address.street) ? (
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-ink-soft">Office</span>
                    <span className="leading-relaxed">
                      {address.street}
                      <br />
                      {`${address.locality}, ${address.region} ${address.postalCode}`}
                      <br />
                      {address.countryName}
                    </span>
                  </div>
                ) : null}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-ink-soft">Meetings</span>
                  {site.contact.meetings}
                </div>
                {!isPlaceholder(site.contact.hours) ? (
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-ink-soft">Hours</span>
                    {site.contact.hours}
                  </div>
                ) : null}
              </address>
            </div>
          </div>
        </div>

        <Note tone="warn" heading="Before launch">
          <Txt>{contactPage.form.endpointNote}</Txt>
        </Note>
      </Section>

      <CtaSection />

      <JsonLd data={contactPageSchema()} />
      <JsonLd data={breadcrumbSchema(trail)} />
    </>
  );
}

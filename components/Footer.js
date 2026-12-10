import Link from 'next/link';
import { site, nav, disclaimer, lastReviewed } from '../content/site.js';
import { Txt, isPlaceholder } from './ui.js';
import Logo from './Logo.js';

function FooterList({ heading, items }) {
  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-200">{heading}</h2>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-[0.9375rem] text-brand-100 hover:text-white hover:underline">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const { address } = site.contact;
  return (
    <footer className="bg-brand-900 pb-28 pt-14 text-white sm:pb-14 lg:pt-20">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.brand} — home`}>
              <Logo className="h-9 w-9" />
              <span className="font-semibold tracking-tight">{site.brand}</span>
            </Link>
            <p className="mt-4 max-w-xs text-[0.9375rem] leading-relaxed text-brand-100">{site.coreMessage}</p>

            <address className="mt-6 space-y-1.5 text-[0.9375rem] not-italic text-brand-100">
              <div>
                <a href={`mailto:${site.contact.email}`} className="hover:text-white hover:underline">
                  <Txt>{site.contact.email}</Txt>
                </a>
              </div>
              <div>
                <a href={site.contact.phoneHref} className="hover:text-white hover:underline">
                  <Txt>{site.contact.phone}</Txt>
                </a>
              </div>
              {/* The office address is omitted until it is supplied. An invented
                  address would also end up in the LocalBusiness schema. */}
              {!isPlaceholder(address.street) ? (
                <div className="pt-2 leading-relaxed">
                  {address.street}
                  <br />
                  {`${address.locality}, ${address.region} ${address.postalCode}`}
                  <br />
                  {address.countryName}
                </div>
              ) : null}
              {site.contact.meetings ? <div className="pt-2">{site.contact.meetings}</div> : null}
            </address>

            {/* Only render social links that actually have a URL. */}
            {site.social.some((s) => !isPlaceholder(s.href)) ? (
              <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                {site.social
                  .filter((s) => !isPlaceholder(s.href))
                  .map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        rel="noopener"
                        className="text-sm text-brand-200 underline decoration-brand-700 underline-offset-4 hover:text-white"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
              </ul>
            ) : null}
          </div>

          <FooterList heading="Services" items={nav.footerServices} />
          <FooterList heading="Practice" items={nav.footerCompany} />
          <FooterList heading="Legal" items={nav.footerLegal} />
        </div>

        <div className="mt-12 border-t border-brand-800 pt-8">
          <p className="max-w-3xl text-[0.8125rem] leading-relaxed text-brand-200">
            <Txt>{disclaimer}</Txt>
          </p>
          <div className="mt-6 flex flex-col gap-2 text-[0.8125rem] text-brand-300 sm:flex-row sm:items-center sm:justify-between">
            {/* The registered entity name is dropped from the line until it is
                supplied, rather than rendered as a placeholder. */}
            <p>
              © {new Date().getFullYear()} {site.brand}
              {!isPlaceholder(site.legalEntity) ? `. ${site.legalEntity}` : ''}. All rights reserved.
            </p>
            <p>Content last reviewed {lastReviewed}.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

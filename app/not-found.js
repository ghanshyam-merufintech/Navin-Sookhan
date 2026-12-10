import Link from 'next/link';
import { nav } from '../content/site.js';
import { Btn } from '../components/ui.js';

export const metadata = {
  title: 'Page not found | Navin Sookhan & Co.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="section bg-surface">
      <div className="wrap max-w-prose">
        <p className="eyebrow">404</p>
        <h1 className="h1 mt-3">That page does not exist.</h1>
        <p className="lede mt-5">
          The link may be out of date, or the page may have moved. Here is where most people are heading.
        </p>
        <ul className="mt-8 space-y-2.5">
          {[...nav.footerServices, ...nav.footerCompany].map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="link-inline">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Btn href="/" variant="primary">
            Back to home
          </Btn>
          <Btn href="/contact/" variant="secondary">
            Book a Consultation
          </Btn>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site, nav } from '../content/site.js';
import { Btn } from './ui.js';
import Logo from './Logo.js';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef(null);

  // Close everything on route change.
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Close the desktop dropdown on outside click or Escape.
  useEffect(() => {
    if (!servicesOpen) return;
    const onClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setServicesOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setServicesOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [servicesOpen]);

  // Prevent background scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.brand} — home`}>
          <Logo className="h-8 w-8" />
          <span className="text-[0.9375rem] font-semibold leading-tight tracking-tight text-ink sm:text-base">
            {site.brand}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.primary.map((item) =>
              item.children ? (
                <li key={item.href} className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setServicesOpen((v) => !v)}
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    className={`flex items-center gap-1.5 rounded-md px-3 py-2 text-[0.9375rem] font-medium transition-colors ${
                      isActive(item.href) ? 'text-accent' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {item.label}
                    <svg
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                      className={`h-4 w-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M5.5 8l4.5 4.5L14.5 8" />
                    </svg>
                  </button>
                  {servicesOpen ? (
                    <div className="absolute left-0 top-full z-50 mt-1 w-[22rem] rounded-xl border border-line bg-white p-2 shadow-lift">
                      <Link
                        href={item.href}
                        className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-ink hover:bg-brand-50"
                      >
                        All services
                      </Link>
                      <ul className="mt-1 border-t border-line pt-1">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="block rounded-lg px-3 py-2.5 text-sm text-ink-muted hover:bg-brand-50 hover:text-ink"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block rounded-md px-3 py-2 text-[0.9375rem] font-medium transition-colors ${
                      isActive(item.href) ? 'text-accent' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Btn href="/contact/" variant="secondary" dataCta="header-consultation">
            Book a Consultation
          </Btn>
          <Btn href={site.links.signUp} variant="primary" dataCta="header-signup">
            Sign Up
          </Btn>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink lg:hidden"
        >
          <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile sheet */}
      {mobileOpen ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto border-t border-line bg-white lg:hidden"
        >
          <nav aria-label="Main" className="wrap py-6">
            <ul className="divide-y divide-line">
              {nav.primary.map((item) => (
                <li key={item.href} className="py-1">
                  <Link href={item.href} className="block py-3 text-base font-semibold text-ink">
                    {item.label}
                  </Link>
                  {item.children ? (
                    <ul className="mb-2 ml-1 space-y-1 border-l-2 border-brand-100 pl-4">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} className="block py-2 text-[0.9375rem] text-ink-muted">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
              <li className="py-1">
                <Link href="/how-we-work/" className="block py-3 text-base font-semibold text-ink">
                  How we work
                </Link>
              </li>
              <li className="py-1">
                <Link href="/contact/" className="block py-3 text-base font-semibold text-ink">
                  Contact
                </Link>
              </li>
            </ul>
            <div className="mt-6 grid gap-3">
              <Btn href={site.links.signUp} variant="primary" dataCta="mobile-menu-signup">
                Sign Up
              </Btn>
              <Btn href="/contact/" variant="secondary" dataCta="mobile-menu-consultation">
                Book a Consultation
              </Btn>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const KEY = 'ns-cookie-consent';

/**
 * Consent banner. Default is the privacy-preserving choice: nothing beyond
 * essential cookies is set unless the visitor opts in. No analytics or
 * advertising scripts are loaded anywhere in this build; wire them to
 * `consent === 'all'` when they are added.
 */
export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(KEY)) setVisible(true);
    } catch {
      // Storage blocked (private mode, blocked site data). Show the banner but
      // accept that the choice cannot be remembered.
      setVisible(true);
    }
  }, []);

  const choose = (value) => {
    try {
      window.localStorage.setItem(KEY, value);
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie choices"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-white shadow-lift sm:bottom-4 sm:left-4 sm:right-auto sm:max-w-md sm:rounded-xl sm:border"
    >
      <div className="p-5">
        <h2 className="text-sm font-semibold text-ink">Cookies on this site</h2>
        <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-muted">
          Essential cookies keep the site working. We set analytics cookies only if you allow them. You can change this
          at any time. See our{' '}
          <Link href="/privacy-policy/" className="link-inline">
            privacy policy
          </Link>
          .
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => choose('essential')} className="btn-secondary flex-1 text-sm">
            Essential only
          </button>
          <button type="button" onClick={() => choose('all')} className="btn-primary flex-1 text-sm">
            Allow analytics
          </button>
        </div>
      </div>
    </div>
  );
}

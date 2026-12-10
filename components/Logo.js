/**
 * Placeholder brand mark for Navin Sookhan & Co.
 *
 * Abstract ledger/column device — three ascending bars — not a typed wordmark
 * lifted from elsewhere. Replace with the final logo asset when it exists.
 *
 * Colours match the mark drawn on the social card by scripts/make-og-image.py.
 * If you change one, change the other: a header mark and a share-preview mark
 * that disagree is the kind of thing nobody notices until a client does.
 */
export default function Logo({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="9" fill="#0B1218" />
      <rect x="9" y="21" width="4.5" height="10" rx="1.5" fill="#D25A09" />
      <rect x="17.75" y="15" width="4.5" height="16" rx="1.5" fill="#F57318" />
      <rect x="26.5" y="9" width="4.5" height="22" rx="1.5" fill="#FF9040" />
    </svg>
  );
}

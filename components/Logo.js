/**
 * Placeholder brand mark for Navin Sookhan & Co.
 * Abstract ledger/column device — not a typed wordmark lifted from elsewhere.
 * Replace with the final logo asset when it exists.
 */
export default function Logo({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="9" fill="#103C69" />
      <rect x="9" y="21" width="4.5" height="10" rx="1.5" fill="#7FADDD" />
      <rect x="17.75" y="15" width="4.5" height="16" rx="1.5" fill="#AECCEB" />
      <rect x="26.5" y="9" width="4.5" height="22" rx="1.5" fill="#FFFFFF" />
    </svg>
  );
}

import { site } from '../content/site.js';
import { Btn } from './ui.js';

/** Sticky mobile CTA bar. Hidden from sm upwards, where the header CTAs show. */
export default function StickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 backdrop-blur sm:hidden">
      <div className="flex items-center gap-2 px-4 py-3" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
        <Btn href={site.links.signUp} variant="primary" className="flex-1" dataCta="sticky-signup">
          Sign Up
        </Btn>
        <Btn href="/contact/" variant="secondary" className="flex-1" dataCta="sticky-consultation">
          Book a Consultation
        </Btn>
      </div>
    </div>
  );
}

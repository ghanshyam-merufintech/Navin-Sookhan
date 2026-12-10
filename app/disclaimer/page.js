import { legalPages } from '../../content/pages.js';
import { pageMeta } from '../../lib/seo.js';
import LegalPage from '../../components/LegalPage.js';

const page = legalPages.disclaimer;

export const metadata = pageMeta({ ...page.seo, path: page.slug });

const trail = [
  { label: 'Home', href: '/' },
  { label: page.h1, href: page.slug },
];

export default function Page() {
  return <LegalPage page={page} trail={trail} />;
}

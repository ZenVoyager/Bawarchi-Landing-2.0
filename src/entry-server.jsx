import { renderToString } from 'react-dom/server';
import Home from './pages/Home.jsx';
import Features from './pages/Features.jsx';
import Pricing from './pages/Pricing.jsx';
import HowItWorks from './pages/HowItWorks.jsx';
import Legal from './pages/Legal.jsx';
import Contact from './pages/Contact.jsx';
import Solution from './pages/Solution.jsx';
import { SOLUTIONS } from './data/solutions.js';

const PAGES = { 'index.html': Home, 'features.html': Features, 'pricing.html': Pricing, 'how-it-works.html': HowItWorks,
  'terms.html': () => <Legal doc="terms" />, 'privacy.html': () => <Legal doc="privacy" />, 'refund-policy.html': () => <Legal doc="refunds" />,
  'contact.html': Contact,
  ...Object.fromEntries(SOLUTIONS.map((s) => [`${s.slug}.html`, () => <Solution slug={s.slug} />])) };

export function render(file) {
  const Page = PAGES[file];
  return renderToString(<Page />);
}
export const files = Object.keys(PAGES);

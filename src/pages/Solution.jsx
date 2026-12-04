import { Page } from '../components/Shell.jsx';
import { MAIN_ACTION, SIGNUP_HREF } from '../data/site.js';
import { SOLUTION, SOLUTIONS } from '../data/solutions.js';
import { Screen, PhoneShot } from '../components/Shot.jsx';

/*
  One page per thing restaurants search for (QR code menu, billing software,
  kitchen display, inventory). Content lives in src/data/solutions.js.
  sections: hero · what it does (cards) · the steps · questions (FAQ schema) · more from MyBawarchi · close
*/

const SITE = 'https://mybawarchi.com';

const schema = (s) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: s.nav, item: `${SITE}/${s.slug}` },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: s.faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
});

export default function Solution({ slug }) {
  const s = SOLUTION[slug];
  const others = SOLUTIONS.filter((o) => o.slug !== slug);
  return (
    <Page current={null}>
      <section className="hero hero--split hero--text-mid solution" data-enter aria-labelledby="hero-h">
        <div className="wrap"><div className="hero-text grid hero__grid">
          <div className="hero__text span-5">
            <nav className="crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">{s.nav}</span>
            </nav>
            <h1 id="hero-h">{s.h1}</h1>
            <p className="hero__lead">{s.lead}</p>
            <div className="btn-row">
              <a className="btn btn--primary" href={SIGNUP_HREF}>{MAIN_ACTION}</a>
              <a className="btn btn--secondary" href="#questions">Read the questions</a>
            </div>
          </div>
          <div className="hero__media hero__media--ui span-6 start-7" role="img" aria-label={s.shotAlt}>
            <Screen name={s.shot} eager sizes="(max-width: 1023px) 92vw, 640px" />
          </div>
        </div></div>
      </section>

      <section className="section solution" id="what" aria-labelledby="what-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="what-h">{s.benefitsTitle}</h2>
          </div>
          <div className="grid solution__cards">
            {s.benefits.map((b) => (
              <article className="card span-4" key={b.t}>
                <h3>{b.t}</h3>
                <p>{b.p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section solution ground-inverse" id="steps" aria-labelledby="steps-h">
        <div className="wrap">
          <div className="grid">
            <div className="span-5">
              <h2 id="steps-h">{s.stepsTitle}</h2>
              {s.phone && (
                <div className="solution__phone" aria-hidden="true"><PhoneShot name={s.phone} sizes="240px" /></div>
              )}
            </div>
            <ol className="solution__steps span-6 start-7">
              {s.steps.map((st, i) => (
                <li key={st.t}>
                  <span className="solution__num" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{st.t}</h3>
                    <p>{st.p}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section solution" id="questions" aria-labelledby="questions-h">
        <div className="wrap">
          <div className="grid">
            <div className="faq__intro span-5 stack-4">
              <h2 id="questions-h">Questions restaurants ask</h2>
              <p>Something not answered here? <a className="link" href="/contact">Write to us</a> and we will help.</p>
            </div>
            <div className="faq span-6 start-7">
              {s.faq.map(({ q, a }) => (
                <div className="faq__item" key={q}>
                  <h3>{q}</h3>
                  <p>{a}</p>
                </div>
              ))}
            </div>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema(s)) }} />
          </div>
        </div>
      </section>

      <section className="section solution" id="more" aria-labelledby="more-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="more-h">More in one MyBawarchi plan</h2>
          </div>
          <ul className="solution__more">
            {others.map((o) => (
              <li key={o.slug}><a className="link" href={`/${o.slug}`}>{o.nav}</a></li>
            ))}
            <li><a className="link" href="/features">All features</a></li>
            <li><a className="link" href="/pricing">Pricing</a></li>
          </ul>
        </div>
      </section>
    </Page>
  );
}

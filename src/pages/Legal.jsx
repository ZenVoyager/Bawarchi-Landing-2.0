import { Page } from '../components/Shell.jsx';
import { LEGAL, UPDATED, COMPANY } from '../data/legal.js';

// One layout for Terms, Privacy and Refunds: the headings as a contents list
// beside the text (above it on phones), the text kept to a readable measure.
const Body = ({ body }) =>
  body.map((b, i) =>
    typeof b === 'string'
      ? <p key={i}>{b}</p>
      : <ul key={i}>{b.list.map((li) => <li key={li}>{li}</li>)}</ul>,
  );

export default function Legal({ doc }) {
  const d = LEGAL[doc];
  const others = Object.values(LEGAL).filter((o) => o.slug !== d.slug);
  return (
    <Page current={null}>
      <section className="section legal" aria-labelledby="legal-h">
        <div className="wrap">
          <header className="legal__head">
            <h1 id="legal-h">{d.title}</h1>
            <p className="t-lead">{d.lead}</p>
            <p className="legal__date">Last updated {UPDATED}</p>
          </header>
          <div className="grid legal__grid">
            <nav className="legal__toc span-3" aria-label="On this page">
              <ol>
                {d.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}
              </ol>
              <p className="legal__also">
                {others.map((o) => <a key={o.slug} className="link" href={`/${o.slug}`}>{o.title}</a>)}
              </p>
            </nav>
            <article className="legal__text span-8 start-5">
              {d.sections.map((s) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
                  <h2 id={`${s.id}-h`}>{s.title}</h2>
                  <Body body={s.body} />
                </section>
              ))}
              <p className="legal__sign">{COMPANY}, operator of MyBawarchi</p>
            </article>
          </div>
        </div>
      </section>
    </Page>
  );
}

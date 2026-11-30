import { Page } from '../components/Shell.jsx';
import { MAIN_ACTION, SIGNUP_HREF } from '../data/site.js';
import ContactForm from '../components/ContactForm.jsx';
import { cloneElement, useRef } from 'react';
import { Screen, PhoneShot } from '../components/Shot.jsx';
import { useStepsScroll } from '../components/useStepsScroll.js';

/*
  type: software
  deal: hero collage; nav, close, footer, rhythm, buttons and mark as the site
  moment: iris-opens on #signup (the dark band: the Contact Us form on the inverse ground)
  sections: hero · steps (six steps in one row, scrolled sideways) · contact (ContactForm) · close
  The form posts to the API (/contact); messages show in the master admin.
*/

// Each step's picture is the guest's own phone screen. fit: the picture's widest size in its card.
const STEPS = [
  { t: 'Scan the QR code to order', p: 'The guest points their phone camera at the code on the table. The menu opens for that table.', v: <Screen name="start-qr" sizes="300px" />, fit: 300, label: 'The app’s start screen: scan the QR code or go to your profile' },
  { t: 'Explore the menu', p: 'Dishes by category with prices and veg marks, and only what the kitchen has tonight.', v: <PhoneShot name="ph-categories" />, label: 'The guest’s menu: categories, then sandwiches with their prices, ratings and veg marks' },
  { t: 'Place the order', p: 'The guest sends the order with a note. It arrives in the kitchen with the table number.', v: <PhoneShot name="ph-order" />, label: 'The guest’s order: three dishes with their prices and quantities' },
  { t: 'Pay for the order by phone', p: 'UPI, card or at the counter, and the bill can be split between the guests at the table.', v: <Screen name="pay" sizes="300px" />, fit: 300, label: 'Checkout: a coupon code field, service charge and tax, the total of ₹260, the payment method and Place Order' },
  { t: 'Track the order', p: 'The guest sees when the kitchen starts and how long is left, without waving for a waiter.', v: <PhoneShot name="ph-preparing" />, label: 'Order tracking: 5 minutes left while the kitchen prepares the order' },
  { t: 'Serve the order and enjoy', p: 'Staff mark the order served. Once it is paid, the table shows as free for the next guests.', v: <PhoneShot name="ph-served" />, label: 'Order served: the e-receipt to download, the dishes and the bill total' },
];

export default function HowItWorks() {
  const stepsRef = useRef(null);
  useStepsScroll(stepsRef);
  return (
    <Page current="ordering">
      {/* hero: collage (the product cut by its frame, one result card that loops) */}
      <section className="hero hero--collage hero--text-mid" data-enter aria-labelledby="hero-h">
        <div className="wrap"><div className="hero-text grid hero__grid">
          <div className="hero__text span-5">
            <h1 id="hero-h">How QR ordering works at your tables</h1>
            <p className="hero__lead">A guest goes from sitting down to a paid bill in 6 steps, all on their own phone. Then sign up your restaurant, or write to us with the form at the end of this page.</p>
            <div className="btn-row">
              <a className="btn btn--primary" href={SIGNUP_HREF}>{MAIN_ACTION}</a>
              <a className="btn btn--secondary" href="#steps">See the six steps</a>
            </div>
          </div>
          <div className="hero__art span-6 start-7">
            <div className="ly-piece ly-piece--main">
              <Screen alt="MyBawarchi's order management screen with each table's order, and the guest's phone showing their order being prepared, 5 minutes left" name="orders" eager sizes="(max-width: 1023px) 92vw, 760px" />
            </div>
            <div className="ly-piece ly-piece--note ly-piece--phone">
              <PhoneShot name="ph-preparing" className="bw-phone--fluid" sizes="200px" alt="The guest's phone: their order being prepared, 5 minutes left" />
            </div>
          </div>
        </div></div>
      </section>

      {/* steps: all six in one row; scrolling down slides the row left, revealing them in order
          (useStepsScroll, GSAP). A phone stacks them as a timeline. */}
      <section ref={stepsRef} className="section steps--row" id="steps" aria-labelledby="steps-h">
        <div className="wrap">
          <div className="steps__head">
            <h2 id="steps-h">From table QR to paid bill in 6 steps</h2>
            <div className="steps__progress" aria-hidden="true"><span className="steps__bar" /></div>
          </div>
          <div className="panel steps__phone">
            <div className="stage stage--fade-b"><div className="at-rise" style={{ '--ax': 'max(16px, 50% - 135px)', '--ay': '24px', '--ay-sm': '24px' }}><PhoneShot alt="The guest's phone: the main menu, where the six steps start" name="ph-menu" /></div></div>
          </div>
          <div className="steps__viewport">
            <div className="steps__track">
              {STEPS.map((s, i) => <Step key={s.t} n={i + 1} {...s} />)}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us: the form on the dark band, with the dealt iris-opens moment */}
      <ContactForm id="signup" heading="Contact us" page="/how-it-works" moment />
    </Page>
  );
}

function Step({ n, t, p, v, fit = 270, label }) {
  return (
    <article className="card card--row card--open steps__card m-nolift">
      <span className="step-num">{n}</span>
      <h3>{t}</h3>
      <p>{p}</p>
      <div className="panel">
        <div className="stage stage--fade-b"><div className="at-rise fit" style={{ '--fit-max': fit + 'px', '--ax': `max(24px, 50% - ${fit / 2}px)`, '--ay': '28px', '--ay-sm': '16px' }}>{cloneElement(v, { alt: label })}</div></div>
      </div>
    </article>
  );
}

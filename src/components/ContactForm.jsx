import { API_URL, CONTACT_EMAIL, CONTACT_MAILTO, SIGNUP_HREF } from '../data/site.js';
import { PlanPrice, PlanName } from './Plan.jsx';

// The Contact Us block: what to expect on the left, the form on the right.
// The kit's form script checks the fields and posts them to the API; each
// message lands in the master admin's Messages page.
export default function ContactForm({ id = 'contact-form', heading = 'Contact us', headingLevel = 'h2', page, moment = false }) {
  const H = headingLevel;
  const f = (name) => `${id}-${name}`;
  return (
    <section
      className="section ground-inverse contact"
      id={id}
      aria-labelledby={f('h')}
      {...(moment ? { 'data-moment': 'iris-opens', 'data-moment-opts': '{"from": "base"}' } : {})}
    >
      <div className="wrap">
        <div className="grid">
          <div className="span-5 stack-5">
            <H id={f('h')}>{heading}</H>
            <p className="t-lead">Questions about MyBawarchi, help with your account, or want us to set up your restaurant? Write to us. We reply within one working day.</p>
            <ul className="plain-facts">
              <li><a className="link" href={SIGNUP_HREF}>Create your account yourself now</a></li>
              <li><PlanName />, <PlanPrice /></li>
              <li>Email <a className="link" href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a></li>
            </ul>
          </div>
          <div className="span-6 start-7 signup-panel">
            <form
              className="form"
              data-endpoint={`${API_URL}/contact`}
              data-sent="Thanks, your message is in. We reply within one working day."
              data-failed="Not sent. Check your connection and try again, or email us."
              noValidate
            >
              <div className="field"><label htmlFor={f('name')}>Your name</label>
                <input id={f('name')} name="name" type="text" autoComplete="name" required minLength={2} aria-describedby={f('name-err')} />
                <p className="field__error" id={f('name-err')} hidden>Write your name.</p></div>
              <div className="field"><label htmlFor={f('email')}>Email</label>
                <input id={f('email')} name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby={f('email-err')} />
                <p className="field__error" id={f('email-err')} hidden>Write an email address with an @, like name@example.com.</p></div>
              <div className="field"><label htmlFor={f('phone')}>Phone (optional)</label>
                <input id={f('phone')} name="phone" type="tel" autoComplete="tel" inputMode="tel" pattern="[+0-9][0-9 \-]{6,18}" aria-describedby={f('phone-err')} />
                <p className="field__error" id={f('phone-err')} hidden>Write a phone number with digits only, like 98765 43210.</p></div>
              <div className="field"><label htmlFor={f('rest')}>Restaurant name (optional)</label>
                <input id={f('rest')} name="restaurant" type="text" autoComplete="organization" /></div>
              <div className="field"><label htmlFor={f('topic')}>What is it about?</label>
                <select id={f('topic')} name="topic" defaultValue="signup">
                  <option value="signup">Setting up my restaurant</option>
                  <option value="support">Help with my account</option>
                  <option value="billing">Plan or payment</option>
                  <option value="other">Something else</option>
                </select></div>
              <div className="field"><label htmlFor={f('city')}>City (optional)</label>
                <input id={f('city')} name="location" type="text" autoComplete="address-level2" /></div>
              <div className="field contact__message"><label htmlFor={f('msg')}>Message</label>
                <textarea id={f('msg')} name="message" rows={4} maxLength={3000} required aria-describedby={f('msg-err')} />
                <p className="field__error" id={f('msg-err')} hidden>Write a few words so we know how to help.</p></div>
              {/* Hidden from people; bots that fill it are ignored. */}
              <div className="contact__trap" aria-hidden="true">
                <label htmlFor={f('website')}>Website</label>
                <input id={f('website')} name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <input type="hidden" name="page" value={page} />
              <div className="btn-row"><button className="btn btn--primary" type="submit">Send message</button></div>
              <p className="form__status" role="status" data-form-status></p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Page } from '../components/Shell.jsx';
import ContactForm from '../components/ContactForm.jsx';

export default function Contact() {
  return (
    <Page current="contact">
      <ContactForm id="contact-form" heading="Contact us" headingLevel="h1" page="/contact" />
    </Page>
  );
}

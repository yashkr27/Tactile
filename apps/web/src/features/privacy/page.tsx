import { Section } from '../../components/site';
import { email } from '../../components/company';
import Link from 'next/link';
export default function Privacy() {
  return (
    <Section>
      <div className="slim">
        <h1>Privacy notice</h1>
        <h2>When you contact us</h2>
        <p>
          The form prepares an email on your device with your contact details, selected products or
          services and message. You decide whether to send it. Tactile receives your details when
          you send the email and uses them to respond to your enquiry.
        </p>
        <p>
          Copy enquiry puts the text on your clipboard if your browser allows it. Avoid sharing
          passwords, payment details or other sensitive information.
        </p>
        <h2>Browser storage</h2>
        <p>
          The website does not save form responses to its catalogue or browser storage. Your email
          app may save drafts and sent messages. The catalogue can store local content changes in
          your browser, and search terms can remain in the current history entry.
        </p>
        <h2>Questions</h2>
        <p>
          For questions about your information, email <a href={'mailto:' + email}>{email}</a>.
        </p>
        <Link href="/contact">← Contact Tactile</Link>
      </div>
    </Section>
  );
}

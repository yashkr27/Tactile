import { Section } from '../../components/site';
import Link from 'next/link';
export default function Privacy() {
  return (
    <Section>
      <div className="slim">
        <h1>Privacy notice</h1>
        <p>
          The contact form prepares a draft on your device. It does not submit your details to a
          server. Choose Open email app to review the draft, or Copy enquiry to place the text on
          your clipboard.
        </p>
        <h2>When you email us</h2>
        <p>
          Sending the email shares your name, contact information and message with Tactile so our
          team can respond. Include only the details needed for your enquiry. Please leave out
          passwords and payment information.
        </p>
        <h2>On your device</h2>
        <p>
          Your email app may save drafts and sent messages. If you use a shared device, clear copied
          details from the clipboard and close your email account when finished. The site does not
          save form entries in browser storage.
        </p>
        <h2>Questions about your information</h2>
        <p>
          Contact <a href="mailto:info@tactilesoftware.in">info@tactilesoftware.in</a> to ask about
          information you have shared with us.
        </p>
        <Link href="/contact">← Contact Tactile</Link>
      </div>
    </Section>
  );
}

import { Section } from '../../components/site';
import Link from 'next/link';
export default function Privacy() {
  return (
    <Section>
      <div className="slim">
        <div className="ey">Demo notice</div>
        <h1>Privacy notice</h1>
        <p>This demonstration does not send enquiries. Please use sample details only.</p>
        <h3>Contact details</h3>
        <p>
          The form uses your sample name, email and message to demonstrate a quote request. These
          fields are discarded when you leave the form.
        </p>
        <h3>Browser storage</h3>
        <p>
          Sample catalogue edits remain in this browser. The staff persona lasts for the tab
          session. Use Reset demo in the staff workspace to clear sample changes.
        </p>
        <h3>Questions</h3>
        <p>info@tactilesoftware.in</p>
        <Link href="/contact">← Contact Tactile</Link>
      </div>
    </Section>
  );
}

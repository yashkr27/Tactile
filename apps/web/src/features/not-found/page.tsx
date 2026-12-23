import { Section } from '../../components/site';
import Link from 'next/link';
export default function Missing() {
  return (
    <Section tone="hero">
      <div className="ey">Error 404</div>
      <h1>We couldn’t find that page.</h1>
      <p>Try one of these destinations.</p>
      <div className="row">
        <Link className="btn" href="/">
          Home
        </Link>
        <Link href="/products">Products</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </Section>
  );
}

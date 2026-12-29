import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="wrap section">
      <h1>Page not found</h1>
      <p>This page does not exist. It may have been moved.</p>
      <p><Link href="/" className="btn">Go to the home page</Link></p>
    </section>
  );
}

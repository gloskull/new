import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="section container">
      <h1>404 — Page Not Found</h1>
      <p>Looks like this page has moved or does not exist.</p>
      <div className="btn-row">
        <Link className="btn btn-primary" href="/">Go Home</Link>
        <Link className="btn btn-ghost" href="/download">Download HEQA</Link>
      </div>
    </main>
  );
}

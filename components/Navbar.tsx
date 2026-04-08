import Link from 'next/link';
import { navLinks } from '@/lib/site';

export function Navbar() {
  return (
    <header className="site-header">
      <nav className="container nav-shell" aria-label="Main Navigation">
        <Link href="/" className="brand">HEQA Solutions</Link>
        <div className="nav-links">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

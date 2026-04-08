import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'HEQA Solutions — Ace Your Exams',
    template: '%s | HEQA Solutions'
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    title: 'HEQA Solutions — Ace Your Exams',
    description: siteConfig.description,
    url: siteConfig.url,
    images: ['/og-image.jpg']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HEQA Solutions — Ace Your Exams',
    description: siteConfig.description,
    images: ['/og-image.jpg']
  }
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'HEQA Solutions',
  url: siteConfig.url,
  logo: `${siteConfig.url}/favicon.svg`,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    email: siteConfig.contactEmail
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

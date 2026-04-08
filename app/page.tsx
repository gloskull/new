import Link from 'next/link';
import { Section } from '@/components/Section';
import { homeStats } from '@/lib/site';

const faqItems = [
  {
    q: 'Is HEQA Solutions free?',
    a: 'Yes. HEQA includes a generous free plan with ads. Premium unlocks no ads, offline downloads, and full analytics.'
  },
  {
    q: 'What exams are covered?',
    a: 'HEQA covers HND, GCE A-Level, and GCE O-Level with thousands of past questions and papers.'
  },
  {
    q: 'Does it work offline?',
    a: 'Yes for premium members. You can download question packs and study without internet.'
  },
  {
    q: 'How do I pay for premium?',
    a: 'Premium can be paid via MTN Mobile Money and Orange Money.'
  }
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a
    }
  }))
};

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'HEQA Solutions',
  operatingSystem: 'Android, iOS',
  applicationCategory: 'EducationalApplication',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'XAF'
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '500'
  },
  description:
    'The #1 exam prep app for Cameroon students. 50,000+ past questions for HND, GCE A-Level, and O-Level.'
};

export default function HomePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>Ace Your Exams with 50,000+ Past Questions</h1>
            <p>
              The #1 exam prep app for Cameroon students. HND, GCE A-Level, and GCE O-Level past papers,
              solutions, and practice in your pocket.
            </p>
            <div className="btn-row">
              <Link href="/download" className="btn btn-primary">Download for Android</Link>
              <Link href="/download" className="btn btn-secondary">Download for iOS</Link>
            </div>
            <p>★ 4.8 rating · 1,000+ active students · Works offline</p>
          </div>
          <div className="mockup">
            <h3>Dual Device Mockup Placeholder</h3>
            <p>Drop `hero-mockup.webp` here after app screenshots are finalized.</p>
          </div>
        </div>
      </section>

      <Section title="Why students trust HEQA" subtitle="Real outcomes from real student usage data." light>
        <div className="card-grid stats">
          {homeStats.map((stat) => (
            <article className="card" key={stat}><strong>{stat}</strong></article>
          ))}
        </div>
      </Section>

      <Section title="Problem → Solution" subtitle="We built HEQA around the real pain points students face.">
        <div className="split">
          <article className="card">
            <h3>Common problems</h3>
            <ul>
              <li>Past papers are scattered and hard to find.</li>
              <li>Most resources have no clear solutions.</li>
              <li>Many prep tools are expensive or data-heavy.</li>
              <li>No structured analytics for revision progress.</li>
            </ul>
          </article>
          <article className="card">
            <h3>HEQA solution</h3>
            <ul>
              <li>Centralized library of HND and GCE materials.</li>
              <li>Question-level explanations and feedback.</li>
              <li>Offline mode for premium learners.</li>
              <li>Personal analytics dashboard for weekly tracking.</li>
            </ul>
          </article>
        </div>
      </Section>

      <Section title="Feature highlights" subtitle="Everything needed to pass with confidence." light>
        <div className="card-grid">
          {[
            'Past Papers Library',
            'Practice Mode with Explanations',
            'Offline Study (Premium)',
            'Analytics & Progress Tracking',
            'Support Chat',
            'Multi-Language (EN/FR)'
          ].map((feature) => (
            <article className="card" key={feature}><h3>{feature}</h3></article>
          ))}
        </div>
      </Section>

      <Section title="How it works" subtitle="From install to exam readiness in 3 simple steps.">
        <div className="card-grid">
          <article className="card"><h3>1. Download</h3><p>Install HEQA from Play Store or App Store.</p></article>
          <article className="card"><h3>2. Pick specialty</h3><p>Select department, subject, and exam type.</p></article>
          <article className="card"><h3>3. Practice daily</h3><p>Attempt timed questions and review explanations.</p></article>
        </div>
      </Section>

      <Section title="Pricing snapshot" subtitle="Start free, upgrade when you need advanced features." light>
        <table className="table" aria-label="Pricing comparison">
          <thead>
            <tr><th>Feature</th><th>Free</th><th>Premium</th></tr>
          </thead>
          <tbody>
            <tr><td>Past papers</td><td>✅ With ads</td><td>✅ No ads</td></tr>
            <tr><td>Practice mode</td><td>✅ With ads</td><td>✅ No ads</td></tr>
            <tr><td>Solutions</td><td>✅ Limited</td><td>✅ Unlimited</td></tr>
            <tr><td>Offline downloads</td><td>❌</td><td>✅ Unlimited</td></tr>
            <tr><td>Analytics dashboard</td><td>❌</td><td>✅ Full</td></tr>
          </tbody>
        </table>
        <div className="btn-row"><Link href="/pricing" className="btn btn-primary">View full pricing</Link></div>
      </Section>

      <Section title="Frequently asked questions" subtitle="Answers students ask before downloading.">
        <div className="faq">
          {faqItems.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section title="Ready to ace your exams?" dark>
        <p>Get HEQA and start practicing immediately.</p>
        <div className="btn-row">
          <Link href="/download" className="btn btn-primary">Google Play</Link>
          <Link href="/download" className="btn btn-secondary">App Store</Link>
        </div>
      </Section>
    </main>
  );
}

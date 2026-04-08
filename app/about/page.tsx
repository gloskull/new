import { Section } from '@/components/Section';

export default function AboutPage() {
  return (
    <main>
      <Section title="About HEQA Solutions" subtitle="Making quality exam preparation accessible to every student in Cameroon.">
        <div className="card-grid">
          <article className="card">
            <h3>Our Story</h3>
            <p>HEQA started from a simple problem: students spent too much time searching for scattered past papers.</p>
          </article>
          <article className="card">
            <h3>Mission</h3>
            <p>Deliver trusted, affordable, and practical exam preparation for HND and GCE candidates.</p>
          </article>
          <article className="card">
            <h3>Vision</h3>
            <p>Expand from Cameroon into West Africa with broader exam coverage and multilingual learning support.</p>
          </article>
        </div>
      </Section>
    </main>
  );
}

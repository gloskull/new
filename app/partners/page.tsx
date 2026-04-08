import { Section } from '@/components/Section';

export default function PartnersPage() {
  return (
    <main>
      <Section title="Partner With HEQA" subtitle="We collaborate with institutions, educators, and sponsors to expand exam access.">
        <div className="card-grid">
          <article className="card"><h3>🏫 Schools & Polytechnics</h3><p>Bulk premium licenses and student analytics dashboard.</p></article>
          <article className="card"><h3>📚 Coaching Centers</h3><p>Co-branded content packs and referral commissions.</p></article>
          <article className="card"><h3>🏢 Corporate Sponsors</h3><p>Sponsor premium access for underprivileged students.</p></article>
          <article className="card"><h3>📱 Content Partners</h3><p>Contribute exam content with attribution and revenue share.</p></article>
        </div>
      </Section>

      <Section title="Partnership workflow" light>
        <ol>
          <li>Submit your institution profile and goals.</li>
          <li>HEQA team schedules discovery within 24 hours.</li>
          <li>Launch pilot with measurable student outcomes.</li>
        </ol>
      </Section>
    </main>
  );
}

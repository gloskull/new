import { Section } from '@/components/Section';
import { siteConfig } from '@/lib/site';

export default function ContactPage() {
  return (
    <main>
      <Section title="Contact HEQA" subtitle="General support, partnerships, and verification escalation.">
        <p>Email: <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a></p>
        <div className="notice">
          <strong>Verification complaint:</strong> If you uploaded all documents and passed live verification but remain unverified,
          send your account email, verification date, and reference ID for escalation.
        </div>
        <div className="card" style={{ marginTop: '1rem' }}>
          <h3>Support form fields</h3>
          <ul>
            <li>Full name</li>
            <li>Email</li>
            <li>Topic (Support / Verification / Partnership)</li>
            <li>Message</li>
          </ul>
        </div>
      </Section>
    </main>
  );
}

import { Section } from '@/components/Section';

export default function PrivacyPage() {
  return (
    <main>
      <Section title="Privacy Policy" subtitle="Updated April 8, 2026.">
        <ul>
          <li>We collect account details, usage analytics, and support interactions.</li>
          <li>We use this data for app functionality, improvements, and customer support.</li>
          <li>We do not sell personal data.</li>
          <li>Third-party processors may include Firebase, AdMob, and payment providers.</li>
          <li>Users may request data export or deletion.</li>
        </ul>
      </Section>
    </main>
  );
}

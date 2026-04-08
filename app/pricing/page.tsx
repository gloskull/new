import { Section } from '@/components/Section';

export default function PricingPage() {
  return (
    <main>
      <Section title="Pricing" subtitle="Flexible pricing for every student.">
        <table className="table">
          <thead>
            <tr><th>Feature</th><th>Free</th><th>Premium</th></tr>
          </thead>
          <tbody>
            <tr><td>Past papers</td><td>✅ (with ads)</td><td>✅ no ads</td></tr>
            <tr><td>Practice mode</td><td>✅ (with ads)</td><td>✅ no ads</td></tr>
            <tr><td>Solutions</td><td>✅ limited</td><td>✅ unlimited</td></tr>
            <tr><td>Offline downloads</td><td>❌</td><td>✅ unlimited</td></tr>
            <tr><td>Analytics</td><td>❌</td><td>✅ full</td></tr>
            <tr><td>Priority support</td><td>❌</td><td>✅</td></tr>
          </tbody>
        </table>
        <p><strong>Monthly:</strong> 2,000 FCFA / month</p>
        <p><strong>Yearly:</strong> 15,000 FCFA / year (save 37%)</p>
        <p>Payments: MTN Mobile Money and Orange Money.</p>
      </Section>
    </main>
  );
}

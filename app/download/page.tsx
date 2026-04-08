import { Section } from '@/components/Section';

export default function DownloadPage() {
  return (
    <main>
      <Section title="Download HEQA" subtitle="One link for Android and iOS.">
        <div className="card-grid">
          <article className="card">
            <h3>Android</h3>
            <p>Recommended for most users in Cameroon.</p>
            <p><strong>Minimum:</strong> Android 8+</p>
          </article>
          <article className="card">
            <h3>iOS</h3>
            <p>For iPhone and iPad learners.</p>
            <p><strong>Minimum:</strong> iOS 15+</p>
          </article>
          <article className="card">
            <h3>Smart QR Download</h3>
            <p>Add your onelink.to QR code here for auto OS routing.</p>
            <p><strong>Size:</strong> ~30 MB</p>
          </article>
        </div>
      </Section>
    </main>
  );
}

import Link from 'next/link';
import { Section } from '@/components/Section';
import { blogPosts } from '@/lib/blog';

export default function BlogPage() {
  return (
    <main>
      <Section title="HEQA Blog" subtitle="SEO content hub for HND and GCE success.">
        <div className="card-grid">
          {blogPosts.map((post) => (
            <article className="card" key={post.slug}>
              <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
              <p>{post.description}</p>
              <p><strong>Keywords:</strong> {post.keywords.join(', ')}</p>
              <Link className="btn btn-ghost" href={`/blog/${post.slug}`}>Read article</Link>
            </article>
          ))}
        </div>
      </Section>
    </main>
  );
}

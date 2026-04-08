import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPostBySlug, blogPosts } from '@/lib/blog';
import { siteConfig } from '@/lib/site';

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: {
      canonical: `/blog/${post.slug}`
    }
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    author: {
      '@type': 'Organization',
      name: 'HEQA Solutions'
    },
    publisher: {
      '@type': 'Organization',
      name: 'HEQA Solutions'
    },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`
  };

  return (
    <main className="section container">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <h1>{post.title}</h1>
      <p>{post.description}</p>
      {post.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          <p>{section.body}</p>
        </section>
      ))}

      <div className="card" style={{ marginTop: '1rem' }}>
        <h3>Download HEQA to practice this strategy</h3>
        <div className="btn-row">
          <Link href="/download" className="btn btn-primary">Download HEQA</Link>
          <Link href="/features" className="btn btn-ghost">See features</Link>
        </div>
      </div>
    </main>
  );
}

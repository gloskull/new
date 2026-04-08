import type { MetadataRoute } from 'next';
import { blogPosts } from '@/lib/blog';

const baseRoutes = ['', '/features', '/download', '/pricing', '/about', '/contact', '/partners', '/privacy', '/terms', '/blog'];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = baseRoutes.map((route) => ({
    url: `https://heqasolutions.com${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' as const : 'monthly' as const,
    priority: route === '' ? 1 : 0.8
  }));

  const blogEntries = blogPosts.map((post) => ({
    url: `https://heqasolutions.com/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7
  }));

  return [...staticEntries, ...blogEntries];
}

# HEQA Solutions Website

Full marketing website scaffold for `heqasolutions.com` built with Next.js App Router and static-export friendly architecture.

## Included

- Complete route map: home, features, download, pricing, about, contact, partners, privacy, terms, blog index + 5 SEO post routes, and custom 404.
- SEO foundations: metadata, Open Graph, Twitter cards, structured data (`Organization`, `SoftwareApplication`, `FAQPage`, `Article`), robots, and sitemap.
- Google verification/compliance files: `ads.txt`, `app-ads.txt`, `.well-known/assetlinks.json`, `.well-known/apple-app-site-association`.
- Manifest + favicon placeholders for PWA/share readiness.

## Local development

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
```

Configured with `output: "export"` for static hosting compatibility.

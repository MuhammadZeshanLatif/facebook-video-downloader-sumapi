/**
 * Prerender script: generates static HTML shells for each route.
 * AI crawlers (no JS) read this HTML. Browsers load React and hydrate.
 * Run: node scripts/prerender.js
 */

import { writeFileSync, mkdirSync, readFileSync, unlinkSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { BLOG_POSTS } from '../src/data/blogPostsList.js';


const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const DIST = resolve(ROOT, 'dist');
const builtIndex = readFileSync(resolve(DIST, 'index.html'), 'utf8');
const ssrBundle = resolve(DIST, '.ssr-entry.mjs');
await build({ entryPoints: [resolve(__dirname, 'ssr-entry.jsx')], outfile: ssrBundle, bundle: true, platform: 'node', format: 'esm', external: ['react', 'react-dom', 'react-dom/server'] });
const { renderRoute } = await import(`file://${ssrBundle.replaceAll('\\', '/')}`);
const assets = [...builtIndex.matchAll(/<(?:script|link)\b[^>]*(?:\/assets\/)[^>]*>(?:<\/script>)?/g)].map((match) => match[0]).join('\n  ');
if (!assets.includes('/assets/') || !assets.includes('<script')) {
  throw new Error('Build the Vite app before generating route HTML.');
}

function withApp(html, route) {
  const { html: appHtml, seo } = renderRoute(route);
  if (seo && route !== '/' && !route.startsWith('/es/')) {
    const schema = (seo.jsonLd || []).map((block) => `<script type="application/ld+json" data-seo-jsonld="prerendered">${JSON.stringify(block.data)}</script>`).join('\n  ');
    const head = htmlHead({
      title: seo.title,
      description: seo.description,
      keywords: seo.keywords,
      canonical: `${SITE_ORIGIN}${route}`,
      ogType: seo.type,
      ogImage: seo.ogImage,
      articleDate: seo.articlePublishedTime,
      schema,
    }).replace('content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"', `content="${seo.robots || 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'}"`);
    html = html.replace(/<!DOCTYPE html>[\s\S]*?<body>/i, `${head}\n<body>`);
  } else {
    html = html.replaceAll('<script type="application/ld+json">', '<script type="application/ld+json" data-seo-jsonld="prerendered">');
  }
  return (html.includes('/assets/') ? html : html.replace('</head>', `  ${assets}\n</head>`))
    .replace(/<body>[\s\S]*<\/body>/, `<body>\n<div id="root">${appHtml}</div>\n</body>`);
}


const SITE_ORIGIN = 'https://fbvideodownloaders.com';
const SITE_NAME = 'FB Video Guides';

function htmlHead({ title, description, keywords, canonical, ogType, ogImage, articleDate, articleCategory, schema }) {
  const imageUrl = ogImage && ogImage.startsWith('http') ? ogImage : `${SITE_ORIGIN}${ogImage || '/images/og-image.png'}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TC6XTKSP"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
  </script>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="author" content="${SITE_NAME}" />
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
  <meta name="theme-color" content="#2563EB" />

  <title>${title}</title>
  <meta name="description" content="${description}" />
  ${keywords ? `<meta name="keywords" content="${keywords}" />` : ''}

  <link rel="canonical" href="${canonical}" />
  <link rel="icon" type="image/png" href="/favicon.png" />
  <link rel="apple-touch-icon" href="/favicon.png" />

  <meta property="og:type" content="${ogType || 'website'}" />
  <meta property="og:site_name" content="${SITE_NAME}" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${imageUrl}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  ${articleDate ? `<meta property="article:published_time" content="${articleDate}" />` : ''}
  ${articleCategory ? `<meta property="article:section" content="${articleCategory}" />` : ''}

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image" content="${imageUrl}" />

  ${schema}

  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js" defer></script>
</head>`;
}

let count = 0;
const routes = [
  ...BLOG_POSTS.map((post) => `blog/${post.slug}`),
  'blog',
  'user-guide',
  'about',
  'contact',
  'privacy-policy',
  'terms-conditions',
  'disclaimer',
];

for (const path of routes) {
  const dir = resolve(DIST, path);
  mkdirSync(dir, { recursive: true });
  const head = htmlHead({ title: SITE_NAME, description: '', canonical: `${SITE_ORIGIN}/${path}`, schema: '' });
  writeFileSync(resolve(dir, 'index.html'), withApp(`${head}\n<body></body></html>`, `/${path}`), 'utf8');
  console.log(`Generated: /${path}/index.html`);
  count++;
}

writeFileSync(resolve(DIST, 'index.html'), withApp(builtIndex, '/'), 'utf8');
unlinkSync(ssrBundle);

console.log(`\nDone! Generated ${count + 1} route HTML files in dist/`);

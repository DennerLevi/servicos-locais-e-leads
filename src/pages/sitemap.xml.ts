import { siteConfig } from '@/config/site';

const pages = [
  { path: '/', priority: '1.0' },
  { path: '/servicos', priority: '0.9' },
  { path: '/empresa', priority: '0.7' },
  { path: '/areas', priority: '0.7' },
  { path: '/faq', priority: '0.6' },
  { path: '/contato', priority: '0.8' },
  { path: '/privacidade', priority: '0.3' },
];

const servicePages = siteConfig.services.map((s) => ({
  path: `/servicos/${s.slug}`,
  priority: '0.8',
}));

const allPages = [...pages, ...servicePages];
const isNoindex = siteConfig.mode === 'demo';
const baseUrl = siteConfig.seo.canonicalUrl.replace(/\/$/, '');

function buildSitemap(): string {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  if (isNoindex) {
    xml += `  <url><loc>${baseUrl}/</loc><priority>0.5</priority></url>\n`;
  } else {
    for (const p of allPages) {
      const loc = `${baseUrl}${p.path}`;
      xml += `  <url>\n    <loc>${loc}</loc>\n    <priority>${p.priority}</priority>\n  </url>\n`;
    }
  }

  xml += '</urlset>';
  return xml;
}

export async function GET() {
  return new Response(buildSitemap(), {
    headers: { 'Content-Type': 'application/xml' },
  });
}
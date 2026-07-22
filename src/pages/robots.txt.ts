import { siteConfig } from '@/config/site';

export async function GET() {
  const body =
    siteConfig.mode === 'demo'
      ? 'User-agent: *\nDisallow: /'
      : `User-agent: *\nAllow: /\nSitemap: ${siteConfig.seo.canonicalUrl}/sitemap.xml`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain' },
  });
}
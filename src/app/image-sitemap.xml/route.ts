import centerCardImages from '@/data/center-card-images.json'

export const dynamic = 'force-static'

const SITE = 'https://lawfirmrohandlee.com'

export function GET() {
  const urls = centerCardImages.map(center => `  <url>
    <loc>${SITE}${center.path}</loc>
    <lastmod>${center.updatedAt}</lastmod>
${center.cards.map(card=>`    <image:image><image:loc>${SITE}/renewal/assets/center-cards/${card.file}</image:loc></image:image>`).join('\n')}
  </url>`).join('\n')
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600, s-maxage=3600' } })
}

import centerCardImages from '@/data/center-card-images.json'

export const dynamic = 'force-static'

const SITE = 'https://lawfirmrohandlee.com'

export function GET() {
  if(process.env.VERCEL_ENV==='production' && process.env.ROHANDLEE_MULTISITE_RELEASE==='1'){
    // Only list images that are actually shown on the current canonical hub.
    const assets = [
      'partners-cutout.png','press/woman-chosun-duo.webp','portraits/lee-yurim.webp',
      'portraits/roh-chaeeun.webp','portraits/kim-jueun.webp','legaltech/sincerity-weight.webp','office/lounge.webp',
    ]
    const images=assets.map(file=>`<image:image><image:loc>${SITE}/renewal/assets/${file}</image:loc></image:image>`).join('')
    const xml=`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"><url><loc>${SITE}/</loc>${images}</url></urlset>`
    return new Response(xml,{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public, max-age=3600, s-maxage=3600'}})
  }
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

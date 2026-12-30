import sitemap from '../sitemap'
import centerCardImages from '@/data/center-card-images.json'

const SITE = 'https://lawfirmrohandlee.com'

// 예약 공개 글이 반영되도록 1시간마다 다시 만든다.
export const revalidate = 3600

// /sitemap.xml 응답은 sitemap.ts 한 곳에서 관리하는 목록을 그대로 렌더링한다.
export async function GET() {
  const entries = await sitemap()

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries
  .map((e) => {
    const lastmod = e.lastModified
      ? new Date(e.lastModified).toISOString().split('T')[0]
      : new Date().toISOString().split('T')[0]
    const images = centerCardImages.find(c => SITE + c.path === e.url)?.cards || []
    const imageUrls = Array.from(new Set([...images.map(c => `${SITE}/renewal/assets/center-cards/${c.file}`), ...(e.images || [])]))
    const imageXml = imageUrls.map(url => `\n    <image:image><image:loc>${url}</image:loc></image:image>`).join('')
    return `  <url>
    <loc>${e.url}</loc>
    <lastmod>${lastmod}</lastmod>${e.changeFrequency ? `\n    <changefreq>${e.changeFrequency}</changefreq>` : ''}${
      e.priority !== undefined ? `\n    <priority>${e.priority.toFixed(1)}</priority>` : ''
    }
    ${imageXml}
  </url>`
  })
  .join('\n')}
</urlset>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}

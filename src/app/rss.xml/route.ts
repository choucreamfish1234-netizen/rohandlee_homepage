import { archiveOnly, centerMoves } from '@/lib/retired-centers.mjs'
import { supabaseAdmin } from '@/lib/supabase-admin'

const base = 'https://lawfirmrohandlee.com'
const title = '법률사무소 로앤이 법률정보'
export const revalidate = 3600

function clean(value: unknown) {
  return String(value ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '')
}
function xml(value: unknown) {
  return clean(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]!))
}
function safeImage(value: unknown) {
  if (typeof value !== 'string' || !value) return ''
  try {
    const url = new URL(value, base)
    return url.protocol === 'https:' ? url.href : ''
  } catch { return '' }
}
// Public Markdown is represented as escaped paragraphs, not executable unsanitized HTML.
function articleHtml(text: unknown, image: unknown, postTitle: unknown) {
  const src = safeImage(image)
  const blocks = clean(text).split(/\n\s*\n/).filter(Boolean).map(block => {
    const heading = block.match(/^#{1,6}\s+([^\n]+)$/)
    if (heading) return '<h3>' + xml(heading[1]) + '</h3>'
    return '<p>' + xml(block).replace(/\n/g, '<br/>') + '</p>'
  }).join('')
  return (src ? '<p><img src="' + xml(src) + '" alt="' + xml(postTitle) + '"/></p>' : '') + blocks
}
function cdata(value: string) {
  return '<![CDATA[' + clean(value).replace(/]]>/g, ']]]]><![CDATA[>') + ']]>'
}
export async function GET() {
  const {data, error} = await supabaseAdmin.from('blog_posts')
    .select('slug,title,excerpt,content,category,thumbnail_url,published_at,updated_at')
    .eq('status','published').lte('published_at',new Date().toISOString())
    .order('published_at',{ascending:false}).limit(20)
  if (error || !data?.length) {
    return new Response('Public feed temporarily unavailable', {status:503,headers:{'Cache-Control':'no-store'}})
  }
  const items = data.filter(p => p.slug && !archiveOnly.has("/blog/"+p.slug) && !centerMoves.has("/blog/"+p.slug) && p.title && p.published_at && !Number.isNaN(Date.parse(p.published_at))).map(p => {
    const url = base + '/blog/' + encodeURIComponent(p.slug)
    const description = p.excerpt || clean(p.content).slice(0,200)
    return '<item><title>' + xml(p.title) + '</title><link>' + xml(url) + '</link><guid isPermaLink="true">' + xml(url) + '</guid><pubDate>' + new Date(p.published_at).toUTCString() + '</pubDate><category>' + xml(p.category) + '</category><description>' + xml(description) + '</description><content:encoded>' + cdata(articleHtml(p.content,p.thumbnail_url,p.title)) + '</content:encoded></item>'
  }).join('')
  const rss = '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel><title>' + xml(title) + '</title><link>' + base + '/legal-information</link><description>법률사무소 로앤이의 최신 공개 법률정보</description><language>ko</language><atom:link href="' + base + '/rss.xml" rel="self" type="application/rss+xml"/>' + items + '</channel></rss>'
  return new Response(rss, {headers:{'Content-Type':'application/rss+xml; charset=utf-8','Cache-Control':'public, s-maxage=3600, stale-while-revalidate=600'}})
}

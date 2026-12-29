// RSS is generated from the same final, self-canonical HTML as the site's sitemap.
// Never include a shared bio, mirrored news, another host's item or a preview.
const xml = value => String(value).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '')
  .replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  .replaceAll('"','&quot;').replaceAll("'",'&apos;')

export function feedItem(html, url, clean) {
  const path = new URL(url).pathname
  if (!/^\/(?:legal-information|civil|family|defense|collection|crypto)\//.test(path)) return
  const card = html.match(/<article class="(?:bp-news-detail-card|general-reading)">([\s\S]*?)<\/article>/i)
  if (!card) {
    if (path.startsWith('/legal-information/')) throw Error('Missing public article at ' + url)
    return
  }
  const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/gi)]
    .flatMap(m => { const data = JSON.parse(m[1]); return data['@graph'] || data })
  const article = graph.find(n => n['@type'] === 'Article' && n.url === url)
  if (!article) throw Error('Missing canonical Article for ' + url)
  // Keep the full byline, answer, legal text, source names and FAQ. Drop the
  // repeated navigation and buttons. Only emit escaped text inside simple blocks.
  const content = card[1].replace(/<(?:nav|script|style)\b[^>]*>[\s\S]*?<\/(?:nav|script|style)>/gi, '')
    .replace(/<a class="(?:bp-cta|bp-gentle)"[^>]*>[\s\S]*?<\/a>/gi,'')
  const title = clean(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || article.headline || '')
  const body = content.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/ig, '')
    .split(/<br\s*\/?\s*>|<\/?(?:p|div|h[2-6]|strong|summary|details|ul|li|ol|section)\b[^>]*>/gi)
    .map(clean).filter(Boolean).map(s => '<p>'+xml(s)+'</p>').join('')
  if (!title || body.length < 160 || !html.includes('content="index,follow"')) throw Error('Invalid RSS item at ' + url)
  // Sort by known publication date. No synthetic publication dates for the archive.
  const known = article.datePublished || ''
  const date = /^\d{4}-\d\d-\d\dT.*(?:Z|[+-]\d\d:\d\d)$/.test(known) && Number.isFinite(Date.parse(known))
    ? '<pubDate>'+new Date(known).toUTCString()+'</pubDate>' : ''
  const creator = article.author?.name ? '<dc:creator>'+xml(article.author.name)+'</dc:creator>' : ''
  return {url, known, entry:'<item><title>'+xml(title)+'</title><link>'+xml(url)+'</link><guid isPermaLink="true">'+xml(url)+'</guid>'+date+creator+'<description><![CDATA['+body+']]></description><content:encoded><![CDATA['+body+']]></content:encoded></item>'}
}

export function buildFeed(site, items) {
  const base = 'https://' + site.host
  const urls = new Set(items.map(i=>i.url))
  if (!items.length || urls.size !== items.length || items.some(i => new URL(i.url).origin !== base)) {
    throw Error('Invalid center RSS URL set for ' + base)
  }
  const entries = items.sort((a,b) => b.known.localeCompare(a.known) || a.url.localeCompare(b.url)).map(i=>i.entry).join('\n')
  return '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel><title>'+xml('법률사무소 로앤이 · '+site.label+' 법률정보')+'</title><link>'+base+'/legal-information</link><description>'+xml(site.description)+'</description><language>ko</language><atom:link href="'+base+'/rss.xml" rel="self" type="application/rss+xml"/>'+entries+'</channel></rss>\n'
}

// Insert only the requested public legal guide on the explicit production publication.
import { readFileSync } from 'node:fs'
import { createClient } from '@supabase/supabase-js'
export const rugPullPublicationMessage = "Publish verified rug pull victim guide 2026-12-23"
export async function publishRugPullGuide() {
  if(process.env.VERCEL_ENV!=='production' || process.env.VERCEL_GIT_COMMIT_MESSAGE?.trim()!==rugPullPublicationMessage) return
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.SUPABASE_SERVICE_ROLE_KEY
  if(!url || !key) throw new Error('Guide publication requires the existing database service role')
  const post=JSON.parse(readFileSync('scripts/publications/rug-pull-guide-20261223.json','utf8'))
  if(post.slug!=='rug-pull-victim-first-72-hours-report-complaint' || post.status!=='published') throw new Error('Unexpected public guide manifest')
  const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}})
  const {data:existing,error:preflight}=await db.from('blog_posts').select('slug,title,status,content').eq('slug',post.slug).maybeSingle()
  if(preflight) throw new Error('Guide preflight failed: '+preflight.message)
  if(existing && (existing.status!=='published' || existing.title!==post.title || existing.content!==post.content)) throw new Error('Guide publication stopped because slug is already in use')
  if(!existing){
    const now=new Date().toISOString()
    const {error}=await db.from('blog_posts').insert({...post,published_at:now,created_at:now,updated_at:now})
    if(error) throw new Error('Guide publication failed: '+error.message)
  }
  const {data:confirmed,error:verify}=await db.from('blog_posts').select('slug,title,category,status,published_at').eq('slug',post.slug).maybeSingle()
  if(verify || confirmed?.status!=='published' || confirmed.title!==post.title || confirmed.category!==post.category || !confirmed.published_at) throw new Error('Guide publication could not verify the public record')
  console.log('Rug pull guide publication: verified '+confirmed.slug+' ('+(existing?'existing':'inserted')+')')
}

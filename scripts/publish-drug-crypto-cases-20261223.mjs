// Insert only attorney-confirmed, anonymized public records in this explicit production publication.
import { readFileSync } from 'node:fs'
import { createClient } from '@supabase/supabase-js'
export const publicationMessage = "Publish nine verified drug and crypto cases 2026-12-23"
export async function publishVerifiedCases() {
  if (process.env.VERCEL_ENV !== 'production' || process.env.VERCEL_GIT_COMMIT_MESSAGE?.trim() !== publicationMessage) return
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.SUPABASE_SERVICE_ROLE_KEY
  if(!url || !key) throw new Error('Case publication requires the existing production database service role')
  const rows=JSON.parse(readFileSync('scripts/publications/drug-crypto-cases-20261223.json','utf8'))
  if(rows.length!==9 || new Set(rows.map(r=>r.slug)).size!==9) throw new Error('Unexpected public case publication manifest')
  const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}})
  const slugs=rows.map(r=>r.slug)
  const {data:existing,error:existingError}=await db.from('success_cases').select('slug,published,title').in('slug',slugs)
  if(existingError) throw new Error('Case preflight failed: '+existingError.message)
  // Never overwrite, republish or delete any existing row.
  if((existing||[]).some(r=>!r.published || !rows.some(x=>x.slug===r.slug && x.title===r.title)))
    throw new Error('Case publication stopped because a matching slug is unpublished or differs')
  const missing=rows.filter(r=>!(existing||[]).some(e=>e.slug===r.slug))
  if(missing.length){
    const {data:last,error:orderError}=await db.from('success_cases').select('sort_order').order('sort_order',{ascending:false}).limit(1).maybeSingle()
    if(orderError) throw new Error('Case ordering lookup failed: '+orderError.message)
    const now=new Date().toISOString()
    const {error}=await db.from('success_cases').insert(missing.map((r,i)=>({...r,sort_order:(last?.sort_order ?? -1)+1+i,created_at:now,updated_at:now})))
    if(error) throw new Error('Case publication failed: '+error.message)
  }
  const {data:confirmed,error:verifyError}=await db.from('success_cases').select('slug,published').in('slug',slugs)
  if(verifyError || confirmed?.length!==9 || confirmed.some(r=>!r.published)) throw new Error('Case publication could not verify all nine published rows')
  console.log('Case publication: confirmed '+confirmed.length+' published records; inserted '+missing.length+' new records')
}

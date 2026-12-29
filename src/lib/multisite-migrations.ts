import manifest from '@/data/multisite-release-routes.json'
type Site = keyof typeof manifest
export const domains:Record<Site,string>={hub:'lawfirmrohandlee.com',protect:'rohandlee-protect.com',finance:'rohandlee-finance.com',justice:'rohandlee-justice.com',general:'rohandlee-defense.com'}
const routes=manifest as Record<Site,Record<string,string>>
export function migratedDestination(p:string):string|null {
  if(p==='/home')return 'https://'+domains.hub+'/'
  if(p==='/centers/digital-crime')return 'https://'+domains.protect+'/legal-information/digital-threat'
  if(p==='/centers/stalking')return 'https://'+domains.protect+'/centers/sexual-crime/stalking'
  // Retired URLs requested by crawlers. Never map an ambiguous slug to another center.
  if(p==='/centers/sexual-crime-blog')return 'https://'+domains.protect+'/legal-information'
  if(p==='/defense/assault-blog')return 'https://'+domains.general+'/defense/assault'
  if(p==='/voice-phishing-cases'||p==='/defense/voice-phishing-cases')return 'https://'+domains.hub+'/cases/voicephishing-not-guilty'
  if(p==='/cases/rape-victim-access-ban-injunction'&&routes.protect[p])return 'https://'+domains.protect+p
  if(p.startsWith('/legal-information/')&&!routes.hub[p]){
    const matches=(['protect','finance','justice','general'] as Site[]).filter(k=>routes[k][p])
    if(matches.length===1)return 'https://'+domains[matches[0]]+p
  }
  const sections:[string,Site][]=[['/centers/sexual-crime','protect'],['/centers/financial-fraud','finance'],['/centers/general-crime','justice']]
  for(const [root,target] of sections){
    if(p===root)return 'https://'+domains[target]+'/'
    if(p.startsWith(root+'/')&&!p.includes('/guide/')&&routes[target][p])return 'https://'+domains[target]+p
  }
  if(/^\/(?:defense|civil|family|collection|crypto)(?:\/|$)/.test(p)&&routes.general[p])return 'https://'+domains.general+p
  return null
}

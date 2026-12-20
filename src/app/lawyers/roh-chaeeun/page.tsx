import { getCuratedMetadata } from '@/lib/page-metadata'
import type { Metadata } from 'next'
import { profileSchema } from '@/lib/lawyer-identity'
import { getLawyerAuthority } from '@/lib/lawyer-authority-data'
import LawyerAuthoritySections from '@/components/LawyerAuthoritySections'
import RohChaeeunProfile from './RohChaeeunProfile'

export const revalidate = 3600
const profileMetadata = getCuratedMetadata('/lawyers/roh-chaeeun')!
export const metadata: Metadata = { ...profileMetadata, openGraph: { ...profileMetadata.openGraph, type: 'profile' } }

export default async function Page() {
  const data = await getLawyerAuthority('노채은')
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema('노채은', data.image)).replace(/</g, '\\u003c') }} />
    <RohChaeeunProfile profileImage={data.image}><LawyerAuthoritySections data={data}/></RohChaeeunProfile>
  </>
}

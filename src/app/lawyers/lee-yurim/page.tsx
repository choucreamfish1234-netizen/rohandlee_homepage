import { getCuratedMetadata } from '@/lib/page-metadata'
import type { Metadata } from 'next'
import { profileSchema } from '@/lib/lawyer-identity'
import { getLawyerAuthority } from '@/lib/lawyer-authority-data'
import LawyerAuthoritySections from '@/components/LawyerAuthoritySections'
import LeeYurimProfile from './LeeYurimProfile'

export const revalidate = 3600
const profileMetadata = getCuratedMetadata('/lawyers/lee-yurim')!
export const metadata: Metadata = { ...profileMetadata, openGraph: { ...profileMetadata.openGraph, type: 'profile' } }

export default async function Page() {
  const data = await getLawyerAuthority('이유림')
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema('이유림', data.image)).replace(/</g, '\\u003c') }} />
    <LeeYurimProfile profileImage={data.image}><LawyerAuthoritySections data={data}/></LeeYurimProfile>
  </>
}

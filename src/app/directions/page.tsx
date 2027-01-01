import type { Metadata } from 'next'
import { getPageSeo } from '@/lib/seo'
import DirectionsContent from './DirectionsContent'

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeo('/directions', {
    title: '오시는 길',
    description: '법률사무소 로앤이 오시는 길. 경기도 부천시 원미구 부일로205번길 54, 상동아크로텔 2층 205호 (14598), 1호선 송내역 인근. 방문 상담은 032-207-8788로 문의해 주세요.',
    ogTitle: '오시는 길',
    ogDescription: '경기도 부천시 원미구 부일로205번길 54, 상동아크로텔 2층 205호 (14598), 1호선 송내역 인근.',
  })
}

export default function Page() {
  return <DirectionsContent />
}

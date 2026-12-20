import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getPageSeo } from '@/lib/seo'
import { lawyerReference, FIRM_URL } from '@/lib/lawyer-identity'
import { supabaseAdmin } from '@/lib/supabase-admin'

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeo('/lawyers', {
    title: '변호사 소개',
    description: '법률사무소 로앤이 대표변호사 이유림·노채은을 소개합니다. 성범죄 피해자 대리와 형사 피의자 대응·금융사기 피해자 대리를 담당합니다.',
    ogTitle: '변호사 소개',
    ogDescription: '법률사무소 로앤이 대표변호사 이유림·노채은',
  })
}

const fallbackLawyers = [
  {
    name: '이유림',
    role: '대표변호사',
    specialty: '성범죄·스토킹·디지털성범죄 피해자 대리',
    desc: '《피해자 감별사회》 공동저자 · 《진심의 무게》 개발자',
    image: '/images/lawyers/lawyer-lee.svg',
    href: '/lawyers/lee-yurim',
  },
  {
    name: '노채은',
    role: '대표변호사',
    specialty: '형사 피의자 대응 · 금융사기 피해자 대리',
    desc: '《피해자 감별사회》 공동저자',
    image: '/images/lawyers/lawyer-noh.svg',
    href: '/lawyers/roh-chaeeun',
  },
]

export default async function Page() {
  let lawyers = fallbackLawyers

  try {
    const { data } = await supabaseAdmin
      .from('lawyers')
      .select('name, image_url')
      .in('name', ['이유림', '노채은'])

    if (data) {
      const dbMap = Object.fromEntries(
        data.filter(l => l.image_url).map(l => [l.name, l.image_url])
      )
      lawyers = fallbackLawyers.map(l => ({
        ...l,
        image: dbMap[l.name] || l.image,
      }))
    }
  } catch {
    // fallback to hardcoded images
  }

  return (
    <section className="py-20 sm:py-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context":"https://schema.org", "@type":"CollectionPage", url:FIRM_URL+"/lawyers", name:"변호사 소개", mainEntity:{"@type":"ItemList",itemListElement:[{"@type":"ListItem",position:1,item:lawyerReference("이유림")},{"@type":"ListItem",position:2,item:lawyerReference("노채은")}]}}).replace(/</g,"\\u003c") }}/>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-3">Attorneys</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-black">변호사 소개</h1>
          <p className="mt-4 text-gray-500 text-sm">
            대표변호사가 상담부터 사건 종결까지 직접 수행합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {lawyers.map(lawyer => (
            <Link key={lawyer.href} href={lawyer.href} className="group block">
              <div className="bg-white border border-gray-100 rounded-2xl p-8 hover:border-[#1B3B2F]/20 hover:shadow-lg transition-all duration-300 text-center h-full">
                <div className="w-28 h-28 mx-auto mb-6 rounded-full overflow-hidden bg-gray-100">
                  <Image
                    src={lawyer.image}
                    alt={`${lawyer.name} 변호사`}
                    width={112}
                    height={112}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs text-[#1B3B2F] font-medium tracking-wide uppercase mb-1">{lawyer.role}</p>
                <h2 className="text-xl font-bold text-black group-hover:text-[#1B3B2F] transition-colors">{lawyer.name}</h2>
                <p className="mt-2 text-sm text-gray-600">{lawyer.specialty}</p>
                <p className="mt-1 text-xs text-gray-400">{lawyer.desc}</p>
                <span className="inline-block mt-4 text-sm text-[#1B3B2F] font-medium">프로필 보기 &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

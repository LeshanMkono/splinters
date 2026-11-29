import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PublicNav } from '@/components/layout/PublicNav'
import { Footer } from '@/components/layout/Footer'
import { getCourtPage, getCourtPages } from '@/lib/court-pages'
import { mapsDirectionsUrl, mapsSearchUrl, uberUrl } from '@/lib/court-page'

const BASE = 'https://splinters.co.ke'

export const dynamicParams = false

export function generateStaticParams() {
  return getCourtPages().map(p => ({ slug: p.seo.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const page = getCourtPage(slug)
  if (!page) return {}
  const { seo } = page
  const url = `${BASE}/courts/${seo.slug}`
  return {
    title: { absolute: seo.metaTitle },
    description: seo.metaDescription,
    alternates: { canonical: url },
    robots: seo.noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: 'website',
      url,
      title: seo.metaTitle,
      description: seo.metaDescription,
      siteName: 'Splinters Basketball',
      locale: 'en_KE',
    },
    twitter: { card: 'summary', title: seo.metaTitle, description: seo.metaDescription },
  }
}

export default async function CourtPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = getCourtPage(slug)
  if (!page) notFound()
  const { court, seo, pin, nearby, content } = page
  const url = `${BASE}/courts/${seo.slug}`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'SportsActivityLocation',
      name: court.name,
      url,
      description: seo.metaDescription,
      address: {
        '@type': 'PostalAddress',
        streetAddress: court.address,
        addressLocality: seo.area ?? 'Nairobi',
        addressRegion: 'Nairobi',
        addressCountry: 'KE',
      },
      ...(pin ? { geo: { '@type': 'GeoCoordinates', latitude: pin.lat, longitude: pin.lng } } : {}),
      ...(court.phone ? { telephone: court.phone } : {}),
      ...(court.membersOnly ? { publicAccess: false } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Basketball courts in Nairobi', item: `${BASE}/courts` },
        { '@type': 'ListItem', position: 3, name: court.name, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: content.faq.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]

  const directions = pin ? mapsDirectionsUrl(pin.lat, pin.lng) : mapsSearchUrl(`${court.name} ${court.address} Nairobi`)
  const sectionBg = ['bg-white', 'bg-[#FFF4EE]', 'bg-white', 'bg-[#EEF1FA]', 'bg-white', 'bg-[#FFF4EE]']

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PublicNav />
      <main className="pt-16 text-black">
        {/* Hero */}
        <section className="bg-[#1B2B6B] text-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <nav aria-label="Breadcrumb" className="text-sm mb-6 text-white">
              <Link href="/courts" className="underline underline-offset-4">Basketball courts in Nairobi</Link>
              <span className="mx-2">/</span>
              <span>{seo.shortName === 'this court' ? 'Basketball pitch' : seo.shortName}</span>
            </nav>
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="text-xs font-bold tracking-widest uppercase bg-[#F4622A] text-black px-2.5 py-1">
                {court.setting === 'indoor' ? 'Indoor' : 'Outdoor'}
              </span>
              {court.membersOnly && (
                <span className="text-xs font-bold tracking-widest uppercase bg-white text-black px-2.5 py-1">Members only</span>
              )}
              <span className="text-xs font-bold tracking-widest uppercase border border-white text-white px-2.5 py-1">
                {court.verified ? 'Verified by Splinters' : 'Not yet verified'}
              </span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl leading-[0.95] tracking-wide mb-5 text-white">{content.h1}</h1>
            <p className="text-lg font-semibold text-white mb-8">{content.hook}</p>
            <div className="flex flex-wrap gap-3">
              <a href={directions} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-[#F4622A] text-black font-bold text-sm uppercase tracking-wider">
                Open in Maps
              </a>
              {pin && (
                <a href={uberUrl(pin.lat, pin.lng, court.name)} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-white text-black font-bold text-sm uppercase tracking-wider">
                  Open with Uber
                </a>
              )}
              {court.phone && (
                <a href={`tel:${court.phone.replace(/[^\d+]/g, '')}`} className="px-6 py-3 border-2 border-white text-white font-bold text-sm uppercase tracking-wider">
                  Call {court.phone}
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Intro */}
        <section className="bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
            <p className="text-lg leading-relaxed text-black">{content.intro}</p>
          </div>
        </section>

        {content.sections.map((s, i) => (
          <section key={s.id} id={s.id} className={sectionBg[(i + 1) % sectionBg.length]}>
            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
              <h2 className="font-display text-3xl sm:text-4xl tracking-wide text-black mb-5 leading-tight">{s.h2}</h2>
              {s.paragraphs.map((p, j) => (
                <p key={j} className="text-base leading-relaxed text-black mb-4">{p}</p>
              ))}
              {s.id === 'nearby' && nearby.length > 0 ? (
                <ul className="space-y-2 mt-2">
                  {nearby.map(n => (
                    <li key={n.name} className="text-black">
                      {n.slug ? (
                        <Link href={`/courts/${n.slug}`} className="font-semibold underline underline-offset-4 decoration-[#F4622A] decoration-2">{n.name}</Link>
                      ) : (
                        <span className="font-semibold">{n.name}</span>
                      )}{' '}
                      ({n.km.toFixed(1)} km)
                    </li>
                  ))}
                </ul>
              ) : s.id === 'nearby' ? (
                <Link href="/courts" className="font-semibold underline underline-offset-4 decoration-[#F4622A] decoration-2 text-black">See every court in Nairobi</Link>
              ) : s.list ? (
                <ul className="list-disc pl-5 space-y-2 text-black">
                  {s.list.map(item => <li key={item}>{item}</li>)}
                </ul>
              ) : null}
            </div>
          </section>
        ))}

        {/* FAQ */}
        <section id="faq" className="bg-[#EEF1FA]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
            <h2 className="font-display text-3xl sm:text-4xl tracking-wide text-black mb-6">Questions players ask</h2>
            <div className="space-y-6">
              {content.faq.map(f => (
                <div key={f.q}>
                  <h3 className="font-bold text-lg text-black mb-1.5">{f.q}</h3>
                  <p className="text-black leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing */}
        <section className="bg-[#1B2B6B] text-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
            <p className="text-lg leading-relaxed text-white mb-6">{content.closing}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/auth/register" className="px-6 py-3 bg-[#F4622A] text-black font-bold text-sm uppercase tracking-wider">Join free</Link>
              <Link href="/courts" className="px-6 py-3 border-2 border-white text-white font-bold text-sm uppercase tracking-wider">All courts</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

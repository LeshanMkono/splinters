import Link from 'next/link'
import { getCourtPages, type CourtPageData } from '@/lib/court-pages'

/**
 * Public, crawlable list of every court page. Sits on /courts so Google can reach
 * each court even though the interactive map is for members.
 * Focus keyword for /courts: "basketball courts in Nairobi".
 */
function CourtList({ courts }: { courts: CourtPageData[] }) {
  return (
    <ul className="grid sm:grid-cols-2 gap-3">
      {courts.map(({ court, seo }) => (
        <li key={court.id}>
          <Link
            href={`/courts/${seo.slug}`}
            className="block h-full bg-white border-2 border-black p-4 hover:border-[#F4622A] transition-colors"
          >
            <span className="block font-bold text-black">{court.name}</span>
            <span className="block text-sm text-black mt-1">
              {seo.area ?? court.address} · {court.setting === 'indoor' ? 'Indoor' : 'Outdoor'}
              {court.membersOnly ? ' · Members only' : ''}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function CourtDirectory() {
  const all = getCourtPages().filter(p => !p.seo.noindex)
  const indoor = all.filter(p => p.court.setting === 'indoor')
  const open = all.filter(p => !p.court.membersOnly && p.court.setting !== 'indoor')
  const members = all.filter(p => p.court.membersOnly && p.court.setting !== 'indoor')

  return (
    <>
      <section className="bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
          <h1 className="font-display text-5xl sm:text-6xl text-black tracking-wide leading-none mb-5">Basketball courts in Nairobi</h1>
          <p className="text-lg text-black leading-relaxed max-w-2xl">
            Every basketball court in Nairobi on the Splinters list, with directions, contacts and the closest courts to each one.
            We&apos;re visiting every court in person, so details still marked [to confirm] get updated after each visit.
          </p>
        </div>
      </section>
      <section className="bg-[#FFF4EE]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
          <h2 className="font-display text-4xl text-black tracking-wide mb-3">Public basketball courts in Nairobi</h2>
          <p className="text-black mb-6 max-w-2xl">
            Outdoor courts you don&apos;t need a club membership for. School and club courts can still limit access, so call ahead where there&apos;s a number.
          </p>
          <CourtList courts={open} />
        </div>
      </section>
      <section className="bg-[#EEF1FA]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
          <h2 className="font-display text-4xl text-black tracking-wide mb-3">Indoor basketball courts in Nairobi</h2>
          <p className="text-black mb-6 max-w-2xl">Only {indoor.length} courts on our list have a roof. Rainy-day hoops start here.</p>
          <CourtList courts={indoor} />
        </div>
      </section>
      {members.length > 0 && (
        <section className="bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
            <h2 className="font-display text-4xl text-black tracking-wide mb-3">Members-only courts</h2>
            <p className="text-black mb-6 max-w-2xl">Great runs, but you need to be a member or get invited.</p>
            <CourtList courts={members} />
          </div>
        </section>
      )}
    </>
  )
}

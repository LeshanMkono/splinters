import { HOME_MAP_COURTS, type CourtEntry } from '@/data/courts'
import { COURT_SEO, type CourtSeo } from '@/data/court-seo'
import { getMapCourts } from '@/lib/map-courts'
import { buildCourtPage, nearestCourts, type CourtPageContent, type NearbyCourt } from '@/lib/court-page'

export interface CourtPageData {
  court: CourtEntry
  seo: CourtSeo
  pin: { lat: number; lng: number } | null
  nearby: NearbyCourt[]
  content: CourtPageContent
}

const PINNED = getMapCourts().map(c => ({
  id: c.id,
  name: c.name,
  lat: c.lat,
  lng: c.lng,
  slug: COURT_SEO.find(s => s.id === c.id)?.slug ?? null,
}))

/** Every court that has an SEO entry, ready to render as /courts/<slug>. */
export function getCourtPages(): CourtPageData[] {
  const out: CourtPageData[] = []
  for (const seo of COURT_SEO) {
    const court = HOME_MAP_COURTS.find(c => c.id === seo.id)
    if (!court) continue
    const p = PINNED.find(c => c.id === court.id)
    const pin = p ? { lat: p.lat, lng: p.lng } : null
    const nearby = pin ? nearestCourts(court.id, pin, PINNED) : []
    out.push({ court, seo, pin, nearby, content: buildCourtPage(court, seo, { hasPin: !!pin, nearby }) })
  }
  return out
}

export function getCourtPage(slug: string): CourtPageData | undefined {
  return getCourtPages().find(p => p.seo.slug === slug)
}

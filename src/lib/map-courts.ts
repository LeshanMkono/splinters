import { HOME_MAP_COURTS, type CourtSetting } from '@/data/courts'
import { plusCodeToLatLng } from '@/lib/plus-code'
import { COURT_SEO } from '@/data/court-seo'

export interface MapCourt {
  id: string
  name: string
  address: string
  lat: number
  lng: number
  setting: CourtSetting
  phone: string | null
  verified: boolean
  approximate: boolean
  membersOnly: boolean
  note: string | null
  /** /courts/<slug> page, if the court has one */
  pageSlug: string | null
}

/** Courts that can go on the public map (anything with a location). */
export function getMapCourts(): MapCourt[] {
  const out: MapCourt[] = []
  for (const c of HOME_MAP_COURTS) {
    const pos = c.plusCode
      ? plusCodeToLatLng(c.plusCode)
      : c.lat != null && c.lng != null
        ? { lat: c.lat, lng: c.lng }
        : null
    if (!pos) continue
    out.push({
      id: c.id,
      name: c.name,
      address: c.address,
      lat: pos.lat,
      lng: pos.lng,
      setting: c.setting,
      phone: c.phone ?? null,
      verified: c.verified,
      approximate: !!c.approximate && !c.plusCode,
      membersOnly: !!c.membersOnly,
      note: c.note ?? null,
      pageSlug: COURT_SEO.find(s => s.id === c.id)?.slug ?? null,
    })
  }
  return out
}

/** Courts on the list that still need a plus code before they can be pinned. */
export function getCourtsMissingLocation(): string[] {
  return HOME_MAP_COURTS.filter(c => !c.plusCode && (c.lat == null || c.lng == null)).map(c => c.name)
}

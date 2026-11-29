import osm from '@/data/osm-courts.json'
import { COURT_OVERRIDES, RUN_VENUES, type CourtSetting } from '@/data/court-overrides'

export interface MapCourt {
  id: string
  name: string
  area: string | null
  lat: number
  lng: number
  setting: CourtSetting
  verified: boolean
  note: string | null
  source: 'osm' | 'splinters'
}

interface OsmCourt {
  id: string
  name: string | null
  area: string | null
  street: string | null
  lat: number
  lng: number
  setting: CourtSetting
}

const NIS = /nairobi international school|\bNIS\b/i

/** Public homepage courts: OSM data + run venues, overrides applied, NIS never included. */
export function getMapCourts(): MapCourt[] {
  const fromOsm: MapCourt[] = (osm.courts as OsmCourt[]).map(c => ({
    id: c.id,
    name: c.name ?? 'Basketball court',
    area: c.area ?? c.street,
    lat: c.lat,
    lng: c.lng,
    setting: c.setting,
    verified: false,
    note: null,
    source: 'osm',
  }))
  const manual: MapCourt[] = RUN_VENUES.map(v => ({ ...v, note: v.note ?? null, source: 'splinters' }))

  return [...manual, ...fromOsm]
    .map(c => {
      const o = COURT_OVERRIDES[c.id]
      if (!o) return c
      if (o.hidden) return null
      return {
        ...c,
        name: o.name ?? c.name,
        area: o.area ?? c.area,
        setting: o.setting ?? c.setting,
        lat: o.lat ?? c.lat,
        lng: o.lng ?? c.lng,
        verified: o.verified ?? c.verified,
        note: o.note ?? c.note,
      }
    })
    .filter((c): c is MapCourt => c !== null && !NIS.test(c.name))
}

export const OSM_GENERATED_AT: string | null = osm.generatedAt

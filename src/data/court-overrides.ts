/**
 * HAND-EDITED court corrections for the homepage map.
 *
 * The map pins come from OpenStreetMap (src/data/osm-courts.json, refreshed by
 * `npm run courts:sync` and on every Vercel build). Nothing from OSM is shown
 * as verified. When you've visited a court in person, add its id below with
 * `verified: true` (and fix anything that's wrong). Ids look like "way/123456"
 * and are shown in the map popup's small grey footer and in the sync output.
 *
 * Example:
 *   'way/123456789': { verified: true, name: 'Kilimani Primary Court', setting: 'outdoor' },
 *   'node/987654':   { hidden: true },          // closed, private, or not a real court
 */
export type CourtSetting = 'indoor' | 'outdoor' | 'unknown'

export interface CourtOverride {
  verified?: boolean
  hidden?: boolean
  name?: string
  area?: string
  setting?: CourtSetting
  lat?: number
  lng?: number
  note?: string
}

export const COURT_OVERRIDES: Record<string, CourtOverride> = {
  // add verified courts here after visiting them
}

/**
 * Splinters run venues. These aren't tagged as basketball courts in OSM, so
 * they're listed by hand. Their pins are APPROXIMATE (copied from the old court
 * list) until checked on site: flip `verified` to true once the pin is right.
 * NIS is members-only and must never be added here.
 */
export interface ManualCourt {
  id: string
  name: string
  area: string
  lat: number
  lng: number
  setting: CourtSetting
  verified: boolean
  note?: string
}

export const RUN_VENUES: ManualCourt[] = [
  {
    id: 'splinters/olive-crescent',
    name: 'Olive Crescent International School',
    area: 'Kileleshwa',
    lat: -1.272,
    lng: 36.7776,
    setting: 'indoor',
    verified: false,
    note: 'Splinters run · Saturday 5PM',
  },
  {
    id: 'splinters/parklands-sports-club',
    name: 'Parklands Sports Club',
    area: 'Parklands',
    lat: -1.2634,
    lng: 36.8234,
    setting: 'outdoor',
    verified: false,
    note: 'Splinters run · Sunday 6PM',
  },
]

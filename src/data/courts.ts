/**
 * THE COURT LIST for the homepage map. Edit this file to add, fix or verify courts.
 *
 * Location: paste the court's Google Maps plus code into `plusCode`
 * (in Google Maps, tap the court → scroll to the line like "PWM5+84X").
 * A court with no plus code (and no lat/lng) stays off the map until it has one.
 *
 * After you've visited a court in person, set `verified: true`. Its pin turns solid orange.
 * `setting` is 'indoor' or 'outdoor'. Indoor courts (owner, 29 Nov): Nyayo, Kasarani, NIS, German International School.
 *
 * `membersOnly: true` shows a "Members only" label on the court's card.
 */
export type CourtSetting = 'indoor' | 'outdoor' | 'unknown'

export interface CourtEntry {
  id: string
  name: string
  /** Address / area as shown on Google Maps */
  address: string
  plusCode?: string
  /** Only use when there's no plus code */
  lat?: number
  lng?: number
  setting: CourtSetting
  phone?: string
  verified: boolean
  /** Short extra line in the popup, e.g. run times */
  note?: string
  /** True when the pin is a rough guess, shows "Pin location approximate" */
  approximate?: boolean
  /** Shows a "Members only" label */
  membersOnly?: boolean
}

export const HOME_MAP_COURTS: CourtEntry[] = [
  // ── Splinters run venue ─────────────────────────────────────────────────
  {
    id: 'olive-crescent',
    name: 'Olive Crescent International School',
    address: 'Kileleshwa',
    lat: -1.272,
    lng: 36.7776,
    approximate: true, // old coordinates; replace with its plus code
    setting: 'outdoor',
    verified: false,
    note: 'Splinters run · Saturday 5PM',
  },
  {
    id: 'nis-lavington',
    name: 'Nairobi International School (NIS)',
    address: 'Lavington',
    lat: -1.279,
    lng: 36.772,
    approximate: true, // old coordinates; replace with its plus code
    setting: 'indoor',
    membersOnly: true,
    verified: false,
  },
  {
    id: 'german-school-nairobi',
    name: 'German International School',
    address: 'Opposite Village Market, Gigiri',
    lat: -1.2297,
    lng: 36.8048,
    approximate: true, // placed at Village Market; replace with its plus code
    setting: 'indoor',
    verified: false,
  },

  // ── From the owner's Google Maps list (29 Nov 2026) ─────────────────────
  { id: 'komarock-court', name: 'Basketball Court, Komarock', address: 'Komarock', plusCode: 'PWM5+84X', setting: 'outdoor', verified: false },
  { id: 'diwopa', name: 'Diwopa Basketball Court', address: 'Nairobi', plusCode: 'PWJ7+3J9', phone: '0711 321691', setting: 'outdoor', verified: false },
  { id: 'kq-pride', name: 'KQ Pride Public Basketball Court', address: 'Nairobi', plusCode: 'MWQ9+743', setting: 'outdoor', verified: false },
  { id: 'umama-play-ground', name: 'Umama Play Ground', address: 'Nairobi', phone: '0737 618888', setting: 'outdoor', verified: false },
  { id: 'good-testimony', name: 'Good Testimony International Basketball Court', address: 'Nairobi', plusCode: 'PW26+RRC', setting: 'outdoor', verified: false },
  {
    id: 'kasarani-indoor-arena',
    name: 'Kasarani Indoor Arena',
    address: 'Moi International Sports Centre Kasarani, Arena Dr',
    plusCode: 'QVCR+C92',
    phone: '020 2390500',
    setting: 'indoor',
    verified: false,
  },
  { id: 'usiu-court', name: 'USIU Basketball Court', address: 'USIU-Africa', plusCode: 'QVMH+54R', setting: 'outdoor', verified: false },
  { id: 'langata-down', name: 'Langata Down Basketball Court', address: 'Nairobi', setting: 'outdoor', verified: false },
  { id: 'kenya-academy-of-sports', name: 'Kenya Academy of Sports Basketball Court', address: 'Nairobi', plusCode: 'QWC3+XC2', setting: 'outdoor', verified: false },
  { id: 'kobe-court', name: 'Kobe Basketball Court', address: 'Kiungani Rd', phone: '0728 445897', setting: 'outdoor', verified: false },
  { id: 'absa-sports-club', name: 'ABSA Bank Sports Club', address: 'Utalii, Thika Rd', phone: '0722 766056', setting: 'outdoor', verified: false },
  {
    id: 'parklands-sports-club',
    name: 'Parklands Sports Club',
    address: '49 Parklands Rd',
    plusCode: 'PRM7+9MV',
    phone: '020 3752917',
    setting: 'outdoor',
    membersOnly: true,
    verified: false,
    note: 'Splinters run · Sunday 6PM',
  },
  { id: 'nyayo-indoor-arena', name: 'Nyayo Stadium Indoor Arena', address: 'Nyayo National Stadium', plusCode: 'MRWG+46Q', setting: 'indoor', verified: false },
  { id: 'basketball-pitch-pw42', name: 'Basketball Pitch', address: 'Nairobi', plusCode: 'PW42+F43', setting: 'outdoor', verified: false },
  { id: 'active-nation', name: 'Active Nation Basketball Academy', address: 'Marist International University College', phone: '0718 082452', setting: 'outdoor', verified: false },
  { id: 'cba-court', name: 'CBA Basketball Court', address: 'Kawangware', phone: '0704 744552', setting: 'outdoor', verified: false },
  { id: 'state-house-girls', name: 'State House Girls Basketball Court', address: 'State House Rd', plusCode: 'PRC4+RPP', phone: '0723 553455', setting: 'outdoor', verified: false },
  { id: 'jaffery-sports-club', name: 'Nairobi Jaffery Sports Club', address: 'Naushad Merali Dr', phone: '0140 641604', setting: 'outdoor', verified: false },
  { id: 'mow-sports-club', name: 'MoW Sports Club', address: 'Nairobi', setting: 'outdoor', verified: false },
]

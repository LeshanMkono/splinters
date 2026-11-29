#!/usr/bin/env node
/**
 * Pulls every basketball court in the Nairobi area from OpenStreetMap
 * (Overpass API) and writes src/data/osm-courts.json, which the homepage
 * map reads.
 *
 *   npm run courts:sync          → fetch, write the file, print a check list
 *   node scripts/sync-osm-courts.mjs --soft
 *                                → same, but never fails (used by `prebuild`
 *                                  so a slow Overpass server can't break a
 *                                  deploy; the last committed file is kept)
 *
 * Rules baked in here:
 *  - NIS (Nairobi International School) is members-only: anything named NIS,
 *    or sitting inside the NIS grounds, is dropped.
 *  - Courts tagged access=private / access=no are dropped (people can't walk in).
 *  - Nothing is marked "verified" here. Verification is done by hand in
 *    src/data/court-overrides.ts after a physical visit.
 */
import { writeFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const SOFT = process.argv.includes('--soft')
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, 'src/data/osm-courts.json')

// Nairobi metro bounding box: south, west, north, east
const BBOX = '-1.45,36.65,-1.16,37.10'
const ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
]

const QUERY = `
[out:json][timeout:90];
(
  nwr["sport"~"(^|;)basketball(;|$)"](${BBOX});
)->.courts;
.courts out center tags;
(
  nwr["name"~"Nairobi International School",i](${BBOX});
)->.nis;
.nis out bb center tags;
node["place"~"^(suburb|neighbourhood|quarter)$"](${BBOX});
out tags;
`

function fail(msg) {
  if (SOFT) {
    console.warn(`[courts:sync] ${msg} — keeping existing ${existsSync(OUT) ? 'osm-courts.json' : '(no file)'}`)
    process.exit(0)
  }
  console.error(`[courts:sync] ${msg}`)
  process.exit(1)
}

async function fetchOverpass() {
  let lastErr
  for (const url of ENDPOINTS) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'splinters.co.ke court map sync',
        },
        body: 'data=' + encodeURIComponent(QUERY),
        signal: AbortSignal.timeout(100_000),
      })
      if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`)
      return await res.json()
    } catch (e) {
      lastErr = e
    }
  }
  throw lastErr
}

const isNisName = (t = {}) =>
  /nairobi international school|\bNIS\b/i.test(`${t.name ?? ''} ${t.operator ?? ''} ${t['name:en'] ?? ''}`)

function classify(t) {
  if (t.indoor === 'yes' || t.covered === 'yes' || t.leisure === 'sports_hall') return 'indoor'
  if (t.building && t.building !== 'no') return 'indoor'
  if (t.indoor === 'no' || t.covered === 'no') return 'outdoor'
  if (t.leisure === 'pitch') return 'outdoor' // OSM pitches are open-air unless tagged otherwise
  return 'unknown'
}

function distKm(a, b) {
  const R = 6371
  const dLat = ((b.lat - a.lat) * Math.PI) / 180
  const dLng = ((b.lng - a.lng) * Math.PI) / 180
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(s))
}

function pos(el) {
  if (typeof el.lat === 'number') return { lat: el.lat, lng: el.lon }
  if (el.center) return { lat: el.center.lat, lng: el.center.lon }
  return null
}

let data
try {
  data = await fetchOverpass()
} catch (e) {
  fail(`Overpass request failed: ${e.message}`)
}

const els = data.elements ?? []
const places = els
  .filter(e => e.type === 'node' && e.tags?.place && e.tags?.name)
  .map(e => ({ name: e.tags.name, lat: e.lat, lng: e.lon }))
const nisAreas = els.filter(e => isNisName(e.tags) && e.bounds).map(e => e.bounds)
const insideNis = p =>
  nisAreas.some(b => p.lat >= b.minlat && p.lat <= b.maxlat && p.lng >= b.minlon && p.lng <= b.maxlon)

const seen = new Set()
const courts = []
const dropped = []

for (const el of els) {
  const t = el.tags ?? {}
  if (!/(^|;)basketball(;|$)/.test(t.sport ?? '')) continue
  const id = `${el.type}/${el.id}`
  if (seen.has(id)) continue
  seen.add(id)
  const p = pos(el)
  if (!p) continue

  if (isNisName(t) || insideNis(p)) { dropped.push({ id, reason: 'NIS (members-only)' }); continue }
  if (t.access === 'private' || t.access === 'no') { dropped.push({ id, name: t.name, reason: `access=${t.access}` }); continue }

  let nearest = null
  for (const pl of places) {
    const d = distKm(p, pl)
    if (!nearest || d < nearest.d) nearest = { name: pl.name, d }
  }
  const area = t['addr:suburb'] || (nearest && nearest.d < 3 ? nearest.name : null)

  courts.push({
    id,
    name: t.name || null,
    area,
    street: t['addr:street'] || null,
    lat: Number(p.lat.toFixed(6)),
    lng: Number(p.lng.toFixed(6)),
    setting: classify(t),
    surface: t.surface || null,
    access: t.access || null,
  })
}

courts.sort((a, b) => (a.area ?? 'zz').localeCompare(b.area ?? 'zz') || a.id.localeCompare(b.id))

if (courts.length === 0) fail('Overpass returned 0 courts, refusing to overwrite')

writeFileSync(
  OUT,
  JSON.stringify(
    {
      source: 'OpenStreetMap contributors (ODbL), via Overpass API',
      generatedAt: new Date().toISOString(),
      bbox: BBOX,
      courts,
    },
    null,
    2,
  ) + '\n',
)

console.log(`[courts:sync] wrote ${courts.length} courts to src/data/osm-courts.json (dropped ${dropped.length})`)
if (!SOFT) {
  console.table(courts.map(c => ({ id: c.id, name: c.name ?? '(unnamed)', area: c.area ?? '?', setting: c.setting })))
  if (dropped.length) console.table(dropped)
}

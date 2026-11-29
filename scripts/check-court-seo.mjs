// Checks every court page against the Splinters SEO Playbook.
// Run from the repo root:  node scripts/check-court-seo.mjs
import { HOME_MAP_COURTS } from '../src/data/courts.ts'
import { COURT_SEO } from '../src/data/court-seo.ts'
import { plusCodeToLatLng } from '../src/lib/plus-code.ts'
import { buildCourtPage, pageText, nearestCourts } from '../src/lib/court-page.ts'

const TITLE_MAX = 60
const DESC_MAX = 160
const WORDS_PER_MENTION = 70 // ~1 mention per 70 words (≈1.4% density)

const pos = c => (c.plusCode ? plusCodeToLatLng(c.plusCode) : c.lat != null && c.lng != null ? { lat: c.lat, lng: c.lng } : null)
const slugOf = id => COURT_SEO.find(s => s.id === id)?.slug ?? null
const pinned = HOME_MAP_COURTS.map(c => ({ c, p: pos(c) })).filter(x => x.p).map(({ c, p }) => ({ id: c.id, name: c.name, slug: slugOf(c.id), ...p }))

let problems = 0
const seen = new Map()
const count = (text, kw) => text.toLowerCase().split(kw.toLowerCase()).length - 1

for (const court of HOME_MAP_COURTS) {
  const seo = COURT_SEO.find(s => s.id === court.id)
  if (!seo) { console.log(`✗ ${court.id}: no SEO entry`); problems++; continue }
  const issues = []
  const k = seo.focusKeyword.toLowerCase()
  if (seen.has(k)) issues.push(`focus keyword also used by ${seen.get(k)}`)
  seen.set(k, seo.id)
  if (seo.metaTitle.length > TITLE_MAX) issues.push(`title ${seo.metaTitle.length} chars`)
  if (seo.metaDescription.length > DESC_MAX) issues.push(`description ${seo.metaDescription.length} chars`)
  if (!seo.metaTitle.toLowerCase().startsWith(k)) issues.push('title does not start with focus keyword')
  if (!seo.metaDescription.toLowerCase().includes(k)) issues.push('description missing focus keyword')
  if (count(seo.intro, k) !== 1) issues.push(`intro has keyword ${count(seo.intro, k)}x (want 1)`)
  const p = pos(court)
  const content = buildCourtPage(court, seo, { hasPin: !!p, nearby: p ? nearestCourts(court.id, p, pinned) : [] })
  const text = pageText(content)
  const words = text.split(/\s+/).filter(Boolean).length
  const n = count(text, k)
  const target = Math.max(3, Math.round(words / WORDS_PER_MENTION))
  if (!content.sections.some(s => s.h2.toLowerCase().includes(k))) issues.push('no H2 with keyword')
  if (Math.abs(n - target) > 2) issues.push(`keyword ${n}x for ${words} words (target ~${target})`)
  if (/\b(\w+) \1\b/i.test(text)) issues.push(`doubled word: "${text.match(/\b(\w+) \1\b/i)[0]}"`)
  const flag = issues.length ? '✗' : '✓'
  if (issues.length) problems++
  console.log(`${flag} ${seo.slug.padEnd(42)} T${String(seo.metaTitle.length).padStart(3)} D${String(seo.metaDescription.length).padStart(4)}  kw ${String(n).padStart(2)}x / ${words}w  ${(n / words * 100).toFixed(1)}%  ${seo.sentiment}${seo.noindex ? ' noindex' : ''}${issues.length ? '\n    ' + issues.join('\n    ') : ''}`)
}
console.log(problems ? `\n${problems} court(s) need fixing.` : '\nAll courts pass.')
process.exitCode = problems ? 1 : 0

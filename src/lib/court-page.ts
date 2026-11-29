/**
 * Builds the words on a court page (/courts/<slug>) from the court list + its SEO entry.
 * The page and scripts/check-court-seo.mjs both use this, so the keyword count the
 * script reports is exactly what Google sees.
 *
 * Focus keyword placements (10 on a ~700-word page, about 1 per 70 words):
 *  1 H1 · 2 intro · 3 H2 "Playing at the …" · 4 playing paragraph · 5 how to get a game
 *  6 getting there · 7 nearby courts · 8 FAQ question · 9 FAQ answer · 10 closing line
 */
import type { CourtEntry } from '../data/courts'
import type { CourtSeo } from '../data/court-seo'

export interface NearbyCourt {
  name: string
  slug: string | null
  km: number
}

export interface CourtPageSection {
  id: string
  h2: string
  paragraphs: string[]
  list?: string[]
}

export interface CourtPageContent {
  h1: string
  hook: string
  intro: string
  sections: CourtPageSection[]
  faq: { q: string; a: string }[]
  closing: string
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export function buildCourtPage(
  court: CourtEntry,
  seo: CourtSeo,
  opts: { hasPin: boolean; nearby: NearbyCourt[] },
): CourtPageContent {
  const K = seo.focusKeyword
  const kwHasName = K.toLowerCase().includes(seo.shortName.toLowerCase())
  // Don't double a place name: "Basketball court in Parklands: Parklands Sports Club" reads badly.
  const nameRepeatsArea = !!seo.area && seo.shortName.toLowerCase().includes(seo.area.toLowerCase())
  const h1 = kwHasName || nameRepeatsArea || seo.shortName === 'this court' ? cap(K) : `${cap(K)}: ${seo.shortName}`
  const indoor = court.setting === 'indoor'
  const runNote = court.note?.startsWith('Splinters run') ? court.note.replace('Splinters run · ', '') : null

  const verifiedLine = court.verified
    ? 'A Splinters regular has checked this court in person, so the details here come from a real visit.'
    : "Splinters hasn't checked this court in person yet. Anything marked [to confirm] is still being verified, and we update this page after every visit."

  const playing: string[] = [
    indoor
      ? `Indoor courts are rare in Nairobi. Only four of the courts on the Splinters map have a roof, and the ${K} is one of them. That means no rain delays, no squinting into the sun on an afternoon shootaround and no waiting for a wet court to dry.`
      : `Like most courts in Nairobi, the ${K} is outdoors, so the weather decides a lot. Mornings are cooler, afternoons get hot, and after a downpour you'll be waiting for the surface to dry before anyone risks a crossover.`,
    seo.sentiment === 'negative'
      ? `Fair warning: every court has a catch, and we'd rather tell you upfront. ${seo.hook} If that doesn't put you off, you'll fit right in.`
      : 'Pickup in Nairobi runs on a simple code: call your own fouls, respect whoever has next and keep the trash talk about the game. Play hard, pass the ball and you will get picked again.',
    verifiedLine,
  ]

  const getGame: string[] = court.membersOnly
    ? [
        `Access to the ${K} is for members only. If you're not a member, you'll need [an invite or a guest pass: owner to confirm the exact rule]. Don't turn up at the gate hoping to talk your way in.`,
      ]
    : [
        `The easiest way to find a run at the ${K} is to ask in the Splinters WhatsApp groups before you leave home. Someone in there will often know who's playing, when it fills up and whether it's worth the trip today.`,
      ]
  getGame.push(
    runNote
      ? `Splinters runs here: ${runNote}. Join free on splinters.co.ke to vote on the weekend games and see who's in before you travel.`
      : 'Turn up with a ball, a second shirt and the patience to wait for next. House rules (game length, scoring, who has next) change from court to court, so ask the regulars before you call winners.',
  )

  getGame.push(
    'New to a court? Shoot around quietly, ask who has next and say your name. Nobody minds a stranger who passes the ball, plays defence and calls fouls fairly. The quickest way to earn a spot in the next game is to rebound, run the floor and keep your mouth for encouragement.',
  )

  const whenToGo: string[] = [
    runNote
      ? `The busiest time here is the Splinters run (${runNote}). Arrive 15 minutes early to warm up and get on the first team.`
      : 'We have no confirmed busy times for this court yet [to confirm]. As a rule in Nairobi, weekend afternoons and weekday evenings after work are when pickup courts fill up.',
    indoor
      ? 'Indoor venues often host school games, events and training sessions, so call ahead to make sure the floor is free before you travel.'
      : 'For outdoor courts, beat the midday heat: early mornings and late afternoons are the most comfortable. Check the light, too. If there are no floodlights [to confirm], games end when the sun goes down.',
  ]

  const gettingThere: string[] = []
  if (opts.hasPin) {
    gettingThere.push(
      `Open the ${K} in Google Maps for turn-by-turn directions, or book an Uber straight to the pin. Both links are at the top of this page.`,
    )
    if (court.approximate) gettingThere.push('Heads up: this pin is approximate [exact location to confirm].')
  } else {
    gettingThere.push(
      `We're still adding the exact pin for the ${K}. Until then, search the name in Google Maps, and call before you travel if there's a number on this page.`,
    )
  }
  const details: string[] = [`Address: ${court.address}${court.address.includes('Nairobi') ? '' : ', Nairobi'}`]
  if (court.plusCode) details.push(`Plus code: ${court.plusCode} Nairobi`)
  if (court.phone) details.push(`Phone: ${court.phone}`)

  const bring = [
    'Your own ball, in case the court has none',
    'Water, at least a litre',
    'Two shirts, one light and one dark, so teams split fast',
    indoor ? 'Clean basketball shoes for the indoor floor' : 'Basketball shoes with real grip for an outdoor surface',
    'Cash or M-Pesa for transport and a drink after',
  ]

  const nearbyParas =
    opts.nearby.length > 0
      ? [`If the ${K} is full or locked, these are the closest courts on the Splinters map, measured as the crow flies:`]
      : [`If the ${K} is full or locked, browse the full Splinters list of basketball courts in Nairobi and pick the closest one with a pin.`]
  const nearbyList = opts.nearby.map(n => `${n.name} (${n.km.toFixed(1)} km)`)

  const faq = [
    {
      q: `Is the ${K} free to play?`,
      a: court.membersOnly
        ? "No. It's members only, so you need [membership or an invite: to confirm]. The open courts nearby are a better bet for a casual game."
        : '[Not yet confirmed.] Many public courts in Nairobi are free, but school and club courts often charge or limit access. Call ahead if there is a number on this page.',
    },
    {
      q: 'Is it indoor or outdoor?',
      a: indoor
        ? `The ${K} is an indoor court, one of four indoor courts on the Splinters map.`
        : `The ${K} is an outdoor court, so check the weather before you go.`,
    },
    { q: 'Has Splinters checked this court?', a: verifiedLine },
    {
      q: 'Can I add a regular game here?',
      a: 'Yes. Tell us in the Splinters WhatsApp groups. If there is a regular game, we add it to this page so more players can find it.',
    },
  ]

  return {
    h1,
    hook: seo.hook,
    intro: seo.intro,
    sections: [
      { id: 'playing', h2: `Playing at the ${K}`, paragraphs: playing },
      { id: 'get-a-game', h2: 'How to get a game', paragraphs: getGame },
      { id: 'when-to-go', h2: 'When to go', paragraphs: whenToGo },
      { id: 'getting-there', h2: 'Getting there', paragraphs: gettingThere, list: details },
      { id: 'what-to-bring', h2: 'What to bring', paragraphs: ['Pack this before you leave home:'], list: bring },
      {
        id: 'nearby',
        h2: seo.shortName === 'this court' ? 'Other courts nearby' : `Other courts near ${seo.shortName}`,
        paragraphs: nearbyParas,
        list: nearbyList.length ? nearbyList : undefined,
      },
    ],
    faq,
    closing: `Played at the ${K}? Tell us how the run went, what the court is like and when it gets busy. We add every verified detail to this page. Splinters is a Nairobi pickup basketball community: we map courts, run weekend games and help you walk in a stranger and leave with your people.`,
  }
}

/** All visible text on the page, in order. Used by the checker. */
export function pageText(c: CourtPageContent): string {
  return [
    c.h1,
    c.hook,
    c.intro,
    ...c.sections.flatMap(s => [s.h2, ...s.paragraphs, ...(s.list ?? [])]),
    'Questions players ask',
    ...c.faq.flatMap(f => [f.q, f.a]),
    c.closing,
  ].join('\n')
}

/** Straight-line distance in km. */
export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const R = 6371
  const dLat = ((b.lat - a.lat) * Math.PI) / 180
  const dLng = ((b.lng - a.lng) * Math.PI) / 180
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

/** The `count` closest other courts that have a pin. */
export function nearestCourts(
  fromId: string,
  from: { lat: number; lng: number },
  all: { id: string; name: string; lat: number; lng: number; slug: string | null }[],
  count = 3,
): NearbyCourt[] {
  return all
    .filter(c => c.id !== fromId)
    .map(c => ({ name: c.name, slug: c.slug, km: distanceKm(from, c) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, count)
}

export function mapsDirectionsUrl(lat: number, lng: number) {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`
}

export function mapsSearchUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export function uberUrl(lat: number, lng: number, name: string) {
  return (
    'https://m.uber.com/ul/?action=setPickup&pickup=my_location' +
    `&dropoff[latitude]=${lat}&dropoff[longitude]=${lng}` +
    `&dropoff[nickname]=${encodeURIComponent(name)}`
  )
}

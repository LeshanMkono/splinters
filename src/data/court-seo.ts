/**
 * SEO FOR EVERY COURT PAGE (/courts/<slug>). Rules come from the Splinters SEO Playbook.
 *
 * One entry per court in src/data/courts.ts (matched by `id`).
 *
 * - focusKeyword: location-based, unique per page. Used in the title, description, URL,
 *   H1, first paragraph, one H2 and spread through the page (~10 times on a ~700-word page).
 * - sentiment: 'positive' or 'negative'. Negative hooks = great facility with one critical
 *   gap, or a rough court with a great game. Keep them playful and about the game.
 *   Never invent facts about a venue. Unverified details go in [brackets].
 * - metaTitle: aim for 60 characters or fewer, starting with the focus keyword.
 * - metaDescription: aim for 160 characters or fewer, with the focus keyword and the hook.
 * - intro: first paragraph. Must contain the focus keyword once.
 * - hookDraft: true = Claude's draft hook, owner to confirm after a visit.
 * - Hook templates (owner's lists): Comparison & Reality-Check, Blunt Call Out, Unpopular Opinion.
 *   See the playbook's "Your hook templates" pages.
 * - noindex: true keeps the page out of Google until it has enough real info.
 *
 * Run `node scripts/check-court-seo.mjs` after editing to check lengths and keyword counts.
 */
export type HookSentiment = 'positive' | 'negative'

export interface CourtSeo {
  id: string
  slug: string
  /** Short name used in sentences, e.g. "Olive Crescent" */
  shortName: string
  /** Neighbourhood, or null when not confirmed yet */
  area: string | null
  focusKeyword: string
  sentiment: HookSentiment
  /** One-line hook shown on the page */
  hook: string
  hookDraft?: boolean
  metaTitle: string
  metaDescription: string
  intro: string
  noindex?: boolean
}

export const COURT_SEO: CourtSeo[] = [
  {
    id: 'olive-crescent',
    slug: 'olive-crescent-kileleshwa',
    shortName: 'Olive Crescent',
    area: 'Kileleshwa',
    focusKeyword: 'basketball court in Kileleshwa',
    sentiment: 'positive',
    hook: "Saturday runs you'll want to come back to, every week at 5PM.",
    metaTitle: "Basketball Court in Kileleshwa: Saturday Runs You'll Love",
    metaDescription:
      'Find the basketball court in Kileleshwa where Splinters runs every Saturday at 5PM. Good games, good people. Get directions and join the run.',
    intro:
      "Olive Crescent International School is the basketball court in Kileleshwa where the Splinters Saturday run happens, every week at 5PM. It's the community's home floor: you walk in a stranger and leave with your people.",
  },
  {
    id: 'nis-lavington',
    slug: 'nairobi-international-school-lavington',
    shortName: 'NIS',
    area: 'Lavington',
    focusKeyword: 'indoor basketball court in Lavington',
    sentiment: 'negative',
    hook: "Sorry, but it's members only. Indoor and out of the rain, just not for walk-ins.",
    metaTitle: 'Indoor Basketball Court in Lavington? Sorry, Members Only',
    metaDescription:
      'Sorry, but the indoor basketball court in Lavington at Nairobi International School is members only. Here is what that means, plus open courts nearby.',
    intro:
      "Nairobi International School (NIS) has an indoor basketball court in Lavington, and it's members only. That's the catch: you can't just turn up with a ball. Here's what we know about access, and where to play if you're not on the list.",
  },
  {
    id: 'german-school-nairobi',
    slug: 'german-international-school-gigiri',
    shortName: 'German International School',
    area: 'Gigiri',
    focusKeyword: 'indoor basketball court in Gigiri',
    sentiment: 'positive',
    hook: 'A great rainy-day option: one of only four indoor courts on the Splinters map.',
    metaTitle: 'Indoor Basketball Court in Gigiri: A Great Rainy-Day Option',
    metaDescription:
      'The indoor basketball court in Gigiri sits at German International School, opposite Village Market. Check access and directions before you go.',
    intro:
      'German International School, opposite Village Market, has an indoor basketball court in Gigiri, one of only four indoor courts on the Splinters map. Access rules for outside players are [not yet confirmed], so check before you travel.',
  },
  {
    id: 'komarock-court',
    slug: 'komarock-basketball-court',
    shortName: 'Komarock',
    area: 'Komarock',
    focusKeyword: 'basketball court in Komarock',
    sentiment: 'positive',
    hook: 'A neighbourhood court in Eastlands. Come and win your next game.',
    metaTitle: 'Basketball Court in Komarock: Come Win Your Next Game',
    metaDescription:
      'Looking for a basketball court in Komarock? Get the map pin, directions and the closest courts in Eastlands. Played here? Tell us how the run went.',
    intro:
      "This is the basketball court in Komarock on the Splinters map, a neighbourhood court in Eastlands. We haven't visited yet, so this page sticks to what we know for sure: where it is and how to get there.",
  },
  {
    id: 'diwopa',
    slug: 'diwopa-basketball-court',
    shortName: 'Diwopa',
    area: null,
    focusKeyword: 'Diwopa basketball court',
    sentiment: 'positive',
    hook: 'Your next great run could be one phone call away.',
    metaTitle: 'Diwopa Basketball Court Nairobi: Your Next Great Run',
    metaDescription:
      'Directions, contact and nearby courts for Diwopa basketball court in Nairobi. Call ahead on 0711 321691 and find out when the next great run is on.',
    intro:
      "Diwopa basketball court is on the Splinters map with a phone line you can call before you go: 0711 321691. We haven't confirmed the exact neighbourhood yet [area to confirm], so use the map pin and directions below.",
  },
  {
    id: 'kq-pride',
    slug: 'kq-pride-public-basketball-court',
    shortName: 'KQ Pride',
    area: null,
    focusKeyword: 'KQ Pride public basketball court',
    sentiment: 'positive',
    hook: 'A public court with a proud name. Bring your best game.',
    metaTitle: 'KQ Pride Public Basketball Court: Bring Your Best Game',
    metaDescription:
      'Find the KQ Pride public basketball court in Nairobi: map pin, directions and the nearest courts. Bring your best game and tell us how it went.',
    intro:
      'The KQ Pride public basketball court is a named public court on the Splinters map in Nairobi [area to confirm]. Here is how to get there, what to bring and what else is close by.',
  },
  {
    id: 'umama-play-ground',
    slug: 'umama-play-ground',
    shortName: 'Umama Play Ground',
    area: null,
    focusKeyword: 'Umama Play Ground basketball court',
    sentiment: 'positive',
    hook: 'Call ahead, then play hard.',
    metaTitle: 'Umama Play Ground Basketball Court: Call Ahead, Play Hard',
    metaDescription:
      'Umama Play Ground basketball court in Nairobi: call 0737 618888 before you go, get directions and find nearby courts. Call ahead, then play hard.',
    intro:
      "Umama Play Ground basketball court is on the owner's list of Nairobi courts, with a phone line you can call: 0737 618888. We're still adding its map pin [location to confirm], so call ahead before you travel.",
  },
  {
    id: 'good-testimony',
    slug: 'good-testimony-basketball-court',
    shortName: 'Good Testimony',
    area: null,
    focusKeyword: 'Good Testimony basketball court',
    sentiment: 'positive',
    hook: 'Make the trip count. Bring a ball and a friend.',
    metaTitle: 'Good Testimony Basketball Court: Make the Trip Count',
    metaDescription:
      'Good Testimony basketball court in Nairobi: map pin, directions and nearby courts. Make the trip count, then tell us how the game went.',
    intro:
      'Good Testimony basketball court (full name: Good Testimony International Basketball Court) is on the Splinters map in Nairobi [area to confirm]. Use the pin and directions below to get there.',
  },
  {
    id: 'kasarani-indoor-arena',
    slug: 'kasarani-indoor-arena',
    shortName: 'Kasarani Indoor Arena',
    area: 'Kasarani',
    focusKeyword: 'indoor basketball court in Kasarani',
    sentiment: 'positive',
    hook: 'Big-stage hoops at Moi International Sports Centre.',
    metaTitle: 'Indoor Basketball Court in Kasarani: Big-Stage Hoops',
    metaDescription:
      'Kasarani Indoor Arena is the indoor basketball court in Kasarani at Moi International Sports Centre. Directions, contact and nearby courts.',
    intro:
      "Kasarani Indoor Arena, at Moi International Sports Centre, is the indoor basketball court in Kasarani and one of only four indoor courts on the Splinters map. It's a big-stage venue, so call 020 2390500 to check what's on before you travel.",
  },
  {
    id: 'usiu-court',
    slug: 'usiu-basketball-court',
    shortName: 'USIU',
    area: null,
    focusKeyword: 'USIU basketball court',
    sentiment: 'negative',
    hook: "You won't like hearing this, but campus courts play harder than you think. Students run all day and make you work for every bucket.",
    hookDraft: true,
    metaTitle: "USIU Basketball Court: You Won't Like Hearing This",
    metaDescription:
      "You won't like hearing this, but the USIU basketball court is a campus court where students play hard and fast. Get directions and nearby courts.",
    intro:
      "The USIU basketball court sits on the USIU-Africa campus. Campus courts have a reputation: students play hard, run all day and don't care who you are. Whether outside players can get on is [not yet confirmed].",
  },
  {
    id: 'langata-down',
    slug: 'langata-down-basketball-court',
    shortName: 'Langata Down',
    area: 'Langata',
    focusKeyword: 'Langata Down basketball court',
    sentiment: 'positive',
    hook: 'Your guide to a great run in Langata.',
    metaTitle: 'Langata Down Basketball Court: Your Guide to a Great Run',
    metaDescription:
      'Everything we know about Langata Down basketball court: how to find it, how to get a game and the closest courts. Your guide to a great run.',
    intro:
      "Langata Down basketball court is one of the courts Nairobi players look up when they want a game in Langata. We're still adding its exact map pin [location to confirm], so use the directions link below and tell us if you play there.",
  },
  {
    id: 'kenya-academy-of-sports',
    slug: 'kenya-academy-of-sports-basketball-court',
    shortName: 'Kenya Academy of Sports',
    area: 'Kasarani',
    focusKeyword: 'Kenya Academy of Sports basketball court',
    sentiment: 'positive',
    hook: 'Sharpen your game where athletes train.',
    metaTitle: 'Kenya Academy of Sports Basketball Court: Sharpen Your Game',
    metaDescription:
      'The Kenya Academy of Sports basketball court in Kasarani: directions, access info and nearby courts. Sharpen your game [access to confirm].',
    intro:
      'The Kenya Academy of Sports basketball court is in the Kasarani sports complex area on the Splinters map. Whether it is open to walk-in players is [not yet confirmed], so check before you go.',
  },
  {
    id: 'kobe-court',
    slug: 'kobe-basketball-court-kiungani-road',
    shortName: 'Kobe',
    area: null,
    focusKeyword: 'Kobe basketball court',
    sentiment: 'positive',
    hook: 'A court with a name to live up to. Bring your best shot.',
    metaTitle: 'Kobe Basketball Court, Kiungani Road: Bring Your Best Shot',
    metaDescription:
      'Kobe basketball court on Kiungani Road, Nairobi: phone 0728 445897, directions and nearby courts. Call ahead and bring your best shot.',
    intro:
      "Kobe basketball court is on Kiungani Road in Nairobi, and it's on the owner's list with a phone line: 0728 445897. We're still adding its map pin [location to confirm], so call ahead before you travel.",
  },
  {
    id: 'absa-sports-club',
    slug: 'absa-sports-club-basketball-court',
    shortName: 'ABSA Sports Club',
    area: 'Thika Road',
    focusKeyword: 'ABSA Sports Club basketball court',
    sentiment: 'positive',
    hook: 'A sports club court off Thika Road. Bring your A-game.',
    metaTitle: 'ABSA Sports Club Basketball Court: Bring Your A-Game',
    metaDescription:
      'ABSA Sports Club basketball court in Utalii, off Thika Road: phone 0722 766056, directions and nearby courts. Bring your A-game.',
    intro:
      "The ABSA Sports Club basketball court is at ABSA Bank Sports Club in Utalii, off Thika Road. It's a club venue, so call 0722 766056 to check access [not yet confirmed] before you go.",
  },
  {
    id: 'parklands-sports-club',
    slug: 'parklands-sports-club',
    shortName: 'Parklands Sports Club',
    area: 'Parklands',
    focusKeyword: 'basketball court in Parklands',
    sentiment: 'negative',
    hook: "The part people leave out about the Sunday run: it's a members club.",
    metaTitle: 'Basketball Court in Parklands: The Part People Leave Out',
    metaDescription:
      'Here is the part people leave out: the basketball court in Parklands hosts the Splinters Sunday 6PM run, and it is a members club. Read this first.',
    intro:
      "Parklands Sports Club is the basketball court in Parklands where the Splinters Sunday run happens, at 6PM. It's a members club, so you can't just walk in off Parklands Road. Here's what to know before you go.",
  },
  {
    id: 'nyayo-indoor-arena',
    slug: 'nyayo-indoor-arena',
    shortName: 'Nyayo Indoor Arena',
    area: 'Nyayo',
    focusKeyword: 'Nyayo indoor basketball court',
    sentiment: 'positive',
    hook: 'Big arena, bigger games.',
    metaTitle: 'Nyayo Indoor Basketball Court: Big Arena, Bigger Games',
    metaDescription:
      'The Nyayo indoor basketball court at Nyayo National Stadium is one of four indoor courts on the Splinters map. Get directions and nearby courts.',
    intro:
      'The Nyayo indoor basketball court is inside the indoor arena at Nyayo National Stadium, and one of only four indoor courts on the Splinters map. Access for pickup players is [not yet confirmed], so check before you go.',
  },
  {
    id: 'basketball-pitch-pw42',
    slug: 'basketball-pitch-nairobi',
    shortName: 'this court',
    area: null,
    focusKeyword: 'basketball pitch in Nairobi',
    sentiment: 'positive',
    hook: 'Help us name this court.',
    metaTitle: 'Basketball Pitch in Nairobi: Help Us Name This Court',
    metaDescription:
      'An unnamed basketball pitch in Nairobi on the Splinters map. Know its name or played here? Tell us and help other players find a great game.',
    intro:
      "This basketball pitch in Nairobi is on Google Maps with no name, so we don't know much about it yet. If you know it, tell us and we'll add the details.",
    noindex: true, // no name, no area: too thin to rank. Index once the owner adds details.
  },
  {
    id: 'active-nation',
    slug: 'active-nation-basketball-academy',
    shortName: 'Active Nation',
    area: null,
    focusKeyword: 'Active Nation basketball academy',
    sentiment: 'positive',
    hook: 'Level up your game.',
    metaTitle: 'Active Nation Basketball Academy: Level Up Your Game',
    metaDescription:
      'Active Nation basketball academy at Marist International University College: call 0718 082452, get directions and find nearby courts.',
    intro:
      "Active Nation basketball academy is listed at Marist International University College, with a phone line you can call: 0718 082452. We're still adding its map pin [location to confirm], so call ahead before you travel.",
  },
  {
    id: 'cba-court',
    slug: 'cba-basketball-court-kawangware',
    shortName: 'CBA',
    area: 'Kawangware',
    focusKeyword: 'basketball court in Kawangware',
    sentiment: 'positive',
    hook: 'A neighbourhood court. Come get your run in.',
    metaTitle: 'Basketball Court in Kawangware: Come Get Your Run In',
    metaDescription:
      'CBA is the basketball court in Kawangware on the Splinters list. Call 0704 744552, get directions and find nearby courts. Come get your run in.',
    intro:
      "CBA Basketball Court is the basketball court in Kawangware on the owner's list, with a phone line: 0704 744552. We're still adding its map pin [location to confirm], so call ahead before you travel.",
  },
  {
    id: 'state-house-girls',
    slug: 'state-house-girls-basketball-court',
    shortName: 'State House Girls',
    area: null,
    focusKeyword: 'State House Girls basketball court',
    sentiment: 'negative',
    hook: "It's a school court, so don't just show up. Call first.",
    metaTitle: "State House Girls Basketball Court: Don't Just Show Up",
    metaDescription:
      'The State House Girls basketball court is a school court on State House Road. Call 0723 553455 about access first, then get directions.',
    intro:
      "The State House Girls basketball court is at State House Girls on State House Road. It's a school court, so access for outside players is [not yet confirmed]: call 0723 553455 before you go.",
  },
  {
    id: 'jaffery-sports-club',
    slug: 'jaffery-sports-club-basketball-court',
    shortName: 'Jaffery Sports Club',
    area: null,
    focusKeyword: 'Jaffery Sports Club basketball court',
    sentiment: 'positive',
    hook: 'Ready when you are.',
    metaTitle: 'Jaffery Sports Club Basketball Court: Ready When You Are',
    metaDescription:
      'Jaffery Sports Club basketball court on Naushad Merali Drive, Nairobi: phone 0140 641604, directions and nearby courts. Ready when you are.',
    intro:
      "The Jaffery Sports Club basketball court is at Nairobi Jaffery Sports Club on Naushad Merali Drive. It's a club venue, so call 0140 641604 about access [not yet confirmed] before you go.",
  },
  {
    id: 'mow-sports-club',
    slug: 'mow-sports-club-basketball-court',
    shortName: 'MoW Sports Club',
    area: null,
    focusKeyword: 'MoW Sports Club basketball court',
    sentiment: 'positive',
    hook: 'Your next favourite run might be here.',
    metaTitle: 'MoW Sports Club Basketball Court: Your Next Favourite Run',
    metaDescription:
      'MoW Sports Club basketball court in Nairobi: what we know, how to get there and nearby courts. Your next favourite run might be here.',
    intro:
      "The MoW Sports Club basketball court is on the owner's list of Nairobi courts. We're still adding its location and contact details [to confirm], so tell us if you've played there.",
  },
]

export function getCourtSeo(slug: string): CourtSeo | undefined {
  return COURT_SEO.find(c => c.slug === slug)
}

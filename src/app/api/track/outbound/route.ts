import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createServiceClient } from '@/lib/supabase'
import { getClientIP, hashIP } from '@/lib/security'

// Logs a click on "Open with Uber" / "Open in Maps" from the court map.
// This counts how many people we SEND to Uber. Uber does not tell us whether a
// ride was actually booked (that needs an Uber partner/affiliate agreement).
const Body = z.object({
  target: z.enum(['uber', 'maps']),
  courtId: z.string().max(80),
  courtName: z.string().max(160),
  source: z.string().max(40).default('home_map'),
})

export async function POST(req: NextRequest) {
  let body: z.infer<typeof Body>
  try {
    // sendBeacon posts text/plain, so parse the raw text ourselves
    body = Body.parse(JSON.parse(await req.text()))
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  const ua = req.headers.get('user-agent') ?? ''
  const { error } = await createServiceClient().from('outbound_clicks').insert({
    target: body.target,
    court_id: body.courtId,
    court_name: body.courtName,
    source: body.source,
    device: /mobi|android|iphone|ipad/i.test(ua) ? 'mobile' : 'desktop',
    ip_hash: await hashIP(getClientIP(req)),
  })
  if (error) console.error('[track/outbound]', error.message)
  return NextResponse.json({ ok: !error })
}

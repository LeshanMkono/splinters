/**
 * Google Maps "plus code" → latitude/longitude, with no API call.
 * Accepts full codes (6GCRPWM5+84X) and the short ones Google Maps shows
 * (PWM5+84X), which are resolved relative to Nairobi.
 * Algorithm: https://github.com/google/open-location-code (Apache-2.0 spec).
 */
const ALPHABET = '23456789CFGHJMPQRVWX'
const PAIR_RES = [20, 1, 0.05, 0.0025, 0.000125]
const NAIROBI: [number, number] = [-1.2864, 36.8172]
const VALID = /^[23456789CFGHJMPQRVWX]{2,8}\+[23456789CFGHJMPQRVWX]{0,7}$/

function encodeFull(lat: number, lng: number): string {
  let la = lat + 90
  let ln = lng + 180
  let out = ''
  for (const r of PAIR_RES) {
    const a = Math.floor(la / r)
    const b = Math.floor(ln / r)
    out += ALPHABET[a] + ALPHABET[b]
    la -= a * r
    ln -= b * r
  }
  return out.slice(0, 8) + '+' + out.slice(8)
}

function decodeFull(code: string): { lat: number; lng: number } {
  const c = code.replace('+', '')
  let lat = -90
  let lng = -180
  let latStep = 20
  let lngStep = 20
  for (let i = 0; i < Math.min(c.length, 10); i += 2) {
    const r = PAIR_RES[i / 2]
    lat += ALPHABET.indexOf(c[i]) * r
    lng += ALPHABET.indexOf(c[i + 1]) * r
    latStep = lngStep = r
  }
  for (let i = 10; i < c.length; i++) {
    const d = ALPHABET.indexOf(c[i])
    latStep /= 5
    lngStep /= 4
    lat += Math.floor(d / 4) * latStep
    lng += (d % 4) * lngStep
  }
  return { lat: lat + latStep / 2, lng: lng + lngStep / 2 }
}

/** Returns null if the text isn't a valid plus code. */
export function plusCodeToLatLng(input: string, ref: [number, number] = NAIROBI): { lat: number; lng: number } | null {
  const code = input.trim().split(/\s/)[0].toUpperCase()
  if (!VALID.test(code)) return null
  const sep = code.indexOf('+')
  if (sep === 8) {
    const p = decodeFull(code)
    return { lat: Number(p.lat.toFixed(6)), lng: Number(p.lng.toFixed(6)) }
  }
  if (sep % 2 !== 0) return null

  const pad = 8 - sep
  const res = Math.pow(20, 2 - pad / 2)
  const half = res / 2
  let { lat, lng } = decodeFull(encodeFull(ref[0], ref[1]).slice(0, pad) + code)
  if (ref[0] + half < lat && lat - res >= -90) lat -= res
  else if (ref[0] - half > lat && lat + res <= 90) lat += res
  if (ref[1] + half < lng) lng -= res
  else if (ref[1] - half > lng) lng += res
  return { lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)) }
}

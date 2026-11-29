'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import 'leaflet/dist/leaflet.css'
import 'leaflet-gesture-handling/dist/leaflet-gesture-handling.css'
import type { Map as LeafletMap, LayerGroup, MapOptions } from 'leaflet'
import type { MapCourt } from '@/lib/map-courts'

// Default view: central Nairobi (Westlands–CBD–Kileleshwa), zoomed in
const NAIROBI: [number, number] = [-1.2650, 36.8050]
const ORANGE = '#F4622A'
const NAVY = '#1B2B6B'

type Filter = 'all' | 'indoor' | 'outdoor'

const SETTING_LABEL: Record<MapCourt['setting'], string> = {
  indoor: 'Indoor',
  outdoor: 'Outdoor',
  unknown: 'Indoor/outdoor not confirmed',
}

function esc(s: string) {
  return s.replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]!)
}

export function uberLink(c: Pick<MapCourt, 'lat' | 'lng' | 'name'>) {
  return (
    'https://m.uber.com/ul/?action=setPickup&pickup=my_location' +
    `&dropoff[latitude]=${c.lat}&dropoff[longitude]=${c.lng}` +
    `&dropoff[nickname]=${encodeURIComponent(c.name)}`
  )
}

export function mapsLink(c: Pick<MapCourt, 'lat' | 'lng'>) {
  return `https://www.google.com/maps/dir/?api=1&destination=${c.lat},${c.lng}`
}

function pinHtml(verified: boolean) {
  const fill = verified ? ORANGE : '#FFFFFF'
  const dot = verified ? '#FFFFFF' : ORANGE
  return `<svg width="30" height="40" viewBox="0 0 30 40" aria-hidden="true" style="display:block;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))">
    <path d="M15 1C7.3 1 1 7.3 1 15c0 10.2 14 24 14 24s14-13.8 14-24C29 7.3 22.7 1 15 1z" fill="${fill}" stroke="${ORANGE}" stroke-width="2.5"/>
    <circle cx="15" cy="15" r="5.5" fill="${dot}"/>
  </svg>`
}

function popupHtml(c: MapCourt) {
  const status = c.verified
    ? `<span class="cm-badge cm-ok">✓ Verified by Splinters</span>`
    : c.approximate
      ? `<span class="cm-badge cm-warn">Pin location approximate</span>`
      : `<span class="cm-badge cm-warn">Not yet verified</span>`
  const track = (t: string) =>
    `data-track="${t}" data-court-id="${esc(c.id)}" data-court-name="${esc(c.name)}"`
  const phone = c.phone
    ? `<p class="cm-line">📞 <a class="cm-tel" href="tel:${esc(c.phone.replace(/[^\d+]/g, ''))}">${esc(c.phone)}</a></p>`
    : ''
  return `<div class="cm-pop">
    <p class="cm-name">${esc(c.name)}</p>
    <p class="cm-line">📍 ${esc(c.address)}</p>
    <p class="cm-line">🏀 ${SETTING_LABEL[c.setting]}</p>
    ${phone}
    ${c.note ? `<p class="cm-line cm-note">${esc(c.note)}</p>` : ''}
    ${c.pageSlug ? `<p class="cm-line"><a class="cm-tel" href="/courts/${esc(c.pageSlug)}">Court guide →</a></p>` : ''}
    ${c.membersOnly ? `<span class="cm-badge cm-members">Members only</span> ` : ''}${status}
    <div class="cm-actions">
      <a class="cm-btn cm-maps" href="${mapsLink(c)}" target="_blank" rel="noopener noreferrer" ${track('maps')}>Open in Maps</a>
      <a class="cm-btn cm-uber" href="${uberLink(c)}" target="_blank" rel="noopener noreferrer" ${track('uber')}>Open with Uber</a>
    </div>
  </div>`
}

function track(el: HTMLElement) {
  const payload = JSON.stringify({
    target: el.dataset.track,
    courtId: el.dataset.courtId,
    courtName: el.dataset.courtName,
    source: 'home_map',
  })
  try {
    // sendBeacon survives the page navigating away to Uber/Maps
    if (navigator.sendBeacon?.('/api/track/outbound', payload)) return
  } catch {}
  fetch('/api/track/outbound', { method: 'POST', body: payload, keepalive: true }).catch(() => {})
}

export default function CourtMapHero({ courts }: { courts: MapCourt[] }) {
  const elRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<LeafletMap | null>(null)
  const layerRef = useRef<LayerGroup | null>(null)
  const LRef = useRef<typeof import('leaflet') | null>(null)
  const [ready, setReady] = useState(false)
  const [filter, setFilter] = useState<Filter>('all')

  const shown = useMemo(
    () => courts.filter(c => filter === 'all' || c.setting === filter),
    [courts, filter],
  )

  // Create the map once (Leaflet touches `window`, so it's loaded client-side only)
  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const L = (await import('leaflet')).default
      ;(window as unknown as { L: typeof L }).L = L // gesture-handling plugin expects a global L
      const { GestureHandling } = await import('leaflet-gesture-handling')
      if (cancelled || !elRef.current || mapRef.current) return
      L.Map.addInitHook('addHandler', 'gestureHandling', GestureHandling)

      const map = L.map(elRef.current, {
        // phones: nudge north so Gigiri pins clear the filter buttons
        center: window.innerWidth < 640 ? [NAIROBI[0] + 0.01, NAIROBI[1]] : NAIROBI,
        zoom: 12.5,
        zoomSnap: 0.5,
        zoomControl: false,
        // one-finger swipes scroll the page on phones; ctrl/⌘+scroll zooms on desktop
        gestureHandling: true,
      } as MapOptions)
      L.control.zoom({ position: 'bottomright' }).addTo(map)
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map)

      // Count Uber / Maps clicks from any popup
      elRef.current.addEventListener('click', e => {
        const a = (e.target as HTMLElement).closest<HTMLElement>('a[data-track]')
        if (a) track(a)
      })

      LRef.current = L
      mapRef.current = map
      layerRef.current = L.layerGroup().addTo(map)
      setReady(true)
    })()
    return () => {
      cancelled = true
      mapRef.current?.remove()
      mapRef.current = null
    }
  }, [])

  // (Re)draw pins whenever the filter changes
  useEffect(() => {
    const L = LRef.current
    const map = mapRef.current
    const layer = layerRef.current
    if (!ready || !L || !map || !layer) return
    layer.clearLayers()
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    for (const c of shown) {
      const marker = L.marker([c.lat, c.lng], {
        title: c.name,
        alt: c.name,
        riseOnHover: true,
        icon: L.divIcon({ html: pinHtml(c.verified), className: 'cm-pin', iconSize: [30, 40], iconAnchor: [15, 39], popupAnchor: [0, -34] }),
      })
      marker.bindPopup(popupHtml(c), { maxWidth: 280, minWidth: 220, autoPanPaddingTopLeft: [16, 72], autoPanPaddingBottomRight: [16, 90] })
      // Desktop: hover opens the card (it stays open so the buttons can be clicked).
      // Phones/tablets: tap opens it (Leaflet's default click).
      if (canHover) marker.on('mouseover', () => marker.openPopup())
      marker.addTo(layer)
    }
  }, [ready, shown])

  const verifiedCount = shown.filter(c => c.verified).length

  return (
    <div className="relative w-full h-[64vh] min-h-[380px] max-h-[720px] bg-[#e8eef5]">
      <div ref={elRef} className="absolute inset-0 z-0" role="region" aria-label="Map of basketball courts in Nairobi" />

      {!ready && (
        <div className="absolute inset-0 z-[5] flex items-center justify-center bg-white">
          <p className="text-black text-xs font-mono uppercase tracking-[0.25em]">Loading Nairobi courts…</p>
        </div>
      )}

      {/* Filters + count */}
      <div className="absolute top-3 left-3 right-3 z-[500] flex items-start justify-between gap-2 pointer-events-none">
        <div className="flex gap-1.5 pointer-events-auto">
          {(['all', 'indoor', 'outdoor'] as Filter[]).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-wider shadow-md border-[1.5px] transition-colors"
              style={{
                background: filter === f ? ORANGE : '#FFFFFF',
                borderColor: filter === f ? ORANGE : '#FFFFFF',
                color: filter === f ? '#FFFFFF' : '#000000',
              }}
            >
              {f === 'all' ? 'All' : f === 'indoor' ? 'Indoor' : 'Outdoor'}
            </button>
          ))}
        </div>
        <div className="pointer-events-auto bg-white rounded-xl shadow-md px-3 py-1.5 text-center border-[1.5px]" style={{ borderColor: ORANGE }}>
          <div className="font-display text-2xl leading-none" style={{ color: NAVY }}>{shown.length}</div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-black">Courts</div>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-6 left-3 z-[500] bg-white rounded-lg shadow-md px-3 py-2 text-[11px] text-black space-y-1">
        <div className="flex items-center gap-2">
          <span className="inline-block w-3 h-3 rounded-full" style={{ background: ORANGE }} />
          Verified ({verifiedCount})
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block w-3 h-3 rounded-full bg-white border-2" style={{ borderColor: ORANGE }} />
          Not yet verified ({shown.length - verifiedCount})
        </div>
      </div>
    </div>
  )
}

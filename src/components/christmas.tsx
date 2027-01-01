import { useSyncExternalStore } from 'react'
import './christmas.css'

/**
 * Shared Christmas treatment — one window, used by the header, hero, section
 * headings, news banner, sponsor ticker and footer.
 *
 * Ran from 1 December 2026 to the end of 31 December 2026 (ended early, on
 * New Year's Day, instead of Twelfth Night), checked against the viewer's own clock, so it takes itself down with no redeploy. The
 * prerendered HTML never contains it. To bring it back, change these two dates.
 */

// Local-time window: 1 Dec 2026 00:00 → 1 Jan 2027 00:00.
const CHRISTMAS_START = new Date(2026, 11, 1).getTime()
const CHRISTMAS_END = new Date(2027, 0, 1).getTime()

function isChristmas(): boolean {
  const now = Date.now()
  return now >= CHRISTMAS_START && now < CHRISTMAS_END
}

/** Re-check each minute so an open tab drops the decorations when the window closes. */
function subscribe(onChange: () => void): () => void {
  const timer = window.setInterval(onChange, 60_000)
  return () => window.clearInterval(timer)
}

/** True only while the Christmas window is open, decided on the client. */
export function useChristmasActive(): boolean {
  return useSyncExternalStore(subscribe, isChristmas, () => false)
}

/** A string of twinkling fairy lights. Fills the width of its container. */
export function FairyLights({ className }: { className?: string }) {
  return (
    <div className={`xm-lights ${className ?? ''}`} aria-hidden="true">
      <span />
      <span />
    </div>
  )
}

/** Santa hat, drawn to sit on the corner of the crest. */
export function SantaHat({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 80" className={className} aria-hidden="true">
      <path d="M16 60C20 30 38 8 60 8c18 0 30 14 32 34-8-9-15-12-20-10 4 10 6 18 6 28Z" fill="#c8162c" />
      <path d="M60 8c18 0 30 14 32 34-8-9-15-12-20-10C70 22 66 13 60 8Z" fill="#96101f" />
      <rect x="8" y="55" width="78" height="18" rx="9" fill="#fff" />
      <path d="M14 69h64" stroke="#cfdbe8" strokeWidth="3" strokeLinecap="round" />
      <circle cx="91" cy="46" r="8.5" fill="#fff" />
    </svg>
  )
}

/** A present coming down on a parachute, for the hero. */
export function ParachutePresent({ canopy, box, ribbon }: { canopy: string; box: string; ribbon: string }) {
  return (
    <svg viewBox="0 0 60 86" aria-hidden="true">
      <path d="M4 26 24 60M56 26 36 60M30 26V58" stroke="#cdddf1" strokeWidth="1" fill="none" />
      <path d="M3 27a27 25 0 0 1 54 0q-4.5-5-9 0-4.5-5-9 0-4.5-5-9 0-4.5-5-9 0-4.5-5-9 0-4.5-5-9 0Z" fill={canopy} />
      <path d="M21 27C21 14 25 6 30 2c5 4 9 12 9 25q-4.5-5-9 0-4.5-5-9 0Z" fill="#fff" opacity=".85" />
      <rect x="18" y="62" width="24" height="20" rx="2" fill={box} />
      <path d="M27.5 62h5v20h-5zM18 69.5h24v4H18z" fill={ribbon} />
      <path d="M30 62c-3-7-10-6-9-2 .5 2 5 2 9 2Zm0 0c3-7 10-6 9-2-.5 2-5 2-9 2Z" fill={ribbon} />
    </svg>
  )
}

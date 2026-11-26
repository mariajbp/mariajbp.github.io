import { NAV } from './data.js'

// Channel 1 is the title screen, then one channel per menu item
export const CHANNELS = [['top', 'Menu'], ...NAV]

export const channelOf = (id) => CHANNELS.findIndex(([c]) => c === id) + 1

// Jump to a section like changing channel: static burst + OSD flash, then scroll
export function tune(id) {
  const el = document.getElementById(id)
  if (!el) return
  window.dispatchEvent(new CustomEvent('vcr:channel', { detail: id }))
  el.scrollIntoView()
  history.replaceState(null, '', `#${id}`)
}

export const glitch = () => window.dispatchEvent(new Event('vcr:glitch'))

const TAPE_SECONDS = 90 * 60

// Scroll position as a tape counter, H:MM:SS
export function tapeCounter(fraction) {
  const s = Math.round(Math.min(Math.max(fraction, 0), 1) * TAPE_SECONDS)
  const pad = (n) => String(n).padStart(2, '0')
  return `${Math.floor(s / 3600)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`
}

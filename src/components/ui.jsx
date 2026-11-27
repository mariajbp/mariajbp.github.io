import { ICONS, LINKS, isLive } from '../data.js'

export const H2 = ({ children }) => <h2 className="text-[52px] leading-none max-sm:text-[40px]">{children}</h2>

export const Small = ({ children, className = '' }) => <div className={`text-[22px] ${className}`}>{children}</div>

export const Body = ({ children }) => <p className="text-[24px] leading-[1.15]">{children}</p>

export function Bar({ pct, label }) {
  return (
    <div role="img" aria-label={label} className="h-[22px] border-[3px] border-fg p-[3px]">
      <div className="h-full bg-fg" style={{ width: `${pct}%` }} data-reveal />
    </div>
  )
}

// Pass src to swap the halftone placeholder for a real photo
export function Photo({ height, src, alt = '' }) {
  return (
    <div className="border-[3px] border-fg p-3" style={{ height }}>
      {src ? (
        <div className="vhs-photo relative size-full overflow-hidden">
          <img src={src} alt={alt} className="block size-full object-cover object-top" />
          <div aria-hidden="true" className="scan absolute inset-0" />
          <div aria-hidden="true" className="noise absolute inset-0 opacity-10" />
        </div>
      ) : <div className="halftone size-full" />}
    </div>
  )
}

export function ContactLinks({ className }) {
  return (
    <div className={className}>
      {LINKS.filter((l) => isLive(l.href)).map((l) => (
        <a key={l.label} href={l.href} className="lnk">{l.label}</a>
      ))}
    </div>
  )
}

const DOT = { 1: 'size-[30%]', 2: 'size-[58%]', 3: 'size-[90%]' }

// play: dots ripple like a tape running (always on, or 'hover' inside a .group)
export function PixIcon({ name, big, play }) {
  const rows = ICONS[name]
  const cols = rows[0].length
  return (
    <div
      aria-hidden="true"
      className={`grid ${big ? 'w-full max-w-[320px]' : 'w-[168px]'} ${play === 'hover' ? 'pix-hover' : play ? 'pix-play' : ''}`}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {[...rows.join('')].map((ch, i) => (
        <span key={i} className="flex aspect-square items-center justify-center" style={{ '--c': i % cols }}>
          {ch !== '.' && <i className={`block bg-current ${DOT[ch]}`} />}
        </span>
      ))}
    </div>
  )
}

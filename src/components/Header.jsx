import { useEffect, useState } from 'react'
import { NAV } from '../data.js'
import { tune } from '../vcr.js'

const swissTime = () =>
  new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Europe/Zurich' })

function Clock() {
  const [time, setTime] = useState(swissTime)
  useEffect(() => {
    const id = setInterval(() => setTime(swissTime()), 30000)
    return () => clearInterval(id)
  }, [])
  return <span>{time}</span>
}

// Highlight the section on screen, like the selected item in a VCR menu
function useActiveSection() {
  const [active, setActive] = useState(NAV[0][0])
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    NAV.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return active
}

export default function Header() {
  const active = useActiveSection()
  // VCR menu: arrows move the cursor, Enter (OK) selects
  const onNavKey = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    const links = [...e.currentTarget.querySelectorAll('a')]
    const i = links.indexOf(document.activeElement)
    if (!step || i < 0) return
    e.preventDefault()
    links[(i + step + links.length) % links.length].focus()
  }
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <div className="flex items-center gap-3.5">
          <span className="ok text-[22px]">OK</span>
          <svg width="44" height="26" viewBox="0 0 44 26" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
            <rect x="1.5" y="1.5" width="41" height="23" rx="5" />
            <circle cx="14" cy="13" r="4" />
            <circle cx="30" cy="13" r="4" />
            <line x1="14" y1="17" x2="30" y2="17" />
          </svg>
          <span>CH 01</span>
        </div>
        <span>▶ PLAY&nbsp;&nbsp;SWITZERLAND&nbsp;&nbsp;<Clock /></span>
      </div>

      <header id="top" className="inv px-4 py-2.5 text-center text-[clamp(34px,5vw,56px)] leading-none">
        <h1 className="font-normal">Maria Pires<br />Machine Learning Engineer</h1>
      </header>

      <nav aria-label="Sections" onKeyDown={onNavKey} className="sticky top-0 z-[3] -mt-6 flex flex-wrap gap-x-[18px] gap-y-2 bg-scr py-1.5 text-[32px]">
        {NAV.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => { e.preventDefault(); tune(id) }}
            aria-current={active === id ? 'true' : undefined}
            className={`group relative inline-flex min-h-11 items-center px-2.5 no-underline focus-visible:bg-hi focus-visible:text-scr focus-visible:outline-none ${active === id ? 'inv' : ''}`}
          >
            <span aria-hidden="true" className="absolute right-full hidden animate-blink text-fg group-hover:inline group-focus-visible:inline">▶</span>
            {label}
          </a>
        ))}
      </nav>
    </>
  )
}

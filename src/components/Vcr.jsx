import { useEffect, useState } from 'react'
import { CHANNELS, channelOf, tapeCounter, tune } from '../vcr.js'

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Power-on: static, then a blue PLAY screen. Once per visit; any key or click skips it.
export function Boot() {
  const [on, setOn] = useState(() => !sessionStorage.getItem('vcr-boot') && !reducedMotion())
  useEffect(() => {
    if (!on) return
    sessionStorage.setItem('vcr-boot', '1')
    const off = () => setOn(false)
    const t = setTimeout(off, 2300)
    addEventListener('keydown', off)
    addEventListener('pointerdown', off)
    return () => {
      clearTimeout(t)
      removeEventListener('keydown', off)
      removeEventListener('pointerdown', off)
    }
  }, [on])
  if (!on) return null
  return (
    <div aria-hidden="true" className="boot fixed inset-0 z-50 overflow-hidden bg-scr">
      <div className="boot-osd absolute inset-0 flex flex-col justify-between p-8 text-[clamp(28px,4vw,44px)]">
        <div className="flex justify-between"><span className="ok">OK</span><span>CH 01</span></div>
        <div className="text-center text-[clamp(64px,12vw,160px)] leading-none">▶ PLAY</div>
        <div className="flex justify-between"><span>0:00:00</span><span>SP</span></div>
      </div>
      <div className="noise boot-static absolute inset-0" />
    </div>
  )
}

const MODES = { PLAY: '▶ PLAY', FF: '▶▶ FF', REW: '◀◀ REW', PAUSE: '❚❚ PAUSE' }

// On-screen display: transport mode + tape counter from scrolling, channel flash + static on tune
export function Osd() {
  const [mode, setMode] = useState('PLAY')
  const [counter, setCounter] = useState('0:00:00')
  const [flash, setFlash] = useState(null)
  const [noisy, setNoisy] = useState(false)
  const [current, setCurrent] = useState(null) // { n, top }: channel on screen once the hero has scrolled away

  useEffect(() => {
    let lastY = scrollY
    let lastT = performance.now()
    let idle = setTimeout(() => setMode('PAUSE'), 3000)
    const onScroll = () => {
      const now = performance.now()
      const v = (scrollY - lastY) / Math.max(now - lastT, 1)
      lastY = scrollY
      lastT = now
      setMode(Math.abs(v) > 1.5 ? (v > 0 ? 'FF' : 'REW') : 'PLAY')
      setCounter(tapeCounter(scrollY / Math.max(document.documentElement.scrollHeight - innerHeight, 1)))
      const hero = document.querySelector('main > section')
      const on = CHANNELS.filter(([id]) => document.getElementById(id)?.getBoundingClientRect().top <= innerHeight * 0.45).pop()
      // sits just under the sticky nav, which wraps to several rows on phones
      const top = (document.querySelector('nav')?.getBoundingClientRect().bottom ?? 0) + 8
      setCurrent(hero && hero.getBoundingClientRect().bottom <= 0 && on ? { n: channelOf(on[0]), top } : null)
      clearTimeout(idle)
      idle = setTimeout(() => setMode('PAUSE'), 3000)
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => {
      removeEventListener('scroll', onScroll)
      clearTimeout(idle)
    }
  }, [])

  useEffect(() => {
    let tNoise, tFlash
    const burst = () => {
      if (reducedMotion()) return
      setNoisy(true)
      document.documentElement.classList.add('glitch')
      clearTimeout(tNoise)
      tNoise = setTimeout(() => {
        setNoisy(false)
        document.documentElement.classList.remove('glitch')
      }, 320)
    }
    const onChannel = (e) => {
      const n = channelOf(e.detail)
      setFlash({ n, label: CHANNELS[n - 1][1] })
      clearTimeout(tFlash)
      tFlash = setTimeout(() => setFlash(null), 1600)
      burst()
    }
    // Remote control: number keys change channel
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest('input, textarea, select')) return
      const ch = CHANNELS[Number(e.key) - 1]
      if (ch) tune(ch[0])
    }
    addEventListener('vcr:channel', onChannel)
    addEventListener('vcr:glitch', burst)
    addEventListener('keydown', onKey)
    return () => {
      removeEventListener('vcr:channel', onChannel)
      removeEventListener('vcr:glitch', burst)
      removeEventListener('keydown', onKey)
      clearTimeout(tNoise)
      clearTimeout(tFlash)
    }
  }, [])

  const barCh = flash ?? (current && { n: current.n, label: CHANNELS[current.n - 1][1] })
  return (
    <>
      {noisy && <div aria-hidden="true" className="noise pointer-events-none fixed inset-0 z-40 opacity-70" />}
      <div role="status" className="osd pointer-events-none fixed top-3 right-6 z-[5] text-right max-md:sr-only">
        {flash && (
          <>
            <div className="text-[clamp(44px,6vw,72px)] leading-none">CH {String(flash.n).padStart(2, '0')}</div>
            <div className="text-[28px]">{flash.label}</div>
          </>
        )}
      </div>
      {!flash && current && (
        <div aria-hidden="true" style={{ top: current.top }} className="osd pointer-events-none fixed right-6 z-[5] text-right leading-none max-md:hidden">
          <div className="text-[clamp(32px,4vw,48px)]">CH {String(current.n).padStart(2, '0')}</div>
          <div className="text-[22px]">{CHANNELS[current.n - 1][1]}</div>
        </div>
      )}
      {/* phones: a solid bar along the bottom with the channel on the right, so the OSD never sits on text */}
      <div aria-hidden="true" className="osd pointer-events-none fixed z-[5] flex gap-6 text-[24px] max-md:inset-x-0 max-md:bottom-0 max-md:items-baseline max-md:border-t-[3px] max-md:border-fg max-md:bg-scr max-md:px-6 max-md:py-1.5 md:bottom-3 md:left-6 md:text-[30px]">
        <span className={mode === 'PAUSE' ? 'animate-blink' : ''}>{MODES[mode]}</span>
        <span>{counter}</span>
        {barCh && <span className="ml-auto md:hidden">CH {String(barCh.n).padStart(2, '0')} {barCh.label}</span>}
      </div>
      <div aria-hidden="true" className="noise tracking pointer-events-none fixed inset-x-0 z-[2]" />
    </>
  )
}

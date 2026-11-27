import { useState } from 'react'
import { STOPS } from '../data.js'
import { Bar, Body, Photo, H2, Small } from './ui.jsx'
import { glitch } from '../vcr.js'

const TABS = [
  ['travel', 'Backpacking'],
  ['yoga', 'Yoga teacher training'],
]

function Panel({ id, active, children }) {
  return (
    <div id={`panel-${id}`} role="tabpanel" aria-labelledby={`tab-${id}`} hidden={!active} className="flex flex-wrap gap-8">
      {children}
    </div>
  )
}

const TEXT = 'min-w-0 flex flex-[999_1_480px] flex-col gap-[18px]'
const MEDIA = 'min-w-0 flex flex-[1_1_300px] flex-col gap-3'

export default function SideQuest() {
  const [tab, setTab] = useState('travel')
  const select = (id) => {
    if (id === tab) return
    setTab(id)
    glitch()
  }
  // ◀ ▶ step through tapes, like the arrow keys in a tablist should
  const step = (d) => {
    const i = TABS.findIndex(([id]) => id === tab)
    const next = TABS[(i + d + TABS.length) % TABS.length][0]
    select(next)
    return next
  }
  const onTabKey = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!d) return
    e.preventDefault()
    document.getElementById(`tab-${step(d)}`).focus()
  }
  return (
    <section id="sidequest" className="flex flex-col gap-[22px]">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <H2>Side quest</H2>
        <span aria-hidden="true">◀◀ BONUS FOOTAGE ▶▶</span>
      </div>

      <div role="tablist" aria-label="Side quest tapes" onKeyDown={onTabKey} className="flex flex-wrap gap-x-[18px] gap-y-2.5">
        {TABS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-controls={`panel-${id}`}
            aria-selected={tab === id}
            tabIndex={tab === id ? 0 : -1}
            onClick={() => select(id)}
            className={`min-h-12 cursor-pointer px-3.5 text-[32px] uppercase ${tab === id ? 'inv' : ''}`}
          >
            {label}
          </button>
        ))}
      </div>

      <Panel id="travel" active={tab === 'travel'}>
        <div className={TEXT}>
          <p className="text-[28px]">
            In December 2025 I pressed pause: left my job at Bosch and went backpacking. Seven months solo in 2026, from Hanoi to the Caucasus.
          </p>
          <div className="grid grid-cols-[110px_minmax(0,1fr)_auto] gap-x-4 gap-y-2.5 text-[26px] max-sm:grid-cols-[90px_minmax(0,1fr)] max-sm:[&>:nth-child(3n)]:col-start-2">
            {STOPS.flatMap(([stop, place, when]) => [
              <span key={stop} className="inv px-1.5 text-center">{stop}</span>,
              <span key={`${stop}-p`}>{place}</span>,
              <span key={`${stop}-w`}>{when}</span>,
            ])}
          </div>
          <Body>What it taught me: [YOUR TAKEAWAY, E.G. ADAPTING FAST, WORKING WITH PEOPLE FROM ANYWHERE].</Body>
        </div>
        <div className={MEDIA}>
          <Photo height={300} />
          <Small className="flex justify-between"><span>[TRAVEL PHOTO]</span><span>REC ●</span></Small>
          <div className="flex justify-center gap-[22px] text-[32px]">
            <button type="button" onClick={() => step(-1)} aria-label="Previous tape" className="cursor-pointer hover:text-hi">◀◀</button>
            <span aria-hidden="true">▶</span><span aria-hidden="true">❚❚</span>
            <button type="button" onClick={() => step(1)} aria-label="Next tape" className="cursor-pointer hover:text-hi">▶▶</button>
            <span aria-hidden="true">⏏</span>
          </div>
        </div>
      </Panel>

      <Panel id="yoga" active={tab === 'yoga'}>
        <div className={TEXT}>
          <p className="text-[28px]">
            I'm a certified yoga teacher: 200-hour Yoga Teacher Training in Rishikesh, India. [ONE LINE ON WHAT THE TRAINING WAS LIKE.]
          </p>
          <div className="grid grid-cols-[120px_minmax(0,1fr)_90px] items-center gap-x-4 gap-y-3">
            <span>HOURS</span><Bar pct={100} label="200 hours completed" /><span>200H</span>
          </div>
          <div className="flex flex-wrap gap-x-[18px] gap-y-1.5 text-[30px]">
            <span className="inv px-2">ASANA</span><span>PRANAYAMA</span><span>MEDITATION</span><span>TEACHING</span>
          </div>
          <Body>Why it's on an ML portfolio: [YOUR REASON, E.G. PATIENCE, EXPLAINING CLEARLY TO A ROOM, STAYING CALM UNDER PRESSURE].</Body>
          <Body>Also off-screen: hiking, crochet and knitting.</Body>
        </div>
        <div className={MEDIA}>
          <Photo height={300} />
          <Small className="flex justify-between"><span>[YTT PHOTO]</span><span>RISHIKESH</span></Small>
          <div className="text-right text-[40px] leading-[.95]">200:00:00<br />SP</div>
        </div>
      </Panel>
    </section>
  )
}

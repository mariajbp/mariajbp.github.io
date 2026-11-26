import { Fragment } from 'react'
import { CAREER, LANGUAGES, PROCESS, SIDE_A, SIDE_B, TOOLS, isLive } from '../data.js'
import { Bar, Body, ContactLinks, H2, Photo, PixIcon, Small } from './ui.jsx'

const MAIN = 'min-w-0 flex-[999_1_520px]'
const SIDE = 'min-w-0 flex flex-col'

export function Hero() {
  return (
    <section className="flex flex-wrap items-center gap-10">
      <div className={`${MAIN} flex flex-col gap-6`}>
        <div className="flex items-center gap-3 text-[28px]">
          <span aria-hidden="true" className="inline-block size-[18px] shrink-0 animate-blink rounded-full bg-rec motion-reduce:animate-none" />
          REC&nbsp;&nbsp;OPEN TO ML / AI ROLES · CH + RELOCATION
        </div>
        <h1 className="text-[clamp(60px,9vw,120px)] leading-[.88]">
          Models that<br />leave the<br /><span className="inv px-2.5">notebook</span>
        </h1>
        <p className="max-w-[640px]">
          ML engineer with 3+ years at Bosch — forecasting, ranking, computer vision and NLP, from SAP data to deployed
          models and live A/B tests. Now building LLM agents and RAG systems with proper evals.
        </p>
        <ContactLinks className="flex flex-wrap gap-x-7 gap-y-1 text-[28px]" />
      </div>
      <div className={`${SIDE} flex-[1_1_300px] items-center gap-3.5`}>
        <PixIcon name="forecast" big play />
        <Small>TAPE 000 — TRAINING…</Small>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" className="flex flex-wrap gap-10">
      <div className={`${MAIN} flex flex-col gap-5`}>
        <H2>Hello ;)<br />my name is Maria</H2>
        <p>
          Portuguese, based in Switzerland. At Robert Bosch (Braga, 2022—2025) my title was software engineer and my work was
          data science &amp; ML end to end: ingesting SAP data, engineering features, training and validating models,
          deploying them on-prem and building the dashboards people used.
        </p>
        <p>
          I write tests for everything (pytest), work in two-week sprints, and mentored an intern for six months. Before
          that: BSc + MSc in Software Engineering at Univ. do Minho, and vice-president of CeSIUM, the software
          engineering students' association.
        </p>
        <div className="mt-2 flex flex-col gap-3.5">
          <div className="text-[32px]">Language volume</div>
          <div className="grid grid-cols-[70px_minmax(0,1fr)_70px] items-center gap-x-4 gap-y-3">
            {LANGUAGES.map((l) => (
              <Fragment key={l.code}>
                <span>{l.code}</span>
                <Bar pct={l.pct} label={`${l.name}: ${l.label}`} />
                <span>{l.level}</span>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
      <div className={`${SIDE} flex-[1_1_320px] gap-3`}>
        {/* Real photo: put it in public/ and use <Photo height={420} src="/maria.jpg" alt="Maria Pires" /> */}
        <Photo height={420} />
        <Small className="flex justify-between"><span>[YOUR PHOTO]</span><span>TAPE 001</span></Small>
      </div>
    </section>
  )
}

export function Career() {
  return (
    <section id="career" className="flex flex-col gap-[18px]">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <H2>Career tape</H2>
        <div className="text-right text-[44px] leading-[.95]">2017 → NOW<br />SP</div>
      </div>
      <div aria-hidden="true" className="relative pt-[34px]">
        <div className="absolute top-0 left-[calc(94%-10px)] text-[30px] leading-none">▼</div>
        <div className="relative h-[34px] border-[3px] border-fg"><div className="absolute inset-y-0 left-0 right-[6%] bg-fg" data-reveal /></div>
        <div className="ticks mt-1 h-2.5" />
      </div>
      <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-5">
        {CAREER.map((c) => (
          <li key={c.when}>
            <div className="inv inline-block px-2">{c.when}</div>
            <div className="mt-1.5">{c.what}</div>
          </li>
        ))}
      </ol>
      <div className="flex justify-between text-[32px]"><span>BEGIN</span><span>NOW</span></div>
    </section>
  )
}

function TapeCard({ tape, tag, icon, title, body, stack, url }) {
  return (
    <article className="group flex flex-col gap-3 border-[3px] border-fg px-5 py-[18px] transition-colors hover:border-hi focus-within:border-hi">
      <div className="flex justify-between text-[22px]">
        <span className="inv px-1.5 group-hover:bg-hi group-focus-within:bg-hi">TAPE {tape}</span>
        <span className="group-hover:hidden group-focus-within:hidden">{tag}</span>
        <span aria-hidden="true" className="hidden group-hover:inline group-focus-within:inline">▶ PLAYING</span>
      </div>
      <PixIcon name={icon} play="hover" />
      <h3 className="text-[34px]">{title}</h3>
      <Body>{body}</Body>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2.5 text-[22px]">
        <span>{stack}</span>
        {url && isLive(url) && <a href={url} className="lnk"><span className="ok">OK</span>PLAY</a>}
      </div>
    </article>
  )
}

const GRID = 'grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-6'

export function Work() {
  return (
    <section id="work" className="flex flex-col gap-[22px]">
      <H2>Select tape</H2>
      <div className="text-[30px]">▶ Side A — industry · Robert Bosch 2022—2025</div>
      <div className={GRID}>{SIDE_A.map((t) => <TapeCard key={t.tape} {...t} />)}</div>
      <div className="mt-4 text-[30px]">▶ Side B — personal &amp; university</div>
      <div className={GRID}>{SIDE_B.map((t) => <TapeCard key={t.tape} {...t} />)}</div>
    </section>
  )
}

export function Process() {
  return (
    <section id="process" className="flex flex-col gap-[26px]">
      <H2>How I work</H2>
      {PROCESS.map((s) => (
        <div key={s.title} className="flex flex-col gap-2.5">
          <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 text-[32px]">
            <span>{s.title}</span><span aria-hidden="true">{s.sym}</span>
          </div>
          <div aria-hidden="true" className="flex h-[22px]">
            <div className="seg" style={{ flex: `0 0 ${s.pct}%` }} data-reveal />
            {s.pct < 100 && <div className="dash ml-2 h-1 flex-auto self-center" />}
          </div>
          <Body>{s.body}</Body>
        </div>
      ))}
    </section>
  )
}

export function Stack() {
  return (
    <section id="stack" className="flex flex-col gap-[22px]">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <H2>Toolbox</H2>
        <div aria-hidden="true" className="flex max-w-[560px] flex-[1_1_320px] items-center gap-3.5">
          <span>TRACKING</span>
          <div className="relative h-[18px] flex-auto border-[3px] border-fg">
            <div className="tracking-needle absolute inset-y-0.5 left-[62%] w-1 bg-fg" />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4 text-[30px]">
        {TOOLS.map(([lab, first, ...rest]) => (
          <div key={lab} className="flex flex-wrap items-center gap-x-[18px] gap-y-1.5">
            <span className="w-[140px] text-[24px] max-sm:w-full">{lab}</span>
            <span className="inv px-2">{first}</span>
            {rest.map((t) => <span key={t}>{t}</span>)}
          </div>
        ))}
      </div>
    </section>
  )
}

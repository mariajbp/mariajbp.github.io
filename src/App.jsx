import { useEffect } from 'react'
import Header from './components/Header.jsx'
import { Boot, Osd } from './components/Vcr.jsx'
import { About, Career, Hero, Process, Stack, Work } from './components/Sections.jsx'
import SideQuest from './components/SideQuest.jsx'
import Contact from './components/Contact.jsx'

// Bars and meters fill in when they reach the screen
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.dataset.on = ''
          io.unobserve(e.target)
        }
      }),
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  useReveal()
  return (
    <>
      <Boot />
      <Osd />
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <filter id="vhs-split" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" result="g" />
          <feOffset in="g" dx="4" result="gr" />
          <feColorMatrix in="gr" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
          <feOffset in="g" dx="-2" result="gc" />
          <feColorMatrix in="gc" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" result="c" />
          <feBlend in="r" in2="c" mode="screen" />
        </filter>
      </svg>
      <div aria-hidden="true" className="scan pointer-events-none fixed inset-0 z-[2]" />
      <div id="screen" className="relative z-[1] mx-auto flex max-w-[1180px] flex-col gap-14 px-6 pt-8 pb-10">
        <Header />
        <main className="flex flex-col gap-20 md:gap-32">
          <Hero />
          <About />
          <Career />
          <Work />
          <Process />
          <Stack />
          <SideQuest />
          <Contact />
        </main>
        <footer className="inv mb-12 px-3.5 py-2 text-[clamp(24px,3.2vw,38px)] leading-[1.05]">
          <div>Press (1-7) to change channel · (▲▼) in the menu and <span className="ok text-[.8em]">OK</span></div>
          <div className="flex flex-wrap justify-between gap-2">
            <span>Press <a href="#top" className="inv no-underline hover:bg-hi">(MENU)</a> to return</span>
            <span>© {new Date().getFullYear()} MARIA_PIRES</span>
          </div>
        </footer>
      </div>
    </>
  )
}

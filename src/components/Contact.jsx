import { LINKEDIN } from '../data.js'
import { Body, H2 } from './ui.jsx'

export default function Contact() {
  return (
    <section id="contact" className="flex flex-col gap-[18px]">
      <H2>Contact</H2>
      <p className="text-[32px] leading-[1.05]">Hiring an ML engineer? Let's talk.</p>
      <Body>Based in Switzerland · open to relocation.</Body>
      <div aria-hidden="true" className="seg h-5 w-[70%] max-w-[480px]" data-reveal />
      <a
        href={LINKEDIN}
        className="group inline-flex min-h-14 items-center gap-4 self-start bg-fg px-5 text-[36px] text-scr no-underline [text-shadow:1px_0_var(--color-scr)] hover:bg-hi hover:text-scr focus-visible:bg-hi"
      >
        <span className="ok text-[24px]">OK</span>
        <span>▶ LinkedIn</span>
        <span aria-hidden="true" className="animate-blink group-hover:inline hidden">_</span>
      </a>
    </section>
  )
}

'use client'

import { ScratchReveal } from '@/components/scratch-reveal'

export default function Page() {
  return (
    <main className="background-stage" aria-label="Radhika's portfolio home page. Scratch the illustration to reveal the second portrait.">
      <ScratchReveal onComplete={() => undefined} />
      <section className="hero-intro" aria-label="Introduction">
        <p className="hero-greeting">Hello,</p>
        <h1>I'm <span>Radhika</span><br />Suryawanshi</h1>
      </section>
      <p className="break-surface">BREAK THE SURFACE <span aria-hidden="true">↗</span></p>
    </main>
  )
}

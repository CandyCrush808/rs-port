'use client'

import { ScratchReveal } from '@/components/scratch-reveal'

export default function Page() {
  return (
    <main className="portfolio-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Aashi home">A.</a>
        <span className="header-note">INDEPENDENT CREATIVE DEVELOPER</span>
        <a className="contact-link" href="mailto:hello@aashi.design">LET&apos;S TALK <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero hero-image-only" id="home" aria-label="Scratch to reveal the second portrait">
        <div className="hero-art">
          <ScratchReveal onComplete={() => undefined} />
          <p className="art-caption"><span>AN INTRODUCTION, IN TWO PARTS</span><span>SCRATCH TO REVEAL</span></p>
        </div>
      </section>

      <footer className="site-footer">
        <span>© 2026 AASHI</span>
        <span>MADE SLOWLY, WITH INTENTION</span>
        <span>AVAILABLE FOR SELECT PROJECTS</span>
      </footer>
    </main>
  )
}

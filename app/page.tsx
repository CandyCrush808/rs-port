'use client'

import { useState } from 'react'
import { ScratchReveal } from '@/components/scratch-reveal'

export default function Page() {
  const [revealed, setRevealed] = useState(false)

  return (
    <main className="portfolio-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Aashi home">A.</a>
        <span className="header-note">INDEPENDENT CREATIVE DEVELOPER</span>
        <a className="contact-link" href="mailto:hello@aashi.design">LET&apos;S TALK <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> PERSONAL PORTFOLIO <span className="eyebrow-line" /></div>
          <div className="title-wrap">
            <h1 id="hero-title">Aashi<span className="title-period">.</span></h1>
            <span className="chapter-index" aria-label={`Portrait ${revealed ? '02' : '01'}`}>{revealed ? '02' : '01'}</span>
          </div>
          <p className="hero-description">A little corner of the internet, made with curiosity and care.</p>
          <div className="hero-meta"><span>DESIGN · CODE · DAYDREAMS</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
        <div className="hero-art">
          <ScratchReveal onComplete={() => setRevealed(true)} />
          <p className="art-caption"><span>AN INTRODUCTION, IN TWO PARTS</span><span>MOUSE / TOUCH TO REVEAL</span></p>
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

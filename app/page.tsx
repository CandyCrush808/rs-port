'use client'

import { useState } from 'react'
import { ScratchReveal } from '@/components/scratch-reveal'

const navigation = ['Home', 'About', 'Skills', 'Projects', 'Achievements', 'Contact']

export default function Page() {
  const [activeItem, setActiveItem] = useState('Home')

  return (
    <main className="portfolio-page">
      <section className="background-stage" id="home" aria-label="Radhika's portfolio home page. Scratch the illustration to reveal the second portrait.">
        <ScratchReveal onComplete={() => undefined} />
        <nav className="hero-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item}
              href={item === 'Home' ? '#home' : `#${item.toLowerCase()}`}
              className={activeItem === item ? 'is-active' : ''}
              aria-current={activeItem === item ? 'page' : undefined}
              onClick={() => setActiveItem(item)}
            >
              {item}
            </a>
          ))}
        </nav>
        <section className="hero-intro" aria-label="Introduction">
          <p className="hero-greeting">Hello,</p>
          <h1>I'm <span>Radhika</span><br />Suryawanshi</h1>
        </section>
        <p className="break-surface">BREAK THE SURFACE <span aria-hidden="true">↗</span></p>
      </section>

      <div className="word-marquee" aria-label="Dreamer, Thinker, Creator">
        <div className="word-marquee-track" aria-hidden="true">
          <div className="word-marquee-group">
            {Array.from({ length: 6 }, (_, index) => (
              <span className="marquee-phrase" key={index}>Dreamer <i>✦</i> Thinker <i>✦</i> Creator <i>✦</i></span>
            ))}
          </div>
          <div className="word-marquee-group">
            {Array.from({ length: 6 }, (_, index) => (
              <span className="marquee-phrase" key={index}>Dreamer <i>✦</i> Thinker <i>✦</i> Creator <i>✦</i></span>
            ))}
          </div>
        </div>
      </div>

      <section className="about-section" id="about" aria-labelledby="about-heading">
        <div className="about-inner">
          <p className="about-eyebrow">GET TO KNOW ME <span>— 01</span></p>
          <div className="about-content">
            <div className="about-heading-wrap">
              <h2 id="about-heading">A little<br /><em>about me.</em></h2>
              <span className="about-scribble" aria-hidden="true">✳</span>
            </div>
            <div className="about-copy">
              <p className="about-lead">Hey, I’m Radhika Suryawanshi.</p>
              <p>I’m a creative developer who enjoys bringing ideas to life through thoughtful design and technology. I’m drawn to building digital experiences that feel intuitive, expressive, and memorable.</p>
              <p>This portfolio is a glimpse into what I create, what I’m learning, and the ideas I’m excited to explore next.</p>
              <a className="about-back-link" href="#home" onClick={() => setActiveItem('Home')}>BACK TO THE TOP <span aria-hidden="true">↑</span></a>
            </div>
          </div>
          <div className="about-bottomline"><span>RADHIKA SURYAWANSHI</span><span>CURIOUS BY NATURE · CREATIVE BY CHOICE</span></div>
        </div>
      </section>
    </main>
  )
}

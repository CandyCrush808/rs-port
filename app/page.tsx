'use client'

import { useState } from 'react'
import { ScratchReveal } from '@/components/scratch-reveal'

const navigation = ['Home', 'About', 'Skills', 'Projects', 'Achievements', 'Contact']

export default function Page() {
  const [activeItem, setActiveItem] = useState('Home')

  return (
    <main className="background-stage" id="home" aria-label="Radhika's portfolio home page. Scratch the illustration to reveal the second portrait.">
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
    </main>
  )
}

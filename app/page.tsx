'use client'

import { useEffect, useState } from 'react'
import { ScratchReveal } from '@/components/scratch-reveal'

const navigation = ['Home', 'About', 'Skills', 'Projects', 'Achievements', 'Contact']

const skills = ['HTML & CSS', 'JavaScript', 'React', 'Next.js', 'TypeScript', 'UI / UX Design']
const projectCards = [
  { number: '01', title: 'A project in progress', detail: 'A space to introduce a project, the problem it solves, and the ideas behind the experience.' },
  { number: '02', title: 'Something I created', detail: 'Showcase the tools, technologies, and creative decisions that brought this work to life.' },
  { number: '03', title: 'More experiments', detail: 'A collection of experiments, explorations, and things I have enjoyed building.' },
]
const achievementCards = [
  { number: '01', title: 'Milestones', detail: 'Add a meaningful milestone, award, or recognition here.' },
  { number: '02', title: 'Learning & growth', detail: 'Highlight a course, certification, workshop, or learning achievement.' },
  { number: '03', title: 'Beyond the screen', detail: 'Share a competition, collaboration, or personal accomplishment.' },
]

export default function Page() {
  const [activeItem, setActiveItem] = useState('Home')

  useEffect(() => {
    const sectionIds = ['home', 'about', 'skills', 'projects', 'achievements', 'contact']
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
    if (!sections.length || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) {
        const match = navigation.find((item) => item.toLowerCase() === visible.target.id)
        if (match) setActiveItem(match)
      }
    }, {
      rootMargin: '-18% 0px -55% 0px',
      threshold: [0, 0.15, 0.35, 0.55, 0.75],
    })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <main className="portfolio-page">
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

      <section className="background-stage" id="home" aria-label="Radhika's portfolio home page. Scratch the illustration to reveal the second portrait.">
        <ScratchReveal onComplete={() => undefined} />
        <section className="hero-intro" aria-label="Introduction">
          <p className="hero-greeting">Hello,</p>
          <h1>I'm <span>Radhika</span><br />Suryawanshi</h1>
        </section>
        <p className="break-surface">BREAK THE SURFACE <span aria-hidden="true">↗</span></p>
      </section>

      <div className="word-marquee" aria-label="Dreamer, Thinker, Creator">
        <div className="word-marquee-track" aria-hidden="true">
          {[0, 1].map((group) => (
            <div className="word-marquee-group" key={group}>
              {Array.from({ length: 6 }, (_, index) => (
                <span className="marquee-phrase" key={index}>Dreamer <i>✦</i> Thinker <i>✦</i> Creator <i>✦</i></span>
              ))}
            </div>
          ))}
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

      <section className="portfolio-section skills-section" id="skills" aria-labelledby="skills-heading">
        <div className="section-inner">
          <p className="section-eyebrow">WHAT I WORK WITH <span>— 02</span></p>
          <div className="section-heading-row">
            <h2 id="skills-heading">Tools of<br /><em>my trade.</em></h2>
            <p className="section-intro">A growing toolkit for turning curious ideas into thoughtful digital experiences.</p>
          </div>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-item" key={skill}>
                <span className="skill-index">0{index + 1}</span>
                <span className="skill-name">{skill}</span>
                <span className="skill-star" aria-hidden="true">✳</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="portfolio-section projects-section" id="projects" aria-labelledby="projects-heading">
        <div className="section-inner">
          <p className="section-eyebrow">A FEW THINGS I’VE MADE <span>— 03</span></p>
          <div className="section-heading-row">
            <h2 id="projects-heading">Selected<br /><em>projects.</em></h2>
            <p className="section-intro">A home for the ideas, experiments, and digital experiences I bring to life.</p>
          </div>
          <div className="feature-grid">
            {projectCards.map((project) => (
              <article className="feature-card project-card" key={project.number}>
                <span className="feature-number">{project.number} / PROJECT</span>
                <div className="feature-art" aria-hidden="true"><span>✳</span></div>
                <h3>{project.title}</h3>
                <p>{project.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="portfolio-section achievements-section" id="achievements" aria-labelledby="achievements-heading">
        <div className="section-inner">
          <p className="section-eyebrow">SMALL WINS, BIG LESSONS <span>— 04</span></p>
          <div className="section-heading-row">
            <h2>Little<br /><em>victories.</em></h2>
            <p className="section-intro" id="achievements-heading">Progress is made of moments worth remembering — this is where they belong.</p>
          </div>
          <div className="achievement-list">
            {achievementCards.map((achievement) => (
              <article className="achievement-item" key={achievement.number}>
                <span className="achievement-number">{achievement.number}</span>
                <div><h3>{achievement.title}</h3><p>{achievement.detail}</p></div>
                <span className="achievement-mark" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section contact-page" id="contact" aria-labelledby="contact-heading">
        <div className="contact-page-content">
          <a className="contact-email" id="contact-heading" href="mailto:">EMAIL@GMAIL.COM</a>
          <div className="contact-socials">
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">linkedin</a>
            <a href="https://github.com/" target="_blank" rel="noreferrer">github</a>
            <a href="mailto:">email</a>
          </div>
          <a className="contact-orbit-link" href="mailto:" aria-label="Let's get in touch">
            <svg className="contact-orbit" viewBox="0 0 320 320" role="img" aria-hidden="true">
              <defs>
                <path id="contact-orbit-path" d="M160,160 m-126,0 a126,126 0 1,1 252,0 a126,126 0 1,1 -252,0" />
              </defs>
              <text textLength="790" lengthAdjust="spacing"><textPath href="#contact-orbit-path" startOffset="0%">LET’S GET IN TOUCH · LET’S GET IN TOUCH · </textPath></text>
            </svg>
            <span>OR JUST SAY<br />HELLO</span>
          </a>
          <p className="contact-page-note">HAVE A LOVELY DAY ✳</p>
        </div>
      </section>

      <div className="word-marquee more-to-come-marquee" aria-label="That's a Wrap, More to Come">
        <div className="word-marquee-track" aria-hidden="true">
          {[0, 1].map((group) => (
            <div className="word-marquee-group" key={group}>
              {Array.from({ length: 4 }, (_, index) => (
                <span className="marquee-phrase" key={index}>That’s a Wrap <i>✦</i> More to Come <i>✦</i></span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <footer className="site-footer say-hello-footer" aria-label="Portfolio footer">
        <div className="footer-hello">
          <div className="footer-hello-heading">
            <span className="footer-sticker footer-sticker-left">OPEN TO<br />NEW IDEAS ↗</span>
            <h2>SAY HELLO<span className="footer-hello-period">.</span></h2>
            <span className="footer-sticker footer-sticker-right">hey!</span>
          </div>
          <div className="footer-info-grid">
            <div className="footer-info-column footer-start-project">
              <p className="footer-label">START A PROJECT</p>
              <a className="footer-email-link" href="#contact">Have an idea?<br />Let’s talk. ↗</a>
              <a className="footer-book-link" href="#contact">GET IN TOUCH <span>↗</span></a>
            </div>
            <div className="footer-info-column">
              <p className="footer-label">PAGES</p>
              {navigation.map((item) => (
                <a key={item} href={item === 'Home' ? '#home' : `#${item.toLowerCase()}`} onClick={() => setActiveItem(item)}>{item.toUpperCase()}</a>
              ))}
            </div>
            <div className="footer-info-column">
              <p className="footer-label">WHAT I DO</p>
              <a href="#skills">FRONT-END DEVELOPMENT</a>
              <a href="#skills">UI / UX EXPLORATION</a>
              <a href="#projects">CREATIVE PROJECTS</a>
              <a href="#contact">COLLABORATIONS</a>
            </div>
            <div className="footer-info-column footer-social-column">
              <p className="footer-label">SAY HI</p>
              <a href="#contact">LET’S CONNECT ↗</a>
              <a href="#contact">HAVE A PROJECT IN MIND?</a>
              <p className="footer-location-note">MADE WITH CURIOSITY<br />AND A LITTLE BIT OF MAGIC ✳</p>
            </div>
          </div>
          <div className="footer-legal-line">
            <span>© {new Date().getFullYear()} RADHIKA SURYAWANSHA</span>
            <span>DESIGNED & BUILT WITH CARE</span>
            <a href="#home">BACK TO TOP ↑</a>
          </div>
        </div>
      </footer>
    </main>
  )
}

'use client'

import { useEffect, useState } from 'react'
import { ScratchReveal } from '@/components/scratch-reveal'

const navigation = ['Home', 'About', 'Skills', 'Projects', 'Achievements', 'Contact']

const skills = [
  { name: 'HTML & CSS', type: 'WEB BASICS', level: '90%', icon: '🧩', progress: 90 },
  { name: 'JavaScript', type: 'PROGRAMMING', level: '82%', icon: '⚡', progress: 82 },
  { name: 'React', type: 'LIBRARY', level: '78%', icon: '⚛️', progress: 78 },
  { name: 'Next.js', type: 'FRAMEWORK', level: '72%', icon: '▲', progress: 72 },
  { name: 'TypeScript', type: 'PROGRAMMING', level: '68%', icon: '💠', progress: 68 },
  { name: 'UI / UX Design', type: 'CREATIVE', level: '85%', icon: '🎨', progress: 85 },
]
const projectCards = [
  { number: '01', title: 'Falls', detail: 'A visual exploration of nature and immersive imagery.', image: 'https://images.unsplash.com/photo-1432400109172-6ce7b4c8e6c5?auto=format&fit=crop&w=1400&q=85' },
  { number: '02', title: 'Into the wild', detail: 'A quiet study of landscapes, colour, and atmosphere.', image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=85' },
  { number: '03', title: 'Forest notes', detail: 'An exploration of texture, light, and the natural world.', image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1400&q=85' },
  { number: '04', title: 'Mountain air', detail: 'A collection of places and moments worth remembering.', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85' },
  { number: '05', title: 'Open skies', detail: 'A little inspiration from the world outside the screen.', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85' },
]
const achievementCards = [
  { number: '01', title: 'Milestones', detail: 'A meaningful milestone, award, or recognition.', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=85' },
  { number: '02', title: 'Learning & growth', detail: 'Courses, certifications, workshops, and new skills.', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85' },
  { number: '03', title: 'Beyond the screen', detail: 'Competitions, collaborations, and personal wins.', image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=85' },
  { number: '04', title: 'Creative practice', detail: 'Experiments, ideas, and projects that keep me curious.', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85' },
  { number: '05', title: 'Next chapter', detail: 'More things to learn, build, and celebrate.', image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=85' },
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
          <div className="skill-shop">
            <div className="skill-shop-topline">
              <span className="skill-shop-title">SKILL SHOP</span>
              <span className="skill-shop-cat" aria-hidden="true">🐈</span>
              <span className="skill-shop-note">MY LITTLE TOOLKIT</span>
            </div>
            <div className="skill-shop-shelf">
              {skills.map((skill, index) => (
                <article className="skill-shop-card" key={skill.name} tabIndex={0}>
                  <span className="skill-shop-card-type">{skill.type}</span>
                  <div className="skill-shop-icon" aria-hidden="true">{skill.icon}</div>
                  <h3 className="skill-shop-name">{skill.name}</h3>
                  <div className="skill-shop-meter" aria-label={`${skill.name} proficiency: ${skill.level}`}>
                    <span style={{ width: `${skill.progress}%` }} />
                  </div>
                  <div className="skill-shop-card-footer">
                    <span>✦ {String(index + 1).padStart(2, '0')}</span>
                    <strong>{skill.level}</strong>
                  </div>
                </article>
              ))}
            </div>
            <p className="skill-shop-caption">COLLECTING SKILLS, ONE LITTLE STEP AT A TIME ✳</p>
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
          <div className="project-gallery" aria-label="Featured projects">
            {projectCards.map((project, index) => (
              <article
                className={`project-panel${index === 0 ? ' is-default-open' : ''}`}
                key={project.number}
                tabIndex={0}
                aria-label={`${project.title}. ${project.detail}`}
              >
                <div
                  className="project-panel-image"
                  style={{ backgroundImage: `url("${project.image}")` }}
                  role="img"
                  aria-label={project.title}
                />
                <div className="project-panel-shade" aria-hidden="true" />
                <div className="project-panel-caption">
                  <span className="project-panel-index">{project.number}</span>
                  <h3>{project.title}</h3>
                  <p>{project.detail}</p>
                </div>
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
          <div className="achievement-filmstrips" aria-label="Achievements film strips">
            {['forward', 'reverse'].map((direction) => (
              <div className={`achievement-filmstrip achievement-filmstrip-${direction}`} key={direction}>
                <div className="achievement-filmstrip-track">
                  {[0, 1].map((loop) => (
                    <div className="achievement-filmstrip-group" key={loop} aria-hidden={loop === 1}>
                      {achievementCards.map((achievement) => (
                        <article className="achievement-frame" key={achievement.number}>
                          <div
                            className="achievement-frame-image"
                            style={{ backgroundImage: `url("${achievement.image}")` }}
                            role="img"
                            aria-label={achievement.title}
                          />
                          <div className="achievement-frame-shade" aria-hidden="true" />
                          <div className="achievement-frame-caption">
                            <span className="achievement-number">{achievement.number}</span>
                            <div>
                              <h3>{achievement.title}</h3>
                              <p>{achievement.detail}</p>
                            </div>
                            <span className="achievement-mark" aria-hidden="true">✳</span>
                          </div>
                        </article>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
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

import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'
import SectionTitle from './SectionTitle.jsx'
import { usePreferences } from '../lib/preferencesContext.js'

const items = [
  {
    year: '2020 - 2024',
    title: 'Degree in Computer Science',
    org: 'Université Djillali Liabès, Algeria',
    desc: 'Studied software engineering, algorithms, databases and web development.',
    icon: 'fas fa-graduation-cap',
  },
  {
    year: '2024',
    title: 'Full-Stack Web Development',
    org: 'Self-taught + University Projects',
    desc: 'Built the university course platform — PHP, MySQL, email confirmation flows and authentication.',
    icon: 'fas fa-code',
  },
  {
    year: '2025',
    title: 'Retail POS System',
    org: 'Python · SQLite · PySide6',
    desc: 'Built a full point-of-sale application: credit ledgers, stock control, QR invoices and thermal receipt printing, shipped as a Windows executable.',
    icon: 'fas fa-cash-register',
  },
  {
    year: '2025',
    title: 'Solo Life — Desktop App',
    org: 'Tauri 2 · React 19 · TypeScript',
    desc: 'Shipped an offline-first habit tracker with its own XP and rank progression engine, 76 automated tests and native Windows installers.',
    icon: 'fas fa-desktop',
  },
  {
    year: 'Now',
    title: 'Open to Full-Stack Opportunities',
    org: 'Remote · Relocation available',
    desc: 'Looking for a team where I can keep shipping complete, well-tested systems.',
    icon: 'fas fa-paper-plane',
  },
]

export default function Timeline() {
  const railRef = useRef(null)
  const trackRef = useRef(null)
  const { t } = usePreferences()

  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        railRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section id="timeline" data-tint="violet" className="section">
      <div className="container-x">
        <SectionTitle number="02 — Journey" title="Journey" subtitle="Education & selected work" />

        <div ref={trackRef} className="relative">
          <div aria-hidden="true" className="timeline-rail">
            <span ref={railRef} className="timeline-rail__fill" />
          </div>

          <ol className="space-y-10 md:space-y-14">
            {items.map((item, index) => {
              const isRight = index % 2 === 1
              return (
                <li
                  key={`${item.title}-${item.year}`}
                  className="relative pl-14 md:grid md:grid-cols-2 md:gap-16 md:pl-0"
                >
                  <div
                    className={
                      isRight
                        ? 'md:col-start-2 md:pl-12'
                        : 'md:col-start-1 md:pr-12 md:text-right'
                    }
                  >
                    <article
                      data-reveal={isRight ? 'right' : 'left'}
                      className="group card-glass relative overflow-hidden p-6 transition-colors duration-500 hover:border-cyan-400/35"
                    >
                      <span
                        aria-hidden="true"
                        data-parallax="0.25"
                        className={`display pointer-events-none absolute -top-3 select-none text-[4.6rem] leading-none text-white/[0.045] ${
                          isRight ? 'right-3' : 'left-3'
                        }`}
                      >
                        {item.year}
                      </span>

                      <div
                        className={`relative flex items-center gap-3 ${
                          isRight ? '' : 'md:justify-end'
                        }`}
                      >
                        <span className="mono rounded-full border border-cyan-400/30 bg-cyan-400/[0.08] px-3 py-1 text-[9px] uppercase tracking-[0.18em] text-cyan-300">
                          {item.year}
                        </span>
                        <span className="mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
                          {t('chapter')} {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <h3 className="h-section relative mt-4 text-lg text-white md:text-xl">
                        {t(item.title)}
                      </h3>
                      <p className="relative mt-1.5 font-inter text-[12px] font-medium text-cyan-300/80">
                        {item.org}
                      </p>
                      <p className="relative mt-3 font-inter text-[13px] leading-relaxed text-slate-400">
                        {t(item.desc)}
                      </p>
                    </article>
                  </div>

                  <span aria-hidden="true" className="timeline-node">
                    <i className={`${item.icon} text-[13px]`} />
                  </span>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

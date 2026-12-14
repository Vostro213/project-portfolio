import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { smoothScrollTo } from '../lib/scroll'
import { usePreferences } from '../lib/preferencesContext.js'

const words = [
  'Tauri 2 · React 19 · TypeScript',
  'Python · SQLite · PySide6',
  'Desktop apps that ship as real binaries',
  'Systems with a real database behind them',
  'Clean architecture, covered by tests',
  'Available for new opportunities',
]

const stats = [
  { v: '~9,700', l: 'Lines across 3 projects' },
  { v: '76', l: 'Automated test cases' },
  { v: '3', l: 'Shipped applications' },
  { v: 'CI', l: 'Builds on every push' },
]

const chips = [
  { label: 'Tauri 2', className: 'right-[-0.5rem] top-6', parallax: '0.5' },
  { label: 'React 19', className: 'left-[-1.5rem] top-1/3', parallax: '0.3' },
  { label: 'SQLite', className: 'right-6 bottom-10', parallax: '0.42' },
]

const cvHref = `${import.meta.env.BASE_URL}Ishak-Cv-Professional.pdf`

export default function Hero() {
  const [display, setDisplay] = useState('')
  const [cursor, setCursor] = useState(true)
  const rootRef = useRef(null)
  const { t } = usePreferences()

  useEffect(() => {
    let wordIndex = 0
    let charIndex = 0
    let isDeleting = false
    let timeout

    function tick() {
      const current = words[wordIndex]
      if (isDeleting) {
        charIndex = Math.max(0, charIndex - 1)
      } else {
        charIndex = Math.min(current.length, charIndex + 1)
      }
      setDisplay(current.substring(0, charIndex))

      if (charIndex === current.length) {
        timeout = window.setTimeout(() => {
          isDeleting = true
          tick()
        }, 2200)
      } else if (charIndex === 0 && isDeleting) {
        isDeleting = false
        wordIndex = (wordIndex + 1) % words.length
        timeout = window.setTimeout(tick, 460)
      } else {
        const speed = isDeleting ? 34 : 66 + Math.random() * 34
        timeout = window.setTimeout(tick, speed)
      }
    }

    tick()
    return () => window.clearTimeout(timeout)
  }, [])

  useEffect(() => {
    const blink = window.setInterval(() => setCursor(value => !value), 530)
    return () => window.clearInterval(blink)
  }, [])

  useEffect(() => {
    const root = rootRef.current
    if (!root || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.set('.hero-line', { yPercent: 118 })
      gsap.set('.hero-fade', { autoAlpha: 0, y: 28 })
      gsap.set('.hero-card', { autoAlpha: 0, y: 56, rotateX: -10 })
      gsap.set('.hero-stat', { autoAlpha: 0, y: 18 })

      const timeline = gsap.timeline({ delay: 1.9, defaults: { ease: 'power4.out' } })
      timeline
        .to('.hero-line', { yPercent: 0, duration: 1.25, stagger: 0.12 })
        .to('.hero-fade', { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.09 }, '-=0.8')
        .to('.hero-card', { autoAlpha: 1, y: 0, rotateX: 0, duration: 1.1 }, '-=0.95')
        .to('.hero-stat', { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.07 }, '-=0.7')
    }, root)

    return () => ctx.revert()
  }, [])

  const goTo = event => {
    event.preventDefault()
    smoothScrollTo(event.currentTarget.getAttribute('href'), { offset: -8 })
  }

  return (
    <header
      id="home"
      ref={rootRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 md:pb-24 md:pt-32"
    >
      <span
        aria-hidden="true"
        className="display pointer-events-none absolute -right-12 top-24 select-none text-[24vw] leading-none text-outline opacity-[0.07]"
      >
        DEV
      </span>

      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
          <div>
            <p className="hero-fade eyebrow mb-6">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
              {t('heroAvailability')}
            </p>

            <h1 className="hero-name display text-white">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line block">{t('heroTitle')[0]}</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-line hero-accent block">{t('heroTitle')[1]}</span>
              </span>
            </h1>

            <p className="hero-fade mt-6 max-w-xl font-inter text-base leading-relaxed text-slate-400 sm:text-lg">
              {t('heroDescription')}
            </p>

            <div className="hero-fade mt-5 flex min-h-[1.6em] items-center gap-2.5 font-mono">
              <span className="text-cyan-400">&gt;</span>
              <span className="mono text-xs text-slate-200 sm:text-[13px]" aria-live="polite">
                {display}
              </span>
              <span
                aria-hidden="true"
                className={`text-cyan-400 transition-opacity duration-150 ${cursor ? 'opacity-100' : 'opacity-0'}`}
              >
                ▌
              </span>
            </div>

            <div className="hero-fade mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onClick={goTo}
                data-magnetic="0.16"
                className="btn-pill btn-solid"
              >
                <span>{t('seeWork')}</span>
                <i aria-hidden="true" className="fas fa-arrow-down text-[10px]" />
              </a>
              <a href="#approach" onClick={goTo} data-magnetic="0.16" className="btn-pill">
                <span>{t('howIBuild')}</span>
              </a>
              <a
                href={cvHref}
                download
                data-magnetic="0.16"
                className="btn-pill"
              >
                <i aria-hidden="true" className="fas fa-download text-[10px]" />
                <span>{t('downloadCV')}</span>
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:ml-auto">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 rounded-[2rem] bg-gradient-to-br from-cyan-500/20 via-transparent to-violet-500/20 blur-2xl"
            />

            {chips.map(chip => (
              <span
                key={chip.label}
                data-parallax={chip.parallax}
                className={`mono pointer-events-none absolute z-20 hidden rounded-full border border-white/15 bg-[#070c16]/90 px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] text-cyan-200 shadow-lg backdrop-blur sm:block ${chip.className}`}
              >
                {chip.label}
              </span>
            ))}

            <div
              data-tilt="5"
              className="hero-card card-glass relative z-10 overflow-hidden p-5 sm:p-6"
            >
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                <span className="h-2 w-2 rounded-full bg-amber-300/80" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                <span className="mono ml-2 text-[9px] uppercase tracking-[0.18em] text-slate-500">
                  saim@dev — zsh
                </span>
                <span className="ml-auto h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              </div>

              <div className="mt-5 space-y-2 font-mono text-[11px] leading-relaxed sm:text-xs">
                <p>
                  <span className="text-emerald-400">$</span>{' '}
                  <span className="text-slate-500">whoami</span>
                </p>
                <p className="text-slate-200">saim ishak — full-stack developer</p>
                <p className="pt-2">
                  <span className="text-emerald-400">$</span>{' '}
                  <span className="text-slate-500">cat stack.txt</span>
                </p>
                <p className="text-slate-300">tauri 2 · react 19 · typescript</p>
                <p className="text-slate-300">python · sqlite · rust · php</p>
                <p className="pt-2">
                  <span className="text-emerald-400">$</span>{' '}
                  <span className="text-slate-500">status</span>
                </p>
                <p className="text-cyan-300">
                  open to new opportunities<span className="animate-pulse">_</span>
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10">
                <div className="bg-[#070c16]/90 px-2 py-3 text-center">
                  <span className="display block text-2xl text-white">3</span>
                  <span className="mono block text-[8px] uppercase tracking-[0.14em] text-slate-500">
                    {t('Apps')}
                  </span>
                </div>
                <div className="bg-[#070c16]/90 px-2 py-3 text-center">
                  <span className="display block text-2xl text-white">76</span>
                  <span className="mono block text-[8px] uppercase tracking-[0.14em] text-slate-500">
                    {t('Tests')}
                  </span>
                </div>
                <div className="bg-[#070c16]/90 px-2 py-3 text-center">
                  <span className="display block text-2xl text-gradient">0</span>
                  <span className="mono block text-[8px] uppercase tracking-[0.14em] text-slate-500">
                    {t('Network calls')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-stat mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-4 md:mt-20">
          {stats.map(stat => (
            <div key={stat.l} className="bg-[#05070f]/70 px-5 py-5">
              <span className="display block text-2xl text-white sm:text-3xl">{stat.v}</span>
              <span className="mono mt-1 block text-[8px] uppercase tracking-[0.16em] text-slate-500 sm:text-[9px]">
                {t(stat.l)}
              </span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => smoothScrollTo('#about')}
          className="hero-fade mono group mx-auto mt-10 flex flex-col items-center gap-3 text-[9px] uppercase tracking-[0.32em] text-slate-500 transition-colors hover:text-cyan-300 md:mt-14"
          aria-label="Scroll to about section"
        >
          {t('scrollExplore')}
          <span className="relative block h-10 w-px overflow-hidden bg-white/15">
            <span className="absolute inset-x-0 top-0 block h-1/2 animate-[scrollCue_2.2s_ease-in-out_infinite] bg-cyan-400" />
          </span>
        </button>
      </div>
    </header>
  )
}

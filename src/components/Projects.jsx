import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { getLenis } from '../lib/scroll'
import SectionTitle from './SectionTitle.jsx'
import { usePreferences } from '../lib/preferencesContext.js'

const ease = [0.22, 1, 0.36, 1]
const asset = path => `${import.meta.env.BASE_URL}${path}`

const cases = [
  {
    tag: 'Desktop Application',
    title: 'Solo Life',
    subtitle: 'Tauri 2 + React 19 — offline-first habit tracker with an RPG progression system',
    body:
      'A desktop habit tracker built around an XP, level and rank progression loop, shipped as a native Windows binary with real NSIS and MSI installers. All game rules live in pure TypeScript functions that never touch React, which makes the whole rules engine testable in plain Node in under a second.',
    highlights: [
      'Game engine isolated in 509 lines of pure functions — no React imports, so the rules are unit-testable in isolation',
      '76 automated test cases written on node:assert/strict with zero test-framework dependencies, running TypeScript directly in Node',
      'Rust side is 25 lines: the backend registers plugins only, keeping the security surface minimal',
      'Content Security Policy locked to self; nine font files self-hosted so the app needs no network at all',
      'Corrupted saves are quarantined to a separate key rather than deleted, and the previous good save survives a failed write',
    ],
    note:
      'SQLite was evaluated and deliberately rejected — the pure-function rules engine could then be tested in plain Node instead of through the desktop shell. That trade-off is documented in the project notes.',
    chips: ['Tauri 2.12', 'React 19', 'TypeScript', 'Zustand', 'Tailwind v4', 'Vite 8', 'Rust'],
    metrics: [
      { v: '4,557', l: 'lines of TS/TSX' },
      { v: '76', l: 'test cases' },
      { v: '25', l: 'lines of Rust' },
      { v: '0', l: 'network calls' },
    ],
    gallery: [],
    link: null,
    liveUrl: null,
    usageProof: null,
    proofVideo: null,
  },
  {
    tag: 'Business Software',
    title: 'Retail POS System',
    subtitle: 'Python + SQLite — point-of-sale with credit ledgers, invoices and thermal printing',
    body:
      'A full point-of-sale and retail management application for the Algerian market, written right-to-left in Arabic. Covers the product catalogue, cash and credit sales, a debt collection ledger, stock control and profit reporting, packaged into a standalone Windows executable.',
    highlights: [
      '690-line data layer with 38 functions and zero UI imports — the database module never knows a widget exists',
      'Purchase cost is snapshotted onto each sale line, so historical profit reports stay correct after prices change',
      'Stock decrements use a guarded UPDATE with a row-count check, so a sale can never drive inventory negative',
      'Arabic shaping for PDF output via arabic-reshaper and python-bidi — correct glyph order on generated invoices',
      'Thermal receipt printing through raw ESC/POS commands over ctypes and winspool.drv, with no printing library',
      'QR-verified A4 invoices and Code128 barcode label sheets generated with Pillow',
    ],
    note:
      'Two front-ends were built against the same data layer — a PySide6 build that ships as the executable, and a Flet build used for development. Report and export features are exercised through the Flet build.',
    chips: ['Python 3.14', 'PySide6', 'Flet', 'SQLite', 'PyInstaller', 'Pillow', 'openpyxl'],
    metrics: [
      { v: '5,124', l: 'lines of Python' },
      { v: '38', l: 'DB functions' },
      { v: '5', l: 'related tables' },
      { v: '59 MB', l: 'single-file build' },
    ],
    gallery: [],
    link: null,
    liveUrl: null,
    usageProof: null,
    proofVideo: null,
  },
  {
    tag: 'Web Application',
    title: 'University Course Platform',
    subtitle: 'PHP + MySQL — course catalogue with authentication and email confirmation',
    body:
      'A university study platform where a static set of pages was replaced with a dynamic course platform backed by real data persistence, including a full sign-up flow and a user-facing profile system.',
    highlights: [
      'Sign-up flow with PHPMailer email confirmation',
      'User profiles with image upload, login and logout',
      'Course search bar with dynamic feature filtering',
      'Clean separation between UI logic and the PHP data layer',
    ],
    note:
      'Shipped incrementally against a local LAMP-style stack, then deployed through a GitHub Actions pipeline — the same pipeline that publishes this portfolio.',
    chips: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'CI/CD'],
    metrics: [
      { v: '4', l: 'core features' },
      { v: '1', l: 'email flow' },
      { v: '1', l: 'pipeline' },
      { v: 'Live', l: 'deployed' },
    ],
    gallery: [
      { img: 'cours1.png', caption: 'Course platform — features list and search' },
      { img: 'cours2.png', caption: 'Sign-up with PHPMailer email confirmation' },
      { img: 'cours3.png', caption: 'User profile, uploads and login/logout' },
    ],
    link: null,
    liveUrl: null,
    usageProof: null,
    proofVideo: null,
  },
]

function initialsOf(title) {
  return title
    .split(/\s+/)
    .map(word => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function ViewProject({ item, t }) {
  const inner = (
    <>
      <span>{t('viewCase')}</span>
      <i aria-hidden="true" className="fas fa-arrow-right text-[10px]" />
    </>
  )

  if (item.link) {
    return (
      <a
        href={item.link}
        target="_blank"
        rel="noreferrer"
        data-magnetic="0.16"
        className="btn-pill btn-solid"
      >
        {inner}
      </a>
    )
  }

  return (
    <span
      aria-disabled="true"
      title={`${t('proofSource')} — ${t('proofSlotReserved')}`}
      className="btn-pill cursor-not-allowed opacity-55"
    >
      {inner}
    </span>
  )
}

function ProjectVisual({ item, number, onOpen, t }) {
  const gallery = item.gallery ?? []
  const hasGallery = gallery.length > 0
  const hasVideo = Boolean(item.proofVideo)

  return (
    <div className="project-visual" data-reveal="scale">
      <div className="project-visual__frame" data-scale-scrub data-scale-scope>
        {hasGallery ? (
          <button
            type="button"
            onClick={() => onOpen(gallery, 0)}
            aria-label={`Open ${item.title} screenshots`}
            className="group absolute inset-0 z-[1] h-full w-full cursor-pointer"
          >
            <img
              src={asset(gallery[0].img)}
              alt={`${item.title} — ${gallery[0].caption}`}
              loading="lazy"
              data-parallax="0.14"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <span className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#05070f] via-transparent to-transparent" />
            <span className="mono pointer-events-none absolute inset-x-0 bottom-20 z-[2] mx-auto flex w-fit items-center gap-2 rounded-full border border-cyan-400/40 bg-[#05070f]/80 px-4 py-2 text-[9px] uppercase tracking-[0.18em] text-cyan-200 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
              <i aria-hidden="true" className="fas fa-images text-[10px]" />
              {t('screenshots')}
            </span>
          </button>
        ) : (
          <div className="project-art">
            <div aria-hidden="true" className="project-art__grid" />
            <span className="project-art__mark">{initialsOf(item.title)}</span>
            <span className="mono text-[9px] uppercase tracking-[0.3em] text-cyan-300/60">
              {item.tag}
            </span>
            <span className="mono text-[8px] uppercase tracking-[0.2em] text-slate-600">
              {t('mediaSlotReady')}
            </span>
            <div className="proof-thumbs" aria-hidden="true">
              <span>01 · UI</span>
              <span>02 · FLOW</span>
              <span>03 · DEMO</span>
            </div>
          </div>
        )}

        <span aria-hidden="true" className="project-visual__number">
          {number}
        </span>

        <div className="project-visual__meta">
          <span className="mono rounded-full border border-white/20 bg-[#05070f]/70 px-3 py-1 text-[8px] uppercase tracking-[0.18em] text-slate-200 backdrop-blur">
            {item.tag}
          </span>
        </div>

        <div className="project-visual__caption">
          <span className="mono text-[9px] uppercase tracking-[0.2em] text-cyan-200/90">
            {item.title}
          </span>
          <span className="mono text-[8px] uppercase tracking-[0.16em] text-slate-500">
            {hasGallery
              ? `${gallery.length} · ${t('screenshots')}`
              : hasVideo
                ? `DEMO · ${t('proofLinkLive')}`
                : t('mediaSlotReady')}
          </span>
        </div>
      </div>

      {hasGallery && (
        <div className="mt-3 grid grid-cols-3 gap-3">
          {gallery.map((shot, index) => (
            <button
              key={shot.img}
              type="button"
              onClick={() => onOpen(gallery, index)}
              aria-label={`Open screenshot: ${shot.caption}`}
              className="project-thumb group relative aspect-[16/10] overflow-hidden rounded-lg border border-white/10 bg-[#070c16]"
            >
              <img
                src={asset(shot.img)}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover opacity-70 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
              />
              <span className="mono absolute bottom-1.5 left-2 text-[8px] text-white/60">
                {String(index + 1).padStart(2, '0')}
              </span>
            </button>
          ))}
        </div>
      )}

      {hasVideo && (
        <video
          controls
          preload="metadata"
          src={asset(item.proofVideo)}
          aria-label={`${item.title} — ${t('proofLive')}`}
          className="proof-video mt-3"
        />
      )}
    </div>
  )
}

function ProofRow({ item, t }) {
  const gallery = item.gallery ?? []
  const slots = [
    {
      key: 'media',
      icon: 'fa-images',
      label: t('proofMedia'),
      value: gallery.length
        ? `${gallery.length} · ${t('screenshots')}`
        : item.proofVideo
          ? t('proofLinkLive')
          : t('proofSlotReserved'),
      ready: gallery.length > 0 || Boolean(item.proofVideo),
    },
    {
      key: 'source',
      icon: 'fa-code',
      label: t('proofSource'),
      value: item.link ? t('proofLinkLive') : t('proofSlotReserved'),
      href: item.link,
      ready: Boolean(item.link),
    },
    {
      key: 'live',
      icon: 'fa-globe',
      label: t('proofLive'),
      value: item.liveUrl
        ? t('proofLinkLive')
        : item.tag === 'Web Application'
          ? t('proofSlotReserved')
          : t('proofNotApplicable'),
      href: item.liveUrl,
      ready: Boolean(item.liveUrl),
    },
    {
      key: 'usage',
      icon: 'fa-chart-line',
      label: t('proofUsage'),
      value: item.usageProof ?? t('proofSlotReserved'),
      ready: Boolean(item.usageProof),
    },
  ]

  return (
    <div data-reveal className="proof-row">
      <span className="proof-row__eyebrow mono">{t('proofEyebrow')}</span>
      <div className="proof-row__grid">
        {slots.map(slot => {
          const content = (
            <>
              <i aria-hidden="true" className={`fas ${slot.icon} proof-slot__icon`} />
              <span className="proof-slot__text">
                <span className="proof-slot__label mono">{slot.label}</span>
                <span className="proof-slot__value">{slot.value}</span>
              </span>
              {slot.href && (
                <i aria-hidden="true" className="fas fa-arrow-up-right proof-slot__arrow" />
              )}
            </>
          )

          return slot.href ? (
            <a
              key={slot.key}
              href={slot.href}
              target="_blank"
              rel="noreferrer"
              className={`proof-slot ${slot.ready ? 'is-ready' : ''}`}
            >
              {content}
            </a>
          ) : (
            <div key={slot.key} className={`proof-slot ${slot.ready ? 'is-ready' : ''}`}>
              {content}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function ProjectChapter({ item, index, onOpen, t }) {
  const flipped = index % 2 === 1
  const number = String(index + 1).padStart(2, '0')

  return (
    <article
      className={`project-chapter ${flipped ? 'project-chapter--flip' : ''}`}
      data-parallax-scope
    >
      <ProjectVisual item={item} number={number} onOpen={onOpen} t={t} />

      <div className="project-copy">
        <div className="flex items-center gap-4" data-reveal>
          <span className="display text-4xl leading-none text-outline-cyan md:text-5xl">
            {number}
          </span>
          <span className="mono text-[9px] uppercase tracking-[0.24em] text-cyan-300/80">
            {item.tag}
          </span>
        </div>

        <h3
          data-reveal
          className="h-section mt-5 text-3xl leading-[1.02] text-white md:text-4xl lg:text-[2.9rem]"
        >
          {t(item.title)}
        </h3>

        <p data-reveal className="mt-3 font-inter text-[13px] leading-relaxed text-cyan-100/60">
          {t(item.subtitle)}
        </p>

        <p data-reveal className="mt-5 font-inter text-[13.5px] leading-relaxed text-slate-400">
          {t(item.body)}
        </p>

        <div data-reveal className="mt-6 flex flex-wrap gap-2">
          {item.chips.map(chip => (
            <span
              key={chip}
              className="mono rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[9px] uppercase tracking-[0.12em] text-slate-300 transition-colors duration-300 hover:border-cyan-400/40 hover:text-cyan-200"
            >
              {chip}
            </span>
          ))}
        </div>

        <div data-reveal className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-4">
          {item.metrics.map(metric => (
            <div key={metric.l} className="bg-[#070c16]/90 px-3 py-4">
              <span className="mono block text-sm font-semibold text-cyan-300">{metric.v}</span>
              <span className="mono mt-1 block text-[8px] uppercase leading-tight tracking-[0.12em] text-slate-500">
                {metric.l}
              </span>
            </div>
          ))}
        </div>

        <ProofRow item={item} t={t} />

        <ul data-reveal className="mt-8 space-y-2.5">
          {item.highlights.map(highlight => (
            <li
              key=              {t(highlight)}
              className="flex gap-3 font-inter text-[12.5px] leading-relaxed text-slate-400"
            >
              <i
                aria-hidden="true"
                className="fas fa-check mt-1 flex-none text-[9px] text-cyan-400/80"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div
          data-reveal
          className="mt-6 rounded-xl border border-amber-300/15 bg-amber-300/[0.04] p-5"
        >
          <span className="mono text-[8px] uppercase tracking-[0.24em] text-amber-200/80">
            {t('engineeringNote')}
          </span>
          <p className="mt-2 font-inter text-[12.5px] leading-relaxed text-slate-400">
            {t(item.note)}
          </p>
        </div>

        <div data-reveal className="mt-7 flex flex-wrap gap-3">
          <ViewProject item={item} t={t} />
          {item.liveUrl && (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noreferrer"
              data-magnetic="0.16"
              className="btn-pill"
            >
              <span>{t('proofLive')}</span>
              <i aria-hidden="true" className="fas fa-arrow-up-right text-[10px]" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

function Lightbox({ images, index, onClose, onPrev, onNext }) {
  useEffect(() => {
    function handleKey(event) {
      if (event.key === 'Escape') onClose()
      else if (event.key === 'ArrowRight') onNext()
      else if (event.key === 'ArrowLeft') onPrev()
    }

    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose, onNext, onPrev])

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const lenis = getLenis()
    lenis?.stop()
    return () => {
      document.body.style.overflow = previous
      lenis?.start()
    }
  }, [])

  const current = images[index]
  const multiple = images.length > 1

  const navButton =
    'absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#070c16]/85 text-slate-200 backdrop-blur transition-colors duration-300 hover:border-cyan-400/70 hover:text-cyan-200'

  return (
    <motion.div
      className="fixed inset-0 z-[130] flex items-center justify-center bg-[#03050b]/92 p-4 backdrop-blur-md sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Project screenshots"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close screenshots"
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#070c16]/85 text-slate-200 backdrop-blur transition-colors duration-300 hover:border-cyan-400/70 hover:text-cyan-200"
      >
        <i aria-hidden="true" className="fas fa-xmark" />
      </button>

      {multiple && (
        <>
          <button
            type="button"
            onClick={event => {
              event.stopPropagation()
              onPrev()
            }}
            aria-label="Previous image"
            className={`${navButton} left-2 sm:left-6`}
          >
            <i aria-hidden="true" className="fas fa-chevron-left" />
          </button>
          <button
            type="button"
            onClick={event => {
              event.stopPropagation()
              onNext()
            }}
            aria-label="Next image"
            className={`${navButton} right-2 sm:right-6`}
          >
            <i aria-hidden="true" className="fas fa-chevron-right" />
          </button>
        </>
      )}

      <motion.figure
        key={current.img}
        initial={{ opacity: 0, scale: 0.94, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.35, ease }}
        onClick={event => event.stopPropagation()}
        className="flex max-h-full max-w-4xl flex-col items-center gap-4"
      >
        <img
          src={asset(current.img)}
          alt={current.caption}
          className="max-h-[75vh] w-auto rounded-xl border border-white/15 object-contain shadow-2xl"
        />
        <figcaption className="text-center font-inter text-sm text-slate-300">
          {current.caption}
        </figcaption>
        {multiple && (
          <span className="mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
            {index + 1} / {images.length}
          </span>
        )}
      </motion.figure>
    </motion.div>
  )
}

export default function Projects() {
  const [lightbox, setLightbox] = useState(null)
  const { t } = usePreferences()

  const openLightbox = useCallback((images, index) => setLightbox({ images, index }), [])
  const closeLightbox = useCallback(() => setLightbox(null), [])
  const stepLightbox = useCallback(
    direction =>
      setLightbox(current =>
        current
          ? {
              ...current,
              index: (current.index + direction + current.images.length) % current.images.length,
            }
          : current
      ),
    []
  )
  const prevImage = useCallback(() => stepLightbox(-1), [stepLightbox])
  const nextImage = useCallback(() => stepLightbox(1), [stepLightbox])

  return (
    <section id="projects" data-tint="violet" className="section">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle number="05 — Selected Work" title="Projects" subtitle="Built and shipped" className="!mb-0" />
          <span className="mono mb-2 hidden text-[9px] uppercase tracking-[0.24em] text-slate-500 md:block">
            {t('shippedEndToEnd')}
          </span>
        </div>

        <div className="mt-14 border-t border-white/10">
          {cases.map((item, index) => (
            <ProjectChapter
              key={item.title}
              item={item}
              index={index}
              onOpen={openLightbox}
              t={t}
            />
          ))}
        </div>

        <p className="mono mx-auto mt-12 max-w-3xl text-center text-[9px] uppercase leading-relaxed tracking-[0.16em] text-slate-600">
          {t('proofNote')}
        </p>
      </div>

      <AnimatePresence>
        {lightbox && (
          <Lightbox
            images={lightbox.images}
            index={lightbox.index}
            onClose={closeLightbox}
            onPrev={prevImage}
            onNext={nextImage}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

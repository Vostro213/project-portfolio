import SectionTitle from './SectionTitle.jsx'
import { usePreferences } from '../lib/preferencesContext.js'

const columns = [
  {
    title: 'Frontend',
    icon: 'fas fa-palette',
    items: [
      'React 19 — hooks, state, effects',
      'TypeScript 6 — typed domain models',
      'JavaScript ES6+',
      'Zustand — state orchestration',
      'Tailwind CSS v4 & hand-written CSS',
      'Hand-rolled SVG charts, zero chart libs',
      'RTL / Arabic UI, CSS logical properties',
      'Responsive from 320px up',
    ],
  },
  {
    title: 'Backend & Desktop',
    icon: 'fas fa-server',
    items: [
      'Python 3.14 — PySide6 & Flet front-ends',
      'Tauri 2.12 — native desktop shell',
      'Rust — plugin registration, CSP',
      'SQLite — schema design & migrations',
      'PHP — procedural & OOP',
      'MySQL — relational modelling',
      'Atomic stock writes, guarded UPDATEs',
      'ctypes — raw ESC/POS device access',
    ],
  },
  {
    title: 'Engineering',
    icon: 'fas fa-shield-alt',
    items: [
      'Automated testing — 76 cases, no framework',
      'Fault injection in the test harness',
      'Pure-function rules engines',
      'Layered data access, UI-independent',
      'Git & GitHub',
      'GitHub Actions CI/CD on every push',
      'GitHub Pages deployment',
      'Content Security Policy hardening',
    ],
  },
  {
    title: 'Tooling & Domain',
    icon: 'fas fa-rocket',
    items: [
      'Vite 8 build tooling',
      'ESLint 10 — hooks & refresh rules',
      'PyInstaller — onefile & onedir builds',
      'Pillow, openpyxl, qrcode, python-barcode',
      'arabic-reshaper & python-bidi',
      'Linux & Windows internals',
      'Cybersecurity fundamentals, OWASP Top 10',
      'Technical documentation & architecture writing',
    ],
  },
]

const rowOne = ['REACT', 'TAURI', 'TYPESCRIPT', 'PYTHON', 'SQLITE', 'RUST']
const rowTwo = ['CLEAN ARCHITECTURE', '76 TESTS', 'CI / CD', 'RTL ARABIC', 'SHIP IT', 'NO SHORTCUTS']

function MarqueeRow({ words, reverse = false, duration = '42s' }) {
  const doubled = [...words, ...words]
  return (
    <div className={`marquee ${reverse ? 'marquee--reverse' : ''}`} aria-hidden="true">
      <div className="marquee__track" style={{ '--marquee-duration': duration }}>
        {doubled.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className={`marquee__item ${index % 2 === 1 ? 'marquee__item--fill' : ''}`}
          >
            {word}
            <span className="marquee__dot" />
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const { t } = usePreferences()

  return (
    <section id="skills" data-tint="cyan" className="section overflow-hidden">
      <div className="container-x">
        <SectionTitle number="03 — Stack" title="Skills" subtitle="Tools & technologies" />
      </div>

      <div className="mt-2 space-y-2 md:space-y-3">
        <MarqueeRow words={rowOne} duration="46s" />
        <MarqueeRow words={rowTwo} reverse duration="58s" />
      </div>

      <div className="container-x mt-12 md:mt-16">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {columns.map((column, index) => (
            <article
              key={column.title}
              data-reveal="scale"
              data-reveal-delay={String(index * 0.07)}
              data-tilt="5"
              className="skill-card card-glass group relative overflow-hidden p-6"
            >
              <div className="flex items-center justify-between">
                <span className="mono text-[9px] uppercase tracking-[0.24em] text-cyan-300/60">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/25 bg-cyan-400/10 text-cyan-300 transition-colors duration-500 group-hover:bg-cyan-400/20 group-hover:text-white">
                  <i className={`${column.icon} text-[13px]`} aria-hidden="true" />
                </span>
              </div>

              <h3 className="h-section mt-6 text-lg text-white">{t(column.title)}</h3>
              <span className="mt-3 block h-px w-12 bg-gradient-to-r from-cyan-400/70 to-transparent" />

              <ul className="mt-5 space-y-2.5">
                {column.items.map(item => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-inter text-[12px] leading-relaxed text-slate-400"
                  >
                    <span className="mt-[7px] h-1 w-1 flex-none rounded-full bg-cyan-400/70" />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-50"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

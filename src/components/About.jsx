import SectionTitle from './SectionTitle.jsx'
import { usePreferences } from '../lib/preferencesContext.js'

const facts = [
  { k: 'Based in', v: 'Sidi Bel Abbès, Algeria' },
  { k: 'Focus', v: 'Desktop apps & full-stack systems' },
  { k: 'Languages', v: 'Arabic · English · French' },
  { k: 'Work style', v: 'Remote-friendly, open to relocation' },
  { k: 'Core stack', v: 'Tauri · React · TypeScript · Python · SQLite' },
]

const certs = [
  { icon: 'fab fa-html5', label: 'HTML & CSS Fundamentals' },
  { icon: 'fab fa-js', label: 'JavaScript Essentials' },
  { icon: 'fab fa-react', label: 'React Basics' },
  { icon: 'fab fa-python', label: 'Python & Desktop Development' },
  { icon: 'fas fa-shield-alt', label: 'Cybersecurity Principles' },
  { icon: 'fas fa-pencil-ruler', label: 'UI/UX Design Introduction' },
]

const strengths = [
  'Rules engines isolated from the UI and covered by tests',
  'Data layers that never import a view framework',
  'Arabic RTL interfaces, including PDF and printed output',
  'Desktop apps packaged and installed as real binaries',
  'CI that refuses to ship a broken build',
]

const cvHref = `${import.meta.env.BASE_URL}Ishak-Cv-Professional.pdf`

export default function About() {
  const { t } = usePreferences()

  return (
    <section id="about" data-tint="cyan" className="section">
      <div className="container-x">
        <SectionTitle number="01 — About" title="About Me" subtitle="The person behind the work" />

        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          <aside className="h-fit lg:sticky lg:top-24">
            <div className="card-glass p-6 md:p-8" data-reveal="scale">
              <div className="flex items-center gap-4">
                <span className="flex h-16 w-16 flex-none items-center justify-center rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 to-violet-500/20">
                  <span className="display text-2xl text-gradient">SI</span>
                </span>
                <div>
                  <p className="display text-xl text-white">Saim Ishak</p>
                  <p className="mono mt-1 text-[9px] uppercase tracking-[0.2em] text-cyan-300/80">
                    {t('fullStack')}
                  </p>
                </div>
              </div>

              <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 font-inter text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                {t('availableForWork')}
              </p>

              <dl className="mt-7 divide-y divide-white/[0.06]">
                {facts.map(fact => (
                  <div key={fact.k} className="flex items-start justify-between gap-4 py-3">
                    <dt className="mono flex-none text-[9px] uppercase tracking-[0.16em] text-slate-500">
                      {t(fact.k)}
                    </dt>
                    <dd className="text-right font-inter text-[12px] leading-relaxed text-slate-300">
                      {t(fact.v)}
                    </dd>
                  </div>
                ))}
              </dl>

              <a
                href={cvHref}
                download
                data-magnetic="0.14"
                className="btn-pill mt-7 w-full"
              >
                <i aria-hidden="true" className="fas fa-download text-[10px]" />
                <span>{t('downloadCV')}</span>
              </a>
            </div>
          </aside>

          <div>
            <div className="space-y-5 text-[15px] leading-relaxed text-slate-400" data-reveal>
              <p>{t('aboutOverview')}</p>
              <p>
                {t('aboutDetailBefore')}{' '}
                <a
                  href="https://www.univ-sba.dz/en/home-new/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 transition-colors hover:text-white"
                >
                  Université Djillali Liabès
                </a>
                {t('aboutDetailAfter')}
              </p>
            </div>

            <blockquote
              className="relative mt-9 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/[0.08] via-transparent to-violet-500/[0.08] p-6 md:p-8"
              data-reveal="scale"
            >
              <span
                aria-hidden="true"
                className="display absolute -right-2 -top-6 select-none text-[7rem] leading-none text-white/[0.05]"
              >
                &rdquo;
              </span>
              <p className="relative h-section text-lg leading-snug text-white md:text-2xl">
                {t('finishPrinciple')}
              </p>
              <footer className="mono mt-4 text-[9px] uppercase tracking-[0.24em] text-cyan-300/70">
                {t('workingPrinciple')}
              </footer>
            </blockquote>

            <div className="mt-10">
              <h3 className="mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
                {t('whatIBring')}
              </h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {strengths.map((strength, index) => (
                  <li
                    key={strength}
                    data-reveal="up"
                    data-reveal-delay={String(index * 0.05)}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3"
                  >
                    <span className="mono mt-0.5 flex-none text-[9px] text-cyan-400/80">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-inter text-[12.5px] leading-relaxed text-slate-400">
                      {t(strength)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <h3 className="mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
                {t('certificates')}
              </h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {certs.map((cert, index) => (
                  <li
                    key={cert.label}
                    data-reveal="up"
                    data-reveal-delay={String(index * 0.04)}
                    className="group flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 transition-colors duration-300 hover:border-cyan-400/40"
                  >
                    <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-cyan-400/25 bg-cyan-400/10 text-[12px] text-cyan-300 transition-colors duration-300 group-hover:text-white">
                      <i className={cert.icon} aria-hidden="true" />
                    </span>
                    <span className="font-inter text-[12.5px] leading-snug text-slate-400">
                      {t(cert.label)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

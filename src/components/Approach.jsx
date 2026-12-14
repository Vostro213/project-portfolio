import SectionTitle from './SectionTitle.jsx'
import { usePreferences } from '../lib/preferencesContext.js'

const principles = [
  {
    icon: 'fas fa-vial-circle-check',
    title: 'Tests without a test framework',
    body:
      'The Solo Life rules engine is covered by 76 test cases written directly on node:assert/strict — no Jest, no Vitest. The runner executes TypeScript in Node through a custom resolver hook, so the full suite finishes in under a second and adds nothing to the shipped bundle.',
  },
  {
    icon: 'fas fa-bug',
    title: 'Fault injection over happy paths',
    body:
      'The persistence tests inject a storage driver that fails on demand, then assert that a write error surfaces in the UI and leaves the previous save intact. Recovery is a tested behaviour, not an assumption.',
  },
  {
    icon: 'fas fa-layer-group',
    title: 'Logic kept out of the UI',
    body:
      'The 690-line data module in the POS system imports no UI library at all, and the 509-line rules engine in Solo Life imports no React. Both are callable and verifiable without rendering a single pixel.',
  },
  {
    icon: 'fas fa-diagram-project',
    title: 'Decisions recorded, including rejections',
    body:
      'Project notes cover architecture choices that were considered and declined — why SQLite was not used in the desktop app, why cloud sync was rejected on privacy grounds — and they list known defects rather than hiding them.',
  },
  {
    icon: 'fas fa-lock',
    title: 'Least privilege by default',
    body:
      'The desktop app ships with a restrictive Content Security Policy, fonts served from the bundle instead of a CDN, and filesystem permissions scoped to three specific directories instead of a blanket grant.',
  },
  {
    icon: 'fas fa-arrows-rotate',
    title: 'Shipping is part of the feature',
    body:
      'Every push to this repository runs lint and a production build on GitHub Actions, then publishes to GitHub Pages. A broken build never reaches the live site.',
  },
]

export default function Approach() {
  const { t } = usePreferences()

  return (
    <section id="approach" data-tint="amber" className="section">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div className="h-fit lg:sticky lg:top-24">
            <SectionTitle number="04 — Approach" title="How I build" subtitle="Engineering principles" />

            <div className="space-y-4 font-inter text-[14px] leading-relaxed text-slate-400">
              <p>
                {t('I care less about how a demo looks on day one and more about whether it still works six months later. These are the rules I keep coming back to.')}
              </p>
              <p className="text-slate-500">
                {t('Some of them cost extra effort upfront. All of them make the next change cheaper.')}
              </p>
            </div>

            <div className="mono mt-7 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[9px] uppercase tracking-[0.22em] text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.9)]" />
              {t('Six principles · no shortcuts')}
            </div>
          </div>

          <div className="space-y-3.5">
            {principles.map((principle, index) => (
              <article
                key={principle.title}
                data-reveal="up"
                data-reveal-delay={String(index * 0.04)}
                className="principle-card group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition-colors duration-500 hover:border-amber-300/30 md:p-6"
              >
                <div className="flex items-start gap-4 md:gap-5">
                  <span className="display mt-0.5 flex-none text-2xl leading-none text-outline-cyan md:text-3xl">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-amber-300/20 bg-amber-300/[0.07] text-[11px] text-amber-200 transition-colors duration-500 group-hover:text-white">
                        <i className={`${principle.icon}`} aria-hidden="true" />
                      </span>
                      <h3 className="h-section text-[15px] leading-snug text-white md:text-base">
                        {t(principle.title)}
                      </h3>
                    </div>
                    <p className="mt-3 font-inter text-[13px] leading-relaxed text-slate-400">
                      {t(principle.body)}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

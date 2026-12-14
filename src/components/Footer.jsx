import { usePreferences } from '../lib/preferencesContext.js'

const networks = [
  { name: 'Email', icon: 'fas fa-envelope', href: 'mailto:ishaksaim0@gmail.com' },
  { name: 'Phone', icon: 'fas fa-phone', href: 'tel:+213554675388' },
  { name: 'GitHub', icon: 'fab fa-github', href: 'https://github.com/Vostro213', external: true },
  {
    name: 'LinkedIn',
    icon: 'fab fa-linkedin-in',
    href: 'https://www.linkedin.com/in/ishak-saim-245549369',
    external: true,
  },
]

const ticker = ['SAIM ISHAK', 'FULL-STACK DEVELOPER', 'DESKTOP + WEB', 'OPEN TO WORK']
const doubledTicker = [...ticker, ...ticker]

export default function Footer({ contactPage = false }) {
  const year = new Date().getFullYear()
  const { t } = usePreferences()

  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      {!contactPage && (
        <div className="container-x pb-16 pt-20 md:pb-20 md:pt-28">
          <div data-reveal>
            <span className="eyebrow">{t('haveProject')}</span>
            <a href="#/contact" className="group mt-5 block">
              <h2 className="display text-[clamp(3.1rem,13vw,11rem)] leading-[0.82] text-white">
                {t('letsBuild')}
                <span
                  data-magnetic="0.25"
                  className="ml-3 inline-flex h-[0.58em] w-[0.58em] items-center justify-center rounded-full border border-cyan-400/40 align-middle text-[0.13em] text-cyan-300 transition-colors duration-300 group-hover:border-cyan-300 group-hover:bg-cyan-400/10 group-hover:text-white sm:ml-5"
                >
                  <i aria-hidden="true" className="fas fa-arrow-up-right" />
                </span>
              </h2>
            </a>
            <p className="mt-6 max-w-xl font-inter text-[14px] leading-relaxed text-slate-400">
              {t('buildDescription')}
            </p>
          </div>
        </div>
      )}

      <div className={`container-x ${contactPage ? 'pt-20 md:pt-24' : ''}`}>
        <div className="flex flex-col gap-8 border-t border-white/10 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <a href="#/" className="display text-2xl text-white transition-colors hover:text-cyan-300">
              SAIM ISHAK<span className="text-cyan-400">.</span>
            </a>
            <p className="mono mt-2 text-[9px] uppercase tracking-[0.24em] text-slate-500">
              {t('Full-stack & desktop developer · Algeria')}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {networks.map(network => (
              <a
                key={network.name}
                href={network.href}
                {...(network.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-2 font-inter text-[11px] font-medium text-slate-400 transition-all duration-300 hover:border-cyan-400/40 hover:text-cyan-200"
              >
                <i className={`${network.icon} text-[11px]`} aria-hidden="true" />
                {t(network.name)}
                <i
                  aria-hidden="true"
                  className="fas fa-arrow-up-right text-[8px] opacity-50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:opacity-100"
                />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] py-6 text-center md:flex-row md:text-left">
          <p className="font-inter text-[11px] text-slate-500">
            © {year} Saim Ishak. {t('rightsReserved')}
          </p>
          <p className="mono text-[8px] uppercase tracking-[0.18em] text-slate-600">
            React · GSAP · Lenis — built to last
          </p>
        </div>
      </div>

      <div className="marquee border-t border-white/[0.06]" aria-hidden="true">
        <div className="marquee__track" style={{ '--marquee-duration': '44s' }}>
          {doubledTicker.map((word, index) => (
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
    </footer>
  )
}

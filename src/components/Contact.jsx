import { useState } from 'react'
import { usePreferences } from '../lib/preferencesContext.js'

const channels = [
  {
    label: 'Email',
    value: 'ishaksaim0@gmail.com',
    href: 'mailto:ishaksaim0@gmail.com',
    icon: 'fas fa-envelope',
  },
  {
    label: 'Phone',
    value: '+213 5 54 67 53 88',
    href: 'tel:+213554675388',
    icon: 'fas fa-phone',
  },
  {
    label: 'GitHub',
    value: 'github.com/Vostro213',
    href: 'https://github.com/Vostro213',
    icon: 'fab fa-github',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/ishak-saim',
    href: 'https://www.linkedin.com/in/ishak-saim-245549369',
    icon: 'fab fa-linkedin-in',
    external: true,
  },
]

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const { t } = usePreferences()

  return (
    <section id="contact" className="section relative pb-20 pt-28 md:pt-36">
      <div className="container-x">
        <a
          href="#/"
          className="mono group inline-flex items-center gap-2.5 text-[10px] uppercase tracking-[0.22em] text-slate-400 transition-colors hover:text-cyan-300"
        >
          <i
            aria-hidden="true"
            className="fas fa-arrow-left text-[9px] transition-transform duration-300 group-hover:-translate-x-1"
          />
          {t('backToPortfolio')}
        </a>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <span className="eyebrow">{t('contactEyebrow')}</span>

            <h1 className="display mt-5 text-[clamp(3.4rem,11vw,8rem)] leading-[0.85] text-white">
              <span className="text-gradient">{t('talk')}</span>
            </h1>

            <p className="mt-7 max-w-md font-inter text-[15px] leading-relaxed text-slate-400">
              {t('contactDescription')}
            </p>

            <p className="mono mt-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 text-[9px] uppercase tracking-[0.18em] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              {t('repliesSoon')}
            </p>

            <div className="mt-10 grid gap-2.5 sm:grid-cols-2">
              {channels.map(channel => (
                <a
                  key={channel.label}
                  href={channel.href}
                  {...(channel.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="group flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3.5 transition-colors duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/[0.04]"
                >
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[12px] text-cyan-300 transition-colors duration-300 group-hover:text-white">
                    <i className={channel.icon} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="mono block text-[8px] uppercase tracking-[0.2em] text-slate-500">
                      {t(channel.label)}
                    </span>
                    <span className="block truncate font-inter text-[12px] text-slate-300">
                      {channel.value}
                    </span>
                  </span>
                  <i
                    aria-hidden="true"
                    className="fas fa-arrow-up-right ml-auto text-[9px] text-slate-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-cyan-300"
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="card-glass relative overflow-hidden p-6 md:p-8">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl"
            />

            <div className="relative flex items-center justify-between">
              <div>
                <h2 className="h-section text-xl text-white md:text-2xl">{t('sendMessage')}</h2>
                <p className="mono mt-2 text-[9px] uppercase tracking-[0.2em] text-slate-500">
                  {t('directLine')}
                </p>
              </div>
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                <i className="fas fa-paper-plane text-[13px]" aria-hidden="true" />
              </span>
            </div>

            <form
              className="relative mt-7 flex flex-col gap-4"
              onSubmit={async event => {
                event.preventDefault()
                setStatus('sending')
                const form = event.target
                try {
                  const res = await fetch(form.action, {
                    method: 'POST',
                    body: new FormData(form),
                    headers: { Accept: 'application/json' },
                  })
                  if (res.ok) {
                    setStatus('success')
                    form.reset()
                  } else {
                    setStatus('error')
                  }
                } catch {
                  setStatus('error')
                }
              }}
              action="https://formspree.io/f/mvgqpayq"
              method="POST"
            >
              <label className="block">
                <span className="mono mb-2 block text-[8px] uppercase tracking-[0.2em] text-slate-500">
                  {t('yourName')}
                </span>
                <input
                  type="text"
                  name="name"
                  placeholder={t('yourName')}
                  required
                  pattern="^[\p{L}\s]+$"
                  title={t('yourName')}
                  className="field"
                />
              </label>

              <label className="block">
                <span className="mono mb-2 block text-[8px] uppercase tracking-[0.2em] text-slate-500">
                  {t('yourEmail')}
                </span>
                <input
                  type="email"
                  name="email"
                  placeholder="jane@company.com"
                  required
                  className="field"
                />
              </label>

              <label className="block">
                <span className="mono mb-2 block text-[8px] uppercase tracking-[0.2em] text-slate-500">
                  {t('yourMessage')}
                </span>
                <textarea
                  name="message"
                  rows="5"
                  placeholder={t('messagePlaceholder')}
                  required
                  className="field resize-none"
                />
              </label>

              <button
                type="submit"
                disabled={status === 'sending'}
                data-magnetic="0.12"
                className="btn-pill btn-solid mt-1 w-full disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{status === 'sending' ? t('sending') : t('sendMessage')}</span>
                <i
                  aria-hidden="true"
                  className={`fas ${status === 'sending' ? 'fa-circle-notch fa-spin' : 'fa-arrow-right'} text-[10px]`}
                />
              </button>

              {status === 'success' && (
                <p className="rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-4 py-3 font-inter text-[12px] text-emerald-300">
                  {t('messageSent')}
                </p>
              )}
              {status === 'error' && (
                <p className="rounded-lg border border-rose-400/25 bg-rose-400/10 px-4 py-3 font-inter text-[12px] text-rose-300">
                  {t('messageError')}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

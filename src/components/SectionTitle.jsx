import { usePreferences } from '../lib/preferencesContext.js'

export default function SectionTitle({ number, title, subtitle, className = '' }) {
  const { t } = usePreferences()

  return (
    <div className={`mb-12 md:mb-16 ${className}`}>
      {number && <span className="eyebrow">{t(number)}</span>}
      <div className="mt-4 flex flex-wrap items-end gap-x-6 gap-y-2">
        <h2 className="display text-[clamp(2.6rem,7vw,5.4rem)] leading-[0.9] text-white">
          {t(title)}
        </h2>
        {subtitle && (
          <span className="mono pb-2 text-[10px] uppercase tracking-[0.3em] text-slate-500">
            {t(subtitle)}
          </span>
        )}
      </div>
      <span className="mt-6 block h-px w-40 bg-gradient-to-r from-cyan-400/70 via-cyan-400/20 to-transparent md:w-56" />
    </div>
  )
}

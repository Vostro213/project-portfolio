import { useEffect, useState } from 'react'
import { smoothScrollTo } from '../lib/scroll'
import { usePreferences } from '../lib/preferencesContext.js'

const sections = [
  { id: 'home', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'timeline', key: 'journey' },
  { id: 'skills', key: 'skills' },
  { id: 'approach', key: 'approach' },
  { id: 'projects', key: 'work' },
]

export default function SectionIndicator() {
  const [active, setActive] = useState(sections[0].id)
  const { t } = usePreferences()

  useEffect(() => {
    const update = () => {
      const marker = window.innerHeight * 0.42
      let current = sections[0].id

      for (const section of sections) {
        const el = document.getElementById(section.id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= marker) current = section.id
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) current = sections[sections.length - 1].id

      setActive(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <nav className="section-indicator" aria-label="Section navigation">
      <ul>
        {sections.map(section => (
          <li key={section.id}>
            <button
              type="button"
              onClick={() => smoothScrollTo(`#${section.id}`, { offset: -12 })}
              className={active === section.id ? 'is-active' : ''}
              aria-label={`Go to ${t(section.key)}`}
              aria-current={active === section.id ? 'true' : undefined}
            >
              <span className="label">{t(section.key)}</span>
              <span className="dot" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

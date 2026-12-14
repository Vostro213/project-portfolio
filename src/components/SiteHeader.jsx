import { useEffect, useState } from 'react'
import { scrollToTop } from '../lib/scroll'
import { usePreferences } from '../lib/preferencesContext.js'

const links = [
  { href: '#home', key: 'home' },
  { href: '#about', key: 'about' },
  { href: '#timeline', key: 'journey' },
  { href: '#skills', key: 'skills' },
  { href: '#approach', key: 'approach' },
  { href: '#projects', key: 'work' },
]

const languages = [
  ['en', 'English'],
  ['ar', 'العربية'],
  ['fr', 'Français'],
  ['ja', '日本語'],
]

export default function SiteHeader({ contactPage = false }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false)
  const { language, languageName, setLanguage, theme, setTheme, t } = usePreferences()
  const menuLinks = contactPage ? [{ href: '#/', key: 'home' }] : links

  useEffect(() => {
    if (!menuOpen) return undefined

    const closeOnEscape = event => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setLanguageMenuOpen(false)
      }
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  useEffect(() => {
    document.body.classList.toggle('menu-is-open', menuOpen)
    return () => document.body.classList.remove('menu-is-open')
  }, [menuOpen])

  const closeMenu = () => {
    setMenuOpen(false)
    setLanguageMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            closeMenu()
            if (contactPage) {
              window.location.hash = '#/'
              return
            }
            scrollToTop()
          }}
          className="site-brand"
          aria-label="Saim Ishak — back to top"
        >
          SAIM ISHAK<span>.</span>
        </button>

        <div className="lang-quick" aria-label={t('language')}>
          <button
            type="button"
            className={language === 'en' ? 'is-active' : undefined}
            aria-pressed={language === 'en'}
            onClick={() => setLanguage('en')}
          >
            EN
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            lang="ar"
            dir="rtl"
            className={language === 'ar' ? 'is-active' : undefined}
            aria-pressed={language === 'ar'}
            onClick={() => setLanguage('ar')}
          >
            ع
          </button>
        </div>

        <button
          type="button"
          className={`site-menu-toggle ${menuOpen ? 'is-open' : ''}`}
          aria-label={menuOpen ? t('closeMenu') : t('openMenu')}
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? 'site-menu' : undefined}
          onClick={() => {
            setMenuOpen(open => !open)
            setLanguageMenuOpen(false)
          }}
        >
          <span className="site-menu-grid" aria-hidden="true">
            {Array.from({ length: 9 }, (_, index) => <i key={index} />)}
          </span>
        </button>
      </div>

      {menuOpen && (
        <div className="site-menu-overlay">
          <section
            id="site-menu"
            className="site-menu-panel"
            role="dialog"
            aria-modal="true"
            aria-label={t('menuLabel')}
          >
            <div className="site-menu-top">
              <span className="site-menu-heading">{t('menuLabel')}</span>
              <button type="button" className="site-menu-close" onClick={closeMenu}>
                <span>{t('closeMenu')}</span>
                <i className="fas fa-times" aria-hidden="true" />
              </button>
            </div>

            <nav className="site-menu-links" aria-label={t('menuLabel')}>
              {menuLinks.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={index === 0 ? 'is-home-link' : ''}
                >
                  <span className="site-menu-number">0{index + 1}</span>
                  <span>{t(link.key)}</span>
                  <i className="fas fa-arrow-up" aria-hidden="true" />
                </a>
              ))}
            </nav>

            <div className="site-menu-bottom">
              <div className="site-menu-preferences">
                <div className="language-picker">
                  <button
                    type="button"
                    className="preference-button language-button"
                    aria-label={`${t('language')}: ${languageName}`}
                    aria-expanded={languageMenuOpen}
                    onClick={() => setLanguageMenuOpen(open => !open)}
                  >
                    <i className="fas fa-globe" aria-hidden="true" />
                    <span>{language.toUpperCase()}</span>
                    <i className="fas fa-chevron-down language-chevron" aria-hidden="true" />
                  </button>
                  {languageMenuOpen && (
                    <div className="language-menu" role="menu" aria-label={t('language')}>
                      {languages.map(([code, label]) => (
                        <button
                          type="button"
                          key={code}
                          role="menuitemradio"
                          aria-checked={language === code}
                          className={language === code ? 'is-selected' : ''}
                          onClick={() => {
                            setLanguage(code)
                            setLanguageMenuOpen(false)
                          }}
                        >
                          {label}
                          {language === code && (
                            <i className="fas fa-check" aria-hidden="true" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  className="preference-button theme-button"
                  aria-label={theme === 'light' ? t('darkMode') : t('lightMode')}
                  title={theme === 'light' ? t('darkMode') : t('lightMode')}
                  onClick={() => setTheme(current => (current === 'light' ? 'dark' : 'light'))}
                >
                  <i
                    className={`fas ${theme === 'light' ? 'fa-moon' : 'fa-sun'}`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <a className="site-menu-contact" href="#/contact" onClick={closeMenu}>
                {t('letsTalk')}
                <i className="fas fa-arrow-right" aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>
      )}
    </header>
  )
}

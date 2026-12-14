import { useEffect, useState } from 'react'
import { scrollToTop } from '../lib/scroll'
import { usePreferences } from '../lib/preferencesContext.js'

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)
  const { t } = usePreferences()

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 320)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <button
      id="scrollToTopBtn"
      type="button"
      onClick={scrollToTop}
      className={visible ? 'is-visible' : ''}
      aria-label={t('home')}
      title={t('home')}
    >
      <i className="fas fa-arrow-up" aria-hidden="true" />
    </button>
  )
}

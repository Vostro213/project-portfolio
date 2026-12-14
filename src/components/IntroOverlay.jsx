import { useEffect, useRef, useState } from 'react'
import { usePreferences } from '../lib/preferencesContext.js'

const phrase = 'BUILD. TEST. SHIP.'
const MINIMUM_DISPLAY_MS = 1600
const MAXIMUM_WAIT_MS = 2500

export default function IntroOverlay() {
  const { t } = usePreferences()
  const [phase, setPhase] = useState('shown')
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)
  const startedAt = useRef(0)

  useEffect(() => {
    startedAt.current = performance.now()
    let timeoutId
    let loadListener
    const pageLoaded =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise(resolve => {
            loadListener = resolve
            window.addEventListener('load', loadListener, { once: true })
          })
    const fontsLoaded =
      document.fonts?.ready.catch(error => {
        console.warn('Unable to wait for web fonts before hiding the intro.', error)
      }) ?? Promise.resolve()

    Promise.race([
      Promise.all([pageLoaded, fontsLoaded]),
      new Promise(resolve => {
        timeoutId = window.setTimeout(resolve, MAXIMUM_WAIT_MS)
      }),
    ]).then(() => setReady(true))

    return () => {
      window.clearTimeout(timeoutId)
      if (loadListener) window.removeEventListener('load', loadListener)
    }
  }, [])

  useEffect(() => {
    let lastUpdate = performance.now()
    const intervalId = window.setInterval(() => {
      const now = performance.now()
      const elapsedIntervals = (now - lastUpdate) / 30
      lastUpdate = now

      setProgress(current => {
        const increment = ready
          ? 5 * elapsedIntervals
          : Math.max(0.15, (92 - current) * 0.025 * elapsedIntervals)
        return Math.min(ready ? 100 : 92, current + increment)
      })
    }, 30)

    return () => window.clearInterval(intervalId)
  }, [ready])

  useEffect(() => {
    if (progress < 100) return undefined

    const reducedMotion =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const remainingTime = reducedMotion
      ? 0
      : Math.max(0, MINIMUM_DISPLAY_MS - (performance.now() - startedAt.current))
    const leaveTimer = window.setTimeout(() => setPhase('leaving'), remainingTime)

    return () => window.clearTimeout(leaveTimer)
  }, [progress])

  useEffect(() => {
    if (phase !== 'leaving') return undefined

    const goneTimer = window.setTimeout(() => setPhase('gone'), 650)
    return () => window.clearTimeout(goneTimer)
  }, [phase])

  if (phase === 'gone') return null

  return (
    <div
      className={`intro-overlay ${phase === 'leaving' ? 'is-leaving' : ''}`}
      aria-busy="true"
    >
      <div className="intro-mark">
        SAIM ISHAK <span>— PORTFOLIO</span>
      </div>
      <div className="intro-center">
        <p className="intro-kicker">SAIM ISHAK — FULL-STACK DEVELOPER</p>
        <h1 className="intro-title">
          {phrase.split('').map((letter, index) => (
            <span
              key={`${letter}-${index}`}
              style={{ animationDelay: `${0.18 + index * 0.045}s` }}
            >
              {letter === ' ' ? '\u00a0' : letter}
            </span>
          ))}
        </h1>
        <div className="intro-progress-row">
          <div
            className="intro-progress"
            role="progressbar"
            aria-label={t('loaderMessage')}
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow={Math.round(progress)}
          >
            <span style={{ transform: `scaleX(${progress / 100})` }} />
          </div>
          <span className="intro-progress-value">{Math.round(progress)}%</span>
        </div>
        <p className="intro-loading-label">{t('loaderMessage')}</p>
      </div>
      <div className="intro-index">FULL-STACK · DESKTOP · WEB</div>
    </div>
  )
}

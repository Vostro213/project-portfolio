import { useEffect, useLayoutEffect, useState } from 'react'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Timeline from './components/Timeline.jsx'
import Skills from './components/Skills.jsx'
import Approach from './components/Approach.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ChatBot from './components/ChatBot.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import CinematicLayer from './components/CinematicLayer.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import StorySequence from './components/StorySequence.jsx'
import WebNotes from './components/WebNotes.jsx'
import IntroOverlay from './components/IntroOverlay.jsx'
import { PreferencesProvider } from './lib/preferences.jsx'
import { usePreferences } from './lib/preferencesContext.js'
import { getLenis } from './lib/scroll'

function jumpToTop() {
  const lenis = getLenis()
  if (lenis) {
    lenis.scrollTo(0, { immediate: true })
    return
  }
  window.scrollTo(0, 0)
}

function Portfolio() {
  const [contactPage, setContactPage] = useState(() => window.location.hash === '#/contact')
  const { theme } = usePreferences()

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  useEffect(() => {
    const handleHashChange = () => {
      setContactPage(window.location.hash === '#/contact')
      jumpToTop()
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const routeKey = contactPage ? 'contact' : 'portfolio'

  return (
    <div className="shell" data-theme={theme}>
      <CinematicLayer key={`cinema-${routeKey}`} />

      <SiteHeader contactPage={contactPage} />

      <main key={routeKey} className="relative">
        {contactPage ? (
          <Contact />
        ) : (
          <>
            <Hero />
            <WebNotes />
            <StorySequence />
            <About />
            <Timeline />
            <Skills />
            <Approach />
            <Projects />
          </>
        )}
      </main>

      <Footer contactPage={contactPage} />
      <ChatBot />
      <ScrollToTop />
    </div>
  )
}

export default function App() {
  return (
    <PreferencesProvider>
      <>
        <IntroOverlay />
        <Portfolio />
      </>
    </PreferencesProvider>
  )
}

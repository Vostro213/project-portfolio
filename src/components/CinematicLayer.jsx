import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion'
import { setLenis } from '../lib/scroll'

const TINTS = ['cyan', 'violet', 'amber']

export default function CinematicLayer() {
  const progressRef = useRef(null)
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const reduce = prefersReducedMotion()
    const cleanups = []
    let lenis = null

    /* ---------------- smooth scroll ---------------- */
    if (!reduce) {
      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.6,
      })

      setLenis(lenis)
      lenis.on('scroll', ScrollTrigger.update)

      const raf = time => lenis.raf(time * 1000)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)

      cleanups.push(() => {
        gsap.ticker.remove(raf)
        gsap.ticker.lagSmoothing(500, 33)
        lenis.destroy()
        setLenis(null)
      })

      // On-page anchors go through Lenis so the easing stays consistent.
      const onAnchorClick = event => {
        const link = event.target.closest?.('a[href^="#"]')
        if (!link) return
        const href = link.getAttribute('href')
        if (!href || href === '#' || href.startsWith('#/')) return
        const target = document.querySelector(href)
        if (!target) return
        event.preventDefault()
        lenis.scrollTo(target, { offset: -12, duration: 1.35 })
      }
      document.addEventListener('click', onAnchorClick)
      cleanups.push(() => document.removeEventListener('click', onAnchorClick))
    }

    /* ---------------- scroll progress ---------------- */
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${value})`
      }
    }
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    updateProgress()
    cleanups.push(() => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    })

    /* ---------------- custom cursor ---------------- */
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (finePointer && dotRef.current && ringRef.current) {
      const dot = dotRef.current
      const ring = ringRef.current
      const dotX = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3' })
      const dotY = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3' })
      const ringX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' })
      const ringY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' })

      gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 })

      const onMove = event => {
        dotX(event.clientX)
        dotY(event.clientY)
        ringX(event.clientX)
        ringY(event.clientY)
        gsap.to([dot, ring], { opacity: 1, duration: 0.3, overwrite: 'auto' })
      }

      const onOver = event => {
        const interactive = event.target.closest?.('a, button, [data-cursor]')
        gsap.to(ring, {
          scale: interactive ? 1.9 : 1,
          borderColor: interactive ? 'rgba(34,211,238,0.9)' : 'rgba(148,163,184,0.5)',
          duration: 0.35,
          overwrite: 'auto',
        })
        gsap.to(dot, { scale: interactive ? 0.4 : 1, duration: 0.35, overwrite: 'auto' })
      }

      const onLeave = () => gsap.to([dot, ring], { opacity: 0, duration: 0.3 })

      window.addEventListener('mousemove', onMove, { passive: true })
      window.addEventListener('mouseover', onOver, { passive: true })
      document.addEventListener('mouseleave', onLeave)
      cleanups.push(() => {
        window.removeEventListener('mousemove', onMove)
        window.removeEventListener('mouseover', onOver)
        document.removeEventListener('mouseleave', onLeave)
      })
    }

    /* ---------------- global reveals ---------------- */
    if (!reduce) {
      const revealEls = gsap.utils.toArray('[data-reveal]')
      revealEls.forEach(el => {
        const type = el.dataset.reveal || 'up'
        const delay = parseFloat(el.dataset.revealDelay || 0)

        const from = { autoAlpha: 0 }
        const to = {
          autoAlpha: 1,
          duration: 1.15,
          delay,
          ease: 'power3.out',
          overwrite: 'auto',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        }

        if (type === 'left') {
          from.x = -60
          to.x = 0
        } else if (type === 'right') {
          from.x = 60
          to.x = 0
        } else if (type === 'mask') {
          from.clipPath = 'inset(0 0 100% 0)'
          to.clipPath = 'inset(0 0 0% 0)'
        } else if (type === 'scale') {
          from.scale = 0.92
          from.y = 30
          to.scale = 1
          to.y = 0
        } else {
          from.y = 46
          to.y = 0
        }

        gsap.fromTo(el, from, to)
      })
    }

    /* ---------------- parallax ---------------- */
    if (!reduce) {
      gsap.utils.toArray('[data-parallax]').forEach(el => {
        const speed = parseFloat(el.dataset.parallax) || 0.2
        const scope = el.closest('[data-parallax-scope]') || el
        gsap.fromTo(
          el,
          { yPercent: -speed * 26 },
          {
            yPercent: speed * 26,
            ease: 'none',
            scrollTrigger: {
              trigger: scope,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          }
        )
      })

      gsap.utils.toArray('[data-scale-scrub]').forEach(el => {
        gsap.fromTo(
          el,
          { scale: 1.18 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('[data-scale-scope]') || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
              invalidateOnRefresh: true,
            },
          }
        )
      })

      gsap.utils.toArray('[data-scrub-out]').forEach(el => {
        gsap.to(el, {
          yPercent: -10,
          autoAlpha: 0.15,
          filter: 'blur(3px)',
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        })
      })

      gsap.utils.toArray('[data-rotate-scrub]').forEach(el => {
        const amount = parseFloat(el.dataset.rotateScrub) || 40
        gsap.fromTo(
          el,
          { rotate: -amount },
          {
            rotate: amount,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('[data-parallax-scope]') || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        )
      })
    }

    /* ---------------- scene tints ---------------- */
    const tintLayers = gsap.utils.toArray('[data-tint-layer]')
    gsap.utils.toArray('[data-tint]').forEach(section => {
      const active = section.dataset.tint
      ScrollTrigger.create({
        trigger: section,
        start: 'top 60%',
        end: 'bottom 60%',
        onToggle: self => {
          if (!self.isActive) return
          tintLayers.forEach(layer => {
            gsap.to(layer, {
              opacity: layer.dataset.tintLayer === active ? 1 : 0,
              duration: 1.4,
              ease: 'power2.out',
              overwrite: 'auto',
            })
          })
        },
      })
    })

    /* ---------------- mouse parallax orbs ---------------- */
    const orbs = gsap.utils.toArray('[data-orb]')
    if (orbs.length && finePointer && !reduce) {
      const onOrbMove = event => {
        const nx = event.clientX / window.innerWidth - 0.5
        const ny = event.clientY / window.innerHeight - 0.5
        orbs.forEach((orb, index) => {
          const depth = (index + 1) * 22
          gsap.to(orb, {
            x: nx * depth,
            y: ny * depth,
            duration: 1.4,
            ease: 'power2.out',
            overwrite: 'auto',
          })
        })
      }
      window.addEventListener('mousemove', onOrbMove, { passive: true })
      cleanups.push(() => window.removeEventListener('mousemove', onOrbMove))
    }

    /* ---------------- magnetic buttons ---------------- */
    if (finePointer && !reduce) {
      gsap.utils.toArray('[data-magnetic]').forEach(el => {
        const strength = parseFloat(el.dataset.magnetic) || 0.35
        const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' })
        const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' })

        const onEnter = () => {
          const move = event => {
            const rect = el.getBoundingClientRect()
            xTo((event.clientX - rect.left - rect.width / 2) * strength)
            yTo((event.clientY - rect.top - rect.height / 2) * strength)
          }
          const leave = () => {
            xTo(0)
            yTo(0)
            el.removeEventListener('mousemove', move)
            el.removeEventListener('mouseleave', leave)
          }
          el.addEventListener('mousemove', move)
          el.addEventListener('mouseleave', leave)
        }

        el.addEventListener('mouseenter', onEnter)
        cleanups.push(() => el.removeEventListener('mouseenter', onEnter))
      })
    }

    /* ---------------- 3D tilt cards ---------------- */
    if (finePointer && !reduce) {
      gsap.utils.toArray('[data-tilt]').forEach(card => {
        const max = parseFloat(card.dataset.tilt) || 6
        gsap.set(card, { transformPerspective: 900, transformOrigin: 'center' })
        const rx = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3' })
        const ry = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3' })

        const move = event => {
          const rect = card.getBoundingClientRect()
          const px = (event.clientX - rect.left) / rect.width - 0.5
          const py = (event.clientY - rect.top) / rect.height - 0.5
          ry(px * max * 2)
          rx(-py * max * 2)
        }
        const leave = () => {
          rx(0)
          ry(0)
        }

        card.addEventListener('mousemove', move)
        card.addEventListener('mouseleave', leave)
        cleanups.push(() => {
          card.removeEventListener('mousemove', move)
          card.removeEventListener('mouseleave', leave)
        })
      })
    }

    /* ---------------- refresh after assets ---------------- */
    const refresh = () => ScrollTrigger.refresh()
    if (document.fonts?.ready) document.fonts.ready.then(refresh)
    window.addEventListener('load', refresh)
    const refreshTimer = window.setTimeout(refresh, 1400)
    cleanups.push(() => {
      window.removeEventListener('load', refresh)
      window.clearTimeout(refreshTimer)
    })

    return () => {
      cleanups.forEach(fn => fn())
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <>
      <div className="cinema-tints" aria-hidden="true">
        {TINTS.map(tint => (
          <div
            key={tint}
            data-tint-layer={tint}
            className={`cinema-tint cinema-tint--${tint}`}
            style={{ opacity: tint === 'cyan' ? 1 : 0 }}
          />
        ))}
      </div>

      <div className="cinema-orbs" aria-hidden="true">
        <span data-orb className="cinema-orb cinema-orb--a" />
        <span data-orb className="cinema-orb cinema-orb--b" />
        <span data-orb className="cinema-orb cinema-orb--c" />
      </div>

      <div className="grain" aria-hidden="true" />

      <div className="scroll-progress" aria-hidden="true">
        <span ref={progressRef} className="scroll-progress__bar" />
      </div>

      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />

      <div className="cinema-vignette" aria-hidden="true" />
    </>
  )
}

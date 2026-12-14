let lenisInstance = null

export function setLenis(instance) {
  lenisInstance = instance
}

export function getLenis() {
  return lenisInstance
}

export function smoothScrollTo(target, options = {}) {
  if (target == null) return

  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset: -16, duration: 1.25, ...options })
    return
  }

  if (typeof target === 'string') {
    const el = document.querySelector(target)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    return
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' })
    return
  }

  return
}

export function scrollToTop() {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration: 1.1 })
    return
  }
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

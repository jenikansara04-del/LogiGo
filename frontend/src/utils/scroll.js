export const HIGHLIGHT_EVENT = 'logigo:highlight'

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Smoothly scroll to a section by id and keep the URL hash in sync. */
export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return false
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  window.history.replaceState(null, '', id === 'home' ? window.location.pathname : `#${id}`)
  return true
}

/** Ask the onboarding CTA to draw attention to one of its buttons. */
export function requestHighlight(role) {
  window.dispatchEvent(new CustomEvent(HIGHLIGHT_EVENT, { detail: role }))
}

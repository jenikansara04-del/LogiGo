import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, LogIn, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { getStartedMenu, loginMenu, navLinks } from '../data/content.js'
import { useAction } from '../hooks/useAction.js'
import { getIcon } from '../utils/icons.js'
import Logo from './ui/Logo.jsx'

function useScrolled(threshold = 12) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])
  return scrolled
}

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])
  return active
}

const sectionIds = navLinks.map((link) => link.target)

function Dropdown({ id, label, items, open, onToggle, onSelect, trigger }) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={`${id}-menu`}
        className={trigger}
      >
        {label}
        <ChevronDown
          className={`size-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={`${id}-menu`}
            role="menu"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute right-0 mt-3 w-72 origin-top-right rounded-2xl border border-slate-200/80 bg-white p-2 shadow-lift"
          >
            {items.map((item) => {
              const Icon = getIcon(item.icon)
              return (
                <button
                  key={item.label}
                  type="button"
                  role="menuitem"
                  onClick={() => onSelect(item.action)}
                  className="group flex w-full items-start gap-3 rounded-xl p-3 text-left transition hover:bg-surface"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-royal/10 text-royal transition group-hover:bg-royal group-hover:text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-navy">{item.label}</span>
                    <span className="mt-0.5 block text-xs text-slate-500">{item.description}</span>
                  </span>
                </button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Navbar() {
  const run = useAction()
  const scrolled = useScrolled()
  const active = useActiveSection(sectionIds)
  const [menu, setMenu] = useState(null) // 'login' | 'start' | null
  const [mobileOpen, setMobileOpen] = useState(false)
  const actionsRef = useRef(null)

  useEffect(() => {
    if (!menu) return
    const onPointer = (e) => {
      if (actionsRef.current && !actionsRef.current.contains(e.target)) setMenu(null)
    }
    const onKey = (e) => e.key === 'Escape' && setMenu(null)
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [menu])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setMobileOpen(false)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const select = (action) => {
    setMenu(null)
    setMobileOpen(false)
    run(action)
  }

  const goTo = (e, target) => {
    e.preventDefault()
    select({ type: 'scroll', target })
  }

  const solid = scrolled || mobileOpen

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? 'border-b border-slate-200/70 bg-white/85 shadow-[0_8px_30px_-12px_rgb(16_42_67_/_0.15)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-[height] duration-300 sm:px-8 ${
          scrolled ? 'h-16' : 'h-20'
        }`}
      >
        <a href="#home" onClick={(e) => goTo(e, 'home')} aria-label="Logigo home" className="shrink-0">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.target
            return (
              <li key={link.target}>
                <a
                  href={`#${link.target}`}
                  onClick={(e) => goTo(e, link.target)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-navy' : 'text-slate-600 hover:text-navy'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        <div ref={actionsRef} className="hidden items-center gap-2 lg:flex">
          <Dropdown
            id="login"
            label="Login"
            items={loginMenu}
            open={menu === 'login'}
            onToggle={() => setMenu(menu === 'login' ? null : 'login')}
            onSelect={select}
            trigger="inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm font-semibold text-navy transition hover:bg-slate-100"
          />
          <Dropdown
            id="start"
            label="Get Started"
            items={getStartedMenu}
            open={menu === 'start'}
            onToggle={() => setMenu(menu === 'start' ? null : 'start')}
            onSelect={select}
            trigger="inline-flex h-10 items-center gap-1.5 rounded-xl bg-royal px-4 text-sm font-semibold text-white shadow-glow transition hover:bg-royal-600"
          />
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="grid size-11 place-items-center rounded-xl text-navy transition hover:bg-slate-100 lg:hidden"
        >
          {mobileOpen ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-t border-slate-200/70 bg-white lg:hidden"
          >
            <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto px-5 pt-3 pb-8 sm:px-8">
              <ul className="grid gap-1">
                {navLinks.map((link) => (
                  <li key={link.target}>
                    <a
                      href={`#${link.target}`}
                      onClick={(e) => goTo(e, link.target)}
                      className={`flex items-center justify-between rounded-xl px-3 py-3 text-base font-semibold transition ${
                        active === link.target ? 'bg-surface text-royal' : 'text-navy hover:bg-surface'
                      }`}
                    >
                      {link.label}
                      <ArrowRight className="size-4 text-slate-400" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {[
                  { heading: 'Login', items: loginMenu },
                  { heading: 'Get Started', items: getStartedMenu },
                ].map((group) => (
                  <div key={group.heading}>
                    <p className="px-3 text-xs font-bold tracking-[0.18em] text-slate-400 uppercase">
                      {group.heading}
                    </p>
                    <div className="mt-2 grid gap-2">
                      {group.items.map((item) => {
                        const Icon = getIcon(item.icon)
                        return (
                          <button
                            key={item.label}
                            type="button"
                            onClick={() => select(item.action)}
                            className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 text-left transition hover:border-royal/40 hover:bg-surface"
                          >
                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-royal/10 text-royal">
                              {group.heading === 'Login' ? (
                                <LogIn className="size-5" aria-hidden="true" />
                              ) : (
                                <Icon className="size-5" aria-hidden="true" />
                              )}
                            </span>
                            <span>
                              <span className="block text-sm font-semibold text-navy">{item.label}</span>
                              <span className="block text-xs text-slate-500">{item.description}</span>
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

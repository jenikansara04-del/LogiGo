import { AnimatePresence, motion } from 'framer-motion'
import { Info, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ActionContext } from '../context/actionContext.js'
import { requestHighlight, scrollToSection } from '../utils/scroll.js'

const TOAST_MS = 4500

/**
 * Runs landing-page CTA actions (scroll, onboarding highlight, placeholder
 * notice) and renders the notice toast.
 */
export default function ActionProvider({ children }) {
  const [toast, setToast] = useState(null)
  const timer = useRef(null)

  const dismiss = useCallback(() => {
    clearTimeout(timer.current)
    setToast(null)
  }, [])

  const run = useCallback((action) => {
    if (!action) return
    if (action.type === 'scroll') {
      scrollToSection(action.target)
    } else if (action.type === 'onboard') {
      scrollToSection('get-started')
      requestHighlight(action.role)
    } else if (action.type === 'placeholder') {
      clearTimeout(timer.current)
      setToast({ id: Date.now(), title: action.title, message: action.message })
      timer.current = setTimeout(() => setToast(null), TOAST_MS)
    }
  }, [])

  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <ActionContext.Provider value={run}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-4 bottom-4 z-[60] flex justify-center sm:inset-x-auto sm:right-6 sm:bottom-6"
        role="status"
        aria-live="polite"
      >
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-lift"
            >
              <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-royal/10 text-royal">
                <Info className="size-[18px]" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-navy">{toast.title}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{toast.message}</p>
              </div>
              <button
                type="button"
                onClick={dismiss}
                className="-m-1 rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                aria-label="Dismiss notice"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ActionContext.Provider>
  )
}

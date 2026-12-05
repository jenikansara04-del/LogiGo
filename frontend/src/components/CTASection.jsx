import { motion, useInView } from 'framer-motion'
import { ArrowRight, Handshake, Truck } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { actions } from '../data/content.js'
import { useAction } from '../hooks/useAction.js'
import { HIGHLIGHT_EVENT } from '../utils/scroll.js'
import Button from './ui/Button.jsx'
import Reveal from './ui/Reveal.jsx'

const HIGHLIGHT_MS = 2600

/**
 * Final call to action. Doubles as the onboarding target: other CTAs scroll
 * here and highlight the matching button.
 */
export default function CTASection() {
  const run = useAction()
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { amount: 0.5 })
  const [pending, setPending] = useState(null)
  const [highlight, setHighlight] = useState(null)

  // Another CTA asked for attention: remember which button until we arrive.
  useEffect(() => {
    const onHighlight = (e) => setPending({ role: e.detail, at: Date.now() })
    window.addEventListener(HIGHLIGHT_EVENT, onHighlight)
    return () => window.removeEventListener(HIGHLIGHT_EVENT, onHighlight)
  }, [])

  // Start the highlight once the section is actually on screen.
  useEffect(() => {
    if (!pending || !inView) return
    const show = setTimeout(() => setHighlight(pending.role), 0)
    const hide = setTimeout(() => {
      setHighlight(null)
      setPending(null)
    }, HIGHLIGHT_MS)
    return () => {
      clearTimeout(show)
      clearTimeout(hide)
    }
  }, [pending, inView])

  const ring = (role) =>
    highlight === role ? 'ring-4 ring-offset-4 ring-offset-navy ring-accent/80 animate-pulse' : ''

  return (
    <section ref={sectionRef} id="get-started" aria-labelledby="cta-heading" className="relative overflow-hidden bg-navy py-24 text-white lg:py-32">
      {/* background graphics */}
      <div className="bg-grid-light absolute inset-0 mask-radial" aria-hidden="true" />
      <div className="absolute -top-40 left-1/2 size-[44rem] -translate-x-1/2 rounded-full bg-royal/30 blur-3xl" aria-hidden="true" />
      <svg
        className="absolute inset-x-0 bottom-0 h-56 w-full opacity-60"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 170C240 170 300 80 520 90S860 190 1060 150 1300 60 1440 70"
          fill="none"
          stroke="#F59E0B"
          strokeOpacity="0.5"
          strokeWidth="2"
          strokeDasharray="10 14"
          className="animate-dash"
        />
        <path
          d="M0 200C300 200 420 130 700 140S1180 210 1440 160"
          fill="none"
          stroke="#2563EB"
          strokeOpacity="0.6"
          strokeWidth="2"
        />
        {[
          [520, 90],
          [1060, 150],
          [1300, 76],
        ].map(([cx, cy]) => (
          <g key={cx}>
            <circle cx={cx} cy={cy} r="10" fill="#F59E0B" opacity="0.2" />
            <circle cx={cx} cy={cy} r="4" fill="#F59E0B" />
          </g>
        ))}
      </svg>

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold tracking-[0.18em] text-accent uppercase">
            Get started
          </p>
          <h2 id="cta-heading" className="mt-6 text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Ready to Make Logistics Smarter?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-slate-300">
            Whether you are a business looking for reliable transportation or a delivery partner looking
            to grow, Logigo brings everything together.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <motion.div layout className={`rounded-xl transition-shadow ${ring('enterprise')}`}>
            <Button
              size="lg"
              variant="accent"
              leadingIcon={Truck}
              icon={ArrowRight}
              onClick={() => run(actions.registerBusiness)}
              className="w-full sm:w-auto"
            >
              BOOK TRANSPORTATION
            </Button>
          </motion.div>
          <motion.div layout className={`rounded-xl transition-shadow ${ring('partner')}`}>
            <Button
              size="lg"
              variant="light"
              leadingIcon={Handshake}
              onClick={() => run(actions.registerPartner)}
              className="w-full sm:w-auto"
            >
              BECOME A PARTNER
            </Button>
          </motion.div>
        </Reveal>

        <p className="mt-6 text-sm text-slate-400">
          Onboarding for enterprises and delivery partners opens soon.
        </p>
      </div>
    </section>
  )
}

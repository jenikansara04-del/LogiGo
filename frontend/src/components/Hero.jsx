import { motion } from 'framer-motion'
import { ArrowRight, CircleCheck, Handshake, Navigation, Sparkles, Truck } from 'lucide-react'
import { actions, heroBenefits } from '../data/content.js'
import { useAction } from '../hooks/useAction.js'
import { getIcon } from '../utils/icons.js'
import HeroIllustration from './illustrations/HeroIllustration.jsx'
import Button from './ui/Button.jsx'

const ease = [0.22, 1, 0.36, 1]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

function FloatingCard({ className, delay = 0, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay, ease }}
      className={`absolute ${className}`}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: delay + 0.7 }}
        className="rounded-2xl border border-white/60 bg-white/95 p-3.5 shadow-lift backdrop-blur sm:p-4"
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const run = useAction()

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-surface pt-28 pb-20 sm:pt-32 lg:pt-36 lg:pb-28"
    >
      {/* backdrop */}
      <div className="bg-grid mask-radial absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="absolute -top-40 -right-32 size-[38rem] rounded-full bg-royal/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-48 -left-40 size-[30rem] rounded-full bg-accent/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.08fr_1fr] lg:gap-12">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-royal/20 bg-white px-3.5 py-1.5 text-xs font-bold tracking-[0.18em] text-royal shadow-soft"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            SMART LOGISTICS PLATFORM
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={item}
            className="mt-6 text-[2.6rem] leading-[1.06] font-extrabold tracking-tight text-navy sm:text-6xl lg:text-[3.5rem] xl:text-[3.85rem]"
          >
            Moving Businesses Forward.{' '}
            <span className="text-gradient">Delivering Possibilities.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-slate-600"
          >
            Connect your business with reliable transportation partners, optimize your shipments
            and manage every delivery through one intelligent logistics platform.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button
              size="xl"
              leadingIcon={Truck}
              icon={ArrowRight}
              onClick={() => run(actions.bookTransportation)}
            >
              BOOK TRANSPORTATION
            </Button>
            <Button
              size="xl"
              variant="outline"
              leadingIcon={Handshake}
              onClick={() => run(actions.becomePartner)}
            >
              BECOME A DELIVERY PARTNER
            </Button>
          </motion.div>

          <motion.ul variants={item} className="mt-10 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {heroBenefits.map((benefit) => {
              const Icon = getIcon(benefit.icon)
              return (
                <li
                  key={benefit.label}
                  className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white/70 px-3.5 py-3 backdrop-blur"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-navy text-accent">
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-snug font-semibold text-navy">{benefit.label}</span>
                </li>
              )
            })}
          </motion.ul>
        </motion.div>

        {/* visual */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="relative mx-auto w-full max-w-[600px] px-2 sm:px-6 lg:px-0"
        >
          <div className="overflow-hidden rounded-[2rem] bg-navy shadow-[0_40px_80px_-30px_rgb(16_42_67_/_0.55)] ring-1 ring-navy/10">
            <HeroIllustration />
          </div>

          <FloatingCard className="-top-6 -left-1 w-48 sm:-left-6 sm:w-64" delay={0.6}>
            <div className="flex items-center justify-between">
              <p className="text-[0.62rem] font-bold tracking-[0.12em] whitespace-nowrap text-slate-400 uppercase sm:text-[0.7rem]">
                Shipment LG-2048
              </p>
              <span className="rounded-full bg-royal/10 px-2 py-0.5 text-[0.65rem] font-semibold whitespace-nowrap text-royal">
                In transit
              </span>
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-navy sm:text-sm">
              <Navigation className="size-3.5 text-accent" aria-hidden="true" />
              Warehouse 04 → City Hub 12
            </p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-royal to-accent"
                initial={{ width: '8%' }}
                animate={{ width: '68%' }}
                transition={{ duration: 1.8, delay: 1, ease }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-500">ETA 42 min · 3 stops left</p>
          </FloatingCard>

          <FloatingCard className="top-[38%] -right-1 hidden w-52 sm:block md:-right-6" delay={0.85}>
            <div className="flex items-center gap-2">
              <span className="grid size-8 place-items-center rounded-lg bg-accent/15 text-accent-600">
                <Sparkles className="size-4" aria-hidden="true" />
              </span>
              <p className="text-sm font-semibold text-navy">Vehicle matched</p>
            </div>
            <p className="mt-2 text-xs text-slate-500">14 ft truck · 3.5 t capacity</p>
            <div className="mt-2 flex items-end gap-1" aria-hidden="true">
              {[40, 65, 50, 80, 92].map((h) => (
                <span key={h} className="w-full rounded-sm bg-royal/80" style={{ height: `${h / 4}px` }} />
              ))}
            </div>
            <p className="mt-1.5 text-xs font-semibold text-royal">92% load fit</p>
          </FloatingCard>

          <FloatingCard className="-bottom-6 left-4 sm:left-10" delay={1.1}>
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-full bg-emerald-500/15 text-emerald-600">
                <CircleCheck className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-navy">Delivered</p>
                <p className="text-xs text-slate-500">Proof of delivery recorded</p>
              </div>
            </div>
          </FloatingCard>
        </motion.div>
      </div>
    </section>
  )
}

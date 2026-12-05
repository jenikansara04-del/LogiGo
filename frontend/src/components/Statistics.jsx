import { animate, useInView } from 'framer-motion'
import { Info } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { statistics } from '../data/content.js'
import { getIcon } from '../utils/icons.js'
import { prefersReducedMotion } from '../utils/scroll.js'
import Reveal from './ui/Reveal.jsx'

const formatter = new Intl.NumberFormat('en-IN')

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: prefersReducedMotion() ? 0 : 2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, value])

  return (
    <span ref={ref} className="tabular-nums">
      {formatter.format(display)}
      {suffix}
    </span>
  )
}

export default function Statistics() {
  const hasPlaceholders = statistics.some((s) => s.isPlaceholder)

  return (
    <section aria-labelledby="stats-heading" className="relative bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-royal via-[#1f4fd0] to-navy px-6 py-12 text-white shadow-lift sm:px-12 lg:py-16">
          <div className="bg-grid-light absolute inset-0 opacity-70 mask-radial" aria-hidden="true" />
          <div className="absolute -top-24 -left-24 size-72 rounded-full bg-accent/25 blur-3xl" aria-hidden="true" />

          <div className="relative flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-accent uppercase">Network at a glance</p>
              <h2 id="stats-heading" className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                A growing logistics network
              </h2>
            </div>
            {hasPlaceholders && (
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-blue-100">
                <Info className="size-3.5" aria-hidden="true" />
                Illustrative sample figures, to be replaced with live platform data
              </p>
            )}
          </div>

          <dl className="relative mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {statistics.map((stat) => {
              const Icon = getIcon(stat.icon)
              return (
                <div key={stat.label} className="border-l border-white/20 pl-5">
                  <dt className="flex items-center gap-2 text-sm font-medium text-blue-100">
                    <Icon className="size-4 text-accent" aria-hidden="true" />
                    {stat.label}
                    {stat.isPlaceholder && (
                      <span className="rounded bg-white/15 px-1.5 py-0.5 text-[0.6rem] font-bold tracking-wider uppercase">
                        Sample
                      </span>
                    )}
                  </dt>
                  <dd className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </dd>
                </div>
              )
            })}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

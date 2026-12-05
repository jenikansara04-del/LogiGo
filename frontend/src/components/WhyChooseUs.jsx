import { motion } from 'framer-motion'
import { Building2, Truck } from 'lucide-react'
import { whyChooseUs } from '../data/content.js'
import { getIcon } from '../utils/icons.js'
import SectionHeading from './ui/SectionHeading.jsx'

const layout = [
  'md:col-span-2 lg:col-span-2 lg:row-span-2',
  'lg:col-span-2',
  '',
  '',
  'lg:col-span-2',
  'md:col-span-2 lg:col-span-2',
]

function MatchVisual() {
  const rows = [
    { name: '14 ft Truck', fit: 92 },
    { name: '20 ft Container', fit: 46 },
    { name: 'Mini truck', fit: 28 },
  ]
  return (
    <div className="mt-8 grid gap-3" aria-hidden="true">
      {rows.map((row, i) => (
        <div key={row.name} className="rounded-xl border border-white/10 bg-white/5 p-3">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 font-semibold text-white">
              <Truck className="size-4 text-accent" />
              {row.name}
            </span>
            <span className={i === 0 ? 'font-bold text-accent' : 'text-slate-400'}>{row.fit}% fit</span>
          </div>
          <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className={`h-full rounded-full ${i === 0 ? 'bg-accent' : 'bg-white/30'}`}
              initial={{ width: 0 }}
              whileInView={{ width: `${row.fit}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: 0.2 + i * 0.12, ease: 'easeOut' }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

function CapacityVisual() {
  return (
    <div className="mt-6 flex items-end gap-2" aria-hidden="true">
      {[30, 48, 62, 80, 94].map((h, i) => (
        <motion.span
          key={h}
          className={`w-full rounded-md ${i === 3 ? 'bg-royal' : 'bg-royal/15'}`}
          initial={{ height: 6 }}
          whileInView={{ height: h * 0.6 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: i * 0.06 }}
        />
      ))}
    </div>
  )
}

function ConnectVisual() {
  return (
    <div className="mt-6 flex items-center gap-3" aria-hidden="true">
      <span className="grid size-11 place-items-center rounded-xl bg-royal/10 text-royal">
        <Building2 className="size-5" />
      </span>
      <span className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-slate-200">
        <motion.span
          className="absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-royal to-accent"
          animate={{ left: ['-33%', '100%'] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </span>
      <span className="grid size-11 place-items-center rounded-xl bg-accent/15 text-accent-600">
        <Truck className="size-5" />
      </span>
    </div>
  )
}

function ModulesVisual() {
  return (
    <div className="mt-6 flex flex-wrap gap-2" aria-hidden="true">
      {['Orders', 'Vehicles', 'Routes', 'Tracking', 'Records'].map((m) => (
        <span key={m} className="rounded-full border border-slate-200 bg-surface px-3 py-1 text-xs font-semibold text-slate-600">
          {m}
        </span>
      ))}
    </div>
  )
}

const visuals = { 0: MatchVisual, 1: CapacityVisual, 4: ConnectVisual, 5: ModulesVisual }

export default function WhyChooseUs() {
  return (
    <section aria-labelledby="why-heading" className="relative bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="why-heading"
          eyebrow="Why Logigo"
          title="Why Businesses Choose Smarter Logistics."
          description="Built around the decisions that make or break a delivery: the right vehicle, the right route and the right information at the right time."
        />

        <ul className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, i) => {
            const Icon = getIcon(item.icon)
            const Visual = visuals[i]
            const featured = i === 0
            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className={`group relative flex flex-col overflow-hidden rounded-3xl p-7 transition-shadow duration-300 sm:p-8 ${layout[i]} ${
                  featured
                    ? 'bg-navy text-white shadow-lift'
                    : 'border border-slate-200/80 bg-white shadow-soft hover:shadow-lift'
                }`}
              >
                {featured && (
                  <>
                    <div className="bg-grid-light absolute inset-0 opacity-60" aria-hidden="true" />
                    <div className="absolute -top-24 -right-24 size-72 rounded-full bg-royal/40 blur-3xl" aria-hidden="true" />
                  </>
                )}
                <div className="relative flex items-start justify-between gap-4">
                  <span
                    className={`grid size-12 shrink-0 place-items-center rounded-2xl ${
                      featured ? 'bg-accent text-navy' : 'bg-royal/10 text-royal'
                    }`}
                  >
                    <Icon className="size-[22px]" aria-hidden="true" />
                  </span>
                  <span
                    className={`text-sm font-bold tabular-nums ${featured ? 'text-white/30' : 'text-slate-300'}`}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3
                  className={`relative mt-6 font-bold ${featured ? 'text-2xl text-white sm:text-[1.7rem]' : 'text-lg text-navy'}`}
                >
                  {item.title}
                </h3>
                <p className={`relative mt-2 leading-relaxed ${featured ? 'max-w-md text-slate-300' : 'text-[0.95rem] text-slate-600'}`}>
                  {item.description}
                </p>
                {Visual && (
                  <div className="relative mt-auto">
                    <Visual />
                  </div>
                )}
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

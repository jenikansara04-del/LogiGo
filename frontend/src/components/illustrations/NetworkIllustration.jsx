import { motion } from 'framer-motion'
import { Building2, Package, Store, Truck, Warehouse } from 'lucide-react'
import { LogoMark } from '../ui/Logo.jsx'

const nodes = [
  { icon: Building2, label: 'Enterprise', x: 16, y: 26, tone: 'royal' },
  { icon: Store, label: 'Retailer', x: 14, y: 72, tone: 'royal' },
  { icon: Warehouse, label: 'Warehouse', x: 50, y: 14, tone: 'navy' },
  { icon: Truck, label: 'Transporter', x: 84, y: 28, tone: 'accent' },
  { icon: Package, label: 'Receiver', x: 82, y: 76, tone: 'accent' },
]

const tones = {
  royal: 'bg-royal text-white',
  navy: 'bg-navy text-white',
  accent: 'bg-accent text-navy',
}

/** Logigo at the centre of a network connecting businesses and transporters. */
export default function NetworkIllustration() {
  return (
    <div
      className="relative aspect-square w-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-surface to-white ring-1 ring-slate-200"
      role="img"
      aria-label="Logigo at the centre of a network connecting enterprises, warehouses, transporters and receivers"
    >
      <div className="bg-grid absolute inset-0 mask-radial" aria-hidden="true" />

      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {[18, 30, 42].map((r) => (
          <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="#2563EB" strokeOpacity="0.12" strokeWidth="0.3" />
        ))}
        {nodes.map((n) => (
          <line
            key={n.label}
            x1="50"
            y1="50"
            x2={n.x}
            y2={n.y}
            stroke={n.tone === 'accent' ? '#F59E0B' : '#2563EB'}
            strokeOpacity="0.55"
            strokeWidth="0.45"
            strokeDasharray="1.5 1.5"
            className="animate-dash"
          />
        ))}
      </svg>

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 160, damping: 16 }}
        aria-hidden="true"
      >
        <span className="absolute inset-0 animate-ping-slow rounded-3xl bg-royal/30" />
        <span className="relative grid size-20 place-items-center rounded-3xl bg-white shadow-lift ring-1 ring-slate-200 sm:size-24">
          <LogoMark className="size-12 sm:size-14" />
        </span>
      </motion.div>

      {nodes.map((n, i) => {
        const Icon = n.icon
        return (
          <motion.div
            key={n.label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
            aria-hidden="true"
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: 'easeInOut' }}
              className="flex flex-col items-center gap-1.5"
            >
              <span className={`grid size-11 place-items-center rounded-2xl shadow-soft sm:size-12 ${tones[n.tone]}`}>
                <Icon className="size-5" />
              </span>
              <span className="rounded-full bg-white px-2 py-0.5 text-[0.65rem] font-semibold text-navy shadow-soft sm:text-xs">
                {n.label}
              </span>
            </motion.div>
          </motion.div>
        )
      })}
    </div>
  )
}

import { motion } from 'framer-motion'
import { Bell, Check, MapPin, Wallet, X } from 'lucide-react'
import Truck, { TruckDefs } from './Truck.jsx'

const fleet = [
  { id: 'MH 12 · 4471', type: '14 ft Truck', available: true },
  { id: 'MH 14 · 2208', type: '20 ft Container', available: true },
  { id: 'MH 12 · 9013', type: 'Mini truck', available: false },
]

const earnings = [38, 52, 44, 66, 58, 74, 88]

function FleetScene() {
  return (
    <svg viewBox="0 0 520 170" className="h-full w-full" aria-hidden="true">
      <defs>
        <TruckDefs />
        <linearGradient id="fleet-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2563EB" stopOpacity="0.35" />
          <stop offset="1" stopColor="#2563EB" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="520" height="170" fill="url(#fleet-sky)" />
      {/* depot skyline */}
      <g fill="#fff" opacity="0.06">
        <rect x="20" y="40" width="70" height="90" rx="4" />
        <rect x="100" y="64" width="50" height="66" rx="4" />
        <rect x="380" y="30" width="60" height="100" rx="4" />
        <rect x="450" y="58" width="52" height="72" rx="4" />
      </g>
      <rect y="130" width="520" height="40" fill="#0A1C2E" opacity="0.6" />
      <path d="M0 150H520" stroke="#fff" strokeOpacity="0.2" strokeWidth="2" strokeDasharray="16 14" />
      <Truck transform="translate(36 70) scale(0.9)" cargo="#1D4ED8" />
      <Truck transform="translate(196 62) scale(1)" cargo="#2563EB" />
      <Truck transform="translate(366 74) scale(0.85)" cargo="#F59E0B" label={false} />
    </svg>
  )
}

/** Illustrated partner workspace: fleet, incoming request and earnings. */
export default function FleetPreview() {
  return (
    <div className="relative" role="img" aria-label="Preview of the Logigo partner workspace with fleet availability, an incoming transport request and weekly earnings">
      <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-navy-800/80 shadow-[0_40px_80px_-30px_rgb(0_0_0_/_0.6)] backdrop-blur" aria-hidden="true">
        <div className="h-36 sm:h-44">
          <FleetScene />
        </div>

        <div className="grid gap-4 p-5 sm:grid-cols-[1.15fr_1fr] sm:p-6">
          {/* fleet availability */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">Fleet availability</p>
            <ul className="mt-3 grid gap-2.5">
              {fleet.map((v) => (
                <li key={v.id} className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">{v.type}</p>
                    <p className="text-xs text-slate-400">{v.id}</p>
                  </div>
                  <span
                    className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition ${
                      v.available ? 'bg-emerald-500' : 'bg-white/15'
                    }`}
                  >
                    <span
                      className={`absolute size-4 rounded-full bg-white shadow transition ${
                        v.available ? 'left-[18px]' : 'left-0.5'
                      }`}
                    />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* earnings */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-400 uppercase">
              <Wallet className="size-3.5 text-accent" /> This week
            </p>
            <p className="mt-2 text-2xl font-extrabold text-white">₹ 48,200</p>
            <p className="text-xs text-emerald-400">Sample data</p>
            <div className="mt-3 flex h-14 items-end gap-1.5">
              {earnings.map((h, i) => (
                <motion.span
                  key={i}
                  initial={{ height: 4 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.08 * i, ease: 'easeOut' }}
                  className={`w-full rounded-t ${i === earnings.length - 1 ? 'bg-accent' : 'bg-royal/70'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* incoming request */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-6 -left-3 w-64 rounded-2xl border border-slate-200 bg-white p-4 shadow-lift sm:-left-8"
        aria-hidden="true"
      >
        <div className="flex items-center gap-2">
          <span className="relative grid size-8 place-items-center rounded-lg bg-accent/15 text-accent-600">
            <Bell className="size-4" />
            <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full border-2 border-white bg-red-500" />
          </span>
          <p className="text-sm font-semibold text-navy">New transport request</p>
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
          <MapPin className="size-3.5 text-royal" /> 3 stops · 3.2 t · Electronics
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <span className="flex items-center justify-center gap-1 rounded-lg bg-royal py-1.5 text-xs font-semibold text-white">
            <Check className="size-3.5" /> Accept
          </span>
          <span className="flex items-center justify-center gap-1 rounded-lg border border-slate-200 py-1.5 text-xs font-semibold text-slate-600">
            <X className="size-3.5" /> Reject
          </span>
        </div>
      </motion.div>
    </div>
  )
}

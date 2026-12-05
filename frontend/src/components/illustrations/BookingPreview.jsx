import { motion } from 'framer-motion'
import { Calculator, Circle, MapPin, Package, Sparkles, Truck } from 'lucide-react'

const vehicles = [
  { name: 'Mini truck', capacity: '750 kg', fit: '48%' },
  { name: '14 ft Truck', capacity: '3.5 t', fit: '92%', recommended: true },
  { name: '20 ft Container', capacity: '7 t', fit: '46%' },
]

/** Illustrated product preview: booking a shipment with vehicle recommendations. */
export default function BookingPreview() {
  return (
    <div className="relative" role="img" aria-label="Preview of a Logigo shipment booking with vehicle recommendations and cost estimate">
      <div className="absolute -inset-4 rounded-[2.25rem] bg-gradient-to-br from-royal/20 via-transparent to-accent/20 blur-2xl" aria-hidden="true" />

      <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-lift" aria-hidden="true">
        {/* window bar */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-surface/70 px-5 py-3">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-slate-300" />
            <span className="size-2.5 rounded-full bg-slate-300" />
            <span className="size-2.5 rounded-full bg-slate-300" />
          </div>
          <p className="text-xs font-semibold text-slate-500">New shipment</p>
          <span className="w-10" />
        </div>

        <div className="grid gap-5 p-5 sm:p-6">
          {/* route */}
          <div className="rounded-2xl border border-slate-200 p-4">
            <div className="flex gap-3">
              <div className="flex flex-col items-center pt-1">
                <Circle className="size-3.5 fill-royal text-royal" />
                <span className="my-1 w-px flex-1 border-l-2 border-dashed border-slate-300" />
                <span className="grid size-4 place-items-center rounded-full bg-slate-200 text-[0.55rem] font-bold text-slate-600">2</span>
                <span className="my-1 w-px flex-1 border-l-2 border-dashed border-slate-300" />
                <MapPin className="size-4 fill-accent/30 text-accent-600" />
              </div>
              <div className="grid flex-1 gap-3 text-sm">
                <div>
                  <p className="text-[0.7rem] font-semibold tracking-wider text-slate-400 uppercase">Pickup</p>
                  <p className="font-semibold text-navy">Central Warehouse, Gate 2</p>
                </div>
                <div>
                  <p className="text-[0.7rem] font-semibold tracking-wider text-slate-400 uppercase">Stop</p>
                  <p className="font-semibold text-navy">Distribution Hub East</p>
                </div>
                <div>
                  <p className="text-[0.7rem] font-semibold tracking-wider text-slate-400 uppercase">Drop</p>
                  <p className="font-semibold text-navy">Retail Store #18</p>
                </div>
              </div>
            </div>
          </div>

          {/* cargo */}
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              ['Product', 'Electronics'],
              ['Quantity', '120 boxes'],
              ['Weight', '3.2 t'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-surface px-2 py-3">
                <p className="text-[0.65rem] font-semibold tracking-wider text-slate-400 uppercase">{label}</p>
                <p className="mt-0.5 text-sm font-bold text-navy">{value}</p>
              </div>
            ))}
          </div>

          {/* recommendations */}
          <div>
            <p className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-500 uppercase">
              <Sparkles className="size-3.5 text-accent" /> Recommended vehicles
            </p>
            <div className="mt-3 grid gap-2">
              {vehicles.map((v, i) => (
                <motion.div
                  key={v.name}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 * i + 0.2, duration: 0.5 }}
                  className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 ${
                    v.recommended ? 'border-royal bg-royal/5 ring-2 ring-royal/15' : 'border-slate-200'
                  }`}
                >
                  <span className={`grid size-9 place-items-center rounded-lg ${v.recommended ? 'bg-royal text-white' : 'bg-slate-100 text-slate-500'}`}>
                    <Truck className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-navy">{v.name}</p>
                    <p className="text-xs text-slate-500">Capacity {v.capacity}</p>
                  </div>
                  <span className={`text-xs font-bold ${v.recommended ? 'text-royal' : 'text-slate-400'}`}>{v.fit} fit</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* estimate */}
          <div className="flex items-center justify-between rounded-2xl bg-navy px-4 py-3.5 text-white">
            <span className="flex items-center gap-2 text-sm text-slate-300">
              <Calculator className="size-4 text-accent" /> Estimated cost
            </span>
            <span className="text-lg font-extrabold">₹ 8,450</span>
          </div>
        </div>
      </div>

      {/* floating chip */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-3 -bottom-5 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-lift sm:-right-6"
        aria-hidden="true"
      >
        <span className="grid size-8 place-items-center rounded-lg bg-accent/15 text-accent-600">
          <Package className="size-4" />
        </span>
        <span className="text-xs font-semibold text-navy">
          Booking confirmed
          <span className="block font-normal text-slate-500">Partner assigned in 4 min</span>
        </span>
      </motion.div>
    </div>
  )
}

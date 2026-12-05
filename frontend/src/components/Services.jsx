import { motion } from 'framer-motion'
import { services } from '../data/content.js'
import { getIcon } from '../utils/icons.js'
import SectionHeading from './ui/SectionHeading.jsx'

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="relative bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="services-heading"
          eyebrow="Services"
          title="Everything Your Logistics Needs, Under One Platform."
          description="One connected toolkit for moving goods: from matching the right vehicle to recording the final signature."
        />

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = getIcon(service.icon)
            return (
              <motion.li
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-soft transition-shadow duration-300 hover:shadow-lift"
              >
                <div
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-royal to-accent transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <div
                  className="absolute -top-16 -right-16 size-40 rounded-full bg-royal/5 transition-transform duration-500 group-hover:scale-150"
                  aria-hidden="true"
                />
                <span className="relative grid size-14 place-items-center rounded-2xl bg-royal/10 text-royal transition-colors duration-300 group-hover:bg-royal group-hover:text-white">
                  <Icon className="size-6" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <h3 className="relative mt-6 text-lg font-bold text-navy">{service.title}</h3>
                <p className="relative mt-2 text-[0.95rem] leading-relaxed text-slate-600">{service.description}</p>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

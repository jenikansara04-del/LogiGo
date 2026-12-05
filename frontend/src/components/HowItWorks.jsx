import { motion } from 'framer-motion'
import { steps } from '../data/content.js'
import { getIcon } from '../utils/icons.js'
import SectionHeading from './ui/SectionHeading.jsx'

const ease = [0.22, 1, 0.36, 1]

export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="relative overflow-hidden bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="how-heading"
          eyebrow="How It Works"
          title="Simple Process. Smarter Logistics."
          description="From the moment an order is created to the moment it is signed for, every step is visible to both sides."
        />

        <div className="relative mt-20">
          {/* desktop connector */}
          <div className="absolute top-8 right-[8.33%] left-[8.33%] hidden h-0.5 bg-slate-200 lg:block" aria-hidden="true">
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-royal via-royal to-accent"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.6, ease }}
            />
          </div>
          {/* mobile / tablet connector */}
          <div className="absolute top-2 bottom-2 left-8 w-0.5 bg-slate-200 lg:hidden" aria-hidden="true">
            <motion.div
              className="h-full origin-top bg-gradient-to-b from-royal to-accent"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.8, ease }}
            />
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-6 lg:gap-6">
            {steps.map((step, i) => {
              const Icon = getIcon(step.icon)
              const last = i === steps.length - 1
              return (
                <motion.li
                  key={step.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.55, delay: i * 0.12, ease }}
                  className="group relative flex gap-6 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
                >
                  <div className="relative shrink-0">
                    <span
                      className={`relative z-10 grid size-16 place-items-center rounded-2xl border-4 border-white shadow-soft transition-transform duration-300 group-hover:-translate-y-1 ${
                        last ? 'bg-accent text-navy' : 'bg-navy text-white'
                      }`}
                    >
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="absolute -top-2 -right-2 z-20 grid size-7 place-items-center rounded-full bg-royal text-xs font-bold text-white ring-4 ring-white">
                      {i + 1}
                    </span>
                  </div>

                  <div className="pt-1 lg:mt-7 lg:pt-0">
                    <p className="text-xs font-bold tracking-[0.18em] text-royal uppercase">Step {i + 1}</p>
                    <h3 className="mt-2 text-base leading-snug font-bold text-navy">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

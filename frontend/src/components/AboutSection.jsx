import { motion } from 'framer-motion'
import { aboutValues } from '../data/content.js'
import { getIcon } from '../utils/icons.js'
import NetworkIllustration from './illustrations/NetworkIllustration.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative bg-white py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className="mx-auto w-full max-w-lg">
          <NetworkIllustration />
        </Reveal>

        <div>
          <SectionHeading
            id="about-heading"
            align="left"
            eyebrow="About Logigo"
            title="Connecting Businesses. Simplifying Transportation."
            description="Logigo is designed to make goods transportation more organized, transparent and efficient. By connecting enterprises and delivery partners through one intelligent platform, we aim to simplify logistics operations and improve the movement of goods."
          />

          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {aboutValues.map((value, i) => {
              const Icon = getIcon(value.icon)
              return (
                <motion.li
                  key={value.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="rounded-2xl border border-slate-200 bg-surface/60 p-5"
                >
                  <Icon className="size-6 text-royal" aria-hidden="true" />
                  <h3 className="mt-4 font-bold text-navy">{value.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{value.description}</p>
                </motion.li>
              )
            })}
          </ul>

          <Reveal delay={0.1}>
            <blockquote className="mt-8 border-l-4 border-accent pl-5 text-lg leading-relaxed font-semibold text-navy">
              Our mission: every shipment matched to the right vehicle, on the right route, with
              nothing left to guesswork.
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

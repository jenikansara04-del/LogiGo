import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { actions, enterpriseBenefits } from '../data/content.js'
import { useAction } from '../hooks/useAction.js'
import { getIcon } from '../utils/icons.js'
import BookingPreview from './illustrations/BookingPreview.jsx'
import Button from './ui/Button.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

export default function EnterpriseSection() {
  const run = useAction()

  return (
    <section id="enterprises" aria-labelledby="enterprises-heading" className="relative bg-white py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className="order-2 mx-auto w-full max-w-lg lg:order-1">
          <BookingPreview />
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading
            id="enterprises-heading"
            align="left"
            eyebrow="For Enterprises"
            title="Logistics That Moves Your Business Forward."
            description="From small businesses to large enterprises, manage your goods transportation with smarter logistics solutions."
          />

          <ul className="mt-10 grid gap-x-6 gap-y-1 sm:grid-cols-2">
            {enterpriseBenefits.map((benefit, i) => {
              const Icon = getIcon(benefit.icon)
              return (
                <motion.li
                  key={benefit.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.45, delay: i * 0.05 }}
                  className="group flex items-center gap-3.5 border-b border-slate-100 py-3.5"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-royal/8 text-royal ring-1 ring-royal/15 transition-colors duration-300 group-hover:bg-royal group-hover:text-white">
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <span className="text-[0.95rem] leading-snug font-semibold text-navy">{benefit.title}</span>
                </motion.li>
              )
            })}
          </ul>

          <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center gap-5">
            <Button size="lg" icon={ArrowRight} onClick={() => run(actions.bookTransportation)}>
              START SHIPPING
            </Button>
            <p className="text-sm text-slate-500">Free to explore. Onboarding opens soon.</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

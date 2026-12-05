import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { actions, partnerBenefits } from '../data/content.js'
import { useAction } from '../hooks/useAction.js'
import { getIcon } from '../utils/icons.js'
import FleetPreview from './illustrations/FleetPreview.jsx'
import Button from './ui/Button.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

export default function PartnerSection() {
  const run = useAction()

  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="relative overflow-hidden bg-navy py-24 text-white lg:py-32"
    >
      <div className="bg-grid-light absolute inset-0 mask-fade-b" aria-hidden="true" />
      <div className="absolute top-1/3 -right-40 size-[36rem] rounded-full bg-royal/25 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-40 -left-20 size-[26rem] rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <SectionHeading
              id="partners-heading"
              align="left"
              dark
              eyebrow="For Delivery Partners"
              title="Your Fleet. Your Growth. Our Network."
              description="Join Logigo's growing transportation network and connect with businesses looking for reliable delivery partners."
            />
            <Reveal delay={0.1} className="mt-9">
              <Button size="lg" variant="accent" icon={ArrowRight} onClick={() => run(actions.becomePartner)}>
                JOIN AS A DELIVERY PARTNER
              </Button>
            </Reveal>
          </div>

          <Reveal className="mx-auto w-full max-w-xl pt-6 lg:pt-0">
            <FleetPreview />
          </Reveal>
        </div>

        <ol className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {partnerBenefits.map((benefit, i) => {
            const Icon = getIcon(benefit.icon)
            return (
              <motion.li
                key={benefit.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.07 }}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors duration-300 hover:border-accent/40 hover:bg-white/[0.07]"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-white/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-navy">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-bold text-white/25 tabular-nums" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-5 text-[0.95rem] leading-snug font-semibold text-white">{benefit.title}</p>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

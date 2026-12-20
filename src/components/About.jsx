import { motion } from 'framer-motion'
import { Code2, PenTool, Settings } from 'lucide-react'
import { ABOUT, SERVICES } from '../data/portfolioData'
import BracketButton from './ui/BracketButton'
import Divider from './ui/Divider'
import SectionHeading from './ui/SectionHeading'

const serviceIconMap = {
  design: PenTool,
  development: Code2,
  maintenance: Settings,
}

export default function About() {
  return (
    <section
      id="about"
      className="bg-radial-soft pt-20 pb-16 sm:pt-28 sm:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 text-center sm:px-10">
        <SectionHeading>{ABOUT.heading}</SectionHeading>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mx-auto mt-10 max-w-2xl text-sm leading-relaxed text-neutral-800 sm:text-[15px]"
        >
          {ABOUT.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="mt-10"
        >
          <BracketButton href={ABOUT.ctaHref}>{ABOUT.ctaLabel}</BracketButton>
        </motion.div>

        <Divider className="mt-16 sm:mt-20" />

        {/* 2-top, 1-bottom-centered desktop layout matching Figma */}
        <div className="mt-16 grid grid-cols-1 gap-12 text-left md:grid-cols-2 md:gap-x-16 md:gap-y-16 lg:mt-20">
          {SERVICES.map((service, index) => {
            const Icon = serviceIconMap[service.icon]
            const isLastCentered = index === SERVICES.length - 1
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative mx-auto w-full max-w-md pl-10 pt-5 ${
                  isLastCentered ? 'md:col-span-2' : ''
                }`}
              >
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.25}
                  className="pointer-events-none absolute left-0 top-0 h-16 w-16 text-black/10"
                />
                <h3 className="relative font-montserrat text-xl font-bold tracking-[0.18em] text-black sm:text-[22px]">
                  {service.title}
                </h3>
                <p className="relative mt-3 text-sm font-light leading-relaxed text-neutral-700">
                  {service.description}
                </p>
              </motion.article>
            )
          })}
        </div>

        <Divider className="mt-20 sm:mt-24" />
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { INTRO_BANNER } from '../data/portfolioData'
import BracketButton from './ui/BracketButton'

export default function IntroBanner() {
  return (
    <section className="relative overflow-hidden bg-banner-dark py-16 text-white sm:py-20">
      {/* Subtle oversized watermark monogram matching Figma ITberries banner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 select-none font-montserrat text-[220px] font-extrabold leading-none tracking-tighter text-black/45 rotate-[-14deg] border-[14px] border-black/35 px-10 py-6 sm:right-6 sm:text-[260px]"
      >
        {INTRO_BANNER.watermark}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16"
      >
        <h2 className="font-montserrat text-2xl font-bold tracking-[0.18em] sm:text-[30px]">
          {INTRO_BANNER.title}
        </h2>
        <p className="mt-5 max-w-4xl text-sm leading-relaxed text-neutral-300 sm:text-[15px]">
          {INTRO_BANNER.description}
        </p>
        <div className="mt-8">
          <BracketButton href={INTRO_BANNER.ctaHref} dark>
            {INTRO_BANNER.ctaLabel}
          </BracketButton>
        </div>
      </motion.div>
    </section>
  )
}

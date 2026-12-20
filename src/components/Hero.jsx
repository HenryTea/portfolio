import { motion } from 'framer-motion'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { MdAlternateEmail } from 'react-icons/md'
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData'

const iconMap = {
  mail: MdAlternateEmail,
  github: FaGithub,
  linkedin: FaLinkedinIn,
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full overflow-hidden bg-black lg:bg-hero-light"
    >
      {/* Desktop Diagonal Black Right Half */}
      <div
        aria-hidden="true"
        className="hero-diagonal-mask pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[56%] bg-black"
      />

      {/* Mobile Full-Width Portrait Background with Dark Gradient Overlay */}
      <div className="absolute inset-0 lg:hidden">
        <img
          src={PROFILE.portrait}
          alt={PROFILE.name}
          className="h-full w-full object-cover object-top opacity-80"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-black/60 to-transparent"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-6 pb-16 pt-28 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-16 lg:pb-0 lg:pt-20">
        {/* Left Column: Text + Social Icons */}
        <div className="flex w-full flex-col items-start text-white lg:w-[48%] lg:text-black">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-raleway text-xl font-bold sm:text-3xl lg:text-[36px]"
          >
            {PROFILE.greeting}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 font-raleway text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:mt-4 lg:text-[74px] xl:text-[82px]"
          >
            {PROFILE.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-raleway text-base font-bold text-neutral-300 sm:text-xl lg:mt-4 lg:text-[22px] lg:text-hero-muted"
          >
            {PROFILE.role}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex items-center gap-5 lg:mt-14"
          >
            {SOCIAL_LINKS.map((item) => {
              const Icon = iconMap[item.icon]
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={item.label}
                  className="flex h-12 w-12 items-center justify-center bg-white/15 text-white shadow-md backdrop-blur-xs transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:text-black lg:h-14 lg:w-14 lg:bg-[#c4c4c4] lg:text-black lg:hover:bg-black lg:hover:text-white"
                >
                  <Icon className="h-6 w-6 lg:h-7 lg:w-7" />
                </a>
              )
            })}
          </motion.div>
        </div>

        {/* Right Column: Desktop Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden w-[50%] items-end justify-center self-end lg:flex"
        >
          <img
            src={PROFILE.portrait}
            alt={PROFILE.name}
            className="max-h-[88svh] w-auto object-contain object-bottom drop-shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}

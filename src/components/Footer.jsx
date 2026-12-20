import { motion } from 'framer-motion'
import { useLenis } from 'lenis/react'
import { ChevronsUp, Mail } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa6'
import { FOOTER_SOCIALS, PROFILE } from '../data/portfolioData'

const footerIconMap = {
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
  mail: Mail,
}

export default function Footer() {
  const lenis = useLenis()

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-surface-dark py-16 text-center text-white sm:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <button
          type="button"
          onClick={scrollToTop}
          className="group inline-flex flex-col items-center gap-2 font-montserrat text-sm font-bold uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-80"
        >
          <motion.span
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex"
          >
            <ChevronsUp className="h-5 w-5" />
          </motion.span>
          <span>BACK TO TOP</span>
        </button>

        <div className="mt-10 flex items-center justify-center gap-7">
          {FOOTER_SOCIALS.map((item) => {
            const Icon = footerIconMap[item.icon]
            return (
              <a
                key={item.id}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={item.label}
                className="flex h-10 w-10 items-center justify-center text-white transition-transform duration-200 hover:-translate-y-1 hover:text-neutral-300"
              >
                <Icon className="h-6 w-6" />
              </a>
            )
          })}
        </div>

        <p className="mt-10 font-sans text-sm tracking-[0.04em] text-neutral-300">
          {PROFILE.copyright}
        </p>
      </div>
    </footer>
  )
}

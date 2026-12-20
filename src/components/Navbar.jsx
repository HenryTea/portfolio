import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLenis } from 'lenis/react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../data/portfolioData'
import LogoHL from './ui/LogoHL'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const lenis = useLenis()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    if (lenis) {
      lenis.scrollTo(href, { offset: -64 })
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'bg-nav-dark/95 backdrop-blur-sm shadow-lg'
          : 'bg-black lg:bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-16"
        aria-label="Primary Navigation"
      >
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className={`flex items-center transition-colors duration-300 ${
            scrolled || menuOpen ? 'text-white' : 'text-white lg:text-black'
          }`}
          aria-label="Hoang Le Home"
        >
          <LogoHL className="h-8 w-auto sm:h-9 lg:h-10" />
        </a>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-8 lg:flex xl:gap-12">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-montserrat text-[15px] font-semibold tracking-[0.04em] text-white transition-opacity hover:opacity-70"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="rounded-full bg-white px-6 py-2.5 font-montserrat text-[13px] font-bold uppercase tracking-[0.08em] text-black transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
          >
            CONTACT ME
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className="inline-flex h-10 w-10 items-center justify-center text-white lg:hidden"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-black/95 lg:hidden"
          >
            <div className="flex flex-col divide-y divide-white/10 text-center">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="py-4 font-montserrat text-sm font-semibold tracking-[0.06em] text-white transition-colors hover:bg-white/10"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="bg-white py-4 font-montserrat text-sm font-bold uppercase tracking-[0.1em] text-black transition-colors hover:bg-neutral-200"
              >
                CONTACT ME
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

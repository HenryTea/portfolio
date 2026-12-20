import { motion } from 'framer-motion'

export default function SectionHeading({
  children,
  dark = false,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`inline-flex items-center justify-center border-[6px] sm:border-[8px] px-8 sm:px-14 py-4 sm:py-5 ${
        dark ? 'border-white text-white' : 'border-black text-black'
      } ${className}`}
    >
      <h2 className="font-montserrat text-xl sm:text-[30px] font-bold tracking-[0.355em] pl-[0.355em] uppercase leading-none">
        {children}
      </h2>
    </motion.div>
  )
}

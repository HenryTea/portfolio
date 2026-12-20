import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  PORTFOLIO_FILTERS,
  PROFILE,
  PROJECTS,
} from '../data/portfolioData'
import ProjectModal from './ui/ProjectModal'
import SectionHeading from './ui/SectionHeading'

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter))

  return (
    <section id="portfolio" className="bg-surface-dark text-white">
      {/* Header Banner */}
      <div className="relative flex h-64 w-full items-center justify-center overflow-hidden sm:h-80">
        <img
          src={PROFILE.portfolioBanner}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-white/25 backdrop-blur-[1px]"
        />
        <div className="relative z-10 flex items-center justify-center px-6">
          <SectionHeading>PORTFOLIO</SectionHeading>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex justify-center bg-surface-dark px-6 py-8 sm:py-10">
        <div
          className="inline-flex border-b border-white/25"
          role="tablist"
          aria-label="Filter projects"
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`relative px-6 pb-3 font-montserrat text-xs font-semibold uppercase tracking-[0.16em] transition-colors sm:px-10 sm:text-sm ${
                  isActive
                    ? 'text-off-white'
                    : 'text-filter-muted hover:text-neutral-300'
                }`}
              >
                {filter.label}
                {isActive && (
                  <motion.span
                    layoutId="portfolio-filter-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-white"
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Edge-to-Edge 3x2 Responsive Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="group relative aspect-[16/10] w-full overflow-hidden bg-black"
            >
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />

              {/* Hover / Focus Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/75 px-6 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                <span className="font-montserrat text-[10px] font-semibold italic tracking-[0.14em] text-neutral-300">
                  {project.categoryLabel}
                </span>
                <h3 className="mt-2 font-montserrat text-2xl font-bold tracking-[0.15em] text-white">
                  {project.title}
                </h3>
                <p className="mt-2 max-w-xs text-xs text-neutral-200">
                  {project.subtitle}
                </p>

                <div className="mt-5 flex items-center gap-4">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="border-x border-white px-5 py-1.5 font-montserrat text-[11px] font-semibold uppercase tracking-[0.16em] text-off-white transition-colors hover:bg-white hover:text-black"
                  >
                    DEMO
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="border-x border-white px-5 py-1.5 font-montserrat text-[11px] font-semibold uppercase tracking-[0.16em] text-off-white transition-colors hover:bg-white hover:text-black"
                  >
                    MORE
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Bottom Strip */}
      <div className="bg-surface-dark py-6 text-center">
        <p className="font-montserrat text-base font-semibold text-off-white sm:text-xl">
          And many more to come!
        </p>
      </div>

      <ProjectModal
        project={selectedProject}
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null)
        }}
      />
    </section>
  )
}

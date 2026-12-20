import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, Github, X } from 'lucide-react'

export default function ProjectModal({ project, open, onOpenChange }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && project && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-surface-dark text-white shadow-2xl border border-white/10 focus:outline-none"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                  <Dialog.Close
                    aria-label="Close modal"
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-white hover:text-black"
                  >
                    <X className="h-4 w-4" />
                  </Dialog.Close>
                </div>

                <div className="p-6 sm:p-8">
                  <p className="font-montserrat text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
                    {project.categoryLabel}
                  </p>
                  <Dialog.Title className="mt-1.5 font-montserrat text-2xl sm:text-3xl font-bold tracking-[0.08em]">
                    {project.title}
                  </Dialog.Title>
                  <Dialog.Description className="mt-3 text-sm leading-relaxed text-neutral-300">
                    {project.description}
                  </Dialog.Description>

                  {project.tech?.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((item) => (
                        <span
                          key={item}
                          className="border border-white/20 px-3 py-1 font-montserrat text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border-x-2 border-white px-6 py-2 font-montserrat text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white hover:text-black"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border-x-2 border-neutral-500 px-6 py-2 font-montserrat text-xs font-semibold uppercase tracking-[0.18em] text-neutral-200 transition-colors hover:border-white hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Source Code
                    </a>
                  </div>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}

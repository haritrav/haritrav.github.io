import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Github, Layers, CheckCircle2, Info } from 'lucide-react'

export default function ProjectPreviewModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="w-full max-w-xl glass-panel rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
              <div className="flex items-center gap-2.5">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                  Interactive Project Preview
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-5">
              <div>
                <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-mono bg-indigo-400/10 text-indigo-300 border border-indigo-400/25 mb-2">
                  {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold text-white"
                >
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {project.highlights && project.highlights.length > 0 && (
                <div className="space-y-2">
                  <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Key Highlights
                  </div>
                  <ul className="space-y-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 border border-slate-700/80 text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-cyan-400/5 border border-cyan-400/20 text-xs text-slate-300">
                <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  Live deployment URL is currently an editable placeholder. Add your
                  deployed link to <code className="text-cyan-300">liveUrl</code> in{' '}
                  <code className="text-cyan-300">src/data/portfolioData.js</code> to
                  open the live site directly.
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 transition-colors"
                >
                  <Github className="w-4 h-4 text-cyan-400" />
                  <span>
                    {project.githubIsProfileFallback
                      ? 'View GitHub Profile'
                      : 'View Source Code'}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-fuchsia-400 via-purple-400 to-amber-300 text-slate-950"
                >
                  Done
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

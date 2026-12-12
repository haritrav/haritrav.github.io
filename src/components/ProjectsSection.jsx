import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Github,
  ExternalLink,
  FolderGit2,
  Pencil,
  Check,
  RotateCcw,
  PlusCircle,
} from 'lucide-react'
import SectionHeader from './SectionHeader'
import ProjectPreviewModal from './ProjectPreviewModal'
import { PROJECTS } from '../data/portfolioData'

const STORAGE_KEY = 'haritra_portfolio_custom_descriptions'

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [customDescriptions, setCustomDescriptions] = useState({})
  const [editingId, setEditingId] = useState(null)
  const [draftText, setDraftText] = useState('')

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        setCustomDescriptions(JSON.parse(saved))
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [])

  const saveDescription = (projectId) => {
    const trimmed = draftText.trim()
    if (!trimmed) return
    const updated = { ...customDescriptions, [projectId]: trimmed }
    setCustomDescriptions(updated)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch {
      // Ignore storage errors
    }
    setEditingId(null)
  }

  const resetDescription = (projectId) => {
    const updated = { ...customDescriptions }
    delete updated[projectId]
    setCustomDescriptions(updated)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch {
      // Ignore storage errors
    }
    setEditingId(null)
  }

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Featured Projects"
          title="Building Practical Web Experiences"
          subtitle="Structured with reusable data schemas so future builds and case studies plug right in seamlessly."
        />

        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          {PROJECTS.map((project, idx) => {
            const activeDescription =
              customDescriptions[project.id] || project.description
            const isEditing = editingId === project.id

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative flex flex-col justify-between rounded-3xl glass-panel border border-slate-800/90 hover:border-cyan-400/45 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 shadow-xl shadow-black/20"
              >
                {/* Hover top gradient line */}
                <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Card Top Meta */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="p-2.5 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 text-cyan-300">
                      <FolderGit2 className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-slate-900 border border-slate-700/80 text-slate-300">
                        {project.category}
                      </span>
                      {project.isEditableDescription && !isEditing && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(project.id)
                            setDraftText(activeDescription)
                          }}
                          title="Edit description"
                          aria-label={`Edit ${project.title} description`}
                          className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Title & Editable Description */}
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                    {project.title}
                  </h3>

                  {isEditing ? (
                    <div className="mt-3 space-y-2.5">
                      <textarea
                        rows={4}
                        value={draftText}
                        onChange={(e) => setDraftText(e.target.value)}
                        aria-label={`Edit description for ${project.title}`}
                        className="w-full rounded-xl bg-slate-950 border border-cyan-400/40 px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => saveDescription(project.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-400 text-slate-950 hover:bg-cyan-300 transition-colors"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Save</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => resetDescription(project.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white transition-colors"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Reset</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-3 text-sm sm:text-[15px] text-slate-300/90 leading-relaxed">
                      {activeDescription}
                    </p>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900/90 border border-slate-800 text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Links */}
                <div className="mt-7 pt-5 border-t border-slate-800/80 flex items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 hover:border-slate-500 transition-all"
                  >
                    <Github className="w-4 h-4 text-cyan-400" />
                    <span>GitHub</span>
                  </a>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-fuchsia-400 via-purple-400 to-amber-300 text-slate-950 hover:shadow-lg hover:shadow-fuchsia-500/20 transition-all"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedProject({
                          ...project,
                          description: activeDescription,
                        })
                      }
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-cyan-400/15 hover:bg-cyan-400/25 text-cyan-200 border border-cyan-400/35 transition-all"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </motion.article>
            )
          })}

          {/* Extensible Future Projects Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="flex flex-col justify-between rounded-3xl border border-dashed border-slate-700/80 bg-slate-900/30 p-6 sm:p-7"
          >
            <div className="space-y-4">
              <div className="inline-flex p-2.5 rounded-2xl bg-indigo-400/10 border border-indigo-400/20 text-indigo-300">
                <PlusCircle className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                Future Projects &amp; Roadmap
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                This showcase is data-driven. Append new project objects to{' '}
                <code className="font-mono text-xs text-cyan-300">PROJECTS</code> in{' '}
                <code className="font-mono text-xs text-cyan-300">
                  src/data/portfolioData.js
                </code>{' '}
                as new software, AI, and embedded builds ship.
              </p>
            </div>

            <a
              href="https://github.com/haritrav"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700/80 hover:border-indigo-400/40 transition-all"
            >
              <Github className="w-4 h-4 text-indigo-400" />
              <span>Follow Upcoming Builds on GitHub</span>
            </a>
          </motion.div>
        </div>
      </div>

      <ProjectPreviewModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}

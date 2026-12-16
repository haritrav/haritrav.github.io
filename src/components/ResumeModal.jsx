import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Download, Printer, FileText, Info, ExternalLink } from 'lucide-react'
import {
  PROFILE,
  CONTACT_INFO,
  SKILL_CATEGORIES,
  PROJECTS,
  HACKATHON_EXPERIENCE,
  CERTIFICATIONS,
  INDUSTRIAL_VISITS,
  ACHIEVEMENTS,
} from '../data/portfolioData'

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  const handleDownloadTextResume = () => {
    const lines = [
      `${PROFILE.displayName}`,
      `${PROFILE.degree}`,
      `${PROFILE.college} | ${PROFILE.academicYear} | Graduation: ${PROFILE.graduationYear} | CGPA: ${PROFILE.cgpa}`,
      `Location: ${PROFILE.location}`,
      `Email: ${CONTACT_INFO.email} (Editable Placeholder)`,
      `GitHub: ${CONTACT_INFO.githubUrl}`,
      `LinkedIn: ${CONTACT_INFO.linkedinUrl}`,
      `Credly: https://www.credly.com/user/haritra-venkat`,
      `LeetCode: ${CONTACT_INFO.leetcodeUrl}`,
      '',
      'TECHNICAL SKILLS',
      ...SKILL_CATEGORIES.map(
        (cat) =>
          `- ${cat.title}: ${cat.skills
            .map((s) => (s.level ? `${s.name} (${s.level})` : s.name))
            .join(', ')}`
      ),
      '',
      'PROJECTS',
      ...PROJECTS.map((p) => `- ${p.title}: ${p.description}`),
      '',
      'HACKATHON EXPERIENCE',
      ...HACKATHON_EXPERIENCE.map(
        (h) => `- ${h.title} (${h.role}): ${h.points.join(' ')}`
      ),
      '',
      'CERTIFICATIONS',
      ...CERTIFICATIONS.map((c) => `- ${c.title} (${c.issuer})`),
      '',
      'INDUSTRIAL VISITS',
      ...INDUSTRIAL_VISITS.map((v) => `- ${v.organization} (${v.fullName})`),
      '',
      'ACHIEVEMENTS & ACTIVITIES',
      ...ACHIEVEMENTS.map((a) => `- ${a.title}`),
    ]

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'Haritra_Venkat_Resume_Summary.txt'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <AnimatePresence>
      {open && (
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
            aria-labelledby="resume-modal-title"
            className="w-full max-w-2xl max-h-[88vh] flex flex-col glass-panel rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/70 shrink-0">
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-cyan-400" />
                <span
                  id="resume-modal-title"
                  className="font-mono text-xs uppercase tracking-wider text-cyan-300"
                >
                  Resume Preview · {PROFILE.name}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume preview"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Resume Sheet */}
            <div className="p-6 overflow-y-auto space-y-5 text-sm text-slate-300">
              <div className="pb-4 border-b border-slate-800">
                <h3 className="font-display text-2xl font-bold text-white">
                  {PROFILE.displayName}
                </h3>
                <p className="text-cyan-300 font-medium mt-0.5">{PROFILE.degree}</p>
                <p className="text-xs text-slate-400 mt-1">
                  {PROFILE.college} · {PROFILE.academicYear} · Graduation{' '}
                  {PROFILE.graduationYear} · CGPA {PROFILE.cgpa} · {PROFILE.location}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-cyan-300 mb-2">
                    Technical Stack
                  </div>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {SKILL_CATEGORIES.map((cat) => (
                      <li key={cat.id}>
                        <span className="text-white font-medium">{cat.title}:</span>{' '}
                        {cat.skills
                          .map((s) => (s.level ? `${s.name} (${s.level})` : s.name))
                          .join(', ')}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-cyan-300 mb-2">
                    Certifications &amp; Hackathons
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {CERTIFICATIONS.map((c) => (
                      <li key={c.id}>• {c.title}</li>
                    ))}
                    {HACKATHON_EXPERIENCE.map((h) => (
                      <li key={h.id}>
                        • {h.title} ({h.role})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-cyan-300 mb-2">
                  Projects &amp; Industrial Exposure
                </div>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {PROJECTS.map((p) => (
                    <li key={p.id}>
                      <span className="text-white font-medium">{p.title}:</span>{' '}
                      {p.description}
                    </li>
                  ))}
                  {INDUSTRIAL_VISITS.map((v) => (
                    <li key={v.id}>
                      <span className="text-white font-medium">Industrial Visit:</span>{' '}
                      {v.organization}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-cyan-400/5 border border-cyan-400/20 text-xs text-slate-300">
                <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  Want the button to download your custom PDF directly? Place your PDF in{' '}
                  <code className="text-cyan-300">portfolio/public/</code> and set{' '}
                  <code className="text-cyan-300">PROFILE.resumeUrl</code> in{' '}
                  <code className="text-cyan-300">src/data/portfolioData.js</code>.
                </span>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-end gap-3 px-6 py-4 border-t border-slate-800 bg-slate-950/70 shrink-0">
              <a
                href="./resume.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-fuchsia-300" />
                <span>Open Shareable Page</span>
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 transition-colors"
              >
                <Printer className="w-4 h-4 text-indigo-400" />
                <span>Print / Save PDF</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadTextResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-fuchsia-400 via-purple-400 to-amber-300 text-slate-950 hover:shadow-lg hover:shadow-fuchsia-500/20 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume Summary</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

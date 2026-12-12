import { motion } from 'framer-motion'
import {
  BadgeCheck,
  ExternalLink,
  Trophy,
  Sparkles,
  Users,
  Plus,
  Medal,
} from 'lucide-react'
import SectionHeader from './SectionHeader'
import { CERTIFICATIONS, ACHIEVEMENTS } from '../data/portfolioData'

const ACHIEVEMENT_ICONS = {
  badminton: Medal,
  cultural: Sparkles,
  'leadership-collab': Users,
}

export default function CredentialsAndAchievements() {
  return (
    <section id="credentials" className="relative py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Certifications & Activities"
          title="Verified Credentials & All-Round Achievements"
          subtitle="Combining technical certification milestones with sports, cultural recognition, and team leadership."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Certifications Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-xs uppercase tracking-widest text-emerald-300 flex items-center gap-2">
                <BadgeCheck className="w-4 h-4" />
                <span>Certifications</span>
              </h3>
              <a
                href="https://www.credly.com/user/haritra-venkat"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-slate-400 hover:text-emerald-300 transition-colors"
              >
                Credly Profile →
              </a>
            </div>

            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-panel rounded-3xl border border-slate-800/90 hover:border-emerald-400/45 p-6 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="p-2.5 rounded-2xl bg-emerald-400/10 border border-emerald-400/25 text-emerald-300">
                    <BadgeCheck className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-400/10 text-emerald-300 border border-emerald-400/25">
                    {cert.level}
                  </span>
                </div>

                <h4 className="mt-4 font-display text-xl font-bold text-white">
                  {cert.title}
                </h4>
                <p className="text-xs font-mono text-slate-400 mt-1">
                  Issued by {cert.issuer}
                </p>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {cert.summary}
                </p>

                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-400/10 hover:bg-emerald-400/20 text-emerald-300 border border-emerald-400/30 transition-all"
                >
                  <span>Verify on Credly</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            ))}

            {/* Extensible slot for upcoming certifications */}
            <div className="rounded-3xl border border-dashed border-slate-800 bg-slate-900/25 p-5 flex items-center gap-3.5">
              <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400">
                <Plus className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-medium text-slate-200">
                  More Certifications Coming Soon
                </div>
                <div className="text-xs text-slate-400">
                  Easily add new badges to <code className="text-cyan-300">CERTIFICATIONS</code>{' '}
                  in <code className="text-cyan-300">portfolioData.js</code>.
                </div>
              </div>
            </div>
          </div>

          {/* Achievements & Activities Column */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-amber-300 flex items-center gap-2">
              <Trophy className="w-4 h-4" />
              <span>Achievements &amp; Activities</span>
            </h3>

            <div className="grid gap-4">
              {ACHIEVEMENTS.map((ach, idx) => {
                const Icon = ACHIEVEMENT_ICONS[ach.id] || Trophy
                return (
                  <motion.div
                    key={ach.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="group glass-panel rounded-3xl border border-slate-800/90 hover:border-amber-400/40 p-6 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-2xl bg-amber-400/10 border border-amber-400/25 text-amber-300 shrink-0 group-hover:scale-105 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-amber-300/90">
                          {ach.category}
                        </span>
                        <h4 className="mt-1 font-display text-lg sm:text-xl font-bold text-white">
                          {ach.title}
                        </h4>
                        <p className="mt-2 text-sm text-slate-300/90 leading-relaxed">
                          {ach.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

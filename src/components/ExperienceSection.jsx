import { motion } from 'framer-motion'
import {
  Zap,
  Users,
  Clock,
  Flag,
  Building2,
  Factory,
  Compass,
} from 'lucide-react'
import SectionHeader from './SectionHeader'
import { HACKATHON_EXPERIENCE, INDUSTRIAL_VISITS } from '../data/portfolioData'

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Experience & Exposure"
          title="Hackathon Leadership & Industrial Visits"
          subtitle="Hands-on problem solving under intense hackathon timelines paired with real-world engineering exposure."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Hackathon Timeline Card */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-2.5 text-sm font-mono uppercase tracking-wider text-cyan-300">
              <Zap className="w-4 h-4" />
              <span>Hackathon Experience</span>
            </div>

            <div className="relative pl-6 border-l border-slate-800 space-y-6">
              {HACKATHON_EXPERIENCE.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative glass-panel rounded-3xl border border-slate-800/90 hover:border-cyan-400/45 p-6 sm:p-7 transition-all duration-300"
                >
                  {/* Timeline Node */}
                  <span className="absolute -left-[31px] top-8 flex h-4 w-4 items-center justify-center rounded-full bg-cyan-400/20 border border-cyan-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-cyan-400/10 text-cyan-300 border border-cyan-400/25">
                      <Flag className="w-3 h-3" />
                      {item.role}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-slate-900 text-slate-300 border border-slate-700/80">
                      <Clock className="w-3 h-3 text-indigo-400" />
                      {item.format}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {item.title}
                  </h3>

                  <ul className="mt-4 space-y-3">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-300"
                      >
                        <Users className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Industrial Visits */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-2.5 text-sm font-mono uppercase tracking-wider text-indigo-300">
              <Compass className="w-4 h-4" />
              <span>Industrial Visits</span>
            </div>

            <div className="space-y-4">
              {INDUSTRIAL_VISITS.map((visit, idx) => {
                const Icon = idx === 0 ? Factory : Building2
                return (
                  <motion.div
                    key={visit.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="group glass-panel rounded-3xl border border-slate-800/90 hover:border-indigo-400/45 p-6 transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-2xl bg-indigo-400/10 border border-indigo-400/25 text-indigo-300 shrink-0 group-hover:scale-105 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="space-y-1.5">
                        <span className="inline-block font-mono text-[11px] uppercase tracking-wider text-indigo-300">
                          {visit.category}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                          {visit.organization}
                        </h3>
                        <p className="text-xs font-medium text-slate-400">
                          {visit.fullName}
                        </p>
                        <p className="pt-1 text-sm text-slate-300/90 leading-relaxed">
                          {visit.description}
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

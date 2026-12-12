import { motion } from 'framer-motion'
import {
  BrainCircuit,
  BookOpenCheck,
  Users,
  Compass,
  Sparkles,
  GraduationCap,
  MapPin,
  Award,
} from 'lucide-react'
import SectionHeader from './SectionHeader'
import { ABOUT_HIGHLIGHTS, PROFILE } from '../data/portfolioData'

const HIGHLIGHT_ICONS = {
  'problem-solving': BrainCircuit,
  'continuous-learning': BookOpenCheck,
  'team-collaboration': Users,
  leadership: Compass,
  creativity: Sparkles,
}

export default function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Bridging Electronics Foundations with Modern Software Engineering"
          subtitle="An enthusiastic Electronics and Communication Engineering student driven by software engineering, programming, web development, and emerging technologies."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Narrative & Academic Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 glass-panel rounded-3xl border border-slate-800/90 p-6 sm:p-8 space-y-6"
          >
            <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">
              <p>
                I&apos;m currently pursuing my{' '}
                <span className="text-white font-medium">{PROFILE.degree}</span> at{' '}
                <span className="text-cyan-300 font-medium">{PROFILE.college}</span>. My
                academic journey in ECE gives me a systems-level view of how hardware
                operates, while my passion for software development empowers me to build
                practical digital products.
              </p>
              <p>
                Whether it&apos;s developing web platforms for campus events, solving
                algorithmic and SQL challenges, or leading a team during a 24-hour
                hackathon, I thrive where curiosity meets disciplined execution.
              </p>
            </div>

            {/* Academic Snapshot */}
            <div className="pt-5 border-t border-slate-800/80 space-y-3">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-cyan-400/10 border border-cyan-400/20 text-cyan-300">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Education
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {PROFILE.college}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    {PROFILE.shortDegree} · {PROFILE.academicYear} (Class of{' '}
                    {PROFILE.graduationYear})
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-900/70 border border-slate-800">
                  <Award className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div>
                    <div className="text-[11px] font-mono text-slate-400">CGPA</div>
                    <div className="text-sm font-bold text-white">{PROFILE.cgpa}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-900/70 border border-slate-800">
                  <MapPin className="w-4 h-4 text-indigo-400 shrink-0" />
                  <div>
                    <div className="text-[11px] font-mono text-slate-400">Location</div>
                    <div className="text-sm font-bold text-white">{PROFILE.location}</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Strengths Bento Grid */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[item.id] || Sparkles
              const isWide = idx === ABOUT_HIGHLIGHTS.length - 1
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className={`group relative rounded-3xl glass-panel border border-slate-800/90 hover:border-cyan-400/40 p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 ${
                    isWide ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-2xl bg-gradient-to-br from-cyan-400/15 to-indigo-500/15 border border-cyan-400/20 text-cyan-300 group-hover:scale-105 transition-transform shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-semibold text-white group-hover:text-cyan-200 transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

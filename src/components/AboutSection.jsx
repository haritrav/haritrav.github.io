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
          {/* Left Narrative & Academic Passport Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 relative overflow-hidden glass-panel rounded-3xl border border-slate-800/90 p-6 sm:p-8 space-y-6"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-400/50 to-amber-300/50" />

            <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">
              <p>
                I&apos;m currently pursuing my{' '}
                <span className="text-white font-medium">{PROFILE.degree}</span> at{' '}
                <span className="text-fuchsia-300 font-medium">{PROFILE.college}</span>. My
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

            {/* Academic Passport Snapshot */}
            <div className="pt-5 border-t border-slate-800/80 space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-fuchsia-400/15 border border-fuchsia-400/25 text-fuchsia-300">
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

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-400/10 to-slate-900/80 border border-amber-400/25 space-y-2">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-amber-300 shrink-0" />
                    <span className="text-[11px] font-mono text-amber-200/80 uppercase">
                      CGPA
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-lg font-bold text-white">
                      {PROFILE.cgpa}
                    </span>
                    <span className="font-mono text-xs text-slate-400">/ 10.0</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-fuchsia-400 to-amber-300"
                      style={{ width: '89.5%' }}
                    />
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-900/75 border border-slate-800 flex flex-col justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-fuchsia-300 shrink-0" />
                    <span className="text-[11px] font-mono text-slate-400 uppercase">
                      Location
                    </span>
                  </div>
                  <div>
                    <div className="font-display text-base font-bold text-white">
                      {PROFILE.location}
                    </div>
                    <div className="font-mono text-[10px] text-slate-400 mt-0.5">
                      Graduating {PROFILE.graduationYear}
                    </div>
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
                  className={`group relative rounded-3xl glass-panel border border-slate-800/90 hover:border-fuchsia-400/40 p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 ${
                    isWide ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-2xl bg-gradient-to-br from-fuchsia-400/15 to-amber-400/15 border border-fuchsia-400/25 text-fuchsia-300 group-hover:scale-105 transition-transform shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-semibold text-white group-hover:text-fuchsia-200 transition-colors">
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

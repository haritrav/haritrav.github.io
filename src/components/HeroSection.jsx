import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDownRight,
  Download,
  MapPin,
  GraduationCap,
  Cpu,
  Code2,
  Sparkles,
  Activity,
  Award,
  Calendar,
} from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

function CgpaGauge({ cgpa }) {
  const numeric = parseFloat(cgpa) || 8.95
  const radius = 26
  const circumference = 2 * Math.PI * radius
  const progress = Math.min(Math.max(numeric / 10, 0), 1)
  const strokeDashoffset = circumference * (1 - progress)

  return (
    <div className="relative flex items-center justify-center w-16 h-16 shrink-0">
      <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="cgpaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F0ABFC" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#FBBF24" />
          </linearGradient>
        </defs>
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke="rgba(158, 144, 184, 0.18)"
          strokeWidth="5"
        />
        <motion.circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke="url(#cgpaGrad)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.2, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-sm font-bold text-white leading-none">
          {cgpa}
        </span>
        <span className="font-mono text-[8px] uppercase tracking-wider text-amber-300 mt-0.5">
          /10
        </span>
      </div>
    </div>
  )
}

function DeveloperVisual() {
  const [activeTab, setActiveTab] = useState('developer')

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      className="relative w-full max-w-lg mx-auto lg:ml-auto transition-transform duration-300"
    >
      {/* Ambient Orbital Glow */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-fuchsia-500/25 via-purple-500/20 to-amber-400/20 rounded-[2.2rem] blur-2xl opacity-80 animate-pulse-slow pointer-events-none" />

      {/* Outer Holographic Identity Frame */}
      <div className="relative glass-panel rounded-3xl border border-fuchsia-400/25 shadow-2xl shadow-purple-950/45 overflow-hidden">
        {/* Top Shimmer Line */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-fuchsia-400/70 to-amber-300/70" />

        {/* Top Bar with Mode Switcher */}
        <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-slate-800/80 bg-slate-950/70">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-1.5 font-mono text-[10px] uppercase tracking-widest text-slate-400 hidden sm:inline">
              ID // HV-2029
            </span>
          </div>

          <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-900 border border-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('developer')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono text-[11px] transition-all ${
                activeTab === 'developer'
                  ? 'bg-fuchsia-400/15 text-fuchsia-200 border border-fuchsia-400/35'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Code2 className="w-3 h-3" />
              <span>profile.json</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('ece')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono text-[11px] transition-all ${
                activeTab === 'ece'
                  ? 'bg-amber-400/15 text-amber-200 border border-amber-400/35'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Cpu className="w-3 h-3" />
              <span>ece_signal.sys</span>
            </button>
          </div>
        </div>

        {/* Sculpted Identity Banner: Name + Year + CGPA Gauge */}
        <div className="p-5 sm:p-6 space-y-5">
          <div className="relative rounded-2xl bg-gradient-to-br from-purple-950/60 via-slate-900/80 to-amber-950/30 border border-slate-700/70 p-4 overflow-hidden">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-fuchsia-400 via-purple-500 to-amber-300 text-slate-950 font-display font-bold text-lg shadow-lg shadow-fuchsia-500/25 shrink-0">
                  HV
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-fuchsia-300">
                    Engineering Pass
                  </div>
                  <div className="font-display text-base sm:text-lg font-bold text-white truncate">
                    {PROFILE.displayName}
                  </div>
                  <div className="text-xs text-slate-300 truncate">
                    B.E. ECE · {PROFILE.academicYear} · {PROFILE.graduationYear}
                  </div>
                </div>
              </div>

              {/* Animated CGPA Gauge */}
              <div className="flex flex-col items-center shrink-0">
                <CgpaGauge cgpa={PROFILE.cgpa} />
                <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400 mt-1">
                  CGPA
                </span>
              </div>
            </div>

            {/* 4-Year Degree Milestone Bar */}
            <div className="mt-4 pt-3 border-t border-slate-800/80">
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-400 mb-1.5">
                <span>Sathyabama Institute</span>
                <span className="text-amber-300">
                  {PROFILE.academicYear} · Graduating {PROFILE.graduationYear}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {['Yr 1', 'Yr 2 · Now', 'Yr 3', '2029'].map((step, index) => {
                  const isCompleted = index === 0
                  const isCurrent = index === 1
                  return (
                    <div key={step} className="space-y-1">
                      <div
                        className={`h-1.5 rounded-full ${
                          isCompleted
                            ? 'bg-purple-400/70'
                            : isCurrent
                            ? 'bg-gradient-to-r from-fuchsia-400 to-amber-300 shadow-[0_0_10px_rgba(240,171,252,0.6)]'
                            : 'bg-slate-800'
                        }`}
                      />
                      <div
                        className={`font-mono text-[9px] text-center ${
                          isCurrent ? 'text-fuchsia-200 font-semibold' : 'text-slate-500'
                        }`}
                      >
                        {step}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Interactive Tab Body */}
          {activeTab === 'developer' ? (
            <div className="rounded-2xl bg-slate-950/75 border border-slate-800/90 p-4 font-mono text-xs sm:text-[13px] leading-relaxed space-y-1 overflow-x-auto">
              <div className="text-slate-500">{'// verified academic & engineering profile'}</div>
              <div>
                <span className="text-fuchsia-400">const</span>{' '}
                <span className="text-amber-300">haritra</span>{' '}
                <span className="text-slate-400">=</span>{' '}
                <span className="text-slate-300">{'{'}</span>
              </div>
              <div className="pl-4">
                <span className="text-slate-400">name:</span>{' '}
                <span className="text-emerald-300">"{PROFILE.name}"</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">year:</span>{' '}
                <span className="text-emerald-300">"{PROFILE.academicYear} (Class of {PROFILE.graduationYear})"</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">cgpa:</span>{' '}
                <span className="text-amber-300">{PROFILE.cgpa}</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">coreStack:</span>{' '}
                <span className="text-fuchsia-200">["C", "Python", "SQL", "HTML/CSS"]</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">exploring:</span>{' '}
                <span className="text-purple-300">["DSA", "AI", "UI/UX", "Embedded"]</span>
              </div>
              <div className="text-slate-300">{'}'}</div>
            </div>
          ) : (
            <div className="space-y-3.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="flex items-center gap-2 text-fuchsia-300">
                  <Activity className="w-4 h-4 text-amber-300" />
                  ECE ↔ SOFTWARE BRIDGE
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-400/10 text-emerald-300 border border-emerald-400/20">
                  ACTIVE
                </span>
              </div>

              {/* Animated Signal Waveform SVG */}
              <div className="relative h-24 rounded-2xl bg-slate-950/80 border border-slate-800/80 overflow-hidden flex items-center px-3">
                <svg viewBox="0 0 360 90" className="w-full h-full">
                  <defs>
                    <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#F0ABFC" />
                      <stop offset="50%" stopColor="#A855F7" />
                      <stop offset="100%" stopColor="#FBBF24" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d="M 0 45 Q 22 15, 45 45 T 90 45 T 135 45 T 180 45 T 225 45 T 270 45 T 315 45 T 360 45"
                    fill="none"
                    stroke="url(#waveGrad)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.4 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
                  />
                  <motion.path
                    d="M 0 45 L 40 45 L 55 20 L 70 70 L 85 45 L 150 45 L 165 25 L 180 65 L 195 45 L 270 45 L 285 20 L 300 70 L 315 45 L 360 45"
                    fill="none"
                    stroke="rgba(240,171,252,0.28)"
                    strokeWidth="1.5"
                    initial={{ x: -20 }}
                    animate={{ x: 20 }}
                    transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
                  />
                </svg>
              </div>

              <div className="grid grid-cols-2 gap-2.5 font-mono text-[11px]">
                <div className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800">
                  <div className="text-slate-500">DOMAIN FOCUS</div>
                  <div className="text-slate-200 mt-0.5">Embedded + Software</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800">
                  <div className="text-slate-500">LEADERSHIP</div>
                  <div className="text-amber-300 mt-0.5">NEXORA Team Lead</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Floating Accent Badge */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl glass-panel border border-fuchsia-400/30 shadow-xl absolute -bottom-4 -left-4"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
        </span>
        <span className="font-mono text-xs text-slate-200">
          Open to Internships &amp; Collaborations
        </span>
      </motion.div>
    </motion.div>
  )
}

export default function HeroSection({ onExploreWork, onOpenResume }) {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center pt-28 pb-20 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      {/* Background Architectural Grid & Ambient Gradients */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70 pointer-events-none" />
      <div className="absolute -top-32 left-1/4 w-[28rem] h-[28rem] bg-purple-600/18 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/5 w-[26rem] h-[26rem] bg-rose-500/14 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/3 w-[20rem] h-[20rem] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Intro & Academic Highlight Cards */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/70 backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span className="font-mono text-xs text-slate-200">
                {PROFILE.college}
              </span>
              <span className="text-slate-600">•</span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-fuchsia-300">
                <MapPin className="w-3 h-3" />
                {PROFILE.location}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="space-y-3"
            >
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-white">
                Hi, I&apos;m{' '}
                <span className="text-gradient-cyan">Haritra Venkat</span>
              </h1>
              <p className="font-display text-lg sm:text-xl lg:text-2xl font-medium text-fuchsia-300/95 tracking-tight">
                {PROFILE.heroTagline}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-slate-300/90 text-base sm:text-lg leading-relaxed max-w-2xl"
            >
              {PROFILE.heroIntro}
            </motion.p>

            {/* Unique 3-Tile Academic Showcase Strip (Degree, Year, CGPA) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 max-w-2xl"
            >
              <div className="group flex items-center gap-3 p-3.5 rounded-2xl glass-panel border border-slate-800 hover:border-purple-400/45 transition-all">
                <div className="p-2 rounded-xl bg-purple-400/15 border border-purple-400/25 text-purple-300 shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Degree
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-white truncate">
                    B.E. ECE
                  </div>
                </div>
              </div>

              <div className="group flex items-center gap-3 p-3.5 rounded-2xl glass-panel border border-slate-800 hover:border-fuchsia-400/45 transition-all">
                <div className="p-2 rounded-xl bg-fuchsia-400/15 border border-fuchsia-400/25 text-fuchsia-300 shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Academic Year
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-white truncate">
                    {PROFILE.academicYear} · {PROFILE.graduationYear}
                  </div>
                </div>
              </div>

              <div className="group flex items-center gap-3 p-3.5 rounded-2xl bg-gradient-to-br from-amber-400/12 via-fuchsia-500/10 to-slate-900/90 border border-amber-400/35 hover:border-amber-300/70 transition-all shadow-lg shadow-amber-950/20">
                <div className="p-2 rounded-xl bg-amber-400/20 border border-amber-400/35 text-amber-300 shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-amber-200/80">
                    CGPA Score
                  </div>
                  <div className="text-sm font-bold text-white">
                    {PROFILE.cgpa}{' '}
                    <span className="text-xs font-mono font-normal text-amber-300">
                      / 10
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                type="button"
                onClick={onExploreWork}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-semibold text-sm sm:text-base bg-gradient-to-r from-fuchsia-400 via-purple-400 to-amber-300 text-slate-950 shadow-lg shadow-fuchsia-500/20 hover:shadow-fuchsia-400/35 hover:-translate-y-0.5 transition-all"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-semibold text-sm sm:text-base bg-slate-900/80 hover:bg-slate-800/90 text-white border border-slate-700/80 hover:border-fuchsia-400/50 backdrop-blur-md hover:-translate-y-0.5 transition-all"
              >
                <Download className="w-4 h-4 text-amber-300 transition-transform group-hover:-translate-y-0.5" />
                <span>Download Resume</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Holographic Engineering Pass & Interactive Console */}
          <div className="lg:col-span-5 min-w-0">
            <DeveloperVisual />
          </div>
        </div>
      </div>
    </section>
  )
}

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
} from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

function DeveloperVisual() {
  const [activeTab, setActiveTab] = useState('developer')

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-lg mx-auto lg:ml-auto"
    >
      {/* Ambient Orbital Glow */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-fuchsia-500/20 via-purple-500/15 to-amber-500/15 rounded-[2rem] blur-2xl opacity-70 animate-pulse-slow pointer-events-none" />

      {/* Outer Animated Frame */}
      <div className="relative glass-panel rounded-3xl border border-slate-700/60 shadow-2xl shadow-purple-950/35 overflow-hidden">
        {/* Top Window Chrome */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800/80 bg-slate-950/60">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>

          {/* Interactive Mode Switcher */}
          <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-900 border border-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('developer')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono text-[11px] transition-all ${
                activeTab === 'developer'
                  ? 'bg-cyan-400/15 text-cyan-300 border border-cyan-400/30'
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
                  ? 'bg-indigo-400/15 text-indigo-300 border border-indigo-400/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Cpu className="w-3 h-3" />
              <span>ece_signal.sys</span>
            </button>
          </div>
        </div>

        {/* Visual Body */}
        <div className="p-5 sm:p-6">
          {activeTab === 'developer' ? (
            <div className="font-mono text-xs sm:text-[13px] leading-relaxed space-y-1.5">
              <div className="text-slate-500">{'// verified academic & engineering profile'}</div>
              <div>
                <span className="text-indigo-400">const</span>{' '}
                <span className="text-cyan-300">haritra</span>{' '}
                <span className="text-slate-400">=</span>{' '}
                <span className="text-slate-300">{'{'}</span>
              </div>
              <div className="pl-4">
                <span className="text-slate-400">name:</span>{' '}
                <span className="text-emerald-300">"{PROFILE.name}"</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">degree:</span>{' '}
                <span className="text-emerald-300">"B.E. ECE (2nd Year)"</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">institute:</span>{' '}
                <span className="text-emerald-300">"Sathyabama Institute"</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">cgpa:</span>{' '}
                <span className="text-amber-300">{PROFILE.cgpa}</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">classOf:</span>{' '}
                <span className="text-amber-300">{PROFILE.graduationYear}</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">coreStack:</span>{' '}
                <span className="text-cyan-200">["C", "Python", "SQL", "HTML/CSS"]</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">exploring:</span>{' '}
                <span className="text-indigo-300">["DSA", "AI", "UI/UX", "Embedded"]</span>
              </div>
              <div className="text-slate-300">{'}'}</div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="flex items-center gap-2 text-indigo-300">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  ECE ↔ SOFTWARE BRIDGE
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-400/10 text-emerald-300 border border-emerald-400/20">
                  ACTIVE
                </span>
              </div>

              {/* Animated Signal Waveform SVG */}
              <div className="relative h-28 rounded-xl bg-slate-950/80 border border-slate-800/80 overflow-hidden flex items-center px-3">
                <svg viewBox="0 0 360 90" className="w-full h-full">
                  <defs>
                    <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#22D3EE" />
                      <stop offset="50%" stopColor="#818CF8" />
                      <stop offset="100%" stopColor="#34D399" />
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
                    stroke="rgba(34,211,238,0.28)"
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
                  <div className="text-cyan-300 mt-0.5">NEXORA Team Lead</div>
                </div>
              </div>
            </div>
          )}

          {/* Bottom Telemetry Metrics */}
          <div className="mt-5 pt-4 border-t border-slate-800/80 grid grid-cols-3 gap-3 text-center">
            <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/70">
              <div className="font-display text-lg font-bold text-white">{PROFILE.cgpa}</div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                CGPA
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/70">
              <div className="font-display text-lg font-bold text-cyan-300">2nd Yr</div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                B.E. ECE
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/70">
              <div className="font-display text-lg font-bold text-indigo-300">
                {PROFILE.graduationYear}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Graduating
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Accent Badge */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl glass-panel border border-cyan-400/30 shadow-xl absolute -bottom-4 -left-4"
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
          {/* Left Column: Intro & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/70 backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span className="font-mono text-xs text-slate-300">
                {PROFILE.college}
              </span>
              <span className="text-slate-600">•</span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-cyan-300">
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

            {/* Academic Chips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="flex flex-wrap items-center gap-2.5 pt-1"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/75 border border-slate-800 text-xs font-medium text-slate-300">
                <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
                {PROFILE.shortDegree}
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-slate-900/75 border border-slate-800 text-xs font-mono text-slate-300">
                {PROFILE.academicYear} · Class of {PROFILE.graduationYear}
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-cyan-400/10 border border-cyan-400/25 text-xs font-mono text-cyan-300">
                CGPA: {PROFILE.cgpa}
              </span>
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
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-semibold text-sm sm:text-base bg-slate-900/80 hover:bg-slate-800/90 text-white border border-slate-700/80 hover:border-cyan-400/50 backdrop-blur-md hover:-translate-y-0.5 transition-all"
              >
                <Download className="w-4 h-4 text-cyan-400 transition-transform group-hover:-translate-y-0.5" />
                <span>Download Resume</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Developer Visual Animation */}
          <div className="lg:col-span-5">
            <DeveloperVisual />
          </div>
        </div>
      </div>
    </section>
  )
}

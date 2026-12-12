import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Code2,
  Globe,
  Database,
  GitBranch,
  Cpu,
  Layers,
} from 'lucide-react'
import SectionHeader from './SectionHeader'
import { SKILL_CATEGORIES } from '../data/portfolioData'

const CATEGORY_ICONS = {
  programming: Code2,
  'web-development': Globe,
  database: Database,
  tools: GitBranch,
  interests: Cpu,
}

const ACCENT_CLASSES = {
  cyan: {
    border: 'hover:border-cyan-400/45',
    iconBg: 'bg-cyan-400/10 border-cyan-400/25 text-cyan-300',
    pill: 'bg-cyan-400/10 text-cyan-200 border-cyan-400/25',
    glow: 'from-cyan-500/10 to-transparent',
  },
  indigo: {
    border: 'hover:border-indigo-400/45',
    iconBg: 'bg-indigo-400/10 border-indigo-400/25 text-indigo-300',
    pill: 'bg-indigo-400/10 text-indigo-200 border-indigo-400/25',
    glow: 'from-indigo-500/10 to-transparent',
  },
  emerald: {
    border: 'hover:border-emerald-400/45',
    iconBg: 'bg-emerald-400/10 border-emerald-400/25 text-emerald-300',
    pill: 'bg-emerald-400/10 text-emerald-200 border-emerald-400/25',
    glow: 'from-emerald-500/10 to-transparent',
  },
  amber: {
    border: 'hover:border-amber-400/45',
    iconBg: 'bg-amber-400/10 border-amber-400/25 text-amber-300',
    pill: 'bg-amber-400/10 text-amber-200 border-amber-400/25',
    glow: 'from-amber-500/10 to-transparent',
  },
  violet: {
    border: 'hover:border-violet-400/45',
    iconBg: 'bg-violet-400/10 border-violet-400/25 text-violet-300',
    pill: 'bg-violet-400/10 text-violet-200 border-violet-400/25',
    glow: 'from-violet-500/10 to-transparent',
  },
}

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory)

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeader
            index="02"
            eyebrow="Technical Skills"
            title="Core Stack & Technical Interests"
            subtitle="Organized by domain—reflecting real hands-on foundations without artificial skill percentages."
          />

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2 lg:mb-12">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono transition-all border ${
                selectedCategory === 'all'
                  ? 'bg-cyan-400/15 text-cyan-300 border-cyan-400/40'
                  : 'bg-slate-900/70 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>All Domains</span>
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all border ${
                  selectedCategory === cat.id
                    ? 'bg-cyan-400/15 text-cyan-300 border-cyan-400/40'
                    : 'bg-slate-900/70 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2
            const style = ACCENT_CLASSES[category.accent] || ACCENT_CLASSES.cyan
            const isInterests = category.id === 'interests' && selectedCategory === 'all'

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`group relative overflow-hidden rounded-3xl glass-panel border border-slate-800/90 ${
                  style.border
                } p-6 transition-all duration-300 hover:-translate-y-1 ${
                  isInterests ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${style.glow} opacity-60 pointer-events-none`}
                />

                <div className="relative">
                  <div className="flex items-center gap-3.5 mb-5">
                    <div className={`p-2.5 rounded-2xl border ${style.iconBg}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-400">{category.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <motion.div
                        key={skill.name}
                        whileHover={{ scale: 1.03 }}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-900/85 border border-slate-700/70 hover:border-slate-500/80 transition-colors"
                      >
                        <span className="text-sm font-medium text-slate-100">
                          {skill.name}
                        </span>
                        {skill.level && (
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border ${style.pill}`}
                          >
                            {skill.level}
                          </span>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

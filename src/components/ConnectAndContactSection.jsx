import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Github,
  Linkedin,
  BadgeCheck,
  ExternalLink,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
} from 'lucide-react'
import SectionHeader from './SectionHeader'
import { SOCIAL_PROFILES, CONTACT_INFO } from '../data/portfolioData'

function LeetCodeIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.5 4.5 9.2 11.8a2.5 2.5 0 0 0 0 3.5l3.5 3.5a2.5 2.5 0 0 0 3.5 0l2.3-2.3" />
      <path d="M13 13.5h7" />
      <path d="M7.5 8.5 5 11a2.5 2.5 0 0 0 0 3.5l2.5 2.5" />
    </svg>
  )
}

const SOCIAL_ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  credly: BadgeCheck,
  leetcode: LeetCodeIcon,
}

const SOCIAL_THEME = {
  cyan: {
    border: 'hover:border-cyan-400/60',
    glow: 'group-hover:shadow-[0_0_35px_-8px_rgba(34,211,238,0.45)]',
    iconBox: 'bg-cyan-400/10 border-cyan-400/30 text-cyan-300',
    button:
      'bg-cyan-400/15 hover:bg-cyan-400 text-cyan-200 hover:text-slate-950 border-cyan-400/35',
  },
  indigo: {
    border: 'hover:border-indigo-400/60',
    glow: 'group-hover:shadow-[0_0_35px_-8px_rgba(129,140,248,0.45)]',
    iconBox: 'bg-indigo-400/10 border-indigo-400/30 text-indigo-300',
    button:
      'bg-indigo-400/15 hover:bg-indigo-400 text-indigo-200 hover:text-slate-950 border-indigo-400/35',
  },
  emerald: {
    border: 'hover:border-emerald-400/60',
    glow: 'group-hover:shadow-[0_0_35px_-8px_rgba(52,211,153,0.45)]',
    iconBox: 'bg-emerald-400/10 border-emerald-400/30 text-emerald-300',
    button:
      'bg-emerald-400/15 hover:bg-emerald-400 text-emerald-200 hover:text-slate-950 border-emerald-400/35',
  },
  amber: {
    border: 'hover:border-amber-400/60',
    glow: 'group-hover:shadow-[0_0_35px_-8px_rgba(251,191,36,0.45)]',
    iconBox: 'bg-amber-400/10 border-amber-400/30 text-amber-300',
    button:
      'bg-amber-400/15 hover:bg-amber-400 text-amber-200 hover:text-slate-950 border-amber-400/35',
  },
}

export default function ConnectAndContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      // Fallback ignored if clipboard blocked
    }
  }

  const validateForm = () => {
    const nextErrors = {}
    if (!formState.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!formState.email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!formState.message.trim() || formState.message.trim().length < 8) {
      nextErrors.message = 'Please enter a short message (at least 8 characters).'
    }
    return nextErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validation = validateForm()
    setErrors(validation)
    if (Object.keys(validation).length > 0) return

    setSubmitted(true)
    setFormState({ name: '', email: '', message: '' })
  }

  return (
    <>
      {/* Dedicated Connect With Me Section */}
      <section id="connect" className="relative py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="06"
            eyebrow="Connect With Me"
            title="Verified Professional Profiles"
            subtitle="Explore my code repositories, coding practice on LeetCode, LinkedIn profile, and verified Credly credentials."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SOCIAL_PROFILES.map((profile, idx) => {
              const Icon = SOCIAL_ICON_MAP[profile.id] || ExternalLink
              const theme = SOCIAL_THEME[profile.accent] || SOCIAL_THEME.cyan

              return (
                <motion.div
                  key={profile.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className={`group relative flex flex-col justify-between rounded-3xl glass-panel border border-slate-800/90 ${theme.border} ${theme.glow} p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div
                        className={`p-3 rounded-2xl border ${theme.iconBox} transition-transform duration-300 group-hover:scale-110`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-xs text-slate-400">
                        {profile.handle}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-white">
                      {profile.platform}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300/90 leading-relaxed">
                      {profile.description}
                    </p>
                  </div>

                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-6 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border transition-all duration-300 ${theme.button}`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{profile.ctaLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                  </a>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="07"
            eyebrow="Contact"
            title="Let's Build Something Meaningful"
            subtitle="Open to internships, technical collaborations, hackathon teams, and software engineering opportunities."
          />

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Contact Details */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5 space-y-4"
            >
              {/* Editable Email Placeholder Card */}
              <div className="glass-panel rounded-3xl border border-slate-800/90 p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-cyan-400/10 border border-cyan-400/25 text-cyan-300">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                        Email Address
                      </div>
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="text-sm sm:text-base font-semibold text-white hover:text-cyan-300 transition-colors break-all"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {CONTACT_INFO.emailIsPlaceholder && (
                  <p className="mt-3 text-xs font-mono text-amber-300/80">
                    Editable placeholder — update `CONTACT_INFO.email` in{' '}
                    <code>src/data/portfolioData.js</code>.
                  </p>
                )}
              </div>

              {/* LinkedIn & GitHub Direct Rows */}
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between glass-panel rounded-3xl border border-slate-800/90 hover:border-indigo-400/50 p-5 transition-all group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-2xl bg-indigo-400/10 border border-indigo-400/25 text-indigo-300">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      LinkedIn
                    </div>
                    <div className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                      linkedin.com/in/haritra-venkat-b51817394
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-indigo-300 shrink-0" />
              </a>

              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between glass-panel rounded-3xl border border-slate-800/90 hover:border-cyan-400/50 p-5 transition-all group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-2xl bg-cyan-400/10 border border-cyan-400/25 text-cyan-300">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      GitHub
                    </div>
                    <div className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      github.com/haritrav
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-cyan-300 shrink-0" />
              </a>

              <a
                href={CONTACT_INFO.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between glass-panel rounded-3xl border border-slate-800/90 hover:border-amber-400/50 p-5 transition-all group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-2xl bg-amber-400/10 border border-amber-400/25 text-amber-300">
                    <LeetCodeIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      LeetCode
                    </div>
                    <div className="text-sm font-semibold text-white group-hover:text-amber-300 transition-colors">
                      leetcode.com/u/haritrav
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-amber-300 shrink-0" />
              </a>

              <div className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-slate-900/50 border border-slate-800/80 text-sm text-slate-300">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Based in {CONTACT_INFO.location}</span>
              </div>
            </motion.div>

            {/* Right Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-7 glass-panel rounded-3xl border border-slate-800/90 p-6 sm:p-8"
            >
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="inline-flex p-3.5 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-emerald-300">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Message Ready!
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 max-w-md mx-auto">
                    Thank you for reaching out. Your message has been validated and
                    captured locally—you can also connect directly via LinkedIn or email.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formState.name}
                        onChange={(e) => {
                          setFormState({ ...formState, name: e.target.value })
                          if (errors.name) setErrors({ ...errors, name: undefined })
                        }}
                        placeholder="Enter your name"
                        className="w-full rounded-xl bg-slate-950/80 border border-slate-800 focus:border-cyan-400/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formState.email}
                        onChange={(e) => {
                          setFormState({ ...formState, email: e.target.value })
                          if (errors.email) setErrors({ ...errors, email: undefined })
                        }}
                        placeholder="you@example.com"
                        className="w-full rounded-xl bg-slate-950/80 border border-slate-800 focus:border-cyan-400/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={formState.message}
                      onChange={(e) => {
                        setFormState({ ...formState, message: e.target.value })
                        if (errors.message) setErrors({ ...errors, message: undefined })
                      }}
                      placeholder="Write a message regarding internships, projects, or collaborations..."
                      className="w-full rounded-xl bg-slate-950/80 border border-slate-800 focus:border-cyan-400/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl text-sm font-semibold bg-gradient-to-r from-fuchsia-400 via-purple-400 to-amber-300 text-slate-950 hover:shadow-lg hover:shadow-fuchsia-500/25 hover:-translate-y-0.5 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}

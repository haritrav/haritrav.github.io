import { Github, Linkedin, BadgeCheck, Terminal, Code2 } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-800/80 bg-[#060409] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-cyan-400/10 border border-cyan-400/20 text-cyan-300">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <div className="font-display font-bold text-sm text-white">
              {PROFILE.displayName}
            </div>
            <div className="text-xs text-slate-400">
              {PROFILE.shortDegree} · {PROFILE.location}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/haritrav"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com/in/haritra-venkat-b51817394"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-indigo-300 hover:border-indigo-400/40 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="https://www.credly.com/user/haritra-venkat"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Credly Profile"
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-300 hover:border-emerald-400/40 transition-colors"
          >
            <BadgeCheck className="w-4 h-4" />
          </a>
          <a
            href="https://leetcode.com/u/haritrav/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode Profile"
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-amber-300 hover:border-amber-400/40 transition-colors"
          >
            <Code2 className="w-4 h-4" />
          </a>
        </div>

        <p className="text-xs font-mono text-slate-500 text-center sm:text-right">
          © {currentYear} Haritra Venkat. Built with React, Vite &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  )
}

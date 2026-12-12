import { motion } from 'framer-motion'

export default function SectionDivider() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <div className="relative h-px w-full bg-gradient-to-r from-transparent via-slate-800 to-transparent flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0.4 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="px-3 bg-[#09070D] flex items-center gap-1.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400/50" />
          <span className="w-6 h-px bg-gradient-to-r from-fuchsia-400/40 to-amber-300/40" />
          <span className="w-1.5 h-1.5 rounded-full bg-amber-300/50" />
        </motion.div>
      </div>
    </div>
  )
}

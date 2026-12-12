import { motion } from 'framer-motion'

export default function SectionHeader({ index, eyebrow, title, subtitle, align = 'left' }) {
  const isCentered = align === 'center'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 ${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-3xl'}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-cyan-400/20 bg-cyan-400/5 mb-4 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        {index && (
          <span className="font-mono text-xs font-semibold text-cyan-400">{index}</span>
        )}
        <span className="h-1 w-1 rounded-full bg-cyan-400/70" />
        <span className="font-mono text-xs uppercase tracking-widest text-slate-300">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-white leading-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3.5 text-slate-400 text-base sm:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}

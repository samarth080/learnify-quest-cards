import { motion } from 'framer-motion'

interface ProgressBarProps {
  value: number
  total?: number
  from?: number
  animate?: boolean
  dark?: boolean
  label?: string
  className?: string
}

export function ProgressBar({ value, total = 5, from = 0, animate = true, dark = false, label, className = '' }: ProgressBarProps) {
  const percent = Math.max(0, Math.min(100, (value / total) * 100))
  const initial = Math.max(0, Math.min(100, (from / total) * 100))
  return (
    <div className={className} aria-label={`${label ?? 'Quest progress'}: ${value} of ${total}`}>
      <div className="mb-2 flex items-center justify-between gap-3 text-xs font-semibold">
        <span className={dark ? 'text-white/70' : 'text-brand-muted'}>{label ?? 'Quest progress'}</span>
        <span className={dark ? 'text-white' : 'text-brand-ink'}>{value} of {total}</span>
      </div>
      <div className={`h-2.5 overflow-hidden rounded-full ${dark ? 'bg-white/15' : 'bg-brand-ink/10'}`}>
        <motion.div
          className="h-full rounded-full bg-brand-gold"
          initial={{ width: `${animate ? initial : percent}%` }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: animate ? 0.7 : 0, ease: [0.32, 0.72, 0, 1] }}
        />
      </div>
    </div>
  )
}

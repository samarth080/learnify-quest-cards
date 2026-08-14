import { motion, useReducedMotion } from 'framer-motion'
import { Compass, LockKeyhole, Map, Search, Shield, Sparkles } from 'lucide-react'

const icons = { map: Map, compass: Compass, search: Search, shield: Shield, sparkle: Sparkles }

interface RewardTileProps {
  name: string
  locked?: boolean
  newlyUnlocked?: boolean
  icon?: keyof typeof icons
  compact?: boolean
  onClick?: () => void
}

export function RewardTile({ name, locked = false, newlyUnlocked = false, icon = 'map', compact = false, onClick }: RewardTileProps) {
  const reduce = useReducedMotion()
  const Icon = icons[icon]
  const content = (
    <motion.div
      initial={newlyUnlocked && !reduce ? { scale: 0.85, opacity: 0 } : false}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 250, damping: 18, delay: newlyUnlocked ? 0.25 : 0 }}
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-2xl border text-center ${locked ? 'border-brand-line bg-brand-ink/5 text-brand-muted' : 'border-brand-gold bg-brand-goldSoft text-brand-inkDeep'} ${compact ? 'min-h-[76px] p-2' : 'min-h-[116px] p-3'}`}
    >
      {newlyUnlocked && !reduce && Array.from({ length: 8 }).map((_, index) => (
        <motion.span
          key={index}
          className="absolute h-1.5 w-1.5 rounded-full bg-brand-goldDeep"
          initial={{ x: 0, y: 0, opacity: 1 }}
          animate={{ x: Math.cos(index * 0.785) * 62, y: Math.sin(index * 0.785) * 62, opacity: 0 }}
          transition={{ duration: 1.2, delay: 0.25 }}
        />
      ))}
      <div className={`relative grid place-items-center rounded-full ${locked ? 'bg-brand-ink/10' : 'bg-brand-gold'} ${compact ? 'h-9 w-9' : 'h-14 w-14'}`}>
        <Icon size={compact ? 19 : 27} className={locked ? 'opacity-25' : ''} strokeWidth={2} />
        {locked && <span className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-brand-ink text-white"><LockKeyhole size={12} /></span>}
      </div>
      {!compact && <span className="mt-3 font-outfit text-xs font-bold uppercase tracking-[0.06em]">{name}</span>}
    </motion.div>
  )
  return onClick ? <button type="button" onClick={onClick} className="tap h-full w-full rounded-2xl">{content}</button> : content
}

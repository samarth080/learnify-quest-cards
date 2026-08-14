import { motion } from 'framer-motion'
import { Compass } from 'lucide-react'

export function Notification({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.button
      type="button"
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      onClick={onOpen}
      className="tap mx-auto flex w-[calc(100%-24px)] items-start gap-3 rounded-2xl bg-white/95 p-3 text-left text-brand-inkDeep shadow-xl backdrop-blur"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-gold"><Compass size={20} /></span>
      <span className="min-w-0 flex-1">
        <span className="flex justify-between text-xs"><strong>Learnify</strong><span className="text-brand-muted">now</span></span>
        <span className="mt-1 block text-sm leading-snug">2 lessons until the Map Room opens.</span>
      </span>
    </motion.button>
  )
}

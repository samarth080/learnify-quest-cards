import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

export function Toast({ message }: { message: string }) {
  return (
    <motion.div initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="absolute bottom-5 left-4 right-4 z-40 flex items-center gap-2 rounded-xl bg-brand-ink px-4 py-3 text-sm text-white shadow-xl">
      <CheckCircle2 size={17} className="text-brand-gold" /> {message}
    </motion.div>
  )
}

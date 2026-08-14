import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { questById } from '../../data/quests'
import type { JourneyState } from '../../state/types'
import { ProgressBar } from '../../components/ProgressBar'
import { PrimaryButton } from '../../components/PrimaryButton'
import { ReturnTimePicker } from '../../components/ReturnTimePicker'

export function Cliffhanger({ journey, onTime, onContinue, onExit }: { journey: JourneyState; onTime: (value: JourneyState['returnTime']) => void; onContinue: () => void; onExit: () => void }) {
  const quest = questById(journey.questId)
  return (
    <div className="h-full overflow-y-auto px-5 pb-6 pt-5">
      <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700"><CheckCircle2 size={18} /> Lesson 3 complete</div>
      <h1 className="phone-title mt-3">Nice work, Sam.</h1>
      <p className="mt-2 text-sm text-brand-muted">✓ 8 of 10 correct</p>
      <div className="mt-6 rounded-[22px] bg-brand-ink p-5 text-white shadow-card">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">{quest.name}</span>
        <ProgressBar value={3} from={2} dark className="mt-4" />
      </div>
      <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.78, duration: 0.38 }} className="mt-6 font-outfit text-[27px] font-semibold leading-[1.1] tracking-tight text-brand-inkDeep">
        2 lessons until<br /><span className="font-bold">{quest.reward} opens.</span>
      </motion.p>
      <div className="mt-6"><ReturnTimePicker value={journey.returnTime} denied={journey.notificationDenied} onChange={onTime} /></div>
      <div className="mt-5">
        <PrimaryButton onClick={onContinue} data-demo-next>Keep going → Lesson 4 <ArrowRight size={17} className="ml-1" /></PrimaryButton>
        <button type="button" onClick={onExit} className="tap mt-2 w-full text-sm font-semibold text-brand-muted hover:text-brand-ink">{journey.notificationDenied ? 'Save spot & exit' : 'Set reminder & exit'}</button>
      </div>
    </div>
  )
}

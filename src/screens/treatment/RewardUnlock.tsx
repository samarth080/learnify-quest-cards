import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, LockKeyhole, Sparkles } from 'lucide-react'
import type { JourneyState } from '../../state/types'
import { ProgressBar } from '../../components/ProgressBar'
import { PrimaryButton } from '../../components/PrimaryButton'
import { RewardTile } from '../../components/RewardTile'

export function RewardUnlock({ journey, onOpen, onChange }: { journey: JourneyState; onOpen: () => void; onChange: () => void }) {
  return (
    <div className="h-full overflow-y-auto px-6 pb-7 pt-5 text-center">
      <span className="inline-flex items-center gap-1 rounded-full bg-brand-gold px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-brand-ink"><Sparkles size={13} /> Quest complete</span>
      <ProgressBar value={5} from={4} className="mt-5 text-left" />
      <div className="mx-auto mt-5 w-44"><RewardTile name="The Map Room" newlyUnlocked icon="map" /></div>
      <motion.h1 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-4 font-outfit text-2xl font-bold text-brand-inkDeep">The Map Room is open.</motion.h1>
      <p className="mt-2 flex items-start justify-center gap-2 text-sm leading-relaxed text-brand-ink"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-700" /> You got 5 fractions lessons right in a row.</p>
      <div className="my-5 h-px bg-brand-line" />
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: journey.rewardSeeded ? 1 : 0, y: journey.rewardSeeded ? 0 : 8 }} className="rounded-2xl border border-brand-line bg-white p-4 text-left">
        <div className="flex items-center justify-between gap-3"><div><span className="eyebrow">Your next quest is ready</span><h2 className="mt-1 font-outfit text-[16px] font-bold uppercase text-brand-inkDeep">Decimal Detective</h2></div><span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-goldSoft"><LockKeyhole size={18} /></span></div>
        <ProgressBar value={1} from={0} className="mt-3" />
      </motion.div>
      <PrimaryButton disabled={!journey.rewardSeeded} onClick={onOpen} className="mt-5" data-demo-next>Open the Map Room <ArrowRight size={17} className="ml-2" /></PrimaryButton>
      <button type="button" disabled={!journey.rewardSeeded} onClick={onChange} className="tap mt-2 w-full text-sm font-semibold text-brand-muted disabled:opacity-30">Pick a different quest</button>
    </div>
  )
}

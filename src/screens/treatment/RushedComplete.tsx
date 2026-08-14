import { Gauge, RotateCcw } from 'lucide-react'
import type { JourneyState } from '../../state/types'
import { ProgressBar } from '../../components/ProgressBar'
import { PrimaryButton } from '../../components/PrimaryButton'

export function RushedComplete({ journey, onRedo }: { journey: JourneyState; onRedo: () => void }) {
  return (
    <div className="flex h-full flex-col justify-center px-7 py-8">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-goldSoft"><Gauge size={25} className="text-brand-ink" /></span>
      <span className="eyebrow mt-5">Lesson counted</span>
      <h1 className="phone-title mt-2">You moved fast on this one.</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">Want another go for the Map Room? Skipped questions lower quality-adjusted completion, so this lesson didn’t advance the quest.</p>
      {journey.questId && <ProgressBar value={journey.questProgress} animate={false} label="Quest progress held" className="mt-7" />}
      <PrimaryButton onClick={onRedo} className="mt-8" data-demo-next><RotateCcw size={17} className="mr-2" /> Redo lesson</PrimaryButton>
    </div>
  )
}

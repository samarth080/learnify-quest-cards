import { ArrowRight, RefreshCw } from 'lucide-react'
import type { JourneyState } from '../../state/types'
import { ProgressBar } from '../../components/ProgressBar'
import { PrimaryButton } from '../../components/PrimaryButton'
import { RewardTile } from '../../components/RewardTile'

export function ReturnScreen({ journey, onLesson, onChange, onBrowse }: { journey: JourneyState; onLesson: () => void; onChange: () => void; onBrowse: () => void }) {
  return (
    <div className="flex h-full flex-col justify-center overflow-y-auto px-7 py-8">
      <span className="eyebrow">Pick up where you left off</span>
      <h1 className="phone-title mt-2">Welcome back, Sam</h1>
      <p className="mt-2 text-[15px] text-brand-muted">You left off at 3 of 5.</p>
      <ProgressBar value={3} animate={false} className="mt-6" />
      <div className="mx-auto mt-8 w-44">
        <RewardTile name="The Map Room" locked icon="map" />
        <p className="mt-2 text-center text-sm font-semibold text-brand-ink">2 lessons away</p>
      </div>
      {journey.staleDays >= 7 && <div className="mt-6 flex items-start gap-2 rounded-2xl bg-brand-goldSoft p-4 text-sm text-brand-ink"><RefreshCw size={17} className="mt-0.5 shrink-0" /><span><strong>It’s been a week.</strong><br />Keep going, or pick a new one?</span></div>}
      <PrimaryButton onClick={onLesson} className="mt-7" data-demo-next>Lesson 4 <ArrowRight size={18} className="ml-2" /></PrimaryButton>
      <div className="mt-2 flex justify-center gap-5 text-sm font-semibold text-brand-muted"><button onClick={onChange} className="tap hover:text-brand-ink">Change quest</button><button onClick={onBrowse} className="tap hover:text-brand-ink">Browse all</button></div>
    </div>
  )
}

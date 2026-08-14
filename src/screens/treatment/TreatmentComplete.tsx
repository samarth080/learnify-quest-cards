import { ArrowRight, CheckCircle2 } from 'lucide-react'
import type { JourneyState } from '../../state/types'
import { ProgressBar } from '../../components/ProgressBar'
import { PrimaryButton } from '../../components/PrimaryButton'

export function TreatmentComplete({ journey, onNext }: { journey: JourneyState; onNext: () => void }) {
  const isFourth = journey.lesson === 4
  return (
    <div className="flex h-full flex-col justify-center px-7 py-8">
      <CheckCircle2 size={42} className="text-emerald-700" />
      <span className="eyebrow mt-5">Lesson {journey.lesson} complete</span>
      <h1 className="phone-title mt-2">{isFourth ? 'One more to go.' : 'Strong start.'}</h1>
      <p className="mt-2 text-sm text-brand-muted">{journey.lastScore} of 3 correct · {journey.lastSkipped ? `${journey.lastSkipped} skipped` : 'all questions attempted'}</p>
      {isFourth && <div className="mt-7 rounded-2xl bg-brand-ink p-5 text-white"><ProgressBar value={4} from={3} dark /><p className="mt-4 font-outfit text-xl font-bold">1 lesson until the Map Room.</p></div>}
      <PrimaryButton onClick={onNext} className="mt-8" data-demo-next>Continue → Lesson {isFourth ? 5 : 2} <ArrowRight size={18} className="ml-2" /></PrimaryButton>
    </div>
  )
}

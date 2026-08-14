import { Check, Circle } from 'lucide-react'
import type { JourneyState, Mode } from '../state/types'

const steps = ['Lesson 1', 'Lesson 2', 'Quest Pick', 'Lesson 3', 'Session End', 'Return', 'Lesson 4', 'Lesson 5', 'Reward']

function currentStep(journey: JourneyState): number {
  if (journey.screen === 'questPick') return 2
  if (journey.screen === 'cliffhanger') return 3
  if (journey.screen === 'sessionEnd') return 4
  if (journey.screen === 'return') return 5
  if (journey.screen === 'reward' || journey.screen === 'shelf') return 8
  if (journey.screen === 'controlComplete' || journey.screen === 'treatmentComplete' || journey.screen === 'rushed') {
    return journey.lesson <= 2 ? journey.lesson - 1 : journey.lesson === 3 ? 3 : journey.lesson === 4 ? 6 : 7
  }
  if (journey.screen === 'controlHome') return journey.lesson >= 3 ? 4 : journey.lesson
  if (journey.screen === 'treatmentHome') return journey.questProgress >= 4 ? 7 : journey.questProgress >= 3 ? 4 : journey.questId ? 2 : 0
  return journey.lesson <= 2 ? journey.lesson - 1 : journey.lesson === 3 ? 3 : journey.lesson === 4 ? 6 : 7
}

export function JourneyStepper({ journey, mode }: { journey: JourneyState; mode: Mode }) {
  const current = currentStep(journey)
  return (
    <section aria-labelledby="journey-heading">
      <div className="flex items-center justify-between"><h2 id="journey-heading" className="font-outfit text-lg font-bold text-brand-inkDeep">Journey</h2><span className={`rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${mode === 'treatment' ? 'bg-brand-gold text-brand-ink' : 'bg-brand-ink/8 text-brand-ink'}`}>{mode}</span></div>
      <ol className="mt-4">
        {steps.map((step, index) => {
          const complete = index < current
          const active = index === current
          const omitted = mode === 'control' && (index === 2 || index === 5 || index === 8)
          return (
            <li key={step} className={`relative flex min-h-9 items-start gap-3 pb-2 ${omitted ? 'opacity-35' : ''}`}>
              {index < steps.length - 1 && <span className={`absolute left-[9px] top-5 h-[calc(100%-4px)] w-px ${complete ? 'bg-brand-goldDeep' : 'bg-brand-line'}`} />}
              <span className={`relative z-10 grid h-5 w-5 shrink-0 place-items-center rounded-full border ${active ? 'border-brand-gold bg-brand-gold text-brand-ink' : complete ? 'border-brand-ink bg-brand-ink text-white' : 'border-brand-line bg-brand-paper text-brand-muted'}`}>{complete ? <Check size={11} /> : <Circle size={7} fill="currentColor" />}</span>
              <span className={`pt-px text-xs font-semibold ${active ? 'text-brand-inkDeep' : 'text-brand-muted'}`}>{step}{omitted && <span className="ml-1 text-[9px] font-normal">— absent</span>}</span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

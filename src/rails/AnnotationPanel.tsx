import { BellOff, Clock3, Lightbulb, Target, ToggleLeft, ToggleRight } from 'lucide-react'
import { annotations } from '../data/annotations'
import type { JourneyState, Mode, Screen } from '../state/types'

export function AnnotationPanel({ screen, mode, journey, onNotifications, onStale }: { screen: Screen; mode: Mode; journey: JourneyState; onNotifications: () => void; onStale: () => void }) {
  const content = annotations[screen]
  const blocks = [
    ['Objective', content.objective],
    ['Design rationale', content.rationale],
    ['What Control does instead', content.control],
  ]
  return (
    <aside aria-label="Product annotations">
      <div className="flex items-center gap-2"><Lightbulb size={18} className="text-brand-ink" /><h2 className="font-outfit text-lg font-bold text-brand-inkDeep">Why this screen</h2></div>
      <div className="mt-4 grid gap-4">
        {blocks.map(([label, copy], index) => <div key={label} className={index === 2 ? 'rounded-xl border border-dashed border-brand-line p-3' : ''}><p className="eyebrow">{label}</p><p className={`mt-1 text-xs leading-relaxed ${index === 2 ? 'text-brand-muted' : 'text-brand-inkDeep'}`}>{copy}</p></div>)}
      </div>
      <div className="mt-5"><span className="eyebrow">Behavioural mechanism</span><div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-brand-goldSoft px-3 py-2 text-xs font-bold text-brand-ink"><Target size={14} /> {content.mechanism}</div></div>
      <div className="mt-7 rounded-2xl border border-brand-line bg-white p-4">
        <p className="eyebrow">Prototype controls</p>
        <button type="button" onClick={onNotifications} className="tap mt-2 flex w-full items-center justify-between text-left text-xs font-semibold text-brand-ink"><span className="flex items-center gap-2"><BellOff size={15} /> Notifications denied</span>{journey.notificationDenied ? <ToggleRight size={25} className="text-brand-ink" /> : <ToggleLeft size={25} className="text-brand-muted" />}</button>
        <button type="button" onClick={onStale} className="tap mt-1 flex w-full items-center gap-2 text-left text-xs font-semibold text-brand-ink"><Clock3 size={15} /> Jump forward 7 days</button>
      </div>
      {mode === 'control' && screen === 'controlHome' && journey.lesson >= 3 && <div className="mt-5 rounded-2xl bg-brand-goldSoft p-4 font-outfit text-lg font-bold leading-snug text-brand-inkDeep">This is the moment 70% of students leave.</div>}
    </aside>
  )
}

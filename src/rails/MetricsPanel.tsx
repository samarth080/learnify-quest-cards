import { Check, X } from 'lucide-react'
import type { JourneyState } from '../state/types'

function MetricStatus({ value }: { value: boolean }) {
  return <span className={`grid h-7 w-7 place-items-center rounded-full ${value ? 'bg-emerald-100 text-emerald-800' : 'bg-brand-ink/7 text-brand-muted'}`}>{value ? <Check size={15} /> : <X size={14} />}</span>
}

export function MetricsPanel({ journey }: { journey: JourneyState }) {
  const currentSkipped = journey.records.filter((record) => record === 'skipped').length
  const currentAnswered = journey.records.length - currentSkipped
  const answered = journey.completedAnswered + currentAnswered
  const skipped = journey.completedSkipped + currentSkipped
  const total = answered + skipped
  const quality = total ? Math.round((answered / total) * 100) : 100
  return (
    <section className="mt-5 rounded-2xl bg-brand-ink p-4 text-white shadow-card" aria-labelledby="metrics-heading">
      <div className="flex items-center justify-between"><h2 id="metrics-heading" className="font-outfit font-bold">Live metrics</h2><span className="h-2 w-2 animate-pulse rounded-full bg-brand-gold" /></div>
      <div className="mt-4 grid gap-3">
        <div className="flex items-center justify-between gap-3"><div><p className="text-[11px] font-semibold leading-tight">Lesson 4 Activation</p><p className="mt-0.5 text-[10px] text-white/50">started Lesson 4</p></div><MetricStatus value={journey.lesson4Activated} /></div>
        <div className="h-px bg-white/10" />
        <div className="flex items-center justify-between gap-3"><div><p className="text-[11px] font-semibold leading-tight">Self-Initiated Return</p><p className="mt-0.5 text-[10px] text-white/50">opened chosen cue</p></div><MetricStatus value={journey.selfInitiatedReturn} /></div>
        <div className="h-px bg-white/10" />
        <div><div className="flex items-center justify-between"><p className="text-[11px] font-semibold">Quality-Adjusted Completion</p><strong className="text-sm text-brand-gold">{quality}%</strong></div><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-brand-gold transition-all duration-500" style={{ width: `${quality}%` }} /></div><p className="mt-1 text-[10px] text-white/50">{answered} answered · {skipped} skipped</p></div>
      </div>
    </section>
  )
}

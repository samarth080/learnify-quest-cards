import { BellOff, CalendarClock } from 'lucide-react'
import type { JourneyState } from '../state/types'

interface ReturnTimePickerProps {
  value: JourneyState['returnTime']
  denied: boolean
  onChange: (value: JourneyState['returnTime']) => void
}

export function ReturnTimePicker({ value, denied, onChange }: ReturnTimePickerProps) {
  if (denied) return (
    <div className="flex items-center gap-3 rounded-2xl border border-brand-line bg-white p-4 text-sm text-brand-muted">
      <BellOff size={20} className="shrink-0 text-brand-ink" />
      <span><strong className="text-brand-ink">We’ll save your spot.</strong><br />Notifications are off.</span>
    </div>
  )
  const values: JourneyState['returnTime'][] = ['Tonight', 'Tomorrow, 4pm', 'This weekend']
  return (
    <fieldset className="rounded-2xl border border-brand-line bg-white p-4">
      <legend className="mb-2 flex items-center gap-2 px-1 font-outfit text-[17px] font-bold text-brand-inkDeep"><CalendarClock size={18} /> When are you coming back?</legend>
      <div className="grid gap-1">
        {values.map((item) => (
          <label key={item} className={`tap flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium ${value === item ? 'bg-brand-goldSoft text-brand-inkDeep' : 'text-brand-muted hover:bg-brand-paper'}`}>
            <input type="radio" name="returnTime" checked={value === item} onChange={() => onChange(item)} className="h-4 w-4 accent-brand-ink" />
            {item}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

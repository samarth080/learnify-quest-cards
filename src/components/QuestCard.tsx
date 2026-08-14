import { Check } from 'lucide-react'
import { ProgressBar } from './ProgressBar'
import { quests } from '../data/quests'

interface QuestCardProps {
  quest: (typeof quests)[number]
  selected?: boolean
  progress?: number
  onClick?: () => void
}

export function QuestCard({ quest, selected = false, progress = 0, onClick }: QuestCardProps) {
  const Icon = quest.Icon
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      className={`tap relative w-full rounded-2xl border-2 p-4 text-left transition ${selected ? 'border-brand-gold bg-brand-goldSoft/60 shadow-card' : 'border-brand-line bg-white hover:border-brand-ink/35'}`}
    >
      <div className="flex items-start gap-3">
        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${selected ? 'bg-brand-gold' : 'bg-brand-ink/8'}`}>
          <Icon size={20} className="text-brand-ink" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-outfit text-[15px] font-bold uppercase tracking-[0.04em] text-brand-inkDeep">{quest.name}</span>
          <span className="mt-0.5 block text-xs text-brand-muted">5 lessons · Unlocks: {quest.reward}</span>
        </span>
        {selected && <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-ink text-white"><Check size={14} /></span>}
      </div>
      {selected && <ProgressBar value={progress} from={0} label="First lessons credited" className="mt-3" />}
    </button>
  )
}

import { ArrowRight, Sparkles } from 'lucide-react'
import { quests } from '../../data/quests'
import type { JourneyState } from '../../state/types'
import { QuestCard } from '../../components/QuestCard'
import { PrimaryButton } from '../../components/PrimaryButton'

interface QuestPickProps {
  journey: JourneyState
  onSelect: (id: string) => void
  onStart: (defaulted?: boolean) => void
}

export function QuestPick({ journey, onSelect, onStart }: QuestPickProps) {
  const credit = journey.rewardSeeded && journey.questProgress === 1
    ? 1
    : journey.qualifiedLessons.filter((lesson) => lesson <= 2).length
  return (
    <div className="h-full overflow-y-auto px-5 pb-6 pt-5">
      <span className="eyebrow">A new way to learn</span>
      <h1 className="phone-title mt-2">You’ve done 2 lessons.</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">Pick what you’re working toward next.</p>
      <div className="mt-5 grid gap-3" role="radiogroup" aria-label="Choose a quest">
        {quests.map((quest) => <QuestCard key={quest.id} quest={quest} selected={journey.selectedQuest === quest.id} progress={credit} onClick={() => onSelect(quest.id)} />)}
      </div>
      <div className="mt-4 flex items-start gap-2 rounded-xl bg-brand-goldSoft/60 px-3 py-2.5 text-xs font-medium text-brand-ink">
        <Sparkles size={15} className="mt-px shrink-0" />
        <span>Your first {credit || 0} {credit === 1 ? 'lesson already counts' : 'lessons already count'}.</span>
      </div>
      <div className="mt-5">
        <PrimaryButton disabled={!journey.selectedQuest} onClick={() => onStart()} data-demo-next>Start this quest <ArrowRight size={18} className="ml-2" /></PrimaryButton>
        <button type="button" onClick={() => onStart(true)} data-demo-next={!journey.selectedQuest ? true : undefined} className="tap mt-2 w-full text-sm font-semibold text-brand-muted hover:text-brand-ink">Not right now</button>
      </div>
    </div>
  )
}

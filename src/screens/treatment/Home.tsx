import { ChevronDown, ChevronRight, Flame, LockKeyhole, Trophy, Zap } from 'lucide-react'
import { questById } from '../../data/quests'
import type { JourneyState } from '../../state/types'
import { ProgressBar } from '../../components/ProgressBar'
import { PrimaryButton } from '../../components/PrimaryButton'
import { RewardTile } from '../../components/RewardTile'

const leaders = [['1', 'Mia', '2,480'], ['2', 'Aarav', '2,310'], ['3', 'Noah', '2,120'], ['14', 'Sam', '1,140']]

export function TreatmentHome({ journey, onLesson, onBoard, onShelf }: { journey: JourneyState; onLesson: (lesson: number) => void; onBoard: () => void; onShelf: () => void }) {
  const quest = questById(journey.questId)
  const nextLesson = Math.min(5, Math.max(3, journey.questProgress + 1))
  return (
    <div className="h-full overflow-y-auto px-5 pb-7 pt-4">
      <div className="flex items-center justify-between">
        <span className="font-outfit text-xl font-bold text-brand-ink">Learnify</span>
        <span className="flex items-center gap-1 rounded-full bg-brand-goldSoft px-3 py-1.5 text-xs font-bold text-brand-ink"><Flame size={14} /> 4 day streak</span>
      </div>
      <h1 className="phone-title mt-6">Hey Sam</h1>
      <div className="mt-4 rounded-[22px] border border-brand-gold bg-brand-goldSoft/65 p-5 shadow-card">
        <div className="flex items-start justify-between gap-3">
          <div><span className="eyebrow text-brand-ink">Active quest</span><h2 className="mt-1 font-outfit text-xl font-bold uppercase text-brand-inkDeep">{quest.name}</h2></div>
          <Trophy size={24} className="text-brand-ink" />
        </div>
        <ProgressBar value={journey.questProgress} from={Math.max(0, journey.questProgress - 1)} label="Quest progress" className="mt-4" />
        <p className="mt-3 text-sm font-medium text-brand-ink">Next: {quest.reward}</p>
        <PrimaryButton variant="dark" onClick={() => onLesson(nextLesson)} className="mt-4" data-demo-next>Continue → Lesson {nextLesson}</PrimaryButton>
      </div>
      <button type="button" onClick={onShelf} className="tap mt-6 flex w-full items-center justify-between text-left">
        <span className="font-outfit text-lg font-bold text-brand-inkDeep">Your shelf</span><span className="flex items-center text-xs font-semibold text-brand-muted">See all <ChevronRight size={15} /></span>
      </button>
      <div className="mt-3 grid grid-cols-4 gap-2">
        <RewardTile compact name="Compass" icon="compass" />
        <RewardTile compact name="Shield" icon="shield" />
        <RewardTile compact name="Map Room" locked={journey.questProgress < 5} icon="map" />
        <RewardTile compact name="Detective" locked icon="search" />
      </div>
      <h2 className="mt-6 font-outfit text-lg font-bold text-brand-inkDeep">Powers</h2>
      <div className="mt-2 flex gap-2">
        <span className="flex items-center gap-1.5 rounded-full border border-brand-line bg-white px-3 py-2 text-xs font-semibold text-brand-ink"><Zap size={14} /> Second chance ×2</span>
        <span className="flex items-center gap-1.5 rounded-full border border-brand-line bg-white px-3 py-2 text-xs font-semibold text-brand-ink"><LockKeyhole size={14} /> Hint ×1</span>
      </div>
      <div className="mt-6 overflow-hidden rounded-2xl border border-brand-line bg-white">
        <button type="button" onClick={onBoard} className="tap flex w-full items-center justify-between px-4 py-3 text-left font-outfit font-bold text-brand-inkDeep"><span>Class board</span><ChevronDown size={18} className={`transition ${journey.classBoardOpen ? 'rotate-180' : ''}`} /></button>
        {journey.classBoardOpen && <div className="border-t border-brand-line px-4 py-2">{leaders.map(([rank, name, xp]) => <div key={rank} className={`flex justify-between py-2 text-xs ${name === 'Sam' ? 'font-bold text-brand-ink' : 'text-brand-muted'}`}><span>{rank}. {name}</span><span>{xp} XP</span></div>)}</div>}
      </div>
    </div>
  )
}

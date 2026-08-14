import { ArrowLeft, ArrowRight, Award, BookOpen, ChevronRight, Flame, Trophy } from 'lucide-react'
import type { JourneyState } from '../../state/types'
import { PrimaryButton } from '../../components/PrimaryButton'

const leaders = [['1', 'Mia', '2,480'], ['2', 'Aarav', '2,310'], ['3', 'Noah', '2,120'], ['4', 'Isha', '2,040'], ['14', 'Sam', '1,140']]

export function ControlComplete({ journey, onHome }: { journey: JourneyState; onHome: () => void }) {
  const isThird = journey.lesson === 3
  return (
    <div className="flex h-full flex-col justify-center px-7 py-8 text-center">
      <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand-goldSoft"><Award size={42} className="text-brand-ink" /></span>
      <span className="eyebrow mt-6">Lesson {journey.lesson} complete</span>
      <h1 className="phone-title mt-2">{journey.lastScore} of 3 correct</h1>
      <div className="mt-7 rounded-2xl border border-brand-line bg-white p-5 shadow-card">
        <p className="font-outfit text-xl font-bold text-brand-inkDeep">{isThird ? 'Fraction Starter 🏅' : `Lesson ${journey.lesson} badge 🏅`}</p>
        <p className="mt-2 text-sm font-bold text-brand-muted">+50 XP</p>
      </div>
      <PrimaryButton variant="dark" onClick={onHome} className="mt-8" data-demo-next>Back to home <ArrowRight size={17} className="ml-2" /></PrimaryButton>
    </div>
  )
}

export function ControlHome({ journey, onLesson }: { journey: JourneyState; onLesson: (lesson: number) => void }) {
  const nextLesson = Math.min(5, journey.lesson + 1)
  return (
    <div className="h-full overflow-y-auto px-5 pb-7 pt-4">
      <div className="flex items-center justify-between"><span className="font-outfit text-xl font-bold text-brand-ink">Learnify</span><span className="flex items-center gap-1 rounded-full bg-brand-goldSoft px-3 py-1.5 text-xs font-bold text-brand-ink"><Flame size={14} /> 4 day streak</span></div>
      <h1 className="phone-title mt-6">Hey Sam</h1>
      <div className="mt-4 flex items-center justify-between rounded-2xl bg-brand-ink p-5 text-white"><div><span className="text-[11px] font-bold uppercase tracking-[.15em] text-white/60">Current level</span><p className="mt-1 font-outfit text-3xl font-bold">Level 3</p><p className="mt-1 text-xs text-white/65">340 XP to Level 4</p></div><Trophy className="text-brand-gold" size={34} /></div>
      <h2 className="mt-6 font-outfit text-lg font-bold text-brand-inkDeep">Class board</h2>
      <div className="mt-2 rounded-2xl border border-brand-line bg-white px-4 py-2">{leaders.map(([rank, name, xp]) => <div key={rank} className={`flex justify-between rounded-lg px-2 py-2.5 text-xs ${name === 'Sam' ? 'bg-brand-goldSoft font-bold text-brand-ink' : 'text-brand-muted'}`}><span>{rank}. {name}</span><span>{xp} XP</span></div>)}</div>
      <h2 className="mt-6 font-outfit text-lg font-bold text-brand-inkDeep">Lessons</h2>
      <button type="button" onClick={() => onLesson(nextLesson)} data-demo-next className="tap mt-2 flex w-full items-center gap-3 rounded-2xl border border-brand-line bg-white p-4 text-left hover:border-brand-ink/35">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-ink/7"><BookOpen size={20} /></span>
        <span className="flex-1"><strong className="block text-sm text-brand-inkDeep">Lesson {nextLesson}</strong><span className="text-xs text-brand-muted">Fractions · 5 min</span></span><ChevronRight size={18} className="text-brand-muted" />
      </button>
      {journey.lesson >= 3 && <p className="mt-4 rounded-xl border border-dashed border-brand-line p-3 text-center text-xs leading-relaxed text-brand-muted">No deadline. No pending reward. Lesson 4 is simply waiting in the list.</p>}
    </div>
  )
}

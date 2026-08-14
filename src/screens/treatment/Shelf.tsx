import { ArrowLeft, Zap } from 'lucide-react'
import type { JourneyState } from '../../state/types'
import { RewardTile } from '../../components/RewardTile'

const shelfItems = [
  { id: 'compass', name: 'North Star', icon: 'compass' as const, locked: false, quest: 'First Steps', date: '8 Aug 2026' },
  { id: 'shield', name: 'Focus Shield', icon: 'shield' as const, locked: false, quest: 'Steady Scholar', date: '10 Aug 2026' },
  { id: 'spark', name: 'Bright Spark', icon: 'sparkle' as const, locked: false, quest: 'Quick Thinker', date: '12 Aug 2026' },
  { id: 'map-room', name: 'The Map Room', icon: 'map' as const, locked: false, quest: 'Fractions Explorer', date: '15 Aug 2026' },
  ...Array.from({ length: 14 }, (_, i) => ({ id: `locked-${i}`, name: ['Detective Card', 'Orbit Badge', 'Cipher Key', 'Atlas Wing'][i % 4], icon: (i % 2 ? 'search' : 'map') as 'search' | 'map', locked: true, quest: '', date: '' })),
]

export function Shelf({ journey, onBack, onSelect }: { journey: JourneyState; onBack: () => void; onSelect: (item: string | null) => void }) {
  const selected = shelfItems.find((item) => item.id === journey.selectedShelfItem)
  return (
    <div className="h-full overflow-y-auto px-5 pb-7 pt-4">
      <button type="button" onClick={onBack} className="tap -ml-2 grid h-11 w-11 place-items-center rounded-full hover:bg-brand-ink/5" aria-label="Back home"><ArrowLeft size={20} /></button>
      <span className="eyebrow mt-2 block">Your collection</span>
      <div className="flex items-end justify-between"><h1 className="phone-title mt-1">Your shelf</h1><span className="text-sm font-semibold text-brand-muted">Collected 4 of 18</span></div>
      {selected && <div className="mt-5 rounded-2xl bg-brand-ink p-4 text-white"><div className="flex justify-between"><div><span className="text-[10px] font-bold uppercase tracking-[.14em] text-white/55">Item detail</span><h2 className="mt-1 font-outfit text-xl font-bold">{selected.name}</h2></div><button onClick={() => onSelect(null)} className="tap text-xs text-white/65">Close</button></div><p className="mt-3 text-sm text-white/75">Earned from <strong className="text-white">{selected.quest}</strong><br />{selected.date}</p></div>}
      <div className="mt-5 grid grid-cols-3 gap-3">
        {shelfItems.map((item) => <div key={item.id} className="h-[116px]"><RewardTile name={item.name} icon={item.icon} locked={item.locked} onClick={item.locked ? undefined : () => onSelect(item.id)} /></div>)}
      </div>
      <h2 className="mt-7 font-outfit text-lg font-bold text-brand-inkDeep">Powers</h2>
      <div className="mt-3 grid gap-2"><div className="flex items-center justify-between rounded-xl border border-brand-line bg-white px-4 py-3 text-sm"><span className="flex items-center gap-2 font-semibold"><Zap size={16} /> Second chance</span><strong>×2</strong></div><div className="flex items-center justify-between rounded-xl border border-brand-line bg-white px-4 py-3 text-sm"><span className="font-semibold">Hint reveal</span><strong>×1</strong></div></div>
    </div>
  )
}

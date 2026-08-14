import { Bell, ChevronRight, Moon, ShieldCheck } from 'lucide-react'
import type { JourneyState } from '../../state/types'
import { Notification } from '../../components/Notification'

export function SessionEnd({ journey, onOpen }: { journey: JourneyState; onOpen: () => void }) {
  return (
    <div className="relative flex h-full flex-col bg-gradient-to-b from-brand-inkDeep to-[#071b17] px-3 pt-4 text-white">
      {journey.notificationVisible && !journey.notificationDenied && <Notification onOpen={onOpen} />}
      <div className="mt-24 text-center">
        <Moon size={24} className="mx-auto text-brand-gold" />
        <p className="mt-4 font-outfit text-6xl font-semibold tracking-tight">9:42</p>
        <p className="mt-2 text-sm text-white/65">Reminder set for {journey.returnTime.toLowerCase()}</p>
      </div>
      <div className="mt-auto pb-10 text-center">
        <div className="mx-auto flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs text-white/70"><ShieldCheck size={14} /> Your progress is saved</div>
        <button type="button" onClick={onOpen} data-demo-next className="tap mt-4 inline-flex items-center text-sm font-semibold text-brand-gold underline underline-offset-4">
          {journey.notificationDenied ? 'Return to your saved spot' : <>Skip the wait <Bell size={14} className="ml-1.5" /></>} <ChevronRight size={15} />
        </button>
      </div>
    </div>
  )
}

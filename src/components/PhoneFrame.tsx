import type { ReactNode } from 'react'
import { BatteryFull, Signal, Wifi } from 'lucide-react'

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto h-[844px] w-[390px] max-w-[calc(100vw-24px)] rounded-[44px] bg-brand-inkDeep p-[9px] shadow-phone" aria-label="Learnify mobile app prototype">
      <div className="relative h-full overflow-hidden rounded-[36px] bg-brand-paper">
        <div className="absolute inset-x-0 top-0 z-50 flex h-11 items-center justify-between bg-brand-ink px-6 text-[11px] font-semibold text-white">
          <span>9:41</span>
          <div className="flex items-center gap-1.5" aria-label="Signal, Wi-Fi and full battery">
            <Signal size={13} strokeWidth={2.5} />
            <Wifi size={13} strokeWidth={2.5} />
            <BatteryFull size={15} strokeWidth={2.5} />
          </div>
        </div>
        <main className="absolute inset-x-0 bottom-5 top-11 overflow-hidden bg-brand-paper">{children}</main>
        <div className="absolute bottom-2 left-1/2 z-50 h-1 w-28 -translate-x-1/2 rounded-full bg-brand-inkDeep/80" />
      </div>
    </div>
  )
}

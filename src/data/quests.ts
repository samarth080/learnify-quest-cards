import { Compass, Gauge, Search } from 'lucide-react'

export const quests = [
  { id: 'fractions', name: 'Fractions Explorer', reward: 'The Map Room', Icon: Compass },
  { id: 'speed', name: 'Speed Runner', reward: 'Second Chance ×3', Icon: Gauge },
  { id: 'decimal', name: 'Decimal Detective', reward: 'Detective Card', Icon: Search },
]

export const questById = (id: string | null) => quests.find((quest) => quest.id === id) ?? quests[0]

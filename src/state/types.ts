export type Mode = 'control' | 'treatment'

export type Screen =
  | 'lesson'
  | 'questPick'
  | 'treatmentHome'
  | 'treatmentComplete'
  | 'cliffhanger'
  | 'rushed'
  | 'sessionEnd'
  | 'return'
  | 'reward'
  | 'shelf'
  | 'controlComplete'
  | 'controlHome'

export type AnswerRecord = 'correct' | 'wrong' | 'skipped'

export interface JourneyState {
  screen: Screen
  lesson: number
  question: number
  records: AnswerRecord[]
  selectedOption: number | null
  selectedCorrect: boolean | null
  completedAnswered: number
  completedSkipped: number
  lastScore: number
  lastSkipped: number
  qualifiedLessons: number[]
  questId: string | null
  selectedQuest: string | null
  questProgress: number
  returnTime: 'Tonight' | 'Tomorrow, 4pm' | 'This weekend'
  notificationVisible: boolean
  notificationDenied: boolean
  selfInitiatedReturn: boolean
  lesson4Activated: boolean
  classBoardOpen: boolean
  toast: string | null
  staleDays: number
  rewardSeeded: boolean
  selectedShelfItem: string | null
}

export interface AppState {
  mode: Mode
  annotations: boolean
  mobileRail: 'journey' | 'annotations'
  control: JourneyState
  treatment: JourneyState
}

export type AppAction =
  | { type: 'SET_MODE'; mode: Mode }
  | { type: 'RESET' }
  | { type: 'TOGGLE_ANNOTATIONS' }
  | { type: 'SET_MOBILE_RAIL'; rail: 'journey' | 'annotations' }
  | { type: 'ANSWER'; option: number; correct: boolean }
  | { type: 'NEXT_QUESTION' }
  | { type: 'SKIP_QUESTION' }
  | { type: 'SELECT_QUEST'; questId: string }
  | { type: 'START_QUEST'; defaulted?: boolean }
  | { type: 'START_LESSON'; lesson: number }
  | { type: 'GO_HOME' }
  | { type: 'SET_RETURN_TIME'; value: JourneyState['returnTime'] }
  | { type: 'SET_REMINDER' }
  | { type: 'SHOW_NOTIFICATION' }
  | { type: 'OPEN_NOTIFICATION' }
  | { type: 'TOGGLE_NOTIFICATIONS' }
  | { type: 'TOGGLE_BOARD' }
  | { type: 'JUMP_STALE' }
  | { type: 'REDO_LESSON' }
  | { type: 'SEED_NEXT_QUEST' }
  | { type: 'OPEN_REWARD' }
  | { type: 'CHANGE_QUEST' }
  | { type: 'OPEN_SHELF' }
  | { type: 'SELECT_SHELF_ITEM'; item: string | null }
  | { type: 'DISMISS_TOAST' }
  | { type: 'DEMO_BACK' }

export const activeJourney = (state: AppState) => state[state.mode]

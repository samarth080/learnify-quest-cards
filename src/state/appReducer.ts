import type { AnswerRecord, AppAction, AppState, JourneyState, Mode } from './types'

const freshJourney = (): JourneyState => ({
  screen: 'lesson',
  lesson: 1,
  question: 0,
  records: [],
  selectedOption: null,
  selectedCorrect: null,
  completedAnswered: 0,
  completedSkipped: 0,
  lastScore: 0,
  lastSkipped: 0,
  qualifiedLessons: [],
  questId: null,
  selectedQuest: null,
  questProgress: 0,
  returnTime: 'Tomorrow, 4pm',
  notificationVisible: false,
  notificationDenied: false,
  selfInitiatedReturn: false,
  lesson4Activated: false,
  classBoardOpen: false,
  toast: null,
  staleDays: 0,
  rewardSeeded: false,
  selectedShelfItem: null,
})

export const initialState: AppState = {
  mode: 'treatment',
  annotations: true,
  mobileRail: 'journey',
  control: freshJourney(),
  treatment: freshJourney(),
}

function finishLesson(journey: JourneyState, mode: Mode, records: AnswerRecord[]): JourneyState {
  const score = records.filter((record) => record === 'correct').length
  const skipped = records.filter((record) => record === 'skipped').length
  const answered = records.length - skipped
  const qualified = skipped < 2
  const qualifiedLessons = qualified && !journey.qualifiedLessons.includes(journey.lesson)
    ? [...journey.qualifiedLessons, journey.lesson]
    : journey.qualifiedLessons

  const base: JourneyState = {
    ...journey,
    records: [],
    question: 0,
    selectedOption: null,
    selectedCorrect: null,
    lastScore: score,
    lastSkipped: skipped,
    completedAnswered: journey.completedAnswered + answered,
    completedSkipped: journey.completedSkipped + skipped,
    qualifiedLessons,
  }

  if (mode === 'control') return { ...base, screen: 'controlComplete' }
  if (!qualified) return { ...base, screen: 'rushed' }
  if (journey.lesson === 1) return { ...base, screen: 'treatmentComplete' }
  if (journey.lesson === 2) return { ...base, screen: 'questPick' }
  if (journey.lesson === 3) return { ...base, screen: 'cliffhanger', questProgress: Math.max(3, journey.questProgress + 1) }
  if (journey.lesson === 4) return { ...base, screen: 'treatmentComplete', questProgress: Math.max(4, journey.questProgress + 1) }
  return { ...base, screen: 'reward', questProgress: 5, rewardSeeded: false }
}

function updateActive(state: AppState, update: (journey: JourneyState) => JourneyState): AppState {
  return { ...state, [state.mode]: update(state[state.mode]) }
}

export function appReducer(state: AppState, action: AppAction): AppState {
  if (action.type === 'SET_MODE') return { ...state, mode: action.mode }
  if (action.type === 'RESET') return { ...initialState, mode: state.mode, annotations: state.annotations }
  if (action.type === 'TOGGLE_ANNOTATIONS') return { ...state, annotations: !state.annotations }
  if (action.type === 'SET_MOBILE_RAIL') return { ...state, mobileRail: action.rail }

  return updateActive(state, (journey) => {
    switch (action.type) {
      case 'ANSWER':
        if (journey.selectedOption !== null) return journey
        return {
          ...journey,
          selectedOption: action.option,
          selectedCorrect: action.correct,
          records: [...journey.records, action.correct ? 'correct' : 'wrong'],
        }
      case 'NEXT_QUESTION':
        if (journey.selectedOption === null) return journey
        if (journey.question < 2) return { ...journey, question: journey.question + 1, selectedOption: null, selectedCorrect: null }
        return finishLesson(journey, state.mode, journey.records)
      case 'SKIP_QUESTION': {
        if (journey.selectedOption !== null) return journey
        const nextRecords: AnswerRecord[] = [...journey.records, 'skipped']
        if (journey.question < 2) return { ...journey, records: nextRecords, question: journey.question + 1 }
        return finishLesson(journey, state.mode, nextRecords)
      }
      case 'SELECT_QUEST':
        return { ...journey, selectedQuest: action.questId }
      case 'START_QUEST': {
        const questId = journey.selectedQuest ?? 'fractions'
        const credit = journey.rewardSeeded && journey.questProgress === 1 ? 1 : journey.qualifiedLessons.filter((lesson) => lesson <= 2).length
        return {
          ...journey,
          questId,
          selectedQuest: questId,
          questProgress: credit,
          screen: 'treatmentHome',
          toast: action.defaulted ? 'We picked one for you. You can change it anytime.' : null,
        }
      }
      case 'START_LESSON':
        return {
          ...journey,
          lesson: action.lesson,
          screen: 'lesson',
          question: 0,
          records: [],
          selectedOption: null,
          selectedCorrect: null,
          lesson4Activated: journey.lesson4Activated || action.lesson === 4,
          toast: null,
        }
      case 'GO_HOME':
        return { ...journey, screen: state.mode === 'control' ? 'controlHome' : 'treatmentHome', toast: null }
      case 'SET_RETURN_TIME':
        return { ...journey, returnTime: action.value }
      case 'SET_REMINDER':
        return { ...journey, screen: 'sessionEnd', notificationVisible: false }
      case 'SHOW_NOTIFICATION':
        return journey.screen === 'sessionEnd' ? { ...journey, notificationVisible: true } : journey
      case 'OPEN_NOTIFICATION':
        return { ...journey, screen: 'return', notificationVisible: false, selfInitiatedReturn: !journey.notificationDenied }
      case 'TOGGLE_NOTIFICATIONS':
        return { ...journey, notificationDenied: !journey.notificationDenied }
      case 'TOGGLE_BOARD':
        return { ...journey, classBoardOpen: !journey.classBoardOpen }
      case 'JUMP_STALE':
        return { ...journey, staleDays: 7, screen: 'return' }
      case 'REDO_LESSON':
        return { ...journey, screen: 'lesson', question: 0, records: [], selectedOption: null, selectedCorrect: null }
      case 'SEED_NEXT_QUEST':
        return { ...journey, rewardSeeded: true }
      case 'OPEN_REWARD':
        if (!journey.rewardSeeded) return journey
        return { ...journey, questId: 'decimal', selectedQuest: 'decimal', questProgress: 1, screen: 'shelf', selectedShelfItem: 'map-room' }
      case 'CHANGE_QUEST':
        return { ...journey, questId: journey.rewardSeeded ? 'decimal' : journey.questId, questProgress: journey.rewardSeeded ? 1 : journey.questProgress, selectedQuest: null, screen: 'questPick' }
      case 'OPEN_SHELF':
        return { ...journey, screen: 'shelf', selectedShelfItem: null }
      case 'SELECT_SHELF_ITEM':
        return { ...journey, selectedShelfItem: action.item }
      case 'DISMISS_TOAST':
        return { ...journey, toast: null }
      case 'DEMO_BACK': {
        if (journey.screen === 'lesson' && journey.question > 0) return { ...journey, question: journey.question - 1, records: journey.records.slice(0, -1), selectedOption: null, selectedCorrect: null }
        if (journey.screen === 'lesson') return { ...journey, screen: state.mode === 'control' ? 'controlHome' : journey.lesson === 1 ? 'treatmentHome' : journey.lesson === 2 ? 'treatmentComplete' : journey.lesson === 3 ? 'treatmentHome' : journey.lesson === 4 ? 'return' : 'treatmentComplete' }
        if (journey.screen === 'questPick') return { ...journey, screen: 'lesson', lesson: 2, question: 0, records: [], selectedOption: null, selectedCorrect: null }
        if (journey.screen === 'treatmentHome') return { ...journey, screen: journey.questId ? 'questPick' : 'lesson' }
        if (journey.screen === 'treatmentComplete') return { ...journey, screen: 'lesson', question: 0, records: [], selectedOption: null, selectedCorrect: null }
        if (journey.screen === 'cliffhanger') return { ...journey, screen: 'lesson', lesson: 3, question: 0, records: [], selectedOption: null, selectedCorrect: null, questProgress: 2 }
        if (journey.screen === 'sessionEnd') return { ...journey, screen: 'cliffhanger' }
        if (journey.screen === 'return') return { ...journey, screen: 'sessionEnd' }
        if (journey.screen === 'reward') return { ...journey, screen: 'lesson', lesson: 5, question: 0, records: [], selectedOption: null, selectedCorrect: null, questProgress: 4 }
        if (journey.screen === 'shelf') return { ...journey, screen: 'treatmentHome', selectedShelfItem: null }
        if (journey.screen === 'controlComplete') return { ...journey, screen: 'lesson', question: 0, records: [], selectedOption: null, selectedCorrect: null }
        if (journey.screen === 'controlHome') return { ...journey, screen: 'controlComplete' }
        return journey
      }
      default:
        return journey
    }
  })
}

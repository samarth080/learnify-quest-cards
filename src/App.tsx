import { useEffect, useMemo, useReducer } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Eye, EyeOff, FlaskConical, RotateCcw } from 'lucide-react'
import { appReducer, initialState } from './state/appReducer'
import { activeJourney } from './state/types'
import { PhoneFrame } from './components/PhoneFrame'
import { Toast } from './components/Toast'
import { LessonRunner } from './screens/shared/LessonRunner'
import { QuestPick } from './screens/treatment/QuestPick'
import { TreatmentHome } from './screens/treatment/Home'
import { Cliffhanger } from './screens/treatment/Cliffhanger'
import { SessionEnd } from './screens/treatment/SessionEnd'
import { ReturnScreen } from './screens/treatment/ReturnScreen'
import { TreatmentComplete } from './screens/treatment/TreatmentComplete'
import { RushedComplete } from './screens/treatment/RushedComplete'
import { RewardUnlock } from './screens/treatment/RewardUnlock'
import { Shelf } from './screens/treatment/Shelf'
import { ControlComplete, ControlHome } from './screens/control/ControlScreens'
import { JourneyStepper } from './rails/JourneyStepper'
import { MetricsPanel } from './rails/MetricsPanel'
import { AnnotationPanel } from './rails/AnnotationPanel'

export default function App() {
  const [state, dispatch] = useReducer(appReducer, initialState)
  const journey = activeJourney(state)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (journey.screen !== 'sessionEnd' || journey.notificationDenied || journey.notificationVisible) return
    const timer = window.setTimeout(() => dispatch({ type: 'SHOW_NOTIFICATION' }), 1500)
    return () => window.clearTimeout(timer)
  }, [journey.screen, journey.notificationDenied, journey.notificationVisible])

  useEffect(() => {
    if (journey.screen !== 'reward' || journey.rewardSeeded) return
    const timer = window.setTimeout(() => dispatch({ type: 'SEED_NEXT_QUEST' }), 1750)
    return () => window.clearTimeout(timer)
  }, [journey.screen, journey.rewardSeeded])

  useEffect(() => {
    if (!journey.toast) return
    const timer = window.setTimeout(() => dispatch({ type: 'DISMISS_TOAST' }), 3200)
    return () => window.clearTimeout(timer)
  }, [journey.toast])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return
      if (event.key === 'ArrowRight') {
        const next = document.querySelector<HTMLButtonElement>('[data-phone-screen] [data-demo-next]:not(:disabled)')
        if (next) { event.preventDefault(); next.click() }
      }
      if (event.key === 'ArrowLeft') { event.preventDefault(); dispatch({ type: 'DEMO_BACK' }) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const screen = useMemo(() => {
    switch (journey.screen) {
      case 'lesson': return <LessonRunner journey={journey} onAnswer={(option, correct) => dispatch({ type: 'ANSWER', option, correct })} onNext={() => dispatch({ type: 'NEXT_QUESTION' })} onSkip={() => dispatch({ type: 'SKIP_QUESTION' })} />
      case 'questPick': return <QuestPick journey={journey} onSelect={(questId) => dispatch({ type: 'SELECT_QUEST', questId })} onStart={(defaulted) => dispatch({ type: 'START_QUEST', defaulted })} />
      case 'treatmentHome': return <TreatmentHome journey={journey} onLesson={(lesson) => dispatch({ type: 'START_LESSON', lesson })} onBoard={() => dispatch({ type: 'TOGGLE_BOARD' })} onShelf={() => dispatch({ type: 'OPEN_SHELF' })} />
      case 'cliffhanger': return <Cliffhanger journey={journey} onTime={(value) => dispatch({ type: 'SET_RETURN_TIME', value })} onContinue={() => dispatch({ type: 'START_LESSON', lesson: 4 })} onExit={() => dispatch({ type: 'SET_REMINDER' })} />
      case 'sessionEnd': return <SessionEnd journey={journey} onOpen={() => dispatch({ type: 'OPEN_NOTIFICATION' })} />
      case 'return': return <ReturnScreen journey={journey} onLesson={() => dispatch({ type: 'START_LESSON', lesson: 4 })} onChange={() => dispatch({ type: 'CHANGE_QUEST' })} onBrowse={() => dispatch({ type: 'OPEN_SHELF' })} />
      case 'treatmentComplete': return <TreatmentComplete journey={journey} onNext={() => dispatch({ type: 'START_LESSON', lesson: journey.lesson === 4 ? 5 : 2 })} />
      case 'rushed': return <RushedComplete journey={journey} onRedo={() => dispatch({ type: 'REDO_LESSON' })} />
      case 'reward': return <RewardUnlock journey={journey} onOpen={() => dispatch({ type: 'OPEN_REWARD' })} onChange={() => dispatch({ type: 'CHANGE_QUEST' })} />
      case 'shelf': return <Shelf journey={journey} onBack={() => dispatch({ type: 'GO_HOME' })} onSelect={(item) => dispatch({ type: 'SELECT_SHELF_ITEM', item })} />
      case 'controlComplete': return <ControlComplete journey={journey} onHome={() => dispatch({ type: 'GO_HOME' })} />
      case 'controlHome': return <ControlHome journey={journey} onLesson={(lesson) => dispatch({ type: 'START_LESSON', lesson })} />
    }
  }, [journey])

  const leftRail = <div className="rounded-3xl border border-brand-line bg-brand-paper/90 p-5 shadow-card"><JourneyStepper journey={journey} mode={state.mode} /><MetricsPanel journey={journey} /></div>
  const rightRail = <div className="rounded-3xl border border-brand-line bg-brand-paper/90 p-5 shadow-card"><AnnotationPanel screen={journey.screen} mode={state.mode} journey={journey} onNotifications={() => dispatch({ type: 'TOGGLE_NOTIFICATIONS' })} onStale={() => dispatch({ type: 'JUMP_STALE' })} /></div>
  const desktopColumns = state.annotations ? 'xl:grid-cols-[250px_390px_300px]' : 'xl:grid-cols-[250px_390px]'

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_50%_12%,#fff_0%,#f4f2eb_43%,#e9e7de_100%)] font-inter text-brand-inkDeep">
      <header className="sticky top-0 z-[100] border-b border-white/10 bg-brand-ink text-white shadow-lg">
        <div className="mx-auto flex min-h-[72px] max-w-[1480px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-gold text-brand-ink"><FlaskConical size={21} /></span><div><p className="font-outfit text-lg font-bold leading-none">LEARNIFY</p><p className="mt-1 text-[10px] font-semibold uppercase tracking-[.16em] text-white/55">Quest Cards Prototype</p></div></div>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <div className="flex rounded-xl bg-brand-inkDeep p-1" role="group" aria-label="Prototype variant">
              {(['control', 'treatment'] as const).map((mode) => <button type="button" key={mode} onClick={() => dispatch({ type: 'SET_MODE', mode })} className={`tap min-h-9 rounded-lg px-3 text-xs font-bold capitalize ${state.mode === mode ? 'bg-brand-gold text-brand-ink' : 'text-white/65 hover:text-white'}`}>{mode}</button>)}
            </div>
            <button type="button" onClick={() => dispatch({ type: 'TOGGLE_ANNOTATIONS' })} className="tap flex min-h-11 items-center gap-2 rounded-xl border border-white/15 px-3 text-xs font-semibold hover:bg-white/10">{state.annotations ? <Eye size={16} /> : <EyeOff size={16} />} <span className="hidden sm:inline">Annotations</span></button>
            <button type="button" onClick={() => dispatch({ type: 'RESET' })} className="tap flex min-h-11 items-center gap-2 rounded-xl border border-white/15 px-3 text-xs font-semibold hover:bg-white/10"><RotateCcw size={15} /> Reset</button>
          </div>
        </div>
      </header>

      <div className={`mx-auto grid max-w-[1480px] items-start gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[250px_390px] lg:justify-center ${desktopColumns}`}>
        <div className="hidden lg:block lg:sticky lg:top-24">{leftRail}</div>
        <div>
          <PhoneFrame>
            <div data-phone-screen className="relative h-full">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={`${state.mode}-${journey.screen}-${journey.lesson}`} className="absolute inset-0" initial={reduced ? { opacity: 0 } : { opacity: 0, x: 26 }} animate={{ opacity: 1, x: 0 }} exit={reduced ? { opacity: 0 } : { opacity: 0, x: -22 }} transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}>
                  {screen}
                </motion.div>
              </AnimatePresence>
              {journey.toast && <Toast message={journey.toast} />}
            </div>
          </PhoneFrame>
          {journey.screen === 'sessionEnd' && <p className="mx-auto mt-4 max-w-[390px] text-center text-xs leading-relaxed text-brand-muted">Capped at 1 quest notification/day, 4/week. The student chose this time, not us.</p>}
          <p className="mt-4 text-center text-[11px] font-medium text-brand-muted">← → navigate · Prototype · Product Intern Assignment · Samarth Chatli</p>
        </div>
        {state.annotations && <div className="hidden xl:block xl:sticky xl:top-24">{rightRail}</div>}
      </div>

      <div className="mx-auto max-w-[700px] px-4 pb-10 lg:hidden">
        <div className="mb-3 grid grid-cols-2 rounded-xl bg-brand-ink/8 p-1">
          <button onClick={() => dispatch({ type: 'SET_MOBILE_RAIL', rail: 'journey' })} className={`tap rounded-lg px-3 text-xs font-bold ${state.mobileRail === 'journey' ? 'bg-white shadow-sm' : 'text-brand-muted'}`}>Journey & metrics</button>
          <button onClick={() => dispatch({ type: 'SET_MOBILE_RAIL', rail: 'annotations' })} className={`tap rounded-lg px-3 text-xs font-bold ${state.mobileRail === 'annotations' ? 'bg-white shadow-sm' : 'text-brand-muted'}`}>Annotations</button>
        </div>
        {state.mobileRail === 'journey' ? leftRail : rightRail}
      </div>
    </div>
  )
}

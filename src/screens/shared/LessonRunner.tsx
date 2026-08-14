import { motion } from 'framer-motion'
import { ArrowRight, Check, Lightbulb, X } from 'lucide-react'
import { lessons } from '../../data/lessons'
import type { JourneyState } from '../../state/types'
import { PrimaryButton } from '../../components/PrimaryButton'

interface LessonRunnerProps {
  journey: JourneyState
  onAnswer: (option: number, correct: boolean) => void
  onNext: () => void
  onSkip: () => void
}

export function LessonRunner({ journey, onAnswer, onNext, onSkip }: LessonRunnerProps) {
  const lesson = lessons[journey.lesson - 1]
  const question = lesson.questions[journey.question]
  const answered = journey.selectedOption !== null
  return (
    <div className="flex h-full flex-col overflow-y-auto px-5 pb-6 pt-5">
      <div className="flex items-center justify-between">
        <span className="eyebrow">{lesson.eyebrow}</span>
        <span className="rounded-full bg-brand-ink/7 px-2.5 py-1 text-xs font-semibold text-brand-ink">{journey.question + 1} / 3</span>
      </div>
      <div className="mt-4 flex gap-2" aria-label={`Question ${journey.question + 1} of 3`}>
        {[0, 1, 2].map((dot) => <div key={dot} className={`h-1.5 flex-1 rounded-full ${dot <= journey.question ? 'bg-brand-gold' : 'bg-brand-line'}`} />)}
      </div>
      <div className="mt-7">
        <h1 className="font-outfit text-[27px] font-bold leading-tight tracking-tight text-brand-inkDeep">{question.prompt}</h1>
        <p className="mt-2 text-sm leading-relaxed text-brand-muted">Choose the best answer.</p>
      </div>
      <div className="mt-6 grid gap-3">
        {question.options.map((option, index) => {
          const selected = journey.selectedOption === index
          const correctOption = index === question.correct
          const revealCorrect = answered && correctOption
          const selectedWrong = selected && !correctOption
          return (
            <motion.button
              key={option}
              type="button"
              disabled={answered}
              onClick={() => onAnswer(index, correctOption)}
              animate={selectedWrong ? { x: [0, -7, 7, -5, 5, 0] } : { x: 0 }}
              transition={{ duration: 0.36 }}
              className={`tap flex min-h-14 items-center justify-between rounded-2xl border-2 px-4 text-left text-[15px] font-semibold transition ${
                revealCorrect ? 'border-emerald-600 bg-emerald-50 text-emerald-900' : selectedWrong ? 'border-red-500 bg-red-50 text-red-800' : 'border-brand-line bg-white text-brand-inkDeep hover:border-brand-ink/40'
              }`}
            >
              <span><span className="mr-3 text-xs text-brand-muted">{String.fromCharCode(65 + index)}</span>{option}</span>
              {revealCorrect && <Check size={19} />}
              {selectedWrong && <X size={19} />}
            </motion.button>
          )
        })}
      </div>
      {answered ? (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={`mt-4 rounded-2xl p-4 text-sm leading-relaxed ${journey.selectedCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-brand-goldSoft text-brand-inkDeep'}`}>
          <div className="flex items-start gap-2"><Lightbulb size={17} className="mt-0.5 shrink-0" /><span><strong>{journey.selectedCorrect ? 'That’s right.' : 'Not quite.'}</strong> {question.explanation}</span></div>
        </motion.div>
      ) : <div className="flex-1" />}
      <div className="mt-auto pt-5">
        {answered ? (
          <PrimaryButton onClick={onNext} data-demo-next>{journey.question === 2 ? 'Finish lesson' : <>Next question <ArrowRight size={18} className="ml-2" /></>}</PrimaryButton>
        ) : (
          <button type="button" onClick={onSkip} data-demo-next className="tap w-full text-sm font-semibold text-brand-muted underline decoration-brand-line underline-offset-4 hover:text-brand-ink">Skip question</button>
        )}
      </div>
    </div>
  )
}

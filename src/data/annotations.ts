import type { Screen } from '../state/types'

export interface Annotation {
  objective: string
  rationale: string
  mechanism: 'Autonomy' | 'Endowed Progress' | 'Goal Gradient' | 'Open Loop' | 'Competence' | 'Contrast'
  control: string
}

export const annotations: Record<Screen, Annotation> = {
  lesson: { objective: 'Make the learning loop real enough to test behaviour.', rationale: 'Three answerable questions expose both effort and the skip guardrail.', mechanism: 'Competence', control: 'The lesson itself is identical in both variants.' },
  questPick: { objective: 'Turn prior effort into a student-chosen short goal.', rationale: 'The selected card visibly receives two lessons of credit.', mechanism: 'Endowed Progress', control: 'Lessons 1 and 2 leave nothing pending.' },
  treatmentHome: { objective: 'Make the next meaningful action impossible to miss.', rationale: 'The active quest owns the top slot; status systems move down.', mechanism: 'Goal Gradient', control: 'Level and rank own the highest-attention positions.' },
  treatmentComplete: { objective: 'Connect one lesson to the next without pressure.', rationale: 'Progress and a named next step retain context.', mechanism: 'Open Loop', control: 'XP reports the past but says nothing about what comes next.' },
  cliffhanger: { objective: 'End the session with a small, specific gap still open.', rationale: 'Reward distance appears after progress lands; exit comes after the next quest step.', mechanism: 'Open Loop', control: 'A badge closes the loop at the exact drop-off point.' },
  rushed: { objective: 'Protect the learning outcome from progress gaming.', rationale: 'The lesson counts operationally, but not toward the quality-adjusted quest.', mechanism: 'Competence', control: 'Completion and XP pay out even when effort is low.' },
  sessionEnd: { objective: 'Let the student create their own return cue.', rationale: 'The notification repeats the exact unfinished reward distance.', mechanism: 'Autonomy', control: 'No student-authored reason or time to return exists.' },
  return: { objective: 'Restore context in one glance and one action.', rationale: 'No dashboard detour: unfinished progress and reward are the entire screen.', mechanism: 'Goal Gradient', control: 'Returning students must rediscover Lesson 4 in a list.' },
  reward: { objective: 'Celebrate competence without creating a new dead end.', rationale: 'The next quest is seeded before either CTA unlocks.', mechanism: 'Competence', control: 'A reward is an endpoint; nothing new is pending.' },
  shelf: { objective: 'Make earned rewards tangible and future rewards legible.', rationale: 'Locked silhouettes preserve the visible shape of the collection.', mechanism: 'Goal Gradient', control: 'Badges appear as isolated awards, not a collectible system.' },
  controlComplete: { objective: 'Show the current completion experience faithfully.', rationale: 'Badge and XP summarize what just happened, then route home.', mechanism: 'Contrast', control: 'This is the control: everything pays out and the loop closes.' },
  controlHome: { objective: 'Expose the decision point after Lesson 3.', rationale: 'Lesson 4 exists, but has no named reward or pending commitment.', mechanism: 'Contrast', control: 'This is the moment 70% of students leave.' },
}

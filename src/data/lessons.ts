export interface Question {
  prompt: string
  options: string[]
  correct: number
  explanation: string
}

export interface Lesson {
  id: number
  title: string
  eyebrow: string
  questions: Question[]
}

export const lessons: Lesson[] = [
  {
    id: 1,
    title: 'Fraction foundations',
    eyebrow: 'Fractions · Lesson 1',
    questions: [
      { prompt: 'Which fraction shows one half?', options: ['1/3', '2/3', '1/2', '2/5'], correct: 2, explanation: 'One of two equal parts is written 1/2.' },
      { prompt: 'Which fraction is the largest?', options: ['1/8', '1/4', '1/2', '1/10'], correct: 2, explanation: 'For unit fractions, a smaller denominator means a larger piece.' },
      { prompt: 'Two quarters is equal to…', options: ['1/2', '1/3', '2/3', '3/4'], correct: 0, explanation: 'Divide 2/4 by 2 on top and bottom to get 1/2.' },
    ],
  },
  {
    id: 2,
    title: 'Equivalent fractions',
    eyebrow: 'Fractions · Lesson 2',
    questions: [
      { prompt: 'Which is equal to 3/4?', options: ['4/6', '6/8', '3/8', '9/16'], correct: 1, explanation: 'Multiply 3/4 by 2/2 to get 6/8.' },
      { prompt: 'Fill the blank: 2/3 = __/12', options: ['4', '6', '8', '10'], correct: 2, explanation: 'The denominator grew by 4, so the numerator does too: 2 × 4 = 8.' },
      { prompt: 'Simplify 10/15.', options: ['1/5', '2/3', '3/5', '5/10'], correct: 1, explanation: 'Divide numerator and denominator by 5 to get 2/3.' },
    ],
  },
  {
    id: 3,
    title: 'Compare fractions',
    eyebrow: 'Fractions · Lesson 3',
    questions: [
      { prompt: 'Which symbol makes this true: 3/5 __ 2/5?', options: ['<', '>', '=', '÷'], correct: 1, explanation: 'With equal denominators, compare the numerators: 3 is greater than 2.' },
      { prompt: 'Put these in order, least to greatest.', options: ['3/4, 1/4, 2/4', '1/4, 2/4, 3/4', '2/4, 1/4, 3/4', '1/4, 3/4, 2/4'], correct: 1, explanation: 'Equal denominators make the numerator the ordering guide.' },
      { prompt: 'Is 5/6 closer to 0, 1/2, or 1?', options: ['0', '1/2', '1', 'All equally'], correct: 2, explanation: '5/6 is only 1/6 away from one whole.' },
    ],
  },
  {
    id: 4,
    title: 'Fractions in the wild',
    eyebrow: 'Fractions · Lesson 4',
    questions: [
      { prompt: 'A pizza has 8 slices. You eat 3. What fraction is left?', options: ['3/8', '5/8', '5/3', '8/5'], correct: 1, explanation: 'Eight slices minus three leaves five, so 5/8 remains.' },
      { prompt: 'Half of 18 students chose art. How many is that?', options: ['6', '8', '9', '12'], correct: 2, explanation: '18 divided into two equal groups gives 9.' },
      { prompt: 'A 3/4 km walk is how many quarter-kilometres?', options: ['2', '3', '4', '6'], correct: 1, explanation: 'The numerator tells you there are three quarter-kilometre parts.' },
    ],
  },
  {
    id: 5,
    title: 'Fraction mastery',
    eyebrow: 'Fractions · Lesson 5',
    questions: [
      { prompt: 'What is 1/3 + 1/3?', options: ['1/6', '2/3', '2/6', '1'], correct: 1, explanation: 'Add numerators when denominators match: 1 + 1 = 2.' },
      { prompt: 'What is 7/8 − 3/8?', options: ['4/8', '4/0', '10/8', '3/8'], correct: 0, explanation: 'Subtract the numerators: 7 − 3 = 4, keeping eighths.' },
      { prompt: 'Which decimal is equal to 1/4?', options: ['0.2', '0.25', '0.4', '0.75'], correct: 1, explanation: 'One divided by four is 0.25.' },
    ],
  },
]

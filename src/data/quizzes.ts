import { ARCH_QUIZ_BANK, UNIVERSITY_EXAM_SCENARIOS } from './quizBank'
import type { QuizQuestion } from './types'

export { ARCH_QUIZ_BANK, UNIVERSITY_EXAM_SCENARIOS, shuffleQuizOptions } from './quizBank'
export type { ShuffledQuizOption } from './quizBank'

export function getQuizzesForArch(archId: string): QuizQuestion[] {
  return ARCH_QUIZ_BANK[archId] ?? []
}

export const ALL_QUIZZES: QuizQuestion[] = [
  ...UNIVERSITY_EXAM_SCENARIOS,
  ...Object.values(ARCH_QUIZ_BANK).flat(),
]

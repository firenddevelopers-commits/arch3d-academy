import { API_QUIZZES } from './quizzes/apiQuizzes'
import { UNIVERSITY_EXAM_SCENARIOS as RAW_EXAM_SCENARIOS } from './quizzes/examQuizzes'
import { SYSTEM_QUIZZES } from './quizzes/systemQuizzes'
import { UI_QUIZZES } from './quizzes/uiQuizzes'
import type { ArchitectureLayer, QuizDifficulty, QuizQuestion } from './types'

export interface DifficultyMeta {
  id: QuizDifficulty
  label: string
  labelEn: string
  xp: number
  description: string
  badgeTitle: string
}

export const DIFFICULTY_ORDER: QuizDifficulty[] = ['easy', 'medium', 'hard', 'expert']

export const DIFFICULTY_META: Record<QuizDifficulty, DifficultyMeta> = {
  easy: {
    id: 'easy',
    label: 'سهل',
    labelEn: 'Foundational',
    xp: 10,
    description: 'المفاهيم الجوهرية والتشبيهات الواقعية وتحديد وظيفة كل طبقة بوضوح.',
    badgeTitle: 'أساس متين',
  },
  medium: {
    id: 'medium',
    label: 'متوسط',
    labelEn: 'University Core',
    xp: 20,
    description: 'تتبع مسارات التواصل في الـ 3D وتصحيح أخطاء الفهم الشائعة بين الطلاب.',
    badgeTitle: 'طالب متمكّن',
  },
  hard: {
    id: 'hard',
    label: 'صعب',
    labelEn: 'Code & Trade-offs',
    xp: 35,
    description: 'اكتشاف الأخطاء في مقتطفات الكود وحزم الشبكة وموازنات التصميم العملي.',
    badgeTitle: 'محلّل معماري',
  },
  expert: {
    id: 'expert',
    label: 'خبير',
    labelEn: 'Production & Interviews',
    xp: 50,
    description: 'تحديات أنظمة الإنتاج ومقابلات الشركات الكبرى (التزامن، الصمود، الاقتصاديات).',
    badgeTitle: 'مهندس أنظمة خبير',
  },
}

/** Deterministically balance option positions per question so no index (especially 0) dominates */
function balanceQuestionOptions(q: QuizQuestion, globalOrdinal: number): QuizQuestion {
  const targetCorrectIdx = globalOrdinal % 4
  if (q.correctIndex === targetCorrectIdx) return q

  const options = [...q.options]
  const explanations = q.optionExplanations ? [...q.optionExplanations] : undefined

  const swap = <T,>(arr: T[], i: number, j: number) => {
    const tmp = arr[i]
    arr[i] = arr[j]
    arr[j] = tmp
  }

  swap(options, q.correctIndex, targetCorrectIdx)
  if (explanations && explanations.length === options.length) {
    swap(explanations, q.correctIndex, targetCorrectIdx)
  }

  return {
    ...q,
    options,
    correctIndex: targetCorrectIdx,
    ...(explanations ? { optionExplanations: explanations } : {}),
  }
}

let ordinalCounter = 0

function normalizeBank(raw: Record<string, QuizQuestion[]>): Record<string, QuizQuestion[]> {
  const out: Record<string, QuizQuestion[]> = {}
  for (const [archId, list] of Object.entries(raw)) {
    out[archId] = list.map((q) => balanceQuestionOptions(q, ordinalCounter++))
  }
  return out
}

export const ARCH_QUIZ_BANK: Record<string, QuizQuestion[]> = {
  ...normalizeBank(UI_QUIZZES),
  ...normalizeBank(API_QUIZZES),
  ...normalizeBank(SYSTEM_QUIZZES),
}

export const UNIVERSITY_EXAM_SCENARIOS: QuizQuestion[] = RAW_EXAM_SCENARIOS.map((q) =>
  balanceQuestionOptions(q, ordinalCounter++)
)

export function getQuizzesForArch(archId: string): QuizQuestion[] {
  return ARCH_QUIZ_BANK[archId] ?? []
}

export const ALL_QUIZZES: QuizQuestion[] = [
  ...UNIVERSITY_EXAM_SCENARIOS,
  ...Object.values(ARCH_QUIZ_BANK).flat(),
]

export const QUIZZES_BY_ID: Record<string, QuizQuestion> = Object.fromEntries(
  ALL_QUIZZES.map((q) => [q.id, q])
)

export interface ShuffledQuizOption {
  originalIndex: number
  text: string
  explanation: string
  isCorrect: boolean
}

/** Deterministic-per-seed Fisher-Yates shuffle so options never sit in a predictable spot */
export function shuffleQuizOptions(question: QuizQuestion, seedOffset = 0): ShuffledQuizOption[] {
  const items: ShuffledQuizOption[] = question.options.map((text, idx) => ({
    originalIndex: idx,
    text,
    explanation:
      question.optionExplanations?.[idx] ??
      (idx === question.correctIndex
        ? `إجابة صحيحة! ${question.explanation}`
        : `إجابة غير دقيقة. ${question.explanation}`),
    isCorrect: idx === question.correctIndex,
  }))

  let seed = (seedOffset + 1337) >>> 0
  for (let i = 0; i < question.id.length; i++) {
    seed = (seed * 31 + question.id.charCodeAt(i)) >>> 0
  }

  for (let i = items.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0
    const j = seed % (i + 1)
    const tmp = items[i]
    items[i] = items[j]
    items[j] = tmp
  }

  return items
}

export interface StudentRankInfo {
  title: string
  level: number
  nextRankXp: number | null
}

export interface XpSummary {
  totalXp: number
  maxXp: number
  rank: StudentRankInfo
  byDifficulty: Record<QuizDifficulty, { solved: number; total: number; xp: number }>
}

export function computeXpSummary(solvedQuizIds: string[]): XpSummary {
  const solvedSet = new Set(solvedQuizIds)
  const byDifficulty: XpSummary['byDifficulty'] = {
    easy: { solved: 0, total: 0, xp: 0 },
    medium: { solved: 0, total: 0, xp: 0 },
    hard: { solved: 0, total: 0, xp: 0 },
    expert: { solved: 0, total: 0, xp: 0 },
  }

  let totalXp = 0
  let maxXp = 0

  for (const q of ALL_QUIZZES) {
    const diff: QuizDifficulty = q.difficulty ?? 'medium'
    const weight = DIFFICULTY_META[diff].xp
    byDifficulty[diff].total += 1
    maxXp += weight
    if (solvedSet.has(q.id)) {
      byDifficulty[diff].solved += 1
      byDifficulty[diff].xp += weight
      totalXp += weight
    }
  }

  let rank: StudentRankInfo
  if (totalXp >= 2800) {
    rank = { title: 'معماري برمجيات متمرّس', level: 5, nextRankXp: null }
  } else if (totalXp >= 1600) {
    rank = { title: 'مهندس أنظمة متقدم', level: 4, nextRankXp: 2800 }
  } else if (totalXp >= 750) {
    rank = { title: 'مطوّر جامعي متمكّن', level: 3, nextRankXp: 1600 }
  } else if (totalXp >= 220) {
    rank = { title: 'طالب برمجة واعد', level: 2, nextRankXp: 750 }
  } else {
    rank = { title: 'مستكشف مبتدئ', level: 1, nextRankXp: 220 }
  }

  return { totalXp, maxXp, rank, byDifficulty }
}

export type ExamMixMode = 'balanced' | 'hardcore'

/** Generates a well-balanced university Mock Exam covering all 3 architectural layers */
export function generateMockExam(
  count: 15 | 25,
  mix: ExamMixMode,
  seed = Date.now()
): QuizQuestion[] {
  const rng = (() => {
    let s = seed >>> 0
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0
      return s / 4294967296
    }
  })()

  const pickShuffled = (pool: QuizQuestion[], n: number): QuizQuestion[] => {
    const copy = [...pool]
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1))
      const tmp = copy[i]
      copy[i] = copy[j]
      copy[j] = tmp
    }
    return copy.slice(0, n)
  }

  const byDiff = (d: QuizDifficulty) => ALL_QUIZZES.filter((q) => (q.difficulty ?? 'medium') === d)

  let quotas: Record<QuizDifficulty, number>
  if (mix === 'hardcore') {
    quotas =
      count === 15
        ? { easy: 0, medium: 3, hard: 6, expert: 6 }
        : { easy: 0, medium: 5, hard: 10, expert: 10 }
  } else {
    quotas =
      count === 15
        ? { easy: 4, medium: 4, hard: 4, expert: 3 }
        : { easy: 7, medium: 6, hard: 6, expert: 6 }
  }

  const chosen = [
    ...pickShuffled(byDiff('easy'), quotas.easy),
    ...pickShuffled(byDiff('medium'), quotas.medium),
    ...pickShuffled(byDiff('hard'), quotas.hard),
    ...pickShuffled(byDiff('expert'), quotas.expert),
  ]

  // Keep exam ordered progressively from easier to harder like real university exams
  const orderWeight: Record<QuizDifficulty, number> = {
    easy: 0,
    medium: 1,
    hard: 2,
    expert: 3,
  }
  return chosen.sort(
    (a, b) => orderWeight[a.difficulty ?? 'medium'] - orderWeight[b.difficulty ?? 'medium']
  )
}

export interface MockExamReport {
  total: number
  correctCount: number
  scorePct: number
  gradeLabel: string
  earnedXp: number
  solvedIds: string[]
  byDifficulty: Record<QuizDifficulty, { correct: number; total: number }>
  byLayer: Record<ArchitectureLayer, { correct: number; total: number }>
  weakArchIds: { archId: string; missed: number }[]
}

export function gradeMockExam(
  questions: QuizQuestion[],
  selectedOriginalIndices: Record<string, number>,
  archLayerLookup: Record<string, ArchitectureLayer>
): MockExamReport {
  const byDifficulty: MockExamReport['byDifficulty'] = {
    easy: { correct: 0, total: 0 },
    medium: { correct: 0, total: 0 },
    hard: { correct: 0, total: 0 },
    expert: { correct: 0, total: 0 },
  }
  const byLayer: MockExamReport['byLayer'] = {
    ui: { correct: 0, total: 0 },
    api: { correct: 0, total: 0 },
    system: { correct: 0, total: 0 },
  }
  const missedMap: Record<string, number> = {}
  const solvedIds: string[] = []
  let correctCount = 0
  let earnedXp = 0

  for (const q of questions) {
    const diff: QuizDifficulty = q.difficulty ?? 'medium'
    const layer: ArchitectureLayer = archLayerLookup[q.archId] ?? 'api'
    byDifficulty[diff].total += 1
    byLayer[layer].total += 1

    const picked = selectedOriginalIndices[q.id]
    if (picked === q.correctIndex) {
      correctCount += 1
      earnedXp += DIFFICULTY_META[diff].xp
      byDifficulty[diff].correct += 1
      byLayer[layer].correct += 1
      solvedIds.push(q.id)
    } else {
      missedMap[q.archId] = (missedMap[q.archId] ?? 0) + 1
    }
  }

  const total = Math.max(1, questions.length)
  const scorePct = Math.round((correctCount / total) * 100)
  const gradeLabel =
    scorePct >= 90
      ? 'ممتاز مع مرتبة الشرف (A+)'
      : scorePct >= 80
        ? 'جيد جداً (B+)'
        : scorePct >= 65
          ? 'جيد (C+)'
          : scorePct >= 50
            ? 'مقبول — يُنصح بالمراجعة'
            : 'يحتاج مراجعة الدروس المحددة أدناه'

  const weakArchIds = Object.entries(missedMap)
    .map(([archId, missed]) => ({ archId, missed }))
    .sort((a, b) => b.missed - a.missed)

  return {
    total: questions.length,
    correctCount,
    scorePct,
    gradeLabel,
    earnedXp,
    solvedIds,
    byDifficulty,
    byLayer,
    weakArchIds,
  }
}

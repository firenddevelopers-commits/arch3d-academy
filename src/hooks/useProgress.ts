import { useCallback, useEffect, useState } from 'react'

export interface ProgressState {
  visitedArchIds: string[]
  masteredArchIds: string[]
  solvedQuizIds: string[]
  scenariosTested: number
  bestExamScorePct: number | null
  examsCompleted: number
}

const STORAGE_KEY = 'arch3d_lab_progress_v1'

const DEFAULT_PROGRESS: ProgressState = {
  visitedArchIds: ['mvc'],
  masteredArchIds: [],
  solvedQuizIds: [],
  scenariosTested: 0,
  bestExamScorePct: null,
  examsCompleted: 0,
}

function loadProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PROGRESS
    const parsed = JSON.parse(raw) as Partial<ProgressState>
    return {
      visitedArchIds: Array.isArray(parsed.visitedArchIds) ? parsed.visitedArchIds : ['mvc'],
      masteredArchIds: Array.isArray(parsed.masteredArchIds) ? parsed.masteredArchIds : [],
      solvedQuizIds: Array.isArray(parsed.solvedQuizIds) ? parsed.solvedQuizIds : [],
      scenariosTested: typeof parsed.scenariosTested === 'number' ? parsed.scenariosTested : 0,
      bestExamScorePct:
        typeof parsed.bestExamScorePct === 'number' ? parsed.bestExamScorePct : null,
      examsCompleted: typeof parsed.examsCompleted === 'number' ? parsed.examsCompleted : 0,
    }
  } catch {
    return DEFAULT_PROGRESS
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress())

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [progress])

  const markVisited = useCallback((archId: string) => {
    setProgress((prev) =>
      prev.visitedArchIds.includes(archId)
        ? prev
        : { ...prev, visitedArchIds: [...prev.visitedArchIds, archId] }
    )
  }, [])

  const toggleMastered = useCallback((archId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredArchIds.includes(archId)
      return {
        ...prev,
        masteredArchIds: exists
          ? prev.masteredArchIds.filter((id) => id !== archId)
          : [...prev.masteredArchIds, archId],
      }
    })
  }, [])

  const recordQuizSolved = useCallback((quizId: string, archId?: string) => {
    setProgress((prev) => {
      const solvedQuizIds = prev.solvedQuizIds.includes(quizId)
        ? prev.solvedQuizIds
        : [...prev.solvedQuizIds, quizId]
      const masteredArchIds =
        archId && !prev.masteredArchIds.includes(archId)
          ? [...prev.masteredArchIds, archId]
          : prev.masteredArchIds
      return { ...prev, solvedQuizIds, masteredArchIds }
    })
  }, [])

  const recordExamResult = useCallback((scorePct: number, newlySolvedIds: string[]) => {
    setProgress((prev) => {
      const mergedSolved = Array.from(new Set([...prev.solvedQuizIds, ...newlySolvedIds]))
      const bestExamScorePct =
        prev.bestExamScorePct === null ? scorePct : Math.max(prev.bestExamScorePct, scorePct)
      return {
        ...prev,
        solvedQuizIds: mergedSolved,
        bestExamScorePct,
        examsCompleted: prev.examsCompleted + 1,
      }
    })
  }, [])

  const incrementScenarioTested = useCallback(() => {
    setProgress((prev) => ({ ...prev, scenariosTested: prev.scenariosTested + 1 }))
  }, [])

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS)
  }, [])

  return {
    progress,
    markVisited,
    toggleMastered,
    recordQuizSolved,
    recordExamResult,
    incrementScenarioTested,
    resetProgress,
  }
}

import { describe, expect, it } from 'vitest'
import { ALL_ARCHITECTURES, ARCHITECTURES_BY_ID } from '../index'
import { COMPARISON_PRESETS } from '../comparisons'
import { GLOSSARY_ENTRIES } from '../glossary'
import { PEDAGOGY_BY_ARCH_ID } from '../pedagogyContent'
import {
  ALL_QUIZZES,
  ARCH_QUIZ_BANK,
  computeXpSummary,
  generateMockExam,
  gradeMockExam,
  shuffleQuizOptions,
  UNIVERSITY_EXAM_SCENARIOS,
} from '../quizzes'
import { computeWizardRecommendation } from '../wizardData'

describe('Arch3D Lab University Edition v3 Integrity', () => {
  it('contains all 15 architectures distributed across 3 layers (5 UI, 6 API, 4 System)', () => {
    expect(ALL_ARCHITECTURES).toHaveLength(15)
    expect(ALL_ARCHITECTURES.filter((a) => a.layer === 'ui')).toHaveLength(5)
    expect(ALL_ARCHITECTURES.filter((a) => a.layer === 'api')).toHaveLength(6)
    expect(ALL_ARCHITECTURES.filter((a) => a.layer === 'system')).toHaveLength(4)
  })

  it('provides full human pedagogy, analogies, misconceptions, and Mini-App config for all 15 lessons', () => {
    expect(GLOSSARY_ENTRIES.length).toBeGreaterThanOrEqual(20)
    for (const arch of ALL_ARCHITECTURES) {
      const ped = PEDAGOGY_BY_ARCH_ID[arch.id]
      expect(ped, `missing pedagogy for ${arch.id}`).toBeDefined()
      expect(ped.analogyStory.length).toBeGreaterThan(40)
      expect(ped.problemBefore.length).toBeGreaterThan(30)
      expect(ped.commonMisconceptions.length).toBeGreaterThanOrEqual(1)
      expect(ped.miniApp.happyButtonLabel.length).toBeGreaterThan(3)
    }
  })

  it('has valid 3D graph topology AND complete happy-path round-trips for every architecture', () => {
    const fanoutArchs = new Set(['websockets', 'event-driven'])

    for (const arch of ALL_ARCHITECTURES) {
      const nodeIds = new Set(arch.nodes.map((n) => n.id))
      expect(nodeIds.size).toBe(arch.nodes.length)

      for (const edge of arch.edges) {
        expect(nodeIds.has(edge.from), `${arch.id}: missing edge.from ${edge.from}`).toBe(true)
        expect(nodeIds.has(edge.to), `${arch.id}: missing edge.to ${edge.to}`).toBe(true)
      }

      const happy = arch.scenarios.find((s) => s.kind === 'happy')
      expect(happy, `${arch.id}: missing happy scenario`).toBeDefined()
      expect(happy!.steps.length, `${arch.id}: happy path too short`).toBeGreaterThanOrEqual(4)

      for (const sc of arch.scenarios) {
        for (const step of sc.steps) {
          expect(nodeIds.has(step.from), `${arch.id}/${sc.id}: missing step.from ${step.from}`).toBe(true)
          expect(nodeIds.has(step.to), `${arch.id}/${sc.id}: missing step.to ${step.to}`).toBe(true)
        }
      }

      if (!fanoutArchs.has(arch.id)) {
        const firstFrom = happy!.steps[0].from
        const lastTo = happy!.steps[happy!.steps.length - 1].to
        expect(lastTo, `${arch.id}: happy path did not return to ${firstFrom}`).toBe(firstFrom)
      }
    }
  })

  it('has exactly 150 quizzes (9 per arch across 4 tiers + 15 exams) with unique IDs, hints, code snippets, balanced correctIndex, and 4 per-option explanations', () => {
    expect(UNIVERSITY_EXAM_SCENARIOS).toHaveLength(15)
    expect(ALL_QUIZZES).toHaveLength(150)

    const seenIds = new Set<string>()
    const indexCounts = [0, 0, 0, 0]
    let snippetCount = 0

    for (const arch of ALL_ARCHITECTURES) {
      const list = ARCH_QUIZ_BANK[arch.id]
      expect(list, `missing 9 quizzes for ${arch.id}`).toHaveLength(9)
      expect(list.filter((q) => q.difficulty === 'easy'), `${arch.id} easy`).toHaveLength(3)
      expect(list.filter((q) => q.difficulty === 'medium'), `${arch.id} medium`).toHaveLength(2)
      expect(list.filter((q) => q.difficulty === 'hard'), `${arch.id} hard`).toHaveLength(2)
      expect(list.filter((q) => q.difficulty === 'expert'), `${arch.id} expert`).toHaveLength(2)
    }

    for (const q of ALL_QUIZZES) {
      expect(seenIds.has(q.id), `duplicate quiz id ${q.id}`).toBe(false)
      seenIds.add(q.id)

      expect(ARCHITECTURES_BY_ID[q.archId]).toBeDefined()
      expect(q.difficulty, `${q.id}: missing difficulty`).toBeDefined()
      expect(q.hint && q.hint.trim().length > 10, `${q.id}: missing hint`).toBe(true)
      expect(q.options).toHaveLength(4)
      expect(q.optionExplanations, `${q.id}: missing per-option explanations`).toHaveLength(4)
      for (const exp of q.optionExplanations!) {
        expect(exp.trim().length, `${q.id}: empty option explanation`).toBeGreaterThan(12)
      }
      expect(q.correctIndex).toBeGreaterThanOrEqual(0)
      expect(q.correctIndex).toBeLessThan(4)
      indexCounts[q.correctIndex] += 1
      if (q.codeSnippet) snippetCount += 1
    }

    // Strict balanced distribution across all 4 positions (approx 37-38 each out of 150)
    for (const count of indexCounts) {
      expect(count).toBeGreaterThanOrEqual(34)
      expect(count).toBeLessThanOrEqual(41)
    }
    expect(snippetCount).toBeGreaterThanOrEqual(20)

    // Verify runtime Fisher-Yates shuffler preserves exact correctness across seeds
    const sample = ALL_QUIZZES[0]
    const seenPositions = new Set<number>()
    for (let s = 0; s < 30; s++) {
      const shuffled = shuffleQuizOptions(sample, s)
      expect(shuffled).toHaveLength(4)
      const correctPos = shuffled.findIndex((o) => o.isCorrect)
      expect(shuffled[correctPos].text).toBe(sample.options[sample.correctIndex])
      seenPositions.add(correctPos)
    }
    expect(seenPositions.size).toBeGreaterThanOrEqual(3)
  })

  it('generates and grades Mock Exams and computes XP/Rank accurately', () => {
    const exam15 = generateMockExam(15, 'balanced', 42)
    expect(exam15).toHaveLength(15)
    expect(new Set(exam15.map((q) => q.id)).size).toBe(15)

    const exam25Hard = generateMockExam(25, 'hardcore', 99)
    expect(exam25Hard).toHaveLength(25)
    expect(exam25Hard.filter((q) => q.difficulty === 'easy')).toHaveLength(0)

    const layerMap = Object.fromEntries(ALL_ARCHITECTURES.map((a) => [a.id, a.layer]))
    const answers: Record<string, number> = {}
    // Answer first 10 right, last 5 wrong
    exam15.forEach((q, idx) => {
      answers[q.id] = idx < 10 ? q.correctIndex : (q.correctIndex + 1) % 4
    })

    const report = gradeMockExam(exam15, answers, layerMap)
    expect(report.total).toBe(15)
    expect(report.correctCount).toBe(10)
    expect(report.scorePct).toBe(67)
    expect(report.weakArchIds.length).toBeGreaterThan(0)
    expect(report.earnedXp).toBeGreaterThan(100)

    const xpSummary = computeXpSummary(report.solvedIds)
    expect(xpSummary.totalXp).toBe(report.earnedXp)
    expect(xpSummary.byDifficulty.easy.total).toBe(45)
    expect(xpSummary.byDifficulty.medium.total).toBe(33)
    expect(xpSummary.byDifficulty.hard.total).toBe(35)
    expect(xpSummary.byDifficulty.expert.total).toBe(37)
  })

  it('has valid comparison presets and Decision Wizard recommendations', () => {
    for (const preset of COMPARISON_PRESETS) {
      for (const id of preset.archIds) {
        expect(ARCHITECTURES_BY_ID[id]).toBeDefined()
      }
    }

    const enterpriseGrpc = computeWizardRecommendation({
      'team-size': 'enterprise',
      'traffic-pattern': 'massive-async',
      'api-consumers': 'internal-speed',
      'ui-complexity': 'complex-state',
      'domain-longevity': 'critical-domain',
    })
    expect(enterpriseGrpc.apiArchId).toBe('grpc')
  })
})

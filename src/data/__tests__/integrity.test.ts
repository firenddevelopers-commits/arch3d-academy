import { describe, expect, it } from 'vitest'
import { ALL_ARCHITECTURES, ARCHITECTURES_BY_ID } from '../index'
import { COMPARISON_PRESETS } from '../comparisons'
import { GLOSSARY_ENTRIES } from '../glossary'
import { PEDAGOGY_BY_ARCH_ID } from '../pedagogyContent'
import { ALL_QUIZZES, ARCH_QUIZ_BANK, shuffleQuizOptions, UNIVERSITY_EXAM_SCENARIOS } from '../quizzes'
import { computeWizardRecommendation } from '../wizardData'

describe('Arch3D Lab University Edition v2 Integrity', () => {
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
    // WebSockets sends from client_a and delivers Server Push to client_b; Event-Driven ACKs producer then fans out to 3 consumers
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

      // Verify full round-trip: last happy step returns to initial caller node (except fan-out architectures)
      if (!fanoutArchs.has(arch.id)) {
        const firstFrom = happy!.steps[0].from
        const lastTo = happy!.steps[happy!.steps.length - 1].to
        expect(lastTo, `${arch.id}: happy path did not return to ${firstFrom}`).toBe(firstFrom)
      }
    }
  })

  it('has 55 university quizzes with balanced correctIndex, per-option explanations, and working option shuffler', () => {
    expect(UNIVERSITY_EXAM_SCENARIOS).toHaveLength(10)
    expect(ALL_QUIZZES).toHaveLength(55)

    const indexCounts = [0, 0, 0, 0]
    for (const arch of ALL_ARCHITECTURES) {
      expect(ARCH_QUIZ_BANK[arch.id], `missing 3 quizzes for ${arch.id}`).toHaveLength(3)
    }

    for (const q of ALL_QUIZZES) {
      expect(ARCHITECTURES_BY_ID[q.archId]).toBeDefined()
      expect(q.options).toHaveLength(4)
      expect(q.optionExplanations, `${q.id}: missing per-option explanations`).toHaveLength(4)
      for (const exp of q.optionExplanations!) {
        expect(exp.trim().length, `${q.id}: empty option explanation`).toBeGreaterThan(15)
      }
      expect(q.correctIndex).toBeGreaterThanOrEqual(0)
      expect(q.correctIndex).toBeLessThan(4)
      indexCounts[q.correctIndex] += 1
    }

    // Ensure correct answers are never all stuck at index 0!
    expect(indexCounts[0]).toBeLessThan(20)
    expect(indexCounts[1]).toBeGreaterThanOrEqual(10)
    expect(indexCounts[2]).toBeGreaterThanOrEqual(10)
    expect(indexCounts[3]).toBeGreaterThanOrEqual(4)

    // Verify runtime shuffle preserves exact correctness and varies position across seeds
    const sample = ALL_QUIZZES[0]
    const seenPositions = new Set<number>()
    for (let s = 0; s < 30; s++) {
      const shuffled = shuffleQuizOptions(sample, s)
      expect(shuffled).toHaveLength(4)
      const correctPos = shuffled.findIndex((o) => o.isCorrect)
      expect(correctPos).toBeGreaterThanOrEqual(0)
      expect(shuffled[correctPos].text).toBe(sample.options[sample.correctIndex])
      seenPositions.add(correctPos)
    }
    expect(seenPositions.size).toBeGreaterThanOrEqual(3)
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

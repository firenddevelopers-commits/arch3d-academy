import { describe, expect, it } from 'vitest'
import { ALL_ARCHITECTURES, ARCHITECTURES_BY_ID } from '../index'
import { COMPARISON_PRESETS } from '../comparisons'
import { ALL_QUIZZES } from '../quizzes'
import { computeWizardRecommendation } from '../wizardData'

describe('Arch3D Lab Engineering Data Integrity', () => {
  it('contains all 15 architectures distributed across 3 layers (5 UI, 6 API, 4 System)', () => {
    expect(ALL_ARCHITECTURES).toHaveLength(15)
    expect(ALL_ARCHITECTURES.filter((a) => a.layer === 'ui')).toHaveLength(5)
    expect(ALL_ARCHITECTURES.filter((a) => a.layer === 'api')).toHaveLength(6)
    expect(ALL_ARCHITECTURES.filter((a) => a.layer === 'system')).toHaveLength(4)
  })

  it('has valid 3D graph topology and simulation steps for every architecture', () => {
    for (const arch of ALL_ARCHITECTURES) {
      const nodeIds = new Set(arch.nodes.map((n) => n.id))
      expect(nodeIds.size).toBe(arch.nodes.length)
      expect(arch.nodes.length).toBeGreaterThanOrEqual(4)

      for (const edge of arch.edges) {
        expect(nodeIds.has(edge.from), `${arch.id}: missing edge.from ${edge.from}`).toBe(true)
        expect(nodeIds.has(edge.to), `${arch.id}: missing edge.to ${edge.to}`).toBe(true)
      }

      expect(arch.scenarios.length, `${arch.id} scenarios`).toBeGreaterThanOrEqual(3)
      for (const sc of arch.scenarios) {
        expect(sc.steps.length).toBeGreaterThanOrEqual(1)
        for (const step of sc.steps) {
          expect(nodeIds.has(step.from), `${arch.id}/${sc.id}: missing step.from ${step.from}`).toBe(true)
          expect(nodeIds.has(step.to), `${arch.id}/${sc.id}: missing step.to ${step.to}`).toBe(true)
        }
      }

      expect(arch.codeExamples.length).toBeGreaterThanOrEqual(2)
      expect(arch.antiPatterns.length).toBeGreaterThanOrEqual(2)
      expect(arch.quizzes.length).toBeGreaterThanOrEqual(1)
    }
  })

  it('has valid comparison presets and quiz pools', () => {
    for (const preset of COMPARISON_PRESETS) {
      expect(preset.archIds.length).toBeGreaterThanOrEqual(2)
      for (const id of preset.archIds) {
        expect(ARCHITECTURES_BY_ID[id]).toBeDefined()
      }
    }

    expect(ALL_QUIZZES.length).toBeGreaterThanOrEqual(20)
    for (const q of ALL_QUIZZES) {
      expect(ARCHITECTURES_BY_ID[q.archId]).toBeDefined()
      expect(q.correctIndex).toBeGreaterThanOrEqual(0)
      expect(q.correctIndex).toBeLessThan(q.options.length)
    }
  })

  it('computes accurate multi-layer recommendations in Decision Wizard', () => {
    const enterpriseGrpc = computeWizardRecommendation({
      'team-size': 'enterprise',
      'traffic-pattern': 'massive-async',
      'api-consumers': 'internal-speed',
      'ui-complexity': 'complex-state',
      'domain-longevity': 'critical-domain',
    })
    expect(enterpriseGrpc.apiArchId).toBe('grpc')
    expect(['microservices', 'event-driven']).toContain(enterpriseGrpc.systemArchId)
    expect(['clean', 'mvi']).toContain(enterpriseGrpc.uiArchId)

    const web3Solo = computeWizardRecommendation({
      'team-size': 'solo',
      'traffic-pattern': 'bursty',
      'api-consumers': 'tooling-web3',
      'ui-complexity': 'modern-reactive',
      'domain-longevity': 'fast-iterate',
    })
    expect(web3Solo.apiArchId).toBe('json-rpc')
    expect(web3Solo.systemArchId).toBe('serverless')
    expect(web3Solo.uiArchId).toBe('mvvm')
  })
})

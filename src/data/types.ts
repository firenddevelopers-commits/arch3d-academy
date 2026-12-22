export type ArchitectureLayer = 'ui' | 'api' | 'system'

export type LearningDepth = 'beginner' | 'university' | 'advanced'

export type ThemeMode = 'light' | 'dark'

export type NodeShape =
  | 'client'
  | 'ui'
  | 'logic'
  | 'service'
  | 'database'
  | 'gateway'
  | 'broker'
  | 'function'
  | 'ring'

export type PacketVisual = 'json' | 'binary' | 'state' | 'event' | 'stream' | 'error'

export interface Node3DDef {
  id: string
  label: string
  labelAr: string
  shape: NodeShape
  position: [number, number, number]
  color: string
  scale?: number
  ringRadius?: number
  role: string
  responsibilities: string[]
}

export interface Edge3DDef {
  id: string
  from: string
  to: string
  label?: string
  bidirectional?: boolean
  dashed?: boolean
  color?: string
  curveHeight?: number
}

export interface WirePayload {
  format: string
  protocol: string
  sizeBytes: number
  latencyMs: number
  headers?: Record<string, string>
  content: string
  binaryHex?: string
  comparison?: { label: string; bytes: number; color: string }[]
}

export interface SimulationStep {
  id: string
  from: string
  to: string
  title: string
  description: string
  packetLabel: string
  packetVisual: PacketVisual
  durationMs: number
  isError?: boolean
  payload: WirePayload
}

export interface ScenarioDef {
  id: string
  label: string
  kind: 'happy' | 'error' | 'advanced'
  summary: string
  steps: SimulationStep[]
}

export interface CodeExample {
  lang: string
  filename: string
  summary: string
  code: string
}

export interface AnatomyPart {
  name: string
  nameAr: string
  description: string
}

export type QuizDifficulty = 'easy' | 'medium' | 'hard' | 'expert'

export type QuizCategory = 'concept' | 'trace' | 'code' | 'scenario'

export interface QuizCodeSnippet {
  lang: string
  code: string
}

export interface QuizQuestion {
  id: string
  archId: string
  difficulty?: QuizDifficulty
  category?: QuizCategory
  question: string
  codeSnippet?: QuizCodeSnippet
  hint?: string
  options: string[]
  correctIndex: number
  /** Explanation tailored specifically for every single option index (0..3) */
  optionExplanations?: string[]
  explanation: string
}

export interface MiniAppConfig {
  appTitle: string
  idlePrompt: string
  happyButtonLabel: string
  errorButtonLabel: string
  advancedButtonLabel: string
  inFlightText: string
  happyResultTitle: string
  happyResultDetail: string
  errorResultTitle: string
  errorResultDetail: string
  advancedResultTitle: string
  advancedResultDetail: string
}

export interface PedagogyDef {
  analogyTitle: string
  analogyShort: string
  analogyStory: string
  problemBefore: string
  oneLineTakeaway: string
  commonMisconceptions: { myth: string; reality: string }[]
  miniApp: MiniAppConfig
}

export interface BenchmarkProfile {
  avgLatencyMs: number
  payloadBytes: number
  roundTrips: number
  couplingLabel: string
  scalabilityLabel: string
  learningCurve: string
  bestFor: string
}

export interface ArchitectureDef {
  id: string
  name: string
  fullName: string
  nameAr: string
  layer: ArchitectureLayer
  tagline: string
  overview: string
  howItWorks: string[]
  anatomy: AnatomyPart[]
  nodes: Node3DDef[]
  edges: Edge3DDef[]
  cameraPreset?: [number, number, number]
  scenarios: ScenarioDef[]
  codeExamples: CodeExample[]
  pros: string[]
  cons: string[]
  antiPatterns: { title: string; detail: string }[]
  whenToUse: string[]
  whenToAvoid: string[]
  realWorldCompanies: { name: string; usage: string }[]
  benchmark: BenchmarkProfile
  quizzes: QuizQuestion[]
}

export interface ComparisonPreset {
  id: string
  title: string
  subtitle: string
  archIds: string[]
  focusMetric: string
  takeaway: string
}

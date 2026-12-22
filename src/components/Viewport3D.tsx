import { CheckCircle2, RotateCcw } from 'lucide-react'
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import type { ArchitectureDef, SimulationStep, ThemeMode } from '../data/types'
import { ArchSceneEngine, type CameraPresetMode } from '../engine/ArchSceneEngine'

export interface Viewport3DHandle {
  setCameraPreset: (mode: CameraPresetMode) => void
}

interface Viewport3DProps {
  architecture: ArchitectureDef
  activeStep: SimulationStep | null
  activeStepIndex: number
  priorSteps?: SimulationStep[]
  isPlaying: boolean
  speed: number
  theme?: ThemeMode
  journeyCompleted?: boolean
  selectedNodeId: string | null
  compact?: boolean
  onSelectNode?: (nodeId: string | null) => void
  onPacketClick?: () => void
  onStepComplete?: (completedIndex: number) => void
  onReplayJourney?: () => void
}

export const Viewport3D = forwardRef<Viewport3DHandle, Viewport3DProps>(function Viewport3D(
  {
    architecture,
    activeStep,
    activeStepIndex,
    priorSteps = [],
    isPlaying,
    speed,
    theme = 'light',
    journeyCompleted = false,
    selectedNodeId,
    compact = false,
    onSelectNode,
    onPacketClick,
    onStepComplete,
    onReplayJourney,
  },
  ref
) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const engineRef = useRef<ArchSceneEngine | null>(null)
  const callbacksRef = useRef({ onSelectNode, onPacketClick, onStepComplete })
  callbacksRef.current = { onSelectNode, onPacketClick, onStepComplete }

  useImperativeHandle(ref, () => ({
    setCameraPreset(mode: CameraPresetMode) {
      engineRef.current?.setCameraPreset(mode)
    },
  }))

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const engine = new ArchSceneEngine(
      el,
      {
        onSelectNode: (id) => callbacksRef.current.onSelectNode?.(id),
        onPacketClick: () => callbacksRef.current.onPacketClick?.(),
        onStepComplete: (idx) => callbacksRef.current.onStepComplete?.(idx),
      },
      theme
    )
    engineRef.current = engine

    return () => {
      engine.dispose()
      engineRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    engineRef.current?.setTheme(theme)
  }, [theme])

  useEffect(() => {
    engineRef.current?.loadArchitecture(architecture)
  }, [architecture])

  useEffect(() => {
    engineRef.current?.setStep(activeStep, activeStepIndex, priorSteps)
  }, [activeStep, activeStepIndex, priorSteps])

  useEffect(() => {
    engineRef.current?.setPlayback(isPlaying, speed)
  }, [isPlaying, speed])

  useEffect(() => {
    engineRef.current?.selectNode(selectedNodeId)
  }, [selectedNodeId])

  return (
    <div
      ref={containerRef}
      className={`viewport-container ${compact ? 'compact' : ''}`}
      data-testid={`viewport-3d-${architecture.id}`}
    >
      <div className="viewport-hud-top">
        <span className="hud-badge">
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: activeStep?.isError ? 'var(--status-danger)' : 'var(--status-success)',
              display: 'inline-block',
            }}
          />
          <span dir="ltr" className="mono">
            {activeStep ? activeStep.packetLabel : architecture.name}
          </span>
        </span>
        <span className="hud-badge mono">3D Studio</span>
      </div>

      {journeyCompleted && !compact && (
        <div className="viewport-complete-banner">
          <CheckCircle2 size={16} />
          <span>اكتملت الرحلة بالكامل (ذهاباً وإياباً)</span>
          {onReplayJourney && (
            <button
              type="button"
              className="btn btn-sm"
              style={{ padding: '2px 8px', fontSize: '0.73rem' }}
              onClick={onReplayJourney}
            >
              <RotateCcw size={12} />
              <span>أعد الرحلة</span>
            </button>
          )}
        </div>
      )}

      {!compact && (
        <div className="viewport-hint">
          اسحب للتدوير · عجلة الماوس للتكبير · انقر على أي عقدة أو حزمة لفحصها
        </div>
      )}
    </div>
  )
})

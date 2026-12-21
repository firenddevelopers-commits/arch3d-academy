import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react'
import type { ArchitectureDef, SimulationStep } from '../data/types'
import { ArchSceneEngine, type CameraPresetMode } from '../engine/ArchSceneEngine'

export interface Viewport3DHandle {
  setCameraPreset: (mode: CameraPresetMode) => void
}

interface Viewport3DProps {
  architecture: ArchitectureDef
  activeStep: SimulationStep | null
  activeStepIndex: number
  isPlaying: boolean
  speed: number
  selectedNodeId: string | null
  compact?: boolean
  onSelectNode?: (nodeId: string | null) => void
  onPacketClick?: () => void
  onStepComplete?: (completedIndex: number) => void
}

export const Viewport3D = forwardRef<Viewport3DHandle, Viewport3DProps>(function Viewport3D(
  {
    architecture,
    activeStep,
    activeStepIndex,
    isPlaying,
    speed,
    selectedNodeId,
    compact = false,
    onSelectNode,
    onPacketClick,
    onStepComplete,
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

    const engine = new ArchSceneEngine(el, {
      onSelectNode: (id) => callbacksRef.current.onSelectNode?.(id),
      onPacketClick: () => callbacksRef.current.onPacketClick?.(),
      onStepComplete: (idx) => callbacksRef.current.onStepComplete?.(idx),
    })
    engineRef.current = engine

    return () => {
      engine.dispose()
      engineRef.current = null
    }
  }, [])

  useEffect(() => {
    engineRef.current?.loadArchitecture(architecture)
  }, [architecture])

  useEffect(() => {
    engineRef.current?.setStep(activeStep, activeStepIndex)
  }, [activeStep, activeStepIndex])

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
              background: activeStep?.isError ? '#f43f5e' : '#10b981',
              display: 'inline-block',
            }}
          />
          <span dir="ltr" className="mono">
            {activeStep ? activeStep.packetLabel : architecture.name}
          </span>
        </span>
        <span className="hud-badge mono">WebGL 3D</span>
      </div>
      {!compact && (
        <div className="viewport-hint">
          اسحب للتدوير · عجلة الماوس للتكبير · انقر على أي عقدة أو حزمة لفحصها
        </div>
      )}
    </div>
  )
})

import { AlertTriangle, CheckCircle2, Loader2, Play, Sparkles } from 'lucide-react'
import type { MiniAppConfig } from '../data/types'

interface InteractiveMiniAppProps {
  config: MiniAppConfig
  activeScenarioKind: 'happy' | 'error' | 'advanced'
  isInFlight: boolean
  isCompleted: boolean
  stepNumber: number
  totalSteps: number
  onTriggerScenario: (index: number) => void
}

export function InteractiveMiniApp({
  config,
  activeScenarioKind,
  isInFlight,
  isCompleted,
  stepNumber,
  totalSteps,
  onTriggerScenario,
}: InteractiveMiniAppProps) {
  const resultTitle =
    activeScenarioKind === 'error'
      ? config.errorResultTitle
      : activeScenarioKind === 'advanced'
        ? config.advancedResultTitle
        : config.happyResultTitle

  const resultDetail =
    activeScenarioKind === 'error'
      ? config.errorResultDetail
      : activeScenarioKind === 'advanced'
        ? config.advancedResultDetail
        : config.happyResultDetail

  const resultColor =
    activeScenarioKind === 'error'
      ? 'var(--status-danger)'
      : activeScenarioKind === 'advanced'
        ? 'var(--status-warning)'
        : 'var(--status-success)'

  return (
    <section className="mini-app-panel" aria-label="معمل جرّب بنفسك التفاعلي">
      <div className="mini-app-chrome">
        <span>جرّب بنفسك: {config.appTitle}</span>
        <div className="window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="mini-app-body">
        <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
          {config.idlePrompt}
        </p>

        {/* Simulated Mini App Live Screen */}
        <div
          className="mini-app-screen"
          style={
            isCompleted
              ? {
                  borderColor: resultColor,
                  background:
                    activeScenarioKind === 'error'
                      ? 'var(--status-danger-soft)'
                      : activeScenarioKind === 'advanced'
                        ? 'var(--status-warning-soft)'
                        : 'var(--status-success-soft)',
                }
              : undefined
          }
        >
          {isCompleted ? (
            <>
              <div className="mini-app-status" style={{ color: resultColor }}>
                {activeScenarioKind === 'error' ? (
                  <AlertTriangle size={15} />
                ) : (
                  <CheckCircle2 size={15} />
                )}
                <span>{resultTitle}</span>
              </div>
              <div style={{ fontSize: '0.83rem', color: 'var(--text-primary)', lineHeight: 1.65 }}>
                {resultDetail}
              </div>
            </>
          ) : isInFlight ? (
            <>
              <div className="mini-app-status" style={{ color: 'var(--accent-primary)' }}>
                <Loader2 size={15} />
                <span>
                  {config.inFlightText} (محطة {stepNumber} من {totalSteps})
                </span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                راقب الحزمة في المشهد ثلاثي الأبعاد حتى تعود النتيجة لهذه الشاشة...
              </div>
            </>
          ) : (
            <div style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>
              الشاشة جاهزة. اضغط أحد الأزرار بالأسفل لإطلاق رحلة حقيقية ذهاباً وإياباً!
            </div>
          )}
        </div>

        {/* Trigger Buttons */}
        <div className="mini-app-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onTriggerScenario(0)}
            id="mini-app-happy-btn"
          >
            <Play size={13} />
            <span>{config.happyButtonLabel}</span>
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => onTriggerScenario(1)}
            id="mini-app-error-btn"
          >
            <AlertTriangle size={13} color="var(--status-danger)" />
            <span>{config.errorButtonLabel}</span>
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => onTriggerScenario(2)}
            id="mini-app-advanced-btn"
          >
            <Sparkles size={13} color="var(--status-warning)" />
            <span>{config.advancedButtonLabel}</span>
          </button>
        </div>
      </div>
    </section>
  )
}

import { ExternalLink, Pause, Play, Plus, RotateCcw, Trash2, Zap } from 'lucide-react'
import { useCallback, useState } from 'react'
import { ALL_ARCHITECTURES, ARCHITECTURES_BY_ID, LAYER_META } from '../data'
import { COMPARISON_PRESETS } from '../data/comparisons'
import type { ThemeMode } from '../data/types'
import { Viewport3D } from './Viewport3D'

interface ComparisonArena3DProps {
  initialArchIds?: string[]
  theme?: ThemeMode
  onOpenLesson: (archId: string) => void
}

export function ComparisonArena3D({
  initialArchIds,
  theme = 'light',
  onOpenLesson,
}: ComparisonArena3DProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(
    initialArchIds && initialArchIds.length >= 2 ? initialArchIds.slice(0, 3) : ['rest', 'grpc', 'json-rpc']
  )
  const [activePresetId, setActivePresetId] = useState<string | null>(
    initialArchIds ? null : 'api-race'
  )
  const [isPlaying, setIsPlaying] = useState(true)
  const [speed, setSpeed] = useState(1)
  const [stepIndices, setStepIndices] = useState<Record<string, number>>({})

  const activePreset = COMPARISON_PRESETS.find((p) => p.id === activePresetId) ?? null
  const architectures = selectedIds
    .map((id) => ARCHITECTURES_BY_ID[id])
    .filter((a): a is NonNullable<typeof a> => Boolean(a))

  const applyPreset = (presetId: string) => {
    const preset = COMPARISON_PRESETS.find((p) => p.id === presetId)
    if (!preset) return
    setActivePresetId(presetId)
    setSelectedIds(preset.archIds)
    setStepIndices({})
    setIsPlaying(true)
  }

  const updateSlot = (slotIdx: number, newId: string) => {
    setActivePresetId(null)
    setSelectedIds((prev) => prev.map((id, i) => (i === slotIdx ? newId : id)))
    setStepIndices((prev) => ({ ...prev, [newId]: 0 }))
  }

  const addThirdSlot = () => {
    if (selectedIds.length >= 3) return
    const nextCandidate =
      ALL_ARCHITECTURES.find((a) => !selectedIds.includes(a.id))?.id ?? 'graphql'
    setActivePresetId(null)
    setSelectedIds((prev) => [...prev, nextCandidate])
  }

  const removeSlot = (slotIdx: number) => {
    if (selectedIds.length <= 2) return
    setActivePresetId(null)
    setSelectedIds((prev) => prev.filter((_, i) => i !== slotIdx))
  }

  const handleStepComplete = useCallback((archId: string, completedIdx: number, totalSteps: number) => {
    if (totalSteps <= 0) return
    setStepIndices((prev) => ({
      ...prev,
      [archId]: (completedIdx + 1) % totalSteps,
    }))
  }, [])

  const resetRace = () => {
    setStepIndices({})
    setIsPlaying(true)
  }

  return (
    <section aria-label="ساحة المقارنة ثلاثية الأبعاد">
      <div className="arena-header">
        <div>
          <h1 className="lesson-title" style={{ marginBottom: 6 }}>
            ساحة المقارنة ثلاثية الأبعاد (3D Comparison Arena)
          </h1>
          <p className="lesson-summary" style={{ marginTop: 0 }}>
            شغّل معماريتين أو ثلاث معماريات معاً في الزمن الحقيقي، وقارن حركة الحزم في الـ 3D،
            وحجم البيانات المنقولة بالبايت، وزمن الاستجابة، ودرجة الاقتران جنباً إلى جنب.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setIsPlaying((p) => !p)}
            id="arena-play-toggle"
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
            <span>{isPlaying ? 'إيقاف السباق' : 'ابدأ السباق المتزامن'}</span>
          </button>
          <button type="button" className="btn" onClick={resetRace}>
            <RotateCcw size={15} />
            <span>إعادة من الصفر</span>
          </button>
        </div>
      </div>

      {/* Preset Comparison Pills */}
      <div className="arena-presets">
        {COMPARISON_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className={`scenario-btn ${activePresetId === preset.id ? 'active' : ''}`}
            onClick={() => applyPreset(preset.id)}
          >
            <Zap size={13} />
            <span>{preset.title}</span>
          </button>
        ))}
      </div>

      {/* Custom Architecture Selectors */}
      <div className="arena-controls-bar">
        <div className="arena-selectors">
          {selectedIds.map((archId, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <select
                className="arch-select"
                value={archId}
                onChange={(e) => updateSlot(idx, e.target.value)}
                aria-label={`اختيار المعمارية رقم ${idx + 1}`}
              >
                {ALL_ARCHITECTURES.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} — {a.nameAr}
                  </option>
                ))}
              </select>
              {selectedIds.length > 2 && (
                <button
                  type="button"
                  className="btn btn-icon btn-sm"
                  onClick={() => removeSlot(idx)}
                  title="إزالة هذه الخانة"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          ))}

          {selectedIds.length < 3 && (
            <button type="button" className="btn btn-sm" onClick={addThirdSlot}>
              <Plus size={14} />
              <span>إضافة معمارية ثالثة</span>
            </button>
          )}
        </div>

        <div className="speed-control">
          <span>سرعة المحاكاة:</span>
          {[0.5, 1, 1.8].map((s) => (
            <button
              key={s}
              type="button"
              className={`speed-pill ${speed === s ? 'active' : ''}`}
              onClick={() => setSpeed(s)}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      {activePreset && (
        <div className="info-block" style={{ marginBottom: 18 }}>
          <strong style={{ color: 'var(--accent-primary)', display: 'block', marginBottom: 4 }}>
            خلاصة المقارنة: {activePreset.focusMetric}
          </strong>
          <p>{activePreset.takeaway}</p>
        </div>
      )}

      {/* Side-by-side 3D Viewports */}
      <div className={`arena-viewports-grid cols-${architectures.length}`}>
        {architectures.map((arch, idx) => {
          const steps = arch.scenarios[0]?.steps ?? []
          const curStepIdx = (stepIndices[arch.id] ?? 0) % Math.max(1, steps.length)
          const curStep = steps[curStepIdx] ?? null
          const layerInfo = LAYER_META[arch.layer]

          return (
            <div key={`${arch.id}-${idx}`} className="arena-card">
              <div className="arena-card-head">
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <strong style={{ fontSize: '1.02rem' }}>{arch.name}</strong>
                    <span className={`tag-chip layer-${arch.layer}`} style={{ fontSize: '0.68rem' }}>
                      {layerInfo.title}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: '0.76rem',
                      color: 'var(--text-muted)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                    title={curStep ? curStep.title : arch.nameAr}
                  >
                    {curStep ? curStep.title : arch.nameAr}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onOpenLesson(arch.id)}
                  title="افتح الدرس الكامل"
                >
                  <ExternalLink size={13} />
                  <span>التفاصيل</span>
                </button>
              </div>

              <Viewport3D
                architecture={arch}
                activeStep={curStep}
                activeStepIndex={curStepIdx}
                priorSteps={steps.slice(0, curStepIdx)}
                isPlaying={isPlaying}
                speed={speed}
                theme={theme}
                selectedNodeId={null}
                compact
                onStepComplete={(doneIdx) => handleStepComplete(arch.id, doneIdx, steps.length)}
              />

              <div className="arena-telemetry-bar">
                <div className="metric-tile">
                  <span className="metric-label">متوسط الزمن</span>
                  <span className="metric-value" style={{ color: 'var(--status-success)' }}>
                    {arch.benchmark.avgLatencyMs} ms
                  </span>
                </div>
                <div className="metric-tile">
                  <span className="metric-label">حجم الحزمة</span>
                  <span className="metric-value" style={{ color: 'var(--accent-primary)' }}>
                    {arch.benchmark.payloadBytes} B
                  </span>
                </div>
                <div className="metric-tile">
                  <span className="metric-label">الجولات (RTT)</span>
                  <span className="metric-value" style={{ color: 'var(--status-warning)' }}>
                    {arch.benchmark.roundTrips}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Detailed Engineering Comparison Table */}
      <div className="comparison-table-wrap">
        <table className="comparison-table">
          <thead>
            <tr>
              <th>معيار المقارنة الهندسية</th>
              {architectures.map((a, i) => (
                <th key={`${a.id}-h-${i}`}>
                  {a.name} <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>({a.nameAr})</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>متوسط زمن الاستجابة</strong></td>
              {architectures.map((a, i) => (
                <td key={`${a.id}-lat-${i}`} className="mono">{a.benchmark.avgLatencyMs} ms</td>
              ))}
            </tr>
            <tr>
              <td><strong>حجم الحزمة النموذجي</strong></td>
              {architectures.map((a, i) => (
                <td key={`${a.id}-bytes-${i}`} className="mono">{a.benchmark.payloadBytes} Bytes</td>
              ))}
            </tr>
            <tr>
              <td><strong>الاقتران (Coupling)</strong></td>
              {architectures.map((a, i) => (
                <td key={`${a.id}-coup-${i}`}>{a.benchmark.couplingLabel}</td>
              ))}
            </tr>
            <tr>
              <td><strong>قابلية التوسع</strong></td>
              {architectures.map((a, i) => (
                <td key={`${a.id}-scale-${i}`}>{a.benchmark.scalabilityLabel}</td>
              ))}
            </tr>
            <tr>
              <td><strong>منحنى التعلم</strong></td>
              {architectures.map((a, i) => (
                <td key={`${a.id}-learn-${i}`}>{a.benchmark.learningCurve}</td>
              ))}
            </tr>
            <tr>
              <td><strong>أفضل استخدام مثالي</strong></td>
              {architectures.map((a, i) => (
                <td key={`${a.id}-best-${i}`}>{a.benchmark.bestFor}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  )
}

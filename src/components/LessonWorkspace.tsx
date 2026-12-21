import {
  AlertTriangle,
  BookOpen,
  Building2,
  Camera,
  CheckCircle2,
  Code2,
  GitCompare,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  SkipBack,
  SkipForward,
  Sparkles,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { LAYER_META } from '../data'
import type { ArchitectureDef } from '../data/types'
import { CodeWorkbench } from './CodeWorkbench'
import { PayloadInspector } from './PayloadInspector'
import { Viewport3D, type Viewport3DHandle } from './Viewport3D'

interface LessonWorkspaceProps {
  architecture: ArchitectureDef
  isMastered: boolean
  solvedQuizIds: string[]
  onToggleMastered: (archId: string) => void
  onRecordQuizSolved: (quizId: string, archId: string) => void
  onScenarioTested: () => void
  onOpenComparison: (archId: string) => void
}

type DeepTab = 'mechanics' | 'code' | 'tradeoffs' | 'quiz'

export function LessonWorkspace({
  architecture,
  isMastered,
  solvedQuizIds,
  onToggleMastered,
  onRecordQuizSolved,
  onScenarioTested,
  onOpenComparison,
}: LessonWorkspaceProps) {
  const viewportRef = useRef<Viewport3DHandle | null>(null)
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [stepIdx, setStepIdx] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [speed, setSpeed] = useState(1)
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const [inspectorFlash, setInspectorFlash] = useState(false)
  const [deepTab, setDeepTab] = useState<DeepTab>('mechanics')
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null)

  // Reset local workspace state cleanly whenever architecture changes
  useEffect(() => {
    setScenarioIdx(0)
    setStepIdx(0)
    setIsPlaying(true)
    setSelectedNodeId(null)
    setQuizAnswer(null)
  }, [architecture.id])

  const activeScenario = architecture.scenarios[scenarioIdx] ?? architecture.scenarios[0]
  const steps = activeScenario?.steps ?? []
  const activeStep = steps[stepIdx] ?? steps[0] ?? null
  const selectedNode = architecture.nodes.find((n) => n.id === selectedNodeId) ?? null
  const layerInfo = LAYER_META[architecture.layer]

  const handleSelectScenario = (idx: number) => {
    setScenarioIdx(idx)
    setStepIdx(0)
    setIsPlaying(true)
    onScenarioTested()
  }

  const handleStepComplete = useCallback(
    (completedIndex: number) => {
      if (steps.length === 0) return
      setStepIdx((completedIndex + 1) % steps.length)
    },
    [steps.length]
  )

  const handlePacketClick = useCallback(() => {
    setIsPlaying(false)
    setInspectorFlash(true)
    setTimeout(() => setInspectorFlash(false), 1200)
  }, [])

  const quickQuiz = architecture.quizzes[0]

  return (
    <article>
      {/* Header */}
      <header className="lesson-header">
        <div>
          <div className="lesson-meta-row">
            <span className={`tag-chip layer-${architecture.layer}`}>{layerInfo.title}</span>
            <span className="tag-chip mono">{architecture.benchmark.avgLatencyMs}ms avg</span>
            <span className="tag-chip mono">{architecture.benchmark.payloadBytes}B wire</span>
          </div>
          <h1 className="lesson-title">
            <span>{architecture.name}</span>
            <span className="lesson-title-en">{architecture.fullName}</span>
          </h1>
          <p className="lesson-summary">
            <strong>{architecture.nameAr}:</strong> {architecture.tagline}
          </p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn"
            onClick={() => onOpenComparison(architecture.id)}
          >
            <GitCompare size={16} />
            <span>قارن في ساحة الـ 3D</span>
          </button>
          <button
            type="button"
            className={`btn ${isMastered ? 'btn-success' : 'btn-primary'}`}
            onClick={() => onToggleMastered(architecture.id)}
          >
            <CheckCircle2 size={16} />
            <span>{isMastered ? 'تم الإتقان' : 'تحديد كمُتقَن'}</span>
          </button>
        </div>
      </header>

      {/* Main 3D Stage + Live Wire Inspector */}
      <section className="stage-grid" aria-label="المحاكاة ثلاثية الأبعاد وفاحص الحزم">
        <div className="stage-panel">
          <div className="stage-toolbar">
            <div className="scenario-pills" role="group" aria-label="سيناريوهات المحاكاة">
              {architecture.scenarios.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  className={`scenario-btn kind-${sc.kind} ${idx === scenarioIdx ? 'active' : ''}`}
                  onClick={() => handleSelectScenario(idx)}
                >
                  {sc.kind === 'error' ? (
                    <AlertTriangle size={13} />
                  ) : sc.kind === 'advanced' ? (
                    <Sparkles size={13} />
                  ) : (
                    <Play size={13} />
                  )}
                  <span>{sc.label}</span>
                </button>
              ))}
            </div>

            <div className="camera-controls">
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => viewportRef.current?.setCameraPreset('default')}
                title="منظور افتراضي"
              >
                <Camera size={13} />
                <span>منظور</span>
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => viewportRef.current?.setCameraPreset('top')}
                title="منظور علوي"
              >
                علوي
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => viewportRef.current?.setCameraPreset('side')}
                title="زاوية جانبية"
              >
                جانبي
              </button>
            </div>
          </div>

          <Viewport3D
            ref={viewportRef}
            architecture={architecture}
            activeStep={activeStep}
            activeStepIndex={stepIdx}
            isPlaying={isPlaying}
            speed={speed}
            selectedNodeId={selectedNodeId}
            onSelectNode={setSelectedNodeId}
            onPacketClick={handlePacketClick}
            onStepComplete={handleStepComplete}
          />

          <div className="playback-bar">
            <div className="playback-controls-row">
              <div className="playback-buttons">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setIsPlaying((p) => !p)}
                  id="sim-play-toggle"
                >
                  {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                  <span>{isPlaying ? 'إيقاف مؤقت' : 'تشغيل المحاكاة'}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => {
                    setIsPlaying(false)
                    setStepIdx((prev) => (prev - 1 + steps.length) % steps.length)
                  }}
                  title="الخطوة السابقة"
                >
                  <SkipForward size={14} />
                  <span>السابقة</span>
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => {
                    setIsPlaying(false)
                    setStepIdx((prev) => (prev + 1) % steps.length)
                  }}
                  title="الخطوة التالية"
                >
                  <span>التالية</span>
                  <SkipBack size={14} />
                </button>
                <button
                  type="button"
                  className="btn btn-icon btn-sm"
                  onClick={() => {
                    setStepIdx(0)
                    setIsPlaying(true)
                  }}
                  title="إعادة السيناريو"
                >
                  <RotateCcw size={14} />
                </button>
              </div>

              <div className="speed-control">
                <span>السرعة:</span>
                {[0.5, 1, 1.8].map((val) => (
                  <button
                    key={val}
                    type="button"
                    className={`speed-pill ${speed === val ? 'active' : ''}`}
                    onClick={() => setSpeed(val)}
                  >
                    {val}x
                  </button>
                ))}
              </div>
            </div>

            {/* Step progress timeline */}
            <div className="step-timeline" aria-label="الخط الزمني للخطوات">
              {steps.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  className={`step-dot-btn ${s.isError ? 'error-step' : ''} ${
                    idx === stepIdx ? 'active' : idx < stepIdx ? 'completed' : ''
                  }`}
                  onClick={() => {
                    setIsPlaying(false)
                    setStepIdx(idx)
                  }}
                  title={s.title}
                />
              ))}
            </div>

            {activeStep && (
              <div className="step-narration-box">
                <div className="step-narration-text">
                  <strong>{activeStep.title}</strong>
                  <div className="step-narration-sub">{activeStep.description}</div>
                </div>
                <span className="step-counter">
                  {stepIdx + 1} / {steps.length}
                </span>
              </div>
            )}
          </div>
        </div>

        <PayloadInspector
          architecture={architecture}
          activeStep={activeStep}
          selectedNode={selectedNode}
          highlighted={inspectorFlash}
          onClearNode={() => setSelectedNodeId(null)}
          onSelectNode={setSelectedNodeId}
        />
      </section>

      {/* Deep Dive Educational Tabs */}
      <section className="deep-dive-card" aria-label="التفاصيل الهندسية المعمّقة">
        <div className="sub-tabs-bar" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={deepTab === 'mechanics'}
            className={`sub-tab-btn ${deepTab === 'mechanics' ? 'active' : ''}`}
            onClick={() => setDeepTab('mechanics')}
          >
            <BookOpen size={15} />
            <span>آلية العمل والتشريح</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={deepTab === 'code'}
            className={`sub-tab-btn ${deepTab === 'code' ? 'active' : ''}`}
            onClick={() => setDeepTab('code')}
          >
            <Code2 size={15} />
            <span>أمثلة الكود الحقيقية ({architecture.codeExamples.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={deepTab === 'tradeoffs'}
            className={`sub-tab-btn ${deepTab === 'tradeoffs' ? 'active' : ''}`}
            onClick={() => setDeepTab('tradeoffs')}
          >
            <ShieldAlert size={15} />
            <span>المميزات والعيوب والأخطاء الشائعة</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={deepTab === 'quiz'}
            className={`sub-tab-btn ${deepTab === 'quiz' ? 'active' : ''}`}
            onClick={() => setDeepTab('quiz')}
          >
            <HelpCircle size={15} />
            <span>اختبار الفهم السريع</span>
          </button>
        </div>

        <div className="deep-dive-body" role="tabpanel">
          {deepTab === 'mechanics' && (
            <div>
              <p style={{ marginTop: 0, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                {architecture.overview}
              </p>

              <div className="info-block" style={{ marginTop: 14 }}>
                <h3>كيف تعمل خطوة بخطوة؟</h3>
                <ol className="clean-list">
                  {architecture.howItWorks.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="anatomy-grid">
                {architecture.anatomy.map((part) => (
                  <div key={part.name} className="info-block">
                    <h4>
                      <span className="mono" style={{ color: 'var(--accent-primary)' }}>
                        {part.name}
                      </span>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                        — {part.nameAr}
                      </span>
                    </h4>
                    <p>{part.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {deepTab === 'code' && <CodeWorkbench examples={architecture.codeExamples} />}

          {deepTab === 'tradeoffs' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="two-col-grid">
                <div className="info-block">
                  <h3 style={{ color: 'var(--status-success)' }}>نقاط القوة والمميزات</h3>
                  <ul className="clean-list">
                    {architecture.pros.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
                <div className="info-block">
                  <h3 style={{ color: 'var(--status-warning)' }}>التحديات والعيوب</h3>
                  <ul className="clean-list">
                    {architecture.cons.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="info-block">
                <h3 style={{ color: 'var(--status-danger)' }}>
                  <AlertTriangle size={16} />
                  الأخطاء الشائعة في الإنتاج (Anti-Patterns)
                </h3>
                <div className="two-col-grid" style={{ marginTop: 10 }}>
                  {architecture.antiPatterns.map((ap) => (
                    <div
                      key={ap.title}
                      style={{
                        padding: 12,
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--status-danger-soft)',
                        border: '1px solid rgba(244, 63, 94, 0.25)',
                      }}
                    >
                      <strong style={{ display: 'block', marginBottom: 4, fontSize: '0.88rem' }}>
                        {ap.title}
                      </strong>
                      <span style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                        {ap.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="two-col-grid">
                <div className="info-block">
                  <h3>متى تستخدمها؟</h3>
                  <ul className="clean-list">
                    {architecture.whenToUse.map((w) => (
                      <li key={w}>{w}</li>
                    ))}
                  </ul>
                </div>
                <div className="info-block">
                  <h3>متى تتجنبها؟</h3>
                  <ul className="clean-list">
                    {architecture.whenToAvoid.map((w) => (
                      <li key={w}>{w}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="info-block">
                <h3>
                  <Building2 size={16} color="var(--accent-primary)" />
                  شركات وأنظمة حقيقية تعتمدها
                </h3>
                <div className="anatomy-grid" style={{ marginTop: 10 }}>
                  {architecture.realWorldCompanies.map((c) => (
                    <div key={c.name} className="company-pill">
                      <strong style={{ display: 'block', color: 'var(--accent-primary)' }}>
                        {c.name}
                      </strong>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        {c.usage}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {deepTab === 'quiz' && quickQuiz && (
            <div style={{ maxWidth: 740 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h3 style={{ margin: 0 }}>{quickQuiz.question}</h3>
                {solvedQuizIds.includes(quickQuiz.id) && (
                  <span className="tag-chip" style={{ color: 'var(--status-success)' }}>
                    تم حله بنجاح
                  </span>
                )}
              </div>

              <div className="options-grid" style={{ gridTemplateColumns: '1fr' }}>
                {quickQuiz.options.map((opt, idx) => {
                  const answered = quizAnswer !== null
                  const isSelected = quizAnswer === idx
                  const isCorrect = idx === quickQuiz.correctIndex
                  let cls = 'choice-card'
                  if (answered && isCorrect) cls += ' correct'
                  else if (answered && isSelected && !isCorrect) cls += ' incorrect'

                  return (
                    <button
                      key={opt}
                      type="button"
                      className={cls}
                      onClick={() => {
                        setQuizAnswer(idx)
                        if (idx === quickQuiz.correctIndex) {
                          onRecordQuizSolved(quickQuiz.id, architecture.id)
                        }
                      }}
                    >
                      <strong>{opt}</strong>
                    </button>
                  )
                })}
              </div>

              {quizAnswer !== null && (
                <div
                  className="info-block"
                  style={{
                    borderColor:
                      quizAnswer === quickQuiz.correctIndex
                        ? 'var(--status-success)'
                        : 'var(--status-danger)',
                  }}
                >
                  <strong>
                    {quizAnswer === quickQuiz.correctIndex
                      ? 'إجابة دقيقة وممتازة! تم تسجيل إتقان هذه المعمارية.'
                      : 'إجابة غير دقيقة — راجع الشرح التالي:'}
                  </strong>
                  <p style={{ marginTop: 6 }}>{quickQuiz.explanation}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </article>
  )
}

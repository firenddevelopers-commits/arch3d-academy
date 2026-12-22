import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  Camera,
  CheckCircle2,
  Code2,
  GitCompare,
  HelpCircle,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  SkipBack,
  SkipForward,
  Sparkles,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ALL_ARCHITECTURES, LAYER_META } from '../data'
import { PEDAGOGY_BY_ARCH_ID } from '../data/pedagogyContent'
import { DIFFICULTY_META, DIFFICULTY_ORDER, getQuizzesForArch } from '../data/quizzes'
import type { ArchitectureDef, LearningDepth, QuizDifficulty, ThemeMode } from '../data/types'
import { CodeWorkbench } from './CodeWorkbench'
import { GlossaryText } from './GlossaryText'
import { InteractiveMiniApp } from './InteractiveMiniApp'
import { PayloadInspector } from './PayloadInspector'
import { QuestionCard } from './QuestionCard'
import { Viewport3D, type Viewport3DHandle } from './Viewport3D'

interface LessonWorkspaceProps {
  architecture: ArchitectureDef
  lessonNumber: number
  depth: LearningDepth
  theme: ThemeMode
  isMastered: boolean
  solvedQuizIds: string[]
  onChangeDepth: (depth: LearningDepth) => void
  onToggleMastered: (archId: string) => void
  onRecordQuizSolved: (quizId: string, archId: string) => void
  onScenarioTested: () => void
  onOpenComparison: (archId: string) => void
  onNavigateLesson: (target: string) => void
}

type DeepTab = 'mechanics' | 'code' | 'tradeoffs' | 'quiz'

export function LessonWorkspace({
  architecture,
  lessonNumber,
  depth,
  theme,
  isMastered,
  solvedQuizIds,
  onChangeDepth,
  onToggleMastered,
  onRecordQuizSolved,
  onScenarioTested,
  onOpenComparison,
  onNavigateLesson,
}: LessonWorkspaceProps) {
  const viewportRef = useRef<Viewport3DHandle | null>(null)
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [stepIdx, setStepIdx] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [guidedPause, setGuidedPause] = useState(false)
  const [journeyCompleted, setJourneyCompleted] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const [inspectorFlash, setInspectorFlash] = useState(false)
  const [deepTab, setDeepTab] = useState<DeepTab>('mechanics')
  const [lessonQuizDiff, setLessonQuizDiff] = useState<QuizDifficulty | 'all'>('all')
  const [activeQuizIdx, setActiveQuizIdx] = useState(0)

  const pedagogy = PEDAGOGY_BY_ARCH_ID[architecture.id]
  const archQuizzes = getQuizzesForArch(architecture.id)
  const visibleArchQuizzes =
    lessonQuizDiff === 'all'
      ? archQuizzes
      : archQuizzes.filter((q) => (q.difficulty ?? 'medium') === lessonQuizDiff)

  useEffect(() => {
    setScenarioIdx(0)
    setStepIdx(0)
    setIsPlaying(true)
    setJourneyCompleted(false)
    setSelectedNodeId(null)
    setActiveQuizIdx(0)
  }, [architecture.id])

  useEffect(() => {
    // Gently highlight matching difficulty tier when user switches depth level
    if (depth === 'beginner') setLessonQuizDiff('easy')
    else if (depth === 'university') setLessonQuizDiff('all')
    else setLessonQuizDiff('hard')
    setActiveQuizIdx(0)
  }, [depth])

  const activeScenario = architecture.scenarios[scenarioIdx] ?? architecture.scenarios[0]
  const steps = activeScenario?.steps ?? []
  const activeStep = steps[stepIdx] ?? steps[0] ?? null
  const priorSteps = steps.slice(0, stepIdx)
  const selectedNode = architecture.nodes.find((n) => n.id === selectedNodeId) ?? null
  const layerInfo = LAYER_META[architecture.layer]

  const archIndex = ALL_ARCHITECTURES.findIndex((a) => a.id === architecture.id)
  const prevTarget = archIndex > 0 ? ALL_ARCHITECTURES[archIndex - 1] : null
  const nextTarget =
    archIndex >= 0 && archIndex < ALL_ARCHITECTURES.length - 1
      ? ALL_ARCHITECTURES[archIndex + 1]
      : null

  const triggerScenario = (idx: number) => {
    setScenarioIdx(idx)
    setStepIdx(0)
    setJourneyCompleted(false)
    setIsPlaying(true)
    onScenarioTested()
  }

  const replayJourney = () => {
    setStepIdx(0)
    setJourneyCompleted(false)
    setIsPlaying(true)
  }

  const handleStepComplete = useCallback(
    (completedIndex: number) => {
      if (steps.length === 0) return
      // Reached the final hop of the round-trip: finish cleanly & update mini-app!
      if (completedIndex >= steps.length - 1) {
        setIsPlaying(false)
        setJourneyCompleted(true)
        return
      }
      if (guidedPause) {
        setIsPlaying(false)
        return
      }
      setStepIdx(completedIndex + 1)
    },
    [steps.length, guidedPause]
  )

  const goToNextStep = () => {
    if (stepIdx < steps.length - 1) {
      setJourneyCompleted(false)
      setStepIdx((prev) => prev + 1)
      setIsPlaying(true)
    } else {
      setJourneyCompleted(true)
      setIsPlaying(false)
    }
  }

  const goToPrevStep = () => {
    setJourneyCompleted(false)
    setStepIdx((prev) => Math.max(0, prev - 1))
    setIsPlaying(false)
  }

  const handlePacketClick = useCallback(() => {
    setIsPlaying(false)
    setInspectorFlash(true)
    setTimeout(() => setInspectorFlash(false), 1200)
  }, [])

  return (
    <article>
      {/* Lesson Header */}
      <header className="lesson-header">
        <div>
          <div className="lesson-meta-row">
            <span className="lesson-num-pill">الدرس {String(lessonNumber).padStart(2, '0')}</span>
            <span className={`tag-chip layer-${architecture.layer}`}>{layerInfo.title}</span>
            {depth !== 'beginner' && (
              <>
                <span className="tag-chip mono">{architecture.benchmark.avgLatencyMs} ms</span>
                <span className="tag-chip mono">{architecture.benchmark.payloadBytes} B</span>
              </>
            )}
          </div>
          <h1 className="lesson-title">
            <span>{architecture.name}</span>
            <span className="lesson-title-en">{architecture.fullName}</span>
          </h1>
          <p className="lesson-summary">
            <strong>{architecture.nameAr}:</strong> <GlossaryText text={architecture.tagline} />
          </p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn"
            onClick={() => onOpenComparison(architecture.id)}
          >
            <GitCompare size={15} />
            <span>قارن في ساحة الـ 3D</span>
          </button>
          <button
            type="button"
            className={`btn ${isMastered ? 'btn-success' : 'btn-primary'}`}
            onClick={() => onToggleMastered(architecture.id)}
          >
            <CheckCircle2 size={15} />
            <span>{isMastered ? 'تم الإتقان' : 'تحديد كمُتقَن'}</span>
          </button>
        </div>
      </header>

      {/* Progressive Learning Depth Switcher */}
      <div className="depth-bar" role="region" aria-label="مستوى عمق الشرح">
        <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
          اختر مستوى الشرح المناسب لك الآن:
        </div>
        <div className="depth-pills">
          <button
            type="button"
            className={`depth-btn ${depth === 'beginner' ? 'active' : ''}`}
            onClick={() => onChangeDepth('beginner')}
            id="depth-beginner"
          >
            1. مبسّط (الفهم من الصفر)
          </button>
          <button
            type="button"
            className={`depth-btn ${depth === 'university' ? 'active' : ''}`}
            onClick={() => onChangeDepth('university')}
            id="depth-university"
          >
            2. جامعي (التشريح والكود)
          </button>
          <button
            type="button"
            className={`depth-btn ${depth === 'advanced' ? 'active' : ''}`}
            onClick={() => onChangeDepth('advanced')}
            id="depth-advanced"
          >
            3. متقدم (Wire / Hex / إنتاج)
          </button>
        </div>
      </div>

      {/* Story-First Analogy + Problem Before Solution */}
      {pedagogy && (
        <>
          <section className="story-grid" aria-label="التشبيه الواقعي والمشكلة قبل الحل">
            <div className="story-card">
              <h2>
                <Lightbulb size={18} color="var(--layer-api)" />
                {pedagogy.analogyTitle}
              </h2>
              <p>
                <GlossaryText text={pedagogy.analogyStory} />
              </p>
            </div>
            <div className="story-card">
              <h2>
                <HelpCircle size={18} color="var(--layer-ui)" />
                ما المشكلة التي جاءت {architecture.name} لتحلّها؟
              </h2>
              <p>
                <GlossaryText text={pedagogy.problemBefore} />
              </p>
            </div>
          </section>

          <div className="golden-rule-banner">
            <strong>الخلاصة في جملة واحدة:</strong>{' '}
            <GlossaryText text={pedagogy.oneLineTakeaway} />
          </div>
        </>
      )}

      {/* Main 3D Stage + Hands-On Mini-App (+ Live Wire Inspector in University/Advanced) */}
      <section className="stage-grid" aria-label="المحاكاة ثلاثية الأبعاد ومعمل جرّب بنفسك">
        <div className="stage-panel">
          <div className="stage-toolbar">
            <div className="scenario-pills" role="group" aria-label="سيناريوهات المحاكاة">
              {architecture.scenarios.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  className={`scenario-btn kind-${sc.kind} ${idx === scenarioIdx ? 'active' : ''}`}
                  onClick={() => triggerScenario(idx)}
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
              >
                علوي
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => viewportRef.current?.setCameraPreset('side')}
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
            priorSteps={priorSteps}
            isPlaying={isPlaying}
            speed={speed}
            theme={theme}
            journeyCompleted={journeyCompleted}
            selectedNodeId={selectedNodeId}
            onSelectNode={setSelectedNodeId}
            onPacketClick={handlePacketClick}
            onStepComplete={handleStepComplete}
            onReplayJourney={replayJourney}
          />

          <div className="playback-bar">
            <div className="playback-controls-row">
              <div className="playback-buttons">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    if (journeyCompleted) {
                      replayJourney()
                    } else {
                      setIsPlaying((p) => !p)
                    }
                  }}
                  id="sim-play-toggle"
                >
                  {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                  <span>
                    {journeyCompleted
                      ? 'أعد الرحلة'
                      : isPlaying
                        ? 'إيقاف مؤقت'
                        : 'متابعة الرحلة'}
                  </span>
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={goToPrevStep}
                  disabled={stepIdx === 0}
                >
                  <SkipForward size={14} />
                  <span>السابقة</span>
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={goToNextStep}
                  disabled={stepIdx >= steps.length - 1 && journeyCompleted}
                >
                  <span>المحطة التالية</span>
                  <SkipBack size={14} />
                </button>
                <button
                  type="button"
                  className="btn btn-icon btn-sm"
                  onClick={replayJourney}
                  title="إعادة من المحطة الأولى"
                >
                  <RotateCcw size={14} />
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <label className="guided-toggle">
                  <input
                    type="checkbox"
                    checked={guidedPause}
                    onChange={(e) => setGuidedPause(e.target.checked)}
                  />
                  <span>توقف عند كل محطة للقراءة</span>
                </label>

                <div className="speed-control">
                  <span>السرعة:</span>
                  {[0.6, 1, 1.6].map((val) => (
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
            </div>

            <div className="step-timeline" aria-label="الخط الزمني لمحطات الرحلة">
              {steps.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  className={`step-dot-btn ${s.isError ? 'error-step' : ''} ${
                    idx === stepIdx && !journeyCompleted
                      ? 'active'
                      : idx < stepIdx || journeyCompleted
                        ? 'completed'
                        : ''
                  }`}
                  onClick={() => {
                    setJourneyCompleted(false)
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
                  <div className="step-narration-sub">
                    <GlossaryText text={activeStep.description} />
                  </div>
                </div>
                <span className="step-counter">
                  {stepIdx + 1} / {steps.length}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right Side Column: Hands-On Mini App + Live Wire Inspector */}
        <div className="side-panel-stack">
          {pedagogy && (
            <InteractiveMiniApp
              config={pedagogy.miniApp}
              activeScenarioKind={activeScenario?.kind ?? 'happy'}
              isInFlight={isPlaying && !journeyCompleted}
              isCompleted={journeyCompleted}
              stepNumber={stepIdx + 1}
              totalSteps={steps.length}
              onTriggerScenario={triggerScenario}
            />
          )}

          {depth === 'advanced' ? (
            <PayloadInspector
              architecture={architecture}
              activeStep={activeStep}
              selectedNode={selectedNode}
              highlighted={inspectorFlash}
              onClearNode={() => setSelectedNodeId(null)}
              onSelectNode={setSelectedNodeId}
            />
          ) : (
            <div className="inspector-panel">
              <div className="inspector-header">
                <div className="inspector-title">
                  <span>استكشف مكونات المشهد ({architecture.nodes.length} عقد)</span>
                </div>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onChangeDepth('advanced')}
                >
                  افتح فاحص الحزم Hex
                </button>
              </div>
              <div className="inspector-body" style={{ maxHeight: 280 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {architecture.nodes.map((node) => (
                    <button
                      key={node.id}
                      type="button"
                      className={`scenario-btn ${selectedNodeId === node.id ? 'active' : ''}`}
                      onClick={() => setSelectedNodeId(node.id)}
                    >
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          background: node.color,
                          display: 'inline-block',
                        }}
                      />
                      <span>{node.labelAr}</span>
                    </button>
                  ))}
                </div>
                {selectedNode ? (
                  <div className="node-inspector-card">
                    <strong>
                      {selectedNode.labelAr} (<span className="mono">{selectedNode.label}</span>)
                    </strong>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      {selectedNode.role}
                    </p>
                    <ul className="clean-list" style={{ fontSize: '0.82rem', marginTop: 4 }}>
                      {selectedNode.responsibilities.map((r) => (
                        <li key={r}>
                          <GlossaryText text={r} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    انقر على أي عقدة في المشهد ثلاثي الأبعاد أو من الأزرار أعلاه لتفهم دورها بدقة.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Deep Dive Educational Tabs */}
      <section className="deep-dive-card" aria-label="التفاصيل الهندسية والاختبار">
        <div className="sub-tabs-bar" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={deepTab === 'mechanics'}
            className={`sub-tab-btn ${deepTab === 'mechanics' ? 'active' : ''}`}
            onClick={() => setDeepTab('mechanics')}
          >
            <BookOpen size={15} />
            <span>الشرح المبسط وأخطاء الفهم</span>
          </button>
          {depth !== 'beginner' && (
            <button
              type="button"
              role="tab"
              aria-selected={deepTab === 'code'}
              className={`sub-tab-btn ${deepTab === 'code' ? 'active' : ''}`}
              onClick={() => setDeepTab('code')}
            >
              <Code2 size={15} />
              <span>أمثلة الكود ({architecture.codeExamples.length})</span>
            </button>
          )}
          <button
            type="button"
            role="tab"
            aria-selected={deepTab === 'tradeoffs'}
            className={`sub-tab-btn ${deepTab === 'tradeoffs' ? 'active' : ''}`}
            onClick={() => setDeepTab('tradeoffs')}
          >
            <ShieldAlert size={15} />
            <span>المميزات والعيوب ومتى أستخدمها؟</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={deepTab === 'quiz'}
            className={`sub-tab-btn ${deepTab === 'quiz' ? 'active' : ''}`}
            onClick={() => setDeepTab('quiz')}
            id="lesson-quiz-tab"
          >
            <HelpCircle size={15} />
            <span>تأكّد من فهمك ({archQuizzes.length} أسئلة)</span>
          </button>
        </div>

        <div className="deep-dive-body" role="tabpanel">
          {deepTab === 'mechanics' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                <GlossaryText text={architecture.overview} />
              </p>

              <div className="info-block">
                <h3>كيف تعمل خطوة بخطوة؟</h3>
                <ol className="clean-list">
                  {architecture.howItWorks.map((step, i) => (
                    <li key={i}>
                      <GlossaryText text={step} />
                    </li>
                  ))}
                </ol>
              </div>

              {pedagogy && pedagogy.commonMisconceptions.length > 0 && (
                <div className="info-block">
                  <h3>أخطاء فهم شائعة لدى الطلاب (انتبه لها!)</h3>
                  <div className="two-col-grid" style={{ marginTop: 10 }}>
                    {pedagogy.commonMisconceptions.map((m, i) => (
                      <div key={i} className="misconception-card">
                        <div style={{ fontSize: '0.86rem', color: 'var(--status-danger)', fontWeight: 700 }}>
                          ✗ اعتقاد خاطئ: {m.myth}
                        </div>
                        <div style={{ fontSize: '0.86rem', color: 'var(--status-success)', fontWeight: 600 }}>
                          ✓ الحقيقة: <GlossaryText text={m.reality} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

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
                    <p>
                      <GlossaryText text={part.description} />
                    </p>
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
                      <li key={p}>
                        <GlossaryText text={p} />
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="info-block">
                  <h3 style={{ color: 'var(--status-warning)' }}>التحديات والعيوب</h3>
                  <ul className="clean-list">
                    {architecture.cons.map((c) => (
                      <li key={c}>
                        <GlossaryText text={c} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {depth === 'advanced' && (
                <div className="info-block">
                  <h3 style={{ color: 'var(--status-danger)' }}>
                    <AlertTriangle size={16} />
                    الأخطاء الإنتاجية الشائعة (Anti-Patterns)
                  </h3>
                  <div className="two-col-grid" style={{ marginTop: 10 }}>
                    {architecture.antiPatterns.map((ap) => (
                      <div
                        key={ap.title}
                        style={{
                          padding: 13,
                          borderRadius: 'var(--radius-md)',
                          background: 'var(--status-danger-soft)',
                          border: '1px solid rgba(190, 18, 60, 0.22)',
                        }}
                      >
                        <strong style={{ display: 'block', marginBottom: 4, fontSize: '0.88rem' }}>
                          {ap.title}
                        </strong>
                        <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                          <GlossaryText text={ap.detail} />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="two-col-grid">
                <div className="info-block">
                  <h3>متى تستخدمها؟</h3>
                  <ul className="clean-list">
                    {architecture.whenToUse.map((w) => (
                      <li key={w}>
                        <GlossaryText text={w} />
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="info-block">
                  <h3>متى تتجنبها؟</h3>
                  <ul className="clean-list">
                    {architecture.whenToAvoid.map((w) => (
                      <li key={w}>
                        <GlossaryText text={w} />
                      </li>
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
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        {c.usage}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {deepTab === 'quiz' && archQuizzes.length > 0 && (
            <div style={{ maxWidth: 820 }}>
              {/* Per-Lesson Difficulty Tier Filter */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 6,
                  marginBottom: 12,
                  alignItems: 'center',
                }}
              >
                <button
                  type="button"
                  className={`scenario-btn ${lessonQuizDiff === 'all' ? 'active' : ''}`}
                  onClick={() => {
                    setLessonQuizDiff('all')
                    setActiveQuizIdx(0)
                  }}
                >
                  الكل ({archQuizzes.length})
                </button>
                {DIFFICULTY_ORDER.map((d) => {
                  const cnt = archQuizzes.filter((q) => (q.difficulty ?? 'medium') === d).length
                  return (
                    <button
                      key={d}
                      type="button"
                      className={`scenario-btn ${lessonQuizDiff === d ? 'active' : ''}`}
                      onClick={() => {
                        setLessonQuizDiff(d)
                        setActiveQuizIdx(0)
                      }}
                    >
                      {DIFFICULTY_META[d].label} ({cnt})
                    </button>
                  )
                })}
              </div>

              {/* Question Number Pills */}
              <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}>
                {visibleArchQuizzes.map((q, idx) => {
                  const done = solvedQuizIds.includes(q.id)
                  const diff = q.difficulty ?? 'medium'
                  return (
                    <button
                      key={q.id}
                      type="button"
                      className={`scenario-btn ${idx === activeQuizIdx ? 'active' : ''}`}
                      onClick={() => setActiveQuizIdx(idx)}
                    >
                      <span>
                        سؤال {idx + 1} · {DIFFICULTY_META[diff].label}
                      </span>
                      {done && <CheckCircle2 size={13} />}
                    </button>
                  )
                })}
              </div>

              {visibleArchQuizzes[activeQuizIdx] && (
                <QuestionCard
                  question={visibleArchQuizzes[activeQuizIdx]}
                  isAlreadySolved={solvedQuizIds.includes(visibleArchQuizzes[activeQuizIdx].id)}
                  onSolved={onRecordQuizSolved}
                />
              )}
            </div>
          )}
        </div>
      </section>

      {/* Guided Roadmap Previous / Next Footer */}
      <footer className="lesson-footer-nav no-print">
        <button
          type="button"
          className="btn"
          onClick={() => onNavigateLesson(prevTarget ? prevTarget.id : 'foundations')}
        >
          <ArrowRight size={15} />
          <span>
            {prevTarget
              ? `السابق: ${prevTarget.name}`
              : 'السابق: الدرس 00 (البداية من الصفر)'}
          </span>
        </button>

        {nextTarget && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigateLesson(nextTarget.id)}
          >
            <span>
              الدرس التالي: {nextTarget.name} ({nextTarget.nameAr})
            </span>
            <ArrowLeft size={15} />
          </button>
        )}
      </footer>
    </article>
  )
}

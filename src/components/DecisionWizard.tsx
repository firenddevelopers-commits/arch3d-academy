import { ArrowLeft, Compass, ExternalLink, GitCompare, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { ARCHITECTURES_BY_ID, LAYER_META } from '../data'
import { computeWizardRecommendation, WIZARD_QUESTIONS } from '../data/wizardData'

interface DecisionWizardProps {
  onOpenLesson: (archId: string) => void
  onCompareStack: (archIds: string[]) => void
}

export function DecisionWizard({ onOpenLesson, onCompareStack }: DecisionWizardProps) {
  const [stepIndex, setStepIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [showResult, setShowResult] = useState(false)

  const currentQuestion = WIZARD_QUESTIONS[stepIndex]
  const recommendation = showResult ? computeWizardRecommendation(answers) : null

  const handleChoose = (questionId: string, optionId: string) => {
    const nextAnswers = { ...answers, [questionId]: optionId }
    setAnswers(nextAnswers)
    if (stepIndex < WIZARD_QUESTIONS.length - 1) {
      setStepIndex(stepIndex + 1)
    } else {
      setShowResult(true)
    }
  }

  const handleRestart = () => {
    setAnswers({})
    setStepIndex(0)
    setShowResult(false)
  }

  return (
    <section className="wizard-shell" aria-label="مرشد اختيار المعمارية التفاعلي">
      <div className="lesson-header">
        <div>
          <h1 className="lesson-title">مرشد اختيار المعمارية (Architecture Decision Wizard)</h1>
          <p className="lesson-summary">
            أجب عن 5 أسئلة هندسية عملية حول مشروعك وسنرشّح لك التركيبة المعمارية المثلى عبر
            الطبقات الثلاث (الكود والواجهات + التواصل والـ API + النظام الكلي).
          </p>
        </div>
        {showResult && (
          <button type="button" className="btn" onClick={handleRestart}>
            <RotateCcw size={15} />
            <span>بدء تحليل جديد</span>
          </button>
        )}
      </div>

      {!showResult && currentQuestion ? (
        <div className="wizard-card">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 14,
            }}
          >
            <span className="tag-chip">
              <Compass size={13} />
              السؤال {stepIndex + 1} من {WIZARD_QUESTIONS.length}
            </span>
            <div className="step-timeline" style={{ width: 160 }}>
              {WIZARD_QUESTIONS.map((q, i) => (
                <div
                  key={q.id}
                  className={`step-dot-btn ${
                    i === stepIndex ? 'active' : i < stepIndex ? 'completed' : ''
                  }`}
                />
              ))}
            </div>
          </div>

          <h2 style={{ margin: '0 0 6px', fontSize: '1.25rem' }}>{currentQuestion.title}</h2>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {currentQuestion.subtitle}
          </p>

          <div className="options-grid">
            {currentQuestion.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`choice-card ${answers[currentQuestion.id] === opt.id ? 'selected' : ''}`}
                onClick={() => handleChoose(currentQuestion.id, opt.id)}
              >
                <strong style={{ fontSize: '0.95rem' }}>{opt.label}</strong>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{opt.hint}</span>
              </button>
            ))}
          </div>

          {stepIndex > 0 && (
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            >
              <ArrowLeft size={14} style={{ transform: 'rotate(180deg)' }} />
              <span>السؤال السابق</span>
            </button>
          )}
        </div>
      ) : recommendation ? (
        <div className="wizard-card">
          <h2 style={{ margin: '0 0 8px', color: 'var(--accent-primary)' }}>
            التركيبة المعمارية الموصى بها لمشروعك
          </h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            {recommendation.rationale}
          </p>

          <div className="recommendation-grid">
            {[
              { layer: 'ui' as const, id: recommendation.uiArchId },
              { layer: 'api' as const, id: recommendation.apiArchId },
              { layer: 'system' as const, id: recommendation.systemArchId },
            ].map(({ layer, id }) => {
              const arch = ARCHITECTURES_BY_ID[id]
              const meta = LAYER_META[layer]
              if (!arch) return null
              return (
                <div key={layer} className="rec-layer-card">
                  <span className={`tag-chip layer-${layer}`} style={{ alignSelf: 'flex-start' }}>
                    {meta.title}
                  </span>
                  <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{arch.name}</h3>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {arch.fullName} — {arch.nameAr}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', flex: 1 }}>
                    {arch.tagline}
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onOpenLesson(arch.id)}
                  >
                    <ExternalLink size={14} />
                    <span>افتح محاكاة الـ 3D</span>
                  </button>
                </div>
              )
            })}
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() =>
                onCompareStack([
                  recommendation.uiArchId,
                  recommendation.apiArchId,
                  recommendation.systemArchId,
                ])
              }
            >
              <GitCompare size={15} />
              <span>اعرض هذه التركيبة معاً في ساحة الـ 3D</span>
            </button>
            <button type="button" className="btn" onClick={handleRestart}>
              <RotateCcw size={15} />
              <span>إعادة الاختبار بمتطلبات أخرى</span>
            </button>
          </div>
        </div>
      ) : null}
    </section>
  )
}

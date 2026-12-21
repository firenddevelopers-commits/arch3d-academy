import { Award, CheckCircle2, RotateCcw, Trophy } from 'lucide-react'
import { useState } from 'react'
import { ALL_ARCHITECTURES, LAYER_META } from '../data'
import { ALL_QUIZZES } from '../data/quizzes'
import type { ProgressState } from '../hooks/useProgress'

interface QuizCenterProps {
  progress: ProgressState
  onRecordQuizSolved: (quizId: string, archId?: string) => void
  onResetProgress: () => void
  onOpenLesson: (archId: string) => void
}

export function QuizCenter({
  progress,
  onRecordQuizSolved,
  onResetProgress,
  onOpenLesson,
}: QuizCenterProps) {
  const [questionIdx, setQuestionIdx] = useState(0)
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null)

  const currentQ = ALL_QUIZZES[questionIdx] ?? ALL_QUIZZES[0]
  const masteryPct = Math.round((progress.masteredArchIds.length / ALL_ARCHITECTURES.length) * 100)
  const quizPct = Math.round((progress.solvedQuizIds.length / ALL_QUIZZES.length) * 100)

  const handleSelectOption = (idx: number) => {
    setSelectedIdx(idx)
    if (idx === currentQ.correctIndex) {
      onRecordQuizSolved(currentQ.id, currentQ.archId)
    }
  }

  const nextQuestion = () => {
    setSelectedIdx(null)
    setQuestionIdx((i) => (i + 1) % ALL_QUIZZES.length)
  }

  return (
    <section className="quiz-shell" aria-label="مركز الاختبارات وتتبع التقدم">
      <div className="lesson-header">
        <div>
          <h1 className="lesson-title">مركز الاختبارات وسيناريوهات الواقع العملي</h1>
          <p className="lesson-summary">
            اختبر فهمك للمعماريات الـ 15 عبر سيناريوهات هندسية حقيقية، وتابع نسبة إتقانك
            المحفوظة تلقائياً في متصفحك.
          </p>
        </div>
        <button type="button" className="btn btn-sm" onClick={onResetProgress}>
          <RotateCcw size={14} />
          <span>تصفير التقدم</span>
        </button>
      </div>

      {/* Progress Summary Strip */}
      <div className="recommendation-grid" style={{ marginTop: 0, marginBottom: 20 }}>
        <div className="info-block">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-primary)' }}>
            <Trophy size={18} />
            <strong>إتقان المعماريات</strong>
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 700, marginTop: 6 }} className="mono">
            {progress.masteredArchIds.length} / {ALL_ARCHITECTURES.length}{' '}
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>({masteryPct}%)</span>
          </div>
        </div>

        <div className="info-block">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--status-success)' }}>
            <CheckCircle2 size={18} />
            <strong>الأسئلة المجابة بدقة</strong>
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 700, marginTop: 6 }} className="mono">
            {progress.solvedQuizIds.length} / {ALL_QUIZZES.length}{' '}
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>({quizPct}%)</span>
          </div>
        </div>

        <div className="info-block">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--status-warning)' }}>
            <Award size={18} />
            <strong>سيناريوهات 3D مجربة</strong>
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 700, marginTop: 6 }} className="mono">
            {progress.scenariosTested + progress.visitedArchIds.length}
          </div>
        </div>
      </div>

      {/* Active Quiz Card */}
      <div className="quiz-card" style={{ marginBottom: 22 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 10,
            flexWrap: 'wrap',
            marginBottom: 14,
          }}
        >
          <span className="tag-chip mono">
            سؤال {questionIdx + 1} / {ALL_QUIZZES.length}
          </span>
          {progress.solvedQuizIds.includes(currentQ.id) && (
            <span className="tag-chip" style={{ color: 'var(--status-success)' }}>
              تمت الإجابة عليه مسبقاً
            </span>
          )}
        </div>

        <h2 style={{ margin: '0 0 14px', fontSize: '1.15rem', lineHeight: 1.6 }}>
          {currentQ.question}
        </h2>

        <div className="options-grid" style={{ gridTemplateColumns: '1fr' }}>
          {currentQ.options.map((opt, idx) => {
            const answered = selectedIdx !== null
            let cls = 'choice-card'
            if (answered && idx === currentQ.correctIndex) cls += ' correct'
            else if (answered && idx === selectedIdx && idx !== currentQ.correctIndex)
              cls += ' incorrect'

            return (
              <button
                key={opt}
                type="button"
                className={cls}
                onClick={() => handleSelectOption(idx)}
              >
                <strong>{opt}</strong>
              </button>
            )
          })}
        </div>

        {selectedIdx !== null && (
          <div
            className="info-block"
            style={{
              marginBottom: 14,
              borderColor:
                selectedIdx === currentQ.correctIndex
                  ? 'var(--status-success)'
                  : 'var(--status-danger)',
            }}
          >
            <strong>
              {selectedIdx === currentQ.correctIndex
                ? 'أحسنت! إجابة هندسية صحيحة.'
                : 'ليست الأدق — إليك التفسير الهندسي:'}
            </strong>
            <p style={{ marginTop: 6 }}>{currentQ.explanation}</p>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => onOpenLesson(currentQ.archId)}
          >
            راجع درس هذه المعمارية في الـ 3D
          </button>
          <button type="button" className="btn btn-primary" onClick={nextQuestion}>
            السؤال التالي
          </button>
        </div>
      </div>

      {/* Per-Layer Progress Checklist */}
      <div className="info-block">
        <h3 style={{ marginBottom: 12 }}>خريطة إتقان الطبقات الثلاث</h3>
        <div className="recommendation-grid" style={{ margin: 0 }}>
          {(['ui', 'api', 'system'] as const).map((layerKey) => {
            const items = ALL_ARCHITECTURES.filter((a) => a.layer === layerKey)
            const meta = LAYER_META[layerKey]
            return (
              <div key={layerKey} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <strong style={{ color: meta.color, fontSize: '0.86rem' }}>{meta.title}</strong>
                {items.map((a) => {
                  const done = progress.masteredArchIds.includes(a.id)
                  return (
                    <button
                      key={a.id}
                      type="button"
                      className="arch-nav-item"
                      onClick={() => onOpenLesson(a.id)}
                      style={{
                        background: 'var(--bg-surface-1)',
                        borderColor: done ? 'rgba(16, 185, 129, 0.35)' : 'var(--border-subtle)',
                      }}
                    >
                      <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>{a.name}</span>
                      {done ? (
                        <CheckCircle2 size={15} color="var(--status-success)" />
                      ) : (
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>استكشف</span>
                      )}
                    </button>
                  )
                })}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

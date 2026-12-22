import { Award, CheckCircle2, RotateCcw, Trophy } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ALL_ARCHITECTURES, ARCHITECTURES_BY_ID, LAYER_META } from '../data'
import { ALL_QUIZZES, UNIVERSITY_EXAM_SCENARIOS } from '../data/quizzes'
import type { ProgressState } from '../hooks/useProgress'
import { QuestionCard } from './QuestionCard'

interface QuizCenterProps {
  progress: ProgressState
  onRecordQuizSolved: (quizId: string, archId?: string) => void
  onResetProgress: () => void
  onOpenLesson: (archId: string) => void
}

type QuizFilter = 'all' | 'exam' | 'ui' | 'api' | 'system'

export function QuizCenter({
  progress,
  onRecordQuizSolved,
  onResetProgress,
  onOpenLesson,
}: QuizCenterProps) {
  const [filter, setFilter] = useState<QuizFilter>('exam')
  const [questionIdx, setQuestionIdx] = useState(0)

  const filteredPool = useMemo(() => {
    if (filter === 'exam') return UNIVERSITY_EXAM_SCENARIOS
    if (filter === 'all') return ALL_QUIZZES
    return ALL_QUIZZES.filter((q) => ARCHITECTURES_BY_ID[q.archId]?.layer === filter)
  }, [filter])

  const currentQ = filteredPool[questionIdx] ?? filteredPool[0] ?? ALL_QUIZZES[0]
  const masteryPct = Math.round((progress.masteredArchIds.length / ALL_ARCHITECTURES.length) * 100)
  const quizPct = Math.round((progress.solvedQuizIds.length / ALL_QUIZZES.length) * 100)

  const changeFilter = (next: QuizFilter) => {
    setFilter(next)
    setQuestionIdx(0)
  }

  return (
    <section className="quiz-shell" aria-label="مركز الاختبارات الجامعية وتتبع التقدم">
      <div className="lesson-header">
        <div>
          <h1 className="lesson-title">مركز الاختبارات الجامعية ({ALL_QUIZZES.length} سؤالاً)</h1>
          <p className="lesson-summary">
            تُخلط الخيارات عشوائياً في كل محاولة لمنع التخمين، مع شرح مخصص لكل خيار (لماذا الصحيح
            صحيح ولماذا الخاطئ خاطئ تحديداً) لرفع استيعابك إلى 100%.
          </p>
        </div>
        <button type="button" className="btn btn-sm" onClick={onResetProgress}>
          <RotateCcw size={14} />
          <span>تصفير التقدم</span>
        </button>
      </div>

      {/* Progress Summary Strip */}
      <div className="recommendation-grid" style={{ marginTop: 0, marginBottom: 18 }}>
        <div className="info-block">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-primary)' }}>
            <Trophy size={18} />
            <strong>إتقان المعماريات</strong>
          </div>
          <div style={{ fontSize: '1.55rem', fontWeight: 700, marginTop: 6 }} className="mono">
            {progress.masteredArchIds.length} / {ALL_ARCHITECTURES.length}{' '}
            <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>({masteryPct}%)</span>
          </div>
        </div>

        <div className="info-block">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--status-success)' }}>
            <CheckCircle2 size={18} />
            <strong>الأسئلة المجابة بدقة</strong>
          </div>
          <div style={{ fontSize: '1.55rem', fontWeight: 700, marginTop: 6 }} className="mono">
            {progress.solvedQuizIds.length} / {ALL_QUIZZES.length}{' '}
            <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>({quizPct}%)</span>
          </div>
        </div>

        <div className="info-block">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--status-warning)' }}>
            <Award size={18} />
            <strong>تجارب 3D منجَزة</strong>
          </div>
          <div style={{ fontSize: '1.55rem', fontWeight: 700, marginTop: 6 }} className="mono">
            {progress.scenariosTested + progress.visitedArchIds.length}
          </div>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="arena-presets">
        {[
          { id: 'exam' as const, label: `سيناريوهات جامعية (${UNIVERSITY_EXAM_SCENARIOS.length})` },
          { id: 'all' as const, label: `كل الأسئلة (${ALL_QUIZZES.length})` },
          { id: 'ui' as const, label: 'الواجهات والكود' },
          { id: 'api' as const, label: 'التواصل والـ APIs' },
          { id: 'system' as const, label: 'النظام الكلي' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            className={`scenario-btn ${filter === item.id ? 'active' : ''}`}
            onClick={() => changeFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Active Shuffled Question Card */}
      <div className="quiz-card" style={{ marginBottom: 22 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14,
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <span className="step-counter">
            {questionIdx + 1} / {filteredPool.length}
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => onOpenLesson(currentQ.archId)}
            >
              راجع درس هذه المعمارية في الـ 3D
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setQuestionIdx((i) => (i + 1) % filteredPool.length)}
            >
              السؤال التالي ←
            </button>
          </div>
        </div>

        <QuestionCard
          question={currentQ}
          isAlreadySolved={progress.solvedQuizIds.includes(currentQ.id)}
          onSolved={onRecordQuizSolved}
        />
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
                        borderColor: done ? 'rgba(21, 128, 61, 0.35)' : 'var(--border-subtle)',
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

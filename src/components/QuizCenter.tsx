import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Layers,
  RotateCcw,
  Target,
  Trophy,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { ALL_ARCHITECTURES, ARCHITECTURES_BY_ID, LAYER_META } from '../data'
import {
  ALL_QUIZZES,
  computeXpSummary,
  DIFFICULTY_META,
  DIFFICULTY_ORDER,
  UNIVERSITY_EXAM_SCENARIOS,
} from '../data/quizzes'
import type { QuizDifficulty } from '../data/types'
import type { ProgressState } from '../hooks/useProgress'
import { MockExamView } from './MockExamView'
import { QuestionCard } from './QuestionCard'

interface QuizCenterProps {
  progress: ProgressState
  onRecordQuizSolved: (quizId: string, archId?: string) => void
  onRecordExamResult: (scorePct: number, solvedIds: string[]) => void
  onResetProgress: () => void
  onOpenLesson: (archId: string) => void
}

type QuizCenterMode = 'practice' | 'ladder' | 'exam'
type ScopeFilter = 'all' | 'exam' | 'ui' | 'api' | 'system'

export function QuizCenter({
  progress,
  onRecordQuizSolved,
  onRecordExamResult,
  onResetProgress,
  onOpenLesson,
}: QuizCenterProps) {
  const [centerMode, setCenterMode] = useState<QuizCenterMode>('practice')
  const [difficultyFilter, setDifficultyFilter] = useState<QuizDifficulty | 'all'>('all')
  const [scopeFilter, setScopeFilter] = useState<ScopeFilter>('all')
  const [archFilter, setArchFilter] = useState<string>('all')
  const [unsolvedOnly, setUnsolvedOnly] = useState(false)
  const [questionIdx, setQuestionIdx] = useState(0)

  const xpSummary = useMemo(
    () => computeXpSummary(progress.solvedQuizIds),
    [progress.solvedQuizIds]
  )

  const filteredPool = useMemo(() => {
    let base = scopeFilter === 'exam' ? UNIVERSITY_EXAM_SCENARIOS : ALL_QUIZZES

    if (scopeFilter === 'ui' || scopeFilter === 'api' || scopeFilter === 'system') {
      base = base.filter((q) => ARCHITECTURES_BY_ID[q.archId]?.layer === scopeFilter)
    }

    if (archFilter !== 'all') {
      base = base.filter((q) => q.archId === archFilter)
    }

    if (difficultyFilter !== 'all') {
      base = base.filter((q) => (q.difficulty ?? 'medium') === difficultyFilter)
    }

    if (unsolvedOnly) {
      base = base.filter((q) => !progress.solvedQuizIds.includes(q.id))
    }

    return base
  }, [scopeFilter, archFilter, difficultyFilter, unsolvedOnly, progress.solvedQuizIds])

  const safeIdx = filteredPool.length > 0 ? questionIdx % filteredPool.length : 0
  const currentQ = filteredPool[safeIdx] ?? null
  const quizPct = Math.round((progress.solvedQuizIds.length / ALL_QUIZZES.length) * 100)

  const jumpToDifficultyPractice = (diff: QuizDifficulty) => {
    setScopeFilter('all')
    setArchFilter('all')
    setDifficultyFilter(diff)
    setQuestionIdx(0)
    setCenterMode('practice')
  }

  return (
    <section className="quiz-shell" aria-label="مركز الاختبارات الجامعية ومستويات الصعوبة">
      <div className="lesson-header">
        <div>
          <h1 className="lesson-title">
            مركز الاختبارات الجامعية ({ALL_QUIZZES.length} سؤالاً · 4 درجات صعوبة)
          </h1>
          <p className="lesson-summary">
            تدرّب بحرية من السهل حتى أسئلة مقابلات الخبراء، أو تتبّع نقاط خبرتك (XP) وشاراتك، أو
            خُض امتحاناً جامعياً محاكى يكشف لك الدروس التي تحتاج مراجعة.
          </p>
        </div>
        <button type="button" className="btn btn-sm" onClick={onResetProgress}>
          <RotateCcw size={14} />
          <span>تصفير التقدم</span>
        </button>
      </div>

      {/* XP & Rank Summary Strip */}
      <div className="recommendation-grid" style={{ marginTop: 0, marginBottom: 18 }}>
        <div className="info-block">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-primary)' }}>
            <Flame size={18} />
            <strong>نقاط الخبرة (XP)</strong>
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: 6 }} className="mono">
            {xpSummary.totalXp}{' '}
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              / {xpSummary.maxXp} XP
            </span>
          </div>
        </div>

        <div className="info-block">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--status-success)' }}>
            <Trophy size={18} />
            <strong>الرتبة الهندسية</strong>
          </div>
          <div style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 8 }}>
            {xpSummary.rank.title}
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            {xpSummary.rank.nextRankXp
              ? `الرتبة التالية عند ${xpSummary.rank.nextRankXp} XP`
              : 'وصلت لأعلى رتبة هندسية!'}
          </div>
        </div>

        <div className="info-block">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--status-warning)' }}>
            <CheckCircle2 size={18} />
            <strong>الأسئلة المجابة بدقة</strong>
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: 6 }} className="mono">
            {progress.solvedQuizIds.length} / {ALL_QUIZZES.length}{' '}
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>({quizPct}%)</span>
          </div>
        </div>
      </div>

      {/* 3 Main Quiz Modes */}
      <div className="quiz-mode-tabs" role="tablist" aria-label="أوضاع الاختبار">
        <button
          type="button"
          role="tab"
          aria-selected={centerMode === 'practice'}
          className={`quiz-mode-btn ${centerMode === 'practice' ? 'active' : ''}`}
          onClick={() => setCenterMode('practice')}
          id="quiz-mode-practice"
        >
          <Target size={16} />
          <span>1. التدريب الحر والفلاتر</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={centerMode === 'ladder'}
          className={`quiz-mode-btn ${centerMode === 'ladder' ? 'active' : ''}`}
          onClick={() => setCenterMode('ladder')}
          id="quiz-mode-ladder"
        >
          <Layers size={16} />
          <span>2. مسار التدرج والشارات (XP)</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={centerMode === 'exam'}
          className={`quiz-mode-btn ${centerMode === 'exam' ? 'active' : ''}`}
          onClick={() => setCenterMode('exam')}
          id="quiz-mode-exam"
        >
          <ClipboardCheck size={16} />
          <span>3. الامتحان الجامعي المحاكى</span>
        </button>
      </div>

      {/* MODE 1: PRACTICE WITH MULTI-FILTERS */}
      {centerMode === 'practice' && (
        <>
          <div className="filter-toolbar">
            {/* Difficulty Pills */}
            <div className="scenario-pills" role="group" aria-label="تصفية درجة الصعوبة">
              <button
                type="button"
                className={`scenario-btn ${difficultyFilter === 'all' ? 'active' : ''}`}
                onClick={() => {
                  setDifficultyFilter('all')
                  setQuestionIdx(0)
                }}
              >
                كل الصعوبات ({ALL_QUIZZES.length})
              </button>
              {DIFFICULTY_ORDER.map((d) => {
                const info = DIFFICULTY_META[d]
                const count = xpSummary.byDifficulty[d].total
                return (
                  <button
                    key={d}
                    type="button"
                    className={`scenario-btn ${difficultyFilter === d ? 'active' : ''}`}
                    onClick={() => {
                      setDifficultyFilter(d)
                      setQuestionIdx(0)
                    }}
                    id={`filter-diff-${d}`}
                  >
                    <span>
                      {info.label} ({count})
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Scope & Architecture Selectors */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              <select
                className="arch-select"
                style={{ minWidth: 165 }}
                value={scopeFilter}
                onChange={(e) => {
                  setScopeFilter(e.target.value as ScopeFilter)
                  setArchFilter('all')
                  setQuestionIdx(0)
                }}
                aria-label="تصفية حسب القسم"
              >
                <option value="all">كل الأقسام</option>
                <option value="exam">سيناريوهات الامتحان والمقابلات (15)</option>
                <option value="ui">طبقة الواجهات والكود</option>
                <option value="api">طبقة التواصل والـ APIs</option>
                <option value="system">طبقة النظام الكلي</option>
              </select>

              <select
                className="arch-select"
                style={{ minWidth: 165 }}
                value={archFilter}
                onChange={(e) => {
                  setArchFilter(e.target.value)
                  setQuestionIdx(0)
                }}
                aria-label="تصفية حسب المعمارية"
              >
                <option value="all">جميع المعماريات (15)</option>
                {ALL_ARCHITECTURES.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} — {a.nameAr}
                  </option>
                ))}
              </select>

              <label className="guided-toggle">
                <input
                  type="checkbox"
                  checked={unsolvedOnly}
                  onChange={(e) => {
                    setUnsolvedOnly(e.target.checked)
                    setQuestionIdx(0)
                  }}
                />
                <span>غير المحلولة فقط</span>
              </label>
            </div>
          </div>

          {currentQ ? (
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
                  {safeIdx + 1} / {filteredPool.length}
                </span>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => onOpenLesson(currentQ.archId)}
                  >
                    راجع درس {ARCHITECTURES_BY_ID[currentQ.archId]?.name ?? ''} في الـ 3D
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() =>
                      setQuestionIdx((i) => (i - 1 + filteredPool.length) % filteredPool.length)
                    }
                  >
                    السابق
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
          ) : (
            <div className="quiz-card" style={{ textAlign: 'center', marginBottom: 22 }}>
              <CheckCircle2 size={32} color="var(--status-success)" />
              <h3>أنجزت جميع الأسئلة المطابقة لهذه التصفية!</h3>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setUnsolvedOnly(false)
                  setDifficultyFilter('all')
                  setScopeFilter('all')
                  setArchFilter('all')
                }}
              >
                اعرض جميع الـ {ALL_QUIZZES.length} سؤالاً
              </button>
            </div>
          )}
        </>
      )}

      {/* MODE 2: DIFFICULTY LADDER & BADGES */}
      {centerMode === 'ladder' && (
        <div className="ladder-grid">
          {DIFFICULTY_ORDER.map((d, tierIdx) => {
            const info = DIFFICULTY_META[d]
            const stats = xpSummary.byDifficulty[d]
            const pct = stats.total > 0 ? Math.round((stats.solved / stats.total) * 100) : 0
            const unlockedBadge = pct >= 70
            return (
              <div key={d} className="ladder-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className={`diff-badge diff-${d}`}>
                    المستوى {tierIdx + 1}: {info.label} · {info.xp} XP للسؤال
                  </span>
                  {unlockedBadge ? (
                    <span className="tag-chip" style={{ color: 'var(--status-success)' }}>
                      <Award size={13} />
                      شارة «{info.badgeTitle}» ✓
                    </span>
                  ) : (
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      الهدف: 70% للشارة
                    </span>
                  )}
                </div>

                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', flex: 1 }}>
                  {info.description}
                </p>

                <div className="size-bar-row">
                  <div className="size-bar-meta">
                    <span>التقدم في هذا المستوى</span>
                    <span className="mono">
                      {stats.solved} / {stats.total} ({pct}%) · {stats.xp} XP
                    </span>
                  </div>
                  <div className="size-bar-track">
                    <div
                      className="size-bar-fill"
                      style={{
                        width: `${pct}%`,
                        background: unlockedBadge ? 'var(--status-success)' : 'var(--accent-primary)',
                      }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => jumpToDifficultyPractice(d)}
                >
                  تدرّب على مستوى «{info.label}» ({stats.total} سؤالاً) ←
                </button>
              </div>
            )
          })}
        </div>
      )}

      {/* MODE 3: UNIVERSITY MOCK EXAM */}
      {centerMode === 'exam' && (
        <MockExamView
          bestExamScorePct={progress.bestExamScorePct}
          examsCompleted={progress.examsCompleted}
          onFinishExam={onRecordExamResult}
          onOpenLesson={onOpenLesson}
        />
      )}

      {/* Per-Layer Mastery Checklist */}
      {centerMode !== 'exam' && (
        <div className="info-block" style={{ marginTop: 18 }}>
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
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
                            استكشف
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </section>
  )
}

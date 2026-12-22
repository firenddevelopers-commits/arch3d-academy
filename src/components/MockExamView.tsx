import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  ExternalLink,
  Play,
  RotateCcw,
  Send,
  XCircle,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { ALL_ARCHITECTURES, ARCHITECTURES_BY_ID, LAYER_META } from '../data'
import {
  DIFFICULTY_META,
  DIFFICULTY_ORDER,
  generateMockExam,
  gradeMockExam,
  type ExamMixMode,
  type MockExamReport,
} from '../data/quizzes'
import type { ArchitectureLayer, QuizQuestion } from '../data/types'
import { QuestionCard } from './QuestionCard'

interface MockExamViewProps {
  bestExamScorePct: number | null
  examsCompleted: number
  onFinishExam: (scorePct: number, solvedIds: string[]) => void
  onOpenLesson: (archId: string) => void
}

type ExamPhase = 'setup' | 'running' | 'report'

export function MockExamView({
  bestExamScorePct,
  examsCompleted,
  onFinishExam,
  onOpenLesson,
}: MockExamViewProps) {
  const [phase, setPhase] = useState<ExamPhase>('setup')
  const [questionCount, setQuestionCount] = useState<15 | 25>(15)
  const [mixMode, setMixMode] = useState<ExamMixMode>('balanced')
  const [timerMinutes, setTimerMinutes] = useState<0 | 15 | 25>(15)

  const [examSeed, setExamSeed] = useState(1)
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [secondsLeft, setSecondsLeft] = useState(0)
  const [report, setReport] = useState<MockExamReport | null>(null)

  const archLayerLookup = useMemo(() => {
    const map: Record<string, ArchitectureLayer> = {}
    for (const a of ALL_ARCHITECTURES) map[a.id] = a.layer
    return map
  }, [])

  const submitExam = useCallback(() => {
    const graded = gradeMockExam(questions, answers, archLayerLookup)
    setReport(graded)
    setPhase('report')
    onFinishExam(graded.scorePct, graded.solvedIds)
  }, [questions, answers, archLayerLookup, onFinishExam])

  useEffect(() => {
    if (phase !== 'running' || timerMinutes === 0) return
    if (secondsLeft <= 0) {
      submitExam()
      return
    }
    const id = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [phase, timerMinutes, secondsLeft, submitExam])

  const startExam = () => {
    const seed = Date.now()
    const generated = generateMockExam(questionCount, mixMode, seed)
    setExamSeed(seed)
    setQuestions(generated)
    setAnswers({})
    setCurrentIdx(0)
    setReport(null)
    setSecondsLeft(timerMinutes * 60)
    setPhase('running')
  }

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60)
    const s = sec % 60
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }

  const answeredCount = Object.keys(answers).length

  if (phase === 'setup') {
    return (
      <div className="quiz-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h2 style={{ margin: '0 0 6px', fontSize: '1.25rem' }}>
              الامتحان الجامعي المحاكى (Mock Exam)
            </h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              اختبر نفسك في أجواء امتحان جامعي حقيقي: تُخفى النتائج أثناء الحل حتى التسليم، ثم
              تحصل على بطاقة درجات تفصيلية وكشف بنقاط الضعف والدروس المطلوب مراجعتها.
            </p>
          </div>
          {bestExamScorePct !== null && (
            <span className="tag-chip" style={{ color: 'var(--status-success)', alignSelf: 'flex-start' }}>
              <Award size={14} />
              أعلى درجة لك: {bestExamScorePct}% ({examsCompleted} امتحان)
            </span>
          )}
        </div>

        <div className="recommendation-grid" style={{ marginTop: 18 }}>
          <div className="info-block">
            <strong style={{ display: 'block', marginBottom: 8, fontSize: '0.88rem' }}>
              1. طول الامتحان
            </strong>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <button
                type="button"
                className={`scenario-btn ${questionCount === 15 ? 'active' : ''}`}
                onClick={() => setQuestionCount(15)}
              >
                15 سؤالاً (امتحان نصفي سريع)
              </button>
              <button
                type="button"
                className={`scenario-btn ${questionCount === 25 ? 'active' : ''}`}
                onClick={() => setQuestionCount(25)}
              >
                25 سؤالاً (امتحان فصلي شامل)
              </button>
            </div>
          </div>

          <div className="info-block">
            <strong style={{ display: 'block', marginBottom: 8, fontSize: '0.88rem' }}>
              2. توزيع الصعوبة
            </strong>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <button
                type="button"
                className={`scenario-btn ${mixMode === 'balanced' ? 'active' : ''}`}
                onClick={() => setMixMode('balanced')}
              >
                متدرج شامل (سهل ← متوسط ← صعب ← خبير)
              </button>
              <button
                type="button"
                className={`scenario-btn ${mixMode === 'hardcore' ? 'active' : ''}`}
                onClick={() => setMixMode('hardcore')}
              >
                تحدّي المهندسين (تركيز صعب وخبير ومقابلات)
              </button>
            </div>
          </div>

          <div className="info-block">
            <strong style={{ display: 'block', marginBottom: 8, fontSize: '0.88rem' }}>
              3. المؤقت الزمني
            </strong>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                { val: 0 as const, label: 'بلا مؤقت (مريح للقراءة)' },
                { val: 15 as const, label: '15 دقيقة' },
                { val: 25 as const, label: '25 دقيقة' },
              ].map((t) => (
                <button
                  key={t.val}
                  type="button"
                  className={`scenario-btn ${timerMinutes === t.val ? 'active' : ''}`}
                  onClick={() => setTimerMinutes(t.val)}
                >
                  <Clock size={13} />
                  <span>{t.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={startExam}
          id="start-mock-exam-btn"
        >
          <Play size={16} />
          <span>ابدأ الامتحان الجامعي المحاكى الآن</span>
        </button>
      </div>
    )
  }

  if (phase === 'running' && questions[currentIdx]) {
    const activeQ = questions[currentIdx]
    return (
      <div className="quiz-card">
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
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="step-counter">
              {currentIdx + 1} / {questions.length}
            </span>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              تمت الإجابة على {answeredCount} من {questions.length}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {timerMinutes > 0 && (
              <span className={`exam-timer-pill ${secondsLeft < 120 ? 'urgent' : ''}`}>
                <Clock size={14} />
                <span>{formatTimer(secondsLeft)}</span>
              </span>
            )}
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={submitExam}
              id="submit-mock-exam-btn"
            >
              <Send size={14} />
              <span>تسليم الامتحان وإظهار النتيجة</span>
            </button>
          </div>
        </div>

        {/* Question Navigation Palette */}
        <div className="exam-palette" role="navigation" aria-label="أرقام أسئلة الامتحان">
          {questions.map((q, idx) => {
            const isAnswered = answers[q.id] !== undefined
            const isCurrent = idx === currentIdx
            return (
              <button
                key={q.id}
                type="button"
                className={`exam-q-dot ${isCurrent ? 'current' : isAnswered ? 'answered' : ''}`}
                onClick={() => setCurrentIdx(idx)}
              >
                {idx + 1}
              </button>
            )
          })}
        </div>

        <QuestionCard
          question={activeQ}
          mode="exam"
          fixedSeed={examSeed + currentIdx}
          examSelectedOriginalIndex={answers[activeQ.id] ?? null}
          onExamSelect={(qId, origIdx) =>
            setAnswers((prev) => ({
              ...prev,
              [qId]: origIdx,
            }))
          }
        />

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 18,
            paddingTop: 14,
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <button
            type="button"
            className="btn btn-sm"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          >
            السؤال السابق
          </button>
          {currentIdx < questions.length - 1 ? (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
            >
              السؤال التالي ←
            </button>
          ) : (
            <button type="button" className="btn btn-primary btn-sm" onClick={submitExam}>
              <Send size={14} />
              <span>إنهاء وتسليم الامتحان</span>
            </button>
          )}
        </div>
      </div>
    )
  }

  // REPORT PHASE
  if (phase === 'report' && report) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="quiz-card">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
              marginBottom: 16,
            }}
          >
            <div>
              <span className="tag-chip" style={{ marginBottom: 6 }}>
                تقرير نتيجة الامتحان الجامعي المحاكى
              </span>
              <h2 style={{ margin: 0, fontSize: '1.5rem' }}>
                درجتك: {report.scorePct}% ({report.correctCount} / {report.total}) — {report.gradeLabel}
              </h2>
              <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                اكتسبت <strong className="mono">+{report.earnedXp} XP</strong> وتم تسجيل إجاباتك
                الصحيحة تلقائياً في ملف التقدم والشهادة.
              </p>
            </div>
            <button type="button" className="btn btn-primary" onClick={() => setPhase('setup')}>
              <RotateCcw size={15} />
              <span>امتحان جديد</span>
            </button>
          </div>

          {/* Breakdown by Difficulty */}
          <div className="ladder-grid" style={{ marginBottom: 16 }}>
            <div className="info-block">
              <h3 style={{ marginBottom: 10 }}>الأداء حسب درجة الصعوبة</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {DIFFICULTY_ORDER.map((d) => {
                  const row = report.byDifficulty[d]
                  if (row.total === 0) return null
                  const pct = Math.round((row.correct / row.total) * 100)
                  return (
                    <div key={d} className="size-bar-row">
                      <div className="size-bar-meta">
                        <span>{DIFFICULTY_META[d].label}</span>
                        <span className="mono">
                          {row.correct} / {row.total} ({pct}%)
                        </span>
                      </div>
                      <div className="size-bar-track">
                        <div
                          className="size-bar-fill"
                          style={{
                            width: `${pct}%`,
                            background: pct >= 70 ? 'var(--status-success)' : 'var(--status-warning)',
                          }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="info-block">
              <h3 style={{ marginBottom: 10 }}>الأداء حسب الطبقات الثلاث</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {(['ui', 'api', 'system'] as const).map((layer) => {
                  const row = report.byLayer[layer]
                  if (row.total === 0) return null
                  const pct = Math.round((row.correct / row.total) * 100)
                  return (
                    <div key={layer} className="size-bar-row">
                      <div className="size-bar-meta">
                        <span>{LAYER_META[layer].title}</span>
                        <span className="mono">
                          {row.correct} / {row.total} ({pct}%)
                        </span>
                      </div>
                      <div className="size-bar-track">
                        <div
                          className="size-bar-fill"
                          style={{
                            width: `${pct}%`,
                            background: LAYER_META[layer].color,
                          }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Weak Topics Diagnostic */}
          {report.weakArchIds.length > 0 && (
            <div
              className="info-block"
              style={{
                background: 'var(--status-warning-soft)',
                borderColor: 'rgba(180, 83, 9, 0.3)',
              }}
            >
              <h3 style={{ color: 'var(--status-warning)' }}>
                <AlertTriangle size={16} />
                خطة المراجعة المقترحة لك (الدروس التي أخطأت فيها):
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
                {report.weakArchIds.map(({ archId, missed }) => {
                  const arch = ARCHITECTURES_BY_ID[archId]
                  if (!arch) return null
                  return (
                    <button
                      key={archId}
                      type="button"
                      className="btn btn-sm"
                      onClick={() => onOpenLesson(archId)}
                    >
                      <span>
                        راجع {arch.name} ({missed} أخطاء)
                      </span>
                      <ExternalLink size={13} />
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Full Question-by-Question Review */}
        <div className="quiz-card">
          <h3 style={{ margin: '0 0 14px' }}>مراجعة تفصيلية لجميع أسئلة الامتحان ({questions.length})</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {questions.map((q, idx) => {
              const pickedIdx = answers[q.id]
              const isCorrect = pickedIdx === q.correctIndex
              const diff = q.difficulty ?? 'medium'
              return (
                <div
                  key={q.id}
                  className="info-block"
                  style={{
                    background: isCorrect ? 'var(--status-success-soft)' : 'var(--status-danger-soft)',
                    borderColor: isCorrect ? 'var(--status-success)' : 'var(--status-danger)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 8,
                      alignItems: 'center',
                      marginBottom: 6,
                      flexWrap: 'wrap',
                    }}
                  >
                    <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      {isCorrect ? (
                        <CheckCircle2 size={16} color="var(--status-success)" />
                      ) : (
                        <XCircle size={16} color="var(--status-danger)" />
                      )}
                      <span>سؤال {idx + 1}: {q.question}</span>
                    </strong>
                    <span className={`diff-badge diff-${diff}`}>{DIFFICULTY_META[diff].label}</span>
                  </div>

                  {!isCorrect && (
                    <p style={{ margin: '4px 0', fontSize: '0.85rem', color: 'var(--status-danger)' }}>
                      <strong>اختيارك:</strong>{' '}
                      {pickedIdx !== undefined ? q.options[pickedIdx] : 'لم يُجَب عنه'} —{' '}
                      {pickedIdx !== undefined && q.optionExplanations?.[pickedIdx]
                        ? q.optionExplanations[pickedIdx]
                        : 'لم يتم اختيار إجابة قبل التسليم.'}
                    </p>
                  )}

                  <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: 'var(--text-primary)' }}>
                    <strong style={{ color: 'var(--status-success)' }}>الإجابة الصحيحة:</strong>{' '}
                    {q.options[q.correctIndex]} — {q.optionExplanations?.[q.correctIndex] ?? q.explanation}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  return null
}

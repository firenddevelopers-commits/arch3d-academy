import {
  CheckCircle2,
  Code2,
  Eye,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  XCircle,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { DIFFICULTY_META, shuffleQuizOptions } from '../data/quizzes'
import type { QuizCategory, QuizDifficulty, QuizQuestion } from '../data/types'
import { GlossaryText } from './GlossaryText'

interface QuestionCardProps {
  question: QuizQuestion
  mode?: 'practice' | 'exam'
  /** In exam mode, controlled selected originalIndex */
  examSelectedOriginalIndex?: number | null
  onExamSelect?: (questionId: string, originalIndex: number) => void
  isAlreadySolved?: boolean
  onSolved?: (quizId: string, archId: string) => void
  /** Stable shuffle seed for exam mode so options don't jump when switching back and forth */
  fixedSeed?: number
}

const OPTION_LETTERS = ['أ', 'ب', 'ج', 'د']

const CATEGORY_LABELS: Record<QuizCategory, string> = {
  concept: 'فهم المفهوم',
  trace: 'تتبع المسار',
  code: 'مقتطف كود وحزم',
  scenario: 'سيناريو عملي',
}

export function QuestionCard({
  question,
  mode = 'practice',
  examSelectedOriginalIndex = null,
  onExamSelect,
  isAlreadySolved = false,
  onSolved,
  fixedSeed,
}: QuestionCardProps) {
  const [shuffleSeed, setShuffleSeed] = useState(
    () => fixedSeed ?? Math.floor(Math.random() * 1000)
  )
  const [selectedPos, setSelectedPos] = useState<number | null>(null)
  const [revealedSolution, setRevealedSolution] = useState(false)
  const [showHint, setShowHint] = useState(false)

  useEffect(() => {
    setSelectedPos(null)
    setRevealedSolution(false)
    setShowHint(false)
    setShuffleSeed(fixedSeed ?? Math.floor(Math.random() * 1000))
  }, [question.id, fixedSeed])

  const shuffled = useMemo(
    () => shuffleQuizOptions(question, shuffleSeed),
    [question, shuffleSeed]
  )

  const diff: QuizDifficulty = question.difficulty ?? 'medium'
  const diffInfo = DIFFICULTY_META[diff]

  const selectedOption =
    mode === 'practice' && selectedPos !== null ? shuffled[selectedPos] : null
  const correctOption = shuffled.find((o) => o.isCorrect) ?? shuffled[0]

  const handleChoose = (pos: number) => {
    const picked = shuffled[pos]
    if (!picked) return
    if (mode === 'exam') {
      onExamSelect?.(question.id, picked.originalIndex)
      return
    }
    setSelectedPos(pos)
    if (picked.isCorrect) {
      onSolved?.(question.id, question.archId)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Difficulty + Category + Solved Badges */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
          <span className={`diff-badge diff-${diff}`}>
            {diffInfo.label} · {diffInfo.xp} XP
          </span>
          {question.category && (
            <span className="tag-chip">
              {question.category === 'code' ? <Code2 size={12} /> : <HelpCircle size={12} />}
              {CATEGORY_LABELS[question.category]}
            </span>
          )}
        </div>

        {mode === 'practice' && isAlreadySolved && (
          <span className="tag-chip" style={{ color: 'var(--status-success)' }}>
            <CheckCircle2 size={13} />
            تم الإتقان (+{diffInfo.xp} XP)
          </span>
        )}
      </div>

      {/* Question Text */}
      <h3 style={{ margin: 0, fontSize: '1.07rem', lineHeight: 1.75 }}>
        <GlossaryText text={question.question} />
      </h3>

      {/* Optional Code / Wire Snippet */}
      {question.codeSnippet && (
        <div className="quiz-snippet-box">
          <div className="quiz-snippet-head">
            <span>{question.codeSnippet.lang}</span>
            <span>Code / Wire Inspection</span>
          </div>
          <pre className="quiz-snippet-pre">{question.codeSnippet.code}</pre>
        </div>
      )}

      {/* Optional Socratic Hint (Practice Mode only) */}
      {mode === 'practice' && question.hint && (
        <div>
          {!showHint ? (
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setShowHint(true)}
              id={`hint-btn-${question.id}`}
            >
              <Lightbulb size={13} color="var(--status-warning)" />
              <span>أحتاج تلميحاً (Hint) قبل الإجابة</span>
            </button>
          ) : (
            <div className="hint-box">
              <Lightbulb size={16} color="var(--status-warning)" style={{ flexShrink: 0, marginTop: 3 }} />
              <div>
                <strong>تلميح لتوجيه تفكيرك:</strong> <GlossaryText text={question.hint} />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Shuffled 4 Choices */}
      <div className="options-grid" style={{ gridTemplateColumns: '1fr', margin: '4px 0' }}>
        {shuffled.map((opt, pos) => {
          let cls = 'choice-card'
          if (mode === 'exam') {
            if (examSelectedOriginalIndex === opt.originalIndex) cls += ' selected'
          } else {
            const isSelected = selectedPos === pos
            if (isSelected && opt.isCorrect) cls += ' correct'
            else if (isSelected && !opt.isCorrect) cls += ' incorrect'
            else if (revealedSolution && opt.isCorrect) cls += ' correct'
          }

          return (
            <button
              key={`${question.id}-${opt.originalIndex}`}
              type="button"
              className={cls}
              onClick={() => handleChoose(pos)}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <span
                  className="lesson-num-pill"
                  style={{
                    marginTop: 3,
                    minWidth: 24,
                    textAlign: 'center',
                    fontFamily: 'var(--font-sans)',
                  }}
                >
                  {OPTION_LETTERS[pos] ?? pos + 1}
                </span>
                <span style={{ fontWeight: 600, fontSize: '0.92rem' }}>{opt.text}</span>
              </div>
            </button>
          )
        })}
      </div>

      {/* Practice Mode Instant Tailored Per-Option Feedback */}
      {mode === 'practice' && selectedOption && (
        <div
          className="info-block"
          style={{
            background: selectedOption.isCorrect
              ? 'var(--status-success-soft)'
              : 'var(--status-danger-soft)',
            borderColor: selectedOption.isCorrect
              ? 'var(--status-success)'
              : 'var(--status-danger)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontWeight: 700,
              color: selectedOption.isCorrect ? 'var(--status-success)' : 'var(--status-danger)',
              marginBottom: 6,
            }}
          >
            {selectedOption.isCorrect ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
            <span>
              {selectedOption.isCorrect
                ? `أحسنت! (+${diffInfo.xp} XP) — لماذا هذه الإجابة صحيحة؟`
                : 'اختيار غير دقيق — لماذا هذا الخيار تحديداً خاطئ؟'}
            </span>
          </div>

          <p style={{ margin: '0 0 8px', color: 'var(--text-primary)', fontSize: '0.91rem' }}>
            <GlossaryText text={selectedOption.explanation} />
          </p>

          {selectedOption.isCorrect ? (
            <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              <strong>القاعدة الذهبية:</strong>{' '}
              <GlossaryText text={question.explanation.replace(/^القاعدة الذهبية:\s*/u, '')} />
            </p>
          ) : (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => {
                  setSelectedPos(null)
                  setRevealedSolution(false)
                }}
              >
                <RotateCcw size={13} />
                <span>حاول مرة أخرى بنفسك</span>
              </button>
              {!revealedSolution && (
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setRevealedSolution(true)}
                >
                  <Eye size={13} />
                  <span>اكشف الإجابة الصحيحة وشرحها</span>
                </button>
              )}
            </div>
          )}

          {!selectedOption.isCorrect && revealedSolution && correctOption && (
            <div
              style={{
                marginTop: 12,
                padding: 12,
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-surface-1)',
                border: '1px solid var(--status-success)',
              }}
            >
              <strong style={{ color: 'var(--status-success)', display: 'block', marginBottom: 4 }}>
                الإجابة الصحيحة: {correctOption.text}
              </strong>
              <p style={{ margin: 0, fontSize: '0.87rem', color: 'var(--text-secondary)' }}>
                <GlossaryText text={correctOption.explanation} />
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

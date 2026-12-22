import { CheckCircle2, Eye, HelpCircle, RotateCcw, XCircle } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { shuffleQuizOptions } from '../data/quizzes'
import type { QuizQuestion } from '../data/types'
import { GlossaryText } from './GlossaryText'

interface QuestionCardProps {
  question: QuizQuestion
  isAlreadySolved?: boolean
  onSolved?: (quizId: string, archId: string) => void
}

const OPTION_LETTERS = ['أ', 'ب', 'ج', 'د']

const CATEGORY_LABELS: Record<NonNullable<QuizQuestion['category']>, string> = {
  concept: 'فهم المفهوم',
  trace: 'تتبع المسار',
  scenario: 'سيناريو عملي',
}

export function QuestionCard({ question, isAlreadySolved = false, onSolved }: QuestionCardProps) {
  const [shuffleSeed, setShuffleSeed] = useState(() => Math.floor(Math.random() * 1000))
  const [selectedPos, setSelectedPos] = useState<number | null>(null)
  const [revealedSolution, setRevealedSolution] = useState(false)

  useEffect(() => {
    setSelectedPos(null)
    setRevealedSolution(false)
    setShuffleSeed(Math.floor(Math.random() * 1000))
  }, [question.id])

  const shuffled = useMemo(
    () => shuffleQuizOptions(question, shuffleSeed),
    [question, shuffleSeed]
  )

  const selectedOption = selectedPos !== null ? shuffled[selectedPos] : null
  const correctOption = shuffled.find((o) => o.isCorrect) ?? shuffled[0]

  const handleChoose = (pos: number) => {
    setSelectedPos(pos)
    const picked = shuffled[pos]
    if (picked?.isCorrect) {
      onSolved?.(question.id, question.archId)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {question.category && (
            <span className="tag-chip">
              <HelpCircle size={12} />
              {CATEGORY_LABELS[question.category]}
            </span>
          )}
          <span className="tag-chip" style={{ fontSize: '0.72rem' }}>
            ترتيب الخيارات مُبدّل عشوائياً
          </span>
        </div>
        {isAlreadySolved && (
          <span className="tag-chip" style={{ color: 'var(--status-success)' }}>
            <CheckCircle2 size={13} />
            تم الإتقان
          </span>
        )}
      </div>

      <h3 style={{ margin: 0, fontSize: '1.08rem', lineHeight: 1.7 }}>
        <GlossaryText text={question.question} />
      </h3>

      <div className="options-grid" style={{ gridTemplateColumns: '1fr', margin: '6px 0' }}>
        {shuffled.map((opt, pos) => {
          const isSelected = selectedPos === pos
          let cls = 'choice-card'
          if (isSelected && opt.isCorrect) cls += ' correct'
          else if (isSelected && !opt.isCorrect) cls += ' incorrect'
          else if (revealedSolution && opt.isCorrect) cls += ' correct'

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

      {selectedOption && (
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
                ? 'أحسنت! لماذا هذه الإجابة صحيحة؟'
                : 'اختيار غير دقيق — لماذا هذا الخيار تحديداً خاطئ؟'}
            </span>
          </div>

          <p style={{ margin: '0 0 8px', color: 'var(--text-primary)', fontSize: '0.91rem' }}>
            <GlossaryText text={selectedOption.explanation} />
          </p>

          {selectedOption.isCorrect ? (
            <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              <strong>القاعدة الذهبية:</strong> <GlossaryText text={question.explanation} />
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

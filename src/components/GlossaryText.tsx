import { BookOpen, X } from 'lucide-react'
import { useEffect, useState, type MouseEvent } from 'react'
import { GLOSSARY_BY_LOWER, GLOSSARY_ENTRIES, type GlossaryEntry } from '../data/glossary'

// Sort longest terms first so "Dependency Inversion" or "API Gateway" matches before shorter fragments
const TERM_PATTERN = new RegExp(
  `\\b(${GLOSSARY_ENTRIES.map((e) => e.term)
    .sort((a, b) => b.length - a.length)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|')})\\b`,
  'gi'
)

interface GlossaryTextProps {
  text: string
}

export function GlossaryText({ text }: GlossaryTextProps) {
  const [activeEntry, setActiveEntry] = useState<{
    entry: GlossaryEntry
    top: number
    left: number
  } | null>(null)

  useEffect(() => {
    if (!activeEntry) return
    const close = () => setActiveEntry(null)
    window.addEventListener('scroll', close, true)
    window.addEventListener('keydown', close)
    return () => {
      window.removeEventListener('scroll', close, true)
      window.removeEventListener('keydown', close)
    }
  }, [activeEntry])

  const parts = text.split(TERM_PATTERN)

  const openTerm = (termLower: string, e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    const entry = GLOSSARY_BY_LOWER[termLower]
    if (!entry) return
    const rect = e.currentTarget.getBoundingClientRect()
    const popWidth = 320
    const left = Math.max(12, Math.min(window.innerWidth - popWidth - 12, rect.left - popWidth / 2 + rect.width / 2))
    const top = rect.bottom + 8 + 190 > window.innerHeight ? Math.max(12, rect.top - 185) : rect.bottom + 8
    setActiveEntry({ entry, top, left })
  }

  const renderSegmentWithCode = (segment: string, baseKey: string) => {
    const codeParts = segment.split(/(`[^`]+`)/g)
    return codeParts.map((cp, ci) => {
      if (cp.startsWith('`') && cp.endsWith('`') && cp.length > 2) {
        return (
          <code
            key={`${baseKey}-c-${ci}`}
            className="mono"
            style={{
              padding: '1px 5px',
              borderRadius: 4,
              background: 'var(--bg-surface-2)',
              fontSize: '0.88em',
            }}
          >
            {cp.slice(1, -1)}
          </code>
        )
      }
      return <span key={`${baseKey}-t-${ci}`}>{cp}</span>
    })
  }

  return (
    <>
      {parts.map((part, idx) => {
        const match = GLOSSARY_BY_LOWER[part.toLowerCase()]
        if (!match) return <span key={idx}>{renderSegmentWithCode(part, String(idx))}</span>
        return (
          <span key={idx} className="glossary-term">
            <button
              type="button"
              className="glossary-trigger"
              onClick={(e) => openTerm(part.toLowerCase(), e)}
              title={`انقر لفهم معنى ${match.term}`}
            >
              {part}
            </button>
          </span>
        )
      })}

      {activeEntry && (
        <div
          className="glossary-popover"
          style={{ top: activeEntry.top, left: activeEntry.left }}
          role="dialog"
          aria-label={`شرح مصطلح ${activeEntry.entry.term}`}
        >
          <div className="glossary-popover-head">
            <strong style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.9rem' }}>
              <BookOpen size={14} color="var(--accent-primary)" />
              <span className="mono">{activeEntry.entry.term}</span>
            </strong>
            <button
              type="button"
              className="btn btn-icon btn-sm"
              style={{ width: 26, height: 26, padding: 2 }}
              onClick={() => setActiveEntry(null)}
              aria-label="إغلاق الشرح"
            >
              <X size={13} />
            </button>
          </div>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent-primary)', marginBottom: 4 }}>
            {activeEntry.entry.arabic}
          </div>
          <p style={{ margin: '0 0 8px', fontSize: '0.84rem', color: 'var(--text-primary)', lineHeight: 1.65 }}>
            {activeEntry.entry.simpleMeaning}
          </p>
          <div
            style={{
              fontSize: '0.79rem',
              color: 'var(--text-secondary)',
              padding: '7px 9px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-surface-2)',
            }}
          >
            <strong>مثال يومي:</strong> {activeEntry.entry.example}
          </div>
        </div>
      )}
    </>
  )
}

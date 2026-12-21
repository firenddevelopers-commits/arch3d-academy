import { Check, Copy } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import type { CodeExample } from '../data/types'

interface CodeWorkbenchProps {
  examples: CodeExample[]
}

const KEYWORDS = new Set([
  'export',
  'import',
  'from',
  'class',
  'interface',
  'type',
  'function',
  'async',
  'await',
  'return',
  'const',
  'let',
  'private',
  'public',
  'readonly',
  'new',
  'if',
  'else',
  'try',
  'catch',
  'finally',
  'throw',
  'switch',
  'case',
  'default',
  'def',
  'from',
  'with',
  'as',
  'for',
  'in',
  'func',
  'package',
  'struct',
  'defer',
  'range',
  'select',
  'syntax',
  'service',
  'rpc',
  'returns',
  'message',
  'stream',
  'enum',
  'sealed',
  'val',
  'data',
  'object',
  'fun',
  'when',
])

function highlightLine(line: string): ReactNode {
  const trimmed = line.trimStart()
  if (trimmed.startsWith('//') || trimmed.startsWith('#')) {
    return <span className="tok-cmt">{line}</span>
  }

  const tokens = line.split(/(\s+|[(){}[\].,:;<>]=?|'[^']*'|"[^"]*"|`[^`]*`)/g)
  return tokens.map((tok, i) => {
    if (!tok) return null
    if (
      (tok.startsWith("'") && tok.endsWith("'")) ||
      (tok.startsWith('"') && tok.endsWith('"')) ||
      (tok.startsWith('`') && tok.endsWith('`'))
    ) {
      return (
        <span key={i} className="tok-str">
          {tok}
        </span>
      )
    }
    if (KEYWORDS.has(tok)) {
      return (
        <span key={i} className="tok-kw">
          {tok}
        </span>
      )
    }
    if (/^\d+(\.\d+)?$/.test(tok)) {
      return (
        <span key={i} className="tok-num">
          {tok}
        </span>
      )
    }
    if (/^[A-Z][A-Za-z0-9_]+$/.test(tok)) {
      return (
        <span key={i} className="tok-type">
          {tok}
        </span>
      )
    }
    return <span key={i}>{tok}</span>
  })
}

export function CodeWorkbench({ examples }: CodeWorkbenchProps) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [copied, setCopied] = useState(false)

  const current = examples[activeIdx] ?? examples[0]
  if (!current) return null

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard might be unavailable in restricted contexts
    }
  }

  const lines = current.code.split('\n')

  return (
    <div className="code-workbench">
      <div className="code-tabs-header">
        <div className="code-lang-tabs" role="tablist" aria-label="لغات الكود">
          {examples.map((ex, idx) => (
            <button
              key={`${ex.lang}-${ex.filename}`}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              className={`code-lang-btn ${idx === activeIdx ? 'active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              {ex.lang} · {ex.filename}
            </button>
          ))}
        </div>
        <button type="button" className="btn btn-sm" onClick={handleCopy}>
          {copied ? <Check size={14} color="var(--status-success)" /> : <Copy size={14} />}
          <span>{copied ? 'تم النسخ' : 'نسخ الكود'}</span>
        </button>
      </div>

      <div className="code-explanation-strip">{current.summary}</div>

      <div className="code-pre-wrap">
        {lines.map((line, i) => (
          <div key={i} className="code-line">
            <span className="code-line-num">{i + 1}</span>
            <span style={{ whiteSpace: 'pre' }}>{highlightLine(line)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

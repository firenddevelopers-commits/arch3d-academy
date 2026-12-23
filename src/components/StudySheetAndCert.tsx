import { BookMarked, Printer } from 'lucide-react'
import { useMemo, useState } from 'react'
import nawahBilingualPrimary from '../assets/nawah/nawah-logo-bilingual-primary.svg'
import nawahBilingualReverse from '../assets/nawah/nawah-logo-bilingual-reverse.svg'
import { ALL_ARCHITECTURES, LAYER_META } from '../data'
import { PEDAGOGY_BY_ARCH_ID } from '../data/pedagogyContent'
import { ALL_QUIZZES, computeXpSummary, DIFFICULTY_META, DIFFICULTY_ORDER } from '../data/quizzes'
import type { ProgressState } from '../hooks/useProgress'

interface StudySheetAndCertProps {
  progress: ProgressState
  onOpenLesson: (archId: string) => void
}

export function StudySheetAndCert({ progress, onOpenLesson }: StudySheetAndCertProps) {
  const [studentName, setStudentName] = useState(() => {
    try {
      return window.localStorage.getItem('arch3d_student_name') ?? ''
    } catch {
      return ''
    }
  })

  const updateName = (name: string) => {
    setStudentName(name)
    try {
      window.localStorage.setItem('arch3d_student_name', name)
    } catch {
      // Ignore storage error
    }
  }

  const xpSummary = useMemo(
    () => computeXpSummary(progress.solvedQuizIds),
    [progress.solvedQuizIds]
  )

  const masteryPct = Math.round((progress.masteredArchIds.length / ALL_ARCHITECTURES.length) * 100)
  const quizPct = Math.round((progress.solvedQuizIds.length / ALL_QUIZZES.length) * 100)
  const todayFormatted = new Intl.DateTimeFormat('ar-EG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date())

  return (
    <section className="study-shell" aria-label="ملخص المراجعة الجامعي وشهادة الإتمام">
      <div className="lesson-header no-print">
        <div>
          <h1 className="lesson-title">ملخص المراجعة الجامعي وشهادة الإتمام</h1>
          <p className="lesson-summary">
            مرجع سريع من صفحة واحدة للمراجعة قبل الاختبارات الجامعية (جاهز للطباعة أو الحفظ كـ PDF)،
            مع شهادة إتمام تفاعلية تعرض رتبتك الهندسية ونقاط خبرتك (XP) وأعلى درجة امتحان.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => window.print()}>
          <Printer size={16} />
          <span>طباعة / حفظ كـ PDF</span>
        </button>
      </div>

      {/* Printable University Cheat Sheet */}
      <div className="comparison-table-wrap" style={{ marginBottom: 28 }}>
        <div
          style={{
            padding: '14px 18px',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            background: 'var(--bg-surface-2)',
          }}
        >
          <BookMarked size={17} color="var(--accent-primary)" />
          <strong>ورقة المراجعة السريعة لجميع المعماريات الـ 15 (Cheat Sheet)</strong>
        </div>
        <table className="comparison-table">
          <thead>
            <tr>
              <th>#</th>
              <th>المعمارية</th>
              <th>الطبقة</th>
              <th>التشبيه في سطر واحد</th>
              <th>متى أستخدمها؟</th>
              <th className="no-print">مراجعة</th>
            </tr>
          </thead>
          <tbody>
            {ALL_ARCHITECTURES.map((arch, idx) => {
              const ped = PEDAGOGY_BY_ARCH_ID[arch.id]
              const layer = LAYER_META[arch.layer]
              return (
                <tr key={arch.id}>
                  <td className="mono">{String(idx + 1).padStart(2, '0')}</td>
                  <td>
                    <strong className="mono">{arch.name}</strong>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{arch.nameAr}</div>
                  </td>
                  <td>
                    <span className={`tag-chip layer-${arch.layer}`}>{layer.title}</span>
                  </td>
                  <td>{ped?.analogyShort ?? arch.tagline}</td>
                  <td>{arch.benchmark.bestFor}</td>
                  <td className="no-print">
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => onOpenLesson(arch.id)}
                    >
                      افتح 3D
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Interactive Student Completion Certificate */}
      <div className="no-print info-block" style={{ marginBottom: 16 }}>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 6, maxWidth: 420 }}>
          <strong style={{ fontSize: '0.9rem' }}>
            اكتب اسمك الكامل ليظهر في شهادة الإتمام (محلياً في متصفحك فقط):
          </strong>
          <input
            type="text"
            value={studentName}
            onChange={(e) => updateName(e.target.value)}
            placeholder="مثال: أحمد محمد الصالح"
            style={{
              padding: '9px 12px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-default)',
              background: 'var(--bg-surface-1)',
              fontSize: '0.95rem',
            }}
          />
        </label>
      </div>

      <div className="certificate-frame">
        <div className="certificate-inner">
          <div className="cert-logo-wrap">
            <img
              src={nawahBilingualPrimary}
              alt="Nawah One · نواة ون"
              className="cert-logo-img cert-logo-light"
            />
            <img
              src={nawahBilingualReverse}
              alt="Nawah One · نواة ون"
              className="cert-logo-img cert-logo-dark"
            />
          </div>
          <div
            style={{
              fontWeight: 700,
              fontSize: '0.9rem',
              color: 'var(--text-muted)',
              marginBottom: 8,
            }}
          >
            مختبر المعماريات 3D — Arch3D Lab
          </div>
          <h2 style={{ margin: '6px 0 10px', fontSize: '1.65rem' }}>
            شهادة إتمام وإتقان معماريات البرمجة
          </h2>
          <p
            style={{
              margin: '0 auto 12px',
              maxWidth: 580,
              color: 'var(--text-secondary)',
              fontSize: '0.94rem',
            }}
          >
            تشهد هذه الوثيقة بأن الطالب / المهندس:
          </p>
          <div
            style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              color: 'var(--accent-primary)',
              margin: '10px 0 10px',
              borderBottom: '2px solid var(--border-default)',
              display: 'inline-block',
              padding: '0 24px 6px',
            }}
          >
            {studentName.trim() || 'اسم الطالب الجامعي'}
          </div>
          <div style={{ marginBottom: 14 }}>
            <span className="tag-chip" style={{ fontSize: '0.82rem', fontWeight: 700 }}>
              الرتبة الهندسية: {xpSummary.rank.title} · {xpSummary.totalXp} XP
            </span>
          </div>
          <p
            style={{
              margin: '0 auto 18px',
              maxWidth: 640,
              color: 'var(--text-secondary)',
              fontSize: '0.9rem',
            }}
          >
            قد درس وتدرّب عملياً على المعماريات البرمجية عبر الطبقات الثلاث من خلال المحاكاة ثلاثية
            الأبعاد وحل اختبارات الصعوبة المتدرجة وسيناريوهات الإنتاج.
          </p>

          <div className="recommendation-grid" style={{ maxWidth: 700, margin: '0 auto 16px' }}>
            <div className="metric-tile">
              <span className="metric-label">إتقان المعماريات</span>
              <span className="metric-value" style={{ textAlign: 'center', color: 'var(--status-success)' }}>
                {progress.masteredArchIds.length} / {ALL_ARCHITECTURES.length} ({masteryPct}%)
              </span>
            </div>
            <div className="metric-tile">
              <span className="metric-label">الأسئلة المجابة بدقة</span>
              <span className="metric-value" style={{ textAlign: 'center', color: 'var(--accent-primary)' }}>
                {progress.solvedQuizIds.length} / {ALL_QUIZZES.length} ({quizPct}%)
              </span>
            </div>
            <div className="metric-tile">
              <span className="metric-label">أعلى امتحان محاكى / التاريخ</span>
              <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                {progress.bestExamScorePct !== null ? `${progress.bestExamScorePct}% · ` : ''}
                {todayFormatted}
              </span>
            </div>
          </div>

          {/* 4-tier difficulty breakdown on certificate */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: 8,
              marginTop: 12,
            }}
          >
            {DIFFICULTY_ORDER.map((d) => {
              const s = xpSummary.byDifficulty[d]
              return (
                <span key={d} className={`diff-badge diff-${d}`}>
                  {DIFFICULTY_META[d].label}: {s.solved}/{s.total}
                </span>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

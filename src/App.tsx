import {
  BookOpen,
  CheckCircle2,
  Compass,
  FileText,
  GitCompare,
  GraduationCap,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import nawahLogoArPrimary from './assets/nawah/nawah-logo-horizontal-ar-primary.svg'
import nawahLogoArReverse from './assets/nawah/nawah-logo-horizontal-ar-reverse.svg'
import { ComparisonArena3D } from './components/ComparisonArena3D'
import { DecisionWizard } from './components/DecisionWizard'
import { FoundationsLesson } from './components/FoundationsLesson'
import { LessonWorkspace } from './components/LessonWorkspace'
import { QuizCenter } from './components/QuizCenter'
import { StudySheetAndCert } from './components/StudySheetAndCert'
import {
  ALL_ARCHITECTURES,
  ARCHITECTURES_BY_ID,
  LAYER_META,
  type ArchitectureLayer,
  type LearningDepth,
  type ThemeMode,
} from './data'
import { ALL_QUIZZES } from './data/quizzes'
import { useProgress } from './hooks/useProgress'

type AppMode = 'explore' | 'arena' | 'wizard' | 'quiz' | 'study'

export function App() {
  const [mode, setMode] = useState<AppMode>('explore')
  // Start fresh university students at Lesson 00 ("foundations") for maximum clarity!
  const [selectedLessonId, setSelectedLessonId] = useState<string>('foundations')
  const [depth, setDepth] = useState<LearningDepth>('beginner')
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return window.localStorage.getItem('arch3d_theme') === 'dark' ? 'dark' : 'light'
    } catch {
      return 'light'
    }
  })
  const [arenaSeedIds, setArenaSeedIds] = useState<string[] | undefined>(undefined)
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      window.localStorage.setItem('arch3d_theme', theme)
    } catch {
      // Ignore storage error
    }
  }, [theme])

  const {
    progress,
    markVisited,
    toggleMastered,
    recordQuizSolved,
    recordExamResult,
    incrementScenarioTested,
    resetProgress,
  } = useProgress()

  const activeArch = ARCHITECTURES_BY_ID[selectedLessonId] ?? null
  const lessonNumber = activeArch
    ? ALL_ARCHITECTURES.findIndex((a) => a.id === activeArch.id) + 1
    : 0
  const masteryPct = Math.round((progress.masteredArchIds.length / ALL_ARCHITECTURES.length) * 100)

  const filteredByLayer = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const match = (arch: (typeof ALL_ARCHITECTURES)[number]) =>
      !q ||
      arch.name.toLowerCase().includes(q) ||
      arch.fullName.toLowerCase().includes(q) ||
      arch.nameAr.toLowerCase().includes(q) ||
      arch.tagline.toLowerCase().includes(q)

    const layers: ArchitectureLayer[] = ['ui', 'api', 'system']
    return layers.map((layer) => ({
      layer,
      meta: LAYER_META[layer],
      items: ALL_ARCHITECTURES.filter((a) => a.layer === layer && match(a)),
    }))
  }, [searchQuery])

  const openLesson = (targetId: string) => {
    setSelectedLessonId(targetId)
    if (targetId !== 'foundations') {
      markVisited(targetId)
    }
    setMode('explore')
    setMobileSidebarOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openComparisonFor = (archId: string) => {
    const arch = ARCHITECTURES_BY_ID[archId]
    if (!arch) {
      setArenaSeedIds(undefined)
      setMode('arena')
      return
    }
    const peers = ALL_ARCHITECTURES.filter((a) => a.layer === arch.layer && a.id !== arch.id)
      .slice(0, 2)
      .map((a) => a.id)
    setArenaSeedIds([arch.id, ...peers])
    setMode('arena')
  }

  return (
    <div className="app-shell">
      {/* Top Navigation Bar */}
      <header className="topbar">
        <div className="brand-group">
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileSidebarOpen((v) => !v)}
            aria-label="فتح قائمة المعماريات"
          >
            {mobileSidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <div className="nawah-brand-lockup">
            <img
              src={theme === 'light' ? nawahLogoArPrimary : nawahLogoArReverse}
              alt="نواة ون — Nawah One"
              className="nawah-header-logo"
            />
          </div>
          <span className="brand-divider" aria-hidden="true" />
          <div className="brand-titles">
            <span className="brand-name">مختبر المعماريات 3D</span>
            <span className="brand-sub">Arch3D Lab · دليل جامعي تفاعلي</span>
          </div>
        </div>

        <nav className="main-nav" aria-label="التنقل الرئيسي">
          <button
            type="button"
            className={`nav-tab ${mode === 'explore' ? 'active' : ''}`}
            onClick={() => setMode('explore')}
            id="nav-explore"
          >
            <BookOpen size={15} />
            <span>المسار التعليمي</span>
          </button>
          <button
            type="button"
            className={`nav-tab ${mode === 'arena' ? 'active' : ''}`}
            onClick={() => setMode('arena')}
            id="nav-arena"
          >
            <GitCompare size={15} />
            <span>ساحة المقارنة 3D</span>
          </button>
          <button
            type="button"
            className={`nav-tab ${mode === 'wizard' ? 'active' : ''}`}
            onClick={() => setMode('wizard')}
            id="nav-wizard"
          >
            <Compass size={15} />
            <span>مرشد الاختيار</span>
          </button>
          <button
            type="button"
            className={`nav-tab ${mode === 'quiz' ? 'active' : ''}`}
            onClick={() => setMode('quiz')}
            id="nav-quiz"
          >
            <GraduationCap size={15} />
            <span>الاختبارات ({ALL_QUIZZES.length})</span>
          </button>
          <button
            type="button"
            className={`nav-tab ${mode === 'study' ? 'active' : ''}`}
            onClick={() => setMode('study')}
            id="nav-study"
          >
            <FileText size={15} />
            <span>ملخص وشهادة</span>
          </button>
        </nav>

        <div className="topbar-right">
          <button
            type="button"
            className="btn btn-icon"
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            title={theme === 'light' ? 'التبديل للوضع الليلي (Core Navy)' : 'التبديل للوضع النهاري'}
            aria-label="تبديل المظهر"
            id="theme-toggle-btn"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <div className="topbar-progress" title="نسبة إتقان المعماريات">
            <span style={{ color: 'var(--text-muted)' }}>الإتقان</span>
            <div className="progress-ring-bar">
              <div className="progress-ring-fill" style={{ width: `${masteryPct}%` }} />
            </div>
            <span className="mono" style={{ fontWeight: 700 }}>
              {progress.masteredArchIds.length}/{ALL_ARCHITECTURES.length}
            </span>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="app-body">
        {mobileSidebarOpen && (
          <div
            className="sidebar-backdrop"
            onClick={() => setMobileSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Numbered Learning Path Sidebar (00 -> 15) */}
        <aside className={`sidebar ${mobileSidebarOpen ? 'open' : ''}`} aria-label="خريطة المسار التعليمي">
          <div className="sidebar-search-wrap">
            <div className="search-input-box">
              <Search size={15} color="var(--text-dim)" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث: gRPC, MVP, JSON-RPC..."
                aria-label="بحث في المعماريات"
              />
            </div>
          </div>

          <div className="sidebar-list">
            {/* Lesson 00 Foundations */}
            <div>
              <div className="layer-group-header">
                <span>البداية الموصى بها</span>
                <span className="mono">00</span>
              </div>
              <button
                type="button"
                className={`arch-nav-item ${
                  mode === 'explore' && selectedLessonId === 'foundations' ? 'active' : ''
                }`}
                onClick={() => openLesson('foundations')}
                id="arch-link-foundations"
              >
                <span className="lesson-num-pill">00</span>
                <div className="arch-nav-info">
                  <span className="arch-nav-title">البداية من الصفر</span>
                  <span className="arch-nav-sub">السيرفر، الطلب، وخريطة الطبقات</span>
                </div>
              </button>
            </div>

            {filteredByLayer.map(({ layer, meta, items }) =>
              items.length > 0 ? (
                <div key={layer}>
                  <div className="layer-group-header">
                    <span>
                      <span className="layer-dot" style={{ background: meta.color }} />
                      {meta.title}
                    </span>
                    <span className="mono">{items.length}</span>
                  </div>
                  <div className="layer-items">
                    {items.map((arch) => {
                      const num = ALL_ARCHITECTURES.findIndex((a) => a.id === arch.id) + 1
                      const isActive = mode === 'explore' && arch.id === selectedLessonId
                      const mastered = progress.masteredArchIds.includes(arch.id)
                      return (
                        <button
                          key={arch.id}
                          type="button"
                          className={`arch-nav-item ${isActive ? 'active' : ''}`}
                          onClick={() => openLesson(arch.id)}
                          id={`arch-link-${arch.id}`}
                        >
                          <span className="lesson-num-pill">{String(num).padStart(2, '0')}</span>
                          <div className="arch-nav-info">
                            <span className="arch-nav-title">
                              <span className="mono">{arch.name}</span>
                            </span>
                            <span className="arch-nav-sub">{arch.nameAr}</span>
                          </div>
                          {mastered && <CheckCircle2 size={15} className="mastered-badge" />}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ) : null
            )}
          </div>
        </aside>

        {/* Main Workspace */}
        <main className="main-content">
          {mode === 'explore' &&
            (selectedLessonId === 'foundations' || !activeArch ? (
              <FoundationsLesson onStartPath={openLesson} />
            ) : (
              <LessonWorkspace
                architecture={activeArch}
                lessonNumber={lessonNumber}
                depth={depth}
                theme={theme}
                isMastered={progress.masteredArchIds.includes(activeArch.id)}
                solvedQuizIds={progress.solvedQuizIds}
                onChangeDepth={setDepth}
                onToggleMastered={toggleMastered}
                onRecordQuizSolved={recordQuizSolved}
                onScenarioTested={incrementScenarioTested}
                onOpenComparison={openComparisonFor}
                onNavigateLesson={openLesson}
              />
            ))}

          {mode === 'arena' && (
            <ComparisonArena3D
              key={arenaSeedIds?.join(',') ?? 'default-arena'}
              initialArchIds={arenaSeedIds}
              theme={theme}
              onOpenLesson={openLesson}
            />
          )}

          {mode === 'wizard' && (
            <DecisionWizard
              onOpenLesson={openLesson}
              onCompareStack={(ids) => {
                setArenaSeedIds(ids)
                setMode('arena')
              }}
            />
          )}

          {mode === 'quiz' && (
            <QuizCenter
              progress={progress}
              onRecordQuizSolved={recordQuizSolved}
              onRecordExamResult={recordExamResult}
              onResetProgress={resetProgress}
              onOpenLesson={openLesson}
            />
          )}

          {mode === 'study' && (
            <StudySheetAndCert progress={progress} onOpenLesson={openLesson} />
          )}
        </main>
      </div>
    </div>
  )
}

export default App

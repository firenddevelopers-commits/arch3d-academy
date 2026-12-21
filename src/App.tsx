import {
  Box,
  CheckCircle2,
  Compass,
  GitCompare,
  GraduationCap,
  Menu,
  Search,
  X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { ComparisonArena3D } from './components/ComparisonArena3D'
import { DecisionWizard } from './components/DecisionWizard'
import { LessonWorkspace } from './components/LessonWorkspace'
import { QuizCenter } from './components/QuizCenter'
import { ALL_ARCHITECTURES, ARCHITECTURES_BY_ID, LAYER_META, type ArchitectureLayer } from './data'
import { useProgress } from './hooks/useProgress'

type AppMode = 'explore' | 'arena' | 'wizard' | 'quiz'

export function App() {
  const [mode, setMode] = useState<AppMode>('explore')
  const [selectedArchId, setSelectedArchId] = useState<string>('mvp')
  const [arenaSeedIds, setArenaSeedIds] = useState<string[] | undefined>(undefined)
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  const {
    progress,
    markVisited,
    toggleMastered,
    recordQuizSolved,
    incrementScenarioTested,
    resetProgress,
  } = useProgress()

  const activeArch = ARCHITECTURES_BY_ID[selectedArchId] ?? ALL_ARCHITECTURES[0]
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

  const openLesson = (archId: string) => {
    setSelectedArchId(archId)
    markVisited(archId)
    setMode('explore')
    setMobileSidebarOpen(false)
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
          <div className="brand-mark" aria-hidden="true">
            <Box size={20} />
          </div>
          <div className="brand-titles">
            <span className="brand-name">مختبر المعماريات 3D</span>
            <span className="brand-sub">Arch3D Lab · 15 Architectures</span>
          </div>
        </div>

        <nav className="main-nav" aria-label="التنقل الرئيسي">
          <button
            type="button"
            className={`nav-tab ${mode === 'explore' ? 'active' : ''}`}
            onClick={() => setMode('explore')}
            id="nav-explore"
          >
            <Box size={15} />
            <span>استكشاف 3D</span>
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
            <span>الاختبارات</span>
          </button>
        </nav>

        <div className="topbar-progress" title="نسبة إتقان المعماريات">
          <span style={{ color: 'var(--text-muted)' }}>الإتقان</span>
          <div className="progress-ring-bar">
            <div className="progress-ring-fill" style={{ width: `${masteryPct}%` }} />
          </div>
          <span className="mono" style={{ fontWeight: 600 }}>
            {progress.masteredArchIds.length}/{ALL_ARCHITECTURES.length}
          </span>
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

        {/* RTL Architecture Catalog Sidebar */}
        <aside className={`sidebar ${mobileSidebarOpen ? 'open' : ''}`} aria-label="دليل المعماريات">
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
                      const isActive = mode === 'explore' && arch.id === activeArch.id
                      const mastered = progress.masteredArchIds.includes(arch.id)
                      return (
                        <button
                          key={arch.id}
                          type="button"
                          className={`arch-nav-item ${isActive ? 'active' : ''}`}
                          onClick={() => openLesson(arch.id)}
                          id={`arch-link-${arch.id}`}
                        >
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

        {/* Main Active Workspace */}
        <main className="main-content">
          {mode === 'explore' && (
            <LessonWorkspace
              architecture={activeArch}
              isMastered={progress.masteredArchIds.includes(activeArch.id)}
              solvedQuizIds={progress.solvedQuizIds}
              onToggleMastered={toggleMastered}
              onRecordQuizSolved={recordQuizSolved}
              onScenarioTested={incrementScenarioTested}
              onOpenComparison={openComparisonFor}
            />
          )}

          {mode === 'arena' && (
            <ComparisonArena3D
              key={arenaSeedIds?.join(',') ?? 'default-arena'}
              initialArchIds={arenaSeedIds}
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
              onResetProgress={resetProgress}
              onOpenLesson={openLesson}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default App

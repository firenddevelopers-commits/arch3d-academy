import { Binary, Cpu, Layers, Radio, X } from 'lucide-react'
import type { ArchitectureDef, Node3DDef, SimulationStep } from '../data/types'

interface PayloadInspectorProps {
  architecture: ArchitectureDef
  activeStep: SimulationStep | null
  selectedNode: Node3DDef | null
  highlighted?: boolean
  onClearNode: () => void
  onSelectNode: (id: string) => void
}

export function PayloadInspector({
  architecture,
  activeStep,
  selectedNode,
  highlighted = false,
  onClearNode,
  onSelectNode,
}: PayloadInspectorProps) {
  const payload = activeStep?.payload
  const maxComparisonBytes = payload?.comparison
    ? Math.max(...payload.comparison.map((c) => c.bytes), 1)
    : 1

  return (
    <aside
      className="inspector-panel"
      style={highlighted ? { borderColor: 'var(--accent-primary)' } : undefined}
      aria-label="فاحص الحزم والعقد الحي"
    >
      <div className="inspector-header">
        <div className="inspector-title">
          <Radio size={16} color="var(--accent-primary)" />
          <span>فاحص الحزم والعقد الحي</span>
        </div>
        <span className="tag-chip mono" style={{ fontSize: '0.7rem' }}>
          Wire Inspector
        </span>
      </div>

      <div className="inspector-body">
        {/* Selected 3D Node Inspector */}
        {selectedNode ? (
          <div className="node-inspector-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: '0.9rem' }}>
                <Cpu size={15} color={selectedNode.color} />
                <span className="mono">{selectedNode.label}</span>
                <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>
                  ({selectedNode.labelAr})
                </span>
              </strong>
              <button
                type="button"
                className="btn btn-icon btn-sm"
                onClick={onClearNode}
                title="إغلاق تفاصيل العقدة"
              >
                <X size={14} />
              </button>
            </div>
            <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              {selectedNode.role}
            </p>
            <ul className="clean-list" style={{ marginTop: 4, fontSize: '0.78rem' }}>
              {selectedNode.responsibilities.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {architecture.nodes.map((node) => (
              <button
                key={node.id}
                type="button"
                className="scenario-btn"
                onClick={() => onSelectNode(node.id)}
                title={`فحص عقدة ${node.labelAr}`}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    background: node.color,
                    display: 'inline-block',
                  }}
                />
                <span className="mono" style={{ fontSize: '0.72rem' }}>
                  {node.label}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Active Packet Telemetry */}
        {payload && activeStep ? (
          <>
            <div className="wire-metrics-row">
              <div className="metric-tile">
                <span className="metric-label">حجم الحزمة</span>
                <span className="metric-value" style={{ color: 'var(--accent-primary)' }}>
                  {payload.sizeBytes} B
                </span>
              </div>
              <div className="metric-tile">
                <span className="metric-label">زمن الخطوة</span>
                <span className="metric-value" style={{ color: 'var(--status-success)' }}>
                  {payload.latencyMs} ms
                </span>
              </div>
              <div className="metric-tile">
                <span className="metric-label">الصيغة</span>
                <span className="metric-value" style={{ fontSize: '0.75rem' }}>
                  {payload.format}
                </span>
              </div>
            </div>

            {payload.headers && (
              <div className="wire-code-block">
                <div className="wire-code-head">
                  <span>HEADERS / METADATA</span>
                  <span>{payload.protocol}</span>
                </div>
                <pre className="wire-code-pre">
                  {Object.entries(payload.headers)
                    .map(([k, v]) => `${k}: ${v}`)
                    .join('\n')}
                </pre>
              </div>
            )}

            <div className="wire-code-block">
              <div className="wire-code-head">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Layers size={13} />
                  PAYLOAD CONTENT
                </span>
                <span>{activeStep.packetLabel}</span>
              </div>
              <pre className="wire-code-pre">{payload.content}</pre>
            </div>

            {payload.binaryHex && (
              <div className="wire-code-block">
                <div className="wire-code-head">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: '#10b981' }}>
                    <Binary size={13} />
                    BINARY WIRE HEX
                  </span>
                  <span>Raw Bytes</span>
                </div>
                <pre className="wire-code-pre" style={{ color: '#86efac' }}>
                  {payload.binaryHex}
                </pre>
              </div>
            )}

            {payload.comparison && (
              <div className="size-comparison-bars">
                <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  مقارنة حجم الرسالة على الشبكة (Bytes)
                </div>
                {payload.comparison.map((item) => (
                  <div key={item.label} className="size-bar-row">
                    <div className="size-bar-meta">
                      <span className="mono">{item.label}</span>
                      <span className="mono">{item.bytes} B</span>
                    </div>
                    <div className="size-bar-track">
                      <div
                        className="size-bar-fill"
                        style={{
                          width: `${Math.max(8, (item.bytes / maxComparisonBytes) * 100)}%`,
                          background: item.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>
            شغّل أي سيناريو أو انقر على عقدة في المشهد ثلاثي الأبعاد لفحص حزم البيانات.
          </p>
        )}
      </div>
    </aside>
  )
}

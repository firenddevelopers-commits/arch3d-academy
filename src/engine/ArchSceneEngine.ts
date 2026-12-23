import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import type { ArchitectureDef, Edge3DDef, SimulationStep, ThemeMode } from '../data/types'
import { createPacketLabelSprite } from './labelSprites'
import { buildArchNode3D, buildPacketMesh, type BuiltNode3D } from './nodeGeometries'

export type CameraPresetMode = 'default' | 'top' | 'side'

interface BuiltEdge {
  def: Edge3DDef
  curve: THREE.CatmullRomCurve3
  mesh: THREE.Mesh
  baseMaterial: THREE.MeshBasicMaterial
}

export interface ArchSceneCallbacks {
  onSelectNode?: (nodeId: string | null) => void
  onPacketClick?: () => void
  onStepComplete?: (completedIndex: number) => void
}

export class ArchSceneEngine {
  private container: HTMLElement
  private scene: THREE.Scene
  private camera: THREE.PerspectiveCamera
  private renderer: THREE.WebGLRenderer
  private controls: OrbitControls
  private raycaster = new THREE.Raycaster()
  private pointer = new THREE.Vector2()

  private envGroup = new THREE.Group()
  private archGroup = new THREE.Group()
  private packetGroup = new THREE.Group()
  private trailMeshes: THREE.Mesh[] = []

  private builtNodes = new Map<string, BuiltNode3D>()
  private builtEdges: BuiltEdge[] = []
  private currentArch: ArchitectureDef | null = null
  private currentStep: SimulationStep | null = null
  private currentStepIndex = 0
  private completedEdgeKeys = new Set<string>()
  private activeCurve: THREE.CatmullRomCurve3 | null = null
  private activePacketObj: THREE.Group | null = null
  private theme: ThemeMode = 'light'

  private isPlaying = true
  private speed = 1
  private stepProgress = 0
  private stepDelivered = false
  private selectedNodeId: string | null = null
  private hoveredNodeId: string | null = null
  private targetCameraPos: THREE.Vector3 | null = null
  private targetLookAt: THREE.Vector3 | null = null

  private rafId: number | null = null
  private lastTime = 0
  private elapsed = 0
  private disposed = false
  private callbacks: ArchSceneCallbacks
  private resizeObserver: ResizeObserver

  constructor(container: HTMLElement, callbacks: ArchSceneCallbacks = {}, theme: ThemeMode = 'light') {
    this.container = container
    this.callbacks = callbacks
    this.theme = theme

    this.scene = new THREE.Scene()

    const width = Math.max(container.clientWidth, 300)
    const height = Math.max(container.clientHeight, 240)
    this.camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 120)
    this.camera.position.set(0, 5.2, 10.6)

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    this.renderer.setSize(width, height)
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.05
    container.appendChild(this.renderer.domElement)

    this.controls = new OrbitControls(this.camera, this.renderer.domElement)
    this.controls.enableDamping = true
    this.controls.dampingFactor = 0.07
    this.controls.minDistance = 4.5
    this.controls.maxDistance = 24
    this.controls.maxPolarAngle = Math.PI / 2 - 0.06
    this.controls.target.set(0, 0.3, 0)

    this.scene.add(this.envGroup)
    this.scene.add(this.archGroup)
    this.scene.add(this.packetGroup)
    this.applyEnvironmentTheme(theme)

    this.renderer.domElement.addEventListener('pointerdown', this.handlePointerDown)
    this.renderer.domElement.addEventListener('pointermove', this.handlePointerMove)

    this.resizeObserver = new ResizeObserver(() => this.handleResize())
    this.resizeObserver.observe(container)

    this.lastTime = performance.now()
    this.animate(this.lastTime)
  }

  private applyEnvironmentTheme(theme: ThemeMode) {
    this.clearGroup(this.envGroup)
    const bgHex = theme === 'light' ? '#eef2f9' : '#09152e'
    this.scene.background = new THREE.Color(bgHex)
    this.scene.fog = new THREE.FogExp2(bgHex, 0.016)

    if (theme === 'light') {
      // Nawah One Mist studio lighting (cool, structured, quiet)
      const hemi = new THREE.HemisphereLight('#ffffff', '#cfd7e6', 1.25)
      this.envGroup.add(hemi)
      const key = new THREE.DirectionalLight('#ffffff', 1.15)
      key.position.set(7, 14, 9)
      this.envGroup.add(key)
      const fill = new THREE.DirectionalLight('#cfdaef', 0.6)
      fill.position.set(-8, 6, -6)
      this.envGroup.add(fill)

      const grid = new THREE.GridHelper(28, 28, '#bec4cd', '#d9e1ef')
      grid.position.y = -1.65
      ;(grid.material as THREE.Material).transparent = true
      ;(grid.material as THREE.Material).opacity = 0.72
      this.envGroup.add(grid)

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(6.6, 6.66, 72),
        new THREE.MeshBasicMaterial({ color: '#8ca4d0', transparent: true, opacity: 0.6, side: THREE.DoubleSide })
      )
      ring.rotation.x = -Math.PI / 2
      ring.position.y = -1.64
      this.envGroup.add(ring)
    } else {
      // Nawah One Core Navy dark studio (#09152E)
      const hemi = new THREE.HemisphereLight('#cfdaef', '#09152e', 0.95)
      this.envGroup.add(hemi)
      const key = new THREE.DirectionalLight('#ffffff', 1.15)
      key.position.set(6, 12, 8)
      this.envGroup.add(key)
      const rim = new THREE.PointLight('#60b8d5', 1.3, 28)
      rim.position.set(-7, 5, -5)
      this.envGroup.add(rim)

      const grid = new THREE.GridHelper(28, 28, '#1c2e52', '#12203e')
      grid.position.y = -1.65
      ;(grid.material as THREE.Material).transparent = true
      ;(grid.material as THREE.Material).opacity = 0.68
      this.envGroup.add(grid)
    }
  }

  public setTheme(theme: ThemeMode) {
    if (this.theme === theme) return
    this.theme = theme
    this.applyEnvironmentTheme(theme)
    if (this.currentArch) {
      const arch = this.currentArch
      const step = this.currentStep
      const stepIdx = this.currentStepIndex
      const completed = Array.from(this.completedEdgeKeys)
      this.loadArchitecture(arch)
      this.completedEdgeKeys = new Set(completed)
      this.setStep(step, stepIdx, [])
    }
  }

  public loadArchitecture(arch: ArchitectureDef) {
    this.currentArch = arch
    this.clearGroup(this.archGroup)
    this.clearGroup(this.packetGroup)
    this.builtNodes.clear()
    this.builtEdges = []
    this.completedEdgeKeys.clear()
    this.trailMeshes = []
    this.activePacketObj = null
    this.selectedNodeId = null

    for (const nodeDef of arch.nodes) {
      const built = buildArchNode3D(nodeDef, this.theme)
      this.builtNodes.set(nodeDef.id, built)
      this.archGroup.add(built.group)
    }

    const baseEdgeColor = this.theme === 'light' ? '#a4abb7' : '#273a62'

    for (const edgeDef of arch.edges) {
      const fromNode = this.builtNodes.get(edgeDef.from)
      const toNode = this.builtNodes.get(edgeDef.to)
      if (!fromNode || !toNode) continue

      const start = fromNode.group.position.clone()
      const end = toNode.group.position.clone()
      const mid = start.clone().lerp(end, 0.5)
      mid.y += edgeDef.curveHeight ?? 0.45

      const curve = new THREE.CatmullRomCurve3([start, mid, end])
      const tubeGeo = new THREE.TubeGeometry(curve, 32, edgeDef.dashed ? 0.032 : 0.046, 8, false)
      const baseMat = new THREE.MeshBasicMaterial({
        color: baseEdgeColor,
        transparent: true,
        opacity: edgeDef.dashed ? 0.45 : 0.65,
      })
      const tubeMesh = new THREE.Mesh(tubeGeo, baseMat)
      this.archGroup.add(tubeMesh)
      this.builtEdges.push({ def: edgeDef, curve, mesh: tubeMesh, baseMaterial: baseMat })
    }

    this.setCameraPreset('default')
  }

  private edgeKey(a: string, b: string) {
    return a < b ? `${a}::${b}` : `${b}::${a}`
  }

  public setStep(
    step: SimulationStep | null,
    stepIndex: number,
    priorSteps: SimulationStep[] = []
  ) {
    this.currentStep = step
    this.currentStepIndex = stepIndex
    this.stepProgress = 0
    this.stepDelivered = false

    this.completedEdgeKeys.clear()
    for (const ps of priorSteps) {
      this.completedEdgeKeys.add(this.edgeKey(ps.from, ps.to))
    }

    const baseEdgeColor = this.theme === 'light' ? '#a4abb7' : '#273a62'
    const doneEdgeColor = this.theme === 'light' ? '#2fa7c9' : '#60b8d5'

    for (const edge of this.builtEdges) {
      const isDone = this.completedEdgeKeys.has(this.edgeKey(edge.def.from, edge.def.to))
      edge.baseMaterial.color.set(isDone ? doneEdgeColor : baseEdgeColor)
      edge.baseMaterial.opacity = isDone ? 0.85 : edge.def.dashed ? 0.42 : 0.6
    }

    for (const node of this.builtNodes.values()) {
      ;(node.arrivalRing.material as THREE.MeshBasicMaterial).opacity = 0
    }

    this.clearGroup(this.packetGroup)
    this.trailMeshes = []
    this.activePacketObj = null
    this.activeCurve = null

    if (!step) return

    const fromNode = this.builtNodes.get(step.from)
    const toNode = this.builtNodes.get(step.to)
    if (!fromNode || !toNode) return

    const matchingEdge = this.builtEdges.find(
      (e) =>
        (e.def.from === step.from && e.def.to === step.to) ||
        (e.def.from === step.to && e.def.to === step.from)
    )

    const start = fromNode.group.position.clone()
    const end = toNode.group.position.clone()
    const mid = start.clone().lerp(end, 0.5)
    mid.y += matchingEdge?.def.curveHeight ?? 0.65

    this.activeCurve = new THREE.CatmullRomCurve3([start, mid, end])

    const { group: packetObj, colorHex } = buildPacketMesh(step.packetVisual, this.theme)
    const label = createPacketLabelSprite(step.packetLabel, colorHex, this.theme)
    label.position.set(0, 0.62, 0)
    packetObj.add(label)
    packetObj.position.copy(start)

    this.activePacketObj = packetObj
    this.packetGroup.add(packetObj)

    for (let i = 0; i < 5; i++) {
      const size = Math.max(0.06, 0.16 - i * 0.024)
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(size, 10, 10),
        new THREE.MeshBasicMaterial({
          color: colorHex,
          transparent: true,
          opacity: 0.6 - i * 0.1,
        })
      )
      dot.position.copy(start)
      this.trailMeshes.push(dot)
      this.packetGroup.add(dot)
    }

    if (matchingEdge) {
      matchingEdge.baseMaterial.color.set(colorHex)
      matchingEdge.baseMaterial.opacity = 0.96
    }
  }

  public setPlayback(isPlaying: boolean, speed: number) {
    this.isPlaying = isPlaying
    this.speed = speed
  }

  public selectNode(nodeId: string | null) {
    this.selectedNodeId = nodeId
    for (const [id, node] of this.builtNodes.entries()) {
      const mat = node.selectionRing.material as THREE.MeshBasicMaterial
      mat.opacity = id === nodeId ? 0.92 : 0
    }
  }

  public setCameraPreset(mode: CameraPresetMode) {
    const preset = this.currentArch?.cameraPreset ?? [0, 5.2, 10.6]
    const aspect = Math.max(0.65, this.camera.aspect || 1.3)
    const zoomFactor = aspect < 1.25 ? Math.min(1.65, 1.32 / aspect) : 1

    if (mode === 'top') {
      this.targetCameraPos = new THREE.Vector3(0, 13.5 * zoomFactor, 2.2 * zoomFactor)
      this.targetLookAt = new THREE.Vector3(0, 0, 0)
    } else if (mode === 'side') {
      this.targetCameraPos = new THREE.Vector3(9.8 * zoomFactor, 3.8 * zoomFactor, 7.6 * zoomFactor)
      this.targetLookAt = new THREE.Vector3(0, 0.3, 0)
    } else {
      this.targetCameraPos = new THREE.Vector3(
        preset[0] * zoomFactor,
        preset[1] * zoomFactor,
        preset[2] * zoomFactor
      )
      this.targetLookAt = new THREE.Vector3(0, 0.25, 0)
    }
  }

  private getRaycastHit(event: PointerEvent): { nodeId?: string; isPacket?: boolean } | null {
    const rect = this.renderer.domElement.getBoundingClientRect()
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
    this.raycaster.setFromCamera(this.pointer, this.camera)

    if (this.activePacketObj) {
      const packetHits = this.raycaster.intersectObject(this.activePacketObj, true)
      if (packetHits.length > 0) return { isPacket: true }
    }

    const targets: THREE.Object3D[] = []
    for (const node of this.builtNodes.values()) {
      targets.push(...node.interactiveMeshes)
    }
    const hits = this.raycaster.intersectObjects(targets, false)
    if (hits.length > 0) {
      const nodeId = hits[0].object.userData.nodeId as string | undefined
      if (nodeId) return { nodeId }
    }
    return null
  }

  private handlePointerDown = (event: PointerEvent) => {
    this.targetCameraPos = null
    this.targetLookAt = null

    const hit = this.getRaycastHit(event)
    if (hit?.isPacket) {
      this.callbacks.onPacketClick?.()
      return
    }
    if (hit?.nodeId) {
      this.selectNode(hit.nodeId)
      this.callbacks.onSelectNode?.(hit.nodeId)
    }
  }

  private handlePointerMove = (event: PointerEvent) => {
    const hit = this.getRaycastHit(event)
    this.hoveredNodeId = hit?.nodeId ?? null
    this.renderer.domElement.style.cursor = hit ? 'pointer' : 'grab'
  }

  private handleResize() {
    if (this.disposed) return
    const width = Math.max(this.container.clientWidth, 240)
    const height = Math.max(this.container.clientHeight, 200)
    this.camera.aspect = width / height
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(width, height)
  }

  private animate = (now: number) => {
    if (this.disposed) return
    this.rafId = requestAnimationFrame(this.animate)

    const dt = Math.min((now - this.lastTime) / 1000, 0.08)
    this.lastTime = now
    this.elapsed += dt

    if (this.targetCameraPos && this.targetLookAt) {
      this.camera.position.lerp(this.targetCameraPos, Math.min(1, dt * 5.2))
      this.controls.target.lerp(this.targetLookAt, Math.min(1, dt * 5.2))
      if (this.camera.position.distanceTo(this.targetCameraPos) < 0.04) {
        this.targetCameraPos = null
        this.targetLookAt = null
      }
    }

    let idx = 0
    for (const [id, node] of this.builtNodes.entries()) {
      idx += 1
      if (!node.isRing) {
        node.group.position.y = node.baseY + Math.sin(this.elapsed * 1.4 + idx * 0.9) * 0.055
      }
      const spinCore = node.group.getObjectByName('spinCore')
      if (spinCore) {
        spinCore.rotation.y += dt * 0.85
        spinCore.rotation.x += dt * 0.3
      }
      const isActiveEndpoint =
        this.currentStep && (this.currentStep.from === id || this.currentStep.to === id)
      const targetScale =
        id === this.selectedNodeId || id === this.hoveredNodeId
          ? 1.08
          : isActiveEndpoint
            ? 1.04
            : 1.0
      const baseScale = this.currentArch?.nodes.find((n) => n.id === id)?.scale ?? 1
      const desired = baseScale * targetScale
      node.group.scale.lerp(new THREE.Vector3(desired, desired, desired), Math.min(1, dt * 8))
    }

    if (this.activeCurve && this.activePacketObj && this.currentStep) {
      const durationSec = Math.max(0.55, (this.currentStep.durationMs || 900) / 1000)
      if (this.isPlaying && !this.stepDelivered) {
        this.stepProgress += (dt * this.speed) / durationSec
      }

      const clampedT = Math.min(1, Math.max(0, this.stepProgress))
      const easedT = clampedT < 0.5 ? 2 * clampedT * clampedT : 1 - Math.pow(-2 * clampedT + 2, 2) / 2
      const pos = this.activeCurve.getPoint(easedT)
      this.activePacketObj.position.copy(pos)
      this.activePacketObj.children[0].rotation.y += dt * 2.4
      this.activePacketObj.children[0].rotation.x += dt * 1.3

      this.trailMeshes.forEach((dot, i) => {
        const trailT = Math.max(0, easedT - (i + 1) * 0.042)
        dot.position.copy(this.activeCurve!.getPoint(trailT))
      })

      // Arrival pulse at destination node
      const destNode = this.builtNodes.get(this.currentStep.to)
      if (destNode) {
        const arrMat = destNode.arrivalRing.material as THREE.MeshBasicMaterial
        if (clampedT > 0.82) {
          const pulse = 0.5 + 0.5 * Math.sin(this.elapsed * 9)
          arrMat.opacity = 0.55 + pulse * 0.35
          arrMat.color.set(this.currentStep.isError ? '#be123c' : '#15803d')
        } else {
          arrMat.opacity = 0
        }
      }

      if (this.isPlaying && !this.stepDelivered && this.stepProgress >= 1.15) {
        this.stepDelivered = true
        this.callbacks.onStepComplete?.(this.currentStepIndex)
      }
    }

    this.controls.update()
    this.renderer.render(this.scene, this.camera)
  }

  private clearGroup(group: THREE.Group) {
    while (group.children.length > 0) {
      const child = group.children[0]
      group.remove(child)
      child.traverse((obj) => {
        const mesh = obj as THREE.Mesh
        if (mesh.geometry) mesh.geometry.dispose()
        if (mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
          mats.forEach((m) => {
            const spriteMat = m as THREE.SpriteMaterial
            if (spriteMat.map) spriteMat.map.dispose()
            m.dispose()
          })
        }
      })
    }
  }

  public dispose() {
    this.disposed = true
    if (this.rafId !== null) cancelAnimationFrame(this.rafId)
    this.resizeObserver.disconnect()
    this.renderer.domElement.removeEventListener('pointerdown', this.handlePointerDown)
    this.renderer.domElement.removeEventListener('pointermove', this.handlePointerMove)
    this.clearGroup(this.envGroup)
    this.clearGroup(this.archGroup)
    this.clearGroup(this.packetGroup)
    this.controls.dispose()
    this.renderer.dispose()
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement)
    }
  }
}

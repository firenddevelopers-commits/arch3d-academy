import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import type { ArchitectureDef, Edge3DDef, SimulationStep } from '../data/types'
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

  private archGroup = new THREE.Group()
  private packetGroup = new THREE.Group()
  private trailMeshes: THREE.Mesh[] = []

  private builtNodes = new Map<string, BuiltNode3D>()
  private builtEdges: BuiltEdge[] = []
  private currentArch: ArchitectureDef | null = null
  private currentStep: SimulationStep | null = null
  private currentStepIndex = 0
  private activeCurve: THREE.CatmullRomCurve3 | null = null
  private activePacketObj: THREE.Group | null = null

  private isPlaying = true
  private speed = 1
  private stepProgress = 0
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

  constructor(container: HTMLElement, callbacks: ArchSceneCallbacks = {}) {
    this.container = container
    this.callbacks = callbacks

    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color('#050912')
    this.scene.fog = new THREE.FogExp2('#050912', 0.026)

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
    this.renderer.toneMappingExposure = 1.15
    container.appendChild(this.renderer.domElement)

    this.controls = new OrbitControls(this.camera, this.renderer.domElement)
    this.controls.enableDamping = true
    this.controls.dampingFactor = 0.07
    this.controls.minDistance = 4.5
    this.controls.maxDistance = 24
    this.controls.maxPolarAngle = Math.PI / 2 - 0.06
    this.controls.target.set(0, 0.3, 0)

    this.setupLightingAndBlueprint()
    this.scene.add(this.archGroup)
    this.scene.add(this.packetGroup)

    this.renderer.domElement.addEventListener('pointerdown', this.handlePointerDown)
    this.renderer.domElement.addEventListener('pointermove', this.handlePointerMove)

    this.resizeObserver = new ResizeObserver(() => this.handleResize())
    this.resizeObserver.observe(container)

    this.lastTime = performance.now()
    this.animate(this.lastTime)
  }

  private setupLightingAndBlueprint() {
    const hemi = new THREE.HemisphereLight('#7dd3fc', '#0b1120', 0.9)
    this.scene.add(hemi)

    const keyLight = new THREE.DirectionalLight('#f8fafc', 1.35)
    keyLight.position.set(6, 12, 8)
    this.scene.add(keyLight)

    const cyanRim = new THREE.PointLight('#38bdf8', 2.2, 30)
    cyanRim.position.set(-7, 5, -5)
    this.scene.add(cyanRim)

    const amberFill = new THREE.PointLight('#f59e0b', 1.4, 28)
    amberFill.position.set(7, 4, 6)
    this.scene.add(amberFill)

    // Architectural Blueprint 3D Floor Grid
    const grid = new THREE.GridHelper(28, 28, '#1e3a5f', '#0d192c')
    grid.position.y = -1.65
    ;(grid.material as THREE.Material).transparent = true
    ;(grid.material as THREE.Material).opacity = 0.55
    this.scene.add(grid)

    // Subtle circular lab platform ring
    const platformRing = new THREE.Mesh(
      new THREE.RingGeometry(6.6, 6.68, 72),
      new THREE.MeshBasicMaterial({
        color: '#1e3a5f',
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide,
      })
    )
    platformRing.rotation.x = -Math.PI / 2
    platformRing.position.y = -1.64
    this.scene.add(platformRing)
  }

  public loadArchitecture(arch: ArchitectureDef) {
    this.currentArch = arch
    this.clearGroup(this.archGroup)
    this.clearGroup(this.packetGroup)
    this.builtNodes.clear()
    this.builtEdges = []
    this.trailMeshes = []
    this.activePacketObj = null
    this.selectedNodeId = null

    // Build all 3D nodes
    for (const nodeDef of arch.nodes) {
      const built = buildArchNode3D(nodeDef)
      this.builtNodes.set(nodeDef.id, built)
      this.archGroup.add(built.group)
    }

    // Build curved 3D edges
    for (const edgeDef of arch.edges) {
      const fromNode = this.builtNodes.get(edgeDef.from)
      const toNode = this.builtNodes.get(edgeDef.to)
      if (!fromNode || !toNode) continue

      const start = fromNode.group.position.clone()
      const end = toNode.group.position.clone()
      const mid = start.clone().lerp(end, 0.5)
      mid.y += edgeDef.curveHeight ?? 0.45

      const curve = new THREE.CatmullRomCurve3([start, mid, end])
      const tubeGeo = new THREE.TubeGeometry(curve, 32, edgeDef.dashed ? 0.032 : 0.048, 8, false)
      const baseMat = new THREE.MeshBasicMaterial({
        color: edgeDef.color ?? '#334155',
        transparent: true,
        opacity: edgeDef.dashed ? 0.45 : 0.65,
      })
      const tubeMesh = new THREE.Mesh(tubeGeo, baseMat)
      this.archGroup.add(tubeMesh)
      this.builtEdges.push({ def: edgeDef, curve, mesh: tubeMesh, baseMaterial: baseMat })
    }

    this.setCameraPreset('default')
  }

  public setStep(step: SimulationStep | null, stepIndex: number) {
    this.currentStep = step
    this.currentStepIndex = stepIndex
    this.stepProgress = 0

    // Reset edge styles
    for (const edge of this.builtEdges) {
      edge.baseMaterial.color.set(edge.def.color ?? '#334155')
      edge.baseMaterial.opacity = edge.def.dashed ? 0.42 : 0.62
    }

    this.clearGroup(this.packetGroup)
    this.trailMeshes = []
    this.activePacketObj = null
    this.activeCurve = null

    if (!step) return

    const fromNode = this.builtNodes.get(step.from)
    const toNode = this.builtNodes.get(step.to)
    if (!fromNode || !toNode) return

    // Highlight matching edge if present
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

    const { group: packetObj, colorHex } = buildPacketMesh(step.packetVisual)
    const label = createPacketLabelSprite(step.packetLabel, colorHex)
    label.position.set(0, 0.62, 0)
    packetObj.add(label)
    packetObj.position.copy(start)

    this.activePacketObj = packetObj
    this.packetGroup.add(packetObj)

    // Create 5 glowing trailing particles behind the packet
    for (let i = 0; i < 5; i++) {
      const size = Math.max(0.06, 0.16 - i * 0.024)
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(size, 10, 10),
        new THREE.MeshBasicMaterial({
          color: colorHex,
          transparent: true,
          opacity: 0.65 - i * 0.11,
        })
      )
      dot.position.copy(start)
      this.trailMeshes.push(dot)
      this.packetGroup.add(dot)
    }

    if (matchingEdge) {
      matchingEdge.baseMaterial.color.set(colorHex)
      matchingEdge.baseMaterial.opacity = 0.95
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
    // Cancel camera tween if user manually interacts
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
    const nextHover = hit?.nodeId ?? null
    this.hoveredNodeId = nextHover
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

    // Smooth camera preset interpolation
    if (this.targetCameraPos && this.targetLookAt) {
      this.camera.position.lerp(this.targetCameraPos, Math.min(1, dt * 5.2))
      this.controls.target.lerp(this.targetLookAt, Math.min(1, dt * 5.2))
      if (this.camera.position.distanceTo(this.targetCameraPos) < 0.04) {
        this.targetCameraPos = null
        this.targetLookAt = null
      }
    }

    // Subtle floating motion & core rotation for 3D nodes
    let idx = 0
    for (const [id, node] of this.builtNodes.entries()) {
      idx += 1
      if (!node.isRing) {
        node.group.position.y = node.baseY + Math.sin(this.elapsed * 1.6 + idx * 0.9) * 0.07
      }
      const spinCore = node.group.getObjectByName('spinCore')
      if (spinCore) {
        spinCore.rotation.y += dt * 0.9
        spinCore.rotation.x += dt * 0.35
      }
      const isActiveEndpoint =
        this.currentStep && (this.currentStep.from === id || this.currentStep.to === id)
      const targetScale =
        id === this.selectedNodeId || id === this.hoveredNodeId
          ? 1.09
          : isActiveEndpoint
            ? 1.04
            : 1.0
      const baseScale = this.currentArch?.nodes.find((n) => n.id === id)?.scale ?? 1
      const desired = baseScale * targetScale
      node.group.scale.lerp(new THREE.Vector3(desired, desired, desired), Math.min(1, dt * 8))
    }

    // Animate 3D Data Packet along active curve
    if (this.activeCurve && this.activePacketObj && this.currentStep) {
      const durationSec = Math.max(0.45, (this.currentStep.durationMs || 900) / 1000)
      if (this.isPlaying) {
        this.stepProgress += (dt * this.speed) / durationSec
      }

      const clampedT = Math.min(1, Math.max(0, this.stepProgress))
      // Smooth ease-in-out
      const easedT = clampedT < 0.5 ? 2 * clampedT * clampedT : 1 - Math.pow(-2 * clampedT + 2, 2) / 2
      const pos = this.activeCurve.getPoint(easedT)
      this.activePacketObj.position.copy(pos)
      this.activePacketObj.children[0].rotation.y += dt * 2.8
      this.activePacketObj.children[0].rotation.x += dt * 1.6

      // Trailing glowing particles
      this.trailMeshes.forEach((dot, i) => {
        const trailT = Math.max(0, easedT - (i + 1) * 0.042)
        dot.position.copy(this.activeCurve!.getPoint(trailT))
      })

      if (this.isPlaying && this.stepProgress >= 1.18) {
        this.stepProgress = 0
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
    this.clearGroup(this.archGroup)
    this.clearGroup(this.packetGroup)
    this.controls.dispose()
    this.renderer.dispose()
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement)
    }
  }
}

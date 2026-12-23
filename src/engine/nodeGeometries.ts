import * as THREE from 'three'
import type { Node3DDef, PacketVisual, ThemeMode } from '../data/types'
import { createNodeLabelSprite } from './labelSprites'

/** Map legacy bright neon colors into Nawah One studio colors */
function adaptStudioColor(hex: string, theme: ThemeMode): string {
  const lower = hex.toLowerCase()
  if (theme === 'dark') {
    const darkMap: Record<string, string> = {
      '#38bdf8': '#60b8d5',
      '#0ea5e9': '#60b8d5',
      '#10b981': '#8cb99b',
      '#f59e0b': '#ddab7d',
      '#6366f1': '#8ca4d0',
      '#818cf8': '#adbfe0',
      '#64748b': '#a4abb7',
    }
    return darkMap[lower] ?? hex
  }
  const lightMap: Record<string, string> = {
    '#38bdf8': '#4d6fb0',
    '#0ea5e9': '#187290',
    '#10b981': '#267b4c',
    '#f59e0b': '#944d04',
    '#6366f1': '#405d95',
    '#818cf8': '#4d6fb0',
    '#64748b': '#5b6577',
  }
  return lightMap[lower] ?? hex
}

function addEdgeHighlight(mesh: THREE.Mesh, color: THREE.Color, opacity = 0.45) {
  const edges = new THREE.EdgesGeometry(mesh.geometry)
  const line = new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({ color, transparent: true, opacity })
  )
  mesh.add(line)
}

export interface BuiltNode3D {
  id: string
  group: THREE.Group
  interactiveMeshes: THREE.Object3D[]
  selectionRing: THREE.Mesh
  arrivalRing: THREE.Mesh
  accentColor: THREE.Color
  baseY: number
  isRing: boolean
}

export function buildArchNode3D(def: Node3DDef, theme: ThemeMode = 'light'): BuiltNode3D {
  const group = new THREE.Group()
  group.position.set(def.position[0], def.position[1], def.position[2])
  const scale = def.scale ?? 1
  group.scale.setScalar(scale)

  const colorHex = adaptStudioColor(def.color, theme)
  const accent = new THREE.Color(colorHex)

  // Matte architectural ceramic / Nawah Navy studio materials
  const bodyMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(theme === 'light' ? '#ffffff' : '#12203e'),
    metalness: theme === 'light' ? 0.08 : 0.3,
    roughness: theme === 'light' ? 0.48 : 0.38,
    emissive: theme === 'light' ? accent.clone().multiplyScalar(0.04) : accent.clone().multiplyScalar(0.12),
  })

  const accentMat = new THREE.MeshStandardMaterial({
    color: accent,
    emissive: accent,
    emissiveIntensity: theme === 'light' ? 0.14 : 0.34,
    metalness: 0.18,
    roughness: 0.35,
    transparent: true,
    opacity: 0.94,
  })

  const interactiveMeshes: THREE.Object3D[] = []
  let labelOffsetY = 1.48
  let isRing = false

  switch (def.shape) {
    case 'client': {
      const screen = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.92, 0.16), bodyMat)
      screen.position.y = 0.25
      addEdgeHighlight(screen, accent, 0.65)
      const face = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 0.72), accentMat)
      face.position.set(0, 0.25, 0.09)
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.38, 0.44, 14), bodyMat)
      stand.position.y = -0.35
      group.add(screen, face, stand)
      interactiveMeshes.push(screen, face)
      labelOffsetY = 1.28
      break
    }
    case 'ui': {
      const back = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.02, 0.14), bodyMat)
      addEdgeHighlight(back, accent, 0.65)
      const headerBar = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.18, 0.16), accentMat)
      headerBar.position.set(0, 0.3, 0.06)
      const cardA = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.42, 0.14), accentMat.clone())
      ;(cardA.material as THREE.MeshStandardMaterial).opacity = 0.52
      cardA.position.set(-0.32, -0.15, 0.07)
      const cardB = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.42, 0.14), accentMat.clone())
      ;(cardB.material as THREE.MeshStandardMaterial).opacity = 0.34
      cardB.position.set(0.32, -0.15, 0.07)
      group.add(back, headerBar, cardA, cardB)
      interactiveMeshes.push(back, headerBar)
      labelOffsetY = 1.28
      break
    }
    case 'logic': {
      const cage = new THREE.Mesh(
        new THREE.BoxGeometry(1.12, 1.12, 1.12),
        new THREE.MeshStandardMaterial({
          color: theme === 'light' ? '#f1f6fe' : '#1b2a4a',
          transparent: true,
          opacity: theme === 'light' ? 0.62 : 0.52,
          metalness: 0.1,
          roughness: 0.4,
        })
      )
      addEdgeHighlight(cage, accent, 0.8)
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), accentMat)
      core.name = 'spinCore'
      group.add(cage, core)
      interactiveMeshes.push(cage, core)
      labelOffsetY = 1.32
      break
    }
    case 'service': {
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.74, 1.34, 6), bodyMat)
      addEdgeHighlight(tower, accent, 0.65)
      const bandTop = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.05, 8, 24), accentMat)
      bandTop.rotation.x = Math.PI / 2
      bandTop.position.y = 0.38
      const bandMid = new THREE.Mesh(new THREE.TorusGeometry(0.73, 0.04, 8, 24), accentMat)
      bandMid.rotation.x = Math.PI / 2
      bandMid.position.y = -0.1
      group.add(tower, bandTop, bandMid)
      interactiveMeshes.push(tower)
      labelOffsetY = 1.38
      break
    }
    case 'database': {
      for (const y of [-0.42, 0, 0.42]) {
        const disk = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.3, 24), bodyMat)
        disk.position.y = y
        addEdgeHighlight(disk, accent, 0.55)
        group.add(disk)
        interactiveMeshes.push(disk)
      }
      for (const y of [-0.21, 0.21]) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.69, 0.04, 8, 28), accentMat)
        ring.rotation.x = Math.PI / 2
        ring.position.y = y
        group.add(ring)
      }
      labelOffsetY = 1.32
      break
    }
    case 'gateway': {
      const portal = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.14, 6, 6), bodyMat)
      addEdgeHighlight(portal, accent, 0.8)
      const inner = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.05, 8, 24), accentMat)
      inner.name = 'spinCore'
      group.add(portal, inner)
      interactiveMeshes.push(portal, inner)
      labelOffsetY = 1.35
      break
    }
    case 'broker': {
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 1.75, 20), bodyMat)
      drum.rotation.z = Math.PI / 2
      addEdgeHighlight(drum, accent, 0.65)
      for (const x of [-0.55, 0, 0.55]) {
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.05, 8, 24), accentMat)
        band.rotation.y = Math.PI / 2
        band.position.x = x
        group.add(band)
      }
      group.add(drum)
      interactiveMeshes.push(drum)
      labelOffsetY = 1.32
      break
    }
    case 'function': {
      const spark = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), accentMat)
      spark.name = 'spinCore'
      addEdgeHighlight(spark, new THREE.Color(theme === 'light' ? '#1f1c18' : '#ffffff'), 0.4)
      const orbit = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.04, 8, 28), accentMat)
      orbit.rotation.x = Math.PI / 2.4
      group.add(spark, orbit)
      interactiveMeshes.push(spark, orbit)
      labelOffsetY = 1.35
      break
    }
    case 'ring': {
      isRing = true
      const radius = def.ringRadius ?? 1.4
      const torus = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.095, 14, 64),
        new THREE.MeshStandardMaterial({
          color: accent,
          emissive: accent,
          emissiveIntensity: theme === 'light' ? 0.1 : 0.3,
          transparent: true,
          opacity: 0.82,
          metalness: 0.15,
          roughness: 0.35,
        })
      )
      torus.rotation.x = Math.PI / 2
      const disc = new THREE.Mesh(
        new THREE.RingGeometry(Math.max(0.1, radius - 0.35), radius, 48),
        new THREE.MeshBasicMaterial({
          color: accent,
          transparent: true,
          opacity: theme === 'light' ? 0.07 : 0.1,
          side: THREE.DoubleSide,
        })
      )
      disc.rotation.x = -Math.PI / 2
      group.add(torus, disc)
      interactiveMeshes.push(torus)
      labelOffsetY = radius > 2.2 ? 0.55 : 0.95
      break
    }
  }

  for (const obj of interactiveMeshes) {
    obj.userData.nodeId = def.id
  }

  // Selection ring (Nawah Blue)
  const selRadius = isRing ? (def.ringRadius ?? 1.4) + 0.22 : 1.05
  const selectionRing = new THREE.Mesh(
    new THREE.RingGeometry(selRadius - 0.09, selRadius, 40),
    new THREE.MeshBasicMaterial({
      color: theme === 'light' ? '#4d6fb0' : '#8ca4d0',
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    })
  )
  selectionRing.rotation.x = -Math.PI / 2
  selectionRing.position.y = isRing ? 0.04 : -0.78
  group.add(selectionRing)

  // Arrival pulse ring (Nawah Signal Cyan — highlights destination node when packet lands)
  const arrivalRing = new THREE.Mesh(
    new THREE.RingGeometry(selRadius - 0.14, selRadius + 0.05, 40),
    new THREE.MeshBasicMaterial({
      color: theme === 'light' ? '#2fa7c9' : '#60b8d5',
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    })
  )
  arrivalRing.rotation.x = -Math.PI / 2
  arrivalRing.position.y = isRing ? 0.06 : -0.74
  group.add(arrivalRing)

  // Floating bilingual label
  const labelSprite = createNodeLabelSprite(def.label, def.labelAr, colorHex, theme)
  if (isRing) {
    const r = def.ringRadius ?? 1.4
    if (r >= 3.6) {
      labelSprite.position.set(0, 0.55, r * 0.92)
    } else if (r >= 2.4) {
      labelSprite.position.set(-r * 0.72, 0.65, -r * 0.68)
    } else if (r >= 1.5) {
      labelSprite.position.set(r * 0.78, 0.85, -r * 0.65)
    } else {
      labelSprite.position.set(0, labelOffsetY, 0)
    }
  } else {
    labelSprite.position.set(0, labelOffsetY, 0)
  }
  group.add(labelSprite)

  return {
    id: def.id,
    group,
    interactiveMeshes,
    selectionRing,
    arrivalRing,
    accentColor: accent,
    baseY: def.position[1],
    isRing,
  }
}

export function buildPacketMesh(
  visual: PacketVisual,
  theme: ThemeMode = 'light'
): { group: THREE.Group; colorHex: string } {
  const group = new THREE.Group()
  let colorHex = theme === 'light' ? '#2fa7c9' : '#60b8d5'
  let mesh: THREE.Mesh

  switch (visual) {
    case 'binary': {
      colorHex = theme === 'light' ? '#267b4c' : '#8cb99b'
      mesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.25, 0),
        new THREE.MeshStandardMaterial({
          color: colorHex,
          emissive: colorHex,
          emissiveIntensity: theme === 'light' ? 0.22 : 0.6,
          roughness: 0.28,
        })
      )
      break
    }
    case 'error': {
      colorHex = theme === 'light' ? '#b63b35' : '#e19890'
      mesh = new THREE.Mesh(
        new THREE.TetrahedronGeometry(0.32, 0),
        new THREE.MeshStandardMaterial({
          color: colorHex,
          emissive: colorHex,
          emissiveIntensity: theme === 'light' ? 0.28 : 0.7,
          roughness: 0.28,
        })
      )
      break
    }
    case 'event': {
      colorHex = theme === 'light' ? '#c37a38' : '#ddab7d'
      mesh = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.26, 0),
        new THREE.MeshStandardMaterial({
          color: colorHex,
          emissive: colorHex,
          emissiveIntensity: theme === 'light' ? 0.22 : 0.6,
        })
      )
      break
    }
    case 'stream': {
      colorHex = theme === 'light' ? '#2fa7c9' : '#60b8d5'
      mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.23, 16, 16),
        new THREE.MeshStandardMaterial({
          color: colorHex,
          emissive: colorHex,
          emissiveIntensity: theme === 'light' ? 0.24 : 0.65,
        })
      )
      break
    }
    case 'state': {
      colorHex = theme === 'light' ? '#4d6fb0' : '#8ca4d0'
      mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 16, 16),
        new THREE.MeshStandardMaterial({
          color: colorHex,
          emissive: colorHex,
          emissiveIntensity: theme === 'light' ? 0.22 : 0.65,
        })
      )
      break
    }
    case 'json':
    default: {
      colorHex = theme === 'light' ? '#2fa7c9' : '#60b8d5'
      mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.36, 0.36),
        new THREE.MeshStandardMaterial({
          color: colorHex,
          emissive: colorHex,
          emissiveIntensity: theme === 'light' ? 0.22 : 0.62,
          roughness: 0.28,
        })
      )
      addEdgeHighlight(mesh, new THREE.Color('#ffffff'), 0.7)
      break
    }
  }

  mesh.userData.isPacket = true
  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 14, 14),
    new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: theme === 'light' ? 0.18 : 0.24,
    })
  )
  halo.userData.isPacket = true
  group.add(mesh, halo)

  return { group, colorHex }
}

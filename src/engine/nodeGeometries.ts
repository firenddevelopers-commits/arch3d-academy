import * as THREE from 'three'
import type { Node3DDef, PacketVisual } from '../data/types'
import { createNodeLabelSprite } from './labelSprites'

function addEdgeHighlight(mesh: THREE.Mesh, color: THREE.Color, opacity = 0.6) {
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
  accentColor: THREE.Color
  baseY: number
  isRing: boolean
}

export function buildArchNode3D(def: Node3DDef): BuiltNode3D {
  const group = new THREE.Group()
  group.position.set(def.position[0], def.position[1], def.position[2])
  const scale = def.scale ?? 1
  group.scale.setScalar(scale)

  const accent = new THREE.Color(def.color)
  const darkMetal = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#0f1a2e'),
    metalness: 0.45,
    roughness: 0.3,
    emissive: accent.clone().multiplyScalar(0.18),
  })
  const glowMat = new THREE.MeshStandardMaterial({
    color: accent,
    emissive: accent,
    emissiveIntensity: 0.55,
    metalness: 0.25,
    roughness: 0.2,
    transparent: true,
    opacity: 0.88,
  })

  const interactiveMeshes: THREE.Object3D[] = []
  let labelOffsetY = 1.45
  let isRing = false

  switch (def.shape) {
    case 'client': {
      // Modern display screen + base stand
      const screen = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.9, 0.14), darkMetal)
      screen.position.y = 0.25
      addEdgeHighlight(screen, accent, 0.85)
      const face = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 0.72), glowMat)
      face.position.set(0, 0.25, 0.08)
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.36, 0.45, 12), darkMetal)
      stand.position.y = -0.35
      group.add(screen, face, stand)
      interactiveMeshes.push(screen, face)
      labelOffsetY = 1.25
      break
    }
    case 'ui': {
      // Layered floating UI cards
      const back = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.0, 0.12), darkMetal)
      addEdgeHighlight(back, accent, 0.8)
      const headerBar = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.18, 0.16), glowMat)
      headerBar.position.set(0, 0.3, 0.06)
      const cardA = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.42, 0.14), glowMat.clone())
      ;(cardA.material as THREE.MeshStandardMaterial).opacity = 0.5
      cardA.position.set(-0.32, -0.15, 0.07)
      const cardB = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.42, 0.14), glowMat.clone())
      ;(cardB.material as THREE.MeshStandardMaterial).opacity = 0.35
      cardB.position.set(0.32, -0.15, 0.07)
      group.add(back, headerBar, cardA, cardB)
      interactiveMeshes.push(back, headerBar)
      labelOffsetY = 1.25
      break
    }
    case 'logic': {
      // Precision cube cage + glowing octahedron core
      const cage = new THREE.Mesh(
        new THREE.BoxGeometry(1.12, 1.12, 1.12),
        new THREE.MeshStandardMaterial({
          color: '#0e172a',
          transparent: true,
          opacity: 0.45,
          metalness: 0.5,
          roughness: 0.25,
        })
      )
      addEdgeHighlight(cage, accent, 0.9)
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), glowMat)
      core.name = 'spinCore'
      group.add(cage, core)
      interactiveMeshes.push(cage, core)
      labelOffsetY = 1.3
      break
    }
    case 'service': {
      // Hexagonal server tower with glowing rings
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.74, 1.35, 6), darkMetal)
      addEdgeHighlight(tower, accent, 0.85)
      const bandTop = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.045, 8, 24), glowMat)
      bandTop.rotation.x = Math.PI / 2
      bandTop.position.y = 0.38
      const bandMid = new THREE.Mesh(new THREE.TorusGeometry(0.73, 0.035, 8, 24), glowMat)
      bandMid.rotation.x = Math.PI / 2
      bandMid.position.y = -0.1
      group.add(tower, bandTop, bandMid)
      interactiveMeshes.push(tower)
      labelOffsetY = 1.38
      break
    }
    case 'database': {
      // Stacked 3-disk database cylinder
      for (const y of [-0.42, 0, 0.42]) {
        const disk = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.3, 24), darkMetal)
        disk.position.y = y
        addEdgeHighlight(disk, accent, 0.7)
        group.add(disk)
        interactiveMeshes.push(disk)
      }
      for (const y of [-0.21, 0.21]) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.69, 0.035, 8, 28), glowMat)
        ring.rotation.x = Math.PI / 2
        ring.position.y = y
        group.add(ring)
      }
      labelOffsetY = 1.32
      break
    }
    case 'gateway': {
      // Architectural hexagonal portal
      const portal = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.14, 6, 6), darkMetal)
      addEdgeHighlight(portal, accent, 0.95)
      const inner = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.045, 8, 24), glowMat)
      inner.name = 'spinCore'
      group.add(portal, inner)
      interactiveMeshes.push(portal, inner)
      labelOffsetY = 1.35
      break
    }
    case 'broker': {
      // Horizontal Kafka-style event log drum
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 1.75, 20), darkMetal)
      drum.rotation.z = Math.PI / 2
      addEdgeHighlight(drum, accent, 0.85)
      for (const x of [-0.55, 0, 0.55]) {
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.045, 8, 24), glowMat)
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
      // Serverless diamond spark + orbital ring
      const spark = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), glowMat)
      spark.name = 'spinCore'
      addEdgeHighlight(spark, new THREE.Color('#ffffff'), 0.65)
      const orbit = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.035, 8, 28), glowMat)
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
        new THREE.TorusGeometry(radius, 0.09, 14, 64),
        new THREE.MeshStandardMaterial({
          color: accent,
          emissive: accent,
          emissiveIntensity: 0.4,
          transparent: true,
          opacity: 0.78,
          metalness: 0.3,
          roughness: 0.25,
        })
      )
      torus.rotation.x = Math.PI / 2
      const disc = new THREE.Mesh(
        new THREE.RingGeometry(Math.max(0.1, radius - 0.35), radius, 48),
        new THREE.MeshBasicMaterial({
          color: accent,
          transparent: true,
          opacity: 0.08,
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

  // Tag every interactive mesh with nodeId for raycasting
  for (const obj of interactiveMeshes) {
    obj.userData.nodeId = def.id
  }

  // Selection ring beneath/around the node
  const selRadius = isRing ? (def.ringRadius ?? 1.4) + 0.22 : 1.05
  const selectionRing = new THREE.Mesh(
    new THREE.RingGeometry(selRadius - 0.08, selRadius, 40),
    new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    })
  )
  selectionRing.rotation.x = -Math.PI / 2
  selectionRing.position.y = isRing ? 0.04 : -0.78
  group.add(selectionRing)

  // Floating bilingual label
  const labelSprite = createNodeLabelSprite(def.label, def.labelAr, def.color)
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
    accentColor: accent,
    baseY: def.position[1],
    isRing,
  }
}

export function buildPacketMesh(visual: PacketVisual): { group: THREE.Group; colorHex: string } {
  const group = new THREE.Group()
  let colorHex = '#38bdf8'
  let mesh: THREE.Mesh

  switch (visual) {
    case 'binary': {
      colorHex = '#10b981'
      mesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.24, 0),
        new THREE.MeshStandardMaterial({
          color: colorHex,
          emissive: colorHex,
          emissiveIntensity: 0.95,
          metalness: 0.2,
          roughness: 0.15,
        })
      )
      break
    }
    case 'error': {
      colorHex = '#f43f5e'
      mesh = new THREE.Mesh(
        new THREE.TetrahedronGeometry(0.32, 0),
        new THREE.MeshStandardMaterial({
          color: colorHex,
          emissive: colorHex,
          emissiveIntensity: 1.1,
          roughness: 0.2,
        })
      )
      break
    }
    case 'event': {
      colorHex = '#f59e0b'
      mesh = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.26, 0),
        new THREE.MeshStandardMaterial({
          color: colorHex,
          emissive: colorHex,
          emissiveIntensity: 0.95,
        })
      )
      break
    }
    case 'stream': {
      colorHex = '#22d3ee'
      mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 16, 16),
        new THREE.MeshStandardMaterial({
          color: colorHex,
          emissive: colorHex,
          emissiveIntensity: 1.0,
        })
      )
      break
    }
    case 'state': {
      colorHex = '#818cf8'
      mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 16, 16),
        new THREE.MeshStandardMaterial({
          color: colorHex,
          emissive: colorHex,
          emissiveIntensity: 0.9,
        })
      )
      break
    }
    case 'json':
    default: {
      colorHex = '#38bdf8'
      mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.36, 0.36),
        new THREE.MeshStandardMaterial({
          color: colorHex,
          emissive: colorHex,
          emissiveIntensity: 0.85,
          roughness: 0.2,
        })
      )
      addEdgeHighlight(mesh, new THREE.Color('#ffffff'), 0.8)
      break
    }
  }

  mesh.userData.isPacket = true
  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 14, 14),
    new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.22,
    })
  )
  halo.userData.isPacket = true
  group.add(mesh, halo)

  return { group, colorHex }
}

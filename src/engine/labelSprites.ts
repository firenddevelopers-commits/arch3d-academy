import * as THREE from 'three'
import type { ThemeMode } from '../data/types'

export function createNodeLabelSprite(
  titleEn: string,
  subtitleAr: string,
  accentColor: string,
  theme: ThemeMode = 'light'
): THREE.Sprite {
  const canvas = document.createElement('canvas')
  canvas.width = 520
  canvas.height = 150
  const ctx = canvas.getContext('2d')

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    const padX = 16
    const padY = 14
    const w = canvas.width - padX * 2
    const h = canvas.height - padY * 2
    const r = 22

    ctx.beginPath()
    ctx.roundRect(padX, padY, w, h, r)
    ctx.fillStyle = theme === 'light' ? 'rgba(255, 253, 249, 0.96)' : 'rgba(29, 27, 24, 0.94)'
    ctx.fill()
    ctx.lineWidth = 4
    ctx.strokeStyle = accentColor
    ctx.stroke()

    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '700 33px "JetBrains Mono", "Segoe UI", monospace'
    ctx.fillStyle = theme === 'light' ? '#1f1c18' : '#f2eee6'
    ctx.fillText(titleEn, canvas.width / 2, 56)

    ctx.font = '600 28px "IBM Plex Sans Arabic", "Segoe UI", Tahoma, sans-serif'
    ctx.fillStyle = theme === 'light' ? '#575046' : '#b5ada0'
    ctx.fillText(subtitleAr, canvas.width / 2, 104)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.minFilter = THREE.LinearFilter
  texture.needsUpdate = true

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  })

  const sprite = new THREE.Sprite(material)
  sprite.scale.set(2.55, 0.74, 1)
  sprite.renderOrder = 20
  return sprite
}

export function createPacketLabelSprite(
  text: string,
  color: string,
  theme: ThemeMode = 'light'
): THREE.Sprite {
  const canvas = document.createElement('canvas')
  canvas.width = 540
  canvas.height = 98
  const ctx = canvas.getContext('2d')

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.beginPath()
    ctx.roundRect(12, 12, canvas.width - 24, canvas.height - 24, 18)
    ctx.fillStyle = theme === 'light' ? 'rgba(31, 28, 24, 0.94)' : 'rgba(244, 240, 232, 0.96)'
    ctx.fill()
    ctx.lineWidth = 4
    ctx.strokeStyle = color
    ctx.stroke()

    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '600 26px "JetBrains Mono", monospace'
    ctx.fillStyle = theme === 'light' ? '#faf7f2' : '#1f1c18'
    ctx.fillText(text.slice(0, 34), canvas.width / 2, canvas.height / 2)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.minFilter = THREE.LinearFilter
  texture.needsUpdate = true

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  })
  const sprite = new THREE.Sprite(material)
  sprite.scale.set(2.45, 0.45, 1)
  sprite.renderOrder = 30
  return sprite
}

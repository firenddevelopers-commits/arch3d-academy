import * as THREE from 'three'

export function createNodeLabelSprite(
  titleEn: string,
  subtitleAr: string,
  accentColor: string
): THREE.Sprite {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 148
  const ctx = canvas.getContext('2d')

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Rounded dark translucent pill backdrop
    const padX = 16
    const padY = 14
    const w = canvas.width - padX * 2
    const h = canvas.height - padY * 2
    const r = 22

    ctx.beginPath()
    ctx.moveTo(padX + r, padY)
    ctx.lineTo(padX + w - r, padY)
    ctx.quadraticCurveTo(padX + w, padY, padX + w, padY + r)
    ctx.lineTo(padX + w, padY + h - r)
    ctx.quadraticCurveTo(padX + w, padY + h, padX + w - r, padY + h)
    ctx.lineTo(padX + r, padY + h)
    ctx.quadraticCurveTo(padX, padY + h, padX, padY + h - r)
    ctx.lineTo(padX, padY + r)
    ctx.quadraticCurveTo(padX, padY, padX + r, padY)
    ctx.closePath()

    ctx.fillStyle = 'rgba(7, 12, 24, 0.88)'
    ctx.fill()
    ctx.lineWidth = 3
    ctx.strokeStyle = accentColor
    ctx.stroke()

    // English technical title
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '700 34px "JetBrains Mono", "Segoe UI", monospace'
    ctx.fillStyle = '#f8fafc'
    ctx.fillText(titleEn, canvas.width / 2, 56)

    // Arabic role label
    ctx.font = '600 28px "IBM Plex Sans Arabic", "Segoe UI", Tahoma, sans-serif'
    ctx.fillStyle = '#94a3b8'
    ctx.fillText(subtitleAr, canvas.width / 2, 102)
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
  sprite.scale.set(2.5, 0.72, 1)
  sprite.renderOrder = 20
  return sprite
}

export function createPacketLabelSprite(text: string, color: string): THREE.Sprite {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 96
  const ctx = canvas.getContext('2d')

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    const r = 18
    ctx.beginPath()
    ctx.roundRect(12, 12, canvas.width - 24, canvas.height - 24, r)
    ctx.fillStyle = 'rgba(5, 10, 20, 0.92)'
    ctx.fill()
    ctx.lineWidth = 3
    ctx.strokeStyle = color
    ctx.stroke()

    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '600 26px "JetBrains Mono", monospace'
    ctx.fillStyle = '#f8fafc'
    ctx.fillText(text.slice(0, 32), canvas.width / 2, canvas.height / 2)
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
  sprite.scale.set(2.35, 0.44, 1)
  sprite.renderOrder = 30
  return sprite
}

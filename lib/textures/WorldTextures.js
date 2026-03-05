export function createWorldTextures(scene) {
  // Sky
  const skyGfx = scene.make.graphics({ x: 0, y: 0, add: false })
  skyGfx.fillGradientStyle(0x0a0a1a, 0x0a0a1a, 0x1a0a2e, 0x1a0a2e, 1)
  skyGfx.fillRect(0, 0, 900, 550)
  skyGfx.generateTexture('sky', 900, 550)
  skyGfx.destroy()

  // Stone
  const stoneGfx = scene.make.graphics({ x: 0, y: 0, add: false })
  stoneGfx.fillStyle(0x2a2a3a)
  stoneGfx.fillRect(0, 0, 48, 48)
  stoneGfx.lineStyle(1, 0x1a1a28, 1)
  stoneGfx.strokeRect(0, 0, 48, 48)
  stoneGfx.fillStyle(0x252535)
  stoneGfx.fillRect(2, 2, 20, 20)
  stoneGfx.fillRect(26, 26, 20, 20)
  stoneGfx.generateTexture('stone', 48, 48)
  stoneGfx.destroy()

  // Torch
  const tGfx = scene.make.graphics({ x: 0, y: 0, add: false })
  tGfx.fillStyle(0x5a3a1a)
  tGfx.fillRect(5, 10, 6, 14)
  tGfx.fillStyle(0xff6600)
  tGfx.fillTriangle(2, 12, 14, 12, 8, 0)
  tGfx.fillStyle(0xffaa00)
  tGfx.fillTriangle(4, 12, 12, 12, 8, 3)
  tGfx.fillStyle(0xffff00)
  tGfx.fillTriangle(6, 12, 10, 12, 8, 6)
  tGfx.generateTexture('torch', 16, 24)
  tGfx.destroy()

  // Coin
  const cGfx = scene.make.graphics({ x: 0, y: 0, add: false })
  cGfx.fillStyle(0xc9a84c)
  cGfx.fillCircle(8, 8, 7)
  cGfx.fillStyle(0xf0c96a)
  cGfx.fillCircle(8, 8, 4)
  cGfx.fillStyle(0xffd700)
  cGfx.fillCircle(8, 8, 2)
  cGfx.generateTexture('coin', 16, 16)
  cGfx.destroy()

  // Alert icon
  const dGfx = scene.make.graphics({ x: 0, y: 0, add: false })
  dGfx.fillStyle(0xff2200)
  dGfx.fillTriangle(8, 0, 0, 14, 16, 14)
  dGfx.fillStyle(0xffffff)
  dGfx.fillRect(7, 4, 2, 6)
  dGfx.fillRect(7, 11, 2, 2)
  dGfx.generateTexture('alert', 16, 14)
  dGfx.destroy()
}
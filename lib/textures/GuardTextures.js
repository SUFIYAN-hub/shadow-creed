export function createGuardTextures(scene) {
  for (let i = 0; i < 4; i++) {
    drawGuardFrame(scene, `guard_walk${i}`, i)
  }
  drawGuardFrame(scene, 'guard_idle', 0)
  drawGuardFrame(scene, 'guard_alert', -1)
}

function drawGuardFrame(scene, key, walkFrame) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false })
  const isAlert  = walkFrame === -1
  const legSwing = walkFrame >= 0 ? Math.sin((walkFrame / 4) * Math.PI * 2) * 6 : 0
  const armSwing = walkFrame >= 0 ? Math.cos((walkFrame / 4) * Math.PI * 2) * 5 : 0

  // Body
  g.fillStyle(isAlert ? 0x5a1a1a : 0x3a2a1a)
  g.fillRect(8, 18, 16, 18)

  // Armor plate
  g.fillStyle(isAlert ? 0x7a2a2a : 0x4a3a2a)
  g.fillRect(9, 19, 14, 10)

  // Helmet
  g.fillStyle(0x4a4a5a)
  g.fillCircle(16, 12, 9)
  g.fillStyle(0x3a3a4a)
  g.fillRect(8, 14, 16, 5)

  // Visor
  g.fillStyle(0x1a1a2a)
  g.fillRect(10, 13, 12, 5)

  // Eyes
  g.fillStyle(isAlert ? 0xff2200 : 0xffaa00)
  g.fillRect(11, 14, 3, 2)
  g.fillRect(18, 14, 3, 2)

  // Crest
  g.fillStyle(isAlert ? 0xff4400 : 0x8b1a1a)
  g.fillRect(14, 4, 4, 8)

  // Belt
  g.fillStyle(0x6a5a4a)
  g.fillRect(8, 35, 16, 3)

  // Legs
  g.fillStyle(0x2a2218)
  g.fillRect(8,  36, 7, Math.max(8, 10 + legSwing))
  g.fillRect(17, 36, 7, Math.max(8, 10 - legSwing))

  // Boots
  g.fillStyle(0x1a1208)
  g.fillRect(7,  36 + Math.max(8, 10 + legSwing) - 2, 9, 5)
  g.fillRect(16, 36 + Math.max(8, 10 - legSwing) - 2, 9, 5)

  // Arms
  g.fillStyle(0x3a2a1a)
  g.fillRect(1,  20 + armSwing, 7, 5)
  g.fillRect(24, 20 - armSwing, 7, 5)

  // Spear
  g.fillStyle(0x888899)
  g.fillRect(27, 8, 3, 32)
  g.fillStyle(0xc9a84c)
  g.fillTriangle(26, 8, 31, 8, 28, 0)

  g.generateTexture(key, 32, 52)
  g.destroy()
}
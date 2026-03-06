export function createEnemyTextures(scene) {
  for (let i = 0; i < 6; i++) _walk(scene, i)
  _idle(scene)
  _alert(scene)
  _death(scene)
}

function _drawKnight(g, { leg=0, arm=0, bob=0, alert=false, dead=false }) {
  const cx  = 28
  const by  = 8 + bob
  const col = alert ? 0x4a0808 : 0x1a1428
  const hi  = alert ? 0x6a1010 : 0x241e38
  const ec  = alert ? 0xff2200 : 0x660088

  if (dead) {
    // Fallen — horizontal
    g.fillStyle(col, 0.7)
    g.fillEllipse(28, 52, 48, 16)
    g.fillStyle(0x330044, 0.4)
    g.fillEllipse(28, 56, 44, 10)
    return
  }

  // Shadow
  g.fillStyle(0x000000, 0.2)
  g.fillEllipse(cx, 76, 32, 8)

  // Legs
  g.fillStyle(col, 1)
  g.fillRect(cx - 10, by + 36, 9, 18 + leg * 0.4)
  g.fillRect(cx + 1,  by + 36, 9, 18 - leg * 0.4)
  // Knee armor
  g.fillStyle(hi, 1)
  g.fillRect(cx - 10, by + 42, 9, 5)
  g.fillRect(cx + 1,  by + 42, 9, 5)
  // Dark boots
  g.fillStyle(0x0e0812, 1)
  g.fillRect(cx - 11, by + 51 + leg * 0.4, 11, 7)
  g.fillRect(cx,      by + 51 - leg * 0.4, 11, 7)
  // Boot spikes
  g.fillStyle(0x888899, 0.6)
  g.fillTriangle(cx - 11, by + 58 + leg * 0.4, cx - 8,
    by + 58 + leg * 0.4, cx - 10, by + 63 + leg * 0.4)

  // Body — dark corrupted armor
  g.fillStyle(col, 1)
  g.fillRect(cx - 13, by + 15, 26, 24)
  g.fillStyle(hi, 1)
  g.fillRect(cx - 11, by + 16, 22, 16)
  // Corruption cracks (glowing purple)
  g.fillStyle(0x660088, 0.4)
  g.lineBetween(cx - 4, by + 16, cx + 2, by + 28)
  g.fillRect(cx - 4, by + 18, 1, 8)
  g.fillRect(cx + 2, by + 22, 1, 6)
  // Center emblem
  g.fillStyle(0x880088, 0.5)
  g.fillCircle(cx, by + 24, 5)
  g.fillStyle(0xaa00aa, 0.3)
  g.fillCircle(cx, by + 24, 3)
  // Belt
  g.fillStyle(0x0e0814, 1)
  g.fillRect(cx - 13, by + 37, 26, 4)
  // Side depth
  g.fillStyle(0x08060e, 1)
  g.fillRect(cx + 13, by + 15, 4, 24)

  // Arms
  g.fillStyle(col, 1)
  g.fillRect(cx - 20, by + 16 + arm * 0.3, 9, 19)
  g.fillRect(cx + 11, by + 16 - arm * 0.3, 9, 19)
  g.fillStyle(hi, 1)
  g.fillRect(cx - 19, by + 17 + arm * 0.3, 7, 10)
  g.fillRect(cx + 12, by + 17 - arm * 0.3, 7, 10)
  // Arm depth
  g.fillStyle(0x08060e, 1)
  g.fillRect(cx + 20, by + 16, 3, 19)

  // Shoulder pads — spiked
  g.fillStyle(hi, 1)
  g.fillRect(cx - 15, by + 13, 10, 7)
  g.fillRect(cx + 5,  by + 13, 10, 7)
  // Spikes
  g.fillStyle(0x888899, 0.7)
  g.fillTriangle(cx - 14, by + 13, cx - 11, by + 13, cx - 12, by + 7)
  g.fillTriangle(cx - 10, by + 13, cx - 7,  by + 13, cx - 8,  by + 6)
  g.fillTriangle(cx + 6,  by + 13, cx + 9,  by + 13, cx + 7,  by + 7)
  g.fillTriangle(cx + 10, by + 13, cx + 13, by + 13, cx + 11, by + 6)

  // Sword
  g.fillStyle(0x334455, 1)
  g.fillRect(cx + 20, by + 10, 4, 44)
  g.fillStyle(0x445566, 1)
  g.fillRect(cx + 21, by + 10, 1, 44)
  g.fillStyle(0x667788, 1)
  g.fillTriangle(cx + 19, by + 12, cx + 25, by + 12, cx + 22, by + 2)
  g.fillStyle(0x8899aa, 1)
  g.fillRect(cx + 21, by + 2, 2, 10)
  // Sword corruption glow
  g.fillStyle(0x660088, 0.2)
  g.fillRect(cx + 19, by + 2, 6, 44)

  // Helmet
  g.fillStyle(col, 1)
  g.fillCircle(cx, by + 8, 13)
  // Corruption crack on helmet
  g.fillStyle(0x880088, 0.35)
  g.fillRect(cx + 2, by + 2, 1, 10)
  // Crest
  g.fillStyle(alert ? 0xaa0000 : 0x330044, 1)
  g.fillRect(cx - 1, by - 5, 2, 7)
  g.fillRect(cx - 3, by - 3, 6, 4)
  // Helmet depth
  g.fillStyle(0x08060e, 1)
  g.fillRect(cx + 9, by + 2, 4, 12)
  // Side guards
  g.fillStyle(col, 1)
  g.fillRect(cx - 13, by + 6, 5, 10)
  g.fillRect(cx + 8,  by + 6, 5, 10)
  // Visor
  g.fillStyle(0x040308, 1)
  g.fillRect(cx - 9, by + 10, 18, 5)
  g.fillStyle(0x020206, 1)
  g.fillRect(cx - 8, by + 11, 16, 3)
  // Eyes — glowing corruption
  g.fillStyle(ec, 0.9)
  g.fillRect(cx - 7, by + 12, 5, 2)
  g.fillRect(cx + 2, by + 12, 5, 2)
  if (alert) {
    g.fillStyle(0xff4400, 0.3)
    g.fillRect(cx - 8, by + 11, 7, 4)
    g.fillRect(cx + 1, by + 11, 7, 4)
  } else {
    g.fillStyle(0xaa00cc, 0.25)
    g.fillRect(cx - 8, by + 11, 7, 4)
    g.fillRect(cx + 1, by + 11, 7, 4)
  }
  g.fillStyle(alert ? 0xff6600 : 0xcc44ff, 1)
  g.fillRect(cx - 6, by + 12, 2, 2)
  g.fillRect(cx + 3, by + 12, 2, 2)
}

function _walk(scene, frame) {
  const g = scene.make.graphics({ add: false })
  const t = (frame / 6) * Math.PI * 2
  _drawKnight(g, {
    leg: Math.sin(t) * 12,
    arm: Math.cos(t) * 10,
    bob: Math.abs(Math.sin(t)) * 2,
    alert: false
  })
  g.generateTexture(`e_walk${frame}`, 56, 80)
  g.destroy()
}

function _idle(scene) {
  const g = scene.make.graphics({ add: false })
  _drawKnight(g, { leg: 0, arm: 0, bob: 0, alert: false })
  g.generateTexture('e_idle', 56, 80)
  g.destroy()
}

function _alert(scene) {
  const g = scene.make.graphics({ add: false })
  _drawKnight(g, { leg: 6, arm: -12, bob: 0, alert: true })
  g.generateTexture('e_alert', 56, 80)
  g.destroy()
}

function _death(scene) {
  const g = scene.make.graphics({ add: false })
  _drawKnight(g, { leg: 0, arm: 0, bob: 0, dead: true })
  g.generateTexture('e_dead', 56, 80)
  g.destroy()
}
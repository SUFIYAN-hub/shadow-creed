export function createPlayerTextures(scene) {
  // IDLE
  drawPlayerFrame(scene, 'player_idle', 0, 0)

  // RUN (8 frames)
  for (let i = 0; i < 8; i++) {
    drawPlayerFrame(scene, `player_run${i}`, i, 0)
  }

  // JUMP
  drawPlayerFrame(scene, 'player_jump', 0, 1)

  // ATTACK
  drawPlayerFrame(scene, 'player_attack', 0, 2)
}

function drawPlayerFrame(scene, key, runFrame, state) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false })
  const legSwing = state === 0 ? Math.sin((runFrame / 8) * Math.PI * 2) * 8 : 0
  const armSwing = state === 0 ? Math.cos((runFrame / 8) * Math.PI * 2) * 6 : 0
  const bodyBob  = state === 0 ? Math.abs(Math.sin((runFrame / 8) * Math.PI * 2)) * 2 : 0

  // Cape
  g.fillStyle(0x080810, 0.9)
  g.fillTriangle(4, 18 + bodyBob, 28, 18 + bodyBob, -2 + armSwing, 44)
  g.fillTriangle(4, 18 + bodyBob, 28, 18 + bodyBob, 34 - armSwing, 44)

  // Torso
  g.fillStyle(0x1a1a2e)
  g.fillRect(9, 18 + bodyBob, 14, 18)

  // Armor highlights
  g.fillStyle(0x2a2a4a)
  g.fillRect(11, 19 + bodyBob, 5, 8)
  g.fillRect(17, 19 + bodyBob, 5, 8)

  // Hood
  g.fillStyle(0x0d0d1e)
  g.fillCircle(16, 13 + bodyBob, 9)
  g.fillStyle(0x0a0a18)
  g.fillTriangle(8, 16 + bodyBob, 24, 16 + bodyBob, 16, 2 + bodyBob)

  // Face shadow
  g.fillStyle(0x05050f)
  g.fillRect(10, 11 + bodyBob, 12, 7)

  // Glowing eyes
  g.fillStyle(0xc9a84c)
  g.fillRect(11, 13 + bodyBob, 4, 2)
  g.fillRect(17, 13 + bodyBob, 4, 2)
  g.fillStyle(0xffd700)
  g.fillRect(12, 13 + bodyBob, 2, 2)
  g.fillRect(18, 13 + bodyBob, 2, 2)

  // Belt
  g.fillStyle(0xc9a84c, 0.6)
  g.fillRect(9, 35 + bodyBob, 14, 2)

  // Legs
  g.fillStyle(0x14142a)
  g.fillRect(9,  36 + bodyBob, 6, Math.max(8, 10 + legSwing))
  g.fillRect(17, 36 + bodyBob, 6, Math.max(8, 10 - legSwing))

  // Boots
  g.fillStyle(0x2a1a0a)
  g.fillRect(8,  36 + bodyBob + Math.max(8, 10 + legSwing) - 2, 8, 5)
  g.fillRect(16, 36 + bodyBob + Math.max(8, 10 - legSwing) - 2, 8, 5)

  // Arms
  g.fillStyle(0x1a1a2e)
  if (state === 2) {
    g.fillRect(0,  20 + bodyBob, 8, 5)
    g.fillRect(24, 20 + bodyBob, 8, 5)
    g.fillStyle(0xc9a84c)
    g.fillRect(-8, 19 + bodyBob, 12, 3)
    g.fillStyle(0xffffff)
    g.fillRect(-8, 19 + bodyBob, 4, 1)
  } else {
    g.fillRect(2,  20 + bodyBob + armSwing, 7, 5)
    g.fillRect(23, 20 + bodyBob - armSwing, 7, 5)
  }

  // Hidden blade
  if (state !== 2) {
    g.fillStyle(0xc9a84c, 0.7)
    g.fillRect(25, 22 + bodyBob, 2, 8)
  }

  // Hood folds
  g.lineStyle(1, 0x080810, 0.5)
  g.lineBetween(13, 8 + bodyBob, 10, 16 + bodyBob)
  g.lineBetween(19, 8 + bodyBob, 22, 16 + bodyBob)

  g.generateTexture(key, 32, 52)
  g.destroy()
}
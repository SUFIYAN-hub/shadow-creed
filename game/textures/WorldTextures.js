export function createWorldTextures(scene) {
  _ground(scene)
  _platform(scene)
  _stoneTile(scene)
  _vine(scene)
  _glowOrb(scene)
  _checkpoint(scene)
  _collectible(scene)
  _particle(scene)
  _dustPuff(scene)
  _dashTrail(scene)
  _wallGlow(scene)
}

function _ground(scene) {
  const g = scene.make.graphics({ add: false })
  // Base earth
  g.fillStyle(0x0a1208, 1)
  g.fillRect(0, 0, 64, 32)
  // Moss top
  g.fillStyle(0x1a2e14, 1)
  g.fillRect(0, 0, 64, 8)
  g.fillStyle(0x243d1c, 1)
  g.fillRect(0, 0, 64, 3)
  // Magic glow edge
  g.fillStyle(0x44aa66, 0.2)
  g.fillRect(0, 0, 64, 1)
  // Root lines
  g.lineStyle(1, 0x0d1a0a, 0.6)
  for (let x = 0; x < 64; x += 12) {
    g.lineBetween(x, 8, x + 4, 32)
  }
  // Stone bits
  g.fillStyle(0x1e1e2a, 0.5)
  g.fillRect(8,  12, 14, 8)
  g.fillRect(36, 16, 12, 6)
  g.generateTexture('ground', 64, 32)
  g.destroy()
}

function _platform(scene) {
  const g = scene.make.graphics({ add: false })
  // Ancient stone platform
  g.fillStyle(0x1a1e28, 1)
  g.fillRect(0, 0, 128, 20)
  // Top mossy surface
  g.fillStyle(0x1e2e18, 1)
  g.fillRect(0, 0, 128, 6)
  g.fillStyle(0x243a1e, 1)
  g.fillRect(0, 0, 128, 2)
  // Magic glowing edge
  g.fillStyle(0x66cc88, 0.25)
  g.fillRect(0, 0, 128, 1)
  // Stone blocks
  for (let x = 0; x < 128; x += 32) {
    g.lineStyle(1, 0x0e1014, 0.5)
    g.lineBetween(x, 0, x, 20)
    // Rune marks
    g.fillStyle(0x44aa88, 0.1)
    g.fillRect(x + 8, 8, 16, 2)
  }
  // Ambient glow below
  g.fillStyle(0x33aa66, 0.06)
  g.fillRect(0, 16, 128, 4)
  // Hanging moss
  for (let x = 8; x < 120; x += 20) {
    if (Math.random() > 0.4) {
      g.fillStyle(0x1a3014, 0.7)
      g.fillRect(x, 16, 3, Phaser.Math.Between(4, 10))
    }
  }
  g.generateTexture('platform', 128, 28)
  g.destroy()
}

function _stoneTile(scene) {
  const g = scene.make.graphics({ add: false })
  g.fillStyle(0x161820, 1)
  g.fillRect(0, 0, 48, 48)
  // Cracks
  g.lineStyle(1, 0x0a0c12, 0.7)
  g.lineBetween(8, 4, 14, 20)
  g.lineBetween(30, 10, 38, 28)
  g.lineBetween(4, 30, 18, 42)
  // Moss patches
  g.fillStyle(0x1a2e14, 0.4)
  g.fillRect(2, 2, 12, 8)
  g.fillRect(32, 34, 10, 8)
  // Magic veins
  g.lineStyle(1, 0x336644, 0.15)
  g.lineBetween(0, 24, 48, 22)
  g.lineBetween(22, 0, 24, 48)
  g.generateTexture('stone', 48, 48)
  g.destroy()
}

function _vine(scene) {
  const g = scene.make.graphics({ add: false })
  for (let y = 0; y < 128; y += 8) {
    const wave = Math.sin(y * 0.2) * 3
    g.fillStyle(0x1a3a14, 1)
    g.fillRect(2 + wave, y, 4, 9)
    g.fillStyle(0x243e1c, 1)
    g.fillRect(3 + wave, y, 2, 5)
    // Leaves
    if (y % 24 === 0) {
      g.fillStyle(0x1e4018, 0.8)
      g.fillEllipse(wave + 8, y + 4, 12, 6)
      g.fillEllipse(wave - 4, y + 6, 10, 5)
    }
  }
  g.generateTexture('vine', 12, 128)
  g.destroy()
}

function _glowOrb(scene) {
  const g = scene.make.graphics({ add: false })
  // Outer glow
  g.fillStyle(0x44ddaa, 0.08)
  g.fillCircle(16, 16, 15)
  g.fillStyle(0x66eecc, 0.12)
  g.fillCircle(16, 16, 12)
  g.fillStyle(0x88ffdd, 0.2)
  g.fillCircle(16, 16, 9)
  // Core
  g.fillStyle(0xaaffee, 0.6)
  g.fillCircle(16, 16, 6)
  g.fillStyle(0xccffee, 0.8)
  g.fillCircle(16, 16, 4)
  g.fillStyle(0xeeffff, 0.9)
  g.fillCircle(16, 16, 2)
  g.fillStyle(0xffffff, 1)
  g.fillCircle(15, 15, 1)
  g.generateTexture('orb', 32, 32)
  g.destroy()
}

function _checkpoint(scene) {
  const g = scene.make.graphics({ add: false })
  // Base stone
  g.fillStyle(0x1a1e28, 1)
  g.fillRect(14, 32, 20, 32)
  g.fillStyle(0x22283a, 1)
  g.fillRect(10, 56, 28, 8)
  // Flame bowl
  g.fillStyle(0x2a2a3a, 1)
  g.fillEllipse(24, 36, 24, 10)
  // Inactive flame (dim)
  g.fillStyle(0x334433, 0.5)
  g.fillTriangle(18, 36, 30, 36, 24, 16)
  g.fillStyle(0x224422, 0.3)
  g.fillTriangle(20, 36, 28, 36, 24, 22)
  // Runes on stone
  g.fillStyle(0x336644, 0.2)
  g.fillRect(17, 42, 14, 2)
  g.fillRect(17, 46, 14, 2)
  g.fillRect(17, 50, 8, 2)
  g.generateTexture('checkpoint_off', 48, 64)
  g.destroy()

  // Active checkpoint
  const ga = scene.make.graphics({ add: false })
  ga.fillStyle(0x1a1e28, 1)
  ga.fillRect(14, 32, 20, 32)
  ga.fillStyle(0x22283a, 1)
  ga.fillRect(10, 56, 28, 8)
  ga.fillStyle(0x2a2a3a, 1)
  ga.fillEllipse(24, 36, 24, 10)
  // Active flame
  ga.fillStyle(0x44aa66, 0.8)
  ga.fillTriangle(16, 36, 32, 36, 24, 8)
  ga.fillStyle(0x66cc88, 0.7)
  ga.fillTriangle(18, 36, 30, 36, 24, 14)
  ga.fillStyle(0x88eebb, 0.6)
  ga.fillTriangle(20, 36, 28, 36, 24, 20)
  ga.fillStyle(0xaaffdd, 0.5)
  ga.fillTriangle(22, 36, 26, 36, 24, 26)
  // Glow
  ga.fillStyle(0x44cc88, 0.1)
  ga.fillCircle(24, 24, 20)
  // Runes lit
  ga.fillStyle(0x66eebb, 0.5)
  ga.fillRect(17, 42, 14, 2)
  ga.fillRect(17, 46, 14, 2)
  ga.fillRect(17, 50, 8, 2)
  ga.generateTexture('checkpoint_on', 48, 64)
  ga.destroy()
}

function _collectible(scene) {
  const g = scene.make.graphics({ add: false })
  g.fillStyle(0x22aaff, 0.1)
  g.fillCircle(12, 12, 11)
  g.fillStyle(0x44bbff, 0.2)
  g.fillCircle(12, 12, 8)
  g.fillStyle(0x66ccff, 0.5)
  g.fillCircle(12, 12, 5)
  g.fillStyle(0x99eeff, 0.8)
  g.fillCircle(12, 12, 3)
  g.fillStyle(0xffffff, 1)
  g.fillCircle(12, 12, 1)
  // Star points
  g.fillStyle(0x88ddff, 0.4)
  g.fillRect(11, 6, 2, 12)
  g.fillRect(6, 11, 12, 2)
  g.generateTexture('collectible', 24, 24)
  g.destroy()
}

function _particle(scene) {
  const g = scene.make.graphics({ add: false })
  g.fillStyle(0xaaeeff, 1)
  g.fillCircle(3, 3, 3)
  g.generateTexture('ptcl', 6, 6)
  g.destroy()
}

function _dustPuff(scene) {
  const g = scene.make.graphics({ add: false })
  for (let r = 10; r > 0; r -= 2) {
    g.fillStyle(0x88aa88, (1 - r / 10) * 0.35)
    g.fillCircle(10, 10, r)
  }
  g.generateTexture('dust', 20, 20)
  g.destroy()
}

function _dashTrail(scene) {
  const g = scene.make.graphics({ add: false })
  for (let r = 14; r > 0; r -= 2) {
    g.fillStyle(0x66bbff, (1 - r / 14) * 0.3)
    g.fillCircle(14, 14, r)
  }
  g.generateTexture('dashtrail', 28, 28)
  g.destroy()
}

function _wallGlow(scene) {
  const g = scene.make.graphics({ add: false })
  for (let r = 20; r > 0; r -= 3) {
    g.fillStyle(0x66ccff, (1 - r / 20) * 0.15)
    g.fillRect(0, 0, r * 0.5, 40)
  }
  g.generateTexture('wallglow', 10, 40)
  g.destroy()
}
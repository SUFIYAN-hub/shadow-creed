import * as Phaser from 'phaser'

export class WorldBuilder {
  constructor(scene, levelConfig) {
    this.scene  = scene
    this.config = levelConfig
    this.platforms = scene.physics.add.staticGroup()
  }

  build() {
    this._addSky()
    this._addStars()
    this._addMoon()
    this._addBuildings()
    this._addLedges()
    this._addTorches()
    this._addTarget()
    return this.platforms
  }

  _addSky() {
    const [c1, c2] = this.config.skyColors
    const gfx = this.scene.make.graphics({ x: 0, y: 0, add: false })
    gfx.fillGradientStyle(c1, c1, c2, c2, 1)
    gfx.fillRect(0, 0, 900, 550)
    gfx.generateTexture('sky_level', 900, 550)
    gfx.destroy()
    this.scene.add.image(450, 275, 'sky_level')
  }

  _addStars() {
    for (let i = 0; i < 120; i++) {
      const star = this.scene.add.circle(
        Phaser.Math.Between(0, 900),
        Phaser.Math.Between(0, 200),
        Math.random() * 2, 0xffffff, Math.random() * 0.8 + 0.2
      )
      this.scene.tweens.add({
        targets: star, alpha: 0.1,
        duration: Phaser.Math.Between(800, 2500),
        yoyo: true, repeat: -1,
        delay: Phaser.Math.Between(0, 2000)
      })
    }
  }

  _addMoon() {
    this.scene.add.circle(750, 70, 70, 0xf5e6c8, 0.04)
    this.scene.add.circle(750, 70, 55, 0xf5e6c8, 0.08)
    this.scene.add.circle(750, 70, 40, 0xf5e6c8, 0.9)
    this.scene.add.circle(760, 65, 35, 0x1a0a2e, 0.5)
  }

  _addBuildings() {
    this._createBuilding(0, 520, 900, 30, 0x1a1a2a)
    this.config.buildings.forEach(b => {
      this._createBuilding(b.x, b.y, b.w, b.h, b.color)
      this._addRooftop(b.x, b.y, b.w)
      this._addWindowRow(...b.windows)
    })
  }

  _addLedges() {
    this.config.ledges.forEach(([x, y, w]) => this._createLedge(x, y, w))
  }

  _addTorches() {
    this.config.torches.forEach(([x, y]) => this._addTorch(x, y))
  }

  _addTarget() {
    const { x, y } = this.config.target
    // Glowing scroll / target object
    const glow1 = this.scene.add.circle(x, y, 22, 0xc9a84c, 0.08).setDepth(20)
    const glow2 = this.scene.add.circle(x, y, 14, 0xc9a84c, 0.15).setDepth(20)
    const icon  = this.scene.add.text(x, y, '📜', {
      fontSize: '20px'
    }).setOrigin(0.5).setDepth(21)

    this.scene.tweens.add({
      targets: [glow1, glow2, icon],
      y: y - 8, duration: 1200,
      yoyo: true, repeat: -1, ease: 'Sine.easeInOut'
    })
    this.scene.tweens.add({
      targets: [glow1, glow2],
      alpha: { from: 0.08, to: 0.25 },
      duration: 800, yoyo: true, repeat: -1
    })

    // Collision zone
    const zone = this.scene.add.zone(x, y, 40, 40).setDepth(20)
    this.scene.physics.world.enable(zone)
    zone.body.setAllowGravity(false)
    this.targetZone = zone
  }

  // ── Helpers ──────────────────────────────────────────

  _createBuilding(x, y, w, h, color) {
    const gfx = this.scene.add.graphics()
    gfx.fillStyle(color, 1)
    gfx.fillRect(x, y, w, h)
    gfx.lineStyle(1, 0x0a0a14, 0.4)
    for (let row = y; row < y + h; row += 16) {
      gfx.lineBetween(x, row, x + w, row)
    }
    for (let row = 0; row < h / 16; row++) {
      const offset = row % 2 === 0 ? 0 : 24
      for (let col = offset; col < w; col += 48) {
        gfx.lineBetween(x + col, y + row * 16, x + col, y + row * 16 + 16)
      }
    }
    gfx.fillStyle(0x000000, 0.3)
    gfx.fillRect(x, y, 4, h)
    gfx.fillRect(x + w - 4, y, 4, h)
    const p = this.platforms.create(x + w / 2, y, 'stone')
    p.setVisible(false).setSize(w, 8).refreshBody()
  }

  _addRooftop(x, y, w) {
    const gfx = this.scene.add.graphics()
    gfx.fillStyle(0x2a1a1a, 1)
    gfx.fillRect(x, y, w, 8)
    gfx.fillStyle(0xc9a84c, 0.3)
    gfx.fillRect(x, y, w, 2)
    for (let bx = x + 4; bx < x + w - 8; bx += 16) {
      gfx.fillRect(bx, y - 8, 8, 8)
    }
  }

  _createLedge(x, y, w) {
    const gfx = this.scene.add.graphics()
    gfx.fillStyle(0x252535, 1)
    gfx.fillRect(x, y, w, 12)
    gfx.fillStyle(0xc9a84c, 0.2)
    gfx.fillRect(x, y, w, 2)
    gfx.lineStyle(1, 0x1a1a2a, 0.5)
    gfx.strokeRect(x, y, w, 12)
    const p = this.platforms.create(x + w / 2, y, 'stone')
    p.setVisible(false).setSize(w, 8).refreshBody()
  }

  _addWindowRow(x, y, cols, rows) {
    const gfx = this.scene.add.graphics()
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const wx = x + col * 26
        const wy = y + row * 30
        gfx.fillStyle(0x0a0a14, 1)
        gfx.fillRect(wx, wy, 16, 20)
        if (Math.random() > 0.4) {
          gfx.fillStyle(0xc9a84c, 0.15)
          gfx.fillRect(wx + 1, wy + 1, 14, 18)
        }
        gfx.lineStyle(1, 0x3a2a1a, 0.6)
        gfx.strokeRect(wx, wy, 16, 20)
      }
    }
  }

  _addTorch(x, y) {
    this.scene.add.image(x, y, 'torch')
    const l1 = this.scene.add.circle(x + 8, y - 4, 50, 0xff6600, 0.06)
    const l2 = this.scene.add.circle(x + 8, y - 4, 30, 0xffaa00, 0.08)
    this.scene.tweens.add({
      targets: [l1, l2],
      alpha: { from: 0.06, to: 0.12 },
      scaleX: { from: 1, to: 1.2 },
      scaleY: { from: 1, to: 0.9 },
      duration: 150, yoyo: true, repeat: -1,
      delay: Phaser.Math.Between(0, 300)
    })
  }
}
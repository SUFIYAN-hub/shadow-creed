import * as Phaser from 'phaser'

export class Parallax {
  constructor(scene) {
    this.scene  = scene
    this.layers = []
  }

  create() {
    this._createTextures()
    this._buildLayers()
  }

  _createTextures() {

    // ── LAYER 1 — Deep sky + stars ──
    const l1 = this.scene.make.graphics({ add: false })
    l1.fillGradientStyle(0x020408, 0x020408, 0x060c18, 0x060c18, 1)
    l1.fillRect(0, 0, 1920, 540)
    // Stars
    for (let i = 0; i < 220; i++) {
      const x = Phaser.Math.Between(0, 1920)
      const y = Phaser.Math.Between(0, 300)
      const r = Math.random() * 1.8
      l1.fillStyle(0xffffff, Math.random() * 0.7 + 0.1)
      l1.fillCircle(x, y, r)
    }
    // Moon
    l1.fillStyle(0xe8f5d0, 0.9)
    l1.fillCircle(1600, 100, 48)
    l1.fillStyle(0xc8e0b0, 0.5)
    l1.fillCircle(1614, 90, 42)
    l1.fillStyle(0x060c18, 0.55)
    l1.fillCircle(1620, 84, 40)
    // Moon glow
    for (let r = 90; r > 48; r -= 6) {
      l1.fillStyle(0xaaddaa, (1 - (r - 48) / 42) * 0.04)
      l1.fillCircle(1600, 100, r)
    }
    // Nebula wisps
    l1.fillStyle(0x224433, 0.06)
    l1.fillEllipse(400, 180, 300, 80)
    l1.fillStyle(0x223344, 0.05)
    l1.fillEllipse(900, 140, 400, 60)
    l1.fillStyle(0x112233, 0.06)
    l1.fillEllipse(1400, 200, 280, 70)
    l1.generateTexture('px_sky', 1920, 540)
    l1.destroy()

    // ── LAYER 2 — Distant mountains silhouette ──
    const l2 = this.scene.make.graphics({ add: false })
    l2.fillStyle(0x000000, 0)
    l2.fillRect(0, 0, 1920, 540)
    const mountains = [
      [0,380,200,540],[160,340,360,540],[300,360,480,540],
      [440,310,640,540],[580,350,760,540],[700,290,900,540],
      [840,330,1020,540],[960,300,1160,540],[1100,340,1280,540],
      [1220,280,1420,540],[1360,320,1540,540],[1480,300,1680,540],
      [1620,350,1800,540],[1740,320,1920,540],
    ]
    mountains.forEach(([x1,y1,x2,y2]) => {
      const mid = (x1 + x2) / 2
      const peak = y1 - Phaser.Math.Between(10, 50)
      l2.fillStyle(0x060c10, 1)
      l2.fillTriangle(x1, y2, mid, peak, x2, y2)
      // Snow cap
      l2.fillStyle(0x0a1a14, 0.4)
      l2.fillTriangle(mid - 12, peak + 18, mid, peak, mid + 12, peak + 18)
    })
    // Distant tree line
    for (let x = 0; x < 1920; x += 18) {
      const h = Phaser.Math.Between(30, 70)
      l2.fillStyle(0x04080c, 1)
      l2.fillTriangle(x, 440, x + 9, 440 - h, x + 18, 440)
    }
    l2.generateTexture('px_mountains', 1920, 540)
    l2.destroy()

    // ── LAYER 3 — Mid forest silhouette ──
    const l3 = this.scene.make.graphics({ add: false })
    l3.fillStyle(0x000000, 0)
    l3.fillRect(0, 0, 1920, 540)
    // Large trees
    for (let x = 0; x < 1920; x += 28) {
      const h  = Phaser.Math.Between(80, 160)
      const w  = Phaser.Math.Between(22, 40)
      const tx = x + Phaser.Math.Between(-6, 6)
      l3.fillStyle(0x060e08, 1)
      // Trunk
      l3.fillRect(tx + w / 2 - 3, 480 - h * 0.3, 6, h * 0.3)
      // Canopy layers
      l3.fillTriangle(tx, 480 - h * 0.4, tx + w / 2, 480 - h, tx + w, 480 - h * 0.4)
      l3.fillTriangle(tx + 4, 480 - h * 0.6, tx + w / 2, 480 - h * 0.95, tx + w - 4, 480 - h * 0.6)
      // Glow hints
      l3.fillStyle(0x1a4422, 0.08)
      l3.fillTriangle(tx + 2, 480 - h * 0.42, tx + w / 2, 480 - h * 0.98, tx + w - 2, 480 - h * 0.42)
    }
    // Ancient ruins in mid
    const ruinX = [200, 500, 850, 1200, 1550, 1800]
    ruinX.forEach(rx => {
      l3.fillStyle(0x0a0c14, 0.8)
      l3.fillRect(rx, 400, 30, 80)
      l3.fillRect(rx - 10, 398, 50, 8)
      // Glowing rune
      l3.fillStyle(0x224433, 0.15)
      l3.fillRect(rx + 8, 420, 14, 3)
      l3.fillRect(rx + 8, 428, 14, 3)
    })
    l3.generateTexture('px_midforest', 1920, 540)
    l3.destroy()

    // ── LAYER 4 — Close foreground trees ──
    const l4 = this.scene.make.graphics({ add: false })
    l4.fillStyle(0x000000, 0)
    l4.fillRect(0, 0, 1920, 540)
    for (let x = 0; x < 1920; x += 60) {
      const h = Phaser.Math.Between(120, 220)
      const w = Phaser.Math.Between(40, 70)
      l4.fillStyle(0x040a06, 1)
      l4.fillRect(x + w / 2 - 5, 540 - h * 0.25, 10, h * 0.25)
      l4.fillTriangle(x, 540 - h * 0.3, x + w / 2, 540 - h, x + w, 540 - h * 0.3)
      l4.fillTriangle(x + 5, 540 - h * 0.55, x + w / 2, 540 - h * 0.95, x + w - 5, 540 - h * 0.55)
      // Moss glow on foreground trees
      l4.fillStyle(0x1a3a18, 0.12)
      l4.fillTriangle(x + 2, 540 - h * 0.32, x + w / 2, 540 - h * 0.98, x + w - 2, 540 - h * 0.32)
    }
    // Foreground vines hanging
    for (let x = 30; x < 1920; x += 80) {
      const vy = Phaser.Math.Between(0, 200)
      const vl = Phaser.Math.Between(60, 140)
      l4.lineStyle(2, 0x0a1e0a, 0.7)
      for (let i = 0; i < vl; i += 8) {
        const wave = Math.sin(i * 0.15) * 4
        l4.fillStyle(0x0d1e0d, 0.6)
        l4.fillRect(x + wave, vy + i, 2, 9)
      }
    }
    // Foreground ground mist
    for (let x = 0; x < 1920; x += 40) {
      l4.fillStyle(0x0a1814, 0.08)
      l4.fillEllipse(x + 20, 530, 80, 20)
    }
    l4.generateTexture('px_closeforest', 1920, 540)
    l4.destroy()

    // ── LAYER 5 — Ground mist / fog ──
    const l5 = this.scene.make.graphics({ add: false })
    l5.fillStyle(0x000000, 0)
    l5.fillRect(0, 0, 1920, 100)
    for (let x = 0; x < 1920; x += 60) {
      for (let layer = 0; layer < 3; layer++) {
        const fy = layer * 12
        l5.fillGradientStyle(
          0x0a1814, 0x0a1814, 0x0a1814, 0x0a1814,
          0, 0.06 + layer * 0.02, 0.06 + layer * 0.02, 0
        )
        l5.fillRect(x - 20, fy, 100, 16)
      }
    }
    l5.generateTexture('px_mist', 1920, 100)
    l5.destroy()
  }

  _buildLayers() {
    const configs = [
      { key: 'px_sky',         depth: 0,  sf: 0.05, y: 0,   alpha: 1.0  },
      { key: 'px_mountains',   depth: 1,  sf: 0.12, y: 0,   alpha: 0.9  },
      { key: 'px_midforest',   depth: 2,  sf: 0.22, y: 0,   alpha: 0.85 },
      { key: 'px_closeforest', depth: 3,  sf: 0.40, y: 0,   alpha: 0.8  },
      { key: 'px_mist',        depth: 4,  sf: 0.15, y: 460, alpha: 0.5  },
    ]

    configs.forEach(cfg => {
      // 3 copies for seamless tiling
      const imgs = [-1920, 0, 1920].map(ox =>
        this.scene.add.image(ox, cfg.y, cfg.key)
          .setOrigin(0, 0)
          .setDepth(cfg.depth)
          .setAlpha(cfg.alpha)
          .setScrollFactor(cfg.sf)
      )
      this.layers.push({ imgs, sf: cfg.sf, width: 1920 })
    })

    // Ambient fireflies
    this._spawnFireflies()
  }

  _spawnFireflies() {
    for (let i = 0; i < 30; i++) {
      const x = Phaser.Math.Between(0, 1920)
      const y = Phaser.Math.Between(300, 500)
      const ff = this.scene.add.circle(x, y, 1.5,
        Math.random() > 0.5 ? 0x88ffaa : 0x88ddff,
        Math.random() * 0.6 + 0.2
      ).setDepth(4).setScrollFactor(0.3)

      // Float randomly
      this.scene.tweens.add({
        targets: ff,
        x: x + Phaser.Math.Between(-60, 60),
        y: y + Phaser.Math.Between(-40, 40),
        alpha: { from: ff.alpha, to: 0 },
        duration: Phaser.Math.Between(2000, 5000),
        ease: 'Sine.easeInOut',
        yoyo: true,
        repeat: -1,
        delay: Phaser.Math.Between(0, 4000)
      })
    }
  }

  update(camX) {
    this.layers.forEach(layer => {
      const offset = -(camX * layer.sf) % layer.width
      layer.imgs.forEach((img, i) => {
        img.setX(offset + (i - 1) * layer.width)
      })
    })
  }
}
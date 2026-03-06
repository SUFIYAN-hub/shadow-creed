import * as Phaser  from 'phaser'
import { Player }   from '@/game/entities/Player'
import { Enemy }    from '@/game/entities/Enemy'
import { Parallax } from '@/game/world/Parallax'

export class GameScene extends Phaser.Scene {
  constructor() { super({ key: 'GameScene' }) }

  create() {
    // ── WORLD SIZE ──
    const W = 2400
    const H = 540
    this.physics.world.setBounds(0, 0, W, H)

    // ── PARALLAX ──
    this.parallax = new Parallax(this)
    this.parallax.create()

    // ── PLATFORMS ──
    this.platforms = this.physics.add.staticGroup()
    this._buildWorld(W)

    // ── LIGHTING (darkness layer) ──
    this._createLighting()

    // ── PLAYER ──
    this.player = new Player(this, 120, 440)
    this.physics.add.collider(this.player.sprite, this.platforms)

    // ── ENEMIES ──
    this.enemies = [
      new Enemy(this, 500,  440, { left: 380, right: 640 }),
      new Enemy(this, 900,  360, { left: 780, right: 1020 }),
      new Enemy(this, 1300, 440, { left: 1180, right: 1440 }),
      new Enemy(this, 1700, 340, { left: 1580, right: 1820 }),
      new Enemy(this, 2100, 440, { left: 1980, right: 2220 }),
    ]
    this.enemies.forEach(e => {
      this.physics.add.collider(e.sprite, this.platforms)
    })

    // ── COLLECTIBLES ──
    this._createCollectibles()

    // ── CHECKPOINTS ──
    this._createCheckpoints()

    // ── CAMERA ──
    this.cameras.main.setBounds(0, 0, W, H)
    this.cameras.main.startFollow(
      this.player.sprite, true, 0.08, 0.08
    )
    this.cameras.main.setZoom(1.05)
    this.cameras.main.fadeIn(1200)

    // ── HUD ──
    this._createHUD()

    // ── AMBIENT ──
    this._startAmbient()

    // ── ATTACK OVERLAP ──
    this.attackActive = false
  }

  _buildWorld(W) {
    // Ground
    for (let x = 0; x < W; x += 64) {
      this.platforms.create(x + 32, 504, 'ground').refreshBody()
    }

    // Platform layout — tells a journey
    const plats = [
      // Start area
      [200,  420, 128], [380,  380, 128], [560,  340, 128],
      // First climb
      [680,  280, 128], [820,  240, 128], [960,  200, 128],
      // Mid section
      [1100, 360, 128], [1240, 300, 128], [1380, 260, 128],
      // High route
      [1460, 180, 128], [1580, 140, 256],
      // Descent
      [1740, 220, 128], [1860, 300, 128], [2000, 380, 128],
      // Final area
      [2100, 300, 128], [2200, 220, 128], [2300, 160, 128],
      // Extra platforms
      [300,  300, 64],  [740,  420, 64],  [1050, 280, 64],
      [1700, 400, 64],  [2050, 180, 64],
    ]

    plats.forEach(([x, y, w]) => {
      const count = w / 128
      for (let i = 0; i < count; i++) {
        this.platforms.create(x + i * 128, y, 'platform').refreshBody()
      }
    })

    // Ancient pillars / walls (vertical platforms)
    const pillars = [
      [460, 460], [460, 380], [460, 300],
      [1160, 460],[1160, 380],
      [2280, 460],[2280, 380],[2280, 300],
    ]
    pillars.forEach(([x, y]) => {
      this.platforms.create(x, y, 'stone').refreshBody()
    })
  }

  _createLighting() {
    // Full darkness overlay
    this.darkOverlay = this.add.graphics()
    this.darkOverlay.setDepth(50)
    this.darkOverlay.setScrollFactor(0)

    // Light textures
    this._makeLightTex('lgt_player', 160, 0xaaddff, 1.6)
    this._makeLightTex('lgt_torch',  90,  0xffcc88, 1.8)
    this._makeLightTex('lgt_enemy',  70,  0xcc88ff, 2.0)

    this.darkRT = this.add.renderTexture(0, 0, 960, 540)
    this.darkRT.setDepth(50)
    this.darkRT.setScrollFactor(0)
    this.darkRT.setBlendMode(Phaser.BlendModes.MULTIPLY)

    // Torch positions
    this.torchLights = [
      200,  420, 380, 380, 560, 340, 680, 280,
      820,  240, 960, 200,1100, 360,1240, 300,
      1380, 260,1460, 180,1580, 140,1740, 220,
      1860, 300,2000, 380,2100, 300,2200, 220
    ]
    this.lightTime = 0
  }

  _makeLightTex(key, radius, color, power) {
    const g = this.make.graphics({ add: false })
    const r = radius
    const hex = color
    for (let i = r; i > 0; i -= 2) {
      const a = Math.pow(1 - i / r, power)
      g.fillStyle(hex, a)
      g.fillCircle(r, r, i)
    }
    g.generateTexture(key, r * 2, r * 2)
    g.destroy()
  }

  _updateLighting() {
    this.lightTime += 0.04
    this.darkRT.clear()
    this.darkRT.fill(0x000000, 0.82)

    const camX = this.cameras.main.scrollX
    const camY = this.cameras.main.scrollY

    // Player light
    const px = this.player.sprite.x - camX
    const py = this.player.sprite.y - camY
    this.darkRT.draw('lgt_player', px - 160, py - 160)

    // Torch lights (every 2 values = x,y pair)
    for (let i = 0; i < this.torchLights.length; i += 2) {
      const tx = this.torchLights[i]     - camX
      const ty = this.torchLights[i + 1] - camY
      if (tx < -100 || tx > 1060) continue // Skip off-screen
      const flicker = 0.7 + Math.sin(this.lightTime * 4 + i) * 0.15
      this.darkRT.draw('lgt_torch', tx - 90, ty - 90, 1, flicker)
    }

    // Enemy lights
    this.enemies.forEach(e => {
      if (e.isDead) return
      const ex = e.sprite.x - camX
      const ey = e.sprite.y - camY
      if (ex < -80 || ex > 1040) return
      this.darkRT.draw('lgt_enemy', ex - 70, ey - 70)
    })
  }

  _createCollectibles() {
    this.collectibles = this.physics.add.staticGroup()
    const positions = [
      [200,390],[380,350],[560,310],[680,250],[820,210],
      [960,170],[1100,330],[1240,270],[1380,230],[1460,150],
      [1580,110],[1740,190],[1860,270],[2000,350],[2100,270],
      [2200,190],[2300,130],[300,270],[740,390],[1700,370],
    ]
    positions.forEach(([x, y]) => {
      const orb = this.collectibles.create(x, y, 'collectible').setDepth(15)
      this.tweens.add({
        targets: orb, y: y - 10,
        duration: 1200 + Phaser.Math.Between(0, 400),
        yoyo: true, repeat: -1, ease: 'Sine.easeInOut',
        delay: Phaser.Math.Between(0, 800)
      })
    })
    this.physics.add.overlap(
      this.player.sprite,
      this.collectibles,
      (_, orb) => this._collectOrb(orb)
    )
  }

  _createCheckpoints() {
    this.checkpoints = this.physics.add.staticGroup()
    const cpPos = [[480, 460], [1100, 320], [1960, 340]]
    cpPos.forEach(([x, y]) => {
      const cp = this.checkpoints.create(x, y - 32, 'checkpoint_off').setDepth(8)
      cp.activated = false
      // Glow
      const gl = this.add.circle(x, y - 32, 40, 0x44aa66, 0.04).setDepth(7)
      this.tweens.add({
        targets: gl, alpha: { from: 0.02, to: 0.08 },
        duration: 1600, yoyo: true, repeat: -1
      })
      cp.glowObj = gl
    })
    this.physics.add.overlap(
      this.player.sprite,
      this.checkpoints,
      (_, cp) => this._activateCheckpoint(cp)
    )
    this.lastCheckpoint = { x: 120, y: 440 }
  }

  _activateCheckpoint(cp) {
    if (cp.activated) return
    cp.activated = true
    cp.setTexture('checkpoint_on')
    this.lastCheckpoint = { x: cp.x, y: cp.y + 32 }
    // Flash
    this.cameras.main.flash(300, 80, 200, 120, true)
    // Burst
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2
      const p = this.add.circle(cp.x, cp.y, 3, 0x88ffbb, 0.9).setDepth(20)
      this.tweens.add({
        targets: p,
        x: cp.x + Math.cos(angle) * 50,
        y: cp.y + Math.sin(angle) * 50,
        alpha: 0, scale: 0.2,
        duration: 500,
        onComplete: () => p.destroy()
      })
    }
    this.player._playSound('collect')
  }

  _collectOrb(orb) {
    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI * 2
      const p = this.add.circle(orb.x, orb.y,
        Phaser.Math.Between(2, 5), 0x88ddff, 0.9
      ).setDepth(20)
      this.tweens.add({
        targets: p,
        x: orb.x + Math.cos(angle) * 35,
        y: orb.y + Math.sin(angle) * 35,
        alpha: 0, scale: 0.1,
        duration: 400,
        onComplete: () => p.destroy()
      })
    }
    const ring = this.add.circle(orb.x, orb.y, 4, 0xaaeeff, 0.5).setDepth(20)
    this.tweens.add({
      targets: ring, scale: 6, alpha: 0,
      duration: 350, onComplete: () => ring.destroy()
    })
    orb.destroy()
    this.souls++
    this.soulsText.setText(`✦ ${this.souls}`)
    this.cameras.main.flash(60, 80, 180, 255, true)
    this.player._playSound('collect')
  }

  _createHUD() {
    this.souls = 0
    // Souls counter
    this.add.text(20, 14, 'SOULS', {
      fontSize: '10px', color: '#336644',
      fontFamily: 'serif', letterSpacing: 3
    }).setScrollFactor(0).setDepth(100)

    this.soulsText = this.add.text(20, 28, '✦ 0', {
      fontSize: '26px', color: '#88eebb',
      fontFamily: 'serif',
      shadow: { x: 0, y: 0, color: '#44aa66', blur: 14, fill: true }
    }).setScrollFactor(0).setDepth(100)

    // Controls
    this.add.text(960 - 20, 540 - 12,
      '↑/W: Jump  •  Space: Dash  •  F: Attack  •  ↓: Fast Fall',
      {
        fontSize: '10px', color: '#224433',
        fontFamily: 'serif'
      }
    ).setOrigin(1, 1).setScrollFactor(0).setDepth(100)
  }

  _startAmbient() {
    // Rising forest particles
    this.time.addEvent({
      delay: 200, repeat: -1,
      callback: () => {
        const camX = this.cameras.main.scrollX
        const x = camX + Phaser.Math.Between(0, 960)
        const y = Phaser.Math.Between(350, 510)
        const color = Math.random() > 0.5 ? 0x44aa66 : 0x4488aa
        const p = this.add.circle(x, y,
          Phaser.Math.Between(1, 3), color,
          Math.random() * 0.4 + 0.05
        ).setDepth(5)
        this.tweens.add({
          targets: p,
          y: y - Phaser.Math.Between(60, 180),
          x: x + Phaser.Math.Between(-20, 20),
          alpha: 0,
          duration: Phaser.Math.Between(2000, 4500),
          onComplete: () => p.destroy()
        })
      }
    })
  }

  // ── DEATH ──────────────────────────────────────────────
 _triggerDeath() {
  if (this._dying) return
  this._dying = true
  this.cameras.main.shake(400, 0.015)
  this.cameras.main.flash(200, 200, 50, 50)

  // Spirit dissolve
  for (let i = 0; i < 20; i++) {
    const angle = (i / 20) * Math.PI * 2
    const p = this.add.circle(
      this.player.sprite.x, this.player.sprite.y,
      Phaser.Math.Between(3, 8), 0x88ddff, 0.9
    ).setDepth(20)
    this.scene.tweens?.add({
      targets: p,
      x: this.player.sprite.x + Math.cos(angle) * 80,
      y: this.player.sprite.y + Math.sin(angle) * 80,
      alpha: 0, scale: 0.1, duration: 600,
      onComplete: () => p.destroy()
    })
  }

  this.time.delayedCall(900, () => {
    this.cameras.main.fade(600, 0, 0, 0)
  })
  this.time.delayedCall(1500, () => {
    this.scene.stop()
    this.scene.start('GameOverScene', { souls: this.souls })
  })
}
  update() {
    this.player.update()

    // Parallax
    this.parallax.update(this.cameras.main.scrollX)

    // Lighting
    this._updateLighting()

    // Enemies
    this.enemies.forEach(e => e.update(this.player.sprite, this.platforms))

    // Attack hit detection
    if (this.player.isAttacking) {
      this.enemies.forEach(e => {
        if (e.isDead) return
        const dist = Phaser.Math.Distance.Between(
          this.player.sprite.x, this.player.sprite.y,
          e.sprite.x, e.sprite.y
        )
        if (dist < 80) {
          e.hit()
          this.souls += 25
          this.soulsText.setText(`✦ ${this.souls}`)
        }
      })
    }

    // Death by falling
    if (this.player.sprite.y > 530 && !this._dying) {
      this._triggerDeath()
    }

    // Death by enemy contact
    if (!this._dying) {
      this.enemies.forEach(e => {
        if (e.isDead || e.state !== 'chase') return
        const dist = Phaser.Math.Distance.Between(
          this.player.sprite.x, this.player.sprite.y,
          e.sprite.x, e.sprite.y
        )
        if (dist < 40) this._triggerDeath()
      })
    }
  }
}
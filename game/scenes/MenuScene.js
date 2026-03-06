import * as Phaser from 'phaser'

export class MenuScene extends Phaser.Scene {
  constructor() { super({ key: 'MenuScene' }) }

  create() {
    this.cameras.main.fadeIn(1200)
    this._buildBackground()
    this._buildTitle()
    this._buildMenu()
    this._buildParticles()
  }

  _buildBackground() {
    // Deep sky
    this.add.rectangle(480, 270, 960, 540, 0x020408)

    // Moon
    this.add.circle(760, 110, 70, 0xe8f5d0, 0.06)
    this.add.circle(760, 110, 54, 0xe8f5d0, 0.08)
    this.add.circle(760, 110, 44, 0xe8f5d0, 0.85)
    this.add.circle(774, 100, 38, 0xc8e0b0, 0.4)
    this.add.circle(780,  96, 36, 0x020c10, 0.5)

    // Moon pulse
    const moonGlow = this.add.circle(760, 110, 60, 0xaaddaa, 0.06)
    this.tweens.add({
      targets: moonGlow,
      alpha: { from: 0.03, to: 0.10 },
      scale: { from: 1, to: 1.15 },
      duration: 2800, yoyo: true, repeat: -1,
      ease: 'Sine.easeInOut'
    })

    // Stars
    for (let i = 0; i < 160; i++) {
      const x = Phaser.Math.Between(0, 960)
      const y = Phaser.Math.Between(0, 380)
      const r = Math.random() * 1.6
      const s = this.add.circle(x, y, r, 0xffffff, Math.random() * 0.6 + 0.1)
      this.tweens.add({
        targets: s, alpha: 0.05,
        duration: Phaser.Math.Between(1000, 3500),
        yoyo: true, repeat: -1,
        delay: Phaser.Math.Between(0, 3000)
      })
    }

    // Distant forest silhouette
    const trees = this.add.graphics()
    trees.fillStyle(0x020608, 1)
    for (let x = 0; x < 960; x += 22) {
      const h = Phaser.Math.Between(60, 130)
      trees.fillTriangle(x, 540, x + 11, 540 - h, x + 22, 540)
      trees.fillTriangle(x + 3, 540 - h * 0.5,
        x + 11, 540 - h * 0.95, x + 19, 540 - h * 0.5)
    }

    // Ground mist
    const mist = this.add.graphics()
    for (let x = 0; x < 960; x += 40) {
      mist.fillStyle(0x0a1814, 0.12)
      mist.fillEllipse(x + 20, 520, 100, 30)
    }

    // Ambient horizon glow
    const horizon = this.add.graphics()
    horizon.fillGradientStyle(0x000000, 0x000000, 0x0a2818, 0x0a2818, 0)
    horizon.fillRect(0, 380, 960, 160)
  }

  _buildTitle() {
    // Subtitle
    const sub = this.add.text(480, 160, 'AN ANCIENT SPIRIT AWAKENS', {
      fontSize: '11px', color: '#335544',
      fontFamily: 'serif', letterSpacing: 6
    }).setOrigin(0.5).setAlpha(0)

    // Main title — two parts for glow effect
    const titleShadow = this.add.text(482, 222, 'SHADOW BLOOM', {
      fontSize: '62px', color: '#224433',
      fontFamily: 'serif', fontStyle: 'bold'
    }).setOrigin(0.5).setAlpha(0.4)

    const title = this.add.text(480, 220, 'SHADOW BLOOM', {
      fontSize: '62px', color: '#aaeeff',
      fontFamily: 'serif', fontStyle: 'bold',
      shadow: { x: 0, y: 0, color: '#44ccaa', blur: 50, fill: true }
    }).setOrigin(0.5).setAlpha(0)

    // Divider
    const divL = this.add.rectangle(480, 264, 0, 1, 0x44aa66, 0.4)
    const divR = this.add.rectangle(480, 264, 0, 1, 0x44aa66, 0.4)

    // Tagline
    const tag = this.add.text(480, 282, 'Find the lost light. Restore the forest.', {
      fontSize: '14px', color: '#336644',
      fontFamily: 'serif', fontStyle: 'italic'
    }).setOrigin(0.5).setAlpha(0)

    // Animate in sequence
    this.tweens.add({ targets: sub, alpha: 1, y: 155, duration: 800, delay: 400, ease: 'Power2' })
    this.tweens.add({ targets: [title, titleShadow], alpha: 1, duration: 1000, delay: 800 })
    this.tweens.add({ targets: divL, width: 180, duration: 600, delay: 1400, ease: 'Power2' })
    this.tweens.add({ targets: divR, width: 180, duration: 600, delay: 1600, ease: 'Power2' })
    this.tweens.add({ targets: tag, alpha: 1, duration: 600, delay: 1800 })

    // Title pulse
    this.tweens.add({
      targets: title,
      alpha: { from: 1, to: 0.8 },
      scale: { from: 1, to: 1.01 },
      duration: 2000, yoyo: true, repeat: -1,
      ease: 'Sine.easeInOut', delay: 2000
    })
  }

  _buildMenu() {
    // Start button
    const startBg = this.add.rectangle(480, 340, 220, 44, 0x0a2018, 0)
      .setStrokeStyle(1, 0x44aa66, 0.4)
      .setAlpha(0).setInteractive()

    const startText = this.add.text(480, 340, '▶   BEGIN JOURNEY', {
      fontSize: '18px', color: '#88eebb',
      fontFamily: 'serif', letterSpacing: 3,
      shadow: { x: 0, y: 0, color: '#44aa66', blur: 16, fill: true }
    }).setOrigin(0.5).setAlpha(0)

    // Controls info
    const controlsBg = this.add.rectangle(480, 420, 500, 72, 0x000000, 0.3)
      .setAlpha(0)

    const controls = [
      '  ↑ / W   Jump  (hold higher)     Space   Dash',
      '  ↑ ↑       Double Jump            F          Attack',
      '  ↓          Fast Fall               Wall      Slide & Jump'
    ]

    const ctrlTexts = controls.map((line, i) =>
      this.add.text(480, 402 + i * 18, line, {
        fontSize: '11px', color: '#2a5540',
        fontFamily: 'serif'
      }).setOrigin(0.5).setAlpha(0)
    )

    // Version
    const ver = this.add.text(480, 518, 'v1.0  —  Built with Phaser', {
      fontSize: '9px', color: '#162820',
      fontFamily: 'serif', letterSpacing: 2
    }).setOrigin(0.5).setAlpha(0)

    // Animate in
    this.tweens.add({
      targets: [startBg, startText],
      alpha: 1, duration: 700, delay: 2200
    })
    this.tweens.add({
      targets: [controlsBg, ...ctrlTexts, ver],
      alpha: 1, duration: 600, delay: 2600
    })

    // Start button blink
    this.tweens.add({
      targets: startText,
      alpha: { from: 1, to: 0.3 },
      duration: 1000, yoyo: true, repeat: -1, delay: 2800
    })

    // Hover effects
    startBg.on('pointerover', () => {
      startBg.setStrokeStyle(1, 0x88eebb, 0.8)
      startBg.setFillStyle(0x0a2018, 0.6)
      startText.setColor('#ccffee')
      startText.setShadow(0, 0, '#88ffcc', 24, true)
    })
    startBg.on('pointerout', () => {
      startBg.setStrokeStyle(1, 0x44aa66, 0.4)
      startBg.setFillStyle(0x0a2018, 0)
      startText.setColor('#88eebb')
      startText.setShadow(0, 0, '#44aa66', 16, true)
    })
    startBg.on('pointerdown', () => this._startGame())

    // Any key
    this.input.keyboard.once('keydown', () => this._startGame())
  }

  _buildParticles() {
    // Rising magical wisps
    for (let i = 0; i < 25; i++) {
      this._spawnWisp()
    }
    // Continuous spawning
    this.time.addEvent({
      delay: 400, repeat: -1,
      callback: () => this._spawnWisp()
    })
  }

  _spawnWisp() {
    const x = Phaser.Math.Between(0, 960)
    const y = Phaser.Math.Between(380, 540)
    const r = Math.random() * 3 + 0.5
    const color = [0x44aa66, 0x4488aa, 0x88ddff, 0x66ccaa][
      Math.floor(Math.random() * 4)
    ]
    const p = this.add.circle(x, y, r, color, Math.random() * 0.5 + 0.1)
    this.tweens.add({
      targets: p,
      x: x + Phaser.Math.Between(-30, 30),
      y: y - Phaser.Math.Between(80, 200),
      alpha: 0,
      duration: Phaser.Math.Between(2500, 5000),
      ease: 'Sine.easeIn',
      onComplete: () => p.destroy()
    })
  }

  _startGame() {
    if (this._starting) return
    this._starting = true

    // Flash + fade
    this.cameras.main.flash(300, 80, 200, 140)
    this.time.delayedCall(200, () => {
      this.cameras.main.fade(800, 0, 0, 0)
    })
    this.time.delayedCall(1000, () => {
      this.scene.start('GameScene')
    })
  }
}
import * as Phaser from 'phaser'

export class GameOverScene extends Phaser.Scene {
  constructor() { super({ key: 'GameOverScene' }) }

  init(data) {
    this.finalSouls = data?.souls || 0
  }

  create() {
    this.cameras.main.fadeIn(800)
    this.add.rectangle(480, 270, 960, 540, 0x000000, 0.95)

    // Ambient glow
    const glow = this.add.circle(480, 270, 200, 0x224433, 0.06)
    this.tweens.add({
      targets: glow, scale: { from: 1, to: 1.2 },
      alpha: { from: 0.04, to: 0.1 },
      duration: 2000, yoyo: true, repeat: -1
    })

    // Fading spirit particles
    for (let i = 0; i < 30; i++) {
      const angle = (i / 30) * Math.PI * 2
      const dist  = Phaser.Math.Between(40, 140)
      const p = this.add.circle(
        480 + Math.cos(angle) * dist,
        270 + Math.sin(angle) * dist,
        Phaser.Math.Between(1, 4), 0x88ddff,
        Math.random() * 0.6
      )
      this.tweens.add({
        targets: p,
        x: 480 + Math.cos(angle) * (dist + 60),
        y: 270 + Math.sin(angle) * (dist + 60),
        alpha: 0,
        duration: Phaser.Math.Between(1500, 3000),
        delay: Phaser.Math.Between(0, 1000),
        repeat: -1
      })
    }

    // Title
    this.add.text(480, 170, 'THE SPIRIT FADES', {
      fontSize: '48px', color: '#aaeeff',
      fontFamily: 'serif', fontStyle: 'bold',
      shadow: { x: 0, y: 0, color: '#4488cc', blur: 40, fill: true }
    }).setOrigin(0.5).setAlpha(0)

    this.add.text(480, 230, '— lost in the ancient ruins —', {
      fontSize: '14px', color: '#2a4a44',
      fontFamily: 'serif', fontStyle: 'italic'
    }).setOrigin(0.5).setAlpha(0)

    // Divider
    const div = this.add.rectangle(480, 268, 0, 1, 0x44aa66, 0.3)
    this.tweens.add({ targets: div, width: 300, duration: 600, delay: 600 })

    // Score
    this.add.text(480, 295, 'SOULS COLLECTED', {
      fontSize: '11px', color: '#335544',
      fontFamily: 'serif', letterSpacing: 4
    }).setOrigin(0.5).setAlpha(0)

    this.add.text(480, 330, `✦  ${this.finalSouls}`, {
      fontSize: '44px', color: '#88eebb',
      fontFamily: 'serif',
      shadow: { x: 0, y: 0, color: '#44aa66', blur: 20, fill: true }
    }).setOrigin(0.5).setAlpha(0)

    // Leaderboard
    this._buildLeaderboard()

    // Buttons
    const retryText = this.add.text(380, 460, '↺  TRY AGAIN', {
      fontSize: '16px', color: '#88eebb',
      fontFamily: 'serif', letterSpacing: 2,
      shadow: { x: 0, y: 0, color: '#44aa66', blur: 12, fill: true }
    }).setOrigin(0.5).setAlpha(0).setInteractive()

    const menuText = this.add.text(600, 460, '⌂  MAIN MENU', {
      fontSize: '16px', color: '#446655',
      fontFamily: 'serif', letterSpacing: 2
    }).setOrigin(0.5).setAlpha(0).setInteractive()

    // Animate everything in
    this.time.delayedCall(200, () => {
      this.children.list.forEach((child, i) => {
        if (child.alpha === 0) {
          this.tweens.add({
            targets: child, alpha: 1,
            duration: 500, delay: i * 40
          })
        }
      })
    })

    // Save score
    this._saveScore(this.finalSouls)

    // Interactions
    retryText.on('pointerover', () => retryText.setColor('#ccffee'))
    retryText.on('pointerout',  () => retryText.setColor('#88eebb'))
    retryText.on('pointerdown', () => this._retry())

    menuText.on('pointerover', () => menuText.setColor('#88ccaa'))
    menuText.on('pointerout',  () => menuText.setColor('#446655'))
    menuText.on('pointerdown', () => this._menu())

    this.input.keyboard.on('keydown-R', () => this._retry())
    this.input.keyboard.on('keydown-M', () => this._menu())

    // Key hints
    this.add.text(480, 500, 'R — retry   M — menu', {
      fontSize: '10px', color: '#1a3328',
      fontFamily: 'serif', letterSpacing: 2
    }).setOrigin(0.5)
  }

  _buildLeaderboard() {
    const scores = JSON.parse(
      localStorage.getItem('shadowBloomScores') || '[]'
    )
    if (scores.length === 0) return

    this.add.text(480, 375, 'BEST RUNS', {
      fontSize: '10px', color: '#224433',
      fontFamily: 'serif', letterSpacing: 4
    }).setOrigin(0.5)

    scores.slice(0, 3).forEach((s, i) => {
      const medals = ['✦', '✧', '·']
      const colors = ['#88eebb', '#669977', '#445566']
      this.add.text(480, 394 + i * 18,
        `${medals[i]}  ${s.souls} souls`, {
          fontSize: '13px', color: colors[i],
          fontFamily: 'serif'
        }
      ).setOrigin(0.5)
    })
  }

  _saveScore(souls) {
    const scores = JSON.parse(
      localStorage.getItem('shadowBloomScores') || '[]'
    )
    scores.push({ souls, date: Date.now() })
    scores.sort((a, b) => b.souls - a.souls)
    localStorage.setItem(
      'shadowBloomScores',
      JSON.stringify(scores.slice(0, 10))
    )
  }

  _retry() {
    this.cameras.main.fade(600, 0, 0, 0)
    this.time.delayedCall(600, () => this.scene.start('GameScene'))
  }

  _menu() {
    this.cameras.main.fade(600, 0, 0, 0)
    this.time.delayedCall(600, () => this.scene.start('MenuScene'))
  }
}
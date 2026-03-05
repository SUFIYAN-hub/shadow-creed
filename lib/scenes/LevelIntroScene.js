import * as Phaser from 'phaser'
import { LEVELS } from '@/lib/world/LevelConfigs'

export class LevelIntroScene extends Phaser.Scene {
  constructor() { super({ key: 'LevelIntroScene' }) }

  init(data) {
    this.levelNum  = data?.level || 1
    // use passed levelData OR load directly from LEVELS
    this.levelData = data?.levelData || LEVELS[this.levelNum]
  }

  create() {
    // Dark overlay
    const bg = this.add.rectangle(450, 275, 900, 550, 0x000000, 1)

    // Top line
    const line1 = this.add.rectangle(450, 200, 0, 1, 0xc9a84c, 0.6)
    this.tweens.add({
      targets: line1, width: 400, duration: 600, ease: 'Power2'
    })

    // Level number
    const lvlLabel = this.add.text(450, 210, `LEVEL ${this.levelNum}`, {
      fontSize: '11px', color: '#c9a84c',
      fontFamily: 'serif', letterSpacing: 8
    }).setOrigin(0.5).setAlpha(0)

    // Level name
    const lvlName = this.add.text(450, 255, this.levelData.name, {
      fontSize: '44px', color: '#f0c96a',
      fontFamily: 'serif', fontStyle: 'bold',
      shadow: { x: 0, y: 0, color: '#c9a84c', blur: 30, fill: true }
    }).setOrigin(0.5).setAlpha(0)

    // Subtitle
    const lvlSub = this.add.text(450, 305, this.levelData.subtitle, {
      fontSize: '16px', color: '#888866',
      fontFamily: 'serif', fontStyle: 'italic'
    }).setOrigin(0.5).setAlpha(0)

    // Bottom line
    const line2 = this.add.rectangle(450, 340, 0, 1, 0xc9a84c, 0.6)

    // Guard count warning
    const guardText = this.add.text(450, 370, `⚔  ${this.levelData.guardCount} GUARDS PATROL THE STREETS`, {
      fontSize: '12px', color: '#8b1a1a',
      fontFamily: 'serif', letterSpacing: 2
    }).setOrigin(0.5).setAlpha(0)

    // Animate all in
    this.tweens.add({
      targets: lvlLabel, alpha: 1,
      duration: 500, delay: 300
    })
    this.tweens.add({
      targets: lvlName, alpha: 1, y: 260,
      duration: 700, delay: 500, ease: 'Back.easeOut'
    })
    this.tweens.add({
      targets: lvlSub, alpha: 1,
      duration: 500, delay: 900
    })
    this.tweens.add({
      targets: line2, width: 400,
      duration: 600, delay: 700, ease: 'Power2'
    })
    this.tweens.add({
      targets: guardText, alpha: 1,
      duration: 500, delay: 1100
    })

    // Start text
    const startText = this.add.text(450, 430, 'PRESS ANY KEY TO BEGIN', {
      fontSize: '11px', color: '#c9a84c',
      fontFamily: 'serif', letterSpacing: 4
    }).setOrigin(0.5).setAlpha(0)

    this.tweens.add({
      targets: startText,
      alpha: { from: 0, to: 1 },
      duration: 600, delay: 1400,
      yoyo: true, repeat: -1
    })

    // Any key starts level
    this.time.delayedCall(1500, () => {
      this.input.keyboard.once('keydown', () => this._startLevel())
      this.input.on('pointerdown', () => this._startLevel())
    })
  }

  _startLevel() {
    this.cameras.main.fade(400, 0, 0, 0)
    this.time.delayedCall(400, () => {
      this.scene.stop('LevelIntroScene')
      this.scene.start('GameScene', { level: this.levelNum })
    })
  }
}
import * as Phaser from 'phaser'
import { createWorldTextures }  from '@/lib/textures/WorldTextures'
import { createPlayerTextures } from '@/lib/textures/PlayerTextures'
import { createGuardTextures }  from '@/lib/textures/GuardTextures'
import { createAnimations }     from '@/lib/systems/AnimationSystem'
import { SoundSystem }          from '@/lib/systems/SoundSystem'
import { WorldBuilder }         from '@/lib/world/WorldBuilder'
import { Atmosphere }           from '@/lib/world/Atmosphere'
import { Player }               from '@/lib/entities/Player'
import { Guard }                from '@/lib/entities/Guard'
import { LEVELS }               from '@/lib/world/LevelConfigs'

export class GameScene extends Phaser.Scene {
  constructor() { super({ key: 'GameScene' }) }

  init(data) {
    this.currentLevel = data.level || 1
    this.levelConfig  = LEVELS[this.currentLevel]
  }

  preload() {
    createWorldTextures(this)
    createPlayerTextures(this)
    createGuardTextures(this)
  }

  create() {
    this.gameOver   = false
    this.levelComplete = false
    this.score      = this.registry.get('totalScore') || 0
    this.registry.set('score', this.score)
    this.registry.set('stealth', 100)
    this.registry.set('alerted', false)
    this.registry.set('gameOver', false)
    this.registry.set('levelComplete', false)
    this.registry.set('currentLevel', this.currentLevel)

    this.sound = new SoundSystem()

    // World
    const world = new WorldBuilder(this, this.levelConfig)
    this.platforms  = world.build()
    this.targetZone = world.targetZone
    new Atmosphere(this).create()

    // Animations
    createAnimations(this)

    // Player
    this.player = new Player(this, 60, 480, this.sound)
    this.physics.add.collider(this.player.sprite, this.platforms)

    // Guards — pass speed from level config
    this.guards = this.levelConfig.guardDefs.map(def =>
      new Guard(this, def, this.platforms, this.sound, this.levelConfig.guardSpeed)
    )

    // Coins
    this._createCoins()

    // Target overlap
    this.physics.add.overlap(this.player.sprite, this.targetZone, () => {
      if (!this.levelComplete) this._completLevel()
    })

    // Camera
    this.cameras.main.setBounds(0, 0, 900, 550)
    this.cameras.main.startFollow(this.player.sprite, true, 0.08, 0.08)
    this.cameras.main.fadeIn(500)
  }

  _createCoins() {
    this.coins = this.physics.add.staticGroup()
    this.levelConfig.coinPositions.forEach(([x, y]) => {
      const coin = this.coins.create(x, y, 'coin').setDepth(28)
      this.tweens.add({
        targets: coin, y: y - 6, duration: 1200,
        yoyo: true, repeat: -1, ease: 'Sine.easeInOut',
        delay: Phaser.Math.Between(0, 600)
      })
    })
    this.physics.add.overlap(this.player.sprite, this.coins, (_, coin) => {
      coin.destroy()
      this.score += 100
      this.registry.set('score', this.score)
      this.sound.play('coin')
      this.cameras.main.flash(80, 201, 168, 76, true)
      const popup = this.add.text(coin.x, coin.y, '+100', {
        fontSize: '14px', color: '#c9a84c', fontFamily: 'serif'
      }).setDepth(60)
      this.tweens.add({
        targets: popup, y: coin.y - 40, alpha: 0, duration: 800,
        onComplete: () => popup.destroy()
      })
    })
  }

  _completLevel() {
    this.levelComplete = true
    this.sound.play('coin')
    this.cameras.main.flash(500, 201, 168, 76)
    this.score += 500 * this.currentLevel
    this.registry.set('score', this.score)
    this.registry.set('totalScore', this.score)
    this.registry.set('levelComplete', true)
    this.registry.set('currentLevel', this.currentLevel)

    // Go to next level or win
    const nextLevel = this.currentLevel + 1
    this.time.delayedCall(1800, () => {
      this.cameras.main.fade(600, 0, 0, 0)
      this.time.delayedCall(600, () => {
        if (LEVELS[nextLevel]) {
          this.scene.stop('UIScene')
          this.scene.start('LevelIntroScene', {
            level: nextLevel,
            levelData: LEVELS[nextLevel]
          })
        } else {
          this.registry.set('gameWon', true)
          this.scene.restart({ level: 1 })
        }
      })
    })
  }

  _triggerGameOver() {
    if (this.gameOver) return
    this.gameOver = true
    this.player.sprite.setVelocity(0, 0)
    this.cameras.main.shake(500, 0.02)
    this.cameras.main.flash(300, 139, 26, 26)
    this.registry.set('gameOver', true)
    this.registry.set('finalScore', this.score)
  }

  update() {
    if (this.gameOver || this.levelComplete) return

    this.player.update((px, py) => {
      this.guards.forEach(g => {
        if (!g.isDead) {
          const dist = Phaser.Math.Distance.Between(px, py, g.sprite.x, g.sprite.y)
          if (dist < 60) {
            g.eliminate()
            this.sound.play('kill')
            this.score += 300
            this.registry.set('score', this.score)
            const popup = this.add.text(g.sprite.x, g.sprite.y - 20, 'STEALTH KILL +300', {
              fontSize: '12px', color: '#8b1a1a',
              fontFamily: 'serif', fontStyle: 'bold'
            }).setDepth(60)
            this.tweens.add({
              targets: popup, y: popup.y - 50, alpha: 0, duration: 1200,
              onComplete: () => popup.destroy()
            })
          }
        }
      })
    })

    const stealth = this.player.stealth
    this.guards.forEach(g =>
      g.update(this.player.sprite, stealth, () => this._triggerGameOver())
    )

    if (this.guards.some(g => g.isChasing)) {
      this.player.reduceStealthBy(0.3)
    }
    this.registry.set('alerted', this.guards.some(g => g.isChasing))
  }
}
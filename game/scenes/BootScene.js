import * as Phaser from 'phaser'
import { createPlayerTextures } from '@/game/textures/PlayerTextures'
import { createWorldTextures }  from '@/game/textures/WorldTextures'
import { createEnemyTextures }  from '@/game/textures/EnemyTextures'

export class BootScene extends Phaser.Scene {
  constructor() { super({ key: 'BootScene' }) }

  create() {
    createWorldTextures(this)
    createPlayerTextures(this)
    createEnemyTextures(this)
    this._createAnimations()
    this.scene.start('MenuScene')
  }

  _createAnimations() {
    // Player run
    this.anims.create({
      key: 'p_run',
      frames: Array.from({ length: 8 }, (_, i) => ({ key: `p_run${i}` })),
      frameRate: 14,
      repeat: -1
    })
    this.anims.create({
      key: 'p_idle',
      frames: [{ key: 'p_idle' }, { key: 'p_run0' }, { key: 'p_idle' }],
      frameRate: 3, repeat: -1
    })
    this.anims.create({
      key: 'p_jump',
      frames: [{ key: 'p_jump' }],
      frameRate: 1, repeat: 0
    })
    this.anims.create({
      key: 'p_djump',
      frames: [{ key: 'p_djump' }, { key: 'p_jump' }],
      frameRate: 8, repeat: 0
    })
    this.anims.create({
      key: 'p_fall',
      frames: [{ key: 'p_fall' }],
      frameRate: 1, repeat: 0
    })
    this.anims.create({
      key: 'p_wall',
      frames: [{ key: 'p_wall' }],
      frameRate: 1, repeat: 0
    })
    this.anims.create({
      key: 'p_dash',
      frames: [{ key: 'p_dash' }],
      frameRate: 1, repeat: 0
    })
    this.anims.create({
      key: 'p_attack',
      frames: [{ key: 'p_attack' }, { key: 'p_idle' }],
      frameRate: 10, repeat: 0
    })
    this.anims.create({
      key: 'p_land',
      frames: [{ key: 'p_land' }, { key: 'p_idle' }],
      frameRate: 12, repeat: 0
    })
    // Enemy
    this.anims.create({
      key: 'e_walk',
      frames: Array.from({ length: 6 }, (_, i) => ({ key: `e_walk${i}` })),
      frameRate: 10, repeat: -1
    })
    this.anims.create({
      key: 'e_idle',
      frames: [{ key: 'e_idle' }],
      frameRate: 1, repeat: -1
    })
    this.anims.create({
      key: 'e_alert',
      frames: [{ key: 'e_alert' }],
      frameRate: 1, repeat: 0
    })
  }
}
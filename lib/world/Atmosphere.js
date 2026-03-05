export class Atmosphere {
  constructor(scene) {
    this.scene = scene
  }

  create() {
    this._addFog()
    this._addVignette()
    this._addDust()
  }

  _addFog() {
    for (let i = 0; i < 5; i++) {
      const fog = this.scene.add.graphics()
      fog.fillStyle(0x0a0a1e, 0.07)
      fog.fillRect(0, 350 + i * 30, 900, 80)
      this.scene.tweens.add({
        targets: fog,
        x: { from: -50, to: 50 },
        duration: 6000 + i * 1500,
        yoyo: true, repeat: -1,
        ease: 'Sine.easeInOut',
        delay: i * 800
      })
    }
  }

  _addVignette() {
    const v = this.scene.add.graphics()
    for (let i = 0; i < 80; i++) {
      v.lineStyle(1, 0x000000, (i / 80) * 0.7)
      v.strokeRect(i, i, 900 - i * 2, 550 - i * 2)
    }
    v.setDepth(100).setAlpha(0.4)
  }

  _addDust() {
    for (let i = 0; i < 20; i++) {
      const dust = this.scene.add.circle(
        Phaser.Math.Between(0, 900),
        Phaser.Math.Between(200, 520),
        Math.random() * 2 + 0.5,
        0xc9a84c, Math.random() * 0.3
      )
      this.scene.tweens.add({
        targets: dust,
        x: dust.x + Phaser.Math.Between(-100, 100),
        y: dust.y + Phaser.Math.Between(-40, 40),
        alpha: 0,
        duration: Phaser.Math.Between(3000, 7000),
        repeat: -1, yoyo: true,
        delay: Phaser.Math.Between(0, 4000)
      })
    }
  }
}
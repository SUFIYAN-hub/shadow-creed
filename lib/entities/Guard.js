export class Guard {
  constructor(scene, data, platforms, sound, speed = 60) {
    this.scene    = scene
    this.sound    = sound
    this.patrol   = data.patrol
    this.direction = 1
    this.state    = 'patrol'
    this.alertLevel = 0
    this.returnPos  = data.x
    this.alerted    = false
    this.speed = speed

    this.sprite = scene.physics.add.sprite(data.x, data.buildingY - 52, 'guard_idle')
    this.sprite.setDepth(30).setCollideWorldBounds(true)
    this.sprite.setGravityY(200)
    this.sprite.body.setSize(20, 44).setOffset(6, 4)
    scene.physics.add.collider(this.sprite, platforms)

    this.alertIcon = scene.add.image(data.x, data.buildingY - 75, 'alert')
      .setDepth(40).setAlpha(0)

    this.visionCone = scene.add.graphics().setDepth(25).setAlpha(0.08)
  }

  update(playerSprite, playerStealth, onCatch) {
    if (this.state === 'dead') return

    const dist    = Phaser.Math.Distance.Between(
      playerSprite.x, playerSprite.y, this.sprite.x, this.sprite.y
    )
    const stealthFactor  = playerStealth / 100
    const detectionRange = 130 * stealthFactor
    const inVision = dist < detectionRange &&
      ((this.direction > 0 && playerSprite.x > this.sprite.x) ||
       (this.direction < 0 && playerSprite.x < this.sprite.x))

    // Alert level
    this.alertLevel = inVision
      ? Math.min(100, this.alertLevel + 1.5)
      : Math.max(0, this.alertLevel - 0.8)

    // Vision cone
    this.visionCone.clear()
    const dir = this.direction > 0 ? 0 : Math.PI
    this.visionCone.fillStyle(
      this.state === 'chase' ? 0xff4400 : 0xffaa00,
      this.state === 'chase' ? 0.12 : 0.07
    )
    this.visionCone.slice(this.sprite.x, this.sprite.y, 120, dir - 0.5, dir + 0.5, false)
    this.visionCone.fillPath()

    // Alert icon
    this.alertIcon.setPosition(this.sprite.x, this.sprite.y - 45)
    this.alertIcon.setAlpha(this.alertLevel / 100)

    // State transitions
    if (this.alertLevel >= 100) {
      if (this.state !== 'chase') this.sound.play('alert')
      this.state = 'chase'
    } else if (this.alertLevel > 40) {
      this.state = 'alert'
    } else if (this.state !== 'chase') {
      this.state = 'patrol'
    }

    // Behavior
    if (this.state === 'patrol') {
      this.sprite.setVelocityX(this.direction * this.speed)
      this.sprite.anims.play('guard_walk', true)
      if (this.sprite.x >= this.patrol[1]) this.direction = -1
      if (this.sprite.x <= this.patrol[0]) this.direction = 1
      this.sprite.setFlipX(this.direction < 0)
    } else if (this.state === 'alert') {
      this.sprite.setVelocityX(0)
      this.sprite.anims.play('guard_alert', true)
      this.sprite.setFlipX(playerSprite.x < this.sprite.x)
    } else if (this.state === 'chase') {
      const dir = playerSprite.x > this.sprite.x ? 1 : -1
      this.sprite.setVelocityX(dir * (this.speed * 2))
      this.sprite.anims.play('guard_walk', true)
      this.sprite.setFlipX(dir < 0)
      if (dist < 30) onCatch()
    }
  }

  eliminate() {
    this.state = 'dead'
    for (let i = 0; i < 12; i++) {
      const spark = this.scene.add.circle(
        this.sprite.x + Phaser.Math.Between(-10, 10),
        this.sprite.y + Phaser.Math.Between(-10, 10),
        Phaser.Math.Between(2, 5), 0x8b1a1a, 0.8
      ).setDepth(50)
      this.scene.tweens.add({
        targets: spark,
        x: spark.x + Phaser.Math.Between(-30, 30),
        y: spark.y + Phaser.Math.Between(-30, 30),
        alpha: 0, duration: 500,
        onComplete: () => spark.destroy()
      })
    }
    this.alertIcon.setAlpha(0)
    this.visionCone.clear()
    this.sprite.destroy()
  }

  get isChasing() { return this.state === 'chase' }
  get isDead()    { return this.state === 'dead'  }
}
export class Player {
  constructor(scene, x, y, sound) {
    this.scene    = scene
    this.sound    = sound
    this.isAttacking = false
    this.stealth  = 100

    this.sprite = scene.physics.add.sprite(x, y, 'player_idle')
    this.sprite.setDepth(30).setCollideWorldBounds(true)
    this.sprite.setGravityY(200)
    this.sprite.body.setSize(20, 44).setOffset(6, 4)

    this.shadow = scene.add.ellipse(x, 548, 24, 6, 0x000000, 0.4).setDepth(29)
    this.glow   = scene.add.circle(x, y, 20, 0xc9a84c, 0.05).setDepth(29)

    this._setupControls()
  }

  _setupControls() {
    const scene = this.scene
    this.cursors = scene.input.keyboard.createCursorKeys()
    this.wasd    = scene.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      right: Phaser.Input.Keyboard.KeyCodes.D,
      attack: Phaser.Input.Keyboard.KeyCodes.F,
    })
    this.jumpKey = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE)
  }

  update(onGuardKill) {
    if (this.scene.gameOver) return
    const onGround = this.sprite.body.blocked.down
    const left     = this.cursors.left.isDown  || this.wasd.left.isDown
    const right    = this.cursors.right.isDown || this.wasd.right.isDown
    const jump     = Phaser.Input.Keyboard.JustDown(this.jumpKey) ||
                     Phaser.Input.Keyboard.JustDown(this.cursors.up)

    if (left) {
      this.sprite.setVelocityX(-200).setFlipX(true)
      if (onGround) this.sprite.anims.play('run', true)
    } else if (right) {
      this.sprite.setVelocityX(200).setFlipX(false)
      if (onGround) this.sprite.anims.play('run', true)
    } else {
      this.sprite.setVelocityX(0)
      if (onGround) this.sprite.anims.play('idle', true)
    }

    if (jump && onGround) {
      this.sprite.setVelocityY(-520)
      this.sprite.anims.play('jump', true)
      this._spawnJumpDust()
      this.sound.play('jump')
    }

    if (!onGround && this.sprite.body.velocity.y < 0) {
      this.sprite.anims.play('jump', true)
    }

    if (Phaser.Input.Keyboard.JustDown(this.wasd.attack) && !this.isAttacking) {
      this.sprite.anims.play('attack', true)
      this._performAttack(onGuardKill)
    }

    this.shadow.setPosition(this.sprite.x, 548)
    this.glow.setPosition(this.sprite.x, this.sprite.y)

    // Stealth
    if (Math.abs(this.sprite.body.velocity.x) > 100) {
      this.stealth = Math.max(0, this.stealth - 0.05)
    } else {
      this.stealth = Math.min(100, this.stealth + 0.03)
    }
    this.sound.tickFootstep(this.sprite.body.velocity.x)
    this.scene.registry.set('stealth', this.stealth)
  }

  _performAttack(onGuardKill) {
    this.isAttacking = true
    this.sound.play('blade')
    const blade = this.scene.add.rectangle(
      this.sprite.flipX ? this.sprite.x - 20 : this.sprite.x + 20,
      this.sprite.y, 30, 4, 0xc9a84c, 0.9
    ).setDepth(35)
    this.scene.tweens.add({
      targets: blade, scaleX: 0, alpha: 0, duration: 250,
      onComplete: () => { blade.destroy(); this.isAttacking = false }
    })
    onGuardKill(this.sprite.x, this.sprite.y)
  }

  _spawnJumpDust() {
    for (let i = 0; i < 6; i++) {
      const dust = this.scene.add.circle(
        this.sprite.x + Phaser.Math.Between(-12, 12),
        this.sprite.y + 20,
        Phaser.Math.Between(2, 5), 0x888899, 0.5
      ).setDepth(28)
      this.scene.tweens.add({
        targets: dust,
        x: dust.x + Phaser.Math.Between(-20, 20),
        y: dust.y + Phaser.Math.Between(5, 20),
        alpha: 0, scaleX: 0, scaleY: 0, duration: 400,
        onComplete: () => dust.destroy()
      })
    }
  }

  reduceStealthBy(amount) {
    this.stealth = Math.max(0, this.stealth - amount)
    this.scene.registry.set('stealth', this.stealth)
  }
}
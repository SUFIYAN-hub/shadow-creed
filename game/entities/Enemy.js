import * as Phaser from 'phaser'

export class Enemy {
  constructor(scene, x, y, patrol) {
    this.scene   = scene
    this.patrol  = patrol || { left: x - 120, right: x + 120 }
    this.state   = 'patrol'
    this.dir     = 1
    this.alertLevel  = 0
    this.isDead  = false
    this.speed   = 70

    // Sprite
    this.sprite = scene.physics.add.sprite(x, y, 'e_idle')
    this.sprite.setDepth(10)
    this.sprite.setCollideWorldBounds(true)
    this.sprite.body.setSize(24, 52)
    this.sprite.body.setOffset(16, 22)
    this.sprite.setGravityY(400)

    // Glow — purple corruption
    this.glow = scene.add.circle(x, y, 28, 0x660088, 0.08).setDepth(9)

    // Alert icon
    this.alertIcon = scene.add.text(x, y - 52, '!', {
      fontSize: '18px', color: '#ff4400',
      fontFamily: 'serif', fontStyle: 'bold',
      shadow: { x: 0, y: 0, color: '#ff2200', blur: 10, fill: true }
    }).setOrigin(0.5).setAlpha(0).setDepth(20)

    // Detection range indicator (subtle)
    this.visionGfx = scene.add.graphics().setDepth(8).setAlpha(0.06)
  }

  update(playerSprite, platforms) {
    if (this.isDead) return

    const px  = playerSprite.x
    const py  = playerSprite.y
    const ex  = this.sprite.x
    const ey  = this.sprite.y
    const dist = Phaser.Math.Distance.Between(px, py, ex, ey)

    // ── DETECTION ──
    if (dist < 180 && Math.abs(py - ey) < 60) {
      this.alertLevel = Math.min(100, this.alertLevel + 2.5)
    } else {
      this.alertLevel = Math.max(0, this.alertLevel - 1)
    }

    // State machine
    if      (this.alertLevel >= 100) this.state = 'chase'
    else if (this.alertLevel > 30)   this.state = 'alert'
    else                              this.state = 'patrol'

    // ── ALERT ICON ──
    this.alertIcon.setPosition(ex, ey - 52)
    this.alertIcon.setAlpha(this.alertLevel / 100)
    if (this.state === 'chase') {
      this.alertIcon.setScale(1 + Math.sin(Date.now() / 80) * 0.1)
    }

    // ── GLOW ──
    const glowColor = this.state === 'chase'  ? 0xff2200 :
                      this.state === 'alert'  ? 0xaa4400 : 0x660088
    this.glow.setPosition(ex, ey)
    this.glow.setFillStyle(glowColor,
      this.state === 'chase' ? 0.18 + Math.sin(Date.now() / 80) * 0.06 : 0.08
    )

    // ── VISION CONE ──
    this.visionGfx.clear()
    if (this.alertLevel > 10) {
      this.visionGfx.fillStyle(
        this.state === 'chase' ? 0xff4400 : 0xffaa00,
        0.04 + (this.alertLevel / 100) * 0.06
      )
      const vdir = this.dir
      this.visionGfx.fillTriangle(
        ex, ey,
        ex + vdir * 180, ey - 50,
        ex + vdir * 180, ey + 50
      )
    }

    // ── BEHAVIOR ──
    switch (this.state) {
      case 'patrol': this._patrol(); break
      case 'alert':  this._alertState(px, ex); break
      case 'chase':  this._chase(px, py); break
    }
  }

  _patrol() {
    this.sprite.setVelocityX(this.dir * this.speed)
    this.sprite.setFlipX(this.dir < 0)
    this.sprite.play('e_walk', true)

    if (this.sprite.x >= this.patrol.right) this.dir = -1
    if (this.sprite.x <= this.patrol.left)  this.dir =  1
  }

  _alertState(px, ex) {
    // Turn to face player
    this.dir = px > ex ? 1 : -1
    this.sprite.setFlipX(this.dir < 0)
    this.sprite.setVelocityX(0)
    this.sprite.play('e_alert', true)
  }

  _chase(px, py) {
    const dir = px > this.sprite.x ? 1 : -1
    this.dir  = dir
    this.sprite.setVelocityX(dir * this.speed * 1.8)
    this.sprite.setFlipX(dir < 0)
    this.sprite.play('e_walk', true)

    // Jump toward player if they're above
    if (py < this.sprite.y - 80 && this.sprite.body.blocked.down) {
      this.sprite.setVelocityY(-500)
    }
  }

  hit() {
    if (this.isDead) return
    this.isDead = true
    this.sprite.setVelocityX(0)
    this.sprite.setVelocityY(-200)

    // Death burst — purple corruption
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2
      const speed = Phaser.Math.Between(40, 120)
      const p = this.scene.add.circle(
        this.sprite.x, this.sprite.y,
        Phaser.Math.Between(2, 6),
        i % 2 === 0 ? 0x8800cc : 0x4400aa,
        0.9
      ).setDepth(15)
      this.scene.tweens.add({
        targets: p,
        x: this.sprite.x + Math.cos(angle) * speed,
        y: this.sprite.y + Math.sin(angle) * speed,
        alpha: 0, scale: 0.1,
        duration: Phaser.Math.Between(300, 600),
        onComplete: () => p.destroy()
      })
    }
    // Death ring
    const ring = this.scene.add.circle(
      this.sprite.x, this.sprite.y, 8, 0xaa00ff, 0.5
    ).setDepth(14)
    this.scene.tweens.add({
      targets: ring, scale: 7, alpha: 0,
      duration: 400, onComplete: () => ring.destroy()
    })

    // Fade out
    this.scene.tweens.add({
      targets: [this.sprite, this.glow, this.alertIcon],
      alpha: 0, y: this.sprite.y - 30,
      duration: 500,
      onComplete: () => {
        this.sprite.destroy()
        this.glow.destroy()
        this.alertIcon.destroy()
        this.visionGfx.destroy()
      }
    })
  }
}
import * as Phaser from 'phaser'

export class Player {
  constructor(scene, x, y) {
    this.scene = scene

    // ── SPRITE ──
    this.sprite = scene.physics.add.sprite(x, y, 'p_idle')
    this.sprite.setDepth(10)
    this.sprite.setCollideWorldBounds(true)
    this.sprite.body.setSize(22, 52)
    this.sprite.body.setOffset(17, 20)
    this.sprite.setGravityY(200)

    // ── GLOW LAYERS (Ori style) ──
    this.glowOuter = scene.add.circle(x, y, 32, 0x44aaff, 0.06).setDepth(9)
    this.glowMid   = scene.add.circle(x, y, 20, 0x88ddff, 0.10).setDepth(9)
    this.glowInner = scene.add.circle(x, y, 10, 0xaaeeff, 0.18).setDepth(9)

    // ── TRAIL ──
    this.trail     = []
    this.trailTimer = 0

    // ── STATE ──
    this.jumpCount    = 0
    this.coyoteTime   = 0
    this.jumpBuffer   = 0
    this.isWallSliding = false
    this.wallJumpTimer = 0
    this.isDashing    = false
    this.dashTimer    = 0
    this.dashCooldown = 0
    this.isAttacking  = false
    this.attackTimer  = 0
    this.wasOnGround  = false
    this.landTimer    = 0
    this.facingRight  = true
    this.score        = 0
    this.health       = 3

    // Jump hold
    this.jumpHeld     = false
    this.jumpHeldTime = 0

    // ── INPUT ──
    this.cursors = scene.input.keyboard.createCursorKeys()
    this.keys    = scene.input.keyboard.addKeys({
      w:     Phaser.Input.Keyboard.KeyCodes.W,
      a:     Phaser.Input.Keyboard.KeyCodes.A,
      s:     Phaser.Input.Keyboard.KeyCodes.S,
      d:     Phaser.Input.Keyboard.KeyCodes.D,
      dash:  Phaser.Input.Keyboard.KeyCodes.SPACE,
      atk:   Phaser.Input.Keyboard.KeyCodes.F,
      down:  Phaser.Input.Keyboard.KeyCodes.S,
    })

    // ── SOUNDS (placeholder) ──
    this._initSounds()
  }

  _initSounds() {
    // Web Audio API — no files needed
    try {
      this.audioCtx = new (window.AudioContext || window.webkitAudioContext)()
    } catch(e) {
      this.audioCtx = null
    }
  }

  _playSound(type) {
    if (!this.audioCtx) return
    const ctx = this.audioCtx
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)

    const sounds = {
      jump:   { freq: 320, endFreq: 580, type: 'sine',    dur: 0.12, vol: 0.08 },
      djump:  { freq: 480, endFreq: 880, type: 'sine',    dur: 0.18, vol: 0.10 },
      dash:   { freq: 220, endFreq: 440, type: 'sawtooth',dur: 0.10, vol: 0.06 },
      land:   { freq: 120, endFreq: 60,  type: 'sine',    dur: 0.10, vol: 0.08 },
      attack: { freq: 600, endFreq: 200, type: 'sawtooth',dur: 0.12, vol: 0.07 },
      walljump:{ freq: 280, endFreq: 520, type: 'sine',   dur: 0.14, vol: 0.07 },
      collect:{ freq: 880, endFreq: 1320,type: 'sine',    dur: 0.16, vol: 0.09 },
    }

    const s = sounds[type]
    if (!s) return
    osc.type = s.type
    osc.frequency.setValueAtTime(s.freq, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(s.endFreq, ctx.currentTime + s.dur)
    gain.gain.setValueAtTime(s.vol, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + s.dur)
    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + s.dur)
  }

  // ── PARTICLES ─────────────────────────────────────────

  _spawnJumpDust(x, y) {
    for (let i = 0; i < 10; i++) {
      const angle = Phaser.Math.Between(160, 380) * (Math.PI / 180)
      const speed = Phaser.Math.Between(30, 90)
      const p = this.scene.add.circle(
        x + Phaser.Math.Between(-8, 8), y + 10,
        Phaser.Math.Between(2, 5), 0x88ddff, 0.7
      ).setDepth(8)
      this.scene.tweens.add({
        targets: p,
        x: p.x + Math.cos(angle) * speed,
        y: p.y + Math.sin(angle) * speed,
        alpha: 0, scale: 0.2,
        duration: Phaser.Math.Between(300, 600),
        ease: 'Power2',
        onComplete: () => p.destroy()
      })
    }
  }

  _spawnDoubleJumpBurst(x, y) {
    // Ring burst
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2
      const speed = Phaser.Math.Between(40, 100)
      const p = this.scene.add.circle(
        x, y,
        Phaser.Math.Between(2, 6),
        i % 2 === 0 ? 0xaaeeff : 0x66bbff,
        0.9
      ).setDepth(8)
      this.scene.tweens.add({
        targets: p,
        x: x + Math.cos(angle) * speed,
        y: y + Math.sin(angle) * speed,
        alpha: 0, scale: 0.1,
        duration: Phaser.Math.Between(400, 700),
        ease: 'Power2',
        onComplete: () => p.destroy()
      })
    }
    // Glow ring expand
    const ring = this.scene.add.circle(x, y, 4, 0x88ddff, 0.4).setDepth(8)
    this.scene.tweens.add({
      targets: ring,
      scale: 8, alpha: 0,
      duration: 500, ease: 'Power2',
      onComplete: () => ring.destroy()
    })
  }

  _spawnLandDust(x, y) {
    // Wide flat burst
    for (let i = 0; i < 14; i++) {
      const angle = Phaser.Math.Between(185, 355) * (Math.PI / 180)
      const speed = Phaser.Math.Between(20, 80)
      const p = this.scene.add.circle(
        x + Phaser.Math.Between(-10, 10), y,
        Phaser.Math.Between(2, 6),
        0x66aa88, 0.5
      ).setDepth(8)
      this.scene.tweens.add({
        targets: p,
        x: p.x + Math.cos(angle) * speed,
        y: p.y + Math.sin(angle) * speed * 0.3,
        alpha: 0, scaleX: 2, scaleY: 0.5,
        duration: Phaser.Math.Between(300, 500),
        onComplete: () => p.destroy()
      })
    }
    // Shockwave ring
    const ring = this.scene.add.ellipse(x, y, 8, 4, 0x66aa88, 0.3).setDepth(8)
    this.scene.tweens.add({
      targets: ring,
      scaleX: 8, scaleY: 3, alpha: 0,
      duration: 400, ease: 'Power2',
      onComplete: () => ring.destroy()
    })
    // Camera micro shake
    this.scene.cameras.main.shake(80, 0.004)
  }

  _spawnDashTrail(x, y) {
    const p = this.scene.add.ellipse(
      x, y, 28, 48, 0x66bbff, 0.25
    ).setDepth(7)
    this.scene.tweens.add({
      targets: p,
      alpha: 0, scaleX: 0.3,
      duration: 250,
      onComplete: () => p.destroy()
    })
  }

  _spawnWallSlideParticle(x, y, dir) {
    const p = this.scene.add.circle(
      x + (dir > 0 ? -8 : 8), y + Phaser.Math.Between(-4, 4),
      Phaser.Math.Between(1, 3), 0x88cc99, 0.6
    ).setDepth(8)
    this.scene.tweens.add({
      targets: p,
      x: p.x + Phaser.Math.Between(-10, 10),
      y: p.y + 20,
      alpha: 0,
      duration: 300,
      onComplete: () => p.destroy()
    })
  }

  _spawnAttackBurst(x, y, dir) {
    for (let i = 0; i < 12; i++) {
      const spread = Phaser.Math.Between(-40, 40) * (Math.PI / 180)
      const angle  = (dir > 0 ? 0 : Math.PI) + spread
      const speed  = Phaser.Math.Between(60, 180)
      const p = this.scene.add.circle(
        x, y,
        Phaser.Math.Between(2, 5),
        i % 3 === 0 ? 0xffffff : 0x88ddff,
        0.9
      ).setDepth(12)
      this.scene.tweens.add({
        targets: p,
        x: x + Math.cos(angle) * speed,
        y: y + Math.sin(angle) * speed,
        alpha: 0, scale: 0.2,
        duration: Phaser.Math.Between(200, 400),
        onComplete: () => p.destroy()
      })
    }
    // Flash
    const flash = this.scene.add.circle(x, y, 20, 0xaaeeff, 0.4).setDepth(11)
    this.scene.tweens.add({
      targets: flash, scale: 3, alpha: 0,
      duration: 200, onComplete: () => flash.destroy()
    })
  }

  _updateTrail() {
    this.trailTimer++
    const spd = Math.abs(this.sprite.body.velocity.x)
    const interval = this.isDashing ? 1 : spd > 150 ? 3 : 6

    if (this.trailTimer >= interval) {
      this.trailTimer = 0
      const alpha = this.isDashing ? 0.35 : 0.15
      const color = this.isDashing ? 0x66bbff : 0x44aadd
      const p = this.scene.add.circle(
        this.sprite.x, this.sprite.y,
        this.isDashing ? 14 : 8,
        color, alpha
      ).setDepth(7)
      this.scene.tweens.add({
        targets: p, alpha: 0,
        scale: this.isDashing ? 0.3 : 0.5,
        duration: this.isDashing ? 200 : 300,
        onComplete: () => p.destroy()
      })
    }
  }

  // ── MAIN UPDATE ───────────────────────────────────────

  update() {
    const body     = this.sprite.body
    const onGround = body.blocked.down
    const onWallL  = body.blocked.left
    const onWallR  = body.blocked.right
    const onWall   = onWallL || onWallR

    const left   = this.cursors.left.isDown  || this.keys.a.isDown
    const right  = this.cursors.right.isDown || this.keys.d.isDown
    const down   = this.cursors.down.isDown  || this.keys.s.isDown
    const jumpJD = Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
                   Phaser.Input.Keyboard.JustDown(this.keys.w)
    const jumpHeld = this.cursors.up.isDown  || this.keys.w.isDown
    const dashJD = Phaser.Input.Keyboard.JustDown(this.keys.dash)
    const atkJD  = Phaser.Input.Keyboard.JustDown(this.keys.atk)

    // ── TIMERS ──
    if (this.dashTimer    > 0) this.dashTimer--
    if (this.dashCooldown > 0) this.dashCooldown--
    if (this.wallJumpTimer> 0) this.wallJumpTimer--
    if (this.attackTimer  > 0) this.attackTimer--
    if (this.landTimer    > 0) this.landTimer--

    // ── COYOTE TIME ──
    if (onGround) {
      this.coyoteTime = 10
      this.jumpCount  = 0
    } else {
      if (this.coyoteTime > 0) this.coyoteTime--
    }

    // ── JUMP BUFFER ──
    if (jumpJD) this.jumpBuffer = 12
    else if (this.jumpBuffer > 0) this.jumpBuffer--

    // ── LANDING ──
    if (onGround && !this.wasOnGround) {
      this._onLand()
    }
    this.wasOnGround = onGround

    // ── DASHING ──
    if (this.dashTimer > 0) {
      this._updateDash()
      this._updateGlow()
      this._updateTrail()
      this._syncGlow()
      return  // Skip normal movement during dash
    }

    // ── WALL SLIDE ──
    this.isWallSliding = false
    if (onWall && !onGround && body.velocity.y > 0 && (left || right)) {
      this.isWallSliding = true
      // Slow fall on wall
      if (body.velocity.y > 80) {
        this.sprite.setVelocityY(80)
      }
      const dir = onWallR ? 1 : -1
      if (Phaser.Math.Between(0, 3) === 0) {
        this._spawnWallSlideParticle(this.sprite.x, this.sprite.y, dir)
      }
      this.sprite.play('p_wall', true)
    }

    // ── WALL JUMP ──
    if (this.jumpBuffer > 0 && this.isWallSliding && this.wallJumpTimer === 0) {
      const dir = onWallR ? -1 : 1
      this.sprite.setVelocityX(dir * 320)
      this.sprite.setVelocityY(-560)
      this.wallJumpTimer = 18
      this.jumpBuffer    = 0
      this.jumpCount     = 1
      this._spawnJumpDust(this.sprite.x, this.sprite.y)
      this._playSound('walljump')
      this.sprite.play('p_jump', true)
      this._updateGlow()
      this._updateTrail()
      this._syncGlow()
      return
    }

    // ── HORIZONTAL MOVEMENT ──
    if (this.wallJumpTimer > 0) {
      // During wall jump — reduce control slightly
      const influence = 1 - this.wallJumpTimer / 18
      if (left) {
        this.sprite.setVelocityX(
          Phaser.Math.Linear(this.sprite.body.velocity.x, -260, influence * 0.15)
        )
        this.facingRight = false
        this.sprite.setFlipX(true)
      } else if (right) {
        this.sprite.setVelocityX(
          Phaser.Math.Linear(this.sprite.body.velocity.x, 260, influence * 0.15)
        )
        this.facingRight = true
        this.sprite.setFlipX(false)
      }
    } else {
      if (left) {
        this.sprite.setVelocityX(-260)
        this.facingRight = false
        this.sprite.setFlipX(true)
      } else if (right) {
        this.sprite.setVelocityX(260)
        this.facingRight = true
        this.sprite.setFlipX(false)
      } else {
        // Smooth deceleration
        this.sprite.setVelocityX(
          Phaser.Math.Linear(body.velocity.x, 0, 0.25)
        )
      }
    }

    // ── JUMP ──
    if (this.jumpBuffer > 0 && !this.isWallSliding) {
      if (this.coyoteTime > 0 || this.jumpCount < 2) {
        if (this.jumpCount === 0 || this.coyoteTime > 0) {
          // Normal jump
          this.sprite.setVelocityY(-600)
          this.jumpCount  = 1
          this.coyoteTime = 0
          this.jumpBuffer = 0
          this._spawnJumpDust(this.sprite.x, this.sprite.y)
          this._playSound('jump')
          this.sprite.play('p_jump', true)
        } else if (this.jumpCount === 1) {
          // Double jump
          this.sprite.setVelocityY(-560)
          this.jumpCount  = 2
          this.jumpBuffer = 0
          this._spawnDoubleJumpBurst(this.sprite.x, this.sprite.y)
          this._playSound('djump')
          this.sprite.play('p_djump', true)
        }
      }
    }

    // ── VARIABLE JUMP HEIGHT (hold = higher) ──
    if (jumpHeld && !onGround && body.velocity.y < -200) {
      this.sprite.setGravityY(100) // Lower gravity while holding
    } else {
      this.sprite.setGravityY(300) // Higher gravity when falling
    }

    // ── FAST FALL ──
    if (down && !onGround && body.velocity.y > 0) {
      this.sprite.setVelocityY(
        Phaser.Math.Linear(body.velocity.y, 700, 0.15)
      )
    }

    // ── DASH ──
    if (dashJD && this.dashCooldown === 0 && !this.isDashing) {
      this._startDash(left, right, down, jumpHeld)
    }

    // ── ATTACK ──
    if (atkJD && this.attackTimer === 0) {
      this._startAttack()
    }

    // ── ANIMATIONS ──
    this._updateAnims(onGround, left, right)

    // ── TRAIL + GLOW ──
    this._updateTrail()
    this._updateGlow()
    this._syncGlow()
  }

  // ── JUMP LANDING ──────────────────────────────────────
  _onLand() {
    this._spawnLandDust(this.sprite.x, this.sprite.y + 20)
    this._playSound('land')
    this.landTimer = 8
    this.sprite.play('p_land', true)
    // Squash effect
    this.sprite.setScale(1.3, 0.75)
    this.scene.tweens.add({
      targets: this.sprite,
      scaleX: 1, scaleY: 1,
      duration: 180, ease: 'Back.easeOut'
    })
  }

  // ── DASH ──────────────────────────────────────────────
  _startDash(left, right, down, up) {
    // Direction
    let dx = this.facingRight ? 1 : -1
    let dy = 0
    if (left)  dx = -1
    if (right) dx = 1
    if (down)  dy = 1
    if (up)    dy = -1
    if (down && left)  { dx = -0.707; dy = 0.707 }
    if (down && right) { dx =  0.707; dy = 0.707 }

    this.isDashing  = true
    this.dashTimer  = 14
    this.dashCooldown = 45
    this.dashDirX   = dx
    this.dashDirY   = dy
    this.sprite.setGravityY(0)
    this._playSound('dash')
    this.sprite.play('p_dash', true)

    // Dash burst
    for (let i = 0; i < 10; i++) {
      const p = this.scene.add.circle(
        this.sprite.x, this.sprite.y,
        Phaser.Math.Between(3, 8), 0x66bbff, 0.8
      ).setDepth(8)
      this.scene.tweens.add({
        targets: p,
        x: p.x - dx * Phaser.Math.Between(20, 60),
        y: p.y - dy * Phaser.Math.Between(10, 40),
        alpha: 0, scale: 0.2,
        duration: 300,
        onComplete: () => p.destroy()
      })
    }
  }

  _updateDash() {
    const speed = 520
    this.sprite.setVelocityX(this.dashDirX * speed)
    this.sprite.setVelocityY(this.dashDirY * speed)
    this._spawnDashTrail(this.sprite.x, this.sprite.y)

    if (this.dashTimer === 0) {
      this.isDashing = false
      this.sprite.setGravityY(300)
      // Dash end burst
      const ring = this.scene.add.circle(
        this.sprite.x, this.sprite.y, 8, 0x88ddff, 0.4
      ).setDepth(8)
      this.scene.tweens.add({
        targets: ring, scale: 5, alpha: 0,
        duration: 300, onComplete: () => ring.destroy()
      })
    }
  }

  // ── ATTACK ────────────────────────────────────────────
  _startAttack() {
    this.attackTimer = 20
    this.isAttacking = true
    this._spawnAttackBurst(
      this.sprite.x + (this.facingRight ? 28 : -28),
      this.sprite.y,
      this.facingRight ? 1 : -1
    )
    this._playSound('attack')
    this.sprite.play('p_attack', true)
    this.scene.time.delayedCall(200, () => { this.isAttacking = false })
    return {
      x: this.sprite.x + (this.facingRight ? 28 : -28),
      y: this.sprite.y,
      dir: this.facingRight ? 1 : -1
    }
  }

  // ── ANIMATIONS ────────────────────────────────────────
  _updateAnims(onGround, left, right) {
    if (this.attackTimer > 10) return
    if (this.landTimer  > 0)   return
    if (this.isDashing)         return

    if (onGround) {
      if (left || right) {
        this.sprite.play('p_run', true)
      } else {
        this.sprite.play('p_idle', true)
      }
    } else {
      if (!this.isWallSliding) {
        if (this.sprite.body.velocity.y < -100) {
          this.sprite.play('p_jump', true)
        } else if (this.sprite.body.velocity.y > 100) {
          this.sprite.play('p_fall', true)
        }
      }
    }
  }

  // ── GLOW UPDATE ───────────────────────────────────────
  _updateGlow() {
    const t = Date.now() / 500
    const baseAlpha  = this.isDashing ? 0.25 : 0.07
    const pulseAlpha = Math.sin(t) * 0.03

    this.glowOuter.setAlpha(baseAlpha + pulseAlpha)
    this.glowMid.setAlpha((baseAlpha + 0.06) + pulseAlpha)
    this.glowInner.setAlpha((baseAlpha + 0.14) + pulseAlpha)

    // Color shifts
    const color = this.isDashing  ? 0x44aaff :
                  this.isWallSliding ? 0x44ffaa : 0x66bbff
    this.glowOuter.setFillStyle(color, this.glowOuter.alpha)
    this.glowMid.setFillStyle(color,   this.glowMid.alpha)
    this.glowInner.setFillStyle(color, this.glowInner.alpha)

    // Scale pulse
    const scale = 1 + Math.sin(t * 1.3) * 0.06
    this.glowOuter.setScale(scale)
    this.glowInner.setScale(1 + Math.sin(t * 2) * 0.08)
  }

  _syncGlow() {
    const x = this.sprite.x
    const y = this.sprite.y - 4
    this.glowOuter.setPosition(x, y)
    this.glowMid.setPosition(x, y)
    this.glowInner.setPosition(x, y)
  }

  get x() { return this.sprite.x }
  get y() { return this.sprite.y }
}
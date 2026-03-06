export function createPlayerTextures(scene) {
  _idle(scene)
  for (let i = 0; i < 8; i++) _run(scene, i)
  _jump(scene)
  _doubleJump(scene)
  _fall(scene)
  _wallSlide(scene)
  _dash(scene)
  _attack(scene)
  _land(scene)
}

function _drawSpirit(g, { legL=0, legR=0, armL=0, armR=0, bob=0, state='idle', dashState=false }) {
  const cx = 28
  const by = dashState ? 20 : 8 + bob

  // ── OUTER GLOW AURA ──
  g.fillStyle(0x88ddff, 0.04)
  g.fillCircle(cx, by + 20, 30)
  g.fillStyle(0xaaeeff, 0.06)
  g.fillCircle(cx, by + 20, 22)

  // ── SPIRIT TAIL (flows behind) ──
  if (state === 'run' || state === 'dash') {
    g.fillStyle(0x66bbff, 0.15)
    g.fillTriangle(cx - 4, by + 30, cx + 4, by + 30, cx - 20, by + 44)
    g.fillStyle(0x88ddff, 0.1)
    g.fillTriangle(cx - 3, by + 32, cx + 3, by + 32, cx - 14, by + 48)
  }

  // ── LEGS ──
  if (state === 'slide') {
    // Slide — tucked horizontal
    g.fillStyle(0xaaddff, 0.7)
    g.fillEllipse(cx - 4, by + 40, 28, 12)
    g.fillStyle(0xcceeff, 0.5)
    g.fillEllipse(cx - 4, by + 40, 20, 8)
  } else {
    // Left leg
    const llLen = 14 + legL * 0.5
    g.fillStyle(0x88ccff, 0.6)
    g.fillRect(cx - 9, by + 34, 7, llLen)
    g.fillStyle(0xaadeff, 0.5)
    g.fillRect(cx - 8, by + 34, 5, 6)
    // Foot glow
    g.fillStyle(0x66aaff, 0.5)
    g.fillEllipse(cx - 5, by + 34 + llLen, 10, 5)
    g.fillStyle(0xaaddff, 0.3)
    g.fillEllipse(cx - 5, by + 34 + llLen, 6, 3)

    // Right leg
    const rlLen = 14 - legR * 0.5
    g.fillStyle(0x77bbee, 0.55)
    g.fillRect(cx + 2, by + 34, 7, rlLen)
    g.fillStyle(0x99ccee, 0.45)
    g.fillRect(cx + 3, by + 34, 5, 6)
    g.fillStyle(0x55aaee, 0.45)
    g.fillEllipse(cx + 6, by + 34 + rlLen, 10, 5)
    g.fillStyle(0x99ccff, 0.25)
    g.fillEllipse(cx + 6, by + 34 + rlLen, 6, 3)
  }

  // ── ROBE / BODY ──
  g.fillStyle(0x99ddff, 0.55)
  g.fillEllipse(cx, by + 26, 22, 20)
  // Robe inner glow
  g.fillStyle(0xbbeeFF, 0.4)
  g.fillEllipse(cx, by + 24, 16, 15)
  // Robe highlight
  g.fillStyle(0xddf5ff, 0.3)
  g.fillEllipse(cx - 3, by + 21, 8, 7)

  // ── ARMS ──
  if (state === 'attack') {
    // Extended right arm — energy beam
    g.fillStyle(0x88ddff, 0.7)
    g.fillRect(cx + 10, by + 16, 22, 5)
    g.fillStyle(0xaaeeff, 0.5)
    g.fillRect(cx + 10, by + 16, 22, 2)
    // Energy burst at tip
    g.fillStyle(0xffffff, 0.8)
    g.fillCircle(cx + 32, by + 18, 5)
    g.fillStyle(0x88ddff, 0.4)
    g.fillCircle(cx + 32, by + 18, 9)
    // Left arm back
    g.fillStyle(0x77bbdd, 0.5)
    g.fillEllipse(cx - 14, by + 22 + armL * 0.2, 8, 12)
  } else {
    // Right arm
    g.fillStyle(0x88ccff, 0.6)
    g.fillEllipse(cx + 13, by + 20 + armR * 0.25, 8, 13)
    g.fillStyle(0xaaddff, 0.4)
    g.fillEllipse(cx + 13, by + 18 + armR * 0.25, 6, 7)
    // Right hand glow
    g.fillStyle(0x88ddff, 0.5)
    g.fillCircle(cx + 14, by + 26 + armR * 0.25, 4)
    g.fillStyle(0xccf0ff, 0.3)
    g.fillCircle(cx + 13, by + 25 + armR * 0.25, 2)

    // Left arm
    g.fillStyle(0x77bbee, 0.55)
    g.fillEllipse(cx - 13, by + 20 - armL * 0.25, 8, 13)
    g.fillStyle(0x99ccee, 0.38)
    g.fillEllipse(cx - 13, by + 18 - armL * 0.25, 6, 7)
    g.fillStyle(0x77ccee, 0.45)
    g.fillCircle(cx - 14, by + 26 - armL * 0.25, 4)
  }

  // ── NECK / COLLAR ──
  g.fillStyle(0xaaddff, 0.5)
  g.fillEllipse(cx, by + 14, 12, 8)

  // ── HEAD ──
  // Head outer glow
  g.fillStyle(0x66bbff, 0.12)
  g.fillCircle(cx, by + 8, 18)
  g.fillStyle(0x88ccff, 0.18)
  g.fillCircle(cx, by + 8, 14)
  // Head main
  g.fillStyle(0xbbecff, 0.75)
  g.fillCircle(cx, by + 8, 11)
  // Head inner bright
  g.fillStyle(0xddf5ff, 0.6)
  g.fillCircle(cx, by + 7, 8)
  // Head core
  g.fillStyle(0xeefaff, 0.5)
  g.fillCircle(cx, by + 6, 5)
  // Brightest point
  g.fillStyle(0xffffff, 0.7)
  g.fillCircle(cx - 2, by + 4, 3)

  // ── SPIRIT WISPS (hair/feathers) ──
  g.fillStyle(0x88ddff, 0.4)
  g.fillEllipse(cx - 8, by - 2, 6, 12)
  g.fillEllipse(cx + 8, by - 1, 5, 10)
  g.fillEllipse(cx,     by - 4, 5, 10)
  g.fillStyle(0xaaeeff, 0.25)
  g.fillEllipse(cx - 8, by - 4, 4, 8)
  g.fillEllipse(cx + 8, by - 3, 3, 7)
  g.fillEllipse(cx,     by - 6, 3, 8)

  // ── EYES ──
  g.fillStyle(0xffffff, 0.9)
  g.fillCircle(cx - 3, by + 8, 3)
  g.fillCircle(cx + 3, by + 8, 3)
  g.fillStyle(0x44aaff, 1)
  g.fillCircle(cx - 3, by + 8, 2)
  g.fillCircle(cx + 3, by + 8, 2)
  g.fillStyle(0x0044aa, 1)
  g.fillCircle(cx - 3, by + 9, 1)
  g.fillCircle(cx + 3, by + 9, 1)
  g.fillStyle(0xffffff, 0.9)
  g.fillRect(cx - 4, by + 7, 1, 1)
  g.fillRect(cx + 2, by + 7, 1, 1)

  // ── DASH STATE ──
  if (dashState) {
    g.fillStyle(0x66bbff, 0.15)
    for (let i = 0; i < 4; i++) {
      g.fillEllipse(cx - 8 - i * 10, by + 16, 8 - i, 24 - i * 2)
    }
  }
}

function _idle(scene) {
  const g = scene.make.graphics({ add: false })
  _drawSpirit(g, { legL: 0, legR: 0, armL: 0, armR: 0, bob: 0, state: 'idle' })
  g.generateTexture('p_idle', 56, 80)
  g.destroy()
}

function _run(scene, frame) {
  const g = scene.make.graphics({ add: false })
  const t = (frame / 8) * Math.PI * 2
  _drawSpirit(g, {
    legL:  Math.sin(t) * 12,
    legR:  Math.sin(t + Math.PI) * 12,
    armL:  Math.cos(t) * 9,
    armR:  Math.cos(t + Math.PI) * 9,
    bob:   Math.abs(Math.sin(t)) * 2,
    state: 'run'
  })
  g.generateTexture(`p_run${frame}`, 56, 80)
  g.destroy()
}

function _jump(scene) {
  const g = scene.make.graphics({ add: false })
  _drawSpirit(g, { legL: -14, legR: 10, armL: -18, armR: -16, bob: 0, state: 'jump' })
  g.generateTexture('p_jump', 56, 80)
  g.destroy()
}

function _doubleJump(scene) {
  const g = scene.make.graphics({ add: false })
  _drawSpirit(g, { legL: -18, legR: 14, armL: -22, armR: -20, bob: 0, state: 'djump' })
  // Extra burst ring
  g.fillStyle(0x88ddff, 0.2)
  g.fillCircle(28, 28, 24)
  g.fillStyle(0xaaeeff, 0.15)
  g.fillCircle(28, 28, 18)
  g.generateTexture('p_djump', 56, 80)
  g.destroy()
}

function _fall(scene) {
  const g = scene.make.graphics({ add: false })
  _drawSpirit(g, { legL: 12, legR: -8, armL: 16, armR: 14, bob: 0, state: 'fall' })
  g.generateTexture('p_fall', 56, 80)
  g.destroy()
}

function _wallSlide(scene) {
  const g = scene.make.graphics({ add: false })
  _drawSpirit(g, { legL: 6, legR: 6, armL: -10, armR: -8, bob: 0, state: 'wall' })
  g.generateTexture('p_wall', 56, 80)
  g.destroy()
}

function _dash(scene) {
  const g = scene.make.graphics({ add: false })
  _drawSpirit(g, { legL: 0, legR: 0, armL: 0, armR: 0, bob: 0, state: 'dash', dashState: true })
  g.generateTexture('p_dash', 56, 80)
  g.destroy()
}

function _attack(scene) {
  const g = scene.make.graphics({ add: false })
  _drawSpirit(g, { legL: 8, legR: -6, armL: -16, armR: 20, bob: 0, state: 'attack' })
  g.generateTexture('p_attack', 56, 80)
  g.destroy()
}

function _land(scene) {
  const g = scene.make.graphics({ add: false })
  _drawSpirit(g, { legL: 14, legR: 14, armL: 12, armR: 12, bob: 8, state: 'land' })
  g.generateTexture('p_land', 56, 80)
  g.destroy()
}
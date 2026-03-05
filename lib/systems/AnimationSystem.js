export function createAnimations(scene) {
  // Player run
  scene.anims.create({
    key: 'run',
    frames: Array.from({ length: 8 }, (_, i) => ({ key: `player_run${i}` })),
    frameRate: 14,
    repeat: -1
  })

  // Player idle
  scene.anims.create({
    key: 'idle',
    frames: [{ key: 'player_idle' }, { key: 'player_run0' }],
    frameRate: 2,
    repeat: -1
  })

  // Player jump
  scene.anims.create({
    key: 'jump',
    frames: [{ key: 'player_jump' }],
    frameRate: 1,
    repeat: 0
  })

  // Player attack
  scene.anims.create({
    key: 'attack',
    frames: [{ key: 'player_attack' }, { key: 'player_idle' }],
    frameRate: 10,
    repeat: 0
  })

  // Guard walk
  scene.anims.create({
    key: 'guard_walk',
    frames: Array.from({ length: 4 }, (_, i) => ({ key: `guard_walk${i}` })),
    frameRate: 8,
    repeat: -1
  })

  // Guard idle & alert
  scene.anims.create({
    key: 'guard_idle',
    frames: [{ key: 'guard_idle' }],
    frameRate: 1,
    repeat: -1
  })

  scene.anims.create({
    key: 'guard_alert',
    frames: [{ key: 'guard_alert' }],
    frameRate: 1,
    repeat: -1
  })
}
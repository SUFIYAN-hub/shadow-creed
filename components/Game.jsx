'use client'
import { useEffect, useRef } from 'react'

export default function Game() {
  const gameRef = useRef(null)

  useEffect(() => {
    let game

    const initGame = async () => {
      const Phaser              = await import('phaser')
      const { GameScene }       = await import('@/lib/scenes/GameScene')
      const { UIScene }         = await import('@/lib/scenes/UIScene')
      const { LevelIntroScene } = await import('@/lib/scenes/LevelIntroScene')
      const { LEVELS }          = await import('@/lib/world/LevelConfigs')

      game = new Phaser.Game({
        type: Phaser.AUTO,
        width: 900,
        height: 550,
        parent: gameRef.current,
        backgroundColor: '#0a0a14',
        physics: {
          default: 'arcade',
          arcade: { gravity: { y: 600 }, debug: false }
        },
        scene: [LevelIntroScene, GameScene, UIScene]
      })

      // Small delay ensures Phaser registry is ready
      setTimeout(() => {
        game.registry.set('level1Config', LEVELS[1])
        game.registry.set('level2Config', LEVELS[2])
        game.registry.set('level3Config', LEVELS[3])

        game.scene.start('LevelIntroScene', {
          level: 1,
          levelData: LEVELS[1]
        })
      }, 300)
    }

    initGame()
    return () => game?.destroy(true)
  }, [])

  return (
    <div
      ref={gameRef}
      style={{
        border: '2px solid #c9a84c',
        boxShadow: '0 0 60px rgba(201,168,76,0.3), 0 0 120px rgba(139,26,26,0.2)'
      }}
    />
  )
}
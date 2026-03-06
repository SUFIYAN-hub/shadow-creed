'use client'
import { useEffect, useRef } from 'react'

export default function Game() {
  const gameRef = useRef(null)

  useEffect(() => {
    let game
    const init = async () => {
      const Phaser            = await import('phaser')
      const { BootScene }     = await import('@/game/scenes/BootScene')
      const { MenuScene }     = await import('@/game/scenes/MenuScene')
      const { GameScene }     = await import('@/game/scenes/GameScene')
      const { GameOverScene } = await import('@/game/scenes/GameOverScene')

      game = new Phaser.Game({
        type:   Phaser.AUTO,
        width:  960,
        height: 540,
        parent: gameRef.current,
        backgroundColor: '#020408',
        physics: {
          default: 'arcade',
          arcade:  { gravity: { y: 800 }, debug: false }
        },
        scene: [BootScene, MenuScene, GameScene, GameOverScene]
      })
    }
    init()
    return () => game?.destroy(true)
  }, [])

  return (
    <div ref={gameRef} style={{
      boxShadow: '0 0 80px rgba(120,200,255,0.15), 0 0 160px rgba(0,0,0,0.9)'
    }}/>
  )
}
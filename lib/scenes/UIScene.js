import * as Phaser from 'phaser'

export class UIScene extends Phaser.Scene {
  constructor() {
    super({ key: 'UIScene' })
  }

  create() {
    this.isGameOver       = false
    this.isLevelComplete  = false

    this.createHUD()
    this.createGameOverScreen()
    this.createLevelCompleteScreen()
    this.setupKeys()
  }

  createHUD() {
    // Score label
    this.add.text(20, 14, 'SCORE', {
      fontSize: '9px', color: '#c9a84c',
      fontFamily: 'serif', letterSpacing: 3
    })

    // Score value
    this.scoreValue = this.add.text(20, 26, '0', {
      fontSize: '24px', color: '#f0c96a', fontFamily: 'serif',
      shadow: { x: 0, y: 0, color: '#c9a84c', blur: 12, fill: true }
    })

    // Stealth label
    this.add.text(20, 58, 'STEALTH', {
      fontSize: '9px', color: '#c9a84c',
      fontFamily: 'serif', letterSpacing: 3
    })

    // Stealth bar background
    this.add.rectangle(90, 70, 140, 9, 0x0a0a14).setOrigin(0, 0.5)
    this.add.rectangle(90, 70, 140, 7, 0x111122).setOrigin(0, 0.5)
    this.stealthBar = this.add.rectangle(91, 70, 138, 5, 0x2ecc71).setOrigin(0, 0.5)
    this.add.rectangle(90, 70, 140, 7, 0xc9a84c, 0)
      .setOrigin(0, 0.5).setStrokeStyle(1, 0xc9a84c, 0.4)

    // Alert indicator
    this.alertBg   = this.add.rectangle(450, 30, 200, 28, 0x8b1a1a, 0).setOrigin(0.5)
    this.alertText = this.add.text(450, 30, '⚠  GUARD DETECTED', {
      fontSize: '13px', color: '#ff4400',
      fontFamily: 'serif', fontStyle: 'bold'
    }).setOrigin(0.5).setAlpha(0)

    // Title
    this.add.text(450, 14, 'SHADOW CREED', {
      fontSize: '11px', color: '#c9a84c',
      fontFamily: 'serif', letterSpacing: 5
    }).setOrigin(0.5, 0).setAlpha(0.5)

    // Level indicator
    this.levelText = this.add.text(450, 540, 'LEVEL  1', {
      fontSize: '9px', color: '#c9a84c',
      fontFamily: 'serif', letterSpacing: 4
    }).setOrigin(0.5, 1).setAlpha(0.5)

    // Controls hint
    this.add.text(880, 542, 'WASD: Move  |  SPACE: Jump  |  F: Attack', {
      fontSize: '9px', color: '#c9a84c', fontFamily: 'serif'
    }).setOrigin(1, 1).setAlpha(0.35)

    // Best score top right
    this.leaderboard = JSON.parse(localStorage.getItem('shadowCreedScores') || '[]')
    this.bestText = this.add.text(880, 14, '', {
      fontSize: '9px', color: '#c9a84c',
      fontFamily: 'serif', letterSpacing: 2
    }).setOrigin(1, 0).setAlpha(0.6)
    this.updateBestScore()

    // Top right leaderboard
    this.add.text(880, 40, 'TOP ASSASSINS', {
      fontSize: '9px', color: '#c9a84c',
      fontFamily: 'serif', letterSpacing: 3
    }).setOrigin(1, 0).setAlpha(0.6)

    this.lbEntries = []
    for (let i = 0; i < 5; i++) {
      const entry = this.add.text(880, 56 + i * 18, '', {
        fontSize: '10px', color: '#888866', fontFamily: 'serif'
      }).setOrigin(1, 0).setAlpha(0.7)
      this.lbEntries.push(entry)
    }
    this.refreshLeaderboard()
  }

  createGameOverScreen() {
    this.gameOverOverlay = this.add.rectangle(450, 275, 900, 550, 0x000000, 0).setDepth(80)

    this.gameOverPanel = this.add.rectangle(450, 265, 480, 330, 0x0a0a18, 0)
      .setDepth(81).setStrokeStyle(2, 0xc9a84c, 0)

    this.gameOverTitle = this.add.text(450, 150, 'DETECTED', {
      fontSize: '56px', color: '#8b1a1a', fontFamily: 'serif', fontStyle: 'bold',
      shadow: { x: 0, y: 0, color: '#ff0000', blur: 40, fill: true }
    }).setOrigin(0.5).setAlpha(0).setDepth(82)

    this.divider = this.add.rectangle(450, 198, 300, 1, 0xc9a84c, 0).setDepth(82)

    this.gameOverScoreLabel = this.add.text(450, 215, 'FINAL SCORE', {
      fontSize: '11px', color: '#c9a84c', fontFamily: 'serif', letterSpacing: 4
    }).setOrigin(0.5).setAlpha(0).setDepth(82)

    this.gameOverScore = this.add.text(450, 245, '0', {
      fontSize: '38px', color: '#f0c96a', fontFamily: 'serif',
      shadow: { x: 0, y: 0, color: '#c9a84c', blur: 15, fill: true }
    }).setOrigin(0.5).setAlpha(0).setDepth(82)

    this.namePrompt = this.add.text(450, 295, 'ENTER YOUR NAME:', {
      fontSize: '12px', color: '#c9a84c', fontFamily: 'serif', letterSpacing: 3
    }).setOrigin(0.5).setAlpha(0).setDepth(82)

    this.nameInput = this.add.text(450, 320, '_ _ _ _ _', {
      fontSize: '22px', color: '#f0c96a', fontFamily: 'serif',
      shadow: { x: 0, y: 0, color: '#c9a84c', blur: 8, fill: true }
    }).setOrigin(0.5).setAlpha(0).setDepth(82)

    this.submitText = this.add.text(450, 358, 'PRESS ENTER TO SAVE', {
      fontSize: '11px', color: '#888866', fontFamily: 'serif', letterSpacing: 2
    }).setOrigin(0.5).setAlpha(0).setDepth(82)

    this.restartText = this.add.text(450, 385, 'PRESS R TO PLAY AGAIN', {
      fontSize: '11px', color: '#c9a84c', fontFamily: 'serif', letterSpacing: 2
    }).setOrigin(0.5).setAlpha(0).setDepth(82)

    // Blink restart
    this.tweens.add({
      targets: this.restartText,
      alpha: { from: 0, to: 0.9 },
      duration: 700, yoyo: true, repeat: -1
    })
  }

  createLevelCompleteScreen() {
    this.lvlCompleteOverlay = this.add.rectangle(450, 275, 900, 550, 0x000000, 0).setDepth(80)

    this.lvlCompleteTitle = this.add.text(450, 220, 'SCROLL SECURED', {
      fontSize: '42px', color: '#c9a84c', fontFamily: 'serif', fontStyle: 'bold',
      shadow: { x: 0, y: 0, color: '#c9a84c', blur: 30, fill: true }
    }).setOrigin(0.5).setAlpha(0).setDepth(82)

    this.lvlBonusText = this.add.text(450, 285, '', {
      fontSize: '22px', color: '#f0c96a', fontFamily: 'serif'
    }).setOrigin(0.5).setAlpha(0).setDepth(82)

    this.lvlNextText = this.add.text(450, 330, 'PROCEEDING TO NEXT LEVEL...', {
      fontSize: '13px', color: '#888866',
      fontFamily: 'serif', letterSpacing: 3
    }).setOrigin(0.5).setAlpha(0).setDepth(82)
  }

  setupKeys() {
    this.restartKey   = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R)
    this.enterKey     = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER)
    this.backspaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.BACKSPACE)
    this.playerName   = ''
    this.isEnteringName = false

    this.input.keyboard.on('keydown', (event) => {
      if (!this.isEnteringName) return
      if (event.key.length === 1 && /[a-zA-Z0-9]/.test(event.key) && this.playerName.length < 10) {
        this.playerName += event.key.toUpperCase()
        this.updateNameDisplay()
      }
    })
  }

  updateBestScore() {
    if (this.leaderboard.length > 0) {
      this.bestText.setText(`BEST: ${this.leaderboard[0].name}  ${this.leaderboard[0].score}`)
    }
  }

  refreshLeaderboard() {
    this.leaderboard.forEach((entry, i) => {
      if (i < 5) {
        const medal = i === 0 ? '👑' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`
        this.lbEntries[i].setText(`${medal} ${entry.name}  ${entry.score}`)
        this.lbEntries[i].setColor(i === 0 ? '#c9a84c' : '#888866')
      }
    })
  }

  updateNameDisplay() {
    const display = this.playerName.padEnd(10, '_').split('').join(' ')
    this.nameInput.setText(display)
  }

  saveScore() {
    const name  = this.playerName || 'UNKNOWN'
    const score = this.registry.get('finalScore') || 0
    this.leaderboard.push({ name, score })
    this.leaderboard.sort((a, b) => b.score - a.score)
    this.leaderboard = this.leaderboard.slice(0, 10)
    localStorage.setItem('shadowCreedScores', JSON.stringify(this.leaderboard))
    this.refreshLeaderboard()
    this.updateBestScore()
    this.isEnteringName = false
    this.submitText.setText('SCORE SAVED! ✓').setColor('#2ecc71').setAlpha(1)
  }

  showGameOver(score) {
    this.tweens.add({ targets: this.gameOverOverlay, fillAlpha: 0.88, duration: 800 })
    this.tweens.add({
      targets: this.gameOverPanel,
      fillAlpha: 0.95, duration: 800, delay: 200,
      onUpdate: (tween) => {
        this.gameOverPanel.setStrokeStyle(2, 0xc9a84c, tween.progress)
      }
    })
    this.tweens.add({
      targets: [
        this.gameOverTitle, this.gameOverScoreLabel,
        this.gameOverScore, this.namePrompt,
        this.nameInput, this.submitText, this.divider
      ],
      alpha: 1, duration: 600, delay: 500
    })
    this.gameOverScore.setText(score.toString())
    this.isEnteringName = true
    this.playerName = ''
    this.updateNameDisplay()
  }

  resetGameOverScreen() {
    this.gameOverOverlay.setFillStyle(0x000000, 0)
    this.gameOverPanel.setFillStyle(0x0a0a18, 0)
    this.gameOverPanel.setStrokeStyle(2, 0xc9a84c, 0)
    this.gameOverTitle.setAlpha(0)
    this.gameOverScoreLabel.setAlpha(0)
    this.gameOverScore.setAlpha(0)
    this.namePrompt.setAlpha(0)
    this.nameInput.setAlpha(0)
    this.submitText.setAlpha(0).setColor('#888866').setText('PRESS ENTER TO SAVE')
    this.divider.setAlpha(0)
  }

  resetLevelCompleteScreen() {
    this.lvlCompleteOverlay.setFillStyle(0x000000, 0)
    this.lvlCompleteTitle.setAlpha(0)
    this.lvlBonusText.setAlpha(0)
    this.lvlNextText.setAlpha(0)
  }

  update() {
    const score         = this.registry.get('score')         || 0
    const stealth       = this.registry.get('stealth')       ?? 100
    const alerted       = this.registry.get('alerted')       || false
    const gameOver      = this.registry.get('gameOver')      || false
    const levelComplete = this.registry.get('levelComplete') || false
    const lvl           = this.registry.get('currentLevel')  || 1

    // Score
    this.scoreValue.setText(score.toString())

    // Level indicator
    this.levelText.setText(`LEVEL  ${lvl}`)

    // Stealth bar
    const sw = Math.max(0, (stealth / 100) * 138)
    this.stealthBar.setSize(sw, 5)
    this.stealthBar.setFillStyle(
      stealth > 60 ? 0x2ecc71 : stealth > 30 ? 0xf39c12 : 0xe74c3c
    )

    // Alert
    this.alertText.setAlpha(alerted ? 1 : 0)
    this.alertBg.setFillStyle(0x8b1a1a, alerted ? 0.3 : 0)
    if (alerted) {
      this.alertText.setScale(0.97 + Math.sin(Date.now() / 120) * 0.03)
    }

    // ── Game over ──
    if (gameOver && !this.isGameOver) {
      this.isGameOver = true
      this.registry.set('finalScore', score)
      this.showGameOver(score)
    }

    if (this.isGameOver && this.isEnteringName &&
        Phaser.Input.Keyboard.JustDown(this.backspaceKey)) {
      this.playerName = this.playerName.slice(0, -1)
      this.updateNameDisplay()
    }

    if (this.isGameOver && this.isEnteringName &&
        Phaser.Input.Keyboard.JustDown(this.enterKey)) {
      this.saveScore()
    }

    if (this.isGameOver && Phaser.Input.Keyboard.JustDown(this.restartKey)) {
      this.registry.set('gameOver',    false)
      this.registry.set('score',       0)
      this.registry.set('totalScore',  0)
      this.registry.set('stealth',     100)
      this.registry.set('alerted',     false)
      this.isGameOver     = false
      this.isEnteringName = false
      this.playerName     = ''
      this.resetGameOverScreen()
      this.scene.get('GameScene').scene.start('LevelIntroScene', {
        level: 1,
        levelData: this.registry.get('level1Config')
      })
    }

    // ── Level complete ──
    if (levelComplete && !this.isLevelComplete) {
      this.isLevelComplete = true
      const bonus = 500 * lvl
      this.lvlBonusText.setText(`+${bonus} LEVEL BONUS`)
      this.tweens.add({
        targets: this.lvlCompleteOverlay, fillAlpha: 0.85, duration: 600
      })
      this.tweens.add({
        targets: [this.lvlCompleteTitle, this.lvlBonusText, this.lvlNextText],
        alpha: 1, duration: 600, delay: 300
      })
    }

    if (!levelComplete && this.isLevelComplete) {
      this.isLevelComplete = false
      this.resetLevelCompleteScreen()
    }
  }
}
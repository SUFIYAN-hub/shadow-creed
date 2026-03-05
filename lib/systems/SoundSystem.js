export class SoundSystem {
  constructor() {
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)()
    } catch (e) {
      this.ctx = null
    }
    this.footstepTimer = 0
  }

  play(type) {
    if (!this.ctx) return
    const ctx = this.ctx
    const now = ctx.currentTime

    const sounds = {
      footstep: () => {
        const buf = ctx.createBuffer(1, ctx.sampleRate * 0.08, ctx.sampleRate)
        const data = buf.getChannelData(0)
        for (let i = 0; i < data.length; i++) {
          data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) * 0.3
        }
        const src    = ctx.createBufferSource()
        const filter = ctx.createBiquadFilter()
        filter.type = 'lowpass'
        filter.frequency.value = 300
        src.buffer = buf
        src.connect(filter)
        filter.connect(ctx.destination)
        src.start()
      },

      blade: () => {
        const osc  = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sawtooth'
        osc.frequency.setValueAtTime(800, now)
        osc.frequency.exponentialRampToValueAtTime(200, now + 0.15)
        gain.gain.setValueAtTime(0.3, now)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now)
        osc.stop(now + 0.15)
      },

      coin: () => {
        const osc  = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(880, now)
        osc.frequency.exponentialRampToValueAtTime(1760, now + 0.1)
        gain.gain.setValueAtTime(0.2, now)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now)
        osc.stop(now + 0.2)
      },

      alert: () => {
        for (let i = 0; i < 3; i++) {
          const osc  = ctx.createOscillator()
          const gain = ctx.createGain()
          osc.type = 'square'
          osc.frequency.value = 440 + i * 110
          gain.gain.setValueAtTime(0.15, now + i * 0.12)
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.1)
          osc.connect(gain)
          gain.connect(ctx.destination)
          osc.start(now + i * 0.12)
          osc.stop(now + i * 0.12 + 0.1)
        }
      },

      kill: () => {
        const osc  = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sawtooth'
        osc.frequency.setValueAtTime(150, now)
        osc.frequency.exponentialRampToValueAtTime(40, now + 0.4)
        gain.gain.setValueAtTime(0.4, now)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now)
        osc.stop(now + 0.4)
      },

      jump: () => {
        const osc  = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(200, now)
        osc.frequency.exponentialRampToValueAtTime(400, now + 0.1)
        gain.gain.setValueAtTime(0.15, now)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now)
        osc.stop(now + 0.15)
      }
    }

    sounds[type]?.()
  }

  tickFootstep(velocityX) {
    this.footstepTimer += 16
    if (Math.abs(velocityX) > 100 && this.footstepTimer > 280) {
      this.play('footstep')
      this.footstepTimer = 0
    }
  }
}
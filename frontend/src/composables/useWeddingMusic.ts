import { onUnmounted, ref } from 'vue'

interface NoteStep {
  freq: number
  durationBeats: number
}

// Gentle romantic harp/piano arpeggio in C major (inspired by classic wedding processional warmth)
const MELODY: readonly NoteStep[] = [
  // C major
  { freq: 523.25, durationBeats: 1 }, // C5
  { freq: 659.25, durationBeats: 1 }, // E5
  { freq: 783.99, durationBeats: 1 }, // G5
  { freq: 659.25, durationBeats: 1 }, // E5
  // G major
  { freq: 392.0, durationBeats: 1 },  // G4
  { freq: 493.88, durationBeats: 1 }, // B4
  { freq: 587.33, durationBeats: 1 }, // D5
  { freq: 783.99, durationBeats: 1 }, // G5
  // A minor
  { freq: 440.0, durationBeats: 1 },  // A4
  { freq: 523.25, durationBeats: 1 }, // C5
  { freq: 659.25, durationBeats: 1 }, // E5
  { freq: 880.0, durationBeats: 1 },  // A5
  // E minor
  { freq: 329.63, durationBeats: 1 }, // E4
  { freq: 493.88, durationBeats: 1 }, // B4
  { freq: 659.25, durationBeats: 1 }, // E5
  { freq: 783.99, durationBeats: 1 }, // G5
  // F major
  { freq: 349.23, durationBeats: 1 }, // F4
  { freq: 440.0, durationBeats: 1 },  // A4
  { freq: 523.25, durationBeats: 1 }, // C5
  { freq: 698.46, durationBeats: 1 }, // F5
  // C major resolution
  { freq: 523.25, durationBeats: 1 }, // C5
  { freq: 659.25, durationBeats: 1 }, // E5
  { freq: 783.99, durationBeats: 2 }, // G5 (held)
  // F -> G turnaround
  { freq: 440.0, durationBeats: 1 },  // A4
  { freq: 523.25, durationBeats: 1 }, // C5
  { freq: 587.33, durationBeats: 1 }, // D5
  { freq: 493.88, durationBeats: 1 }, // B4
]

export function useWeddingMusic() {
  const isPlaying = ref(false)
  let ctx: AudioContext | null = null
  let masterGain: GainNode | null = null
  let delayNode: DelayNode | null = null
  let stepIndex = 0
  let scheduleTimer: ReturnType<typeof setTimeout> | undefined

  const beatMs = 680 // ~88 BPM gentle wedding tempo

  function ensureAudioGraph(): AudioContext | null {
    if (typeof window === 'undefined') return null
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return null

    if (!ctx) {
      ctx = new AudioCtx()
      masterGain = ctx.createGain()
      masterGain.gain.value = 0.22

      // Warm concert reverb/delay tail
      delayNode = ctx.createDelay(1.0)
      delayNode.delayTime.value = 0.34

      const feedback = ctx.createGain()
      feedback.gain.value = 0.24

      const wetFilter = ctx.createBiquadFilter()
      wetFilter.type = 'lowpass'
      wetFilter.frequency.value = 1400

      delayNode.connect(wetFilter)
      wetFilter.connect(feedback)
      feedback.connect(delayNode)
      wetFilter.connect(masterGain)

      masterGain.connect(ctx.destination)
    }

    if (ctx.state === 'suspended') {
      void ctx.resume()
    }
    return ctx
  }

  function playPluckedNote(freq: number, durationSec: number): void {
    if (!ctx || !masterGain || !delayNode) return
    const now = ctx.currentTime

    // Warm fundamental + gentle octave harmonic
    const osc1 = ctx.createOscillator()
    const osc2 = ctx.createOscillator()
    osc1.type = 'triangle'
    osc2.type = 'sine'
    osc1.frequency.setValueAtTime(freq, now)
    osc2.frequency.setValueAtTime(freq * 2, now)

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1650, now)
    filter.frequency.exponentialRampToValueAtTime(620, now + durationSec)

    const noteGain = ctx.createGain()
    noteGain.gain.setValueAtTime(0.0001, now)
    noteGain.gain.linearRampToValueAtTime(0.32, now + 0.045)
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec)

    const harmonicGain = ctx.createGain()
    harmonicGain.gain.value = 0.16

    osc1.connect(filter)
    osc2.connect(harmonicGain)
    harmonicGain.connect(filter)
    filter.connect(noteGain)

    noteGain.connect(masterGain)
    noteGain.connect(delayNode)

    osc1.start(now)
    osc2.start(now)
    osc1.stop(now + durationSec + 0.05)
    osc2.stop(now + durationSec + 0.05)
  }

  function scheduleNext(): void {
    if (!isPlaying.value) return
    const step = MELODY[stepIndex % MELODY.length]
    stepIndex = (stepIndex + 1) % MELODY.length

    const waitMs = step.durationBeats * beatMs
    playPluckedNote(step.freq, Math.max(1.8, (waitMs / 1000) * 2.2))

    scheduleTimer = setTimeout(scheduleNext, waitMs)
  }

  function start(): void {
    if (isPlaying.value) return
    const audio = ensureAudioGraph()
    if (!audio) return
    isPlaying.value = true
    if (masterGain) {
      masterGain.gain.setTargetAtTime(0.22, audio.currentTime, 0.15)
    }
    scheduleNext()
  }

  function stop(): void {
    isPlaying.value = false
    if (scheduleTimer) {
      clearTimeout(scheduleTimer)
      scheduleTimer = undefined
    }
    if (ctx && masterGain) {
      masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.12)
    }
  }

  function toggle(): void {
    if (isPlaying.value) {
      stop()
    } else {
      start()
    }
  }

  function dispose(): void {
    stop()
    if (ctx) {
      void ctx.close()
      ctx = null
      masterGain = null
      delayNode = null
    }
  }

  onUnmounted(dispose)

  return {
    isPlaying,
    start,
    stop,
    toggle,
  }
}

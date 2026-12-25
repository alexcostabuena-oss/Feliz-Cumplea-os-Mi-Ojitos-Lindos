import type { MelodyOption } from '../data/birthdayContent';

interface NoteStep {
  melody?: number[];
  bass?: number[];
  duration: number;
}

// MIDI note helper
const m = (note: number) => 440 * Math.pow(2, (note - 69) / 12);

// Soft romantic Happy Birthday in F major (music box style)
const BIRTHDAY_SEQUENCE: NoteStep[] = [
  // "Cumple-años fe-liz"
  { melody: [60], duration: 0.42 },
  { melody: [60], duration: 0.25 },
  { melody: [62], bass: [53, 57], duration: 0.65 },
  { melody: [60], bass: [48], duration: 0.65 },
  { melody: [65], bass: [53, 57], duration: 0.65 },
  { melody: [64], bass: [48, 55], duration: 1.2 },
  // "Cumple-años fe-liz"
  { melody: [60], duration: 0.42 },
  { melody: [60], duration: 0.25 },
  { melody: [62], bass: [48, 55], duration: 0.65 },
  { melody: [60], bass: [52], duration: 0.65 },
  { melody: [67], bass: [48, 58], duration: 0.65 },
  { melody: [65], bass: [53, 57], duration: 1.2 },
  // "Cumple-años mi oji-tos"
  { melody: [60], duration: 0.42 },
  { melody: [60], duration: 0.25 },
  { melody: [72], bass: [53, 60], duration: 0.65 },
  { melody: [69], bass: [57], duration: 0.65 },
  { melody: [65], bass: [46, 53], duration: 0.65 },
  { melody: [64], bass: [50], duration: 0.65 },
  { melody: [62], bass: [46, 55], duration: 1.0 },
  // "Cumple-años fe-liz"
  { melody: [70], duration: 0.42 },
  { melody: [70], duration: 0.25 },
  { melody: [69], bass: [53, 60], duration: 0.65 },
  { melody: [65], bass: [48, 57], duration: 0.65 },
  { melody: [67], bass: [48, 55], duration: 0.65 },
  { melody: [65], bass: [53, 57, 60], duration: 1.8 },
];

// Romantic waltz arpeggio in D major (warm piano/harp feel)
const WALTZ_SEQUENCE: NoteStep[] = [
  // Dmaj7
  { bass: [50], duration: 0.52 },
  { melody: [57, 66], duration: 0.52 },
  { melody: [61, 69], duration: 0.52 },
  { bass: [50], melody: [73], duration: 0.52 },
  { melody: [69], duration: 0.52 },
  { melody: [66], duration: 0.52 },
  // Bm7
  { bass: [47], duration: 0.52 },
  { melody: [54, 62], duration: 0.52 },
  { melody: [57, 66], duration: 0.52 },
  { bass: [47], melody: [71], duration: 0.52 },
  { melody: [69], duration: 0.52 },
  { melody: [66], duration: 0.52 },
  // Gmaj7
  { bass: [43], duration: 0.52 },
  { melody: [55, 62], duration: 0.52 },
  { melody: [59, 66], duration: 0.52 },
  { bass: [43], melody: [69], duration: 0.52 },
  { melody: [66], duration: 0.52 },
  { melody: [62], duration: 0.52 },
  // A7sus4 -> A7
  { bass: [45], duration: 0.52 },
  { melody: [55, 64], duration: 0.52 },
  { melody: [57, 64], duration: 0.52 },
  { bass: [45], melody: [69], duration: 0.52 },
  { melody: [67], duration: 0.52 },
  { melody: [64], duration: 0.52 },
];

// Gentle music box lullaby ("Noche de estrellas")
const MUSICBOX_SEQUENCE: NoteStep[] = [
  { melody: [76], bass: [52, 59], duration: 0.72 },
  { melody: [74], duration: 0.36 },
  { melody: [71], duration: 0.72 },
  { melody: [67], bass: [48, 55], duration: 0.72 },
  { melody: [71], duration: 0.72 },
  { melody: [74], bass: [50, 57], duration: 1.08 },
  { melody: [72], bass: [48, 55], duration: 0.72 },
  { melody: [71], duration: 0.36 },
  { melody: [69], duration: 0.72 },
  { melody: [64], bass: [45, 52], duration: 0.72 },
  { melody: [69], duration: 0.72 },
  { melody: [71], bass: [47, 54], duration: 1.25 },
];

const SEQUENCES: Record<MelodyOption['id'], NoteStep[]> = {
  birthday: BIRTHDAY_SEQUENCE,
  waltz: WALTZ_SEQUENCE,
  musicbox: MUSICBOX_SEQUENCE,
};

class RomanticMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private timerId: number | null = null;
  private stepIndex = 0;
  private isPlaying = false;
  private currentMelody: MelodyOption['id'] = 'birthday';
  private volume = 0.38;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.value = 2200;
      this.filter.Q.value = 0.6;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      this.filter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(midi: number, duration: number, type: 'melody' | 'bass') {
    if (!this.ctx || !this.filter) return;
    const now = this.ctx.currentTime;
    const freq = m(midi);

    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    if (type === 'melody') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      // Soft music-box harmonic sparkle
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, now);

      const harmGain = this.ctx.createGain();
      harmGain.gain.setValueAtTime(0.08, now);
      osc2.connect(harmGain);
      harmGain.connect(env);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(0.24, now + 0.03);
      env.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(duration * 1.9, 1.35));

      osc.connect(env);
      env.connect(this.filter);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + Math.max(duration * 2, 1.45));
      osc2.stop(now + Math.max(duration * 2, 1.45));
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 1.5, now);

      const fifthGain = this.ctx.createGain();
      fifthGain.gain.setValueAtTime(0.05, now);
      osc2.connect(fifthGain);
      fifthGain.connect(env);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(0.14, now + 0.06);
      env.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(duration * 2.4, 2.0));

      osc.connect(env);
      env.connect(this.filter);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + Math.max(duration * 2.5, 2.1));
      osc2.stop(now + Math.max(duration * 2.5, 2.1));
    }
  }

  private scheduleNext = () => {
    if (!this.isPlaying) return;
    const seq = SEQUENCES[this.currentMelody];
    const step = seq[this.stepIndex % seq.length];

    if (step.melody) {
      step.melody.forEach((n) => this.playTone(n, step.duration, 'melody'));
    }
    if (step.bass) {
      step.bass.forEach((n) => this.playTone(n, step.duration, 'bass'));
    }

    this.stepIndex = (this.stepIndex + 1) % seq.length;
    this.timerId = window.setTimeout(this.scheduleNext, step.duration * 1000);
  };

  public getAudioState(): 'running' | 'suspended' | 'unavailable' {
    if (!this.ctx) return 'suspended';
    return this.ctx.state === 'running' ? 'running' : 'suspended';
  }

  public start(melody?: MelodyOption['id']): 'running' | 'suspended' | 'unavailable' {
    if (melody) {
      this.currentMelody = melody;
      this.stepIndex = 0;
    }
    const ctx = this.ensureContext();
    if (!ctx) return 'unavailable';
    if (!this.isPlaying) {
      this.isPlaying = true;
      this.scheduleNext();
    }
    return ctx.state === 'running' ? 'running' : 'suspended';
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public setMelody(melody: MelodyOption['id']): void {
    this.currentMelody = melody;
    this.stepIndex = 0;
    if (this.isPlaying) {
      if (this.timerId !== null) {
        window.clearTimeout(this.timerId);
        this.timerId = null;
      }
      this.scheduleNext();
    }
  }

  public setVolume(next: number): void {
    this.volume = Math.max(0, Math.min(1, next));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  public playChime(kind: 'open' | 'pop' | 'wish' = 'open'): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes =
      kind === 'pop'
        ? [79, 86]
        : kind === 'wish'
          ? [65, 69, 72, 77, 81, 84]
          : [64, 68, 71, 76];

    notes.forEach((n, idx) => {
      window.setTimeout(() => {
        this.playTone(n, kind === 'pop' ? 0.25 : 0.65, 'melody');
      }, idx * (kind === 'pop' ? 45 : 95));
    });
  }
}

export const musicEngine = new RomanticMusicEngine();

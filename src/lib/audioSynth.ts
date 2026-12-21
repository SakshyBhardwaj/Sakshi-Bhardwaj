// Gentle Web Audio chord loop fallback when Spotify preview_url is unavailable

const TRACK_CHORDS: Record<string, { freqs: number[]; wave: OscillatorType; tempoMs: number }> = {
  vansire: {
    // Dream-pop Fmaj7 -> Em7 arpeggio
    freqs: [349.23, 440.0, 523.25, 659.25, 329.63, 392.0, 493.88, 587.33],
    wave: 'sine',
    tempoMs: 420,
  },
  krishna: {
    // Warm meditative harmonium drone + fifths (Sa-Pa-Sa)
    freqs: [261.63, 392.0, 523.25, 392.0, 329.63, 392.0],
    wave: 'triangle',
    tempoMs: 650,
  },
  mountains: {
    // Bright cheerful folk pluck (C major pentatonic)
    freqs: [523.25, 587.33, 659.25, 783.99, 659.25, 587.33],
    wave: 'sine',
    tempoMs: 320,
  },
  yellow: {
    // Warm shimmering Bmaj7/F# progression
    freqs: [246.94, 369.99, 466.16, 587.33, 369.99, 440.0, 554.37],
    wave: 'triangle',
    tempoMs: 460,
  },
};

class HoverMusicPlayer {
  private ctx: AudioContext | null = null;
  private htmlAudio: HTMLAudioElement | null = null;
  private synthTimer: number | null = null;
  private masterGain: GainNode | null = null;
  private activeId: string | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public async play(trackId: string, previewUrl?: string | null): Promise<boolean> {
    if (this.activeId === trackId) return true;
    this.stop();
    this.activeId = trackId;

    // 1. Try real Spotify 30s preview audio first if provided
    if (previewUrl) {
      try {
        const audio = new Audio(previewUrl);
        audio.volume = 0.45;
        audio.loop = true;
        this.htmlAudio = audio;
        await audio.play();
        return true;
      } catch {
        this.htmlAudio = null;
        // Fall through to gentle Web Audio synth
      }
    }

    // 2. Fallback to gentle harmonic Web Audio preview
    const ctx = this.ensureContext();
    if (!ctx) return false;

    const pattern = TRACK_CHORDS[trackId] ?? TRACK_CHORDS['vansire'];
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.09, ctx.currentTime + 0.18);
    master.connect(ctx.destination);
    this.masterGain = master;

    let step = 0;
    const triggerNote = () => {
      if (!this.ctx || !this.masterGain || this.activeId !== trackId) return;
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {});
      }
      const now = this.ctx.currentTime;
      const freq = pattern.freqs[step % pattern.freqs.length];
      step += 1;

      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      osc.type = pattern.wave;
      osc.frequency.setValueAtTime(freq, now);

      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.45, now + 0.05);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + (pattern.tempoMs / 1000) * 1.15);

      osc.connect(noteGain);
      noteGain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + (pattern.tempoMs / 1000) * 1.2);
    };

    triggerNote();
    this.synthTimer = window.setInterval(triggerNote, pattern.tempoMs);
    return ctx.state === 'running';
  }

  public stop(): void {
    this.activeId = null;
    if (this.htmlAudio) {
      this.htmlAudio.pause();
      this.htmlAudio.src = '';
      this.htmlAudio = null;
    }
    if (this.synthTimer !== null) {
      window.clearInterval(this.synthTimer);
      this.synthTimer = null;
    }
    if (this.masterGain && this.ctx) {
      try {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
      } catch {
        // Ignore ramp errors on teardown
      }
      this.masterGain = null;
    }
  }
}

export const hoverMusicPlayer = new HoverMusicPlayer();

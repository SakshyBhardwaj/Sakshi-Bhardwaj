// Synthesizes a gentle meadow breeze and warm pentatonic chimes using Web Audio API.
// Zero external audio dependencies; cleanly starts/stops on user interaction.

class MeadowSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private isEnabled = false;
  private triggeredBeats = new Set<string>();

  public enable() {
    if (this.isEnabled) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.22;
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.startBreeze();
    this.isEnabled = true;
  }

  public disable() {
    this.isEnabled = false;
    this.triggeredBeats.clear();
    if (this.noiseSource) {
      try {
        this.noiseSource.stop();
        this.noiseSource.disconnect();
      } catch {
        // Ignore already stopped source
      }
      this.noiseSource = null;
    }
    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend();
    }
  }

  public resetBeats() {
    this.triggeredBeats.clear();
  }

  public syncTimeline(elapsed: number, isPlaying: boolean) {
    if (!this.isEnabled || !this.ctx || !this.masterGain) return;

    if (!isPlaying) {
      if (this.ctx.state === 'running') {
        void this.ctx.suspend();
      }
      return;
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    if (elapsed < 0.4) {
      this.triggeredBeats.clear();
    }

    // Soft pentatonic warm chimes aligned with each quote line reveal
    this.triggerBeat('line1', elapsed >= 0.8 && elapsed < 1.2, 523.25); // C5
    this.triggerBeat('line2', elapsed >= 4.2 && elapsed < 4.6, 587.33); // D5
    this.triggerBeat('line3', elapsed >= 7.8 && elapsed < 8.2, 659.25); // E5
    this.triggerBeat('signoff', elapsed >= 10.8 && elapsed < 11.2, 783.99); // G5
  }

  private startBreeze() {
    if (!this.ctx || !this.masterGain || this.noiseSource) return;

    const bufferSize = this.ctx.sampleRate * 4;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Warm brown-tinted filtered noise for gentle wind over grass
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 1.8;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 340;
    filter.Q.value = 0.7;

    const breezeGain = this.ctx.createGain();
    breezeGain.gain.value = 0.16;

    noise.connect(filter);
    filter.connect(breezeGain);
    breezeGain.connect(this.masterGain);
    noise.start();
    this.noiseSource = noise;
  }

  private triggerBeat(id: string, shouldPlay: boolean, freq: number) {
    if (!shouldPlay || this.triggeredBeats.has(id) || !this.ctx || !this.masterGain) {
      return;
    }
    this.triggeredBeats.add(id);

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 0.5, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.28);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + 3.3);
    osc2.stop(now + 3.3);
  }
}

export const meadowSoundscape = new MeadowSoundscape();

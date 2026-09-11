/**
 * Studio-grade Web Audio API Sound Synthesizer for Healing Frequencies & Binaural Beats
 */

class AudioSynthesizer {
  private ctx: AudioContext | null = null;
  private primaryOsc: OscillatorNode | null = null;
  private secondaryOsc: OscillatorNode | null = null;
  private harmonicOsc: OscillatorNode | null = null;
  private leftOsc: OscillatorNode | null = null;
  private rightOsc: OscillatorNode | null = null;
  private noiseNode: AudioNode | null = null;
  private masterGain: GainNode | null = null;
  private analyserNode: AnalyserNode | null = null;
  private isPlaying: boolean = false;
  private timerId: number | null = null;

  public init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyserNode;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public stop() {
    if (this.timerId) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }

    if (this.masterGain && this.ctx) {
      try {
        this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, this.ctx.currentTime);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.5);
      } catch {
        // Safe ramp fallback
      }
    }

    setTimeout(() => {
      try {
        this.primaryOsc?.stop();
        this.secondaryOsc?.stop();
        this.harmonicOsc?.stop();
        this.leftOsc?.stop();
        this.rightOsc?.stop();
        this.primaryOsc?.disconnect();
        this.secondaryOsc?.disconnect();
        this.harmonicOsc?.disconnect();
        this.leftOsc?.disconnect();
        this.rightOsc?.disconnect();
        this.noiseNode?.disconnect();
      } catch {
        // Disconnect silently
      }
      this.primaryOsc = null;
      this.secondaryOsc = null;
      this.harmonicOsc = null;
      this.leftOsc = null;
      this.rightOsc = null;
      this.noiseNode = null;
      this.isPlaying = false;
    }, 550);
  }

  public playFrequency(
    baseFreq: number,
    binauralBeatHz?: number,
    ambientType: 'harmonic' | 'binaural' | 'tibetan' | 'ocean_breeze' | 'rain_crystal' = 'harmonic',
    volume: number = 0.7,
    durationMinutes?: number
  ) {
    this.init();
    if (!this.ctx) return;

    // Stop current track before playing next
    this.stop();

    setTimeout(() => {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;

      // Master gain node
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, now);
      this.masterGain.gain.exponentialRampToValueAtTime(Math.max(0.01, volume * 0.4), now + 1.2);

      // Analyser for visualizer
      this.analyserNode = this.ctx.createAnalyser();
      this.analyserNode.fftSize = 256;
      this.masterGain.connect(this.analyserNode);
      this.analyserNode.connect(this.ctx.destination);

      if (binauralBeatHz && binauralBeatHz > 0) {
        // True Stereo Binaural Beat: Left = baseFreq, Right = baseFreq + binauralBeatHz
        const merger = this.ctx.createChannelMerger(2);

        this.leftOsc = this.ctx.createOscillator();
        this.leftOsc.type = 'sine';
        this.leftOsc.frequency.setValueAtTime(baseFreq, now);

        this.rightOsc = this.ctx.createOscillator();
        this.rightOsc.type = 'sine';
        this.rightOsc.frequency.setValueAtTime(baseFreq + binauralBeatHz, now);

        const leftGain = this.ctx.createGain();
        leftGain.gain.setValueAtTime(0.5, now);
        const rightGain = this.ctx.createGain();
        rightGain.gain.setValueAtTime(0.5, now);

        this.leftOsc.connect(leftGain);
        this.rightOsc.connect(rightGain);

        leftGain.connect(merger, 0, 0);
        rightGain.connect(merger, 0, 1);

        merger.connect(this.masterGain);

        this.leftOsc.start(now);
        this.rightOsc.start(now);
      } else {
        // Pure Solfeggio Sine
        this.primaryOsc = this.ctx.createOscillator();
        this.primaryOsc.type = 'sine';
        this.primaryOsc.frequency.setValueAtTime(baseFreq, now);

        const primGain = this.ctx.createGain();
        primGain.gain.setValueAtTime(0.6, now);
        this.primaryOsc.connect(primGain);
        primGain.connect(this.masterGain);

        this.primaryOsc.start(now);
      }

      // Warm overtone / sub-harmonic depending on ambient type
      if (ambientType === 'harmonic' || ambientType === 'tibetan') {
        this.harmonicOsc = this.ctx.createOscillator();
        this.harmonicOsc.type = ambientType === 'tibetan' ? 'triangle' : 'sine';
        this.harmonicOsc.frequency.setValueAtTime(baseFreq * 1.5, now);

        const harmGain = this.ctx.createGain();
        harmGain.gain.setValueAtTime(ambientType === 'tibetan' ? 0.15 : 0.08, now);

        // Subtle LFO modulation for singing bowl vibrato
        const lfo = this.ctx.createOscillator();
        lfo.frequency.setValueAtTime(0.2, now);
        const lfoGain = this.ctx.createGain();
        lfoGain.gain.setValueAtTime(0.04, now);
        lfo.connect(lfoGain);
        lfoGain.connect(harmGain.gain);
        lfo.start(now);

        this.harmonicOsc.connect(harmGain);
        harmGain.connect(this.masterGain);
        this.harmonicOsc.start(now);
      } else if (ambientType === 'ocean_breeze' || ambientType === 'rain_crystal') {
        // Synthesize gentle pink noise / surf wash
        const bufferSize = this.ctx.sampleRate * 2;
        const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.05;
          b6 = white * 0.115926;
        }

        const whiteNoise = this.ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(ambientType === 'ocean_breeze' ? 400 : 800, now);

        const noiseGain = this.ctx.createGain();
        noiseGain.gain.setValueAtTime(0.08, now);

        whiteNoise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(this.masterGain);

        whiteNoise.start(now);
        this.noiseNode = whiteNoise;
      }

      this.isPlaying = true;

      // Optional auto-timer
      if (durationMinutes && durationMinutes > 0) {
        this.timerId = window.setTimeout(() => {
          this.stop();
        }, durationMinutes * 60 * 1000);
      }
    }, 600);
  }

  public setVolume(vol: number) {
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(Math.max(0.001, Math.min(1, vol * 0.4)), this.ctx.currentTime);
    }
  }
}

export const audioSynthesizer = new AudioSynthesizer();

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// A gorgeous lightweight Web Audio synthesizer and procedural sequencer to make the music player produce ACTUAL audible, relaxing ambient electronic notes when playing, with real time filter and equalizer adjustments!

class BeatStreamSynth {
  private ctx: AudioContext | null = null;
  private oscillator: OscillatorNode | null = null;
  private oscillator2: OscillatorNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private gainNode: GainNode | null = null;
  private isRunning: boolean = false;
  private sequenceTimer: any = null;
  private notes: number[] = [220, 261.63, 293.66, 329.63, 392.00, 440, 523.25]; // Pentatonic A minor (relaxing ambient)
  private currentStep: number = 0;

  // Equalizer Bands
  public bassGain: number = 0; // dB
  public midGain: number = 0;
  public trebleGain: number = 0;

  private eqBase: BiquadFilterNode | null = null;
  private eqMid: BiquadFilterNode | null = null;
  private eqTreble: BiquadFilterNode | null = null;

  constructor() {}

  public init() {
    if (this.ctx) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.setupGraph();
      }
    } catch (e) {
      console.warn("Web Audio API is not supported in this environment:", e);
    }
  }

  private setupGraph() {
    if (!this.ctx) return;

    // Create central gain
    this.gainNode = this.ctx.createGain();
    this.gainNode.gain.setValueAtTime(0.0, this.ctx.currentTime);

    // Create Low Pass filter
    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.setValueAtTime(1200, this.ctx.currentTime);

    // Create Equalizer
    this.eqBase = this.ctx.createBiquadFilter();
    this.eqBase.type = 'lowshelf';
    this.eqBase.frequency.value = 200;
    this.eqBase.gain.value = this.bassGain;

    this.eqMid = this.ctx.createBiquadFilter();
    this.eqMid.type = 'peaking';
    this.eqMid.Q.value = 1.0;
    this.eqMid.frequency.value = 1000;
    this.eqMid.gain.value = this.midGain;

    this.eqTreble = this.ctx.createBiquadFilter();
    this.eqTreble.type = 'highshelf';
    this.eqTreble.frequency.value = 5000;
    this.eqTreble.gain.value = this.trebleGain;

    // Connect node chain
    // Synth nodes -> Filter -> Bass EQ -> Mid EQ -> Treble EQ -> Gain -> Output
    this.filter.connect(this.eqBase);
    this.eqBase.connect(this.eqMid);
    this.eqMid.connect(this.eqTreble);
    this.eqTreble.connect(this.gainNode);
    this.gainNode.connect(this.ctx.destination);
  }

  public setVolume(volume: number) {
    if (!this.ctx || !this.gainNode) return;
    // Map volume 0..1 exponentially for more natural gain curves
    const targetGain = volume * 0.15; // keep it subtle and premium
    this.gainNode.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.1);
  }

  public updateEQ(bass: number, mid: number, treble: number) {
    this.bassGain = bass;
    this.midGain = mid;
    this.trebleGain = treble;

    if (this.eqBase) this.eqBase.gain.setTargetAtTime(bass, this.ctx?.currentTime || 0, 0.1);
    if (this.eqMid) this.eqMid.gain.setTargetAtTime(mid, this.ctx?.currentTime || 0, 0.1);
    if (this.eqTreble) this.eqTreble.gain.setTargetAtTime(treble, this.ctx?.currentTime || 0, 0.1);
  }

  public start() {
    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (this.isRunning) return;
    this.isRunning = true;
    this.currentStep = 0;
    this.playSequence();
  }

  public stop() {
    this.isRunning = false;
    if (this.sequenceTimer) {
      clearTimeout(this.sequenceTimer);
      this.sequenceTimer = null;
    }
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
    }
  }

  private playSequence() {
    if (!this.isRunning || !this.ctx || !this.gainNode || !this.filter) return;

    const now = this.ctx.currentTime;
    const isKickStep = this.currentStep % 4 === 0;
    const isSnareStep = this.currentStep % 4 === 2;

    // 1. Synthesize a soft organic pluck note
    const selectedFreq = this.notes[Math.floor(Math.random() * this.notes.length)];
    const pluckOsc = this.ctx.createOscillator();
    const pluckGain = this.ctx.createGain();

    pluckOsc.type = Math.random() > 0.4 ? 'sine' : 'triangle';
    pluckOsc.frequency.setValueAtTime(selectedFreq * (Math.random() > 0.8 ? 2 : 1), now);

    pluckGain.gain.setValueAtTime(0.0, now);
    pluckGain.gain.linearRampToValueAtTime(0.3, now + 0.05);
    pluckGain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

    pluckOsc.connect(pluckGain);
    pluckGain.connect(this.filter);
    pluckOsc.start(now);
    pluckOsc.stop(now + 1.5);

    // 2. Synthesize a warm atmospheric sub bass drone
    if (this.currentStep % 8 === 0) {
      const droneOsc = this.ctx.createOscillator();
      const droneGain = this.ctx.createGain();
      droneOsc.type = 'triangle';
      droneOsc.frequency.setValueAtTime(selectedFreq * 0.25, now);

      droneGain.gain.setValueAtTime(0.0, now);
      droneGain.gain.linearRampToValueAtTime(0.25, now + 0.4);
      droneGain.gain.exponentialRampToValueAtTime(0.01, now + 3.0);

      droneOsc.connect(droneGain);
      droneGain.connect(this.filter);
      droneOsc.start(now);
      droneOsc.stop(now + 3.2);
    }

    // 3. Synthesize a delicate digital retro beep
    if (Math.random() > 0.6) {
      const bOsc = this.ctx.createOscillator();
      const bGain = this.ctx.createGain();
      bOsc.type = 'sine';
      bOsc.frequency.setValueAtTime(selectedFreq * 3, now);

      bGain.gain.setValueAtTime(0.0, now);
      bGain.gain.linearRampToValueAtTime(0.05, now + 0.01);
      bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

      bOsc.connect(bGain);
      bGain.connect(this.filter);
      bOsc.start(now);
      bOsc.stop(now + 0.4);
    }

    // Sequence step tracker
    this.currentStep = (this.currentStep + 1) % 16;

    // Set tempo of sequence (approx 110 BPM -> ~270 ms per step)
    const stepDuration = 270;
    this.sequenceTimer = setTimeout(() => this.playSequence(), stepDuration);
  }
}

export const audioSynthInstance = new BeatStreamSynth();

/**
 * Synthesizes gentle ambient café warmth & steam hiss using Web Audio API
 * (zero external audio files, muted by default, toggled on user interaction).
 */
export class CafeAmbienceAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.enabled = false;
  }

  start() {
    if (this.enabled) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      // Soft filtered noise buffer simulating gentle café espresso steam & cozy room warmth
      const bufferSize = this.ctx.sampleRate * 3;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i += 1) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.03 * white) / 1.03;
        lastOut = output[i];
      }

      const noiseSource = this.ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;

      const bandpass = this.ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.value = 820;
      bandpass.Q.value = 0.65;

      // Subtle warm acoustic chord hum
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = 196; // soft G3 warmth
      const oscGain = this.ctx.createGain();
      oscGain.gain.value = 0.012;

      noiseSource.connect(bandpass);
      bandpass.connect(this.masterGain);
      osc.connect(oscGain);
      oscGain.connect(this.masterGain);

      noiseSource.start();
      osc.start();
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.055, now + 0.6);
    this.enabled = true;
    return true;
  }

  stop() {
    if (!this.ctx || !this.masterGain) {
      this.enabled = false;
      return;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    this.enabled = false;
  }

  playShotChime() {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(587.33, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.18);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.46);
  }

  dispose() {
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
      this.enabled = false;
    }
  }
}

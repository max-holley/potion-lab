export class LabAudio {
  constructor(isEnabled = () => true) {
    this.isEnabled = isEnabled;
    this.ctx = null;
  }

  ensure() {
    if (!this.isEnabled()) return null;
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  }

  tone(freq = 440, duration = 0.08, type = 'sine', volume = 0.05, delay = 0) {
    const ctx = this.ensure();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type; osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + delay + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + duration);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay); osc.stop(ctx.currentTime + delay + duration + 0.02);
  }

  add() { this.tone(520,.08,'sine',.04); this.tone(720,.06,'sine',.03,.04); }
  stir() { this.tone(260,.06,'triangle',.035); this.tone(320,.07,'triangle',.025,.04); }
  heat() { this.tone(180,.12,'sawtooth',.025); }
  cool() { this.tone(760,.11,'sine',.025); }
  success() { [523,659,784,1047].forEach((f,i)=>this.tone(f,.18,'sine',.05,i*.09)); }
  fail() { this.tone(260,.16,'square',.025); this.tone(196,.25,'triangle',.035,.12); }
  click() { this.tone(420,.04,'sine',.018); }
}

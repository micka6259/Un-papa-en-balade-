/* =========================================================
   SONS — tous fabriqués par le code (aucun fichier audio)
   grâce à la Web Audio API du navigateur.
   ========================================================= */
window.PB = window.PB || {};

PB.audio = {
  ctx: null,
  actif: true,

  /* Le navigateur n'autorise le son qu'après un geste du joueur */
  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },

  note(freq, duree, type = 'sine', volume = 0.15, delai = 0) {
    if (!this.actif || !this.ctx) return;
    const t = this.ctx.currentTime + delai;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(volume, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duree);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + duree + 0.05);
  },

  /* Son de cloche (plusieurs notes superposées) */
  cloche(freq, delai = 0, volume = 0.12) {
    this.note(freq, 1.3, 'sine', volume, delai);
    this.note(freq * 2.01, 0.7, 'sine', volume * 0.35, delai);
    this.note(freq * 3.02, 0.35, 'triangle', volume * 0.12, delai);
  },

  jouer(nom) {
    switch (nom) {
      case 'piece':   this.note(988, 0.08, 'square', 0.05); this.note(1319, 0.18, 'square', 0.05, 0.07); break;
      case 'objet':   [523, 659, 784].forEach((f, i) => this.note(f, 0.18, 'triangle', 0.12, i * 0.07)); break;
      case 'carte':   [784, 988, 1175].forEach((f, i) => this.cloche(f, i * 0.09, 0.07)); break;
      case 'petale':  [523, 659, 784, 1047, 1319].forEach((f, i) => this.cloche(f, i * 0.11, 0.1)); break;
      case 'blip':    this.note(660, 0.05, 'triangle', 0.05); break;
      case 'clic':    this.note(440, 0.04, 'triangle', 0.06); break;
      case 'bon':     this.note(784, 0.12, 'triangle', 0.12); this.note(1047, 0.22, 'triangle', 0.12, 0.1); break;
      case 'faux':    this.note(196, 0.25, 'sawtooth', 0.06); this.note(165, 0.3, 'sawtooth', 0.06, 0.12); break;
      case 'lancer':  this.note(500, 0.06, 'triangle', 0.07); this.note(900, 0.08, 'triangle', 0.06, 0.04); break;
      case 'pouf':    this.note(330, 0.08, 'square', 0.05); [660, 880, 1320].forEach((f, i) => this.note(f, 0.1, 'triangle', 0.07, 0.05 + i * 0.05)); break;
      case 'tic':     this.note(1200, 0.04, 'square', 0.04); break;
      case 'ouvrir':  [392, 523, 659, 784].forEach((f, i) => this.note(f, 0.2, 'triangle', 0.09, i * 0.06)); break;
      case 'victoire': {
        const air = [659, 784, 880, 1047, 880, 1047, 1319, 1568];
        air.forEach((f, i) => this.cloche(f, i * 0.22, 0.11));
        break;
      }
      case 'defaite': [392, 349, 311, 262].forEach((f, i) => this.note(f, 0.4, 'triangle', 0.1, i * 0.22)); break;
      case 'saut':    this.note(420, 0.12, 'square', 0.04); this.note(640, 0.1, 'square', 0.03, 0.05); break;
      case 'saut2':   this.note(700, 0.1, 'square', 0.04); this.note(940, 0.1, 'square', 0.03, 0.05); break;
      case 'doudou':  this.note(880 + Math.random() * 200, 0.09, 'triangle', 0.08); break;
      case 'dore':    [784, 988, 1175, 1568].forEach((f, i) => this.cloche(f, i * 0.08, 0.09)); break;
      case 'aie':     this.note(220, 0.18, 'square', 0.07); this.note(150, 0.25, 'square', 0.06, 0.08); break;
      case 'klaxon':  this.note(392, 0.18, 'square', 0.05); this.note(392, 0.25, 'square', 0.05, 0.25); break;
      case 'grimpe':  this.note(520 + Math.random() * 120, 0.05, 'triangle', 0.05); break;
      case 'boing':   this.note(260, 0.08, 'square', 0.05); this.note(520, 0.12, 'square', 0.04, 0.06); this.note(780, 0.12, 'triangle', 0.04, 0.12); break;
      case 'bulle':   this.note(600 + Math.random() * 300, 0.06, 'sine', 0.06); this.note(900 + Math.random() * 300, 0.05, 'sine', 0.04, 0.04); break;
      case 'crac':    this.note(180 + Math.random() * 60, 0.06, 'square', 0.07); this.note(1400, 0.03, 'square', 0.03, 0.02); break;
      case 'glisse':  this.note(300 + Math.random() * 80, 0.08, 'triangle', 0.03); break;
      case 'envol':   [330, 440, 554, 660, 880].forEach((f, i) => this.note(f, 0.1, 'triangle', 0.06, i * 0.04)); break;
      case 'figure':  [523, 784, 1047, 1568].forEach((f, i) => this.note(f, 0.1, 'square', 0.04, i * 0.05)); break;
      case 'sifflet': this.note(2100, 0.12, 'square', 0.035); this.note(2300, 0.3, 'square', 0.035, 0.14); break;
      case 'foule':   for (let i = 0; i < 6; i++) this.note(300 + Math.random() * 500, 0.35, 'sawtooth', 0.012, i * 0.03); [523, 659, 784].forEach((f, i) => this.note(f, 0.2, 'triangle', 0.06, 0.1 + i * 0.08)); break;
      case 'plouf':   this.note(180, 0.2, 'sine', 0.1); this.note(90, 0.3, 'sine', 0.08, 0.05); for (let i = 0; i < 4; i++) this.note(900 + Math.random() * 600, 0.05, 'sine', 0.04, 0.05 + i * 0.04); break;
      case 'medaille': [523, 659, 784, 1047, 784, 1047].forEach((f, i) => this.note(f, i > 3 ? 0.35 : 0.14, 'square', 0.045, i * 0.11)); break;
      case 'feu':     this.note(80 + Math.random() * 60, 0.35, 'sawtooth', 0.03); break;
    }
  }
};

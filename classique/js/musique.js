/* =========================================================
   MUSIQUES ORIGINALES  ✏️ — une par étape, jouées par le code.
   Chaque musique = 8 mesures de 8 cases (une case = une croche).
     note : 'C5' = do (octave 5), 'F#4' = fa dièse...
     '.'  : silence      '-'  : on tient la note d'avant
   Batterie : k = grosse caisse, s = caisse claire, h = charleston
   ========================================================= */
window.PB = window.PB || {};

PB.MUSIQUES = {
  /* ☀️ Little Cabana : joyeux, style plage (do majeur) */
  cabana: {
    tempo: 128, lead: 'square', volLead: 0.05,
    melodie: [
      'E5 . G5 . C6 - G5 .', 'A5 . F5 . A5 C6 A5 .', 'G5 . D5 . G5 - B5 .', 'C6 - G5 E5 C5 - - .',
      'A5 . E5 . A5 B5 C6 .', 'C6 . A5 . F5 G5 A5 .', 'B5 . G5 . D6 - B5 .', 'C6 - - . E5 G5 C6 .'
    ],
    basse: [
      'C3 . G3 . C3 . G3 .', 'F2 . C3 . F2 . C3 .', 'G2 . D3 . G2 . D3 .', 'C3 . G3 . C3 G3 C3 .',
      'A2 . E3 . A2 . E3 .', 'F2 . C3 . F2 . C3 .', 'G2 . D3 . G2 . D3 .', 'C3 . G3 . C3 . . .'
    ],
    batterie: 'k . h . s . h k'
  },
  /* 🎩 Le Chapelier Fou : mystérieux et rigolo (la mineur) */
  chapelier: {
    tempo: 116, lead: 'triangle', volLead: 0.09,
    melodie: [
      'A4 C5 E5 C5 A4 . E4 .', 'G#4 B4 E5 B4 G#4 . E4 .', 'A4 C5 E5 A5 G5 . E5 .', 'F5 E5 D#5 E5 B4 - - .',
      'F5 . A5 . C6 . A5 .', 'E5 . G5 . C6 . G5 .', 'D5 F5 A5 F5 D5 . F5 .', 'E5 . G#5 . B5 - E5 .'
    ],
    basse: [
      'A2 . E3 . A2 . E3 .', 'E2 . B2 . E2 . B2 .', 'A2 . E3 . A2 . E3 .', 'E2 . B2 . E2 E2 E2 .',
      'F2 . C3 . F2 . C3 .', 'C3 . G3 . C3 . G3 .', 'D3 . A3 . D3 . A3 .', 'E2 . B2 . E3 . B2 .'
    ],
    batterie: 'k . . h s . h .'
  },
  /* 🎄 Sortie au magasin : féerique, clochettes (ré majeur) */
  kiabi: {
    tempo: 124, lead: 'cloche', volLead: 0.08,
    melodie: [
      'F#5 . A5 . D6 . A5 .', 'B5 . F#5 . D5 . F#5 .', 'G5 . B5 . D6 - B5 .', 'A5 . C#6 . E6 - - .',
      'D6 . C#6 . B5 . A5 .', 'B5 . A5 . G5 . F#5 .', 'E5 . F#5 . G5 . C#6 .', 'D6 - - . A5 . D6 .'
    ],
    basse: [
      'D3 . A3 . D3 . A3 .', 'B2 . F#3 . B2 . F#3 .', 'G2 . D3 . G2 . D3 .', 'A2 . E3 . A2 . E3 .',
      'D3 . A3 . D3 . A3 .', 'G2 . D3 . G2 . D3 .', 'A2 . E3 . A2 . C#3 .', 'D3 . A3 . D3 . . .'
    ],
    batterie: 'k h h h s h h h'
  },
  /* 🎢 Sortie au parc : fête foraine, entraînant (fa majeur) */
  denain: {
    tempo: 138, lead: 'square', volLead: 0.05,
    melodie: [
      'C5 . F5 . A5 . C6 .', 'A5 . F5 . C5 . F5 .', 'D5 . G5 . A#5 . D6 .', 'C6 . A5 . F5 - - .',
      'F5 G5 A5 . F5 G5 A5 .', 'G5 A5 A#5 . G5 A5 A#5 .', 'A5 . C6 . A5 . G5 .', 'F5 - - . C5 . F5 .'
    ],
    basse: [
      'F2 . C3 . F2 . C3 .', 'F2 . C3 . F2 . A2 .', 'A#2 . F3 . A#2 . F3 .', 'C3 . G3 . C3 . G3 .',
      'F2 . C3 . F2 . C3 .', 'C3 . G3 . C3 . E3 .', 'F2 . C3 . A2 . C3 .', 'F2 . C3 . F2 . . .'
    ],
    batterie: 'k . h k s . h .'
  },
  /* 🏴‍☠️ L'île de Tortuga : chanson de pirates qui se balance (ré mineur) */
  tortuga: {
    tempo: 132, lead: 'square', volLead: 0.05,
    melodie: [
      'D5 . . A4 D5 . F5 .', 'E5 . . C5 E5 . G5 .', 'F5 . E5 . D5 . C5 .', 'A4 - - . . . A4 .',
      'D5 . F5 . A5 . F5 .', 'G5 . A#5 . A5 . G5 .', 'F5 . E5 . C#5 . E5 .', 'D5 - - . A4 . D5 .'
    ],
    basse: [
      'D3 . A2 . D3 . A2 .', 'C3 . G2 . C3 . G2 .', 'A#2 . F3 . A#2 . F3 .', 'A2 . E3 . A2 . C#3 .',
      'D3 . A2 . D3 . A2 .', 'G2 . D3 . G2 . D3 .', 'A2 . E3 . A2 . C#3 .', 'D3 . A2 . D3 . . .'
    ],
    batterie: 'k . h s . h k .'
  },
  /* 🐠 Sortie à la mer : doux, comme des vagues (sol majeur) */
  nausicaa: {
    tempo: 108, lead: 'triangle', volLead: 0.09,
    melodie: [
      'B4 . D5 . G5 . D5 .', 'C5 . E5 . A5 . E5 .', 'D5 . F#5 . A5 . C6 .', 'B5 - - . A5 . G5 .',
      'E5 . G5 . B5 . G5 .', 'C5 . E5 . G5 . A5 .', 'D5 . F#5 . A5 . F#5 .', 'G5 - - . D5 . G5 .'
    ],
    basse: [
      'G2 . D3 . G2 . D3 .', 'C3 . G3 . C3 . G3 .', 'D3 . A3 . D3 . A3 .', 'G2 . D3 . E3 . D3 .',
      'E2 . B2 . E3 . B2 .', 'C3 . G3 . C3 . G3 .', 'D3 . A3 . D3 . F#3 .', 'G2 . D3 . G2 . . .'
    ],
    batterie: 'k . . h s . . h'
  },
  /* 🎄 Noël enchanté : clochettes et galop de traîneau (fa majeur) */
  noel: {
    tempo: 140, lead: 'cloche', volLead: 0.08,
    melodie: [
      'C5 . F5 . A5 . F5 .', 'G5 . A5 . G5 . E5 .', 'F5 . A5 . C6 - A5 .', 'G5 - - . . . C5 .',
      'A#5 . A5 . G5 . F5 .', 'G5 . A5 . A#5 . D6 .', 'C6 . A5 . G5 . E5 .', 'F5 - - . C5 . F5 .'
    ],
    basse: [
      'F2 . C3 . F2 . C3 .', 'C3 . G3 . C3 . G3 .', 'F2 . C3 . F2 . C3 .', 'C3 . G3 . C3 . E3 .',
      'A#2 . F3 . A#2 . F3 .', 'G2 . D3 . G2 . D3 .', 'C3 . G3 . C3 . E3 .', 'F2 . C3 . F2 . . .'
    ],
    batterie: 'k h s h k h s h'
  },
  /* 🎃 Halloween : rigolo et un peu effrayant (mi mineur) */
  halloween: {
    tempo: 120, lead: 'square', volLead: 0.045,
    melodie: [
      'E5 . . G5 F#5 . E5 .', 'B4 . . . B4 . . .', 'E5 . . G5 F#5 . D#5 .', 'B4 - - . . . . .',
      'C5 . E5 . G5 . E5 .', 'A5 . G5 . F#5 . D#5 .', 'E5 . G5 . B5 . A#5 .', 'B5 - - . E5 . . .'
    ],
    basse: [
      'E2 . B2 . E2 . B2 .', 'E2 . B2 . E2 . B2 .', 'E2 . B2 . E2 . B2 .', 'B1 . F#2 . B1 . F#2 .',
      'C3 . G2 . C3 . G2 .', 'A2 . E3 . B2 . F#3 .', 'E2 . B2 . E2 . B2 .', 'B1 . F#2 . E2 . . .'
    ],
    batterie: 'k . h . s . h h'
  },
  /* 🐣 Pâques : sautillant comme un lapin (sol majeur) */
  paques: {
    tempo: 132, lead: 'triangle', volLead: 0.09,
    melodie: [
      'G5 . B5 . D6 . B5 .', 'C6 . A5 . F#5 . A5 .', 'G5 . E5 . C5 . E5 .', 'D5 - - . F#5 . A5 .',
      'B5 . G5 . B5 . D6 .', 'E6 . C6 . A5 . C6 .', 'D6 . B5 . A5 . F#5 .', 'G5 - - . D5 . G5 .'
    ],
    basse: [
      'G2 . D3 . G2 . D3 .', 'D3 . A3 . D3 . A3 .', 'C3 . G3 . C3 . G3 .', 'D3 . A3 . D3 . F#3 .',
      'G2 . D3 . G2 . D3 .', 'C3 . G3 . A2 . E3 .', 'D3 . A3 . D3 . A3 .', 'G2 . D3 . G2 . . .'
    ],
    batterie: 'k . h k s . h .'
  },
  /* ⚽ Football : hymne de stade, on tape dans les mains (ré majeur) */
  foot: {
    tempo: 136, lead: 'square', volLead: 0.045,
    melodie: [
      'D5 . D5 . F#5 . A5 .', 'A5 . B5 A5 F#5 . D5 .', 'E5 . E5 . G5 . B5 .', 'A5 - - . F#5 . A5 .',
      'D6 . C#6 . B5 . A5 .', 'G5 . B5 . A5 . F#5 .', 'E5 . F#5 . G5 . E5 .', 'D5 - - . A4 . D5 .'
    ],
    basse: [
      'D3 . A3 . D3 . A3 .', 'D3 . A3 . D3 . A3 .', 'A2 . E3 . A2 . E3 .', 'D3 . A3 . D3 . F#3 .',
      'B2 . F#3 . B2 . F#3 .', 'G2 . D3 . G2 . D3 .', 'A2 . E3 . A2 . C#3 .', 'D3 . A3 . D3 . . .'
    ],
    batterie: 'k . s . k k s .'
  },
  /* 🏃 Athlétisme : rapide comme une course (la majeur) */
  athle: {
    tempo: 150, lead: 'square', volLead: 0.04,
    melodie: [
      'A4 C#5 E5 A5 E5 C#5 A4 .', 'B4 D5 F#5 B5 F#5 D5 B4 .', 'C#5 E5 A5 C#6 A5 E5 C#5 .', 'E5 - D5 - C#5 - B4 .',
      'A5 . G#5 . F#5 . E5 .', 'F#5 . E5 . D5 . C#5 .', 'D5 . E5 . F#5 . G#5 .', 'A5 - - . E5 . A5 .'
    ],
    basse: [
      'A2 . A3 . A2 . A3 .', 'B2 . B3 . B2 . B3 .', 'C#3 . C#4 . C#3 . C#4 .', 'E2 . E3 . E2 . E3 .',
      'F#2 . F#3 . F#2 . F#3 .', 'D2 . D3 . D2 . D3 .', 'E2 . E3 . E2 . E3 .', 'A2 . E3 . A2 . . .'
    ],
    batterie: 'k h s h k h s h'
  },
  /* 🏊 Natation : ça ondule comme l'eau (mi bémol majeur, notée en ré dièse) */
  natation: {
    tempo: 118, lead: 'triangle', volLead: 0.09,
    melodie: [
      'D#5 . G5 . A#5 . G5 .', 'G#5 . A#5 . C6 . A#5 .', 'G5 . D#5 . F5 . G5 .', 'F5 - - . . . A#4 .',
      'C6 . A#5 . G#5 . G5 .', 'F5 . G5 . G#5 . A#5 .', 'G5 . F5 . D#5 . D5 .', 'D#5 - - . A#4 . D#5 .'
    ],
    basse: [
      'D#3 . A#3 . D#3 . A#3 .', 'G#2 . D#3 . G#2 . D#3 .', 'D#3 . A#3 . C3 . G3 .', 'A#2 . F3 . A#2 . F3 .',
      'G#2 . D#3 . G#2 . D#3 .', 'A#2 . F3 . A#2 . F3 .', 'C3 . G3 . A#2 . F3 .', 'D#3 . A#3 . D#3 . . .'
    ],
    batterie: 'k . . h s . . h'
  },
  /* 🤸 Gymnastique : une valse qui tourne (do majeur) */
  gym: {
    tempo: 126, lead: 'cloche', volLead: 0.07,
    melodie: [
      'C5 . E5 . G5 . E5 .', 'F5 . A5 . C6 . A5 .', 'G5 . B5 . D6 . B5 .', 'C6 - - . G5 . E5 .',
      'A5 . G5 . F5 . E5 .', 'D5 . E5 . F5 . A5 .', 'G5 . F5 . E5 . D5 .', 'C5 - - . G4 . C5 .'
    ],
    basse: [
      'C3 . G3 . C3 . G3 .', 'F2 . C3 . F2 . C3 .', 'G2 . D3 . G2 . D3 .', 'C3 . G3 . C3 . E3 .',
      'A2 . E3 . A2 . E3 .', 'D3 . A3 . D3 . A3 .', 'G2 . D3 . G2 . B2 .', 'C3 . G3 . C3 . . .'
    ],
    batterie: 'k . h . s . h .'
  },
  /* 🛹 Sports urbains : un rythme qui roule (mi mineur) */
  urbain: {
    tempo: 140, lead: 'square', volLead: 0.04,
    melodie: [
      'E5 . E5 G5 . E5 D5 .', 'B4 . D5 . E5 . . .', 'E5 . E5 G5 . A5 G5 .', 'E5 - D5 . B4 . . .',
      'G5 . G5 A5 . G5 E5 .', 'D5 . E5 . G5 . . .', 'A5 . G5 . E5 . D5 .', 'E5 - - . . . B4 .'
    ],
    basse: [
      'E2 . E3 E2 . E2 E3 .', 'E2 . E3 E2 . E2 D3 .', 'C3 . C3 C2 . C3 C2 .', 'D3 . D3 D2 . D3 B2 .',
      'E2 . E3 E2 . E2 E3 .', 'G2 . G3 G2 . G2 G3 .', 'A2 . A3 A2 . B2 B3 .', 'E2 . E3 . E2 . . .'
    ],
    batterie: 'k . h k s h k h'
  },
  /* ⛳ Golf : calme et joyeux, comme une promenade (sol majeur) */
  golf: {
    tempo: 104, lead: 'triangle', volLead: 0.09,
    melodie: [
      'G5 . . D5 . . B4 .', 'C5 . D5 . E5 . D5 .', 'B4 . . G4 . . A4 .', 'B4 - - . . . D5 .',
      'E5 . . C5 . . A4 .', 'D5 . . B4 . . G4 .', 'A4 . B4 . C5 . A4 .', 'G4 - - . . . . .'
    ],
    basse: [
      'G2 . D3 . G2 . D3 .', 'C3 . G3 . C3 . G3 .', 'G2 . D3 . E2 . B2 .', 'D3 . A3 . D3 . F#3 .',
      'C3 . G3 . A2 . E3 .', 'G2 . D3 . E2 . B2 .', 'D3 . A3 . D3 . F#3 .', 'G2 . D3 . G2 . . .'
    ],
    batterie: 'k . . h s . . h'
  }
};

PB.musique = {
  actuelle: null, minuteur: null, pas: 0, prochain: 0, sortie: null, bruit: null,

  freq(nom) {
    const m = /^([A-G])(#?)(\d)$/.exec(nom);
    if (!m) return 0;
    const demi = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] ? 1 : 0);
    return 440 * Math.pow(2, (demi - 9) / 12 + (Number(m[3]) - 4));
  },

  /* transforme '...' en liste de { f, longueur } */
  piste(mesures) {
    const cases = mesures.join(' ').split(/\s+/);
    return cases.map((c, i) => {
      if (c === '.' || c === '-') return null;
      let n = 1;
      while (cases[i + n] === '-') n++;
      return { f: this.freq(c), n };
    });
  },

  jouer(id) {
    this.stop();
    const A = PB.audio, M = PB.MUSIQUES[id];
    if (!A.ctx || !M) return;
    const ctx = A.ctx;
    if (!this.sortie) { this.sortie = ctx.createGain(); this.sortie.gain.value = 0.9; this.sortie.connect(ctx.destination); }
    if (!this.bruit) {
      this.bruit = ctx.createBuffer(1, ctx.sampleRate * 0.3, ctx.sampleRate);
      const d = this.bruit.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    this.actuelle = { M, mel: this.piste(M.melodie), bas: this.piste(M.basse), bat: M.batterie.split(' '), croche: 30 / M.tempo };
    this.pas = 0;
    this.prochain = ctx.currentTime + 0.1;
    this.minuteur = setInterval(() => this.programmer(), 50);
  },

  stop() {
    clearInterval(this.minuteur); this.minuteur = null; this.actuelle = null;
  },

  /* prépare les notes des 0,25 prochaines secondes */
  programmer() {
    const ctx = PB.audio.ctx, S = this.actuelle;
    if (!ctx || !S) return;
    while (this.prochain < ctx.currentTime + 0.25) {
      if (PB.audio.actif) {
        const i = this.pas % S.mel.length, t = this.prochain;
        const m = S.mel[i], b = S.bas[i], d = S.bat[i % S.bat.length];
        if (m) this.ton(t, m.f, m.n * S.croche, S.M.lead, S.M.volLead);
        if (b) this.ton(t, b.f, b.n * S.croche * 0.9, 'triangle', 0.11);
        if (d !== '.') this.batterie(t, d);
      }
      this.prochain += S.croche;
      this.pas++;
    }
  },

  ton(t, f, duree, type, vol) {
    const ctx = PB.audio.ctx;
    const o = ctx.createOscillator(), g = ctx.createGain();
    const cloche = type === 'cloche';
    o.type = cloche ? 'triangle' : type;
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (cloche ? Math.max(0.5, duree) : duree * 0.95));
    o.connect(g); g.connect(this.sortie);
    o.start(t); o.stop(t + (cloche ? Math.max(0.5, duree) : duree) + 0.05);
    if (cloche) this.ton(t, f * 2, 0.25, 'sine', vol * 0.35);
  },

  batterie(t, type) {
    const ctx = PB.audio.ctx;
    if (type === 'k') {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
      g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
      o.connect(g); g.connect(this.sortie); o.start(t); o.stop(t + 0.16);
      return;
    }
    const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = this.bruit;
    f.type = 'highpass'; f.frequency.value = type === 's' ? 1200 : 6000;
    const duree = type === 's' ? 0.12 : 0.04;
    g.gain.setValueAtTime(type === 's' ? 0.08 : 0.035, t); g.gain.exponentialRampToValueAtTime(0.0001, t + duree);
    src.connect(f); f.connect(g); g.connect(this.sortie);
    src.start(t); src.stop(t + duree + 0.02);
  }
};

/* =========================================================
   NIVEAU 2 · NOËL 🎄 : le village enchanté du Père Noël
   Les lutins malveillants ont volé les doudous !
   Action spéciale : la descente en SNOWBOARD 🏂 (tremplins + figures)
   ========================================================= */
window.PB = window.PB || {};

/* ---------------- fonds, sols ---------------- */
Object.assign(PB.decors, {
  /* dehors : nuit bleue, neige qui tombe, collines blanches */
  dehorsNeige(c, camX, W, H, t, fin) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    const g = c.createLinearGradient(0, 0, 0, SOL); g.addColorStop(0, '#16285a'); g.addColorStop(1, '#5a77b8');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    this.etoilesCiel(c, 0, W, camX * 0.1, t);
    c.fillStyle = '#f4f1d8'; c.beginPath(); c.arc(W - 60 - camX * 0.05, 30, 12, 0, Math.PI * 2); c.fill();
    for (let i = 0; i < 9; i++) {                                  /* collines enneigées */
      const x = i * 70 - (camX * 0.4) % 70;
      c.fillStyle = '#c9d8ee'; c.beginPath(); c.ellipse(x, SOL - 4, 50, 26, 0, Math.PI, 0); c.fill();
    }
    for (let i = 0; i < 10; i++) this.sapin(i * 52 - (camX * 0.55) % 52, SOL - 6, 0.7, '#2c5a4a');
    R(0, SOL, fin, H - SOL, '#f2f6fb'); R(0, SOL, fin, 2, '#ffffff');
    for (let x = -(camX % 12); x < fin; x += 12) R(x, SOL + 6 + (x * 5 + camX * 5) % 18, 4, 1, '#d6e2ef');
    this.flocons(c, 0, W, t, SOL);
  },
  etoilesCiel(c, a, b, decal, t) {
    for (let k = 0; k < 40; k++) {
      const x = ((k * 61 - decal) % 900 + 900) % 900;
      if (x < a || x > b) continue;
      if (Math.sin(t * 2 + k) > -0.5) this.R(x, (k * 37) % 80 + 4, 1, 1, k % 4 ? '#ffffff' : '#ffe27a');
    }
  },
  flocons(c, a, b, t, bas) {
    for (let k = 0; k < 45; k++) {
      const fx = ((k * 53 + t * 8 * (1 + k % 3)) % (b - a + 40)) + a - 20, fy = (k * 31 + t * (16 + k % 5 * 5)) % bas;
      this.R(fx + Math.sin(t + k) * 3, fy, k % 3 ? 1 : 2, k % 3 ? 1 : 2, '#ffffff');
    }
  },
  /* un sapin enneigé (x = milieu, y = pied) */
  sapin(x, y, k, col) {
    const R = this.R.bind(this); k = k || 1; col = col || '#2f7a4a';
    R(x - 2 * k, y - 6 * k, 4 * k, 6 * k, '#6b4a2e');
    for (let e = 0; e < 3; e++) {
      const w = (22 - e * 6) * k, yy = y - (6 + e * 10) * k;
      for (let s = 0; s < 10 * k; s += 2) R(x - (w / 2) * (1 - s / (12 * k)), yy - s, w * (1 - s / (12 * k)), 2, col);
      R(x - w / 2 + 2, yy - 1, w - 4, 2, '#ffffff');
    }
  },
  motif_nuitNoel(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    const g = c.createLinearGradient(0, 0, 0, SOL); g.addColorStop(0, '#16285a'); g.addColorStop(1, '#4a66a8');
    c.fillStyle = g; c.fillRect(a, 0, b - a, SOL);
    this.etoilesCiel(c, a, b, camX * 0.1, t);
    for (let k = Math.floor((camX * 0.5 + a) / 46) - 1; k * 46 - camX * 0.5 < b + 46; k++) {   /* toits du village au loin */
      const sx = k * 46 - camX * 0.5, h = 22 + ((k * 7) % 3 + 3) % 3 * 8;
      R(sx, SOL - 26 - h, 40, h, '#2a3a6a');
      c.fillStyle = '#e8eef7'; c.beginPath(); c.moveTo(sx - 3, SOL - 26 - h); c.lineTo(sx + 20, SOL - 40 - h); c.lineTo(sx + 43, SOL - 26 - h); c.fill();
      R(sx + 8, SOL - 18 - h, 6, 6, ((k % 3) + 3) % 3 ? '#ffd27a' : '#2a3a6a'); R(sx + 26, SOL - 18 - h, 6, 6, '#ffd27a');
    }
    this.flocons(c, a, b, t, SOL - 26);
    c.restore();
  },
  motif_atelier(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    for (let x = Math.floor((camX + a) / 8) * 8; x < camX + b; x += 8) R(x - camX, 0, 1, SOL - 26, 'rgba(90,40,20,0.25)');
    for (let x = Math.floor((camX * 0.9 + a) / 120) * 120; x - camX * 0.9 < b; x += 120) {
      const sx = x - camX * 0.9;
      R(sx + 10, 30, 40, 30, '#26386a'); R(sx + 12, 32, 36, 26, '#3d5a9a'); R(sx + 29, 32, 2, 26, '#7a3b22'); R(sx + 12, 44, 36, 2, '#7a3b22');   /* fenêtre */
      for (let k = 0; k < 6; k++) R(sx + 14 + (k * 7 + t * 6) % 32, 34 + (k * 5 + t * 10) % 22, 1, 1, '#ffffff');
      R(sx + 60, 40, 54, 3, '#7a3b22'); R(sx + 60, 70, 54, 3, '#7a3b22');        /* étagères à jouets */
      const jouets = ['#e8232b', '#2f8fd8', '#ffd23f', '#3fae5a', '#ff7fbf'];
      for (let k = 0; k < 5; k++) { R(sx + 62 + k * 10, 32 + (k % 2) * 2, 8, 8 - (k % 2) * 2, jouets[k]); R(sx + 62 + k * 10, 62, 8, 8, jouets[(k + 2) % 5]); R(sx + 65 + k * 10, 62, 2, 8, '#ffffff'); }
    }
    c.restore();
  },
  motif_sapins(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    const g = c.createLinearGradient(0, 0, 0, SOL); g.addColorStop(0, '#9fc4ea'); g.addColorStop(1, '#e8f1fb');
    c.fillStyle = g; c.fillRect(a, 0, b - a, SOL);
    for (let x = Math.floor((camX * 0.3 + a) / 40) * 40 - 40; x - camX * 0.3 < b + 40; x += 40) this.sapin(x - camX * 0.3, SOL - 26, 1.1, '#7a9cb8');
    for (let x = Math.floor((camX * 0.6 + a) / 34) * 34 - 34; x - camX * 0.6 < b + 34; x += 34) this.sapin(x - camX * 0.6 + 12, SOL - 22, 1.4, '#2f6a4a');
    this.flocons(c, a, b, t, SOL - 26);
    c.restore();
  },
  /* la montagne : grands sommets, télésiège qui avance */
  motif_montagne(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    const g = c.createLinearGradient(0, 0, 0, SOL); g.addColorStop(0, '#5aa0e0'); g.addColorStop(1, '#cfe6fa');
    c.fillStyle = g; c.fillRect(a, 0, b - a, SOL);
    for (let k = Math.floor((camX * 0.2 + a) / 150) - 1; k * 150 - camX * 0.2 < b + 150; k++) {
      const sx = k * 150 - camX * 0.2, h = 70 + ((k * 5) % 3 + 3) % 3 * 14;
      c.fillStyle = '#7f95b8'; c.beginPath(); c.moveTo(sx - 20, SOL - 26); c.lineTo(sx + 75, SOL - 26 - h); c.lineTo(sx + 170, SOL - 26); c.fill();
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(sx + 52, SOL - 26 - h + 22); c.lineTo(sx + 75, SOL - 26 - h); c.lineTo(sx + 98, SOL - 26 - h + 22); c.lineTo(sx + 86, SOL - 26 - h + 18); c.lineTo(sx + 75, SOL - 26 - h + 24); c.lineTo(sx + 64, SOL - 26 - h + 18); c.fill();
    }
    const d = camX * 0.5;                                        /* télésiège */
    c.strokeStyle = '#3a3f4a'; c.lineWidth = 1; c.beginPath(); c.moveTo(a, 40); c.lineTo(b, 40); c.stroke();
    for (let x = Math.floor((d + a) / 160) * 160; x - d < b; x += 160) { R(x - d, 40, 3, SOL - 66, '#5b5f68'); R(x - d - 6, 38, 15, 3, '#5b5f68'); }
    for (let x = Math.floor((d + a - t * 14) / 60) * 60; x - d + t * 14 < b + 60; x += 60) {
      const sx = x - d + (t * 14) % 60;
      R(sx, 40, 1, 10, '#3a3f4a'); R(sx - 6, 50, 13, 3, '#e8232b'); R(sx - 6, 46, 2, 5, '#e8232b');
    }
    for (let x = Math.floor((camX * 0.6 + a) / 50) * 50 - 50; x - camX * 0.6 < b + 50; x += 50) this.sapin(x - camX * 0.6, SOL - 24, 1, '#2f6a4a');
    c.restore();
  },
  motif_lacGele(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    this.motif_nuitNoel(c, a, b, camX, t);
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    R(a, SOL - 56, b - a, 30, '#bfe0f5');
    for (let x = Math.floor((camX * 0.7 + a) / 26) * 26; x - camX * 0.7 < b; x += 26) R(x - camX * 0.7, SOL - 50 + (x * 3) % 20, 12, 1, '#ffffff');
    c.restore();
  },
  couleursNoel: { piste: '#eef5fd', parquetNoel: '#9a4a2a', glaceLac: '#bfe0f5' }
});
const couleurSolAvantNoel = PB.decors.couleurSol, solAvantNoel = PB.decors.sol;
PB.decors.couleurSol = function (z) { return this.couleursNoel[z.sol] || couleurSolAvantNoel.call(this, z); };
PB.decors.sol = function (z, a, b, camX, H, t) {
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
  if (z.sol === 'piste') {                          /* neige damée, traces de planche */
    R(a, SOL, b - a, H - SOL, '#eef5fd'); R(a, SOL, b - a, 2, '#ffffff');
    for (let x = Math.floor((camX + a) / 16) * 16; x < camX + b; x += 16) { R(x - camX, SOL + 5, 10, 1, '#cfe0f2'); R(x - camX + 6, SOL + 14, 10, 1, '#cfe0f2'); R(x - camX + 2, SOL + 23, 10, 1, '#cfe0f2'); }
    for (let x = Math.floor((camX + a) / 90) * 90; x < camX + b; x += 90) R(x - camX, SOL - 10, 2, 10, (x / 90) % 2 ? '#e8232b' : '#2f8fd8');   /* piquets */
  } else if (z.sol === 'parquetNoel') {
    R(a, SOL, b - a, H - SOL, '#9a4a2a');
    for (let x = Math.floor((camX + a) / 20) * 20; x < camX + b; x += 20) R(x - camX, SOL, 1, H - SOL, '#7a3a20');
    R(a, SOL + 12, b - a, 1, '#7a3a20'); R(a, SOL, b - a, 2, '#c06a3a');
  } else if (z.sol === 'glaceLac') {
    R(a, SOL, b - a, H - SOL, '#bfe0f5'); R(a, SOL, b - a, 2, '#ffffff');
    for (let x = Math.floor((camX + a) / 30) * 30; x < camX + b; x += 30) { R(x - camX, SOL + 8, 14, 1, '#ffffff'); R(x - camX + 9, SOL + 20, 8, 1, '#9cc8e6'); }
  } else solAvantNoel.call(this, z, a, b, camX, H, t);
};

/* ---------------- décors ---------------- */
Object.assign(PB.decors, {
  facadeNoel(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    for (const dx of [-40, 260]) {                                    /* sucres d'orge géants */
      for (let y = sol - 110; y < sol; y += 6) R(x + dx, y, 8, 6, (y / 6) % 2 ? '#ffffff' : '#e8232b');
      c.strokeStyle = '#e8232b'; c.lineWidth = 8; c.beginPath(); c.arc(x + dx + (dx < 0 ? 12 : -4), sol - 110, 12, Math.PI, 0, dx > 0); c.stroke();
    }
    R(x - 20, sol - 104, 268, 30, '#c8102e'); R(x - 20, sol - 104, 268, 3, '#ffd23f'); R(x - 20, sol - 77, 268, 3, '#ffd23f');
    R(x - 20, sol - 108, 268, 5, '#ffffff');
    this.texte('VILLAGE DE NOEL', x + 114, sol - 89, 10, '#ffffff');
    for (let k = 0; k < 12; k++) R(x - 14 + k * 22, sol - 72, 4, 4, ['#ffd23f', '#3fae5a', '#2f8fd8'][(k + Math.floor(t * 3)) % 3]);
    this.sapin(x + 114, sol, 2.2, '#2f7a4a');
    for (let k = 0; k < 7; k++) R(x + 104 + (k * 13) % 22, sol - 18 - k * 7, 3, 3, ['#e8232b', '#ffd23f', '#2f8fd8'][k % 3]);
    R(x + 111, sol - 76, 6, 6, '#ffd23f');
  },
  chaletMarche(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    for (let k = 0; k < 2; k++) {
      const cx = x + k * 90;
      R(cx, sol - 50, 70, 50, '#8a5a34'); for (let y = sol - 46; y < sol; y += 5) R(cx, y, 70, 1, '#74482a');
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(cx - 8, sol - 50); c.lineTo(cx + 35, sol - 72); c.lineTo(cx + 78, sol - 50); c.fill();
      R(cx + 8, sol - 40, 54, 22, '#3a2412'); R(cx + 10, sol - 38, 50, 18, '#ffd27a');
      for (let j = 0; j < 5; j++) R(cx + 12 + j * 10, sol - 30, 6, 6, ['#e8232b', '#c08a2e', '#ffffff', '#3fae5a', '#ffd23f'][(j + k) % 5]);
      R(cx + 8, sol - 20, 54, 4, '#c8102e');
      this.texte(k ? 'CHOCOLAT' : 'PAIN EPICE', cx + 35, sol - 56, 5, '#c8102e');
    }
  },
  sapinGeant(x, sol, t) {
    this.sapin(x, sol, 4, '#2a6e42');
    const R = this.R.bind(this);
    for (let k = 0; k < 18; k++) R(x - 30 + (k * 23) % 60, sol - 30 - (k * 37) % 80, 3, 3, Math.sin(t * 4 + k) > 0 ? ['#ffd23f', '#e8232b', '#5aa9ff'][k % 3] : '#ffffff');
    R(x - 4, sol - 140, 8, 8, '#ffd23f'); R(x - 1, sol - 144, 2, 14, '#ffd23f'); R(x - 7, sol - 137, 14, 2, '#ffd23f');
  },
  boiteLettres(x, sol, t) {
    const R = this.R.bind(this);
    R(x - 1, sol - 30, 3, 30, '#5b5f68'); R(x - 10, sol - 46, 22, 18, '#c8102e'); R(x - 10, sol - 48, 22, 3, '#ffffff');
    R(x - 6, sol - 40, 14, 2, '#3a2440'); this.texte('LETTRES', x + 1, sol - 54, 5, '#ffffff');
  },
  bonhommeNeige(x, sol, t) {
    const c = this.c, R = this.R.bind(this);
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x, sol - 10, 11, 0, Math.PI * 2); c.arc(x, sol - 28, 8, 0, Math.PI * 2); c.fill();
    R(x - 2, sol - 31, 2, 2, '#1d1f26'); R(x + 2, sol - 31, 2, 2, '#1d1f26'); R(x + 3, sol - 28, 5, 2, '#ff7a1a');
    R(x - 7, sol - 38, 14, 3, '#1d1f26'); R(x - 4, sol - 46, 8, 8, '#1d1f26'); R(x - 8, sol - 21, 16, 3, '#c8102e');
  },
  atelierJouets(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 26, 120, 26, '#7a3b22'); R(x, sol - 28, 120, 3, '#5a2a16');            /* tapis roulant */
    for (let k = 0; k < 6; k++) { const bx = x + ((k * 22 + t * 18) % 110); R(bx, sol - 38, 10, 10, ['#e8232b', '#2f8fd8', '#ffd23f', '#3fae5a'][k % 4]); R(bx + 4, sol - 38, 2, 10, '#ffffff'); }
    this.texte('ATELIER DES JOUETS', x + 60, sol - 60, 6, '#ffd23f');
  },
  cabaneSki(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x, sol - 44, 60, 44, '#8a5a34'); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - 6, sol - 44); c.lineTo(x + 30, sol - 64); c.lineTo(x + 66, sol - 44); c.fill();
    R(x + 20, sol - 26, 20, 26, '#5a3a1e'); this.texte('LOCATION SNOWBOARD', x + 30, sol - 72, 5, '#c8102e');
    for (let k = 0; k < 3; k++) R(x + 66 + k * 6, sol - 30, 4, 30, ['#e8232b', '#2f8fd8', '#ffd23f'][k]);
  },
  etableRennes(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x, sol - 60, 130, 60, '#7a3b22'); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - 8, sol - 60); c.lineTo(x + 65, sol - 86); c.lineTo(x + 138, sol - 60); c.fill();
    R(x + 10, sol - 40, 110, 40, '#3a2412');
    for (let k = 0; k < 3; k++) {                                    /* têtes de rennes */
      const rx = x + 25 + k * 38;
      R(rx - 5, sol - 32, 10, 10, '#a8703c'); R(rx - 3, sol - 24, 6, 6, '#a8703c'); R(rx - 1, sol - 20, 3, 3, k === 1 ? '#e8232b' : '#3a2412');
      R(rx - 3, sol - 30, 1, 1, '#1d1f26'); R(rx + 2, sol - 30, 1, 1, '#1d1f26');
      R(rx - 8, sol - 40, 2, 8, '#d9b27a'); R(rx + 6, sol - 40, 2, 8, '#d9b27a'); R(rx - 10, sol - 40, 4, 2, '#d9b27a'); R(rx + 6, sol - 40, 4, 2, '#d9b27a');
    }
    this.texte('LES RENNES', x + 65, sol - 50, 6, '#ffd23f');
  },
  traineau(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 22, 60, 16, '#c8102e'); R(x + 46, sol - 34, 14, 14, '#c8102e'); R(x, sol - 22, 60, 2, '#ffd23f');
    R(x - 4, sol - 4, 70, 2, '#ffd23f'); R(x + 64, sol - 8, 2, 6, '#ffd23f');
    const cols = ['#3fae5a', '#2f8fd8', '#ffd23f', '#ff7fbf'];
    for (let k = 0; k < 4; k++) { R(x + 4 + k * 10, sol - 34 + (k % 2) * 4, 10, 12 - (k % 2) * 4, cols[k]); R(x + 8 + k * 10, sol - 34 + (k % 2) * 4, 2, 12 - (k % 2) * 4, '#ffffff'); }
  },
  maisonPereNoel(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x - 70, sol - 90, 140, 90, '#c8102e'); for (let y = sol - 86; y < sol; y += 8) R(x - 70, y, 140, 1, '#a00d24');
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - 82, sol - 90); c.lineTo(x, sol - 130); c.lineTo(x + 82, sol - 90); c.fill();
    R(x + 30, sol - 132, 14, 30, '#8a5a34'); R(x + 28, sol - 134, 18, 4, '#ffffff');
    for (let k = 0; k < 4; k++) R(x + 34 + Math.sin(t * 2 + k) * 3, sol - 142 - k * 8 - (t * 10) % 8, 4, 4, 'rgba(230,230,240,0.7)');
    R(x - 14, sol - 40, 28, 40, '#6b3a1e'); R(x + 8, sol - 22, 3, 3, '#ffd23f');
    R(x - 56, sol - 70, 26, 22, '#ffd27a'); R(x + 30, sol - 70, 26, 22, '#ffd27a'); R(x - 44, sol - 70, 2, 22, '#c8102e'); R(x + 42, sol - 70, 2, 22, '#c8102e');
    this.texte('PERE NOEL', x, sol - 104, 7, '#c8102e');
    for (let k = 0; k < 14; k++) R(x - 80 + k * 12, sol - 92, 4, 4, ['#ffd23f', '#3fae5a', '#5aa9ff'][(k + Math.floor(t * 3)) % 3]);
  }
});

/* ---------------- plateformes ---------------- */
const plateformeAvantNoel = PB.decors.plateforme;
PB.decors.plateforme = function (c, p, camX, t) {
  this.c = c;
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL, x = p.x - camX, y = p.yAct !== undefined ? p.yAct : p.y, w = p.w;
  if (p.type === 'tremplin') {                     /* bosse de neige : on décolle au bout ! */
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x, SOL); c.lineTo(x + w, y); c.lineTo(x + w + 4, y); c.lineTo(x + w + 4, SOL); c.fill();
    c.fillStyle = '#d6e6f5'; c.beginPath(); c.moveTo(x + 10, SOL); c.lineTo(x + w, y + 6); c.lineTo(x + w + 4, y + 6); c.lineTo(x + w + 4, SOL); c.fill();
    R(x + w - 2, y - 8, 2, 8, '#e8232b'); R(x + w, y - 8, 5, 3, '#ffd23f');
    return;
  }
  if (p.type === 'chalet') {                        /* toit de chalet : on saute dessus */
    R(x, y, w, SOL - y, '#8a5a34'); for (let yy = y + 4; yy < SOL; yy += 5) R(x, yy, w, 1, '#74482a');
    R(x - 3, y - 3, w + 6, 5, '#ffffff'); for (let k = 0; k < w; k += 6) R(x + k, y + 2, 2, 3 + (k % 4), '#e8f2fb');
    R(x + w / 2 - 5, y + 10, 10, 10, '#ffd27a');
    return;
  }
  if (p.type === 'cadeaux') {                       /* pile de cadeaux */
    const cols = ['#e8232b', '#2f8fd8', '#3fae5a', '#ffd23f'];
    for (let yy = y, k = 0; yy < SOL; yy += 12, k++) {
      R(x + (k % 2) * 2, yy, w - 2, 12, cols[k % 4]); R(x + w / 2 - 1, yy, 3, 12, '#ffffff'); R(x + (k % 2) * 2, yy + 5, w - 2, 2, '#ffffff');
    }
    R(x + w / 2 - 4, y - 3, 3, 3, '#ffffff'); R(x + w / 2 + 2, y - 3, 3, 3, '#ffffff');
    return;
  }
  if (p.type === 'etabli') {
    R(x, y, w, 4, '#c08a5a'); R(x + 2, y + 4, 3, SOL - y - 4, '#8a5a34'); R(x + w - 5, y + 4, 3, SOL - y - 4, '#8a5a34');
    R(x + 6, y - 6, 8, 6, '#e8232b'); R(x + w - 16, y - 4, 10, 4, '#5b5f68');
    return;
  }
  if (p.type === 'congere') {                       /* gros tas de neige */
    c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(x + w / 2, SOL, w / 2 + 4, SOL - y, 0, Math.PI, 0); c.fill();
    c.fillStyle = '#dbe8f5'; c.beginPath(); c.ellipse(x + w / 2 + 4, SOL, w / 2 - 2, (SOL - y) * 0.6, 0, Math.PI, 0); c.fill();
    return;
  }
  plateformeAvantNoel.call(this, c, p, camX, t);
};

/* le tremplin est une pente qui monte ; au bout, on s'envole ! */
const penteAvantNoel = PB.jeu.pente;
PB.jeu.pente = function (pl, x) {
  if (pl.type !== 'tremplin') return penteAvantNoel.call(this, pl, x);
  if (x === undefined) return true;
  return PB.CONFIG.SOL - (PB.CONFIG.SOL - pl.y) * (x - pl.x) / pl.w;
};
const apresAvantNoel = PB.jeu.apresPhysique;
PB.jeu.apresPhysique = function (P, dt) {
  const p = P.p, pl = p.sur;
  if (pl && pl.type === 'tremplin' && p.auSol && p.x >= pl.x + pl.w - 3) {
    p.vy = -(P.snowboard ? 330 : 220); p.auSol = false; p.sur = null; p.coupe = true;
    PB.audio.jouer('boing');
    P.textes.push({ x: p.x, y: p.y - 40, txt: P.snowboard ? 'WOUHOU !' : 'HOP', vie: 0.8, col: '#ffffff' });
  }
  return apresAvantNoel.call(this, P, dt);
};

/* ---------------- les lutins malveillants ---------------- */
Object.assign(PB.sprites, {
  /* un lutin (x = milieu, pied = bas), regard méchant et sourire en coin */
  lutin(c, x, pied, t, pose) {
    this.c = c; const R = this.R.bind(this), b = Math.floor(t * 8) % 2;
    R(x - 4, pied - 4, 3, 4, '#2a6e2a'); R(x + 1, pied - 4, 3, 4, '#2a6e2a');             /* jambes */
    R(x - 5, pied - 1, 4, 1, '#c8102e'); R(x + 1, pied - 1, 4, 1, '#c8102e');
    R(x - 5, pied - 11, 10, 7, '#3fae5a'); R(x - 5, pied - 6, 10, 1, '#1d1f26'); R(x - 1, pied - 6, 2, 1, '#ffd23f');
    R(x - 7, pied - 10 + (pose === 'bras' ? -3 : b), 2, 4, '#3fae5a'); R(x + 5, pied - 10 + (pose === 'bras' ? -3 : 0), 2, 4, '#3fae5a');
    R(x - 4, pied - 17, 8, 6, '#f3c9a0');                                                  /* tête */
    R(x - 6, pied - 15, 2, 2, '#f3c9a0'); R(x + 4, pied - 15, 2, 2, '#f3c9a0'); R(x - 7, pied - 16, 1, 1, '#f3c9a0'); R(x + 6, pied - 16, 1, 1, '#f3c9a0');   /* oreilles pointues */
    R(x - 3, pied - 16, 2, 1, '#1d1f26'); R(x + 1, pied - 16, 2, 1, '#1d1f26');            /* sourcils froncés */
    R(x - 3, pied - 15, 1, 1, '#c8102e'); R(x + 2, pied - 15, 1, 1, '#c8102e');            /* yeux rouges */
    R(x - 2, pied - 13, 4, 1, '#1d1f26'); R(x + 2, pied - 14, 1, 1, '#1d1f26');            /* sourire en coin */
    R(x - 5, pied - 19, 10, 3, '#c8102e'); R(x - 3, pied - 21, 6, 2, '#c8102e'); R(x - 1 + b, pied - 23, 4, 2, '#c8102e');   /* bonnet */
    R(x + 3 + b, pied - 24, 2, 2, '#ffd23f'); R(x - 5, pied - 18, 10, 1, '#ffffff');
  },
  lutinSac(c, x, sol, t) {
    const saut = Math.abs(Math.sin(t * 5)) * 2;
    this.c = c; this.R(x + 4, sol - 10 - saut, 8, 9, '#a8703c'); this.R(x + 6, sol - 12 - saut, 4, 2, '#7a4c24');
    this.lutin(c, x - 1, sol - saut, t, 'bras');
  },
  lutinRessort(c, x, sol, cy, t) {
    this.c = c; const R = this.R.bind(this);
    for (let y = cy + 8; y < sol; y += 2) R(x - 2 + ((y / 2) % 2), y, 4, 1, '#9aa3ad');
    this.lutin(c, x, cy + 8, t, 'bras');
  },
  lutinTraineau(c, x, cy, t) {
    this.c = c; const R = this.R.bind(this);
    R(x - 9, cy + 2, 18, 5, '#c8102e'); R(x - 11, cy + 7, 22, 1, '#ffd23f'); R(x + 9, cy + 4, 2, 3, '#ffd23f');
    for (let k = 0; k < 3; k++) R(x - 14 - k * 4, cy + 4 + Math.sin(t * 10 + k) * 1, 2, 1, '#ffe066');
    this.lutin(c, x, cy + 4, t, 'bras');
  },
  glacon(c, x, bas, t) {
    this.c = c; const R = this.R.bind(this);
    for (let k = 0; k < 12; k += 2) R(x - 3 + k / 4, bas - 14 + k, 6 - k / 2, 2, k % 4 ? '#bfe7ff' : '#e8f7ff');
    R(x - 1, bas - 12, 1, 6, '#ffffff');
  },
  glaconSol(c, x, sol) {
    this.c = c; const R = this.R.bind(this);
    R(x - 6, sol - 2, 12, 2, '#d6ecfa'); R(x - 3, sol - 8, 3, 6, '#bfe7ff'); R(x + 1, sol - 6, 3, 4, '#bfe7ff');
  }
});
PB.jeu.piege_noel = function (c, o, sx, P, tombeY) {
  const S = PB.sprites;
  if (o.t === 'cornet') S.lutinSac(c, sx, o.sol, P.t + o.x);
  else if (o.t === 'ballon') { const cy = this.hautBallon(o, P); S.ombre(c, sx, o.sol, 6 - (o.sol - cy) / 8); S.lutinRessort(c, sx, o.sol, cy, P.t + o.x); }
  else if (o.t === 'ballonVol') S.lutinTraineau(c, sx, o.sol - 24 + Math.sin(P.t * 2 + o.x) * 1.5, P.t + o.x);
  else if (o.t === 'glace') {
    if (o.pose) S.glaconSol(c, sx, o.sol);
    else { S.ombre(c, sx, o.sol, 4); S.glacon(c, sx, tombeY, P.t); }
  }
};

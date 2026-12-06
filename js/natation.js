/* =========================================================
   NIVEAU 3 · NATATION 🏊 : la grande piscine
   On nage dans les bassins sans matériel (niv.piscine).
   Adversaires : canards gonflables géants, ballons de water-polo,
   frites de piscine qui volent (baisse-toi !), bouées qui tombent.
   Mini-jeux : PLONGEON et COURSE DE NAGE
   ========================================================= */
window.PB = window.PB || {};

Object.assign(PB.decors, {
  /* grande halle vitrée : baies, drapeaux des couloirs, gradins */
  motif_piscine(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    R(a, 0, b - a, SOL - 26, '#e8f4fb');
    for (let x = Math.floor((camX * 0.8 + a) / 40) * 40; x - camX * 0.8 < b; x += 40) {     /* baies vitrées */
      const sx = x - camX * 0.8;
      R(sx, 14, 36, 54, '#9fd8f5'); R(sx + 4, 18, 6, 46, 'rgba(255,255,255,0.5)'); R(sx + 36, 14, 4, 54, '#c9d3df');
    }
    R(a, 68, b - a, 4, '#c9d3df');
    for (let y = 76; y < SOL - 30; y += 7) {                                                  /* gradins */
      R(a, y, b - a, 7, (y / 7) % 2 ? '#2f6fd8' : '#3a7fe0');
      for (let x = Math.floor((camX * 0.85 + a) / 9) * 9; x - camX * 0.85 < b; x += 9) if ((x * 3 + y) % 5 < 2) R(x - camX * 0.85, y + 1, 3, 4, ['#ffd23f', '#ff4d9d', '#ffffff', '#2fae5a'][(x + y) % 4]);
    }
    for (let x = Math.floor((camX + a) / 12) * 12; x < camX + b; x += 12) {                    /* fanions au-dessus des bassins */
      R(x - camX, 8, 12, 1, '#5b5f68');
      c.fillStyle = ['#e8232b', '#ffffff', '#2f6fd8'][(x / 12) % 3 | 0]; c.beginPath(); c.moveTo(x - camX, 9); c.lineTo(x - camX + 8, 9); c.lineTo(x - camX + 4, 14 + Math.sin(t * 3 + x)); c.fill();
    }
    c.restore();
  },
  /* le hall et les vestiaires : carrelage et casiers */
  motif_hallPiscine(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    for (let x = Math.floor((camX + a) / 8) * 8; x < camX + b; x += 8) for (let y = 0; y < SOL - 26; y += 8) R(x - camX, y, 7, 7, ((x + y) / 8) % 5 === 0 ? '#5aa9ff' : '#e8f4fb');
    for (let x = Math.floor((camX * 0.9 + a) / 110) * 110; x - camX * 0.9 < b; x += 110) {
      const sx = x - camX * 0.9;
      for (let i = 0; i < 5; i++) { R(sx + i * 12, 40, 11, 70, ['#ff4d9d', '#ffd23f', '#2fae5a', '#ff7a1a', '#9b6bff'][i]); R(sx + i * 12 + 8, 70, 2, 3, '#ffffff'); }
      R(sx + 70, 50, 26, 18, '#ffffff'); R(sx + 74, 56, 18, 2, '#2f6fd8'); R(sx + 74, 60, 12, 2, '#2f6fd8');   /* affiche factice */
    }
    c.restore();
  },
  dehorsPiscine(c, camX, W, H, t, fin) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    this.cielStade(c, 0, W, camX, t);
    for (let i = 0; i < 12; i++) { const x = i * 60 - (camX * 0.5) % 60; R(x + 10, SOL - 50, 4, 50, '#8a5a34'); R(x, SOL - 62, 24, 6, '#3fae5a'); R(x + 4, SOL - 68, 16, 6, '#4fc46a'); }   /* palmiers */
    R(0, SOL, fin, H - SOL, '#e6dccb');
    for (let x = -(camX % 10); x < fin; x += 10) R(x, SOL + 3 + (x * 7 + camX * 7) % 20, 6, 2, '#d6cbb6');
    R(0, SOL, fin, 2, '#c9bca4');
  },
  /* la façade : grand bâtiment vitré avec une vague dessinée */
  facadePiscine(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x - 70, sol - 100, 400, 100, '#ffffff'); R(x - 70, sol - 104, 400, 4, '#2f6fd8');
    for (let k = 0; k < 13; k++) R(x - 64 + k * 30, sol - 92, 24, 40, '#9fd8f5');
    c.fillStyle = '#2f8fd8';                                                        /* la vague */
    c.beginPath(); c.moveTo(x + 60, sol - 50);
    for (let k = 0; k <= 140; k += 10) c.lineTo(x + 60 + k, sol - 50 - Math.abs(Math.sin(k / 20 + t)) * 10);
    c.lineTo(x + 200, sol - 40); c.lineTo(x + 60, sol - 40); c.fill();
    R(x + 90, sol - 38, 80, 38, '#1d2433'); R(x + 92, sol - 36, 36, 36, '#5aa9ff'); R(x + 132, sol - 36, 36, 36, '#5aa9ff');
    R(x + 60, sol - 128, 140, 22, '#2f6fd8'); this.texte('PISCINE', x + 130, sol - 117, 8, '#ffffff');
    for (let k = 0; k < 3; k++) { R(x + 240 + k * 26, sol - 14, 20, 4, '#ff7a1a'); R(x + 240 + k * 26, sol - 10, 2, 10, '#8a9099'); }   /* transats */
  },
  /* décors posés */
  toboggan(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x, sol - 100, 6, 100, '#d6dde6'); R(x + 30, sol - 100, 6, 100, '#d6dde6'); R(x - 4, sol - 104, 44, 6, '#ffd23f');
    c.strokeStyle = '#ff4d9d'; c.lineWidth = 8;
    c.beginPath(); c.moveTo(x + 18, sol - 100); c.bezierCurveTo(x + 120, sol - 90, x + 10, sol - 40, x + 120, sol - 10); c.stroke();
    c.strokeStyle = '#ffb3d1'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x + 18, sol - 102); c.bezierCurveTo(x + 120, sol - 92, x + 10, sol - 42, x + 120, sol - 12); c.stroke();
    for (let k = 0; k < 4; k++) R(x + 110 + ((t * 40 + k * 9) % 30), sol - 14 - (k % 2) * 3, 2, 2, '#bfe7ff');
  },
  coinBouees(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    for (let k = 0; k < 3; k++) {
      c.strokeStyle = ['#ff7a1a', '#ff4d9d', '#ffd23f'][k]; c.lineWidth = 4;
      c.beginPath(); c.arc(x + k * 20, sol - 9 - k * 7, 7, 0, Math.PI * 2); c.stroke();
    }
    R(x + 60, sol - 30, 3, 30, '#8a9099'); R(x + 50, sol - 34, 24, 6, '#e8232b'); R(x + 58, sol - 33, 8, 4, '#ffffff');   /* bouée de sauvetage au poteau */
  },
  couleursNatation: { carrelage: '#e8f4fb' }
});

const couleurSolAvantNatation = PB.decors.couleurSol, solAvantNatation = PB.decors.sol;
PB.decors.couleurSol = function (z) { return this.couleursNatation[z.sol] || couleurSolAvantNatation.call(this, z); };
PB.decors.sol = function (z, a, b, camX, H, t) {
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
  if (z.sol !== 'carrelage') return solAvantNatation.call(this, z, a, b, camX, H, t);
  for (let x = Math.floor((camX + a) / 10) * 10; x < camX + b; x += 10) for (let y = SOL; y < H; y += 10) R(x - camX, y, 9, 9, ((x + y) / 10) % 2 ? '#e8f4fb' : '#d6ecf8');
  R(a, SOL, b - a, 2, '#5aa9ff');
};

const plateformeAvantNatation = PB.decors.plateforme;
PB.decors.plateforme = function (c, p, camX, t) {
  this.c = c;
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL, x = p.x - camX, y = p.yAct !== undefined ? p.yAct : p.y, w = p.w;
  if (p.type === 'plot') {                           /* plot de départ */
    R(x, y, w, 4, '#ffffff'); R(x + 1, y + 4, w - 2, 3, '#2f6fd8'); R(x + w / 2 - 2, y + 7, 4, SOL - y - 7, '#8a9099');
    this.texte(String((Math.floor(p.x / 37) % 8) + 1), x + w / 2, y + 6, 3, '#ffffff');
  } else if (p.type === 'transat') {
    R(x, y, w, 3, '#ff7a1a'); for (let k = 2; k < w; k += 6) R(x + k, y, 3, 3, '#ffffff'); R(x + 2, y + 3, 2, SOL - y - 3, '#8a9099'); R(x + w - 4, y + 3, 2, SOL - y - 3, '#8a9099');
  } else if (p.type === 'tremplinPiscine') {         /* grand plongeoir (tour) */
    R(x, y, w, 4, '#2f6fd8'); R(x, y + 4, 8, SOL - y - 4, '#c9cdd2'); for (let k = y + 8; k < SOL; k += 8) R(x + 8, k, 6, 1, '#8a9099');
  } else plateformeAvantNatation.call(this, c, p, camX, t);
};

/* ---------------- les adversaires de la piscine ---------------- */
Object.assign(PB.sprites, {
  canardGonflable(c, x, pied, t) {
    this.c = c; const R = this.R.bind(this), b = Math.round(Math.sin(t * 3) * 1);
    R(x - 9, pied - 9 + b, 18, 9, '#ffd23f'); R(x - 10, pied - 7 + b, 2, 5, '#e0b520');
    R(x - 8, pied - 18 + b, 9, 9, '#ffd23f'); R(x - 12, pied - 14 + b, 5, 3, '#ff7a1a');
    R(x - 6, pied - 16 + b, 2, 2, '#1d1f26'); R(x - 7, pied - 17 + b, 4, 1, '#1d1f26');   /* œil méchant */
    R(x + 2, pied - 12 + b, 6, 2, '#fff3a0');
  },
  waterPolo(c, x, cy, r) {
    c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(x, cy, r, 0, Math.PI * 2); c.fill();
    this.c = c; this.R(x - r, cy - 1, r * 2, 2, '#2f6fd8'); this.R(x - 1, cy - r, 2, r * 2, '#2f6fd8');
  },
  frite(c, x, cy, t) {
    c.save(); c.translate(x, cy); c.rotate(Math.sin(t * 4) * 0.15);
    c.fillStyle = '#ff4d9d'; c.fillRect(-14, -2, 28, 5); c.fillStyle = '#ff9ad5'; c.fillRect(-14, -2, 28, 1);
    c.fillStyle = '#c2185b'; c.fillRect(-14, -2, 2, 5); c.fillRect(12, -2, 2, 5);
    c.restore();
  },
  bouee(c, x, y, pose) {
    c.strokeStyle = '#ff7a1a'; c.lineWidth = 3;
    c.beginPath(); if (pose) c.ellipse(x, y - 2, 7, 2.5, 0, 0, Math.PI * 2); else c.arc(x, y - 6, 5, 0, Math.PI * 2); c.stroke();
    if (!pose) { this.c = c; this.R(x - 6, y - 7, 3, 2, '#ffffff'); this.R(x + 3, y - 7, 3, 2, '#ffffff'); }
  }
});
PB.jeu.piege_natation = function (c, o, sx, P, tombeY) {
  const S = PB.sprites;
  if (o.t === 'cornet') S.canardGonflable(c, sx, o.sol, P.t + o.x);
  else if (o.t === 'ballon') { const cy = this.hautBallon(o, P); S.ombre(c, sx, o.sol, 6 - (o.sol - cy) / 8); S.waterPolo(c, sx, cy, 6); }
  else if (o.t === 'ballonVol') S.frite(c, sx, o.sol - 20 + Math.sin(P.t * 2 + o.x) * 1.5, P.t + o.x);
  else if (o.t === 'glace') {
    if (o.pose) S.bouee(c, sx, o.sol, true);
    else { S.ombre(c, sx, o.sol, 4); S.bouee(c, sx, tombeY, false); }
  }
};

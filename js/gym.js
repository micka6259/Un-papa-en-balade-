/* =========================================================
   NIVEAU 3 · GYMNASTIQUE 🤸 : le grand gymnase
   Trampolines, poutres, chevaux d'arçons et barres.
   Adversaires : cerceaux qui roulent, gros ballons de gym,
   rubans qui volent (baisse-toi !), massues qui tombent.
   Mini-jeux : la POUTRE et l'ENCHAÎNEMENT AU SOL
   ========================================================= */
window.PB = window.PB || {};

Object.assign(PB.decors, {
  /* le gymnase : grandes fenêtres, espaliers, banderoles */
  motif_gymnase(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    R(a, 0, b - a, SOL - 26, '#f3e2c4');
    for (let x = Math.floor((camX * 0.85 + a) / 70) * 70; x - camX * 0.85 < b; x += 70) {   /* fenêtres hautes */
      const sx = x - camX * 0.85;
      R(sx + 8, 8, 50, 22, '#9fd8f5'); R(sx + 8, 18, 50, 2, '#c9d3df'); R(sx + 32, 8, 2, 22, '#c9d3df');
    }
    for (let x = Math.floor((camX * 0.9 + a) / 160) * 160; x - camX * 0.9 < b; x += 160) {  /* espaliers */
      const sx = x - camX * 0.9;
      R(sx, 40, 3, SOL - 66, '#c98d4e'); R(sx + 40, 40, 3, SOL - 66, '#c98d4e');
      for (let y = 44; y < SOL - 28; y += 7) R(sx, y, 43, 2, '#e0aa6a');
      const col = ['#ff4d9d', '#2f6fd8', '#2fae5a'][(x / 160) % 3 | 0];               /* banderole factice */
      R(sx + 60, 40, 80, 14, col); this.factice('ABCDEF GHIJ', sx + 100, 47, 4, '#ffffff');
    }
    c.restore();
  },
  dehorsGymnase(c, camX, W, H, t, fin) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    this.cielStade(c, 0, W, camX, t);
    for (let i = 0; i < 12; i++) { const x = i * 60 - (camX * 0.5) % 60; R(x, SOL - 36, 22, 36, '#6fae6a'); R(x + 4, SOL - 44, 14, 8, '#7dbd77'); }
    R(0, SOL, fin, H - SOL, '#9aa0aa'); for (let x = -(camX % 20); x < fin; x += 20) R(x, SOL, 1, H - SOL, '#8a9099'); R(0, SOL, fin, 2, '#c9cdd2');
  },
  facadeGymnase(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x - 60, sol - 90, 380, 90, '#e8a04a'); R(x - 60, sol - 90, 380, 6, '#c9802a');
    c.fillStyle = '#5b6270'; c.beginPath(); c.moveTo(x - 70, sol - 90); c.quadraticCurveTo(x + 130, sol - 150, x + 330, sol - 90); c.fill();   /* toit arrondi */
    for (let k = 0; k < 12; k++) R(x - 52 + k * 31, sol - 78, 22, 26, '#9fd8f5');
    R(x + 100, sol - 40, 60, 40, '#1d2433'); R(x + 102, sol - 38, 27, 38, '#5aa9ff'); R(x + 131, sol - 38, 27, 38, '#5aa9ff');
    R(x + 70, sol - 120, 120, 20, '#2f6fd8'); this.texte('GYMNASE', x + 130, sol - 110, 8, '#ffffff');
    for (let k = 0; k < 3; k++) PB.sprites.etoile(c, x + 240 + k * 22, sol - 60 - (k % 2) * 6, ['#ffd23f', '#ff4d9d', '#ffffff'][k]);   /* étoiles sur le mur */
  },
  /* décors posés */
  anneaux(x, sol, t) {
    const R = this.R.bind(this), c = this.c, b = Math.sin(t * 2) * 3;
    R(x, 10, 60, 3, '#5b5f68');
    for (const k of [10, 46]) {
      c.strokeStyle = '#c9cdd2'; c.lineWidth = 1; c.beginPath(); c.moveTo(x + k, 13); c.lineTo(x + k + b, sol - 70); c.stroke();
      c.strokeStyle = '#c98d4e'; c.lineWidth = 2; c.beginPath(); c.arc(x + k + b, sol - 66, 4, 0, Math.PI * 2); c.stroke();
    }
  },
  cordeGym(x, sol, t) {
    const R = this.R.bind(this), b = Math.round(Math.sin(t * 1.5) * 2);
    R(x, 0, 3, 8, '#5b5f68');
    for (let y = 8; y < sol - 30; y += 3) R(x + Math.round(b * (y / sol)), y, 3, 3, (y / 3) % 2 ? '#d9b077' : '#c99a5e');
  },
  juges(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 16, 70, 16, '#ffffff'); R(x, sol - 16, 70, 2, '#2f6fd8');
    for (let k = 0; k < 3; k++) {
      R(x + 8 + k * 22, sol - 28, 8, 10, ['#1d1f26', '#5b5f68', '#2f6fd8'][k]); R(x + 9 + k * 22, sol - 34, 6, 6, '#e8b48c');
      if (Math.sin(t * 2 + k) > 0.5) { R(x + 14 + k * 22, sol - 44, 10, 8, '#ffffff'); this.texte(String(8 + k % 2), x + 19 + k * 22, sol - 40, 4, '#e8232b'); }
    }
  },
  couleursGym: { parquetGym: '#e0aa6a', praticable: '#2f6fd8' }
});

const couleurSolAvantGym = PB.decors.couleurSol, solAvantGym = PB.decors.sol;
PB.decors.couleurSol = function (z) { return this.couleursGym[z.sol] || couleurSolAvantGym.call(this, z); };
PB.decors.sol = function (z, a, b, camX, H, t) {
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
  if (z.sol === 'parquetGym') {
    R(a, SOL, b - a, H - SOL, '#e0aa6a');
    for (let x = Math.floor((camX + a) / 18) * 18; x < camX + b; x += 18) R(x - camX, SOL, 1, H - SOL, '#c98d4e');
    R(a, SOL + 8, b - a, 1, '#2fae5a'); R(a, SOL + 16, b - a, 1, '#e8232b');
  } else if (z.sol === 'praticable') {
    R(a, SOL, b - a, H - SOL, '#2f6fd8'); R(a, SOL, b - a, 2, '#5aa9ff');
    for (let x = Math.floor((camX + a) / 40) * 40; x < camX + b; x += 40) R(x - camX, SOL + 2, 1, H - SOL, '#2a62c4');
  } else solAvantGym.call(this, z, a, b, camX, H, t);
};

const plateformeAvantGym = PB.decors.plateforme;
PB.decors.plateforme = function (c, p, camX, t) {
  this.c = c;
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL, x = p.x - camX, y = p.yAct !== undefined ? p.yAct : p.y, w = p.w;
  if (p.type === 'poutre') {
    R(x, y, w, 4, '#d9b077'); R(x, y + 4, w, 1, '#a8703c'); R(x + 6, y + 5, 3, SOL - y - 5, '#8a9099'); R(x + w - 9, y + 5, 3, SOL - y - 5, '#8a9099');
    R(x + 2, SOL - 2, 12, 2, '#5b5f68'); R(x + w - 14, SOL - 2, 12, 2, '#5b5f68');
  } else if (p.type === 'cheval') {
    R(x, y, w, 8, '#8a5a34'); R(x + 2, y, w - 4, 2, '#a8703c');
    R(x + 8, y - 3, 3, 3, '#5b5f68'); R(x + w - 11, y - 3, 3, 3, '#5b5f68');                  /* les arçons */
    R(x + 5, y + 8, 3, SOL - y - 8, '#8a9099'); R(x + w - 8, y + 8, 3, SOL - y - 8, '#8a9099');
  } else if (p.type === 'tapis') {
    for (let k = 0; y + k < SOL; k += 6) R(x, y + k, w, 6, (k / 6) % 2 ? '#2fae5a' : '#3fc46a');
    R(x, y, w, 1, '#7bd389');
  } else if (p.type === 'barres') {
    R(x, y, w, 2, '#e8e2d8'); R(x + 2, y + 2, 2, SOL - y - 2, '#e8232b'); R(x + w - 4, y + 2, 2, SOL - y - 2, '#e8232b');
    R(x + 10, y + 20, w - 4, 2, '#e8e2d8'); R(x + w + 4, y + 22, 2, SOL - y - 22, '#e8232b');
  } else plateformeAvantGym.call(this, c, p, camX, t);
};

/* ---------------- les adversaires du gymnase ---------------- */
Object.assign(PB.sprites, {
  cerceau(c, x, pied, t) {
    c.strokeStyle = '#ff4d9d'; c.lineWidth = 2;
    c.beginPath(); c.arc(x, pied - 8, 7, 0, Math.PI * 2); c.stroke();
    const a = t * 8; this.c = c;
    this.R(x + Math.cos(a) * 7 - 1, pied - 8 + Math.sin(a) * 7 - 1, 3, 3, '#ffd23f');
    this.R(x - 3, pied - 11, 1, 1, '#1d1f26'); this.R(x + 2, pied - 11, 1, 1, '#1d1f26'); this.R(x - 3, pied - 12, 2, 1, '#1d1f26');  /* petit air méchant */
  },
  ballonGym(c, x, cy, r) {
    c.fillStyle = '#9b6bff'; c.beginPath(); c.arc(x, cy, r, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.4)'; c.beginPath(); c.arc(x - r / 3, cy - r / 3, r / 3, 0, Math.PI * 2); c.fill();
  },
  ruban(c, x, cy, t) {
    this.c = c; const R = this.R.bind(this);
    R(x - 1, cy - 1, 8, 2, '#c98d4e');
    for (let k = 0; k < 14; k++) R(x + 8 + k * 2, cy + Math.round(Math.sin(t * 8 + k * 0.6) * 4), 2, 2, k % 2 ? '#ff4d9d' : '#ff7fbf');
  },
  massue(c, x, y, pose, age) {
    c.save(); c.translate(x, y - 6); c.rotate(pose ? Math.PI / 2 : (age || 0) * 8);
    c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(0, 2, 3, 5, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#2f6fd8'; c.fillRect(-1, -6, 2, 6); c.fillStyle = '#e8232b'; c.fillRect(-2, -7, 4, 2);
    c.restore();
  }
});
PB.jeu.piege_gym = function (c, o, sx, P, tombeY) {
  const S = PB.sprites;
  if (o.t === 'cornet') S.cerceau(c, sx, o.sol, P.t + o.x);
  else if (o.t === 'ballon') { const cy = this.hautBallon(o, P); S.ombre(c, sx, o.sol, 6 - (o.sol - cy) / 8); S.ballonGym(c, sx, cy, 7); }
  else if (o.t === 'ballonVol') S.ruban(c, sx - 10, o.sol - 20 + Math.sin(P.t * 2 + o.x) * 1.5, P.t + o.x);
  else if (o.t === 'glace') {
    if (o.pose) S.massue(c, sx, o.sol, true);
    else { S.ombre(c, sx, o.sol, 4); S.massue(c, sx, tombeY, false, P.t); }
  }
};

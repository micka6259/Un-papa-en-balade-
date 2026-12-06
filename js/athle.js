/* =========================================================
   NIVEAU 3 · ATHLÉTISME 🏃 : la grande piste rouge
   Adversaires : haies à sauter, poids qui roulent,
   javelots qui volent (baisse-toi !), disques qui tombent.
   Mini-jeux : COURSE, LANCER DU JAVELOT, SAUT EN LONGUEUR
   ========================================================= */
window.PB = window.PB || {};

Object.assign(PB.decors, {
  /* le stade d'athlétisme : tribune, tableau d'affichage, pelouse au loin */
  motif_stadeAthle(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    this.cielStade(c, a, b, camX, t);
    this.foule(c, a, b, camX, t, 44, SOL - 50, 0.45);
    R(a, SOL - 50, b - a, 24, '#5fae4e');                                  /* la pelouse du milieu */
    for (let x = Math.floor((camX * 0.7 + a) / 300) * 300; x - camX * 0.7 < b + 60; x += 300) {   /* tableau d'affichage */
      const sx = x - camX * 0.7;
      R(sx, 8, 70, 30, '#1d1f26'); R(sx + 2, 10, 66, 26, '#2b2e35');
      this.texte('00:' + String(Math.floor(t * 7 + x) % 60).padStart(2, '0'), sx + 35, 18, 6, '#ffb000');
      this.factice('ABCDE FG', sx + 35, 29, 4, '#7bd389');
      R(sx + 33, 38, 4, 8, '#5b5f68');
    }
    c.restore();
  },
  /* l'entrée de la piste : grande arche, flamme, lauriers */
  facadeAthle(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x - 80, sol - 60, 420, 60, '#d6dde6'); for (let k = 0; k < 14; k++) R(x - 76 + k * 30, sol - 56, 22, 18, '#9fb9d0');
    R(x + 60, sol - 130, 14, 130, '#f2f2f2'); R(x + 186, sol - 130, 14, 130, '#f2f2f2'); R(x + 54, sol - 140, 152, 14, '#f2f2f2');
    R(x + 74, sol - 120, 112, 26, '#e8232b'); this.texte('ATHLETISME', x + 130, sol - 107, 7, '#ffffff');
    for (let k = 0; k < 7; k++) {                                                   /* lauriers */
      R(x + 80 + k * 6, sol - 88 - (k % 2) * 3, 5, 3, '#3f8f3a'); R(x + 140 + k * 6, sol - 88 - (k % 2) * 3, 5, 3, '#3f8f3a');
    }
    R(x + 126, sol - 170, 8, 30, '#8a9099'); R(x + 118, sol - 176, 24, 6, '#c9cdd2');   /* la vasque */
    for (let k = 0; k < 5; k++) {                                                   /* la flamme */
      const h = 8 + Math.abs(Math.sin(t * 9 + k)) * 10;
      R(x + 120 + k * 4, sol - 176 - h, 4, h, k % 2 ? '#ffd23f' : '#ff7a1a');
    }
    for (let k = 0; k < 6; k++) R(x - 60 + k * 70, sol - 6, 40, 6, '#c8553d');        /* bouts de piste */
  },
  /* décors posés */
  haieDecor(x, sol, t) {
    const R = this.R.bind(this);
    for (let k = 0; k < 3; k++) { R(x + k * 26, sol - 22, 18, 4, k % 2 ? '#ffffff' : '#1d1f26'); R(x + k * 26, sol - 18, 2, 18, '#8a9099'); R(x + k * 26 + 16, sol - 18, 2, 18, '#8a9099'); }
  },
  sautoirDecor(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 60, 3, 60, '#d6dde6'); R(x + 60, sol - 60, 3, 60, '#d6dde6');
    for (let k = 0; k < 6; k++) R(x + 1, sol - 56 + k * 9, 2, 1, '#1d1f26');
    R(x, sol - 44, 63, 2, '#ffd23f');                                                /* la barre */
    R(x - 6, sol - 16, 76, 16, '#2f6fd8'); R(x - 6, sol - 16, 76, 2, '#5aa9ff');
  },
  podiumFinal(x, sol, t) {
    const R = this.R.bind(this);
    R(x - 45, sol - 22, 30, 22, '#d6dde6'); this.texte('2', x - 30, sol - 12, 7, '#5b5f68');
    R(x - 15, sol - 34, 30, 34, '#ffd23f'); this.texte('1', x, sol - 22, 8, '#8a6a10');
    R(x + 15, sol - 16, 30, 16, '#d08a4a'); this.texte('3', x + 30, sol - 8, 6, '#6b3a1e');
    this.texte('BRAVO !', x, sol - 70, 10, '#e8232b');
    for (let k = 0; k < 3; k++) PB.sprites.medaille(this.c, x - 30 + k * 30, sol - 46 + Math.round(Math.sin(t * 3 + k) * 2), ['argent', 'or', 'bronze'][k], 5);
  },
  couleursAthle: { piste: '#c8553d', sable: '#ecd08a' }
});

const couleurSolAvantAthle = PB.decors.couleurSol, solAvantAthle = PB.decors.sol;
PB.decors.couleurSol = function (z) { return this.couleursAthle[z.sol] || couleurSolAvantAthle.call(this, z); };
PB.decors.sol = function (z, a, b, camX, H, t) {
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
  if (z.sol === 'piste') {                           /* piste rouge avec les couloirs blancs */
    R(a, SOL, b - a, H - SOL, '#c8553d');
    for (let y = SOL + 7; y < H; y += 8) R(a, y, b - a, 1, '#f5f0e6');
    for (let x = Math.floor((camX + a) / 3) * 3; x < camX + b; x += 3) R(x - camX, SOL + 1 + (x * 7) % 5, 1, 1, '#b04a34');
    R(a, SOL, b - a, 2, '#e07a5f');
  } else if (z.sol === 'sable') {
    R(a, SOL, b - a, H - SOL, '#ecd08a'); for (let x = Math.floor((camX + a) / 5) * 5; x < camX + b; x += 5) R(x - camX, SOL + 3 + (x * 13) % 20, 2, 1, '#d4b46a');
  } else solAvantAthle.call(this, z, a, b, camX, H, t);
};

const plateformeAvantAthle = PB.decors.plateforme;
PB.decors.plateforme = function (c, p, camX, t) {
  this.c = c;
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL, x = p.x - camX, y = p.yAct !== undefined ? p.yAct : p.y, w = p.w;
  if (p.type === 'tapisSaut') {                     /* gros tapis de saut en hauteur */
    R(x, y, w, SOL - y, '#2f6fd8'); R(x, y, w, 3, '#5aa9ff'); for (let k = 6; k < w; k += 12) R(x + k, y + 4, 1, SOL - y - 4, '#1d4f8f');
  } else if (p.type === 'plotsDepart') {
    R(x, y, w, SOL - y, '#5b5f68'); R(x, y, w, 2, '#e8232b'); R(x + 2, y + 2, w - 4, 1, '#ffffff');
  } else if (p.type === 'tribuneBanc') {
    R(x, y, w, 4, '#ffffff'); R(x, y + 4, w, SOL - y - 4, '#d6dde6'); for (let k = y + 8; k < SOL; k += 6) R(x, k, w, 1, '#b9c2cc');
  } else plateformeAvantAthle.call(this, c, p, camX, t);
};

/* ---------------- les obstacles ---------------- */
Object.assign(PB.sprites, {
  haie(c, x, sol) {
    this.c = c; const R = this.R.bind(this);
    R(x - 8, sol - 16, 16, 4, '#ffffff'); R(x - 4, sol - 16, 4, 4, '#1d1f26'); R(x + 4, sol - 16, 4, 4, '#1d1f26');
    R(x - 8, sol - 12, 2, 12, '#8a9099'); R(x + 6, sol - 12, 2, 12, '#8a9099'); R(x - 10, sol - 1, 6, 1, '#5b5f68'); R(x + 4, sol - 1, 6, 1, '#5b5f68');
  },
  poids(c, x, cy, r) {
    c.fillStyle = '#5b5f68'; c.beginPath(); c.arc(x, cy, r, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#9aa3ad'; c.beginPath(); c.arc(x - r / 3, cy - r / 3, r / 3, 0, Math.PI * 2); c.fill();
  },
  disque(c, x, y, pose) {
    this.c = c; const R = this.R.bind(this);
    if (pose) { R(x - 6, y - 2, 12, 2, '#5b5f68'); R(x - 3, y - 3, 6, 1, '#d6dde6'); return; }
    R(x - 6, y - 2, 12, 4, '#5b5f68'); R(x - 4, y - 3, 8, 1, '#d6dde6'); R(x - 2, y - 1, 4, 2, '#ffd23f');
  }
});
PB.jeu.piege_athle = function (c, o, sx, P, tombeY) {
  const S = PB.sprites;
  if (o.t === 'cornet') S.haie(c, sx, o.sol);
  else if (o.t === 'ballon') { const cy = this.hautBallon(o, P); S.ombre(c, sx, o.sol, 5 - (o.sol - cy) / 8); S.poids(c, sx, cy, 5); }
  else if (o.t === 'ballonVol') S.javelot(c, sx, o.sol - 20 + Math.sin(P.t * 2 + o.x) * 1.5, 0.08, 26);
  else if (o.t === 'glace') {
    if (o.pose) S.disque(c, sx, o.sol, true);
    else { S.ombre(c, sx, o.sol, 4); S.disque(c, sx, tombeY, false); }
  }
};

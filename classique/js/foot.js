/* =========================================================
   NIVEAU 3 · FOOTBALL ⚽ : on entre par le grand stade
   Adversaires : défenseurs qui taclent, ballons qui rebondissent,
   drone-caméra qui vole, ballons qui tombent des tribunes.
   Mini-jeux : TIRS AU BUT et JONGLES (voir sports.js)
   ========================================================= */
window.PB = window.PB || {};

Object.assign(PB.decors, {
  /* ciel du soir et projecteurs */
  cielStade(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    const g = c.createLinearGradient(0, 0, 0, SOL); g.addColorStop(0, '#2b5aa8'); g.addColorStop(1, '#9fd0f5');
    c.fillStyle = g; c.fillRect(a, 0, b - a, SOL);
    for (let k = Math.floor((camX * 0.3 + a) / 120) - 1; k * 120 - camX * 0.3 < b + 60; k++) {
      const nx = k * 120 - camX * 0.3, ny = 10 + ((k * 5) % 3 + 3) % 3 * 8;
      R(nx, ny, 26, 5, 'rgba(255,255,255,0.85)'); R(nx + 5, ny - 3, 14, 3, 'rgba(255,255,255,0.85)');
    }
  },
  /* tribunes pleines de supporters qui bougent (couleurs = écharpes) */
  foule(c, a, b, camX, t, y0, y1, k) {
    const R = this.R.bind(this), cols = ['#e8232b', '#ffd23f', '#2f6fd8', '#ffffff', '#2fae5a', '#ff7a1a'];
    for (let y = y0; y < y1; y += 6) {
      R(a, y, b - a, 6, (y / 6) % 2 ? '#4a5060' : '#555c6e');
      for (let x = Math.floor((camX * k + a) / 4) * 4; x - camX * k < b; x += 4) {
        const n = (x * 7 + y * 13) % 11, saute = Math.sin(t * 6 + x * 0.3 + y) > 0.6 ? 1 : 0;
        if (n < 9) R(x - camX * k, y + 1 - saute, 3, 4, cols[(x + y) % 6]);
      }
    }
  },
  motif_tribunes(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    this.cielStade(c, a, b, camX, t);
    for (let x = Math.floor((camX * 0.4 + a) / 240) * 240; x - camX * 0.4 < b + 40; x += 240) {   /* projecteurs */
      const sx = x - camX * 0.4;
      R(sx + 4, 0, 3, 40, '#5b5f68'); R(sx - 6, 0, 24, 10, '#2b2e35');
      for (let k = 0; k < 4; k++) R(sx - 4 + k * 6, 2, 4, 5, '#fff7c0');
    }
    this.foule(c, a, b, camX, t, 30, SOL - 40, 0.5);
    R(a, SOL - 40, b - a, 4, '#2b2e35');
    for (let x = Math.floor((camX * 0.8 + a) / 60) * 60; x - camX * 0.8 < b; x += 60) {           /* panneaux publicitaires factices */
      const sx = x - camX * 0.8, col = ['#e8232b', '#2f6fd8', '#ffd23f', '#2fae5a'][(x / 60) % 4 | 0];
      R(sx, SOL - 36, 58, 10, col); this.factice('ABCDE FGH', sx + 29, SOL - 31, 4, col === '#ffd23f' ? '#1d1f26' : '#ffffff');
    }
    c.restore();
  },
  /* vestiaires : casiers, maillots accrochés, bancs */
  motif_vestiaires(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    for (let x = Math.floor((camX + a) / 10) * 10; x < camX + b; x += 10) for (let y = 0; y < SOL - 26; y += 10) R(x - camX, y, 9, 9, ((x + y) / 10) % 2 ? '#d6dde6' : '#e2e8ef');
    for (let x = Math.floor((camX * 0.9 + a) / 90) * 90; x - camX * 0.9 < b; x += 90) {
      const sx = x - camX * 0.9, k = Math.floor(x / 90);
      for (let i = 0; i < 4; i++) { R(sx + i * 16, 30, 14, 60, '#2f6fd8'); R(sx + i * 16 + 2, 34, 10, 2, '#1d4f8f'); R(sx + i * 16 + 10, 58, 2, 4, '#d6dde6'); }
      const col = ['#e8232b', '#ffd23f', '#2fae5a'][((k % 3) + 3) % 3];                       /* maillot */
      R(sx + 68, 40, 14, 14, col); R(sx + 64, 40, 4, 6, col); R(sx + 82, 40, 4, 6, col); this.texte(String(((k % 9) + 9) % 9 + 1), sx + 75, 47, 5, '#ffffff');
    }
    c.restore();
  },
  /* dehors : le parvis devant le stade */
  dehorsStade(c, camX, W, H, t, fin) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    this.cielStade(c, 0, W, camX, t);
    for (let i = 0; i < 10; i++) { const x = i * 70 - (camX * 0.5) % 70; R(x, SOL - 40, 24, 40, '#6fae6a'); R(x + 4, SOL - 48, 16, 8, '#7dbd77'); }
    R(0, SOL, fin, H - SOL, '#b9bcc4');
    for (let x = -(camX % 16); x < fin; x += 16) { R(x, SOL + 2, 15, 7, '#c9ccd3'); R(x + 8, SOL + 10, 15, 7, '#c9ccd3'); R(x, SOL + 18, 15, 7, '#c9ccd3'); }
    R(0, SOL, fin, 2, '#8f949b');
  },
  /* l'entrée du stade : grande coque ronde, piliers, portes et drapeaux */
  facadeStade(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    c.fillStyle = '#e8eef5'; c.beginPath(); c.ellipse(x + 130, sol - 40, 230, 110, 0, Math.PI, 0); c.fill();
    c.fillStyle = '#c9d3df'; c.beginPath(); c.ellipse(x + 130, sol - 40, 230, 110, 0, Math.PI, Math.PI * 1.08); c.fill();
    for (let k = 0; k < 15; k++) R(x - 90 + k * 30, sol - 110 + Math.abs(k - 7) * 8, 4, 110 - Math.abs(k - 7) * 8, '#9aa8b8');   /* piliers */
    R(x - 100, sol - 40, 460, 40, '#5b6270');
    for (let k = 0; k < 5; k++) {                                                    /* portes d'entrée */
      R(x - 60 + k * 70, sol - 34, 40, 34, '#1d2433'); R(x - 58 + k * 70, sol - 32, 36, 4, '#2fae5a');
      for (let j = 0; j < 36; j += 6) R(x - 58 + k * 70 + j, sol - 26, 2, 26, '#3a4256');
    }
    R(x + 70, sol - 74, 120, 22, '#1d2433');                                         /* tableau au-dessus de l'entrée */
    this.texte('ENTREE', x + 130, sol - 63, 8, '#ffe066');
    for (const fx of [x - 80, x + 340]) {                                            /* drapeaux */
      R(fx, sol - 130, 2, 90, '#5b5f68');
      for (let k = 0; k < 4; k++) R(fx + 2, sol - 128 + k * 4, 22 - k * 2 + Math.round(Math.sin(t * 4 + k) * 2), 4, k % 2 ? '#ffd23f' : '#e8232b');
    }
    for (const lx of [x - 40, x + 300]) {                                            /* projecteurs qui dépassent */
      R(lx, sol - 170, 4, 70, '#5b5f68'); R(lx - 10, sol - 180, 24, 12, '#2b2e35');
      for (let k = 0; k < 4; k++) R(lx - 8 + k * 6, sol - 178, 4, 7, Math.sin(t * 2 + k) > 0 ? '#fff7c0' : '#ffe9a0');
    }
  },
  /* la coupe au bout du terrain */
  coupe(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x - 40, sol - 24, 80, 24, '#ffffff'); R(x - 40, sol - 24, 80, 3, '#c9cdd2');
    R(x - 6, sol - 40, 12, 16, '#c9952a'); R(x - 10, sol - 44, 20, 4, '#e0b520');
    c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(x - 16, sol - 76); c.lineTo(x + 16, sol - 76); c.quadraticCurveTo(x + 14, sol - 50, x, sol - 46); c.quadraticCurveTo(x - 14, sol - 50, x - 16, sol - 76); c.fill();
    R(x - 22, sol - 72, 6, 3, '#ffd23f'); R(x + 16, sol - 72, 6, 3, '#ffd23f'); R(x - 22, sol - 72, 3, 12, '#ffd23f'); R(x + 19, sol - 72, 3, 12, '#ffd23f');
    R(x - 8, sol - 72, 4, 12, '#fff3a0');
    if (Math.sin(t * 5) > 0.4) { R(x + 10, sol - 86, 1, 5, '#ffffff'); R(x + 8, sol - 84, 5, 1, '#ffffff'); }
    this.texte('BRAVO !', x, sol - 98, 10, '#ffe066');
    for (let k = 0; k < 12; k++) R(x - 90 + k * 16, sol - 120 + ((t * 30 + k * 23) % 60), 3, 4, ['#e8232b', '#ffd23f', '#2f6fd8', '#2fae5a'][k % 4]);   /* confettis */
  },
  /* le banc de touche (décor) et les plots d'entraînement */
  bancTouche(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 30, 90, 4, '#c9d3df'); R(x, sol - 30, 4, 30, '#9aa8b8'); R(x + 86, sol - 30, 4, 30, '#9aa8b8');
    for (let k = 0; k < 5; k++) { R(x + 6 + k * 17, sol - 14, 12, 3, '#e8232b'); R(x + 6 + k * 17, sol - 22, 3, 8, '#e8232b'); }
  },
  plots(x, sol, t) {
    const R = this.R.bind(this);
    for (let k = 0; k < 6; k++) { R(x + k * 22, sol - 6, 8, 6, '#ff7a1a'); R(x + k * 22 + 2, sol - 9, 4, 3, '#ff7a1a'); R(x + k * 22 + 1, sol - 4, 6, 1, '#ffffff'); }
  },
  couleursFoot: { pelouse: '#4f9a3f', beton: '#8a8f98' }
});

/* sols et plafond */
const couleurSolAvantFoot = PB.decors.couleurSol, solAvantFoot = PB.decors.sol, plafondAvantFoot = PB.decors.plafond;
PB.decors.couleurSol = function (z) { return this.couleursFoot[z.sol] || couleurSolAvantFoot.call(this, z); };
PB.decors.sol = function (z, a, b, camX, H, t) {
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
  if (z.sol === 'pelouse') {                         /* pelouse à bandes + ligne blanche */
    for (let x = Math.floor((camX + a) / 24) * 24; x < camX + b; x += 24) R(x - camX, SOL, 24, H - SOL, (x / 24) % 2 ? '#4f9a3f' : '#5fae4e');
    R(a, SOL + 4, b - a, 1, 'rgba(255,255,255,0.8)');
  } else if (z.sol === 'beton') {
    R(a, SOL, b - a, H - SOL, '#8a8f98'); R(a, SOL, b - a, 2, '#a6abb3');
    for (let x = Math.floor((camX + a) / 30) * 30; x < camX + b; x += 30) R(x - camX, SOL, 1, H - SOL, '#7a7f88');
  } else solAvantFoot.call(this, z, a, b, camX, H, t);
};
PB.decors.plafond = function (type, a, b, camX, t) {
  if (type !== 'neons') return plafondAvantFoot.call(this, type, a, b, camX, t);
  const R = this.R.bind(this);
  R(a, 0, b - a, 8, '#3a3d46');
  for (let x = Math.ceil((camX + a) / 50) * 50; x < camX + b; x += 50) { R(x - camX - 12, 8, 24, 3, '#c9cdd2'); R(x - camX - 11, 11, 22, 2, '#f5fbff'); }
};

/* plateformes : bancs, casiers, cages de but, panneaux, podium */
const plateformeAvantFoot = PB.decors.plateforme;
PB.decors.plateforme = function (c, p, camX, t) {
  this.c = c;
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL, x = p.x - camX, y = p.yAct !== undefined ? p.yAct : p.y, w = p.w;
  if (p.type === 'banc') {
    R(x, y, w, 4, '#c98d4e'); R(x, y + 4, w, 1, '#9e6a35'); R(x + 3, y + 4, 3, SOL - y - 4, '#5b5f68'); R(x + w - 6, y + 4, 3, SOL - y - 4, '#5b5f68');
  } else if (p.type === 'casiers') {
    R(x, y, w, SOL - y, '#2f6fd8'); for (let k = 0; k < w; k += 10) { R(x + k, y, 1, SOL - y, '#1d4f8f'); R(x + k + 3, y + 4, 4, 1, '#1d4f8f'); R(x + k + 7, y + 14, 1, 3, '#d6dde6'); }
    R(x, y, w, 2, '#5aa9ff');
  } else if (p.type === 'cage') {                     /* on marche sur la barre transversale */
    R(x, y, w, 3, '#ffffff'); R(x, y, 3, SOL - y, '#ffffff'); R(x + w - 3, y, 3, SOL - y, '#ffffff');
    for (let k = 3; k < w - 3; k += 4) R(x + k, y + 3, 1, SOL - y - 3, 'rgba(255,255,255,0.4)');
    for (let k = y + 6; k < SOL; k += 4) R(x + 3, k, w - 6, 1, 'rgba(255,255,255,0.4)');
  } else if (p.type === 'panneauPub') {
    R(x, y, w, SOL - y, '#e8232b'); R(x, y, w, 2, '#ff6b6b'); this.factice('ABCD EFG', x + w / 2, y + (SOL - y) / 2, 4, '#ffffff');
  } else if (p.type === 'podium') {
    R(x, y, w, SOL - y, '#ffffff'); R(x, y, w, 3, '#ffd23f'); this.texte('1', x + w / 2, y + 12, 8, '#c9952a');
  } else plateformeAvantFoot.call(this, c, p, camX, t);
};

/* ---------------- les adversaires ---------------- */
Object.assign(PB.sprites, {
  /* défenseur qui fait un tacle glissé (vers la gauche) */
  defenseur(c, x, pied, t) {
    this.c = c; const R = this.R.bind(this), b = Math.floor(t * 8) % 2;
    R(x - 10, pied - 4, 12, 3, '#1d1f26'); R(x - 12, pied - 3, 3, 3, '#ffffff');               /* jambe tendue */
    R(x, pied - 12, 9, 9, '#7a2bb8'); R(x + 1, pied - 11, 3, 7, '#ffffff');                    /* maillot rayé */
    R(x + 6, pied - 18, 7, 7, '#c68a5e'); R(x + 6, pied - 19, 7, 2, '#141414'); R(x + 7, pied - 15, 1, 1, '#141414');
    R(x + 7, pied - 16, 3, 1, '#141414');                                                     /* sourcils froncés */
    R(x + 9, pied - 4, 6, 3, '#1d1f26'); R(x + 13, pied - 3, 3, 3, '#ffffff');
    for (let k = 0; k < 3; k++) R(x + 14 + k * 4 + b, pied - 2 - (k % 2), 2, 2, '#7a5234');   /* mottes de terre */
  },
  drone(c, x, cy, t) {
    this.c = c; const R = this.R.bind(this), h = Math.floor(t * 20) % 2;
    R(x - 7, cy - 3, 14, 6, '#2b2e35'); R(x - 2, cy + 3, 4, 4, '#1d1f26'); R(x - 1, cy + 4, 2, 2, '#e8232b');
    R(x - 11, cy - 5, 8, 1, h ? '#d6dde6' : '#8a9099'); R(x + 3, cy - 5, 8, 1, h ? '#8a9099' : '#d6dde6');
    R(x - 8, cy - 4, 1, 2, '#5b5f68'); R(x + 7, cy - 4, 1, 2, '#5b5f68');
  }
});
PB.jeu.piege_foot = function (c, o, sx, P, tombeY) {
  const S = PB.sprites;
  if (o.t === 'cornet') S.defenseur(c, sx, o.sol, P.t + o.x);
  else if (o.t === 'ballon') { const cy = this.hautBallon(o, P); S.ombre(c, sx, o.sol, 6 - (o.sol - cy) / 8); S.ballonFoot(c, sx, cy, 6); }
  else if (o.t === 'ballonVol') S.drone(c, sx, o.sol - 20 + Math.sin(P.t * 2 + o.x) * 1.5, P.t + o.x);
  else if (o.t === 'glace') {
    if (o.pose) S.ballonFoot(c, sx, o.sol - 5, 5);
    else { S.ombre(c, sx, o.sol, 4); S.ballonFoot(c, sx, tombeY - 5, 5); }
  }
};

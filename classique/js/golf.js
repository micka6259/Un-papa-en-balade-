/* =========================================================
   NIVEAU 3 · GOLF ⛳ : le mini-golf puis le grand parcours
   Adversaires : taupes qui sortent du trou, balles de golf
   géantes qui rebondissent, clubs qui tournoient (baisse-toi !),
   balles qui tombent du ciel.
   Mini-jeux : MINI-GOLF (3 trous) et GOLF (3 trous),
   du plus facile au plus difficile.
   (à charger APRÈS sports.js : on ajoute des mini-jeux)
   ========================================================= */
window.PB = window.PB || {};

Object.assign(PB.decors, {
  cielGolf(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    const g = c.createLinearGradient(0, 0, 0, SOL); g.addColorStop(0, '#5aa9ff'); g.addColorStop(1, '#c9ecff');
    c.fillStyle = g; c.fillRect(a, 0, b - a, SOL);
    for (let x = Math.floor((camX * 0.2 + a) / 160) * 160; x - camX * 0.2 < b + 60; x += 160) { const sx = x - camX * 0.2; R(sx, 20 + (x % 3) * 8, 40, 8, '#ffffff'); R(sx + 8, 14 + (x % 3) * 8, 22, 6, '#ffffff'); }
    for (let x = Math.floor((camX * 0.4 + a) / 120) * 120 - 120; x - camX * 0.4 < b + 120; x += 120) {   /* collines */
      const sx = x - camX * 0.4; c.fillStyle = '#7cc46a'; c.beginPath(); c.ellipse(sx + 60, SOL - 26, 90, 34, 0, Math.PI, 0); c.fill();
    }
  },
  /* le mini-golf : barrières colorées, petit château, palmiers */
  motif_minigolf(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    this.cielGolf(c, a, b, camX, t);
    for (let x = Math.floor((camX * 0.7 + a) / 200) * 200; x - camX * 0.7 < b + 80; x += 200) {
      const sx = x - camX * 0.7, k = (x / 200) % 3 | 0;
      if (k === 0) { R(sx, SOL - 70, 40, 44, '#e8e2d8'); for (let i = 0; i < 4; i++) R(sx + i * 11, SOL - 76, 7, 6, '#e8e2d8'); R(sx + 14, SOL - 46, 12, 20, '#7a4a2a'); R(sx + 10, SOL - 92, 2, 16, '#5b5f68'); R(sx + 12, SOL - 92, 10, 6, '#ff3d8b'); }
      else if (k === 1) { R(sx + 10, SOL - 80, 4, 54, '#a8703c'); for (let i = 0; i < 5; i++) R(sx - 4 + i * 6, SOL - 84 + Math.abs(i - 2) * 3, 8, 4, '#2fae5a'); }
      else { c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(sx + 20, SOL - 40, 14, 0, Math.PI * 2); c.fill(); R(sx + 14, SOL - 44, 3, 3, '#1d1f26'); R(sx + 23, SOL - 44, 3, 3, '#1d1f26'); R(sx + 15, SOL - 36, 10, 2, '#e8232b'); }
    }
    for (let x = Math.floor((camX * 0.9 + a) / 16) * 16; x - camX * 0.9 < b; x += 16) {      /* barrière */
      const sx = x - camX * 0.9; R(sx, SOL - 40, 4, 14, ['#ff3d8b', '#ffd23f', '#2f6fd8', '#2fae5a'][(x / 16) % 4 | 0]);
    }
    R(a, SOL - 36, b - a, 2, '#ffffff');
    c.restore();
  },
  /* le grand parcours : collines, arbres, drapeaux au loin */
  motif_golf(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    this.cielGolf(c, a, b, camX, t);
    for (let x = Math.floor((camX * 0.6 + a) / 90) * 90; x - camX * 0.6 < b + 40; x += 90) {      /* arbres */
      const sx = x - camX * 0.6; R(sx + 12, SOL - 50, 5, 24, '#7a4a2a');
      c.fillStyle = (x / 90) % 2 ? '#3f8f3a' : '#4fa04a'; c.beginPath(); c.arc(sx + 14, SOL - 58, 14, 0, Math.PI * 2); c.fill();
    }
    for (let x = Math.floor((camX * 0.8 + a) / 330) * 330; x - camX * 0.8 < b + 40; x += 330) {    /* un green au loin */
      const sx = x - camX * 0.8 + 60; c.fillStyle = '#9fe08a'; c.beginPath(); c.ellipse(sx, SOL - 28, 40, 5, 0, 0, Math.PI * 2); c.fill();
      R(sx, SOL - 50, 1, 22, '#ffffff'); R(sx + 1, SOL - 50, 8, 5, '#e8232b');
    }
    c.restore();
  },
  dehorsGolf(c, camX, W, H, t, fin) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    this.cielGolf(c, 0, W, camX, t);
    R(0, SOL, fin, H - SOL, '#d8c8a8'); for (let x = -(camX % 10); x < fin; x += 10) R(x, SOL + 4 + (x * 3 & 7), 3, 2, '#c4b290'); R(0, SOL, fin, 2, '#eadcbc');
  },
  /* le club-house à l'entrée */
  facadeGolf(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x - 40, sol - 70, 340, 70, '#f5f0e6'); R(x - 40, sol - 70, 340, 4, '#d6cbb6');
    c.fillStyle = '#2f7a4a'; c.beginPath(); c.moveTo(x - 54, sol - 70); c.lineTo(x + 130, sol - 112); c.lineTo(x + 314, sol - 70); c.fill();
    for (let k = 0; k < 9; k++) R(x - 30 + k * 36, sol - 60, 22, 24, '#9fd8f5');
    R(x + 110, sol - 40, 40, 40, '#7a4a2a'); R(x + 112, sol - 38, 17, 38, '#9a6a3a'); R(x + 131, sol - 38, 17, 38, '#9a6a3a');
    R(x + 80, sol - 100, 100, 20, '#ffffff'); R(x + 80, sol - 100, 100, 2, '#2f7a4a'); this.texte('GOLF', x + 130, sol - 90, 8, '#2f7a4a');
    R(x + 280, sol - 60, 2, 60, '#ffffff'); R(x + 282, sol - 60, 14, 9, '#e8232b');
    for (let k = 0; k < 5; k++) { c.fillStyle = '#4fa04a'; c.beginPath(); c.arc(x - 30 + k * 70, sol - 4, 9, Math.PI, 0); c.fill(); }
  },
  /* décors posés */
  moulinGolf(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    c.fillStyle = '#e8e2d8'; c.beginPath(); c.moveTo(x, sol); c.lineTo(x + 6, sol - 50); c.lineTo(x + 26, sol - 50); c.lineTo(x + 32, sol); c.fill();
    c.fillStyle = '#e8232b'; c.beginPath(); c.moveTo(x + 2, sol - 50); c.lineTo(x + 16, sol - 64); c.lineTo(x + 30, sol - 50); c.fill();
    R(x + 11, sol - 14, 10, 14, '#7a4a2a');
    c.save(); c.translate(x + 16, sol - 52); c.rotate(t * 1.5);
    for (let k = 0; k < 4; k++) { c.rotate(Math.PI / 2); c.fillStyle = '#c98d4e'; c.fillRect(-2, 0, 4, 28); c.fillStyle = '#ffffff'; c.fillRect(-4, 8, 8, 18); }
    c.restore();
  },
  drapeauTrou(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    c.fillStyle = '#9fe08a'; c.beginPath(); c.ellipse(x, sol - 1, 30, 4, 0, 0, Math.PI * 2); c.fill();
    R(x - 3, sol - 2, 6, 2, '#1d1f26'); R(x, sol - 44, 1, 42, '#ffffff');
    const v = Math.round(Math.sin(t * 4) * 2); R(x + 1, sol - 44, 12, 4, '#e8232b'); R(x + 1, sol - 40, 10 + v, 4, '#e8232b');
  },
  sacGolf(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 22, 10, 22, '#2f6fd8'); R(x, sol - 22, 10, 2, '#1d4f8f'); R(x + 2, sol - 34, 2, 12, '#c9cdd2'); R(x + 5, sol - 32, 2, 10, '#c9cdd2'); R(x + 1, sol - 35, 4, 2, '#5b5f68'); R(x + 4, sol - 33, 4, 2, '#5b5f68');
  },
  couleursGolf: { gazonMini: '#2fd06a', fairway: '#5fbf4e' }
});

const couleurSolAvantGolf = PB.decors.couleurSol, solAvantGolf = PB.decors.sol;
PB.decors.couleurSol = function (z) { return this.couleursGolf[z.sol] || couleurSolAvantGolf.call(this, z); };
PB.decors.sol = function (z, a, b, camX, H, t) {
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
  if (z.sol === 'gazonMini') {                         /* moquette verte avec bordures */
    R(a, SOL, b - a, H - SOL, '#2fd06a'); R(a, SOL, b - a, 3, '#ffffff'); R(a, SOL + 3, b - a, 2, '#a8703c');
    for (let x = Math.floor((camX + a) / 3) * 3; x < camX + b; x += 3) R(x - camX, SOL + 6 + (x * 7) % 20, 1, 1, '#27b85c');
  } else if (z.sol === 'fairway') {                    /* gazon tondu en bandes */
    for (let x = Math.floor((camX + a) / 30) * 30; x < camX + b; x += 30) R(x - camX, SOL, 30, H - SOL, (x / 30) % 2 ? '#5fbf4e' : '#6fcf5c');
    R(a, SOL, b - a, 2, '#8fe07a');
  } else solAvantGolf.call(this, z, a, b, camX, H, t);
};

const plateformeAvantGolf = PB.decors.plateforme;
PB.decors.plateforme = function (c, p, camX, t) {
  this.c = c;
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL, x = p.x - camX, y = p.yAct !== undefined ? p.yAct : p.y, w = p.w;
  if (p.type === 'voiturette') {                       /* voiturette de golf : on saute sur le toit */
    R(x, y, w, 3, '#ffffff'); R(x + 3, y + 3, 2, 12, '#8a9099'); R(x + w - 5, y + 3, 2, 12, '#8a9099');
    R(x, y + 15, w, SOL - y - 19, '#f5f0e6'); R(x + 4, y + 17, 10, 6, '#9fd8f5');
    R(x + 4, SOL - 6, 7, 6, '#1d1f26'); R(x + w - 11, SOL - 6, 7, 6, '#1d1f26');
  } else if (p.type === 'chateauMini') {
    R(x, y, w, SOL - y, '#e8e2d8'); for (let k = 0; k < w; k += 8) R(x + k, y - 4, 5, 4, '#e8e2d8');
    R(x + w / 2 - 5, SOL - 12, 10, 12, '#5b3a24'); R(x, y, w, 1, '#ffffff');
  } else if (p.type === 'tertre') {
    R(x, y, w, SOL - y, '#4fa04a'); R(x, y, w, 2, '#8fe07a'); R(x + 6, y - 3, 2, 3, '#ffffff'); R(x + w - 8, y - 3, 2, 3, '#ffffff');
  } else plateformeAvantGolf.call(this, c, p, camX, t);
};

/* ---------------- les adversaires du golf ---------------- */
Object.assign(PB.sprites, {
  taupe(c, x, sol, t) {
    this.c = c; const R = this.R.bind(this), h = Math.round(6 + Math.abs(Math.sin(t * 3)) * 6);
    c.fillStyle = '#7a4a2a'; c.beginPath(); c.ellipse(x, sol, 10, 4, 0, Math.PI, 0); c.fill();
    R(x - 5, sol - 3 - h, 10, h, '#5b4a44'); R(x - 3, sol - 3 - h - 2, 6, 2, '#5b4a44');
    R(x - 3, sol - h, 2, 2, '#1d1f26'); R(x + 1, sol - h, 2, 2, '#1d1f26'); R(x - 1, sol - h + 3, 2, 2, '#ff7fbf');
  },
  balleGolf(c, x, cy, r) {
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x, cy, r, 0, Math.PI * 2); c.fill();
    this.c = c; for (let k = 0; k < 5; k++) this.R(x - r / 2 + (k % 3) * r / 2, cy - r / 3 + Math.floor(k / 3) * r / 2, 1, 1, '#c9cdd2');
  },
  clubGolf(c, x, y, a) {
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = '#c9cdd2'; c.fillRect(-1, -12, 2, 20); c.fillStyle = '#1d1f26'; c.fillRect(-1, -14, 2, 4); c.fillStyle = '#5b5f68'; c.fillRect(-1, 7, 6, 3);
    c.restore();
  }
});
PB.jeu.piege_golf = function (c, o, sx, P, tombeY) {
  const S = PB.sprites;
  if (o.t === 'cornet') S.taupe(c, sx, o.sol, P.t + o.x);
  else if (o.t === 'ballon') { const cy = this.hautBallon(o, P); S.ombre(c, sx, o.sol, 6 - (o.sol - cy) / 8); S.balleGolf(c, sx, cy, 6); }
  else if (o.t === 'ballonVol') S.clubGolf(c, sx, o.sol - 20 + Math.sin(P.t * 2 + o.x) * 1.5, P.t * 9);
  else if (o.t === 'glace') {
    if (o.pose) S.balleGolf(c, sx, o.sol - 3, 3);
    else { S.ombre(c, sx, o.sol, 3); S.balleGolf(c, sx, tombeY - 3, 3); }
  }
};

/* =========================================================
   ⛳ MINI-GOLF : 3 trous, du plus facile au plus difficile ✏️
   L = longueur de la piste, trou = où est le trou
   bosses = [{ a, b, h }] : une bosse de a à b, haute de h
   moulin = où est le moulin (ses ailes bloquent le passage)
   ========================================================= */
PB.TROUS_MINIGOLF = [
  { nom: 'TROU 1 · TOUT DROIT', par: 2, L: 180, trou: 150, bosses: [] },
  { nom: 'TROU 2 · LA BOSSE', par: 2, L: 180, trou: 162, bosses: [{ a: 70, b: 122, h: 16 }] },
  { nom: 'TROU 3 · LE MOULIN', par: 3, L: 180, trou: 170, bosses: [{ a: 36, b: 66, h: 8 }], moulin: 112 }
];
const hautMini = (T, x) => T.bosses.reduce((s, B) => s + (x > B.a && x < B.b ? B.h * Math.sin(Math.PI * (x - B.a) / (B.b - B.a)) : 0), 0);
const penteMini = (T, x) => T.bosses.reduce((s, B) => s + (x > B.a && x < B.b ? B.h * Math.PI / (B.b - B.a) * Math.cos(Math.PI * (x - B.a) / (B.b - B.a)) : 0), 0);
const moulinFerme = tc => (tc * 1.6) % (Math.PI / 2) < 0.55;
const COUPS_MAX = 6;

PB.MINIJEUX.minigolf = {
  titre: 'MINI-GOLF', emoji: '⛳', consigne: 'TOUCHE QUAND LA FORCE EST BONNE · PAS TROP FORT !',
  init(M, P) { M.i = 0; M.total = 0; M.tc = 0; M.vg = 0.75 + 0.12 * P.diff.niveau; this.trou(M); },
  trou(M) { M.T = PB.TROUS_MINIGOLF[M.i]; M.x = 12; M.v = 0; M.c = 0; M.etat = 'vise'; M.te = 0; M.msg = ''; },
  maj(M, P, dt, tap) {
    const T = M.T; M.te += dt; M.tc += dt;
    if (M.etat === 'vise') {
      if (tap || M.te > 6) {
        M.f = tap ? triangle(M.te * M.vg) : 0.35;
        M.v = Math.sign(T.trou - M.x) * (45 + M.f * 175); M.c++; M.total++; M.etat = 'roule'; M.te = 0; M.msg = '';
        PB.audio.jouer('tic');
      }
    } else if (M.etat === 'roule') {
      for (let k = 0; k < 4; k++) {
        const h = dt / 4, x0 = M.x, pente = penteMini(T, M.x);
        M.v += (-500 * pente - 55 * Math.sign(M.v)) * h;
        M.x += M.v * h;
        if (T.moulin && (x0 - T.moulin) * (M.x - T.moulin) <= 0 && x0 !== T.moulin && moulinFerme(M.tc)) {
          M.x = T.moulin - Math.sign(M.v) * 3; M.v = -M.v * 0.6; M.msg = 'LE MOULIN !'; PB.audio.jouer('faux');
        }
        if ((x0 - T.trou) * (M.x - T.trou) <= 0) {
          if (Math.abs(M.v) < 120) { M.x = T.trou; M.etat = 'dedans'; M.te = 0; M.msg = M.c === 1 ? 'TROU EN UN !' : 'DANS LE TROU !'; PB.audio.jouer('foule'); return false; }
          M.msg = 'TROP FORT !';
        }
        if (M.x < 2) { M.x = 2; M.v = -M.v * 0.5; }
        if (M.x > T.L) { M.x = T.L; M.v = -M.v * 0.5; }
        if (Math.abs(M.v) < 4 && 500 * Math.abs(penteMini(T, M.x)) < 55) {
          M.v = 0; M.te = 0;
          if (M.c >= COUPS_MAX) { M.etat = 'dedans'; M.total++; M.msg = 'TROP DE COUPS…'; }
          else M.etat = 'vise';
          break;
        }
      }
    } else if (M.etat === 'dedans' && M.te > 1.4) {
      M.i++; if (M.i >= PB.TROUS_MINIGOLF.length) return true;
      this.trou(M);
    }
    return M.t > 120;
  },
  dessin(c, M, P, b) {
    const D = PB.decors, R = D.R.bind(D), T = M.T, sol = b.y + b.h - 16, X = x => b.x + 20 + x;
    R(b.x, b.y, b.w, b.h, '#9fd8f5'); R(b.x, sol + 4, b.w, b.h, '#a8703c');
    for (let x = 0; x <= T.L; x++) { const h = Math.round(hautMini(T, x)); R(X(x), sol - h, 1, h + 4, '#2fd06a'); }
    R(X(-3), sol - 10, 3, 14, '#ffffff'); R(X(T.L + 1), sol - 10, 3, 14, '#ffffff');
    R(X(T.trou) - 3, sol - 1, 6, 4, '#1d1f26'); R(X(T.trou), sol - 30, 1, 29, '#ffffff'); R(X(T.trou) + 1, sol - 30, 9, 5, '#e8232b');
    if (T.moulin) {
      const mx = X(T.moulin);
      c.fillStyle = '#e8e2d8'; c.beginPath(); c.moveTo(mx - 9, sol); c.lineTo(mx - 6, sol - 34); c.lineTo(mx + 6, sol - 34); c.lineTo(mx + 9, sol); c.fill();
      R(mx - 4, sol - 9, 8, 9, moulinFerme(M.tc) ? '#7a4a2a' : '#1d1f26');
      c.save(); c.translate(mx, sol - 32); c.rotate(M.tc * 1.6 + Math.PI / 4);
      for (let k = 0; k < 4; k++) { c.rotate(Math.PI / 2); c.fillStyle = '#ffffff'; c.fillRect(-2, 2, 4, 22); }
      c.restore();
    }
    const bx = X(M.x), by = sol - hautMini(T, M.x) - 2;
    if (M.etat !== 'dedans' || M.msg === 'TROP DE COUPS…') { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(bx, by, 2.5, 0, Math.PI * 2); c.fill(); }
    if (M.etat === 'vise') {
      PB.sprites.joueur(c, P.id, bx - 10, sol - hautMini(T, M.x), 0, 'debout', P.tenue);
      const f = triangle(M.te * M.vg);
      R(b.x + 6, b.y + 18, 60, 6, 'rgba(0,0,0,0.25)');
      const g = c.createLinearGradient(b.x + 6, 0, b.x + 66, 0); g.addColorStop(0, '#7bd389'); g.addColorStop(0.6, '#ffd23f'); g.addColorStop(1, '#e8232b');
      c.fillStyle = g; c.fillRect(b.x + 7, b.y + 19, 58 * f, 4);
      D.texte('FORCE', b.x + 36, b.y + 30, 3, '#1d1f26');
    }
    D.texte(T.nom, b.x + b.w / 2, b.y + 7, 4, '#1d2433');
    D.texte('COUPS ' + M.c + ' · PAR ' + T.par, b.x + b.w - 40, b.y + 21, 4, '#1d2433');
    if (M.msg) D.texte(M.msg, b.x + b.w / 2, b.y + 40, 7, M.etat === 'dedans' && M.msg !== 'TROP DE COUPS…' ? '#2fae5a' : '#e8232b');
  },
  par() { return PB.TROUS_MINIGOLF.reduce((s, T) => s + T.par, 0); },
  note(M) {
    const ecart = M.total - this.par();
    return { medaille: ecart <= 0 ? 'or' : ecart <= 2 ? 'argent' : ecart <= 5 ? 'bronze' : null, txt: M.total + ' COUPS (PAR ' + this.par() + ')' };
  }
};

/* =========================================================
   🏌️ GOLF : 3 trous, du plus facile au plus difficile ✏️
   (distances en mètres)
   bunkers = du sable : le coup suivant part moins loin
   lac     = de l'eau : +1 coup et on rejoue de l'ancienne place
   Près du trou (moins de 22 m) : on PUTTE (petite force)
   ========================================================= */
PB.TROUS_GOLF = [
  { nom: 'TROU 1 · FACILE', par: 3, trou: 150, bunkers: [], lacs: [] },
  { nom: 'TROU 2 · LE BUNKER', par: 4, trou: 210, bunkers: [[150, 182]], lacs: [] },
  { nom: 'TROU 3 · LE LAC', par: 4, trou: 240, bunkers: [[56, 82]], lacs: [[176, 214]] }
];
const dans = (x, l) => l.some(([a, b]) => x >= a && x <= b);
const DRIVE = 230, GREEN = 22;

PB.MINIJEUX.golf = {
  titre: 'GOLF', emoji: '🏌️', consigne: 'TOUCHE QUAND LA FORCE ARRIVE SUR LE DRAPEAU',
  init(M, P) { M.i = 0; M.total = 0; M.vg = 0.7 + 0.12 * P.diff.niveau; this.trou(M); },
  trou(M) { M.T = PB.TROUS_GOLF[M.i]; M.x = 0; M.c = 0; M.sable = false; M.etat = 'vise'; M.te = 0; M.msg = ''; },
  putt(M) { return Math.abs(M.T.trou - M.x) <= GREEN; },
  portee(M) { return this.putt(M) ? Math.max(10, Math.abs(M.T.trou - M.x) * 1.6) : DRIVE * (M.sable ? 0.5 : 1); },
  maj(M, P, dt, tap) {
    const T = M.T; M.te += dt;
    if (M.etat === 'vise') {
      if (tap || M.te > 6) {
        const f = tap ? triangle(M.te * M.vg) : 0.3, dir = Math.sign(T.trou - M.x) || 1, Pm = this.portee(M);
        M.depart = M.x; M.arrivee = M.x + dir * f * Pm; M.c++; M.total++; M.te = 0; M.msg = '';
        M.etat = this.putt(M) ? 'roule' : 'vol';
        M.dedans = M.etat === 'roule' && Math.abs(M.arrivee - T.trou) <= Math.max(1, Pm * 0.07);
        if (M.dedans) M.arrivee = T.trou;
        PB.audio.jouer(M.etat === 'vol' ? 'lancer' : 'tic');
      }
    } else if (M.etat === 'vol' && M.te > 1.1) {
      const a = M.arrivee; M.te = 0; M.etat = 'pose'; M.sable = false;
      if (dans(a, T.lacs)) { M.msg = 'PLOUF ! +1 COUP'; M.total++; M.c++; M.x = M.depart; PB.audio.jouer('plouf'); }
      else if (a > T.trou + 45 || a < -20) { M.msg = 'HORS LIMITES ! +1'; M.total++; M.c++; M.x = M.depart; PB.audio.jouer('faux'); }
      else if (dans(a, T.bunkers)) { M.msg = 'BUNKER !'; M.x = a; M.sable = true; PB.audio.jouer('faux'); }
      else { M.x = a + Math.sign(a - M.depart) * Math.abs(a - M.depart) * 0.06; if (dans(M.x, T.lacs)) M.x = a; M.msg = this.putt(M) ? 'SUR LE GREEN !' : ''; if (this.putt(M)) PB.audio.jouer('blip'); }
    } else if (M.etat === 'roule' && M.te > 0.9) {
      M.x = M.arrivee; M.te = 0;
      if (M.dedans) { M.etat = 'dedans'; M.msg = M.c === 1 ? 'TROU EN UN !' : M.c < T.par ? 'BIRDIE !' : 'DANS LE TROU !'; PB.audio.jouer('foule'); }
      else { M.etat = 'pose'; M.msg = 'PRESQUE !'; }
    } else if (M.etat === 'pose' && M.te > 0.9) {
      M.te = 0;
      if (M.c >= 8) { M.etat = 'dedans'; M.total++; M.msg = 'TROP DE COUPS…'; } else M.etat = 'vise';
    } else if (M.etat === 'dedans' && M.te > 1.4) {
      M.i++; if (M.i >= PB.TROUS_GOLF.length) return true;
      this.trou(M);
    }
    return M.t > 150;
  },
  dessin(c, M, P, b) {
    const D = PB.decors, R = D.R.bind(D), T = M.T, sol = b.y + b.h - 18, ech = (b.w - 40) / (T.trou + 30), X = m => b.x + 26 + m * ech;
    R(b.x, b.y, b.w, b.h, '#bfe7ff');
    for (let k = 0; k < 5; k++) { c.fillStyle = '#7cc46a'; c.beginPath(); c.ellipse(b.x + k * 55, sol, 40, 16, 0, Math.PI, 0); c.fill(); }
    R(b.x, sol, b.w, b.h, '#4fa04a'); R(b.x, sol, b.w, 3, '#6fcf5c');
    c.fillStyle = '#9fe08a'; c.beginPath(); c.ellipse(X(T.trou), sol + 1, GREEN * ech, 3, 0, 0, Math.PI * 2); c.fill();
    for (const [a, z] of T.bunkers) { c.fillStyle = '#ecd08a'; c.beginPath(); c.ellipse(X((a + z) / 2), sol + 1, (z - a) / 2 * ech, 3, 0, 0, Math.PI * 2); c.fill(); }
    for (const [a, z] of T.lacs) { R(X(a), sol, (z - a) * ech, 4, '#2f6fd8'); R(X(a), sol, (z - a) * ech, 1, '#8fd3ff'); }
    R(X(0) - 3, sol - 1, 6, 2, '#ffffff');
    R(X(T.trou) - 2, sol, 4, 2, '#1d1f26'); R(X(T.trou), sol - 26, 1, 26, '#ffffff'); R(X(T.trou) + 1, sol - 26, 8, 5, '#e8232b');
    let bx = X(M.x), by = sol - 2;
    if (M.etat === 'vol' || M.etat === 'roule') {
      const u = Math.min(1, M.te / (M.etat === 'vol' ? 1.1 : 0.9));
      bx = X(M.depart + (M.arrivee - M.depart) * u);
      if (M.etat === 'vol') by -= 4 * Math.min(46, Math.abs(M.arrivee - M.depart) * ech * 0.4) * u * (1 - u);
    }
    if (M.etat !== 'dedans' || M.msg === 'TROP DE COUPS…') { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(bx, by, 2, 0, Math.PI * 2); c.fill(); }
    if (M.etat === 'vise') {
      PB.sprites.joueur(c, P.id, X(M.x) - 9, sol, 0, 'debout', P.tenue);
      const f = triangle(M.te * M.vg), Pm = this.portee(M), cible = Math.abs(T.trou - M.x) / Pm;
      R(b.x + 6, b.y + 18, 70, 6, 'rgba(0,0,0,0.25)');
      const g = c.createLinearGradient(b.x + 6, 0, b.x + 76, 0); g.addColorStop(0, '#7bd389'); g.addColorStop(0.6, '#ffd23f'); g.addColorStop(1, '#e8232b');
      c.fillStyle = g; c.fillRect(b.x + 7, b.y + 19, 68 * f, 4);
      if (cible <= 1) { R(b.x + 7 + 68 * cible, b.y + 13, 1, 12, '#ffffff'); R(b.x + 8 + 68 * cible, b.y + 13, 5, 3, '#e8232b'); }
      D.texte(this.putt(M) ? 'PUTT' : M.sable ? 'SABLE : FORCE /2' : 'FORCE', b.x + 41, b.y + 30, 3, '#1d1f26');
    }
    D.texte(T.nom + ' · PAR ' + T.par, b.x + b.w / 2, b.y + 7, 4, '#1d2433');
    D.texte('COUP ' + M.c + ' · RESTE ' + Math.round(Math.abs(T.trou - M.x)) + ' M', b.x + b.w - 50, b.y + 21, 4, '#1d2433');
    if (M.msg) D.texte(M.msg, b.x + b.w / 2, b.y + 44, 7, M.etat === 'dedans' && M.msg !== 'TROP DE COUPS…' || M.msg === 'SUR LE GREEN !' ? '#2fae5a' : '#e8232b');
  },
  par() { return PB.TROUS_GOLF.reduce((s, T) => s + T.par, 0); },
  note(M) {
    const ecart = M.total - this.par();
    return { medaille: ecart <= 0 ? 'or' : ecart <= 3 ? 'argent' : ecart <= 7 ? 'bronze' : null, txt: M.total + ' COUPS (PAR ' + this.par() + ')' };
  }
};

/* l'objet à lancer : des balles de golf */
PB.ARMES_SPORT.golfBalle = { emoji: '⛳', txt: '⛳ Balles de golf ! Lance-les sur les taupes', halo: 'rgba(255,255,255,0.55)' };
const bonusAvantGolf = PB.sprites.bonus, projectileAvantGolf = PB.sprites.projectile;
PB.sprites.bonus = function (c, x, y, type, t) {
  if (type !== 'golfBalle') return bonusAvantGolf.call(this, c, x, y, type, t);
  y = Math.round(y + Math.sin(t * 3) * 2);
  c.fillStyle = 'rgba(47,174,90,0.45)'; c.beginPath(); c.arc(x, y, 12 + Math.sin(t * 5), 0, Math.PI * 2); c.fill();
  this.balleGolf(c, x, y, 5); this.clubGolf(c, x + 6, y - 2, 0.5);
};
PB.sprites.projectile = function (c, x, y, a, age) {
  if (a.type === 'golfBalle') return this.balleGolf(c, x, y, 3);
  return projectileAvantGolf.call(this, c, x, y, a, age);
};

/* =========================================================
   NIVEAU 3 · SPORTS URBAINS 🛹 : le grand skatepark
   Rampes, rails, murets et bancs dans la ville.
   Adversaires : plots de chantier, ballons de basket,
   frisbees qui volent (baisse-toi !), canettes qui tombent.
   Mini-jeux : 4 PARCOURS D'OBSTACLES
     BMX · TROTTINETTE · ROLLER · SKATE
   (à charger APRÈS sports.js : on ajoute des mini-jeux)
   ========================================================= */
window.PB = window.PB || {};

Object.assign(PB.decors, {
  /* la ville : immeubles, murs de graffitis (inventés), half-pipe au loin */
  motif_skatepark(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    const g = c.createLinearGradient(0, 0, 0, SOL); g.addColorStop(0, '#ff9e6b'); g.addColorStop(1, '#ffd3a1');
    c.fillStyle = g; c.fillRect(a, 0, b - a, SOL - 26);
    for (let x = Math.floor((camX * 0.3 + a) / 50) * 50; x - camX * 0.3 < b + 50; x += 50) {   /* immeubles au loin */
      const sx = x - camX * 0.3, h = 50 + ((x * 7) % 5) * 12;
      R(sx, SOL - 26 - h, 44, h, '#7a5a8a');
      for (let y = SOL - 22 - h; y < SOL - 40; y += 10) for (let k = 4; k < 40; k += 10) R(sx + k, y, 5, 5, (x + y + k) % 3 ? '#ffe39a' : '#5b4270');
    }
    for (let x = Math.floor((camX * 0.6 + a) / 260) * 260; x - camX * 0.6 < b + 120; x += 260) {   /* half-pipe */
      const sx = x - camX * 0.6;
      c.fillStyle = '#b9c2cc'; c.beginPath(); c.moveTo(sx, SOL - 70); c.quadraticCurveTo(sx + 10, SOL - 32, sx + 50, SOL - 30);
      c.lineTo(sx + 110, SOL - 30); c.quadraticCurveTo(sx + 150, SOL - 32, sx + 160, SOL - 70); c.lineTo(sx + 160, SOL - 26); c.lineTo(sx, SOL - 26); c.fill();
      R(sx - 2, SOL - 72, 6, 3, '#5b5f68'); R(sx + 156, SOL - 72, 6, 3, '#5b5f68');
    }
    for (let x = Math.floor((camX * 0.85 + a) / 180) * 180; x - camX * 0.85 < b + 10; x += 180) {   /* mur de graffitis */
      const sx = x - camX * 0.85, k = (x / 180) % 3 | 0;
      R(sx, SOL - 58, 120, 32, '#c9b8a6'); for (let y = SOL - 54; y < SOL - 26; y += 6) R(sx, y, 120, 1, '#b6a593');
      const cols = [['#ff3d8b', '#2fd0c4'], ['#ffd23f', '#9b6bff'], ['#2fae5a', '#ff7a1a']][k];
      c.fillStyle = cols[0]; c.beginPath(); c.ellipse(sx + 40, SOL - 42, 30, 11, -0.1, 0, Math.PI * 2); c.fill();
      c.fillStyle = cols[1]; c.beginPath(); c.ellipse(sx + 84, SOL - 41, 24, 10, 0.15, 0, Math.PI * 2); c.fill();
      this.factice('ABCDE', sx + 40, SOL - 42, 7, '#ffffff'); this.factice('FGH', sx + 84, SOL - 41, 7, '#1d1f26');
    }
    for (let x = Math.floor((camX + a) / 220) * 220; x - camX < b + 10; x += 220) {   /* lampadaires */
      const sx = x - camX + 150; R(sx, SOL - 90, 3, 64, '#3a3f48'); R(sx - 6, SOL - 92, 12, 4, '#3a3f48'); R(sx - 4, SOL - 88, 8, 2, '#fff2a8');
    }
    c.restore();
  },
  dehorsSkatepark(c, camX, W, H, t, fin) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    const g = c.createLinearGradient(0, 0, 0, SOL); g.addColorStop(0, '#ff9e6b'); g.addColorStop(1, '#ffd3a1');
    c.fillStyle = g; c.fillRect(0, 0, W, SOL);
    for (let i = 0; i < 14; i++) { const x = i * 56 - (camX * 0.3) % 56, h = 50 + (i * 7 % 5) * 12; R(x, SOL - h, 44, h, '#7a5a8a'); }
    R(0, SOL, fin, H - SOL, '#5b5f68'); for (let x = -(camX % 24); x < fin; x += 24) R(x, SOL + 10, 12, 2, '#d6dde6'); R(0, SOL, fin, 2, '#8a9099');
  },
  /* l'entrée du skatepark : grillage, grande arche, rampes */
  facadeSkatepark(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    for (let k = 0; k < 380; k += 6) { R(x - 60 + k, sol - 50, 1, 50, '#8a9099'); }          /* grillage */
    for (let y = sol - 50; y < sol; y += 6) R(x - 60, y, 380, 1, '#8a9099');
    R(x - 60, sol - 52, 380, 3, '#5b5f68');
    R(x + 70, sol - 130, 12, 130, '#3a3f48'); R(x + 178, sol - 130, 12, 130, '#3a3f48');
    R(x + 62, sol - 140, 136, 30, '#1d1f26'); R(x + 64, sol - 138, 132, 26, '#ff3d8b');
    this.texte('SKATEPARK', x + 130, sol - 125, 8, '#ffffff');
    c.fillStyle = '#b9c2cc'; c.beginPath(); c.moveTo(x - 50, sol); c.quadraticCurveTo(x - 10, sol - 4, x, sol - 36); c.lineTo(x + 8, sol - 36); c.lineTo(x + 8, sol); c.fill();
    c.beginPath(); c.moveTo(x + 330, sol); c.quadraticCurveTo(x + 280, sol - 4, x + 270, sol - 36); c.lineTo(x + 262, sol - 36); c.lineTo(x + 262, sol); c.fill();
    for (let k = 0; k < 4; k++) R(x + 214 + k * 10, sol - 14 - (k % 2) * 3, 8, 3, ['#ffd23f', '#2fd0c4', '#ff7a1a', '#9b6bff'][k]);   /* planches posées */
  },
  /* décors posés */
  quarterDecor(x, sol, t) {
    const c = this.c; c.fillStyle = '#b9c2cc';
    c.beginPath(); c.moveTo(x, sol); c.quadraticCurveTo(x + 40, sol - 4, x + 48, sol - 44); c.lineTo(x + 54, sol - 44); c.lineTo(x + 54, sol); c.fill();
    this.R(x + 46, sol - 46, 10, 3, '#5b5f68');
  },
  spectateursUrbains(x, sol, t) {
    const R = this.R.bind(this);
    for (let k = 0; k < 5; k++) {
      const saute = Math.sin(t * 6 + k) > 0.6 ? 3 : 0, col = ['#ff3d8b', '#2fd0c4', '#ffd23f', '#9b6bff', '#ff7a1a'][k];
      R(x + k * 12, sol - 16 - saute, 8, 10, col); R(x + k * 12 + 1, sol - 22 - saute, 6, 6, k % 2 ? '#8a5634' : '#e8b48c'); R(x + k * 12 + 2, sol - 6, 4, 6, '#1d1f26');
    }
  },
  couleursUrbain: { bitume: '#5b5f68' }
});

const couleurSolAvantUrbain = PB.decors.couleurSol, solAvantUrbain = PB.decors.sol;
PB.decors.couleurSol = function (z) { return this.couleursUrbain[z.sol] || couleurSolAvantUrbain.call(this, z); };
PB.decors.sol = function (z, a, b, camX, H, t) {
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
  if (z.sol === 'bitume') {
    R(a, SOL, b - a, H - SOL, '#5b5f68'); R(a, SOL, b - a, 2, '#8a9099');
    for (let x = Math.floor((camX + a) / 4) * 4; x < camX + b; x += 4) R(x - camX, SOL + 3 + (x * 11) % 22, 1, 1, '#4b4f58');
    for (let x = Math.floor((camX + a) / 90) * 90; x < camX + b; x += 90) R(x - camX + 20, SOL + 14, 30, 3, '#ffd23f');
  } else solAvantUrbain.call(this, z, a, b, camX, H, t);
};

const plateformeAvantUrbain = PB.decors.plateforme;
PB.decors.plateforme = function (c, p, camX, t) {
  this.c = c;
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL, x = p.x - camX, y = p.yAct !== undefined ? p.yAct : p.y, w = p.w;
  if (p.type === 'rampe') {                         /* plan incliné + plateau */
    c.fillStyle = '#b9c2cc'; c.beginPath(); c.moveTo(x - 24, SOL); c.lineTo(x, y); c.lineTo(x + w, y); c.lineTo(x + w, SOL); c.fill();
    R(x, y, w, 2, '#5b5f68'); for (let k = x + 4; k < x + w; k += 8) R(k, y + 4, 1, SOL - y - 4, '#a3acb7');
  } else if (p.type === 'rail') {
    R(x, y, w, 2, '#d6dde6'); R(x, y + 2, w, 1, '#8a9099');
    R(x + 3, y + 3, 2, SOL - y - 3, '#3a3f48'); R(x + w - 5, y + 3, 2, SOL - y - 3, '#3a3f48');
  } else if (p.type === 'muret') {
    R(x, y, w, SOL - y, '#a3acb7'); R(x, y, w, 2, '#d6dde6'); this.factice('AB', x + w / 2, y + 8, 5, '#ff3d8b');
  } else plateformeAvantUrbain.call(this, c, p, camX, t);
};

/* ---------------- engins et adversaires ---------------- */
Object.assign(PB.sprites, {
  /* le joueur sur son engin (dans les mini-jeux) */
  engin(c, type, x, pied, P, f, etat) {
    this.c = c; const R = this.R.bind(this);
    const lift = { skate: 3, roller: 2, trottinette: 3, bmx: 9 }[type] || 0;
    if (type === 'trottinette') { R(x + 6, pied - 22, 2, 19, '#5b5f68'); R(x + 3, pied - 23, 8, 2, '#1d1f26'); }
    this.joueur(c, P.id, x, pied - lift, f, etat, P.tenue);
    if (type === 'skate') { R(x - 8, pied - 3, 17, 2, '#ff7a1a'); R(x - 9, pied - 4, 2, 1, '#ff7a1a'); R(x + 8, pied - 4, 2, 1, '#ff7a1a'); R(x - 6, pied - 1, 2, 2, '#ffe066'); R(x + 4, pied - 1, 2, 2, '#ffe066'); }
    else if (type === 'roller') { R(x - 5, pied - 2, 11, 2, '#ff3d8b'); for (let k = -4; k <= 4; k += 3) R(x + k, pied, 2, 2, '#ffe066'); }
    else if (type === 'trottinette') { R(x - 8, pied - 3, 16, 2, '#2f6fd8'); R(x - 9, pied - 2, 3, 3, '#1d1f26'); R(x + 6, pied - 2, 3, 3, '#1d1f26'); }
    else if (type === 'bmx') {
      c.strokeStyle = '#1d1f26'; c.lineWidth = 1.5;
      for (const k of [-8, 8]) { c.beginPath(); c.arc(x + k, pied - 5, 5, 0, Math.PI * 2); c.stroke(); }
      c.strokeStyle = '#e8232b'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 8, pied - 5); c.lineTo(x, pied - 9); c.lineTo(x + 8, pied - 5); c.moveTo(x, pied - 9); c.lineTo(x + 6, pied - 14); c.stroke();
      R(x + 4, pied - 16, 6, 2, '#1d1f26');
    }
  },
  plotChantier(c, x, sol, t) {
    this.c = c; const R = this.R.bind(this);
    c.fillStyle = '#ff7a1a'; c.beginPath(); c.moveTo(x - 6, sol - 1); c.lineTo(x, sol - 16); c.lineTo(x + 6, sol - 1); c.fill();
    R(x - 4, sol - 8, 8, 2, '#ffffff'); R(x - 8, sol - 2, 16, 2, '#1d1f26');
    R(x - 2, sol - 12, 1, 1, '#1d1f26'); R(x + 1, sol - 12, 1, 1, '#1d1f26');   /* petits yeux */
  },
  ballonBasket(c, x, cy, r) {
    c.fillStyle = '#ff7a1a'; c.beginPath(); c.arc(x, cy, r, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#7a3a10'; c.lineWidth = 1; c.beginPath(); c.moveTo(x - r, cy); c.lineTo(x + r, cy); c.moveTo(x, cy - r); c.lineTo(x, cy + r); c.stroke();
  },
  frisbee(c, x, y, t) {
    c.fillStyle = '#2fd0c4'; c.beginPath(); c.ellipse(x, y, 8, 3, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#1fa89e'; c.beginPath(); c.ellipse(x, y + 1, 5, 1.5, 0, 0, Math.PI * 2); c.fill();
    this.c = c; this.R(x - 12 - (Math.floor(t * 10) % 2) * 2, y, 3, 1, 'rgba(255,255,255,0.8)');
  },
  canette(c, x, y, pose) {
    this.c = c; const R = this.R.bind(this);
    if (pose) { R(x - 5, y - 4, 10, 4, '#e8232b'); R(x - 5, y - 4, 2, 4, '#c9cdd2'); return; }
    R(x - 2, y - 9, 5, 9, '#e8232b'); R(x - 2, y - 9, 5, 1, '#c9cdd2'); R(x - 1, y - 6, 3, 2, '#ffffff');
  }
});
PB.jeu.piege_urbain = function (c, o, sx, P, tombeY) {
  const S = PB.sprites;
  if (o.t === 'cornet') S.plotChantier(c, sx, o.sol, P.t);
  else if (o.t === 'ballon') { const cy = this.hautBallon(o, P); S.ombre(c, sx, o.sol, 6 - (o.sol - cy) / 8); S.ballonBasket(c, sx, cy, 6); }
  else if (o.t === 'ballonVol') S.frisbee(c, sx, o.sol - 20 + Math.sin(P.t * 3 + o.x) * 2, P.t);
  else if (o.t === 'glace') {
    if (o.pose) S.canette(c, sx, o.sol, true);
    else { S.ombre(c, sx, o.sol, 3); S.canette(c, sx, tombeY, false); }
  }
};

/* =========================================================
   LES 4 PARCOURS D'OBSTACLES ✏️
   v     = vitesse de l'engin       saut = force du saut
   obs   = les obstacles, dans l'ordre
   ecart = la distance entre deux obstacles
   Obstacles : plot, caisse, banc, rail (à sauter)
               rampe, bosse (te lancent en l'air tout seuls)
   En l'air, une 2e touche = une FIGURE (une vrille). Si tu
   n'as pas fini ta vrille en retombant : CHUTE !
   ========================================================= */
PB.PARCOURS = {
  bmx:         { titre: 'BMX', emoji: '🚲', v: 95, saut: 175, ecart: 110, obs: ['bosse', 'plot', 'rampe', 'caisse', 'bosse', 'banc', 'rampe', 'plot'] },
  trottinette: { titre: 'TROTTINETTE', emoji: '🛴', v: 80, saut: 160, ecart: 105, obs: ['plot', 'plot', 'banc', 'rampe', 'caisse', 'plot', 'banc'] },
  roller:      { titre: 'ROLLER', emoji: '🛼', v: 85, saut: 158, ecart: 92, obs: ['plot', 'plot', 'plot', 'caisse', 'rampe', 'plot', 'plot', 'banc'] },
  skate:       { titre: 'SKATE', emoji: '🛹', v: 88, saut: 168, ecart: 118, obs: ['caisse', 'rampe', 'rail', 'plot', 'rampe', 'banc', 'rail'] }
};
const OBST_URBAINS = {
  plot: { w: 6, h: 8 }, caisse: { w: 12, h: 10 }, banc: { w: 22, h: 11 }, rail: { w: 30, h: 9 },
  rampe: { w: 18, h: 10, lance: 1.3 }, bosse: { w: 22, h: 7, lance: 0.95 }
};
const GRAV_URBAIN = 420, VRILLE = 0.42;

function parcoursUrbain(type) {
  const V = PB.PARCOURS[type];
  return {
    titre: V.titre, emoji: V.emoji, consigne: 'TOUCHE = SAUTE · EN L\'AIR, TOUCHE = FIGURE',
    init(M, P) {
      M.d = 0; M.y = 0; M.vy = 0; M.fig = 0; M.nfig = 0; M.chutes = 0; M.tombe = 0;
      M.v = V.v * (0.92 + 0.06 * P.diff.niveau);
      M.obs = V.obs.map((t, i) => ({ t, x: 150 + i * V.ecart + (i % 3) * 12 }));
      M.L = 150 + V.obs.length * V.ecart + 40;
      M.etoiles = M.obs.filter(o => OBST_URBAINS[o.t].lance).map(o => ({ x: o.x + 46, y: 46, pris: false }));
      M.nEt = 0;
    },
    chute(M) { M.chutes++; M.tombe = 0.8; M.y = 0; M.vy = 0; M.fig = 0; PB.audio.jouer('faux'); },
    maj(M, P, dt, tap) {
      if (M.d >= M.L) { M.apres = (M.apres || 0) + dt; return M.apres > 0.8; }
      if (M.tombe > 0) { M.tombe -= dt; return M.t > 40; }
      M.d += M.v * dt;
      const enLAir = M.y > 0 || M.vy > 0;
      if (enLAir) {
        M.vy -= GRAV_URBAIN * dt; M.y += M.vy * dt;
        if (M.fig > 0) M.fig += dt;
        if (tap && M.fig === 0 && M.y > 6) { M.fig = 0.001; PB.audio.jouer('blip'); }
        if (M.y <= 0) {
          M.y = 0; M.vy = 0;
          if (M.fig > 0 && M.fig < VRILLE) this.chute(M);
          else if (M.fig > 0) { M.nfig++; PB.audio.jouer('foule'); }
          M.fig = 0;
        }
      } else if (tap) { M.vy = V.saut; PB.audio.jouer('saut'); }
      for (const o of M.obs) {
        const O = OBST_URBAINS[o.t], dx = o.x - M.d;
        if (o.vu || dx > 4 || dx < -O.w) continue;
        if (O.lance) { if (M.y <= 0 && M.vy <= 0) { M.vy = V.saut * O.lance; M.y = 0.5; o.vu = true; PB.audio.jouer('saut'); } }
        else if (M.y < O.h && M.tombe <= 0) { o.vu = true; this.chute(M); }
      }
      for (const e of M.etoiles) if (!e.pris && Math.abs(e.x - M.d) < 8 && Math.abs(e.y - (M.y + 10)) < 14) { e.pris = true; M.nEt++; PB.audio.jouer('tic'); }
      return M.t > 40;
    },
    dessin(c, M, P, b) {
      const D = PB.decors, R = D.R.bind(D), S = PB.sprites, sol = b.y + b.h - 12, rx = b.x + 40, X = d => rx + (d - M.d);
      R(b.x, b.y, b.w, b.h, '#ffd3a1');
      for (let k = 0; k < 6; k++) { const bx = b.x + ((k * 50 - M.d * 0.3) % 300 + 300) % 300 - 40; R(bx, b.y + 30, 40, sol - b.y - 30, '#c7a3b8'); }
      R(b.x, sol, b.w, b.h, '#5b5f68'); R(b.x, sol, b.w, 2, '#8a9099');
      for (let k = 0; k < b.w + 30; k += 30) R(b.x + k - (M.d % 30), sol + 5, 14, 2, '#d6dde6');
      for (let k = 0; k < 6; k++) R(X(M.L) + (k % 2) * 4, sol - 30 + k * 5, 4, 5, k % 2 ? '#1d1f26' : '#ffffff');   /* arrivée */
      R(X(M.L) - 1, sol - 34, 2, 34, '#5b5f68');
      for (const o of M.obs) {
        const x = X(o.x); if (x < b.x - 40 || x > b.x + b.w + 10) continue;
        if (o.t === 'plot') { c.fillStyle = '#ff7a1a'; c.beginPath(); c.moveTo(x, sol); c.lineTo(x + 3, sol - 8); c.lineTo(x + 6, sol); c.fill(); R(x + 1, sol - 4, 4, 1, '#ffffff'); }
        else if (o.t === 'caisse') { R(x, sol - 10, 12, 10, '#c98d4e'); R(x, sol - 10, 12, 1, '#e0aa6a'); R(x + 5, sol - 10, 1, 10, '#a8703c'); }
        else if (o.t === 'banc') { R(x, sol - 11, 22, 3, '#2fae5a'); R(x + 2, sol - 8, 2, 8, '#3a3f48'); R(x + 18, sol - 8, 2, 8, '#3a3f48'); }
        else if (o.t === 'rail') { R(x, sol - 9, 30, 2, '#d6dde6'); R(x + 2, sol - 7, 2, 7, '#3a3f48'); R(x + 26, sol - 7, 2, 7, '#3a3f48'); }
        else if (o.t === 'rampe') { c.fillStyle = '#b9c2cc'; c.beginPath(); c.moveTo(x, sol); c.lineTo(x + 18, sol - 10); c.lineTo(x + 18, sol); c.fill(); }
        else if (o.t === 'bosse') { c.fillStyle = '#a8703c'; c.beginPath(); c.ellipse(x + 11, sol, 11, 7, 0, Math.PI, 0); c.fill(); }
      }
      for (const e of M.etoiles) if (!e.pris) S.etoile(c, X(e.x), sol - e.y, '#ffd23f');
      const pied = Math.round(sol - M.y), haut = (PB.CONFIG.PERSOS[P.id] || {}).haut || 32;
      c.save();
      if (M.tombe > 0) { c.translate(rx, pied); c.rotate(1.2); c.translate(-rx, -pied); }
      else if (M.fig > 0) { const cy = pied - haut / 2, a = -Math.min(1, M.fig / VRILLE) * Math.PI * 2; c.translate(rx, cy); c.rotate(a); c.translate(-rx, -cy); }
      S.engin(c, type, rx, pied, P, Math.floor(M.d / 8) % 4, M.y > 0 ? 'saut' : 'debout');
      c.restore();
      D.texte('FIGURES ' + M.nfig + '  ETOILES ' + M.nEt + '  CHUTES ' + M.chutes, b.x + b.w / 2, b.y + 8, 4, '#3a2440');
      if (M.tombe > 0) D.texte('AIE ! CHUTE !', b.x + b.w / 2, b.y + 22, 7, '#e8232b');
      else if (M.fig > 0) D.texte(M.fig < VRILLE ? 'VRILLE…' : 'SUPER !', b.x + b.w / 2, b.y + 22, 7, '#ff3d8b');
      else if (M.d >= M.L) D.texte('ARRIVEE !', b.x + b.w / 2, b.y + 22, 8, '#2fae5a');
    },
    /* or : aucune chute et au moins 2 figures · argent : 1 chute max · bronze : 3 chutes max */
    note(M) {
      const m = M.chutes === 0 && M.nfig + M.nEt >= 2 ? 'or' : M.chutes <= 1 ? 'argent' : M.chutes <= 3 ? 'bronze' : null;
      return { medaille: m, txt: M.nfig + ' FIGURE' + (M.nfig > 1 ? 'S' : '') + ' · ' + M.chutes + ' CHUTE' + (M.chutes > 1 ? 'S' : '') };
    }
  };
}
for (const type in PB.PARCOURS) PB.MINIJEUX[type] = parcoursUrbain(type);

/* l'objet à lancer : le frisbee */
PB.ARMES_SPORT.frisbee = { emoji: '🥏', txt: '🥏 Frisbee ! Lance-le sur les plots et les ballons', halo: 'rgba(47,208,196,0.45)' };
const bonusAvantUrbain = PB.sprites.bonus, projectileAvantUrbain = PB.sprites.projectile;
PB.sprites.bonus = function (c, x, y, type, t) {
  if (type !== 'frisbee') return bonusAvantUrbain.call(this, c, x, y, type, t);
  y = Math.round(y + Math.sin(t * 3) * 2);
  c.fillStyle = PB.ARMES_SPORT.frisbee.halo; c.beginPath(); c.arc(x, y, 12 + Math.sin(t * 5), 0, Math.PI * 2); c.fill();
  this.frisbee(c, x, y, t);
};
PB.sprites.projectile = function (c, x, y, a, age) {
  if (a.type === 'frisbee') return this.frisbee(c, x, y, age);
  return projectileAvantUrbain.call(this, c, x, y, a, age);
};

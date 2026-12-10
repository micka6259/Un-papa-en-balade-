/* =========================================================
   NIVEAU 4 · L'ESPACE 🚀  ✏️
   Étapes : la base de lancement, la Lune (on saute très haut !),
   la station spatiale (sorties en sac-fusée), la planète des
   extraterrestres (champignons-trampolines).
   Mini-jeux : RÉPARER LA FUSÉE et ATTERRIR SUR LA LUNE
   ========================================================= */
window.PB = window.PB || {};
(function () {
  const R = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const rond = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

  /* ---------------- dessins ---------------- */
  const S = {
    fusee(c, x, y, h, flamme, t) {                 /* fusée debout, le bas en (x, y) */
      const w = h * 0.36;
      R(c, x - w / 2, y - h * 0.8, w, h * 0.65, '#f5f5f5'); R(c, x - w / 2, y - h * 0.8, 2, h * 0.65, '#d6dde6');
      c.fillStyle = '#e8232b'; c.beginPath(); c.moveTo(x - w / 2, y - h * 0.8); c.lineTo(x, y - h); c.lineTo(x + w / 2, y - h * 0.8); c.fill();
      c.beginPath(); c.moveTo(x - w / 2, y - h * 0.35); c.lineTo(x - w, y - h * 0.1); c.lineTo(x - w / 2, y - h * 0.15); c.fill();
      c.beginPath(); c.moveTo(x + w / 2, y - h * 0.35); c.lineTo(x + w, y - h * 0.1); c.lineTo(x + w / 2, y - h * 0.15); c.fill();
      rond(c, x, y - h * 0.6, w * 0.25, '#5aa9ff'); R(c, x - w / 2, y - h * 0.15, w, 3, '#5b5f68');
      if (flamme) for (let k = 0; k < 3; k++) R(c, x - w / 4 + k * w / 4 - 1, y - h * 0.15 + 3, w / 4, 4 + Math.abs(Math.sin(t * 20 + k)) * h * 0.25, k % 2 ? '#ffd23f' : '#ff7a1a');
    },
    robot(c, x, sol, t) {
      R(c, x - 6, sol - 13, 12, 9, '#8a9099'); R(c, x - 6, sol - 13, 12, 2, '#c9cdd2');
      R(c, x - 4, sol - 19, 8, 6, '#c9cdd2'); R(c, x - 2, sol - 17, 2, 2, Math.sin(t * 6) > 0 ? '#e8232b' : '#ff9e9e'); R(c, x + 1, sol - 17, 2, 2, '#e8232b');
      R(c, x, sol - 23, 1, 4, '#5b5f68'); R(c, x - 1, sol - 24, 3, 2, '#ffd23f');
      rond(c, x - 4, sol - 2, 2.5, '#1d1f26'); rond(c, x + 4, sol - 2, 2.5, '#1d1f26');
    },
    boulon(c, x, cy, t) {
      c.save(); c.translate(x, cy); c.rotate(t * 3); c.fillStyle = '#9aa3ad'; c.beginPath();
      for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; c.lineTo(Math.cos(a) * 7, Math.sin(a) * 7); } c.fill();
      rond(c, 0, 0, 3, '#5b5f68'); c.restore();
    },
    drone(c, x, y, t) {
      R(c, x - 5, y - 2, 10, 4, '#1d1f26'); R(c, x - 1, y + 2, 2, 2, '#e8232b');
      for (const k of [-9, 5]) R(c, x + k, y - 4, 4 + Math.round(Math.sin(t * 40) * 2), 1, '#c9cdd2');
      R(c, x - 8, y - 3, 1, 2, '#5b5f68'); R(c, x + 7, y - 3, 1, 2, '#5b5f68');
    },
    cle(c, x, y, pose, t) {
      c.save(); c.translate(x, y - 4); c.rotate(pose ? 0 : t * 6);
      R(c, -7, -1, 12, 3, '#c9cdd2'); R(c, 4, -3, 4, 2, '#c9cdd2'); R(c, 4, 2, 4, 2, '#c9cdd2'); R(c, -8, -2, 3, 5, '#9aa3ad');
      c.restore();
    },
    asteroide(c, x, cy, t) {
      c.fillStyle = '#8a7562'; c.beginPath();
      for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + t, r = 6 + (k % 3); c.lineTo(x + Math.cos(a) * r, cy + Math.sin(a) * r); } c.fill();
      rond(c, x - 2, cy - 1, 2, '#6b5a4a'); rond(c, x + 3, cy + 2, 1.5, '#6b5a4a');
    },
    soucoupe(c, x, y, t) {
      c.fillStyle = 'rgba(143,211,255,0.8)'; c.beginPath(); c.ellipse(x, y - 2, 5, 4, 0, Math.PI, 0); c.fill();
      R(c, x - 1, y - 5, 2, 2, '#7bd389');
      c.fillStyle = '#9aa3ad'; c.beginPath(); c.ellipse(x, y, 11, 3, 0, 0, Math.PI * 2); c.fill();
      for (let k = -2; k <= 2; k++) R(c, x + k * 4 - 1, y, 2, 1, Math.sin(t * 8 + k) > 0 ? '#ffd23f' : '#ff3d8b');
    },
    meteorite(c, x, y, pose, t) {
      if (pose) { rond(c, x, y - 3, 4, '#6b5a4a'); R(c, x - 1, y - 10 - Math.sin(t * 3) * 2, 2, 3, 'rgba(160,160,170,0.6)'); return; }
      for (let k = 1; k < 5; k++) rond(c, x - k * 0.5, y - 4 - k * 4, 4 - k * 0.7, k % 2 ? '#ffd23f' : '#ff7a1a');
      rond(c, x, y - 4, 4, '#8a5a3a'); rond(c, x - 1, y - 5, 1.5, '#ff9e6b');
    },
    alien(c, x, sol, t) {
      const g = Math.sin(t * 4) * 1.5;
      c.fillStyle = '#7bd389'; c.beginPath(); c.ellipse(x, sol - 7, 8 + g, 7 - g, 0, Math.PI, 0); c.fill(); R(c, x - 8 - g, sol - 7, 16 + g * 2, 6, '#7bd389');
      R(c, x - 4, sol - 17, 1, 5, '#5fae6e'); R(c, x + 3, sol - 17, 1, 5, '#5fae6e'); rond(c, x - 4, sol - 17, 1.5, '#ff3d8b'); rond(c, x + 3, sol - 17, 1.5, '#ff3d8b');
      rond(c, x, sol - 8, 3, '#ffffff'); rond(c, x + 1, sol - 8, 1.5, '#1d1f26');
    },
    bulle(c, x, cy) { rond(c, x, cy, 7, 'rgba(255,127,191,0.7)'); rond(c, x - 2, cy - 2, 2, 'rgba(255,255,255,0.8)'); },
    fruit(c, x, y, pose, t) {
      rond(c, x, y - 4, 4, '#2fd0c4');
      for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + (pose ? 0 : t * 4); R(c, x + Math.cos(a) * 5 - 1, y - 4 + Math.sin(a) * 5 - 1, 2, 2, '#9b6bff'); }
    },
    etoileJet(c, x, y, t) { c.save(); c.translate(x, y); c.rotate(t * 2); PB.sprites.etoile(c, 0, 0, '#ffe066'); c.restore(); }
  };

  /* ---------------- les décors ---------------- */
  PB.theme('baseSpatiale', {
    ciel: ['#5aa9ff', '#c9ecff'],
    couches: [{ type: 'montagnes', col: '#9fb4c9', col2: '#ffffff', h: 60, per: 160, k: 0.2 },
      { type: 'immeubles', col: '#d6dde6', col2: '#9fb9d0', h: 50, per: 70, k: 0.45 }],
    plus(c, Rr, a, b, camX, t, bas) {
      for (let x = Math.floor((camX * 0.7 + a) / 360) * 360; x - camX * 0.7 < b + 60; x += 360) {
        const sx = x - camX * 0.7 + 80;
        R(c, sx - 26, bas - 80, 4, 80, '#e8232b'); for (let y = bas - 80; y < bas; y += 8) R(c, sx - 30, y, 12, 1, '#e8232b');
        S.fusee(c, sx, bas, 70, false, t);
      }
    }
  });
  PB.theme('lune', {
    ciel: ['#05060f', '#1d2440'], etoiles: true,
    couches: [{ type: 'crateres', col: '#8a8d96', col2: '#6f727b', h: 22, per: 140, k: 0.3 }],
    plus(c, Rr, a, b, camX, t) {                       /* la Terre au loin */
      const x = a + ((300 - camX * 0.03) % 500 + 500) % 500; rond(c, x, 30, 14, '#2f6fd8'); c.fillStyle = '#2fae5a'; c.beginPath(); c.ellipse(x - 3, 27, 6, 4, 0.5, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(x + 6, 35, 4, 3, 0, 0, Math.PI * 2); c.fill();
      R(c, x - 10, 22, 8, 2, 'rgba(255,255,255,0.7)');
    }
  });
  PB.theme('station', {
    ciel: ['#e8eef5', '#c9d3df'],
    plus(c, Rr, a, b, camX, t, bas) {
      for (let x = Math.floor((camX * 0.9 + a) / 120) * 120; x - camX * 0.9 < b + 40; x += 120) {
        const sx = x - camX * 0.9 + 50;
        rond(c, sx, 50, 24, '#8a9099'); rond(c, sx, 50, 20, '#05060f');
        for (let k = 0; k < 6; k++) R(c, sx - 14 + (k * 7) % 28, 36 + (k * 11) % 28, 1, 1, '#ffffff');
        if ((x / 120) % 3 === 0) { rond(c, sx + 6, 58, 8, '#2f6fd8'); rond(c, sx + 4, 56, 3, '#2fae5a'); }
        R(c, sx + 40, 10, 3, bas - 10, '#b9c2cc'); R(c, sx + 36, bas - 40, 12, 20, '#2b2e45'); R(c, sx + 38, bas - 37, 3, 2, Math.sin(t * 5 + x) > 0 ? '#7bd389' : '#e8232b'); R(c, sx + 43, bas - 37, 3, 2, '#ffd23f');
      }
      R(c, a, 0, b - a, 6, '#8a9099'); R(c, a, bas - 4, b - a, 4, '#8a9099');
    }
  });
  PB.theme('planete', {
    ciel: ['#3a1f6b', '#ff7fbf'], etoiles: true,
    couches: [{ type: 'planetes', per: 130, k: 0.08, cols: ['#ffd23f', '#2fd0c4', '#ff9e6b'] },
      { type: 'collines', col: '#7b4fe0', h: 34, per: 150, k: 0.3 },
      { type: 'fleurs', h: 60, per: 110, k: 0.55, cols: ['#2fd0c4', '#ffd23f', '#ff3d8b'] }]
  });
  Object.assign(PB.SOLS, {
    solBase: { base: '#9aa3ad', haut: '#d6dde6', motif: 'carreaux', cols: ['#7d858f'], n: 24 },
    lune: { base: '#b9bcc4', haut: '#d6d8de', motif: 'crateres', cols: ['#9a9da6', '#a7aab2'], n: 20 },
    solStation: { base: '#d6dde6', haut: '#ffffff', motif: 'carreaux', cols: ['#b9c2cc'], n: 20 },
    solAlien: { base: '#7b4fe0', haut: '#c9a6ff', motif: 'taches', cols: ['#9b6bff', '#2fd0c4'] }
  });
  PB.BLOCS.lune = { face: '#9a9da6', dessus: '#c9ccd2', motif: 'taches' };
  Object.assign(PB.decors, {
    d_fuseeGeante(x, sol, t) { S.fusee(this.c, x, sol, 110, Math.sin(t * 2) > 0, t); this.texte('BRAVO !', x, sol - 124, 9, '#ff3d8b'); },
    d_drapeauLune(x, sol, t) { R(this.c, x, sol - 40, 2, 40, '#c9cdd2'); R(this.c, x + 2, sol - 40, 18, 11, '#2f6fd8'); PB.sprites.etoile(this.c, x + 11, sol - 34, '#ffe066'); },
    d_champignon(x, sol, t) { const c = this.c; R(c, x - 4, sol - 30, 8, 30, '#f5f0e6'); c.fillStyle = '#2fd0c4'; c.beginPath(); c.ellipse(x, sol - 30, 22, 12, 0, Math.PI, 0); c.fill(); rond(c, x - 8, sol - 36, 3, '#ffffff'); rond(c, x + 9, sol - 38, 2, '#ffffff'); }
  });

  const portes = {
    base: { style: 'batiment', texte: 'BASE SPATIALE', col: '#2f6fd8', mur: '#e8eef5', deco: (D, c, Rr, x, sol, t) => { S.fusee(c, x + 290, sol, 120, false, t); R(c, x + 254, sol - 130, 4, 130, '#e8232b'); } },
    lune: { style: 'arche', texte: 'LA LUNE', col: '#1d2440', mur: '#c9ccd2', deco: (D, c, Rr, x, sol, t) => { S.fusee(c, x + 20, sol, 70, false, t); D.d_drapeauLune(x + 240, sol, t); } },
    station: { style: 'batiment', texte: 'STATION', col: '#1d2440', mur: '#d6dde6', deco: (D, c, Rr, x, sol, t) => { R(c, x - 50, sol - 60, 360, 4, '#ffd23f'); for (let k = 0; k < 4; k++) R(c, x - 40 + k * 100, sol - 110, 60, 20, '#2f6fd8'); } },
    planete: { style: 'arche', texte: 'PLANETE ZORG', col: '#7b4fe0', mur: '#2fd0c4', deco: (D, c, Rr, x, sol, t) => { S.alien(c, x + 30, sol, t); S.alien(c, x + 240, sol, t + 1); D.d_champignon(x + 300, sol, t); } }
  };
  for (const id in portes) PB.facade(id, portes[id]);
  PB.dehors('base', { ciel: ['#5aa9ff', '#c9ecff'], couches: [{ type: 'montagnes', col: '#9fb4c9', col2: '#ffffff', h: 60, per: 160, k: 0.2 }], sol: { base: '#9aa3ad', haut: '#d6dde6', motif: 'carreaux', cols: ['#7d858f'], n: 24 } });
  PB.dehors('lune', { ciel: ['#05060f', '#1d2440'], etoiles: true, couches: [{ type: 'crateres', col: '#8a8d96', col2: '#6f727b', h: 22, per: 140, k: 0.3 }], sol: PB.SOLS.lune });
  PB.dehors('station', { ciel: ['#05060f', '#141a3a'], etoiles: true, couches: [{ type: 'planetes', per: 160, k: 0.05 }], sol: PB.SOLS.solStation });
  PB.dehors('planete', { ciel: ['#3a1f6b', '#ff7fbf'], etoiles: true, couches: [{ type: 'collines', col: '#7b4fe0', h: 34, per: 150, k: 0.3 }], sol: PB.SOLS.solAlien });

  PB.pieges('base', { cornet: S.robot, ballon: S.boulon, vol: S.drone, tombe: S.cle });
  PB.pieges('lune', { cornet: S.robot, ballon: S.asteroide, vol: S.soucoupe, tombe: S.meteorite });
  PB.pieges('station', { cornet: S.robot, ballon: S.boulon, vol: S.drone, tombe: S.cle });
  PB.pieges('planete', { cornet: S.alien, ballon: S.bulle, vol: S.soucoupe, tombe: S.fruit });
  PB.ajouterArme('etoileJet', { emoji: '⭐', txt: '⭐ Étoiles filantes ! Lance-les sur les robots', halo: 'rgba(255,224,102,0.45)', dessin: (c, x, y, t) => S.etoileJet(c, x, y, t) });

  /* ---------------- les mini-jeux ---------------- */
  PB.MINIJEUX.reparation = PB.mjTiming({
    titre: 'REPARER LA FUSEE', emoji: '🔧', consigne: 'TOUCHE QUAND LA CLE EST SUR LE BOULON DORE', unite: 'BOULONS', bravo: 'SERRE !',
    dessin(c, M, P, b, X, D, Rr) {
      R(c, b.x, b.y, b.w, b.h, '#1d2440'); for (let k = 0; k < 20; k++) R(c, b.x + (k * 37) % b.w, b.y + (k * 23) % b.h, 1, 1, '#ffffff');
      R(c, b.x + 6, b.y + 30, b.w - 12, 34, '#f5f5f5'); R(c, b.x + 6, b.y + 30, b.w - 12, 4, '#e8232b'); R(c, b.x + 6, b.y + 60, b.w - 12, 4, '#e8232b');
      for (let k = 0; k < 12; k++) R(c, b.x + 12 + k * 17, b.y + 46, 3, 3, '#c9cdd2');
      S.boulon(c, X(M.z), b.y + 47, 0); rond(c, X(M.z), b.y + 47, 3, '#ffd23f');
      c.save(); c.translate(X(M.u), b.y + 47); c.rotate(-0.6); R(c, -2, -22, 4, 18, '#9aa3ad'); R(c, -5, -6, 10, 6, '#9aa3ad'); R(c, -2, -6, 4, 3, '#f5f5f5'); c.restore();
      PB.barreTiming(M, b, X, Rr);
    }
  });
  PB.MINIJEUX.atterrissage = {
    titre: 'ATTERRIR SUR LA LUNE', emoji: '🌙', consigne: 'TOUCHE = MOTEUR · POSE-TOI TOUT DOUCEMENT',
    init(M, P) { M.y = 0; M.vy = 8; M.g = 32 + 6 * P.diff.niveau; M.fuel = 14; M.etat = 'vol'; M.te = 0; M.flamme = 0; M.choc = 0; },
    maj(M, P, dt, tap) {
      M.te += dt;
      if (M.etat === 'vol') {
        if (tap && M.fuel > 0) { M.vy -= 16; M.fuel--; M.flamme = 0.25; PB.audio.jouer('blip'); }
        M.flamme = Math.max(0, M.flamme - dt); M.vy += M.g * dt; M.y += M.vy * dt;
        if (M.y < 0) { M.y = 0; M.vy = Math.max(0, M.vy); }
        if (M.y >= 64) { M.y = 64; M.choc = M.vy; M.etat = 'pose'; M.te = 0; PB.audio.jouer(M.vy < 36 ? 'foule' : 'faux'); }
      } else if (M.te > 1.4) return true;
      return M.t > 40;
    },
    dessin(c, M, P, b) {
      const D = PB.decors, sol = b.y + b.h - 12, x = b.x + b.w / 2;
      R(c, b.x, b.y, b.w, b.h, '#05060f'); for (let k = 0; k < 30; k++) R(c, b.x + (k * 37) % b.w, b.y + (k * 17) % (b.h - 20), 1, 1, '#ffffff');
      R(c, b.x, sol, b.w, 12, '#b9bcc4'); R(c, x - 16, sol - 2, 32, 3, '#ffd23f'); R(c, x - 18, sol - 2, 2, 3, '#e8232b'); R(c, x + 16, sol - 2, 2, 3, '#e8232b');
      const y = b.y + 6 + M.y / 64 * (sol - b.y - 8);
      if (M.etat === 'pose' && M.choc >= 36) { for (let k = 0; k < 10; k++) { const a = k * 0.63; R(c, x + Math.cos(a) * 12 * Math.min(1, M.te * 3) - 2, sol - 8 + Math.sin(a) * 8 * Math.min(1, M.te * 3), 4, 4, k % 2 ? '#ff7a1a' : '#ffd23f'); } }
      else S.fusee(c, x, y, 26, M.flamme > 0, P.t);
      R(c, b.x + 6, b.y + 6, 50, 4, 'rgba(255,255,255,0.25)'); R(c, b.x + 6, b.y + 6, 50 * M.fuel / 14, 4, '#7bd389'); D.texte('ESSENCE', b.x + 31, b.y + 14, 3, '#ffffff');
      const v = Math.round(M.etat === 'vol' ? M.vy : M.choc);
      D.texte('VITESSE ' + Math.max(0, v), b.x + b.w - 40, b.y + 8, 4, v < 16 ? '#7bd389' : v < 36 ? '#ffd23f' : '#ff6b8b');
      if (M.etat === 'pose') D.texte(M.choc < 16 ? 'PARFAIT !' : M.choc < 36 ? 'POSE !' : 'BOUM !', x, b.y + 28, 9, M.choc < 36 ? '#7bd389' : '#ff6b8b');
    },
    note(M) { const v = M.choc; return { medaille: v < 16 ? 'or' : v < 26 ? 'argent' : v < 36 ? 'bronze' : null, txt: v < 36 ? 'POSE A LA VITESSE ' + Math.round(v) : 'TROP VITE : BOUM !' }; }
  };

  /* ---------------- encore des mini-jeux (avec les moules de mondes.js) ✏️ ---------------- */
  const NUIT = { ciel: '#1d2440', sol: '#5b5f68' }, LUNE = { ciel: '#2b3150', sol: '#b9bcc4' }, ZORG = { ciel: '#3a1f6b', sol: '#5b3aa8' };
  PB.MINIJEUX.decollage = PB.jeuTapeVite(Object.assign({ titre: 'LE DECOLLAGE', emoji: '🚀', consigne: 'TAPE TRES VITE POUR ALLUMER LES MOTEURS !', bravo: 'DECOLLAGE !', rate: 'PAS ASSEZ DE GAZ…', mode: 'monte', perso: '🚀', but: '⭐' }, NUIT));
  PB.MINIJEUX.etoilesFilantes = PB.jeuAttrape(Object.assign({ titre: 'LES ETOILES FILANTES', emoji: '🌠', unite: 'ETOILES', panier: '🧺', objets: ['⭐', '🌟', '✨'] }, NUIT));
  PB.MINIJEUX.cailloux = PB.jeuAttrape(Object.assign({ titre: 'LES CAILLOUX DE LUNE', emoji: '🌑', unite: 'CAILLOUX', panier: '🛒', objets: ['🌕', '💎', '🌖'] }, LUNE));
  PB.MINIJEUX.drapeau = PB.jeuViser(Object.assign({ titre: 'PLANTER LE DRAPEAU', emoji: '🚩', consigne: 'TOUCHE QUAND LE DRAPEAU EST SOUS LE CRATERE', unite: 'DRAPEAUX', bravo: 'PLANTE !', cible: '🕳️', curseur: '🚩' }, LUNE));
  PB.MINIJEUX.amarrage = PB.jeuViser(Object.assign({ titre: 'L\'AMARRAGE', emoji: '🛰️', consigne: 'TOUCHE QUAND LA FUSEE EST SOUS LA STATION', unite: 'AMARRAGES', bravo: 'CLAC ! ACCROCHE', cible: '🛰️', curseur: '🚀' }, NUIT));
  PB.MINIJEUX.repas = PB.jeuAttrape(Object.assign({ titre: 'LE REPAS QUI FLOTTE', emoji: '🍕', unite: 'BOUCHEES', panier: '🥣', objets: ['🍎', '🍕', '🥕', '🧃'], bravo: 'MIAM !' }, { ciel: '#e8eef5', sol: '#8a9099' }));
  PB.MINIJEUX.velo = PB.jeuTapeVite(Object.assign({ titre: 'LE VELO DE L\'ESPACE', emoji: '🚴', consigne: 'PEDALE ! TAPE TRES VITE POUR RESTER EN FORME', bravo: 'EN PLEINE FORME !', mode: 'course', perso: '🚴', but: '🏁' }, { ciel: '#e8eef5', sol: '#8a9099' }));
  PB.MINIJEUX.cristaux = PB.jeuEmpile(Object.assign({ titre: 'LA TOUR DE CRISTAUX', emoji: '💎', unite: 'CRISTAUX', bravo: 'QUI BRILLE !', couleurs: ['#c9a6ff', '#7b4fe0', '#2fd0c4', '#ff7fbf'], sommet: '💎' }, ZORG));
  PB.MINIJEUX.fruitsAlien = PB.jeuAttrape(Object.assign({ titre: 'LES FRUITS DE ZORG', emoji: '🍇', unite: 'FRUITS', panier: '👽', objets: ['🍇', '🍒', '🍑', '🍐'], bravo: 'MERCI !' }, ZORG));
  PB.MINIJEUX.soucoupe = PB.jeuViser(Object.assign({ titre: 'LA SOUCOUPE', emoji: '🛸', consigne: 'TOUCHE QUAND LE RAYON EST SOUS LE COPAIN', unite: 'COPAINS', bravo: 'BIP BIP !', cible: '👽', curseur: '🛸' }, ZORG));

  /* ---------------- la musique (inventée) ---------------- */
  PB.MUSIQUES.espace = {
    tempo: 112, lead: 'triangle', volLead: 0.09,
    melodie: ['A4 C5 E5 A5 . E5 C5 .', 'G4 B4 D5 G5 . D5 B4 .', 'F4 A4 C5 F5 . C5 A4 .', 'E5 - - . G#4 . B4 .',
      'A5 . G5 . E5 . C5 .', 'D5 . E5 . G5 . A5 .', 'F5 . E5 . D5 . B4 .', 'A4 - - . . . E4 .'],
    basse: ['A2 . . . E3 . . .', 'G2 . . . D3 . . .', 'F2 . . . C3 . . .', 'E2 . . . B2 . . .',
      'A2 . . . E3 . . .', 'D2 . . . A2 . . .', 'F2 . . . E2 . . .', 'A2 . . . E3 . . .'],
    batterie: 'k . . . s . . h'
  };

  /* ---------------- les étapes ---------------- */
  const metal = (x, y, w) => ({ x, y, w, type: 'bloc', look: 'metal' });
  const caisse = (x, y, w) => ({ x, y, w, type: 'bloc', look: 'caisse' });
  const E = { monde: 4, arme: 'etoileJet', musique: 'espace', couleurs: ['#1d2440', '#ffe066'] };
  const Z = (sol, motif, fond, bas) => ({ sol, motif, fond, bas });

  PB.ajouterEtape(Object.assign({ id: 'base', nom: 'La base', ville: 'La base de lancement', emoji: '🚀', dialogue: [
    { qui: 'Fiston', texte: 'Papa, regarde ! Une vraie fusée ! On va dans l\'espace ?' },
    { qui: 'Papa', texte: 'Oui ! Mais d\'abord, il faut aider les ingénieurs à réparer la fusée 🔧' },
    { qui: 'Papa', texte: 'Devant le panneau ÉPREUVE : touche quand la clé est sur le boulon doré !' },
    { qui: 'Fiston', texte: 'Attention aux petits robots, aux boulons qui rebondissent et aux drones !' }
  ] }, E), {
    zones: PB.zones8(Array(8).fill(Z('solBase', 'baseSpatiale', '#c9ecff', '#9fb9d0'))),
    epreuves: [{ x: 2450, jeu: 'reparation' }, { x: 3650, jeu: 'decollage' }, { x: 4850, jeu: 'etoilesFilantes' }],
    plateformes: [metal(900, 132, 40), caisse(1200, 124, 30), metal(1650, 118, 44), { x: 2000, w: 30, type: 'trampoline' },
      metal(3000, 114, 44), caisse(3300, 128, 30), metal(3900, 120, 50), caisse(4500, 126, 30), metal(5000, 108, 44), caisse(5400, 128, 30)],
    dore: { x: 5018, h: 86 },
    decors: [{ type: 'd_fuseeGeante', x: 6300 }]
  });

  PB.ajouterEtape(Object.assign({ id: 'lune', nom: 'La Lune', ville: 'Tout là-haut', emoji: '🌙', dialogue: [
    { qui: 'Papa', texte: 'Nous voilà sur la Lune ! Ici on est tout léger : on saute très haut et très lentement 🌙' },
    { qui: 'Fiston', texte: 'Waouh ! Mais d\'abord il faut poser la fusée…' },
    { qui: 'Papa', texte: 'Touche l\'écran pour allumer le moteur et freiner. Pose-toi tout doucement sur la plateforme jaune !' },
    { qui: 'Fiston', texte: 'Et gare aux météorites qui tombent et aux soucoupes volantes !' }
  ] }, E), {
    gravite: 0.7,
    zones: PB.zones8(Array(8).fill(Z('lune', 'lune', '#05060f', '#8a8d96'))),
    epreuves: [{ x: 1750, jeu: 'atterrissage' }, { x: 3150, jeu: 'cailloux' }, { x: 4700, jeu: 'drapeau' }],
    plateformes: [{ x: 1000, y: 120, w: 40, type: 'bloc', look: 'lune' }, { x: 2400, y: 104, w: 44, type: 'bloc', look: 'lune' }, { x: 2800, y: 84, w: 40, type: 'bloc', look: 'lune' },
      { x: 3500, y: 118, w: 50, type: 'bloc', look: 'lune' }, { x: 4200, y: 96, w: 40, type: 'bloc', look: 'lune' }, { x: 4900, y: 112, w: 44, type: 'bloc', look: 'lune' }, { x: 5500, y: 100, w: 40, type: 'bloc', look: 'lune' }],
    dore: { x: 2818, h: 126 },     /* très haut : profite de la Lune pour sauter ! */
    decors: [{ type: 'd_drapeauLune', x: 3300 }, { type: 'd_fuseeGeante', x: 6300 }]
  });

  PB.ajouterEtape(Object.assign({ id: 'station', nom: 'La station', ville: 'La station spatiale', emoji: '🛰️', dialogue: [
    { qui: 'Fiston', texte: 'On est dans la station spatiale ! Il y a des hublots partout !' },
    { qui: 'Papa', texte: 'Pour passer d\'un module à l\'autre, on sort dans l\'espace avec le sac-fusée 🚀' },
    { qui: 'Papa', texte: 'Ramasse le sac-fusée juste avant le vide, puis touche l\'écran pour voler !' },
    { qui: 'Fiston', texte: 'Et j\'évite les débris qui flottent tout en bas !' }
  ] }, E), {
    zones: PB.zones8(Array(8).fill(Z('solStation', 'station', '#e8eef5', '#8a9099'))),
    epreuves: [{ x: 1850, jeu: 'amarrage' }, { x: 3650, jeu: 'repas' }, { x: 5500, jeu: 'velo' }],
    vols: [{ x: 2300, w: 460 }, { x: 4600, w: 480 }],
    vol: {
      engin(c, cx, y, t) { R(c, cx - 10, y - 18, 7, 14, '#d6dde6'); R(c, cx - 10, y - 18, 7, 2, '#e8232b'); for (let k = 0; k < 2; k++) R(c, cx - 9 + k * 3, y - 4, 2, 4 + Math.abs(Math.sin(t * 25 + k)) * 6, k ? '#ffd23f' : '#ff7a1a'); },
      bonus(c, x, y, t) { R(c, x - 4, y - 7, 8, 13, '#d6dde6'); R(c, x - 4, y - 7, 8, 2, '#e8232b'); R(c, x - 3, y + 6, 2, 3, '#ff7a1a'); R(c, x + 1, y + 6, 2, 3, '#ffd23f'); },
      vide(c, x, w, H, t) {
        const SOL = PB.CONFIG.SOL; R(c, x, 0, w, H, '#05060f');
        for (let k = 0; k < w / 6; k++) R(c, x + (k * 37) % w, (k * 23) % (SOL + 20), 1, 1, '#ffffff');
        for (let k = 8; k < w - 8; k += 22) { c.save(); c.translate(x + k, SOL - 4 + Math.sin(t * 2 + k) * 2); c.rotate(t + k); R(c, -4, -2, 8, 4, '#8a9099'); R(c, -1, -4, 2, 8, '#5b5f68'); c.restore(); }
        R(c, x, 0, 3, H, '#8a9099'); R(c, x + w - 3, 0, 3, H, '#8a9099');
      },
      mots: [['🧹 Balai de sorcière ! Tu vas pouvoir voler', '🚀 Sac-fusée ! Tu vas pouvoir voler dans l\'espace'], ['🧹 Décollage ! Touche l\'écran pour voler · gare aux ronces', '🚀 Sortie dans l\'espace ! Touche l\'écran pour voler · gare aux débris'],
        ['😱 Pas de balai pour traverser le ravin !', '😱 Pas de sac-fusée pour traverser le vide !'], ['LES RONCES PIQUENT !', 'AIE, LES DEBRIS !']]
    },
    plateformes: [metal(950, 128, 40), metal(1300, 116, 44), caisse(1700, 126, 30), metal(3100, 110, 44), caisse(3500, 128, 30), metal(3900, 118, 50), metal(5300, 112, 44)],
    bonus: [{ x: 2160, h: 12, type: 'balai' }, { x: 4460, h: 12, type: 'balai' }],
    dore: { x: 3118, h: 84 },
    decors: [{ type: 'd_fuseeGeante', x: 6300 }]
  });

  PB.ajouterEtape(Object.assign({ id: 'planete', nom: 'Planète Zorg', ville: 'Chez les extraterrestres', emoji: '👽', dialogue: [
    { qui: 'Fiston', texte: 'Une planète toute violette ! Et les extraterrestres sont tout verts !' },
    { qui: 'Papa', texte: 'Ils sont farceurs mais gentils. Saute sur les gros champignons : ils font trampoline !' },
    { qui: 'Fiston', texte: 'Ici on est un peu plus léger que sur Terre, je saute haut ! 👽' }
  ] }, E), {
    gravite: 0.8,
    zones: PB.zones8(Array(8).fill(Z('solAlien', 'planete', '#3a1f6b', '#5b3aa8'))),
    epreuves: [{ x: 1800, jeu: 'cristaux' }, { x: 3300, jeu: 'fruitsAlien' }, { x: 4800, jeu: 'soucoupe' }],
    plateformes: [{ x: 1000, y: 124, w: 40, type: 'bloc', look: 'alien' }, { x: 1500, w: 30, type: 'trampoline' }, { x: 2200, y: 110, w: 44, type: 'bloc', look: 'alien' },
      { x: 2900, w: 30, type: 'trampoline' }, { x: 3600, y: 100, w: 40, type: 'bloc', look: 'alien' }, { x: 4300, w: 30, type: 'trampoline' }, { x: 5000, y: 116, w: 50, type: 'bloc', look: 'alien' }, { x: 5600, w: 30, type: 'trampoline' }],
    dore: { x: 3618, h: 100 },
    decors: [{ type: 'd_champignon', x: 1520 }, { type: 'd_champignon', x: 2920 }, { type: 'd_champignon', x: 4320 }, { type: 'd_champignon', x: 5620 }, { type: 'd_fuseeGeante', x: 6300 }]
  });
})();

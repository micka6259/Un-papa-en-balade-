/* =========================================================
   NIVEAU 5 · LE GRAND VOYAGE ✈️  ✏️
   Étapes : l'aéroport, le train, le bateau (on nage dans la mer),
   la montgolfière (on vole au-dessus des nuages).
   Mini-jeux : FAIRE SA VALISE et ATTRAPER LE TRAIN
   ========================================================= */
window.PB = window.PB || {};
(function () {
  const R = PB.px, rond = PB.rond;

  /* ---------------- dessins ---------------- */
  const S = {
    avion(c, x, y, s, col) {                         /* petit avion de ligne vu de côté */
      R(c, x - 14 * s, y - 2 * s, 28 * s, 5 * s, col || '#ffffff'); rond(c, x + 14 * s, y + 0.5 * s, 2.5 * s, col || '#ffffff');
      R(c, x - 14 * s, y - 8 * s, 4 * s, 7 * s, '#2f6fd8'); R(c, x - 3 * s, y + 1 * s, 10 * s, 3 * s, '#c9cdd2');
      for (let k = 0; k < 6; k++) R(c, x - 8 * s + k * 3.5 * s, y - 1 * s, 1.5 * s, 1.5 * s, '#5aa9ff');
    },
    valiseFolle(c, x, sol, t) {
      const b = Math.abs(Math.sin(t * 8)) * 2;
      R(c, x - 7, sol - 15 - b, 14, 11, '#e8232b'); R(c, x - 7, sol - 15 - b, 14, 2, '#ff6b6b'); R(c, x - 3, sol - 18 - b, 6, 3, '#1d1f26');
      R(c, x - 4, sol - 11 - b, 2, 2, '#ffffff'); R(c, x + 2, sol - 11 - b, 2, 2, '#ffffff'); R(c, x - 3, sol - 10 - b, 1, 1, '#1d1f26'); R(c, x + 3, sol - 10 - b, 1, 1, '#1d1f26');
      rond(c, x - 4, sol - 2, 2, '#1d1f26'); rond(c, x + 4, sol - 2, 2, '#1d1f26');
    },
    ballonPlage(c, x, cy, t) {
      const cols = ['#e8232b', '#ffffff', '#2f6fd8', '#ffd23f'];
      for (let k = 0; k < 4; k++) { c.fillStyle = cols[k]; c.beginPath(); c.moveTo(x, cy); c.arc(x, cy, 7, k * Math.PI / 2 + t, (k + 1) * Math.PI / 2 + t); c.fill(); }
    },
    oiseau(c, x, y, t, col) {
      const a = Math.sin(t * 12) * 4;
      R(c, x - 4, y - 1, 9, 4, col || '#c9cdd2'); R(c, x + 4, y - 3, 4, 4, col || '#c9cdd2'); R(c, x + 8, y - 2, 3, 1, '#ff9e1a'); R(c, x + 6, y - 2, 1, 1, '#1d1f26');
      R(c, x - 2, y - 1 - a, 6, 2, '#9aa3ad'); R(c, x - 2, y - 1 - a / 2, 3, Math.abs(a / 2) + 1, '#9aa3ad');
    },
    sacTombe(c, x, y, pose, t) {
      if (pose) { R(c, x - 6, y - 5, 12, 5, '#2fae5a'); R(c, x - 6, y - 5, 12, 1, '#7bd389'); return; }
      R(c, x - 5, y - 11, 10, 11, '#2fae5a'); R(c, x - 5, y - 11, 10, 2, '#7bd389'); R(c, x - 3, y - 14, 6, 3, '#1d1f26'); R(c, x - 2, y - 7, 4, 3, '#238a47');
    },
    chariot(c, x, sol, t) {
      R(c, x - 8, sol - 6, 16, 2, '#8a9099'); R(c, x + 6, sol - 18, 2, 12, '#8a9099'); R(c, x + 3, sol - 19, 6, 2, '#5b5f68');
      R(c, x - 7, sol - 14, 10, 8, '#c98d4e'); R(c, x - 5, sol - 18, 7, 4, '#2f6fd8');
      rond(c, x - 6, sol - 2, 2, '#1d1f26'); rond(c, x + 5, sol - 2, 2, '#1d1f26');
    },
    crabe(c, x, sol, t) {
      const p = Math.sin(t * 10) > 0 ? 1 : 0;
      c.fillStyle = '#ff6b4a'; c.beginPath(); c.ellipse(x, sol - 5, 7, 4, 0, Math.PI, 0); c.fill(); R(c, x - 7, sol - 5, 14, 2, '#ff6b4a');
      R(c, x - 10, sol - 8 - p, 3, 3, '#ff6b4a'); R(c, x + 7, sol - 8 + p, 3, 3, '#ff6b4a');
      R(c, x - 3, sol - 11, 1, 3, '#1d1f26'); R(c, x + 2, sol - 11, 1, 3, '#1d1f26');
      for (let k = -2; k <= 2; k++) if (k) R(c, x + k * 3, sol - 3, 1, 3, '#d9503a');
    },
    bouee(c, x, cy, t) {
      c.strokeStyle = '#ffffff'; c.lineWidth = 4; c.beginPath(); c.arc(x, cy, 5, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = '#e8232b'; c.beginPath(); for (let k = 0; k < 4; k += 2) { c.moveTo(x + Math.cos(k * Math.PI / 2) * 5, cy + Math.sin(k * Math.PI / 2) * 5); c.arc(x, cy, 5, k * Math.PI / 2, (k + 1) * Math.PI / 2); } c.stroke();
    },
    poisson(c, x, y, pose, t) {
      c.save(); c.translate(x, y - 4); c.rotate(pose ? 0 : Math.PI / 2);
      c.fillStyle = '#5aa9ff'; c.beginPath(); c.ellipse(0, 0, 6, 3, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(-5, 0); c.lineTo(-9, -3); c.lineTo(-9, 3); c.fill(); R(c, 2, -1, 1, 1, '#1d1f26');
      c.restore();
    },
    buisson(c, x, sol, t) {
      rond(c, x, sol - 6, 7, '#3f8f3a'); rond(c, x - 5, sol - 4, 5, '#4fa04a'); rond(c, x + 5, sol - 4, 5, '#4fa04a');
      for (let k = 0; k < 6; k++) R(c, x - 8 + k * 3, sol - 12 + (k % 2) * 3, 1, 2, '#e8e2d8');
      R(c, x - 3, sol - 8, 2, 2, '#ffffff'); R(c, x + 1, sol - 8, 2, 2, '#ffffff'); R(c, x - 2, sol - 7, 1, 1, '#1d1f26'); R(c, x + 2, sol - 7, 1, 1, '#1d1f26');
    },
    ballonRouge(c, x, cy, t) { c.fillStyle = '#e8232b'; c.beginPath(); c.ellipse(x, cy, 6, 7, 0, 0, Math.PI * 2); c.fill(); R(c, x - 3, cy - 4, 2, 2, '#ff9e9e'); R(c, x, cy + 7, 1, 6, '#5b5f68'); },
    lest(c, x, y, pose, t) {
      R(c, x - 5, y - 9, 10, 9, '#c9a46a'); R(c, x - 3, y - 11, 6, 2, '#a8803c'); R(c, x - 1, y - 13, 2, 2, '#8a6a2a');
      if (!pose) R(c, x, y - 22, 1, 9, '#5b5f68');
    },
    avionPapier(c, x, y, t) {
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x + 8, y); c.lineTo(x - 7, y - 5); c.lineTo(x - 4, y); c.lineTo(x - 7, y + 4); c.fill();
      R(c, x - 4, y, 10, 1, '#c9d3df');
    },
    montgolfiere(c, cx, y, cols, t) {                 /* panier (y = haut du panier) + grand ballon */
      const by = y - 44;
      c.strokeStyle = '#7a4a2a'; c.lineWidth = 1; c.beginPath(); c.moveTo(cx - 8, y); c.lineTo(cx - 12, by + 10); c.moveTo(cx + 8, y); c.lineTo(cx + 12, by + 10); c.stroke();
      for (let k = 0; k < 6; k++) { c.fillStyle = cols[k % cols.length]; c.beginPath(); c.ellipse(cx, by, 16 - k * 2.6, 18, 0, 0, Math.PI * 2); c.fill(); }
      R(c, cx - 9, y, 18, 9, '#a8703c'); R(c, cx - 9, y, 18, 2, '#c98d4e'); for (let k = 0; k < 18; k += 4) R(c, cx - 9 + k, y + 3, 1, 6, '#8a5a2e');
    }
  };

  /* ---------------- les décors ---------------- */
  PB.theme('aeroport', {
    ciel: ['#8fd3ff', '#d8f3ff'],
    couches: [{ type: 'collines', col: '#bfe3a0', h: 20, per: 200, k: 0.2 }],
    plus(c, Rr, a, b, camX, t, bas) {
      const ax = ((t * 40) % 900) - 100; S.avion(c, a + ax, 40 - ax * 0.03, 1.2);
      for (let x = Math.floor((camX * 0.9 + a) / 60) * 60; x - camX * 0.9 < b; x += 60) R(c, x - camX * 0.9, 0, 4, bas, '#c9d3df');
      R(c, a, 0, b - a, 6, '#c9d3df'); R(c, a, bas - 30, b - a, 30, 'rgba(255,255,255,0.4)');
      for (let x = Math.floor((camX + a) / 400) * 400; x - camX < b + 100; x += 400) {      /* tableau des départs */
        const sx = x - camX + 100; R(c, sx, 14, 90, 40, '#1d1f26');
        for (let k = 0; k < 4; k++) { PB.decors.factice('ABCDE FGH', sx + 30, 20 + k * 9, 4, '#ffd23f'); PB.decors.texte(String(10 + ((x / 400 + k) % 9)) + 'H', sx + 78, 20 + k * 9, 4, '#7bd389'); }
      }
    }
  });
  PB.theme('gare', {
    ciel: ['#c9d3df', '#e8eef5'],
    plus(c, Rr, a, b, camX, t, bas) {
      for (let x = Math.floor((camX * 0.8 + a) / 80) * 80; x - camX * 0.8 < b; x += 80) { const sx = x - camX * 0.8; R(c, sx, 0, 6, bas, '#5b5f68'); c.strokeStyle = '#5b5f68'; c.lineWidth = 3; c.beginPath(); c.arc(sx + 40, 40, 40, Math.PI, 0); c.stroke(); }
      for (let x = Math.floor((camX * 0.9 + a) / 220) * 220; x - camX * 0.9 < b + 220; x += 220) {   /* le train à quai */
        const sx = x - camX * 0.9; R(c, sx, bas - 50, 210, 44, '#2f6fd8'); R(c, sx, bas - 50, 210, 4, '#ffffff'); R(c, sx, bas - 20, 210, 3, '#ffd23f');
        for (let k = 0; k < 6; k++) R(c, sx + 10 + k * 34, bas - 42, 22, 14, '#bfe7ff');
      }
      R(c, a, bas - 6, b - a, 6, '#1d1f26');
    }
  });
  PB.theme('wagon', {
    ciel: ['#f5f0e6', '#e8e2d8'],
    plus(c, Rr, a, b, camX, t, bas) {
      for (let x = Math.floor((camX + a) / 90) * 90; x - camX < b + 90; x += 90) {
        const sx = x - camX; R(c, sx + 10, 20, 64, 46, '#8a5a2e'); R(c, sx + 13, 23, 58, 40, '#8fd3ff');
        const d = (t * 80 + x) % 120; R(c, sx + 13, 50, 58, 13, '#7cc46a'); R(c, sx + 13 + ((60 - d) % 58 + 58) % 58, 44, 6, 8, '#3f8f3a');
        R(c, sx + 13 + ((100 - d * 0.5) % 58 + 58) % 58, 30, 10, 3, '#ffffff');
        R(c, sx + 20, bas - 36, 30, 30, '#c8553d'); R(c, sx + 20, bas - 36, 30, 6, '#e07a5f');
      }
      R(c, a, 6, b - a, 4, '#8a5a2e');
    }
  });
  PB.theme('pleineMer', {
    ciel: ['#5aa9ff', '#d8f3ff'], astre: [300, 24, 10, '#ffe066'],
    couches: [{ type: 'nuages', col: '#ffffff', per: 150, k: 0.1, y: 22 }, { type: 'vagues', col: '#2f6fd8', h: 30, per: 100, k: 0.3 }],
    plus(c, Rr, a, b, camX, t, bas) { for (let x = Math.floor((camX + a) / 30) * 30; x - camX < b; x += 30) R(c, x - camX, bas - 18, 3, 18, '#ffffff'); R(c, a, bas - 18, b - a, 3, '#ffffff'); }
  });
  PB.theme('cielHaut', {
    ciel: ['#5aa9ff', '#d8f3ff'], astre: [200, 26, 12, '#ffe066'],
    couches: [{ type: 'nuages', col: '#ffffff', per: 120, k: 0.15, y: 20 }, { type: 'collines', col: '#9fd88a', h: 26, per: 160, k: 0.3 }, { type: 'nuages', col: 'rgba(255,255,255,0.8)', per: 200, k: 0.5, y: 70 }],
    plus(c, Rr, a, b, camX, t) { const x = a + ((200 - camX * 0.2) % 600 + 600) % 600; S.montgolfiere(c, x, 60 + Math.sin(t) * 4, ['#ff3d8b', '#ffd23f'], t); }
  });
  Object.assign(PB.SOLS, {
    dalleAero: { base: '#e8eef5', haut: '#ffffff', motif: 'carreaux', cols: ['#c9d3df'], n: 24 },
    quai: { base: '#9aa3ad', haut: '#ffd23f', motif: 'carreaux', cols: ['#8a9099'], n: 30 },
    plancherTrain: { base: '#8a5a2e', haut: '#a8703c', motif: 'planches', cols: ['#6b4422'], n: 22 },
    pont: { base: '#c98d4e', haut: '#e0aa6a', motif: 'planches', cols: ['#a8703c'], n: 14 },
    colline: { base: '#7cc46a', haut: '#9fe08a', motif: 'herbe', cols: ['#5fae4e', '#9fe08a'] }
  });
  Object.assign(PB.decors, {
    d_avionFin(x, sol, t) { S.avion(this.c, x, sol - 30, 2.2); this.texte('BON VOYAGE !', x, sol - 70, 8, '#2f6fd8'); },
    d_panneauGare(x, sol, t) { R(this.c, x, sol - 50, 2, 50, '#5b5f68'); R(this.c, x - 20, sol - 62, 42, 14, '#2f6fd8'); this.factice('ABCDE', x + 1, sol - 55, 5, '#ffffff'); }
  });

  for (const [id, F] of Object.entries({
    aeroport: { style: 'batiment', texte: 'AEROPORT', col: '#2f6fd8', mur: '#e8eef5', deco: (D, c, Rr, x, sol, t) => { S.avion(c, x + 300, sol - 100 - Math.sin(t) * 3, 1.6); R(c, x - 20, sol - 120, 4, 40, '#5b5f68'); R(c, x - 30, sol - 128, 24, 10, '#d6dde6'); } },
    train: { style: 'arche', texte: 'GARE', col: '#c8553d', mur: '#e8e2d8', deco: (D, c, Rr, x, sol, t) => { R(c, x + 100, sol - 160, 60, 22, '#ffffff'); rond(c, x + 130, sol - 149, 9, '#f5f0e6'); R(c, x + 130, sol - 156, 1, 7, '#1d1f26'); R(c, x + 130, sol - 149, 6, 1, '#1d1f26'); } },
    bateau: { style: 'arche', texte: 'LE PORT', col: '#2f6fd8', mur: '#ffffff', deco: (D, c, Rr, x, sol, t) => { R(c, x + 230, sol - 50, 120, 30, '#ffffff'); R(c, x + 230, sol - 26, 120, 6, '#e8232b'); R(c, x + 260, sol - 80, 40, 30, '#ffffff'); R(c, x + 275, sol - 100, 10, 20, '#e8232b'); } },
    montgolfiere: { style: 'arche', texte: 'DECOLLAGE', col: '#ff3d8b', mur: '#ffd23f', deco: (D, c, Rr, x, sol, t) => { S.montgolfiere(c, x + 280, sol - 10, ['#2fae5a', '#ffd23f'], t); S.montgolfiere(c, x - 10, sol - 40 - Math.sin(t) * 5, ['#2f6fd8', '#ffffff'], t); } }
  })) PB.facade(id, F);
  PB.dehors('aeroport', { ciel: ['#8fd3ff', '#d8f3ff'], couches: [{ type: 'collines', col: '#9fd88a', h: 26, per: 160, k: 0.3 }], sol: { base: '#5b5f68', haut: '#8a9099', motif: 'bandes', cols: ['#ffffff'], n: 60 } });
  PB.dehors('train', { ciel: ['#8fd3ff', '#d8f3ff'], couches: [{ type: 'immeubles', col: '#c9b8a6', col2: '#8fd3ff', h: 60, per: 60, k: 0.4 }], sol: PB.SOLS.quai });
  PB.dehors('bateau', { ciel: ['#5aa9ff', '#d8f3ff'], couches: [{ type: 'vagues', col: '#2f6fd8', h: 30, per: 100, k: 0.3 }], sol: PB.SOLS.pont });
  PB.dehors('montgolfiere', { ciel: ['#5aa9ff', '#d8f3ff'], couches: [{ type: 'collines', col: '#9fd88a', h: 30, per: 160, k: 0.3 }], sol: PB.SOLS.colline });

  PB.pieges('aeroport', { cornet: S.valiseFolle, ballon: S.ballonPlage, vol: (c, x, y, t) => S.oiseau(c, x, y, t), tombe: S.sacTombe });
  PB.pieges('train', { cornet: S.chariot, ballon: S.ballonPlage, vol: (c, x, y, t) => S.oiseau(c, x, y, t), tombe: S.sacTombe });
  PB.pieges('bateau', { cornet: S.crabe, ballon: S.bouee, vol: (c, x, y, t) => S.oiseau(c, x, y, t, '#ffffff'), tombe: S.poisson });
  PB.pieges('montgolfiere', { cornet: S.buisson, ballon: S.ballonRouge, vol: (c, x, y, t) => S.oiseau(c, x, y, t, '#5b5f68'), tombe: S.lest });
  PB.ajouterArme('avionPapier', { emoji: '✈️', txt: '✈️ Avions en papier ! Lance-les sur les valises folles', halo: 'rgba(143,211,255,0.5)', dessin: (c, x, y, t) => S.avionPapier(c, x, y, t) });

  /* ---------------- les mini-jeux ---------------- */
  const AFFAIRES = [
    (c, x, y) => { R(c, x - 6, y - 4, 12, 9, '#ff3d8b'); R(c, x - 9, y - 4, 4, 4, '#ff3d8b'); R(c, x + 5, y - 4, 4, 4, '#ff3d8b'); },            /* t-shirt */
    (c, x, y) => { R(c, x - 2, y - 6, 5, 9, '#ffd23f'); R(c, x - 2, y + 2, 9, 4, '#ffd23f'); R(c, x - 2, y - 6, 5, 2, '#ffffff'); },             /* chaussette */
    (c, x, y) => { R(c, x - 8, y - 1, 16, 2, '#2fd0c4'); R(c, x + 5, y - 4, 4, 3, '#ffffff'); },                                                    /* brosse à dents */
    (c, x, y) => { rond(c, x, y, 6, '#a8703c'); rond(c, x - 5, y - 5, 3, '#a8703c'); rond(c, x + 5, y - 5, 3, '#a8703c'); R(c, x - 2, y - 1, 1, 1, '#1d1f26'); R(c, x + 2, y - 1, 1, 1, '#1d1f26'); }, /* doudou */
    (c, x, y) => { rond(c, x - 4, y, 3, '#1d1f26'); rond(c, x + 4, y, 3, '#1d1f26'); R(c, x - 1, y - 1, 2, 1, '#1d1f26'); },                         /* lunettes de soleil */
    (c, x, y) => { R(c, x - 6, y - 4, 12, 8, '#2f6fd8'); R(c, x - 6, y + 2, 5, 4, '#2f6fd8'); R(c, x + 1, y + 2, 5, 4, '#2f6fd8'); }              /* short */
  ];
  PB.MINIJEUX.valise = PB.mjAttrape({
    titre: 'FAIRE SA VALISE', emoji: '🧳', unite: 'AFFAIRES',
    dessin(c, M, P, b, X, D) {
      R(c, b.x, b.y, b.w, b.h, '#f5f0e6'); R(c, b.x, b.y + b.h - 10, b.w, 10, '#c9d3df');
      for (let k = 0; k < 4; k++) R(c, b.x + 10 + k * 55, b.y + 6, 40, 16, '#e8e2d8');
      if (M.etat === 'tombe') AFFAIRES[M.o.sorte % AFFAIRES.length](c, X(M.o.x), b.y + 14 + M.o.y * (b.h - 32));
      const vx = X(M.x); R(c, vx - 16, b.y + b.h - 20, 32, 12, '#e8232b'); R(c, vx - 16, b.y + b.h - 28, 32, 8, '#c81d25'); R(c, vx - 14, b.y + b.h - 20, 28, 2, '#ff6b6b');
      if (M.etat === 'res') D.texte(M.res ? 'DEDANS !' : 'OUPS !', b.x + b.w / 2, b.y + 30, 8, M.res ? '#2fae5a' : '#e8232b');
    }
  });
  PB.MINIJEUX.train = PB.mjTapeVite({
    titre: 'ATTRAPER LE TRAIN', emoji: '🚆', consigne: 'TAPE VITE POUR COURIR JUSQU\'A LA PORTE !', bravo: 'MONTE A BORD !', rate: 'LE TRAIN EST PARTI…',
    dessin(c, M, P, b) {
      const sol = b.y + b.h - 12, porte = b.x + b.w - 40, depart = M.fini !== null && M.fini < 0 ? (M.apres || 0) * 120 : 0;
      R(c, b.x, b.y, b.w, b.h, '#e8eef5'); R(c, b.x, sol, b.w, 12, '#9aa3ad'); R(c, b.x, sol, b.w, 2, '#ffd23f');
      R(c, b.x + b.w - 70 + depart, sol - 46, 100, 44, '#2f6fd8'); R(c, b.x + b.w - 70 + depart, sol - 46, 100, 4, '#ffffff');
      R(c, porte - 6 + depart, sol - 36, 14, 34, M.fini !== null && M.fini >= 0 ? '#1d1f26' : '#5aa9ff');
      const x = b.x + 16 + M.p * (porte - b.x - 16);
      if (!(M.fini !== null && M.fini >= 0)) PB.sprites.joueur(c, P.id, x, sol, Math.floor(M.p * 40) % 4, M.cd > 0 ? 'debout' : 'cours', P.tenue);
      R(c, b.x + b.w / 2 - 12, b.y + 22, 24, 24, '#ffffff'); rond(c, b.x + b.w / 2, b.y + 34, 10, '#f5f0e6');
      const a = -Math.PI / 2 + (M.tc / M.T) * Math.PI * 2; c.strokeStyle = '#e8232b'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(b.x + b.w / 2, b.y + 34); c.lineTo(b.x + b.w / 2 + Math.cos(a) * 8, b.y + 34 + Math.sin(a) * 8); c.stroke();
    }
  });

  /* ---------------- encore des mini-jeux (avec les moules de mondes.js) ✏️ ---------------- */
  const AERO = { ciel: '#c9e8ff', sol: '#c9d3df' }, MER = { ciel: '#8fd3ff', sol: '#2f6fd8' }, CIEL = { ciel: '#8fd3ff', sol: '#7cc46a' };
  PB.MINIJEUX.passeport = PB.jeuViser(Object.assign({ titre: 'LE TAMPON', emoji: '🛂', consigne: 'TOUCHE QUAND LE TAMPON EST SOUS LE PASSEPORT', unite: 'TAMPONS', bravo: 'TAMPONNE !', cible: '📘', curseur: '🖍️' }, AERO));
  PB.MINIJEUX.envol = PB.jeuTapeVite(Object.assign({ titre: 'L\'ENVOL', emoji: '✈️', consigne: 'TAPE TRES VITE POUR FAIRE DECOLLER L\'AVION !', bravo: 'ON VOLE !', mode: 'monte', perso: '✈️', but: '☁️' }, AERO));
  PB.MINIJEUX.bagages = PB.jeuEmpile(Object.assign({ titre: 'LES BAGAGES', emoji: '🧳', unite: 'VALISES', bravo: 'TOUT EST RANGE !', couleurs: ['#e8232b', '#2f6fd8', '#ffd23f', '#2fae5a', '#ff7fbf'], sommet: '🧸' }, { ciel: '#f5f0e6', sol: '#a8703c' }));
  PB.MINIJEUX.sandwich = PB.jeuAttrape(Object.assign({ titre: 'LE GOUTER DU TRAIN', emoji: '🥪', unite: 'GOUTERS', panier: '🎒', objets: ['🥪', '🍌', '🍪', '🧃'], bravo: 'MIAM !' }, { ciel: '#f5f0e6', sol: '#a8703c' }));
  PB.MINIJEUX.peche = PB.jeuViser(Object.assign({ titre: 'LA PECHE', emoji: '🎣', consigne: 'TOUCHE QUAND LA CANNE EST SOUS LE POISSON', unite: 'POISSONS', bravo: 'UN POISSON !', cible: '🐟', curseur: '🎣' }, MER));
  PB.MINIJEUX.voile = PB.jeuTapeVite(Object.assign({ titre: 'SOUFFLE DANS LA VOILE', emoji: '⛵', consigne: 'TAPE TRES VITE POUR FAIRE AVANCER LE BATEAU !', bravo: 'TERRE !', mode: 'course', perso: '⛵', but: '🏝️' }, MER));
  PB.MINIJEUX.coquillages = PB.jeuAttrape(Object.assign({ titre: 'LES COQUILLAGES', emoji: '🐚', unite: 'COQUILLAGES', panier: '🛒', objets: ['🐚', '⭐', '🦀'] }, { ciel: '#8fd3ff', sol: '#ecd08a' }));
  PB.MINIJEUX.bruleur = PB.jeuTapeVite(Object.assign({ titre: 'LE BRULEUR', emoji: '🔥', consigne: 'TAPE VITE POUR CHAUFFER : LE BALLON MONTE !', bravo: 'TOUT LA-HAUT !', mode: 'monte', perso: '🎈', but: '☁️' }, CIEL));
  PB.MINIJEUX.photo = PB.jeuViser(Object.assign({ titre: 'LA PHOTO', emoji: '📷', consigne: 'TOUCHE QUAND L\'APPAREIL EST SOUS LE CHATEAU', unite: 'PHOTOS', bravo: 'CLIC !', cible: '🏰', curseur: '📷' }, CIEL));
  PB.MINIJEUX.nuages = PB.jeuAttrape(Object.assign({ titre: 'LES PETITS NUAGES', emoji: '☁️', unite: 'NUAGES', panier: '🧺', objets: ['☁️', '🌈', '☀️'] }, CIEL));

  /* ---------------- la musique (inventée) ---------------- */
  PB.MUSIQUES.voyage = {
    tempo: 132, lead: 'square', volLead: 0.04,
    melodie: ['C5 . E5 . G5 . E5 .', 'F5 . A5 . G5 . E5 .', 'D5 . F5 . A5 . F5 .', 'G5 - - . E5 . C5 .',
      'E5 . G5 . C6 . G5 .', 'A5 . G5 . F5 . E5 .', 'D5 . E5 . F5 . D5 .', 'C5 - - . G4 . C5 .'],
    basse: ['C3 . G3 . C3 . G3 .', 'F2 . C3 . F2 . C3 .', 'D3 . A3 . D3 . A3 .', 'G2 . D3 . G2 . B2 .',
      'C3 . G3 . C3 . G3 .', 'F2 . C3 . F2 . C3 .', 'G2 . D3 . G2 . D3 .', 'C3 . G3 . C3 . . .'],
    batterie: 'k . h . s . h h'
  };

  /* ---------------- les étapes ---------------- */
  const B = (x, y, w, look) => ({ x, y, w, type: 'bloc', look });
  const E = { monde: 5, arme: 'avionPapier', musique: 'voyage', couleurs: ['#2f6fd8', '#ffffff'] };
  const Z = (sol, motif, fond, bas, plus) => Object.assign({ sol, motif, fond, bas }, plus || {});

  PB.ajouterEtape(Object.assign({ id: 'aeroport', nom: 'Aéroport', ville: 'Le grand aéroport', emoji: '✈️', dialogue: [
    { qui: 'Fiston', texte: 'Papa, on part en voyage ! Il y a des avions partout !' },
    { qui: 'Papa', texte: 'D\'abord, il faut faire la valise 🧳 : touche l\'écran pour faire changer la valise de sens et attrape tes affaires !' },
    { qui: 'Fiston', texte: 'Et attention aux valises folles qui roulent toutes seules !' }
  ] }, E), {
    zones: PB.zones8(Array(8).fill(Z('dalleAero', 'aeroport', '#d8f3ff', '#c9d3df'))),
    epreuves: [{ x: 2450, jeu: 'valise' }, { x: 3700, jeu: 'passeport' }, { x: 5250, jeu: 'envol' }],
    plateformes: [B(900, 128, 36, 'valises'), B(1250, 118, 40, 'metal'), B(1700, 128, 36, 'valises'), B(3000, 112, 40, 'valises'), B(3400, 124, 44, 'metal'),
      B(3900, 116, 36, 'valises'), B(4500, 128, 44, 'metal'), B(5000, 106, 36, 'valises'), B(5500, 122, 40, 'metal')],
    dore: { x: 5018, h: 88 },
    decors: [{ type: 'd_avionFin', x: 6300 }]
  });
  PB.ajouterEtape(Object.assign({ id: 'train', nom: 'Le train', ville: 'La gare et le train', emoji: '🚆', dialogue: [
    { qui: 'Papa', texte: 'Vite, vite ! Notre train part dans quelques secondes !' },
    { qui: 'Fiston', texte: 'Je tape très vite sur l\'écran pour courir jusqu\'à la porte 🚆' },
    { qui: 'Papa', texte: 'Ensuite on traverse les wagons. Attention aux chariots et aux sacs qui tombent du porte-bagages !' }
  ] }, E), {
    zones: PB.zones8([Z('quai', 'gare', '#e8eef5', '#5b5f68'), Z('quai', 'gare', '#e8eef5', '#5b5f68'), Z('quai', 'gare', '#e8eef5', '#5b5f68'),
      Z('plancherTrain', 'wagon', '#f5f0e6', '#c8553d'), Z('plancherTrain', 'wagon', '#f5f0e6', '#c8553d'), Z('plancherTrain', 'wagon', '#f5f0e6', '#c8553d'),
      Z('plancherTrain', 'wagon', '#f5f0e6', '#c8553d'), Z('plancherTrain', 'wagon', '#f5f0e6', '#c8553d')]),
    epreuves: [{ x: 1750, jeu: 'train' }, { x: 3250, jeu: 'bagages' }, { x: 4700, jeu: 'sandwich' }],
    plateformes: [B(1000, 126, 36, 'valises'), B(1300, 118, 40, 'caisse'), B(2500, 120, 44, 'valises'), B(3000, 124, 40, 'caisse'), B(3600, 112, 36, 'valises'),
      B(4200, 126, 40, 'caisse'), B(4800, 104, 36, 'valises'), B(5400, 120, 44, 'caisse')],
    dore: { x: 4818, h: 90 },
    decors: [{ type: 'd_panneauGare', x: 1200 }, { type: 'd_panneauGare', x: 2400 }, { type: 'd_avionFin', x: 6300 }]
  });
  PB.ajouterEtape(Object.assign({ id: 'bateau', nom: 'Le bateau', ville: 'La traversée', emoji: '🚢', dialogue: [
    { qui: 'Fiston', texte: 'On prend le bateau ! Il y a la mer partout autour !' },
    { qui: 'Papa', texte: 'Sur le pont, on peut sauter dans la piscine de bord et nager : touche l\'écran pour remonter 🏊' },
    { qui: 'Fiston', texte: 'Gare aux crabes, aux bouées et aux mouettes qui piquent nos frites !' }
  ] }, E), {
    eauLibre: true, annonceEau: '🌊 Plouf ! Touche l\'écran pour nager · attention aux poissons',
    zones: PB.zones8(Array(8).fill(Z('pont', 'pleineMer', '#5aa9ff', '#ffffff'))),
    epreuves: [{ x: 2450, jeu: 'peche' }, { x: 4000, jeu: 'voile' }, { x: 5500, jeu: 'coquillages' }],
    eaux: [{ x: 1550, w: 400 }, { x: 3000, w: 480 }, { x: 4600, w: 420 }],
    plateformes: [B(1000, 124, 40, 'caisse'), B(1300, 116, 36, 'metal'), B(2300, 120, 40, 'caisse'), B(2650, 108, 36, 'metal'), B(3800, 122, 44, 'caisse'),
      B(4200, 110, 36, 'metal'), B(5300, 118, 40, 'caisse'), B(5700, 126, 36, 'metal')],
    dore: { x: 2668, h: 86 },
    decors: [{ type: 'd_avionFin', x: 6300 }]
  });
  PB.ajouterEtape(Object.assign({ id: 'montgolfiere', nom: 'Montgolfière', ville: 'Au-dessus des nuages', emoji: '🎈', dialogue: [
    { qui: 'Papa', texte: 'Dernière étape du voyage : la montgolfière ! 🎈' },
    { qui: 'Fiston', texte: 'Je ramasse le panier juste avant les falaises, et je touche l\'écran pour monter !' },
    { qui: 'Papa', texte: 'Attention aux oiseaux, et en bas il y a l\'orage : ne descends pas trop !' }
  ] }, E), {
    zones: PB.zones8(Array(8).fill(Z('colline', 'cielHaut', '#5aa9ff', '#7cc46a'))),
    epreuves: [{ x: 1450, jeu: 'bruleur' }, { x: 2800, jeu: 'photo' }, { x: 4400, jeu: 'nuages' }],
    vols: [{ x: 1800, w: 480 }, { x: 3400, w: 520 }, { x: 5000, w: 480 }],
    vol: {
      engin(c, cx, y, t) { S.montgolfiere(c, cx, y + 2, ['#ff3d8b', '#ffd23f'], t); },
      bonus(c, x, y, t) { rond(c, x, y - 3, 7, '#ff3d8b'); rond(c, x, y - 3, 4, '#ffd23f'); R(c, x - 3, y + 5, 6, 4, '#a8703c'); },
      vide(c, x, w, H, t) {
        const SOL = PB.CONFIG.SOL, g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#8fd3ff'); g.addColorStop(1, '#5b6270');
        c.fillStyle = g; c.fillRect(x, 0, w, H);
        for (let k = 0; k < w; k += 16) rond(c, x + k + 8, SOL + 2 + (k % 3) * 2, 10, '#6b7280');
        if (Math.sin(t * 3) > 0.92) { R(c, x + w / 2, SOL - 20, 2, 10, '#ffe066'); R(c, x + w / 2 + 2, SOL - 10, 2, 10, '#ffe066'); }
        R(c, x - 2, SOL - 4, 4, H, '#5fae4e'); R(c, x + w - 2, SOL - 4, 4, H, '#5fae4e');
      },
      mots: [['🧹 Balai de sorcière ! Tu vas pouvoir voler', '🎈 Montgolfière ! Tu vas pouvoir voler'], ['🧹 Décollage ! Touche l\'écran pour voler · gare aux ronces', '🎈 On s\'envole ! Touche l\'écran pour monter · gare à l\'orage'],
        ['😱 Pas de balai pour traverser le ravin !', '😱 Pas de montgolfière pour passer la falaise !'], ['LES RONCES PIQUENT !', 'ORAGE ! CA SECOUE !']]
    },
    plateformes: [B(1000, 122, 40, 'nuage'), B(1300, 112, 36, 'caisse'), B(2600, 118, 44, 'nuage'), B(3000, 108, 36, 'caisse'), B(4200, 120, 40, 'nuage'), B(4600, 104, 36, 'caisse'), B(5700, 118, 44, 'nuage')],
    bonus: [{ x: 1660, h: 12, type: 'balai' }, { x: 3260, h: 12, type: 'balai' }, { x: 4860, h: 12, type: 'balai' }],
    dore: { x: 4618, h: 90 },
    decors: [{ type: 'd_avionFin', x: 6300 }]
  });
})();

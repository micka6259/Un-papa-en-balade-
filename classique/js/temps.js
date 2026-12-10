/* =========================================================
   NIVEAU 7 · LE VOYAGE DANS LE TEMPS 🦖  ✏️
   On monte dans la machine à remonter le temps !
   Étapes : les dinosaures (balade sur un tricératops), les
   chevaliers, l'Égypte (pyramide toute noire : prends la torche)
   et le futur (hoverboard au-dessus du vide).
   Mini-jeux : FOUILLES, JOUTE et CONSTRUIRE LA PYRAMIDE
   ========================================================= */
window.PB = window.PB || {};
(function () {
  const R = PB.px, rond = PB.rond;
  const ovale = (c, x, y, rx, ry, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); };

  /* ---------------- dessins ---------------- */
  const S = {
    /* préhistoire */
    bebeDino(c, x, sol, t) {
      const p = Math.sin(t * 12) > 0 ? 1 : 0; ovale(c, x, sol - 7, 7, 5, '#5fae4e'); rond(c, x + 7, sol - 12, 4, '#5fae4e'); R(c, x + 8, sol - 13, 1, 1, '#1d1f26');
      R(c, x - 12, sol - 7, 6, 2, '#5fae4e'); R(c, x - 4, sol - 3, 2, 3 - p, '#3f8f3a'); R(c, x + 2, sol - 3, 2, 2 + p, '#3f8f3a'); for (let k = 0; k < 3; k++) R(c, x - 4 + k * 3, sol - 13, 2, 2, '#ffd23f');
    },
    rocher(c, x, cy, t) { ovale(c, x, cy, 7, 6, '#8a7562'); R(c, x - 3, cy - 3, 3, 2, '#a89580'); },
    ptero(c, x, y, t) {
      const a = Math.sin(t * 8) * 4; R(c, x - 4, y - 2, 9, 4, '#c9802a'); R(c, x + 4, y - 4, 6, 3, '#c9802a'); R(c, x + 9, y - 3, 4, 1, '#c9802a'); R(c, x + 1, y - 6, 4, 2, '#a8603a');
      c.fillStyle = '#e8a04a'; c.beginPath(); c.moveTo(x - 2, y - 1); c.lineTo(x - 14, y - 6 - a); c.lineTo(x + 3, y - 1); c.fill(); R(c, x + 6, y - 3, 1, 1, '#1d1f26');
    },
    oeufDino(c, x, y, pose) {
      if (pose) { ovale(c, x, y - 2, 6, 2, '#f5f0e6'); R(c, x - 2, y - 6, 5, 4, '#5fae4e'); return; }
      ovale(c, x, y - 6, 5, 6, '#f5f0e6'); R(c, x - 2, y - 9, 2, 2, '#7bd389'); R(c, x + 1, y - 5, 2, 2, '#7bd389');
    },
    os(c, x, y, t) {
      c.save(); c.translate(x, y); c.rotate(t * 6); R(c, -6, -1, 12, 3, '#f5f0e6'); rond(c, -6, -1, 2, '#f5f0e6'); rond(c, -6, 2, 2, '#f5f0e6'); rond(c, 6, -1, 2, '#f5f0e6'); rond(c, 6, 2, 2, '#f5f0e6'); c.restore();
    },
    triceratops(c, cx, pied, t) {
      const p = Math.sin(t * 12) > 0 ? 2 : 0;
      ovale(c, cx, pied - 13, 16, 8, '#4fa04a'); R(c, cx - 12, pied - 8, 5, 8 - p, '#3f8f3a'); R(c, cx + 7, pied - 8, 5, 6 + p, '#3f8f3a'); R(c, cx - 26, pied - 13, 12, 4, '#4fa04a');
      ovale(c, cx + 18, pied - 17, 8, 10, '#e8a04a'); rond(c, cx + 20, pied - 12, 6, '#4fa04a'); R(c, cx + 22, pied - 22, 8, 2, '#f5f0e6'); R(c, cx + 25, pied - 13, 5, 2, '#f5f0e6'); R(c, cx + 21, pied - 15, 1, 1, '#1d1f26');
      for (let k = 0; k < 5; k++) R(c, cx - 10 + k * 5, pied - 21, 3, 2, '#ffd23f');
    },
    /* chevaliers */
    chevalier(c, x, sol, t) {
      const p = Math.sin(t * 12) > 0 ? 1 : 0; R(c, x - 4, sol - 16, 9, 11, '#c9cdd2'); R(c, x - 4, sol - 21, 9, 6, '#9aa3ad'); R(c, x - 2, sol - 19, 6, 1, '#1d1f26'); R(c, x - 1, sol - 25, 3, 4, '#e8232b');
      R(c, x - 4, sol - 5, 3, 5 - p, '#6b7280'); R(c, x + 2, sol - 5, 3, 4 + p, '#6b7280'); R(c, x + 5, sol - 22, 2, 16, '#a8703c'); R(c, x - 8, sol - 15, 5, 8, '#2f6fd8'); R(c, x - 7, sol - 13, 3, 3, '#ffd23f');
    },
    boulet(c, x, cy, t) { rond(c, x, cy, 6, '#2b2e35'); R(c, x - 3, cy - 3, 2, 2, '#6b7280'); },
    dragon(c, x, y, t) {
      const a = Math.sin(t * 10) * 4; R(c, x - 6, y - 3, 12, 6, '#7bd389'); rond(c, x + 7, y - 4, 4, '#7bd389'); R(c, x + 10, y - 3, 3, 2, '#5fae4e'); R(c, x + 8, y - 5, 1, 1, '#1d1f26');
      c.fillStyle = '#c9f2c7'; c.beginPath(); c.moveTo(x - 3, y - 3); c.lineTo(x - 1, y - 12 - a); c.lineTo(x + 4, y - 3); c.fill(); R(c, x - 11, y - 1, 6, 2, '#7bd389');
      if (Math.sin(t * 3) > 0.6) { R(c, x + 13, y - 3, 4, 2, '#ff9e1a'); R(c, x + 17, y - 3, 2, 1, '#ffd23f'); }
    },
    tuile(c, x, y, pose, t) {
      if (pose) { R(c, x - 5, y - 2, 4, 2, '#c8553d'); R(c, x + 1, y - 3, 4, 3, '#c8553d'); return; }
      c.save(); c.translate(x, y - 4); c.rotate(pose ? 0 : t * 4); R(c, -5, -3, 10, 6, '#c8553d'); R(c, -5, -3, 10, 1, '#e07a5f'); c.restore();
    },
    /* Égypte */
    momie(c, x, sol, t) {
      const p = Math.sin(t * 8) > 0 ? 1 : 0; R(c, x - 4, sol - 20, 9, 20, '#e8e2d0'); for (let k = 0; k < 6; k++) R(c, x - 4, sol - 19 + k * 3, 9, 1, '#c9bfa6');
      R(c, x - 2, sol - 17, 2, 2, '#1d1f26'); R(c, x + 2, sol - 17, 2, 2, '#1d1f26'); R(c, x + 5, sol - 14 - p, 6, 2, '#e8e2d0'); R(c, x + 8, sol - 12, 3, 1, '#c9bfa6');
    },
    bousier(c, x, cy, t) { rond(c, x, cy, 6, '#a8703c'); R(c, x - 3, cy - 3, 2, 2, '#c98d4e'); R(c, x + 6, cy + 1, 5, 3, '#1d5a5a'); R(c, x + 10, cy, 2, 1, '#1d5a5a'); },
    ibis(c, x, y, t) { const a = Math.sin(t * 10) * 4; R(c, x - 5, y - 2, 10, 4, '#ffffff'); R(c, x + 4, y - 4, 3, 3, '#1d1f26'); R(c, x + 7, y - 3, 5, 1, '#1d1f26'); R(c, x - 3, y - 2 - a, 8, 2, '#f5f0e6'); R(c, x - 6, y - 1, 2, 2, '#1d1f26'); },
    pierreSable(c, x, y, pose, t) {
      if (pose) { ovale(c, x, y - 1, 7, 2, '#ecd08a'); return; }
      R(c, x - 5, y - 9, 10, 9, '#d9b56a'); R(c, x - 5, y - 9, 10, 2, '#ecd08a'); for (let k = 0; k < 3; k++) R(c, x - 6 + k * 5, y + 2 + ((t * 40 + k * 7) % 8), 1, 2, '#ecd08a');
    },
    /* futur */
    robot(c, x, sol, t) {
      const b = Math.sin(t * 10) * 1; R(c, x - 5, sol - 18 + b, 10, 10, '#d6dde6'); R(c, x - 3, sol - 16 + b, 6, 3, '#1d1f26'); R(c, x - 2, sol - 15 + b, 1, 1, '#2fd0c4'); R(c, x + 1, sol - 15 + b, 1, 1, '#2fd0c4');
      R(c, x - 6, sol - 8, 12, 4, '#8a9099'); rond(c, x - 3, sol - 2, 2, '#2b2e35'); rond(c, x + 3, sol - 2, 2, '#2b2e35'); R(c, x, sol - 22 + b, 1, 4, '#8a9099'); R(c, x - 1, sol - 23 + b, 3, 2, '#ff3d8b');
    },
    laser(c, x, cy, t) { rond(c, x, cy, 6, '#ff3d8b'); rond(c, x, cy, 3, '#ffffff'); R(c, x + 6, cy - 1, 6, 2, 'rgba(255,61,139,0.5)'); },
    soucoupe(c, x, y, t) { ovale(c, x, y, 11, 3, '#9aa3ad'); ovale(c, x, y - 3, 5, 4, '#7bd389'); for (let k = 0; k < 3; k++) R(c, x - 7 + k * 6, y, 2, 1, Math.floor(t * 6 + k) % 2 ? '#ffd23f' : '#ff3d8b'); },
    puce(c, x, y, pose, t) {
      if (pose) { R(c, x - 5, y - 3, 10, 3, '#2b2e45'); R(c, x - 4, y - 3, 8, 1, '#2fd0c4'); return; }
      R(c, x - 4, y - 8, 8, 8, '#2b2e45'); R(c, x - 3, y - 7, 6, 6, '#2fd0c4'); for (let k = 0; k < 3; k++) { R(c, x - 6, y - 7 + k * 3, 2, 1, '#c9cdd2'); R(c, x + 4, y - 7 + k * 3, 2, 1, '#c9cdd2'); }
    },
    /* l'arme : des éclairs de la machine à remonter le temps */
    eclair(c, x, y, t) {
      c.save(); c.translate(x, y); c.rotate(Math.sin(t * 20) * 0.3);
      c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(-2, -7); c.lineTo(4, -7); c.lineTo(0, -1); c.lineTo(4, -1); c.lineTo(-3, 8); c.lineTo(-1, 1); c.lineTo(-5, 1); c.fill();
      c.restore();
    },
    /* la machine à remonter le temps */
    machine(c, x, sol, t) {
      R(c, x - 22, sol - 6, 44, 6, '#5b5f68'); R(c, x - 16, sol - 34, 32, 28, '#c9cdd2'); R(c, x - 12, sol - 30, 24, 16, '#1d2440'); R(c, x - 18, sol - 40, 36, 6, '#8a9099');
      const h = Math.floor(t * 2) % 12; c.strokeStyle = '#ffd23f'; c.lineWidth = 2; c.beginPath(); c.arc(x, sol - 22, 6, 0, Math.PI * 2); c.stroke();
      R(c, x, sol - 22, 1, -5 + 0, '#ffd23f'); c.beginPath(); c.moveTo(x, sol - 22); c.lineTo(x + Math.cos(h / 12 * 6.28 - 1.57) * 5, sol - 22 + Math.sin(h / 12 * 6.28 - 1.57) * 5); c.stroke();
      for (let k = 0; k < 4; k++) R(c, x - 14 + k * 8, sol - 12, 4, 3, Math.floor(t * 5 + k) % 2 ? '#2fd0c4' : '#ff3d8b');
      if (Math.sin(t * 4) > 0.3) { R(c, x - 26, sol - 30, 3, 8, '#2fd0c4'); R(c, x + 24, sol - 24, 3, 8, '#2fd0c4'); }
    }
  };

  /* ---------------- les décors ---------------- */
  PB.theme('dinos', {
    ciel: ['#ff9e6b', '#ffd59a'], astre: [230, 30, 14, '#ffe066'],
    couches: [{ type: 'volcans', col: '#6b4a3a', h: 70, per: 260, k: 0.15 }, { type: 'palmiers', col: '#3f8f3a', h: 60, per: 90, k: 0.4 }],
    plus(c, Rr, a, b, camX, t, bas) {
      for (let x = Math.floor((camX * 0.3 + a) / 420) * 420; x - camX * 0.3 < b + 80; x += 420) {     /* un grand diplodocus au loin */
        const sx = x - camX * 0.3 + 150; ovale(c, sx, bas - 30, 30, 12, '#5f7a4a'); R(c, sx + 20, bas - 70, 6, 40, '#5f7a4a'); ovale(c, sx + 26, bas - 72, 7, 4, '#5f7a4a');
        R(c, sx - 50, bas - 30, 24, 5, '#5f7a4a'); R(c, sx - 20, bas - 22, 6, 22, '#5f7a4a'); R(c, sx + 12, bas - 22, 6, 22, '#5f7a4a');
      }
    }
  });
  PB.theme('chateau', {
    ciel: ['#5aa9ff', '#c9e8ff'], astre: [60, 26, 10, '#ffe066'],
    couches: [{ type: 'collines', col: '#7cc46a', h: 30, per: 200, k: 0.15 }, { type: 'chateaux', col: '#a39382', col2: '#2f6fd8', h: 80, per: 240, k: 0.3 }],
    plus(c, Rr, a, b, camX, t, bas) {
      for (let x = Math.floor((camX * 0.6 + a) / 160) * 160; x - camX * 0.6 < b + 40; x += 160) {    /* fanions */
        const sx = x - camX * 0.6 + 30; R(c, sx, bas - 50, 2, 50, '#6b4422'); c.fillStyle = (x / 160) % 2 ? '#e8232b' : '#ffd23f';
        c.beginPath(); c.moveTo(sx + 2, bas - 50); c.lineTo(sx + 16 + Math.sin(t * 4 + x) * 2, bas - 45); c.lineTo(sx + 2, bas - 40); c.fill();
      }
    }
  });
  PB.theme('egypte', {
    ciel: ['#ffb36b', '#ffe8b0'], astre: [250, 34, 16, '#fff3c4'],
    couches: [{ type: 'pyramides', col: '#d9a85a', col2: '#c4913f', h: 80, per: 220, k: 0.15 }, { type: 'dunes', col: '#ecc77a', h: 18, per: 150, k: 0.3 }, { type: 'palmiers', col: '#4f8a3a', h: 46, per: 260, k: 0.5 }]
  });
  PB.theme('tombeau', {
    ciel: ['#3a2a1a', '#5b4228'],
    couches: [],
    plus(c, Rr, a, b, camX, t, bas) {
      for (let x = Math.floor((camX + a) / 30) * 30; x - camX < b; x += 30) { const sx = x - camX; R(c, sx, 0, 29, bas, '#6b5030'); R(c, sx, 0, 1, bas, '#4a3620'); }
      for (let x = Math.floor((camX + a) / 120) * 120; x - camX < b + 20; x += 120) {     /* hiéroglyphes inventés */
        const sx = x - camX + 30; for (let k = 0; k < 4; k++) { R(c, sx, 30 + k * 18, 8, 2, '#c9a03a'); rond(c, sx + 14, 30 + k * 18, 3, '#c9a03a'); R(c, sx + 22, 26 + k * 18, 2, 8, '#c9a03a'); }
      }
    }
  });
  PB.theme('futur', {
    ciel: ['#1d1040', '#5b2a8a'], etoiles: true,
    couches: [{ type: 'immeubles', col: '#2b2e45', col2: '#2fd0c4', h: 110, per: 60, k: 0.25 }, { type: 'immeubles', col: '#3a3f5f', col2: '#ff3d8b', h: 70, per: 46, k: 0.45 }],
    plus(c, Rr, a, b, camX, t) {
      for (let k = 0; k < 3; k++) { const x = a + ((t * (30 + k * 20) + k * 150) % (b - a + 60)) - 30; R(c, x, 22 + k * 14, 14, 3, '#c9cdd2'); R(c, x + 3, 20 + k * 14, 6, 2, '#2fd0c4'); R(c, x - 6, 23 + k * 14, 6, 1, 'rgba(255,61,139,0.6)'); }
    }
  });
  Object.assign(PB.SOLS, {
    terreDino: { base: '#8a5a32', haut: '#5fae4e', motif: 'taches', cols: ['#6b4422', '#a8703c'] },
    paves: { base: '#8a8a8a', haut: '#a8a8a8', motif: 'paves', cols: ['#6b6b6b'] },
    sableEgypte: { base: '#ecc77a', haut: '#f5da9a', motif: 'taches', cols: ['#d9a85a', '#f5e2b0'] },
    dalleTombeau: { base: '#8a6a3a', haut: '#a8874a', motif: 'carreaux', cols: ['#6b5030'] },
    solFutur: { base: '#2b2e45', haut: '#2fd0c4', motif: 'bandes', cols: ['#3a3f5f', '#24263a'] }
  });
  Object.assign(PB.decors, {
    d_machineTemps(x, sol, t) { S.machine(this.c, x, sol, t); this.texte('RETOUR !', x, sol - 52, 7, '#ff3d8b'); },
    d_squelette(x, sol, t) {
      const c = this.c; for (let k = 0; k < 6; k++) R(c, x - 18 + k * 6, sol - 16, 2, 10, '#f5f0e6'); R(c, x - 20, sol - 18, 36, 3, '#f5f0e6'); R(c, x + 16, sol - 30, 3, 14, '#f5f0e6');
      R(c, x + 16, sol - 34, 10, 6, '#f5f0e6'); R(c, x + 22, sol - 32, 1, 1, '#1d1f26'); R(c, x - 30, sol - 16, 12, 2, '#f5f0e6'); R(c, x - 14, sol - 6, 3, 6, '#f5f0e6'); R(c, x + 8, sol - 6, 3, 6, '#f5f0e6');
    },
    d_sphinx(x, sol, t) {
      const c = this.c; R(c, x - 30, sol - 14, 50, 14, '#d9a85a'); R(c, x + 12, sol - 34, 18, 22, '#d9a85a'); R(c, x + 8, sol - 36, 26, 8, '#2f6fd8'); R(c, x + 10, sol - 28, 4, 14, '#2f6fd8');
      R(c, x + 18, sol - 28, 2, 2, '#1d1f26'); R(c, x + 24, sol - 28, 2, 2, '#1d1f26'); R(c, x + 30, sol - 6, 10, 6, '#d9a85a');
    }
  });

  const facadeMachine = (D, c, Rr, x, sol, t) => S.machine(c, x + 300, sol, t);
  for (const [id, F] of Object.entries({
    dinos: { style: 'arche', texte: 'PREHISTOIRE', col: '#5fae4e', mur: '#8a5a32', deco: (D, c, Rr, x, sol, t) => { facadeMachine(D, c, Rr, x, sol, t); S.bebeDino(c, x + 20, sol, t); } },
    chevaliers: { style: 'batiment', texte: 'AU TEMPS DES CHATEAUX', col: '#2f6fd8', mur: '#a39382', deco: (D, c, Rr, x, sol, t) => { facadeMachine(D, c, Rr, x, sol, t); S.chevalier(c, x + 20, sol, t); } },
    egypte: { style: 'arche', texte: 'AU TEMPS DES PHARAONS', col: '#2f6fd8', mur: '#d9a85a', deco: (D, c, Rr, x, sol, t) => { facadeMachine(D, c, Rr, x, sol, t); D.d_sphinx(x + 30, sol, t); } },
    futur: { style: 'batiment', texte: 'EN L\'AN 3000', col: '#ff3d8b', mur: '#2b2e45', col2: '#2fd0c4', deco: (D, c, Rr, x, sol, t) => { facadeMachine(D, c, Rr, x, sol, t); S.robot(c, x + 20, sol, t); } }
  })) PB.facade(id, F);
  PB.dehors('dinos', { ciel: ['#ff9e6b', '#ffd59a'], couches: [{ type: 'volcans', col: '#6b4a3a', h: 70, per: 260, k: 0.15 }], sol: PB.SOLS.terreDino });
  PB.dehors('chevaliers', { ciel: ['#5aa9ff', '#c9e8ff'], couches: [{ type: 'chateaux', col: '#a39382', col2: '#2f6fd8', h: 80, per: 240, k: 0.3 }], sol: PB.SOLS.paves });
  PB.dehors('egypte', { ciel: ['#ffb36b', '#ffe8b0'], couches: [{ type: 'pyramides', col: '#d9a85a', col2: '#c4913f', h: 80, per: 220, k: 0.15 }], sol: PB.SOLS.sableEgypte });
  PB.dehors('futur', { ciel: ['#1d1040', '#5b2a8a'], etoiles: true, couches: [{ type: 'immeubles', col: '#2b2e45', col2: '#2fd0c4', h: 110, per: 60, k: 0.25 }], sol: PB.SOLS.solFutur });

  PB.pieges('dinos', { cornet: S.bebeDino, ballon: S.rocher, vol: S.ptero, tombe: S.oeufDino });
  PB.pieges('chevaliers', { cornet: S.chevalier, ballon: S.boulet, vol: S.dragon, tombe: S.tuile });
  PB.pieges('egypte', { cornet: S.momie, ballon: S.bousier, vol: S.ibis, tombe: S.pierreSable });
  PB.pieges('futur', { cornet: S.robot, ballon: S.laser, vol: S.soucoupe, tombe: S.puce });
  PB.ajouterArme('eclair', { emoji: '⚡', txt: '⚡ Éclairs du temps ! Lance-les pour faire disparaître les gêneurs', halo: 'rgba(255,210,63,0.45)', dessin: (c, x, y, t) => S.eclair(c, x, y, t) });

  /* ---------------- les mini-jeux ---------------- */
  PB.MINIJEUX.fouilles = PB.mjTapeVite({
    titre: 'LES FOUILLES', emoji: '🦴', consigne: 'TAPE TRES VITE POUR CREUSER ET TROUVER LE SQUELETTE !', bravo: 'TROUVE !',
    dessin(c, M, P, b, X, D) {
      const sol = b.y + 28; R(c, b.x, b.y, b.w, b.h, '#ffd59a'); R(c, b.x, sol, b.w, b.h - 28, '#a8703c');
      for (let k = 0; k < 14; k++) R(c, b.x + (k * 41) % b.w, sol + 6 + (k * 17) % (b.h - 36), 4, 2, '#8a5a32');
      const prof = M.p * (b.h - 40);                         /* le trou se creuse */
      R(c, b.x + 40, sol, b.w - 80, prof, '#6b4422');
      if (M.p > 0.4) { const v = Math.min(1, (M.p - 0.4) / 0.6); c.globalAlpha = v; D.d_squelette(b.x + b.w / 2, sol + prof, P.t); c.globalAlpha = 1; }
      const pl = Math.floor(M.tc * 10) % 2 && M.fini === null && M.cd <= 0 ? 4 : 0;      /* la pelle */
      R(c, b.x + b.w / 2 + 34, sol - 26 + pl, 2, 22, '#7a4a2a'); R(c, b.x + b.w / 2 + 31, sol - 4 + pl, 8, 7, '#9aa3ad');
    }
  });
  PB.MINIJEUX.joute = PB.mjTiming({
    titre: 'LA JOUTE', emoji: '🛡️', consigne: 'TOUCHE QUAND LA LANCE EST PILE SUR LE BOUCLIER', unite: 'TOUCHES', bravo: 'DANS LE MILLE !', vitesse: 0.6,
    dessin(c, M, P, b, X, D, Rr) {
      const sol = b.y + b.h - 12; R(c, b.x, b.y, b.w, b.h, '#c9e8ff'); R(c, b.x, sol, b.w, 12, '#7cc46a');
      for (let k = 0; k < 5; k++) R(c, b.x + 10 + k * 44, b.y + 6, 30, 8, k % 2 ? '#e8232b' : '#ffd23f');
      R(c, b.x, sol - 6, b.w, 3, '#a8703c'); for (let x = b.x + 6; x < b.x + b.w; x += 20) R(c, x, sol - 8, 2, 8, '#a8703c');
      const bx = X(M.z);                                        /* le bouclier-cible sur un mannequin */
      R(c, bx - 1, sol - 46, 3, 46, '#7a4a2a'); rond(c, bx, sol - 36, 9, '#2f6fd8'); rond(c, bx, sol - 36, 5, '#ffffff'); rond(c, bx, sol - 36, 2, '#e8232b');
      const lx = X(M.u);                                         /* le cavalier et sa lance */
      R(c, lx - 30, sol - 22, 24, 10, '#ffffff'); R(c, lx - 34, sol - 12, 3, 12, '#ffffff'); R(c, lx - 12, sol - 12, 3, 12, '#ffffff'); R(c, lx - 8, sol - 30, 6, 12, '#ffffff');
      S.chevalier(c, lx - 18, sol - 20, P.t); R(c, lx - 14, sol - 37, 14 + (M.etat === 'res' ? 4 : 0), 2, '#a8703c'); R(c, lx, sol - 38, 3, 4, '#c9cdd2');
      PB.barreTiming(M, b, X, Rr);
    }
  });
  PB.MINIJEUX.pyramide = PB.mjEmpile({
    titre: 'CONSTRUIRE LA PYRAMIDE', emoji: '🔺', unite: 'ETAGES', bravo: 'BRAVO PHARAON !',
    fond(c, b, D, Rr) { Rr(b.x, b.y, b.w, b.h, '#ffe8b0'); Rr(b.x, b.y + b.h - 6, b.w, 6, '#ecc77a'); rond(c, b.x + b.w - 30, b.y + 26, 10, '#fff3c4'); },
    couche(c, x, y, w, h, i, Rr) { Rr(x, y, w, h, i % 2 ? '#d9a85a' : '#c4913f'); Rr(x, y, w, 1, '#ecd08a'); for (let k = 8; k < w; k += 12) Rr(x + k, y + 1, 1, h - 1, '#a8783a'); },
    sommet(c, x, y, Rr) { c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(x - 8, y); c.lineTo(x, y - 10); c.lineTo(x + 8, y); c.fill(); }
  });

  /* ---------------- encore des mini-jeux (avec les moules de mondes.js) ✏️ ---------------- */
  const PREH = { ciel: '#ffd59a', sol: '#8a5a32' }, CHATEAU = { ciel: '#c9e8ff', sol: '#7cc46a' }, DESERT = { ciel: '#ffe8b0', sol: '#ecc77a' }, AN3000 = { ciel: '#1d1040', sol: '#2b2e45' };
  PB.MINIJEUX.oeufsDino = PB.jeuAttrape(Object.assign({ titre: 'LES OEUFS DE DINO', emoji: '🥚', unite: 'OEUFS', panier: '🦕', objets: ['🥚'], bravo: 'MERCI !' }, PREH));
  PB.MINIJEUX.gigot = PB.jeuViser(Object.assign({ titre: 'LE GOUTER DU T-REX', emoji: '🍖', consigne: 'TOUCHE QUAND LE GIGOT EST SOUS LE T-REX', unite: 'GIGOTS', bravo: 'CROC !', cible: '🦖', curseur: '🍖' }, PREH));
  PB.MINIJEUX.arc = PB.jeuViser(Object.assign({ titre: 'LE TIR A L\'ARC', emoji: '🏹', consigne: 'TOUCHE QUAND L\'ARC EST SOUS LA CIBLE', unite: 'FLECHES', bravo: 'DANS LE MILLE !', cible: '🎯', curseur: '🏹' }, CHATEAU));
  PB.MINIJEUX.donjon = PB.jeuEmpile(Object.assign({ titre: 'LE DONJON', emoji: '🏰', unite: 'ETAGES', bravo: 'QUEL CHATEAU !', couleurs: ['#a39382', '#8a7a68', '#c4b8a6'], sommet: '🚩' }, CHATEAU));
  PB.MINIJEUX.tresor = PB.jeuAttrape(Object.assign({ titre: 'LE TRESOR DU PHARAON', emoji: '💰', unite: 'TRESORS', panier: '🏺', objets: ['💰', '💎', '👑'] }, DESERT));
  PB.MINIJEUX.chameau = PB.jeuTapeVite(Object.assign({ titre: 'LA COURSE DE CHAMEAU', emoji: '🐪', consigne: 'TAPE TRES VITE POUR ARRIVER A L\'OASIS !', bravo: 'A L\'OMBRE !', mode: 'course', perso: '🐪', but: '🌴' }, DESERT));
  PB.MINIJEUX.recharge = PB.jeuTapeVite(Object.assign({ titre: 'RECHARGER LE ROBOT', emoji: '🔋', consigne: 'TAPE TRES VITE : LE ROBOT FILE VERS LA PRISE !', bravo: 'PLEIN D\'ENERGIE !', mode: 'course', perso: '🤖', but: '🔌' }, AN3000));
  PB.MINIJEUX.pilote = PB.jeuViser(Object.assign({ titre: 'LE PILOTE DU FUTUR', emoji: '🛸', consigne: 'TOUCHE QUAND LA SOUCOUPE EST SOUS LA PLANETE', unite: 'ATTERRISSAGES', bravo: 'BIEN POSE !', cible: '🪐', curseur: '🛸' }, AN3000));
  PB.MINIJEUX.robotGeant = PB.jeuEmpile(Object.assign({ titre: 'LE ROBOT GEANT', emoji: '🤖', unite: 'PIECES', bravo: 'BIP BIP BRAVO !', couleurs: ['#c9cdd2', '#2fd0c4', '#8a9099', '#ff3d8b'], sommet: '🤖' }, AN3000));

  /* ---------------- la musique (inventée) ---------------- */
  PB.MUSIQUES.temps = {
    tempo: 118, lead: 'square', volLead: 0.05,
    melodie: ['D5 . F5 . A5 . D6 .', 'C6 . A5 . G5 . F5 .', 'E5 . G5 . A#5 . A5 .', 'G5 - - . F5 . E5 .',
      'D5 . A5 . F5 . D5 .', 'A#4 . D5 . F5 . A#5 .', 'A5 . G5 . F5 . E5 .', 'D5 - - . . . . .'],
    basse: ['D3 . A3 . D3 . A3 .', 'F3 . C4 . F3 . C4 .', 'C3 . G3 . C3 . G3 .', 'A2 . E3 . A2 . E3 .',
      'D3 . A3 . D3 . A3 .', 'A#2 . F3 . A#2 . F3 .', 'G2 . D3 . A2 . E3 .', 'D3 . A3 . D3 . . .'],
    batterie: 'k . h s k . s h'
  };

  /* ---------------- les étapes ---------------- */
  const B = (x, y, w, look) => ({ x, y, w, type: 'bloc', look });
  const E = { monde: 7, arme: 'eclair', musique: 'temps', couleurs: ['#5b2a8a', '#2fd0c4'] };
  const Z = (sol, motif, fond, bas, plus) => Object.assign({ sol, motif, fond, bas }, plus || {});

  PB.ajouterEtape(Object.assign({ id: 'dinos', nom: 'Les dinosaures', ville: 'Il y a très longtemps', emoji: '🦖', dialogue: [
    { qui: 'Papa', texte: 'Attache ta ceinture : la machine à remonter le temps démarre ! 3… 2… 1…' },
    { qui: 'Fiston', texte: 'WAOUH ! Des dinosaures ! Des vrais !' },
    { qui: 'Papa', texte: 'On doit creuser pour trouver un squelette : tape très vite sur l\'écran 🦴' },
    { qui: 'Fiston', texte: 'Et après, on fait une balade sur le dos d\'un tricératops !' }
  ] }, E), {
    monture: {
      dessin: S.triceratops, selle: 16,
      bonus(c, x, y, t) { c.save(); c.translate(x, y + 6); c.scale(0.5, 0.5); S.triceratops(c, 0, 0, t); c.restore(); },
      mots: [['🏂 Snowboard ! Fonce sur la piste', '🦕 Un tricératops ! Grimpe sur son dos'], ['🏂 Descente ! Saute sur les tremplins · ⬇ en l\'air = figure', '🦕 Au galop préhistorique ! · ⬇ en l\'air = figure'],
        ['❄️ Pas de snowboard : on s\'enfonce dans la neige…', '🌋 À pied dans la boue, on avance tout doucement…'], ['SNOWBOARD RANGE', 'MERCI TRICERATOPS !']]
    },
    zones: PB.zones8(Array(8).fill(Z('terreDino', 'dinos', '#ffd59a', '#5fae4e'))),
    epreuves: [{ x: 1750, jeu: 'fouilles' }, { x: 4600, jeu: 'oeufsDino' }, { x: 5550, jeu: 'gigot' }],
    glisses: [{ x: 3000, w: 1300 }],
    plateformes: [B(950, 124, 40, 'rocher'), B(1300, 112, 36, 'tronc'), B(2400, 120, 44, 'rocher'), B(2650, 104, 36, 'rocher'), B(4800, 118, 40, 'tronc'), { x: 5300, w: 30, type: 'trampoline' }, B(5700, 110, 40, 'rocher')],
    bonus: [{ x: 2860, h: 12, type: 'snowboard' }],
    dore: { x: 2668, h: 90 },
    decors: [{ type: 'd_squelette', x: 1150 }, { type: 'd_squelette', x: 5000 }, { type: 'd_machineTemps', x: 6300 }]
  });
  PB.ajouterEtape(Object.assign({ id: 'chevaliers', nom: 'Les chevaliers', ville: 'Au temps des châteaux forts', emoji: '🏰', dialogue: [
    { qui: 'Fiston', texte: 'Un château fort ! Avec des chevaliers en armure !' },
    { qui: 'Papa', texte: 'C\'est le grand tournoi : touche quand ta lance est pile sur le bouclier 🛡️' },
    { qui: 'Fiston', texte: 'Attention aux boulets qui roulent et aux petits dragons qui volent !' }
  ] }, E), {
    zones: PB.zones8(Array(8).fill(Z('paves', 'chateau', '#c9e8ff', '#7cc46a'))),
    epreuves: [{ x: 2450, jeu: 'joute' }, { x: 3700, jeu: 'arc' }, { x: 5000, jeu: 'donjon' }],
    plateformes: [B(950, 124, 40, 'pierre'), B(1300, 110, 44, 'pierre'), B(1700, 96, 36, 'pierre'), B(3100, 122, 40, 'caisse'), B(3500, 108, 44, 'pierre'), B(3900, 92, 36, 'pierre'),
      B(4700, 120, 44, 'caisse'), B(5300, 104, 40, 'pierre'), B(5700, 120, 36, 'caisse')],
    dore: { x: 3918, h: 102 },
    decors: [{ type: 'd_machineTemps', x: 6300 }]
  });
  PB.ajouterEtape(Object.assign({ id: 'egypte', nom: 'L\'Égypte', ville: 'Au temps des pharaons', emoji: '🐫', dialogue: [
    { qui: 'Papa', texte: 'Il fait très chaud ! On est au pays des pharaons, avec les pyramides 🔺' },
    { qui: 'Fiston', texte: 'Je peux aider à construire une pyramide ? Je touche pour poser chaque pierre bien au-dessus !' },
    { qui: 'Papa', texte: 'Après, on entre DANS la pyramide : il y fait tout noir. Ramasse la torche avant d\'entrer !' },
    { qui: 'Fiston', texte: 'Et gare aux momies… elles sont lentes mais elles sont là ! 😱' }
  ] }, E), {
    mots: [['🏮 Lanterne ! Elle éclaire dans le noir', '🔦 Une torche ! Elle éclaire dans la pyramide'], ['🏮 La lanterne éclaire le couloir sombre', '🔦 La torche éclaire les couloirs de la pyramide'],
      ['🌑 Il fait tout noir… sans lanterne on ne voit presque rien !', '🌑 Il fait tout noir dans la pyramide… sans torche on ne voit presque rien !']],
    zones: PB.zones8([Z('sableEgypte', 'egypte', '#ffe8b0', '#ecc77a'), Z('sableEgypte', 'egypte', '#ffe8b0', '#ecc77a'), Z('sableEgypte', 'egypte', '#ffe8b0', '#ecc77a'),
      Z('dalleTombeau', 'tombeau', '#3a2a1a', '#5b4228', { noir: true }), Z('dalleTombeau', 'tombeau', '#3a2a1a', '#5b4228', { noir: true }),
      Z('sableEgypte', 'egypte', '#ffe8b0', '#ecc77a'), Z('sableEgypte', 'egypte', '#ffe8b0', '#ecc77a'), Z('sableEgypte', 'egypte', '#ffe8b0', '#ecc77a')]),
    epreuves: [{ x: 1750, jeu: 'pyramide' }, { x: 4600, jeu: 'tresor' }, { x: 5450, jeu: 'chameau' }],
    plateformes: [B(950, 124, 40, 'sable'), B(1300, 112, 36, 'sable'), B(2400, 120, 44, 'sable'), B(2700, 104, 36, 'sable'), B(3200, 122, 40, 'pierre'), B(3800, 116, 40, 'pierre'),
      B(4300, 104, 36, 'pierre'), B(5100, 118, 44, 'sable'), B(5600, 108, 40, 'sable')],
    bonus: [{ x: 2950, h: 12, type: 'lanterne' }],
    dore: { x: 2718, h: 88 },
    decors: [{ type: 'd_sphinx', x: 1150 }, { type: 'd_sphinx', x: 5300 }, { type: 'd_machineTemps', x: 6300 }]
  });
  PB.ajouterEtape(Object.assign({ id: 'futur', nom: 'Le futur', ville: 'En l\'an 3000', emoji: '🤖', dialogue: [
    { qui: 'Fiston', texte: 'Des voitures volantes ! Et des robots partout ! On est dans le futur !' },
    { qui: 'Papa', texte: 'Ici, les rues s\'arrêtent au-dessus du vide. Ramasse l\'hoverboard et touche l\'écran pour planer !' },
    { qui: 'Papa', texte: 'Et après, on rentre à la maison avec la machine à remonter le temps 🕰️' }
  ] }, E), {
    zones: PB.zones8(Array(8).fill(Z('solFutur', 'futur', '#1d1040', '#2b2e45'))),
    epreuves: [{ x: 1550, jeu: 'recharge' }, { x: 3650, jeu: 'pilote' }, { x: 5550, jeu: 'robotGeant' }],
    vols: [{ x: 2300, w: 460 }, { x: 4600, w: 480 }],
    vol: {
      engin(c, cx, y, t) { R(c, cx - 12, y + 1, 24, 3, '#2fd0c4'); R(c, cx - 10, y + 4, 20, 1, '#ff3d8b'); for (let k = 0; k < 3; k++) R(c, cx - 8 + k * 7, y + 5, 3, 2 + Math.abs(Math.sin(t * 20 + k)) * 3, 'rgba(47,208,196,0.6)'); },
      bonus(c, x, y, t) { R(c, x - 9, y, 18, 3, '#2fd0c4'); R(c, x - 8, y + 3, 16, 1, '#ff3d8b'); R(c, x - 5, y + 4, 2, 2, 'rgba(47,208,196,0.6)'); R(c, x + 3, y + 4, 2, 2, 'rgba(47,208,196,0.6)'); },
      vide(c, x, w, H, t) {
        R(c, x, 0, w, H, '#0b0820'); for (let k = 0; k < w; k += 16) R(c, x + k, PB.CONFIG.SOL + 10 + (k % 3) * 8, 8, 40, k % 32 ? '#2b2e45' : '#3a3f5f');
        for (let k = 6; k < w - 6; k += 24) R(c, x + k, PB.CONFIG.SOL + 4, 2, 2, Math.floor(t * 4 + k) % 2 ? '#ff3d8b' : '#2fd0c4');
        R(c, x, 0, 3, H, '#2fd0c4'); R(c, x + w - 3, 0, 3, H, '#2fd0c4');
      },
      mots: [['🧹 Balai de sorcière ! Tu vas pouvoir voler', '🛹 Un hoverboard ! Tu vas pouvoir planer'], ['🧹 Décollage ! Touche l\'écran pour voler · gare aux ronces', '🛹 C\'est parti ! Touche l\'écran pour planer · ne touche pas le bas'],
        ['😱 Pas de balai pour traverser le ravin !', '😱 Pas d\'hoverboard pour traverser le vide !'], ['LES RONCES PIQUENT !', 'BZZT ! ATTENTION !']]
    },
    plateformes: [B(950, 124, 40, 'futur'), B(1300, 110, 44, 'futur'), B(1700, 124, 36, 'metal'), B(3100, 112, 44, 'futur'), B(3500, 98, 36, 'futur'), B(3900, 118, 44, 'metal'), B(5400, 108, 44, 'futur'), B(5800, 122, 36, 'metal')],
    bonus: [{ x: 2160, h: 12, type: 'balai' }, { x: 4460, h: 12, type: 'balai' }],
    dore: { x: 3518, h: 92 },
    decors: [{ type: 'd_machineTemps', x: 6300 }]
  });
})();

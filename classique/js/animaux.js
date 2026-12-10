/* =========================================================
   NIVEAU 6 · LES ANIMAUX DU MONDE 🦁  ✏️
   Étapes : la ferme (balade à poney), la jungle (rivières),
   la savane (balade à dos d'éléphant), la banquise (on glisse
   sur un phoque et on nage avec les pingouins).
   Mini-jeux : FAIRE SAUTER LES MOUTONS et NOURRIR LES GIRAFES
   ========================================================= */
window.PB = window.PB || {};
(function () {
  const R = PB.px, rond = PB.rond;
  const ovale = (c, x, y, rx, ry, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); };

  /* ---------------- dessins ---------------- */
  const S = {
    oie(c, x, sol, t) {
      const b = Math.sin(t * 10) > 0 ? 1 : 0;
      ovale(c, x, sol - 7, 7, 5, '#ffffff'); R(c, x + 3, sol - 17, 3, 10, '#ffffff'); rond(c, x + 5, sol - 17, 3, '#ffffff');
      R(c, x + 7, sol - 17 + b, 4, 2, '#ff9e1a'); R(c, x + 5, sol - 18, 1, 1, '#1d1f26'); R(c, x - 2, sol - 3, 2, 3, '#ff9e1a'); R(c, x + 2, sol - 3, 2, 3, '#ff9e1a');
    },
    foin(c, x, cy, t) { rond(c, x, cy, 7, '#e8c45a'); c.strokeStyle = '#c9a03a'; c.lineWidth = 1; c.beginPath(); c.arc(x, cy, 4, t, t + 4); c.stroke(); },
    corbeau(c, x, y, t) {
      const a = Math.sin(t * 12) * 4; R(c, x - 5, y - 2, 11, 5, '#1d1f26'); R(c, x + 5, y - 4, 4, 4, '#1d1f26'); R(c, x + 9, y - 3, 3, 2, '#ffd23f');
      R(c, x - 3, y - 2 - a, 7, 2, '#2b2e35'); R(c, x + 6, y - 3, 1, 1, '#ffffff');
    },
    oeuf(c, x, y, pose) {
      if (pose) { ovale(c, x, y - 1, 6, 2, '#ffe066'); R(c, x - 5, y - 4, 3, 3, '#ffffff'); R(c, x + 2, y - 4, 3, 3, '#ffffff'); return; }
      ovale(c, x, y - 5, 4, 5, '#ffffff'); R(c, x - 1, y - 8, 1, 1, '#e8e2d8');
    },
    serpent(c, x, sol, t) {
      for (let k = 0; k < 6; k++) rond(c, x - 8 + k * 3, sol - 3 - Math.abs(Math.sin(t * 6 + k)) * 3, 3, k % 2 ? '#2fae5a' : '#7bd389');
      rond(c, x + 9, sol - 8, 4, '#2fae5a'); R(c, x + 9, sol - 10, 1, 1, '#1d1f26'); R(c, x + 12, sol - 7, 3, 1, '#e8232b');
    },
    coco(c, x, cy, t) { rond(c, x, cy, 6, '#7a4a2a'); R(c, x - 2, cy - 3, 1, 1, '#3a2010'); R(c, x + 1, cy - 3, 1, 1, '#3a2010'); R(c, x - 1, cy, 1, 1, '#3a2010'); },
    perroquet(c, x, y, t) {
      const a = Math.sin(t * 12) * 4; R(c, x - 5, y - 2, 10, 5, '#e8232b'); R(c, x + 4, y - 4, 4, 4, '#e8232b'); R(c, x + 8, y - 3, 2, 3, '#ffd23f');
      R(c, x - 3, y - 2 - a, 7, 2, '#2f6fd8'); R(c, x - 9, y, 5, 2, '#ffd23f'); R(c, x + 6, y - 3, 1, 1, '#1d1f26');
    },
    banane(c, x, y, pose, t) {
      c.save(); c.translate(x, y - 3); c.rotate(pose ? 0 : t * 5);
      c.strokeStyle = '#ffd23f'; c.lineWidth = 3; c.beginPath(); c.arc(0, -4, 6, 0.3, Math.PI - 0.3); c.stroke(); R(c, -6, -2, 2, 2, '#7a4a2a');
      c.restore();
    },
    phaco(c, x, sol, t) {
      const b = Math.sin(t * 10) > 0 ? 1 : 0; ovale(c, x, sol - 7, 9, 5, '#8a6a52'); rond(c, x + 8, sol - 8, 4, '#8a6a52');
      R(c, x + 10, sol - 6, 3, 2, '#f5f0e6'); R(c, x + 8, sol - 10, 1, 1, '#1d1f26'); R(c, x - 6, sol - 3, 2, 3 - b, '#6b4e3a'); R(c, x + 4, sol - 3, 2, 2 + b, '#6b4e3a');
      for (let k = 0; k < 5; k++) R(c, x - 6 + k * 3, sol - 13, 1, 2, '#3a2a20');
    },
    pierre(c, x, cy, t) { ovale(c, x, cy, 7, 6, '#a39382'); R(c, x - 3, cy - 3, 3, 2, '#c4b8a6'); },
    vautour(c, x, y, t) {
      const a = Math.sin(t * 8) * 3; R(c, x - 6, y - 2, 12, 5, '#5b4a44'); R(c, x + 5, y - 5, 4, 4, '#ff9e9e'); R(c, x + 9, y - 4, 2, 2, '#ffd23f');
      R(c, x - 10, y - 2 - a, 20, 2, '#3a2f2a'); R(c, x + 3, y - 2, 3, 2, '#f5f0e6');
    },
    mangue(c, x, y, pose) { ovale(c, x, y - 4, 5, 4, pose ? '#ff9e1a' : '#ffb000'); R(c, x, y - 9, 1, 2, '#3f8f3a'); R(c, x + 1, y - 9, 3, 1, '#3f8f3a'); },
    pingouin(c, x, sol, t) {
      const b = Math.sin(t * 9) * 1.5; ovale(c, x, sol - 8, 5, 8, '#1d1f26'); ovale(c, x + 1, sol - 7, 3, 6, '#ffffff');
      R(c, x - 1, sol - 14, 1, 1, '#ffffff'); R(c, x + 2, sol - 14, 1, 1, '#ffffff'); R(c, x + 4, sol - 12, 3, 1, '#ff9e1a');
      R(c, x - 6, sol - 9 + b, 2, 5, '#1d1f26'); R(c, x - 3, sol - 1, 3, 1, '#ff9e1a'); R(c, x + 1, sol - 1, 3, 1, '#ff9e1a');
    },
    bouleNeige(c, x, cy) { rond(c, x, cy, 6, '#ffffff'); rond(c, x - 2, cy - 2, 2, '#e8f4fb'); },
    mouette(c, x, y, t) { const a = Math.sin(t * 12) * 4; R(c, x - 5, y - 1, 10, 4, '#ffffff'); R(c, x + 4, y - 3, 4, 3, '#ffffff'); R(c, x + 8, y - 2, 2, 1, '#ffd23f'); R(c, x - 3, y - 1 - a, 7, 2, '#c9d3df'); },
    glacon(c, x, y, pose, t) {
      if (pose) { R(c, x - 5, y - 3, 10, 3, '#bfe7ff'); R(c, x - 4, y - 3, 3, 1, '#ffffff'); return; }
      c.fillStyle = '#bfe7ff'; c.beginPath(); c.moveTo(x - 4, y - 12); c.lineTo(x + 4, y - 12); c.lineTo(x, y); c.fill(); R(c, x - 2, y - 11, 1, 5, '#ffffff');
    },
    carotte(c, x, y, t) {
      c.save(); c.translate(x, y); c.rotate(t * 2);
      c.fillStyle = '#ff7a1a'; c.beginPath(); c.moveTo(-6, -2); c.lineTo(6, 0); c.lineTo(-6, 2); c.fill(); R(c, -9, -2, 3, 1, '#2fae5a'); R(c, -9, 1, 3, 1, '#2fae5a');
      c.restore();
    },
    mouton(c, x, y, t, rate) {
      for (let k = 0; k < 5; k++) rond(c, x - 6 + (k % 3) * 5, y - 9 - (k > 2 ? 4 : 0), 4, '#ffffff');
      ovale(c, x + 8, y - 9, 3, 3, '#1d1f26'); R(c, x + 8, y - 10, 1, 1, '#ffffff');
      const p = Math.sin(t * 16) > 0 ? 1 : 0; R(c, x - 5, y - 5, 2, 5 - p, '#1d1f26'); R(c, x + 4, y - 5, 2, 4 + p, '#1d1f26');
      if (rate) { PB.decors.c = c; PB.decors.texte('BEE !', x, y - 22, 5, '#e8232b'); }
    },
    /* les montures */
    poney(c, cx, pied, t) {
      const p = Math.sin(t * 16) > 0 ? 2 : 0;
      ovale(c, cx, pied - 12, 12, 5, '#a8703c'); R(c, cx - 9, pied - 9, 3, 9 - p, '#8a5a2e'); R(c, cx + 6, pied - 9, 3, 7 + p, '#8a5a2e');
      R(c, cx + 9, pied - 21, 5, 10, '#a8703c'); ovale(c, cx + 14, pied - 20, 5, 3, '#a8703c'); R(c, cx + 16, pied - 21, 1, 1, '#1d1f26');
      R(c, cx + 8, pied - 23, 3, 8, '#5b3a24'); R(c, cx - 14, pied - 14, 3, 8, '#5b3a24'); R(c, cx - 3, pied - 17, 8, 3, '#e8232b');
    },
    elephant(c, cx, pied, t) {
      const p = Math.sin(t * 10) > 0 ? 2 : 0;
      ovale(c, cx, pied - 15, 16, 9, '#9aa3ad'); R(c, cx - 12, pied - 10, 5, 10 - p, '#8a9099'); R(c, cx + 7, pied - 10, 5, 8 + p, '#8a9099');
      rond(c, cx + 15, pied - 18, 7, '#9aa3ad'); ovale(c, cx + 11, pied - 18, 4, 6, '#b9c2cc'); R(c, cx + 19, pied - 14, 3, 12, '#9aa3ad'); R(c, cx + 17, pied - 20, 1, 1, '#1d1f26');
      R(c, cx - 6, pied - 25, 12, 3, '#e8232b'); R(c, cx - 6, pied - 22, 12, 1, '#ffd23f');
    },
    phoque(c, cx, pied, t) {
      ovale(c, cx, pied - 5, 15, 5, '#6b7280'); rond(c, cx + 13, pied - 8, 5, '#6b7280'); R(c, cx + 15, pied - 10, 1, 1, '#1d1f26'); R(c, cx + 17, pied - 7, 2, 1, '#1d1f26');
      R(c, cx - 17, pied - 4, 4, 3, '#5b6270'); R(c, cx + 2, pied - 2, 5, 2, '#5b6270'); R(c, cx - 6, pied - 9, 6, 2, 'rgba(255,255,255,0.35)');
    }
  };

  /* ---------------- les décors ---------------- */
  PB.theme('ferme', {
    ciel: ['#8fd3ff', '#d8f3ff'], astre: [100, 24, 10, '#ffe066'],
    couches: [{ type: 'collines', col: '#9fd88a', h: 34, per: 180, k: 0.2 }, { type: 'arbres', col: '#4fa04a', h: 50, per: 130, k: 0.35 }, { type: 'barriere', col: '#ffffff', h: 14, per: 40, k: 0.8 }],
    plus(c, Rr, a, b, camX, t, bas) {
      for (let x = Math.floor((camX * 0.5 + a) / 500) * 500; x - camX * 0.5 < b + 100; x += 500) {   /* la grange */
        const sx = x - camX * 0.5 + 120; R(c, sx, bas - 60, 70, 46, '#c8102e');
        c.fillStyle = '#8a1020'; c.beginPath(); c.moveTo(sx - 6, bas - 60); c.lineTo(sx + 35, bas - 86); c.lineTo(sx + 76, bas - 60); c.fill();
        R(c, sx + 24, bas - 40, 22, 26, '#ffffff'); R(c, sx + 26, bas - 38, 18, 22, '#8a1020'); R(c, sx + 30, bas - 74, 10, 8, '#ffffff');
      }
    }
  });
  PB.theme('jungleSauvage', {
    ciel: ['#3f8f3a', '#9fd88a'],
    couches: [{ type: 'arbres', col: '#2f7a3a', h: 90, per: 70, k: 0.25 }, { type: 'palmiers', col: '#3f8f3a', h: 70, per: 110, k: 0.5 }],
    plus(c, Rr, a, b, camX, t) { for (let x = Math.floor((camX * 0.7 + a) / 50) * 50; x - camX * 0.7 < b; x += 50) { const sx = x - camX * 0.7, h = 30 + (x * 7) % 40; R(c, sx, 0, 2, h, '#5b8a2e'); R(c, sx - 3, h, 8, 3, '#7bd389'); } }
  });
  PB.theme('savane', {
    ciel: ['#ff9e6b', '#ffe39a'], astre: [250, 40, 18, '#ffd23f'],
    couches: [{ type: 'montagnes', col: '#d9a06b', h: 50, per: 200, k: 0.15 }, { type: 'dunes', col: '#e8c45a', h: 20, per: 160, k: 0.3 }],
    plus(c, Rr, a, b, camX, t, bas) {
      for (let x = Math.floor((camX * 0.6 + a) / 170) * 170; x - camX * 0.6 < b + 60; x += 170) {   /* acacias */
        const sx = x - camX * 0.6 + 40; R(c, sx, bas - 44, 4, 44, '#6b4422'); ovale(c, sx + 2, bas - 46, 26, 6, '#5f8a3a');
        if ((x / 170) % 2 === 0) { R(c, sx + 40, bas - 50, 4, 50, '#e8b04a'); R(c, sx + 40, bas - 56, 10, 6, '#e8b04a'); for (let k = 0; k < 4; k++) R(c, sx + 41, bas - 46 + k * 10, 2, 3, '#a8703c'); }
      }
    }
  });
  PB.theme('banquise', {
    ciel: ['#1d2a5a', '#8fd3ff'], etoiles: true,
    couches: [{ type: 'icebergs', col: '#ffffff', col2: '#bfe7ff', h: 60, per: 140, k: 0.25 }, { type: 'vagues', col: '#2f6fd8', h: 10, per: 90, k: 0.4 }],
    plus(c, Rr, a, b, camX, t) { for (let k = 0; k < 4; k++) { c.fillStyle = ['rgba(123,211,137,0.25)', 'rgba(47,208,196,0.2)', 'rgba(155,107,255,0.18)', 'rgba(123,211,137,0.2)'][k]; c.beginPath(); c.ellipse(a + (b - a) / 2 + Math.sin(t * 0.5 + k) * 30, 20 + k * 6, (b - a) * 0.6, 6, 0.05 * k, 0, Math.PI * 2); c.fill(); } }
  });
  Object.assign(PB.SOLS, {
    herbeFerme: { base: '#7cc46a', haut: '#9fe08a', motif: 'herbe', cols: ['#5fae4e', '#9fe08a'] },
    terreJungle: { base: '#6b4422', haut: '#3f8f3a', motif: 'taches', cols: ['#5b3a1e', '#7a5232'] },
    savane: { base: '#d9b56a', haut: '#e8c45a', motif: 'herbe', cols: ['#c9a03a', '#e8d07a'] },
    banquise: { base: '#e8f4fb', haut: '#ffffff', motif: 'glace', cols: ['#bfe7ff'], n: 26 }
  });
  Object.assign(PB.decors, {
    d_animauxFin(x, sol, t) { S.poney(this.c, x - 30, sol, t); S.elephant(this.c, x + 20, sol, t); S.pingouin(this.c, x + 50, sol, t); this.texte('BRAVO !', x, sol - 50, 9, '#ff3d8b'); },
    d_vache(x, sol, t) { const c = this.c; ovale(c, x, sol - 12, 13, 7, '#ffffff'); ovale(c, x - 4, sol - 13, 4, 3, '#1d1f26'); ovale(c, x + 6, sol - 10, 3, 2, '#1d1f26'); R(c, x - 10, sol - 7, 3, 7, '#ffffff'); R(c, x + 7, sol - 7, 3, 7, '#ffffff'); R(c, x + 11, sol - 20, 6, 8, '#ffffff'); R(c, x + 13, sol - 14, 6, 3, '#ff9ecb'); R(c, x + 12, sol - 18, 1, 1, '#1d1f26'); }
  });

  for (const [id, F] of Object.entries({
    ferme: { style: 'arche', texte: 'LA FERME', col: '#c8102e', mur: '#a8703c', deco: (D, c, Rr, x, sol, t) => { D.d_vache(x + 20, sol, t); S.oie(c, x + 240, sol, t); S.poney(c, x + 300, sol, t); } },
    jungle: { style: 'arche', texte: 'LA JUNGLE', col: '#2f7a3a', mur: '#7a4a2a', deco: (D, c, Rr, x, sol, t) => { S.perroquet(c, x + 130, sol - 150, t); S.serpent(c, x + 240, sol, t); } },
    savane: { style: 'arche', texte: 'SAFARI', col: '#c9802a', mur: '#e8c45a', deco: (D, c, Rr, x, sol, t) => { S.elephant(c, x + 280, sol, t); S.phaco(c, x + 20, sol, t); } },
    banquise: { style: 'arche', texte: 'BANQUISE', col: '#2f6fd8', mur: '#ffffff', deco: (D, c, Rr, x, sol, t) => { S.pingouin(c, x + 20, sol, t); S.pingouin(c, x + 36, sol, t + 1); S.phoque(c, x + 280, sol, t); } }
  })) PB.facade(id, F);
  PB.dehors('ferme', { ciel: ['#8fd3ff', '#d8f3ff'], couches: [{ type: 'collines', col: '#9fd88a', h: 34, per: 180, k: 0.2 }], sol: PB.SOLS.herbeFerme });
  PB.dehors('jungle', { ciel: ['#5fae4e', '#c9f2c7'], couches: [{ type: 'palmiers', col: '#3f8f3a', h: 70, per: 110, k: 0.5 }], sol: PB.SOLS.terreJungle });
  PB.dehors('savane', { ciel: ['#ff9e6b', '#ffe39a'], couches: [{ type: 'dunes', col: '#e8c45a', h: 20, per: 160, k: 0.3 }], sol: PB.SOLS.savane });
  PB.dehors('banquise', { ciel: ['#1d2a5a', '#8fd3ff'], etoiles: true, couches: [{ type: 'icebergs', col: '#ffffff', h: 60, per: 140, k: 0.25 }], sol: PB.SOLS.banquise });

  PB.pieges('ferme', { cornet: S.oie, ballon: S.foin, vol: S.corbeau, tombe: S.oeuf });
  PB.pieges('jungle', { cornet: S.serpent, ballon: S.coco, vol: S.perroquet, tombe: S.banane });
  PB.pieges('savane', { cornet: S.phaco, ballon: S.pierre, vol: S.vautour, tombe: S.mangue });
  PB.pieges('banquise', { cornet: S.pingouin, ballon: S.bouleNeige, vol: S.mouette, tombe: S.glacon });
  PB.ajouterArme('carotte', { emoji: '🥕', txt: '🥕 Carottes ! Lance-les : les animaux adorent', halo: 'rgba(255,122,26,0.4)', dessin: (c, x, y, t) => S.carotte(c, x, y, t) });

  /* les montures : on remplace le snowboard par un animal ✏️ */
  const monture = (nom, emoji, dessin, selle) => ({
    dessin, selle,
    bonus(c, x, y, t) { c.save(); c.translate(x, y + 6); c.scale(0.6, 0.6); dessin(c, 0, 0, t); c.restore(); },
    mots: [['🏂 Snowboard ! Fonce sur la piste', emoji + ' ' + nom + ' ! Grimpe dessus et en avant'], ['🏂 Descente ! Saute sur les tremplins · ⬇ en l\'air = figure', emoji + ' En route ! Saute les obstacles · ⬇ en l\'air = figure'],
      ['❄️ Pas de snowboard : on s\'enfonce dans la neige…', '🐾 À pied, on avance tout doucement…'], ['SNOWBOARD RANGE', 'MERCI ' + nom.toUpperCase() + ' !']]
  });

  /* ---------------- les mini-jeux ---------------- */
  PB.MINIJEUX.moutons = {
    titre: 'SAUTE, MOUTON !', emoji: '🐑', consigne: 'TOUCHE POUR FAIRE SAUTER LE MOUTON',
    init(M, P) { M.i = 0; M.ok = 0; M.N = 6; M.niv = P.diff.niveau; this.suivant(M); },
    suivant(M) { M.s = { x: -10, y: 0, vy: 0, v: (70 + Math.random() * 30) * (0.9 + 0.1 * M.niv), saute: false, passe: false, rate: false }; M.te = 0; },
    maj(M, P, dt, tap) {
      const s = M.s, fx = 130; M.te += dt;
      if (!s.rate) s.x += s.v * dt;
      if (s.y > 0 || s.vy > 0) { s.vy -= 300 * dt; s.y += s.vy * dt; if (s.y <= 0) { s.y = 0; s.vy = 0; } }
      else if (tap && !s.saute && !s.rate) { s.vy = 125; s.saute = true; PB.audio.jouer('saut'); }
      if (!s.passe && s.x >= fx - 6 && s.x <= fx + 6 && s.y < 11) { s.passe = true; s.rate = true; M.te = 0; PB.audio.jouer('faux'); }
      if (!s.passe && s.x > fx + 6) { s.passe = true; M.ok++; PB.audio.jouer('tic'); }
      if ((s.rate && M.te > 0.7) || s.x > 230) { M.i++; if (M.i >= M.N) return true; this.suivant(M); }
      return M.t > 60;
    },
    dessin(c, M, P, b) {
      const D = PB.decors, sol = b.y + b.h - 12, s = M.s, fx = b.x + 130;
      R(c, b.x, b.y, b.w, b.h, '#bfe7ff'); R(c, b.x, sol, b.w, 12, '#7cc46a'); ovale(c, b.x + 60, sol, 80, 18, '#9fd88a');
      R(c, fx - 2, sol - 11, 3, 11, '#7a4a2a'); R(c, fx + 5, sol - 11, 3, 11, '#7a4a2a'); R(c, fx - 5, sol - 10, 16, 2, '#a8703c'); R(c, fx - 5, sol - 5, 16, 2, '#a8703c');
      S.mouton(c, b.x + s.x, sol - s.y, P.t, s.rate);
      for (let k = 0; k < M.N; k++) R(c, b.x + 8 + k * 9, b.y + 6, 7, 5, k < M.i ? '#c9d3df' : '#ffffff');
      D.texte(M.ok + ' / ' + M.N, b.x + b.w - 18, b.y + 8, 5, '#1d2433');
    },
    note(M) { return { medaille: medailleSelon(M.ok, 5, 4, 2), txt: M.ok + ' / ' + M.N + ' MOUTONS' }; }
  };
  PB.MINIJEUX.nourrir = PB.mjTiming({
    titre: 'NOURRIR LES GIRAFES', emoji: '🦒', consigne: 'TOUCHE QUAND LES FEUILLES SONT AU-DESSUS DE LA GIRAFE', unite: 'GIRAFES', bravo: 'MIAM !',
    dessin(c, M, P, b, X, D, Rr) {
      const sol = b.y + b.h - 10; R(c, b.x, b.y, b.w, b.h, '#ffe39a'); R(c, b.x, sol, b.w, 10, '#d9b56a');
      const gx = X(M.z), gy = b.y + 34;
      R(c, gx - 2, gy, 5, sol - gy, '#e8b04a'); for (let k = 0; k < 5; k++) R(c, gx - 1, gy + 4 + k * 10, 3, 3, '#a8703c');
      ovale(c, gx + 4, gy - 2, 7, 4, '#e8b04a'); R(c, gx, gy - 9, 1, 4, '#a8703c'); R(c, gx + 3, gy - 9, 1, 4, '#a8703c'); R(c, gx + 5, gy - 4, 1, 1, '#1d1f26');
      if (M.etat === 'res' && M.res) R(c, gx + 8, gy - 2, 3, 2, '#e8232b');
      const fx = X(M.u), fy = M.etat === 'res' ? b.y + 16 + Math.min(1, M.te * 3) * 14 : b.y + 16;
      R(c, b.x, b.y + 10, b.w, 2, '#a8703c'); R(c, fx, b.y + 10, 1, fy - b.y - 10, '#7a4a2a');
      for (let k = 0; k < 5; k++) rond(c, fx - 4 + (k % 3) * 4, fy + (k > 2 ? 4 : 0), 3, k % 2 ? '#3f8f3a' : '#5fae4e');
      PB.barreTiming(M, b, X, Rr);
    }
  });

  /* ---------------- encore des mini-jeux (avec les moules de mondes.js) ✏️ ---------------- */
  const PRE = { ciel: '#bfe7ff', sol: '#7cc46a' }, JUNGLE = { ciel: '#9fd88a', sol: '#6b4422' }, SAVANE = { ciel: '#ffe39a', sol: '#d9b56a' }, GLACE = { ciel: '#8fd3ff', sol: '#ffffff' };
  PB.MINIJEUX.oeufs = PB.jeuAttrape(Object.assign({ titre: 'LES OEUFS DES POULES', emoji: '🥚', unite: 'OEUFS', panier: '🧺', objets: ['🥚'], bravo: 'PAS CASSE !' }, PRE));
  PB.MINIJEUX.bottes = PB.jeuEmpile(Object.assign({ titre: 'LES BOTTES DE FOIN', emoji: '🌾', unite: 'BOTTES', bravo: 'COCORICO !', couleurs: ['#e8c45a', '#d9b04a', '#f5da7a'], sommet: '🐓' }, PRE));
  PB.MINIJEUX.lianes = PB.jeuViser(Object.assign({ titre: 'LE SINGE SUR SA LIANE', emoji: '🐒', consigne: 'TOUCHE QUAND LE SINGE EST SOUS LA BANANE', unite: 'BANANES', bravo: 'HOP !', cible: '🍌', curseur: '🐒' }, JUNGLE));
  PB.MINIJEUX.tamtam = PB.jeuTapeVite(Object.assign({ titre: 'LE TAM-TAM', emoji: '🥁', consigne: 'TAPE TRES VITE SUR LE TAM-TAM !', bravo: 'BOUM BOUM !', mode: 'grandit', perso: '🥁' }, JUNGLE));
  PB.MINIJEUX.noix = PB.jeuAttrape(Object.assign({ titre: 'LES FRUITS DE LA JUNGLE', emoji: '🥥', unite: 'FRUITS', panier: '🐵', objets: ['🥥', '🍍', '🥭'], bravo: 'MERCI !' }, JUNGLE));
  PB.MINIJEUX.guepard = PB.jeuTapeVite(Object.assign({ titre: 'LA COURSE DU GUEPARD', emoji: '🐆', consigne: 'TAPE TRES VITE : LE GUEPARD FONCE !', bravo: 'QUELLE VITESSE !', mode: 'course', perso: '🐆', but: '🏁' }, SAVANE));
  PB.MINIJEUX.pointEau = PB.jeuAttrape(Object.assign({ titre: 'L\'ELEPHANT A SOIF', emoji: '💧', unite: 'GOUTTES', panier: '🐘', objets: ['💧'], bravo: 'SLURP !' }, SAVANE));
  PB.MINIJEUX.pecheGlace = PB.jeuViser(Object.assign({ titre: 'LE PINGOUIN PLONGE', emoji: '🐧', consigne: 'TOUCHE QUAND LE PINGOUIN EST SOUS LE POISSON', unite: 'POISSONS', bravo: 'MIAM !', cible: '🐟', curseur: '🐧' }, GLACE));
  PB.MINIJEUX.igloo = PB.jeuEmpile(Object.assign({ titre: 'L\'IGLOO', emoji: '🧊', unite: 'BLOCS', bravo: 'BIEN AU CHAUD !', couleurs: ['#ffffff', '#e8f4fb', '#bfe7ff'], sommet: '🐧' }, GLACE));
  PB.MINIJEUX.flocons = PB.jeuAttrape(Object.assign({ titre: 'LES FLOCONS', emoji: '❄️', unite: 'FLOCONS', panier: '🧤', objets: ['❄️'] }, { ciel: '#1d2a5a', sol: '#ffffff' }));

  /* ---------------- la musique (inventée) ---------------- */
  PB.MUSIQUES.animaux = {
    tempo: 124, lead: 'cloche', volLead: 0.07,
    melodie: ['F5 . A5 . C6 . A5 .', 'G5 . A5 . A#5 . G5 .', 'F5 . C5 . D5 . F5 .', 'G5 - - . C5 . E5 .',
      'F5 . F5 G5 A5 . F5 .', 'A#5 . A5 . G5 . F5 .', 'E5 . G5 . C6 . A#5 .', 'A5 - - . G5 . F5 .'],
    basse: ['F2 . C3 . F2 . C3 .', 'C3 . G3 . C3 . G3 .', 'D3 . A3 . A#2 . F3 .', 'C3 . G3 . C3 . E3 .',
      'F2 . C3 . F2 . C3 .', 'A#2 . F3 . A#2 . F3 .', 'C3 . G3 . C3 . G3 .', 'F2 . C3 . F2 . . .'],
    batterie: 'k . h . s . h .'
  };

  /* ---------------- les étapes ---------------- */
  const B = (x, y, w, look) => ({ x, y, w, type: 'bloc', look });
  const E = { monde: 6, arme: 'carotte', musique: 'animaux', couleurs: ['#3f8f3a', '#ffffff'] };
  const Z = (sol, motif, fond, bas) => ({ sol, motif, fond, bas });

  PB.ajouterEtape(Object.assign({ id: 'ferme', nom: 'La ferme', ville: 'Chez le fermier', emoji: '🐄', dialogue: [
    { qui: 'Fiston', texte: 'Une ferme ! Il y a des vaches, des oies et des moutons !' },
    { qui: 'Papa', texte: 'Le fermier a besoin d\'aide : touche l\'écran pour faire sauter chaque mouton par-dessus la barrière 🐑' },
    { qui: 'Papa', texte: 'Ensuite, ramasse le poney : on fait une balade au galop !' },
    { qui: 'Fiston', texte: 'Attention aux oies qui pincent et aux œufs qui tombent !' }
  ] }, E), {
    monture: monture('Poney', '🐴', S.poney, 13),
    zones: PB.zones8(Array(8).fill(Z('herbeFerme', 'ferme', '#d8f3ff', '#7cc46a'))),
    epreuves: [{ x: 1750, jeu: 'moutons' }, { x: 2450, jeu: 'oeufs' }, { x: 4900, jeu: 'bottes' }],
    glisses: [{ x: 3000, w: 1300 }],
    plateformes: [B(950, 126, 40, 'foin'), B(1300, 118, 36, 'caisse'), B(2300, 124, 44, 'foin'), B(2600, 108, 36, 'caisse'), B(4700, 120, 40, 'foin'), B(5100, 112, 36, 'caisse'), B(5600, 126, 44, 'foin')],
    bonus: [{ x: 2860, h: 12, type: 'snowboard' }],
    dore: { x: 2618, h: 86 },
    decors: [{ type: 'd_vache', x: 1150 }, { type: 'd_vache', x: 5400 }, { type: 'd_animauxFin', x: 6300 }]
  });
  PB.ajouterEtape(Object.assign({ id: 'jungle', nom: 'La jungle', ville: 'Au cœur de la jungle', emoji: '🐒', dialogue: [
    { qui: 'Papa', texte: 'Bienvenue dans la jungle ! Il fait chaud et tout est vert 🌴' },
    { qui: 'Fiston', texte: 'Il y a des rivières : je saute dedans et je touche l\'écran pour nager !' },
    { qui: 'Papa', texte: 'Méfie-toi des serpents, des noix de coco et des perroquets bavards. Les grandes feuilles font trampoline !' }
  ] }, E), {
    eauLibre: true, annonceEau: '🐊 La rivière ! Touche l\'écran pour nager · reste loin des crocos',
    zones: PB.zones8(Array(8).fill(Z('terreJungle', 'jungleSauvage', '#2f7a3a', '#3f6a2a'))),
    epreuves: [{ x: 1600, jeu: 'lianes' }, { x: 3400, jeu: 'tamtam' }, { x: 4950, jeu: 'noix' }],
    eaux: [{ x: 2400, w: 420 }, { x: 4300, w: 460 }],
    plateformes: [B(950, 124, 40, 'tronc'), B(1300, 112, 36, 'rocher'), { x: 1800, w: 30, type: 'trampoline' }, B(3200, 118, 40, 'tronc'), B(3600, 104, 36, 'rocher'),
      { x: 5200, w: 30, type: 'trampoline' }, B(5600, 120, 40, 'tronc')],
    dore: { x: 3618, h: 90 },
    decors: [{ type: 'd_animauxFin', x: 6300 }]
  });
  PB.ajouterEtape(Object.assign({ id: 'savane', nom: 'La savane', ville: 'Le safari', emoji: '🦁', dialogue: [
    { qui: 'Fiston', texte: 'La savane ! Je vois des girafes et des éléphants !' },
    { qui: 'Papa', texte: 'Les girafes ont faim : touche quand les feuilles sont juste au-dessus de leur tête 🦒' },
    { qui: 'Papa', texte: 'Et après, on monte sur le dos de l\'éléphant pour traverser la plaine !' }
  ] }, E), {
    monture: monture('Éléphant', '🐘', S.elephant, 20),
    zones: PB.zones8(Array(8).fill(Z('savane', 'savane', '#ffe39a', '#d9b56a'))),
    epreuves: [{ x: 1550, jeu: 'guepard' }, { x: 2450, jeu: 'nourrir' }, { x: 5500, jeu: 'pointEau' }],
    glisses: [{ x: 3700, w: 1400 }],
    plateformes: [B(950, 124, 40, 'rocher'), B(1300, 114, 36, 'tronc'), B(1700, 126, 44, 'rocher'), B(3000, 116, 40, 'tronc'), B(5400, 106, 36, 'rocher'), B(5800, 122, 40, 'tronc')],
    bonus: [{ x: 3560, h: 12, type: 'snowboard' }],
    dore: { x: 5418, h: 88 },
    decors: [{ type: 'd_animauxFin', x: 6300 }]
  });
  PB.ajouterEtape(Object.assign({ id: 'banquise', nom: 'La banquise', ville: 'Le pôle Nord', emoji: '🐧', dialogue: [
    { qui: 'Papa', texte: 'Brrr… la banquise ! Il fait très froid, mets ton bonnet 🐧' },
    { qui: 'Fiston', texte: 'Un phoque ! Je peux glisser sur son dos sur la glace ?' },
    { qui: 'Papa', texte: 'Oui ! Et entre les blocs de glace, on nage avec les pingouins. Attention aux glaçons qui tombent !' }
  ] }, E), {
    monture: monture('Phoque', '🦭', S.phoque, 8),
    eauLibre: true, annonceEau: '🐧 Plouf, c\'est froid ! Touche l\'écran pour nager',
    zones: PB.zones8(Array(8).fill(Z('banquise', 'banquise', '#8fd3ff', '#bfe7ff'))),
    epreuves: [{ x: 1400, jeu: 'pecheGlace' }, { x: 3250, jeu: 'igloo' }, { x: 5350, jeu: 'flocons' }],
    glisses: [{ x: 1700, w: 1200 }],
    eaux: [{ x: 3500, w: 420 }, { x: 4700, w: 440 }],
    plateformes: [B(950, 124, 40, 'glace'), B(1300, 112, 36, 'glace'), B(3100, 118, 40, 'glace'), B(4200, 106, 36, 'glace'), B(5500, 120, 44, 'glace')],
    bonus: [{ x: 1560, h: 12, type: 'snowboard' }, { x: 4050, h: 12, type: 'carotte' }],
    dore: { x: 4218, h: 88 },
    decors: [{ type: 'd_animauxFin', x: 6300 }]
  });
})();

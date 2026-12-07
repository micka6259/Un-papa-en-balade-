/* =========================================================
   NIVEAU 8 · TOUT PETIT DANS LA MAISON 🐜  ✏️
   Papa a testé sa machine à rétrécir… et nous voilà grands
   comme des fourmis ! Tout devient géant.
   Étapes : la cuisine, la chambre, la salle de bain, le jardin.
   Mini-jeux : LES MIETTES, LA TOUR DE CUBES, LES BULLES
   ========================================================= */
window.PB = window.PB || {};
(function () {
  const R = PB.px, rond = PB.rond;
  const ovale = (c, x, y, rx, ry, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); };

  /* ---------------- dessins ---------------- */
  const S = {
    /* cuisine */
    fourmi(c, x, sol, t) {
      const p = Math.sin(t * 18) > 0 ? 1 : 0; rond(c, x - 5, sol - 5, 3, '#c8102e'); rond(c, x, sol - 6, 2, '#c8102e'); rond(c, x + 5, sol - 7, 3, '#c8102e');
      R(c, x + 7, sol - 12, 1, 4, '#1d1f26'); R(c, x + 8, sol - 13, 2, 1, '#1d1f26'); for (let k = 0; k < 3; k++) R(c, x - 5 + k * 4, sol - 3, 1, 3, k % 2 === p ? '#1d1f26' : '#5b1010'); R(c, x + 6, sol - 8, 1, 1, '#ffffff');
    },
    raisin(c, x, cy, t) { rond(c, x, cy, 6, '#7b2a8a'); R(c, x - 3, cy - 3, 2, 2, '#b06ac0'); R(c, x, cy - 8, 1, 3, '#5b8a2e'); },
    mouche(c, x, y, t) { const a = Math.sin(t * 30) * 3; ovale(c, x, y, 5, 3, '#2b2e35'); rond(c, x + 5, y - 1, 2, '#e8232b'); c.fillStyle = 'rgba(201,232,255,0.8)'; c.beginPath(); c.ellipse(x - 1, y - 4 - a, 4, 2, -0.4, 0, 6.3); c.fill(); },
    goutte(c, x, y, pose, t, col) {
      col = col || '#c8102e';
      if (pose) { ovale(c, x, y - 1, 7, 2, col); return; }
      c.fillStyle = col; c.beginPath(); c.moveTo(x, y - 12); c.quadraticCurveTo(x + 5, y - 4, x, y); c.quadraticCurveTo(x - 5, y - 4, x, y - 12); c.fill(); R(c, x - 2, y - 6, 1, 2, 'rgba(255,255,255,0.6)');
    },
    /* chambre */
    aspirateur(c, x, sol, t) {
      ovale(c, x, sol - 5, 11, 5, '#2b2e35'); ovale(c, x, sol - 7, 9, 3, '#5b5f68'); R(c, x - 2, sol - 8, 4, 1, Math.floor(t * 4) % 2 ? '#2fd0c4' : '#7bd389');
      for (let k = 0; k < 3; k++) R(c, x - 14 - k * 3, sol - 2 - (k % 2), 1, 1, '#c9cdd2');
    },
    bille(c, x, cy, t) { rond(c, x, cy, 6, '#2f6fd8'); c.save(); c.translate(x, cy); c.rotate(t * 6); R(c, -5, -1, 10, 2, '#ffd23f'); c.restore(); R(c, x - 3, cy - 4, 2, 2, '#ffffff'); },
    avionJouet(c, x, y, t) { R(c, x - 8, y - 2, 16, 4, '#e8232b'); R(c, x - 2, y - 7, 4, 14, '#ffd23f'); R(c, x - 9, y - 5, 2, 4, '#e8232b'); R(c, x + 8, y - 3, 1, 6, Math.floor(t * 30) % 2 ? '#c9cdd2' : '#5b5f68'); },
    cube(c, x, y, pose, t) {
      c.save(); c.translate(x, y - 5); if (!pose) c.rotate(t * 4);
      R(c, -5, -5, 10, 10, '#2fae5a'); R(c, -4, -4, 8, 1, '#7bd389'); PB.decors.c = c; PB.decors.texte('A', 0, 1, 5, '#ffffff'); c.restore();
    },
    /* salle de bain */
    canard(c, x, sol, t) {
      const b = Math.sin(t * 6) * 1; ovale(c, x, sol - 6 + b, 9, 6, '#ffd23f'); rond(c, x + 6, sol - 14 + b, 5, '#ffd23f'); R(c, x + 10, sol - 14 + b, 5, 3, '#ff7a1a'); R(c, x + 7, sol - 16 + b, 1, 1, '#1d1f26');
      R(c, x - 6, sol - 9 + b, 6, 2, '#ffe066');
    },
    bulle(c, x, cy, t) { c.strokeStyle = 'rgba(191,231,255,0.9)'; c.lineWidth = 1.5; c.beginPath(); c.arc(x, cy, 6, 0, 6.3); c.stroke(); R(c, x - 3, cy - 3, 2, 2, '#ffffff'); c.fillStyle = 'rgba(255,158,203,0.25)'; c.fill(); },
    moustique(c, x, y, t) { const a = Math.sin(t * 34) * 3; R(c, x - 4, y - 1, 8, 2, '#5b4a44'); R(c, x + 4, y - 1, 5, 1, '#5b4a44'); R(c, x - 2, y - 4 - a, 3, 3, 'rgba(255,255,255,0.7)'); R(c, x - 3, y + 1, 1, 3, '#5b4a44'); R(c, x + 2, y + 1, 1, 3, '#5b4a44'); },
    gouttEau(c, x, y, pose, t) { S.goutte(c, x, y, pose, t, '#5aa9ff'); },
    /* jardin */
    escargot(c, x, sol, t) {
      ovale(c, x, sol - 2, 10, 2, '#c9b28a'); rond(c, x - 1, sol - 8, 6, '#c9802a'); c.strokeStyle = '#8a5a2e'; c.lineWidth = 1; c.beginPath(); c.arc(x - 1, sol - 8, 3, 0, 5); c.stroke();
      R(c, x + 7, sol - 9, 1, 6, '#c9b28a'); R(c, x + 9, sol - 10, 1, 7, '#c9b28a'); R(c, x + 7, sol - 10, 1, 1, '#1d1f26'); R(c, x + 9, sol - 11, 1, 1, '#1d1f26');
    },
    coccinelle(c, x, cy, t) { rond(c, x, cy, 6, '#e8232b'); R(c, x, cy - 6, 1, 12, '#1d1f26'); rond(c, x - 3, cy - 1, 1.5, '#1d1f26'); rond(c, x + 3, cy + 2, 1.5, '#1d1f26'); rond(c, x + 6, cy - 2, 2.5, '#1d1f26'); },
    abeille(c, x, y, t) { const a = Math.sin(t * 30) * 3; ovale(c, x, y, 6, 4, '#ffd23f'); R(c, x - 2, y - 4, 2, 8, '#1d1f26'); R(c, x + 2, y - 4, 2, 8, '#1d1f26'); R(c, x - 7, y, 2, 1, '#1d1f26'); c.fillStyle = 'rgba(255,255,255,0.8)'; c.beginPath(); c.ellipse(x, y - 5 - a, 4, 2, 0, 0, 6.3); c.fill(); },
    pluie(c, x, y, pose, t) { S.goutte(c, x, y, pose, t, '#8fd3ff'); },
    /* l'arme : des petits pois */
    pois(c, x, y, t) { rond(c, x, y, 4, '#5fae4e'); R(c, x - 2, y - 2, 2, 2, '#9fe08a'); }
  };

  /* ---------------- les décors (tout est géant !) ---------------- */
  PB.theme('cuisine', {
    ciel: ['#fff3d6', '#ffe8b0'],
    couches: [],
    plus(c, Rr, a, b, camX, t, bas) {
      for (let x = Math.floor((camX * 0.5 + a) / 30) * 30; x - camX * 0.5 < b; x += 30) R(c, x - camX * 0.5, 0, 1, bas, 'rgba(201,160,58,0.25)');
      for (let x = Math.floor((camX * 0.5 + a) / 520) * 520; x - camX * 0.5 < b + 200; x += 520) {
        const sx = x - camX * 0.5;
        R(c, sx + 40, 20, 14, bas - 20, '#a8703c'); R(c, sx + 260, 20, 14, bas - 20, '#a8703c'); R(c, sx + 20, 12, 280, 10, '#c98d4e');     /* pieds de table géante */
        R(c, sx + 120, bas - 70, 50, 70, '#ffffff'); R(c, sx + 168, bas - 56, 14, 30, '#ffffff'); R(c, sx + 124, bas - 60, 42, 6, '#ff9ecb');  /* tasse géante */
      }
    }
  });
  PB.theme('chambre', {
    ciel: ['#c9e8ff', '#e8f4fb'],
    couches: [],
    plus(c, Rr, a, b, camX, t, bas) {
      for (let x = Math.floor((camX * 0.5 + a) / 40) * 40; x - camX * 0.5 < b; x += 40) { const sx = x - camX * 0.5; for (let y = 10; y < bas; y += 40) rond(c, sx + 20, y + ((x / 40) % 2) * 20, 3, '#ffffff'); }
      for (let x = Math.floor((camX * 0.5 + a) / 600) * 600; x - camX * 0.5 < b + 260; x += 600) {
        const sx = x - camX * 0.5;
        R(c, sx + 20, bas - 60, 240, 46, '#5aa9ff'); R(c, sx + 20, bas - 66, 240, 8, '#ffffff'); R(c, sx + 10, bas - 110, 16, 110, '#a8703c'); R(c, sx + 30, bas - 62, 50, 16, '#ffffff');   /* lit géant */
        R(c, sx + 360, bas - 90, 70, 90, '#ffd23f'); rond(c, sx + 395, bas - 60, 18, '#e8232b'); R(c, sx + 380, bas - 30, 30, 4, '#ffffff');   /* coffre à jouets */
      }
    }
  });
  PB.theme('bain', {
    ciel: ['#e8f4fb', '#ffffff'],
    couches: [],
    plus(c, Rr, a, b, camX, t, bas) {
      for (let x = Math.floor((camX * 0.5 + a) / 26) * 26; x - camX * 0.5 < b; x += 26) for (let y = 0; y < bas; y += 26) R(c, x - camX * 0.5, y, 25, 25, (x / 26 + y / 26) % 2 ? '#bfe7ff' : '#d8f3ff');
      for (let x = Math.floor((camX * 0.5 + a) / 560) * 560; x - camX * 0.5 < b + 200; x += 560) {
        const sx = x - camX * 0.5; R(c, sx + 60, bas - 50, 200, 50, '#ffffff'); R(c, sx + 60, bas - 52, 200, 4, '#e8e2d8'); R(c, sx + 240, bas - 90, 6, 40, '#c9cdd2'); R(c, sx + 230, bas - 92, 24, 6, '#c9cdd2');
        for (let k = 0; k < 6; k++) { c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 1; c.beginPath(); c.arc(sx + 90 + k * 25, bas - 60 - ((t * 20 + k * 13) % 60), 4 + k % 3, 0, 6.3); c.stroke(); }
      }
    }
  });
  PB.theme('jardinGeant', {
    ciel: ['#8fd3ff', '#e8f4fb'], astre: [260, 26, 12, '#ffe066'],
    couches: [{ type: 'herbes', col: '#5fae4e', h: 120, per: 26, k: 0.3 }, { type: 'fleurs', col: '#ff3d8b', col2: '#ffd23f', h: 100, per: 150, k: 0.5 }, { type: 'herbes', col: '#3f8f3a', h: 60, per: 18, k: 0.7 }]
  });
  PB.BLOCS.savon = { face: '#ff9ecb', dessus: '#ffc2e0', motif: 'reflets' };
  PB.BLOCS.pot = { face: '#c8553d', dessus: '#e07a5f', motif: 'taches' };
  PB.BLOCS.biscuit = { face: '#d9a04a', dessus: '#ecc06a', motif: 'taches' };
  Object.assign(PB.SOLS, {
    carrelage: { base: '#f5f0e6', haut: '#ffffff', motif: 'carreaux', cols: ['#c9bfa6'] },
    tapis: { base: '#ff9ecb', haut: '#ffc2e0', motif: 'bandes', cols: ['#ff7fbf', '#ffd6ea'] },
    carrelageBain: { base: '#bfe7ff', haut: '#e8f4fb', motif: 'carreaux', cols: ['#8fd3ff'] },
    herbeGeante: { base: '#6b4422', haut: '#5fae4e', motif: 'herbe', cols: ['#3f8f3a', '#7bd389'] }
  });
  Object.assign(PB.decors, {
    d_machineRetrecir(x, sol, t) {
      const c = this.c; R(c, x - 14, sol - 6, 28, 6, '#5b5f68'); R(c, x - 3, sol - 40, 6, 34, '#8a9099'); R(c, x - 12, sol - 50, 24, 12, '#ff3d8b'); R(c, x - 6, sol - 46, 12, 4, '#ffffff');
      if (Math.sin(t * 5) > 0) for (let k = 0; k < 3; k++) rond(c, x + 16 + k * 8, sol - 44 + k * 3, 2 - k * 0.5, '#2fd0c4');
      this.texte('TAILLE NORMALE !', x, sol - 62, 6, '#ff3d8b');
    },
    d_miette(x, sol) { const c = this.c; R(c, x - 8, sol - 10, 16, 10, '#d9a04a'); R(c, x - 5, sol - 13, 10, 3, '#ecc06a'); R(c, x - 3, sol - 7, 2, 2, '#a8703c'); R(c, x + 3, sol - 5, 2, 2, '#a8703c'); },
    d_crayon(x, sol) { const c = this.c; R(c, x - 40, sol - 8, 70, 8, '#ffd23f'); R(c, x + 30, sol - 8, 10, 8, '#ecd08a'); R(c, x + 40, sol - 5, 4, 2, '#1d1f26'); R(c, x - 46, sol - 8, 6, 8, '#ff9ecb'); },
    d_brosse(x, sol) { const c = this.c; R(c, x - 40, sol - 6, 60, 6, '#2fd0c4'); for (let k = 0; k < 8; k++) R(c, x + 4 + k * 2, sol - 14, 1, 8, '#ffffff'); },
    d_champiJardin(x, sol) { const c = this.c; R(c, x - 4, sol - 20, 8, 20, '#f5f0e6'); ovale(c, x, sol - 22, 18, 9, '#e8232b'); rond(c, x - 6, sol - 25, 2, '#ffffff'); rond(c, x + 6, sol - 24, 2, '#ffffff'); }
  });

  for (const [id, F] of Object.entries({
    cuisine: { style: 'batiment', texte: 'LA CUISINE GEANTE', col: '#ff9e1a', mur: '#fff3d6', deco: (D, c, Rr, x, sol, t) => { D.d_miette(x + 20, sol); S.fourmi(c, x + 280, sol, t); } },
    chambre: { style: 'batiment', texte: 'LA CHAMBRE GEANTE', col: '#5aa9ff', mur: '#c9e8ff', deco: (D, c, Rr, x, sol, t) => { D.d_crayon(x + 40, sol); S.bille(c, x + 280, sol - 6, t); } },
    bain: { style: 'batiment', texte: 'LA SALLE DE BAIN', col: '#2fd0c4', mur: '#e8f4fb', deco: (D, c, Rr, x, sol, t) => { S.canard(c, x + 20, sol, t); S.bulle(c, x + 280, sol - 30, t); } },
    jardinPetit: { style: 'arche', texte: 'LE JARDIN GEANT', col: '#2fae5a', mur: '#5fae4e', deco: (D, c, Rr, x, sol, t) => { D.d_champiJardin(x + 20, sol); S.escargot(c, x + 280, sol, t); } }
  })) PB.facade(id, F);
  PB.dehors('cuisine', { ciel: ['#fff3d6', '#ffe8b0'], couches: [], sol: PB.SOLS.carrelage });
  PB.dehors('chambre', { ciel: ['#c9e8ff', '#e8f4fb'], couches: [], sol: PB.SOLS.tapis });
  PB.dehors('bain', { ciel: ['#e8f4fb', '#ffffff'], couches: [], sol: PB.SOLS.carrelageBain });
  PB.dehors('jardinPetit', { ciel: ['#8fd3ff', '#e8f4fb'], couches: [{ type: 'herbes', col: '#5fae4e', h: 120, per: 26, k: 0.3 }], sol: PB.SOLS.herbeGeante });

  PB.pieges('cuisine', { cornet: S.fourmi, ballon: S.raisin, vol: S.mouche, tombe: S.goutte });
  PB.pieges('chambre', { cornet: S.aspirateur, ballon: S.bille, vol: S.avionJouet, tombe: S.cube });
  PB.pieges('bain', { cornet: S.canard, ballon: S.bulle, vol: S.moustique, tombe: S.gouttEau });
  PB.pieges('jardinPetit', { cornet: S.escargot, ballon: S.coccinelle, vol: S.abeille, tombe: S.pluie });
  PB.ajouterArme('pois', { emoji: '🟢', txt: '🟢 Petits pois ! Lance-les comme des boulets', halo: 'rgba(95,174,78,0.4)', dessin: (c, x, y) => S.pois(c, x, y) });

  /* ---------------- les mini-jeux ---------------- */
  const MIETTES = [
    (c, x, y) => { R(c, x - 5, y - 4, 10, 8, '#d9a04a'); R(c, x - 3, y - 5, 6, 2, '#ecc06a'); },
    (c, x, y) => { R(c, x - 4, y - 4, 8, 8, '#ffffff'); R(c, x - 3, y - 3, 3, 3, '#f5f0e6'); },
    (c, x, y) => { rond(c, x, y, 5, '#ff3d8b'); R(c, x - 2, y - 2, 2, 2, '#ffc2e0'); },
    (c, x, y) => { R(c, x - 5, y - 3, 10, 6, '#6b3a1e'); R(c, x - 4, y - 3, 8, 1, '#8a5a2e'); }
  ];
  PB.MINIJEUX.miettes = PB.mjAttrape({
    titre: 'LES MIETTES', emoji: '🍪', unite: 'MIETTES',
    dessin(c, M, P, b, X, D) {
      R(c, b.x, b.y, b.w, b.h, '#fff3d6'); R(c, b.x, b.y + b.h - 10, b.w, 10, '#c98d4e'); R(c, b.x, b.y, b.w, 8, '#c98d4e');
      if (M.etat === 'tombe') MIETTES[M.o.sorte % MIETTES.length](c, X(M.o.x), b.y + 12 + M.o.y * (b.h - 30));
      const vx = X(M.x), sol = b.y + b.h - 10;                       /* la fourmi et son panier */
      S.fourmi(c, vx - 8, sol, P.t); R(c, vx - 2, sol - 18, 18, 8, '#a8703c'); R(c, vx - 1, sol - 17, 16, 1, '#c98d4e'); R(c, vx + 6, sol - 24, 1, 6, '#a8703c');
      if (M.etat === 'res') D.texte(M.res ? 'MIAM !' : 'RATE !', b.x + b.w / 2, b.y + 30, 8, M.res ? '#2fae5a' : '#e8232b');
    }
  });
  const COLS = ['#e8232b', '#2f6fd8', '#ffd23f', '#2fae5a', '#ff3d8b', '#ff9e1a'];
  PB.MINIJEUX.tour = PB.mjEmpile({
    titre: 'LA TOUR DE CUBES', emoji: '🧸', unite: 'CUBES', bravo: 'QUELLE TOUR !',
    fond(c, b, D, Rr) { Rr(b.x, b.y, b.w, b.h, '#c9e8ff'); Rr(b.x, b.y + b.h - 6, b.w, 6, '#ff9ecb'); },
    couche(c, x, y, w, h, i, Rr) { Rr(x, y, w, h, COLS[i % COLS.length]); Rr(x, y, w, 1, '#ffffff'); Rr(x, y + h - 1, w, 1, 'rgba(0,0,0,0.2)'); },
    sommet(c, x, y) { rond(c, x, y - 6, 6, '#a8703c'); rond(c, x - 4, y - 11, 2, '#a8703c'); rond(c, x + 4, y - 11, 2, '#a8703c'); R(c, x - 2, y - 7, 1, 1, '#1d1f26'); R(c, x + 2, y - 7, 1, 1, '#1d1f26'); }
  });
  PB.MINIJEUX.bulles = PB.mjTapeVite({
    titre: 'LES BULLES DE SAVON', emoji: '🫧', consigne: 'TAPE TRES VITE POUR SOUFFLER UNE BULLE GEANTE !', bravo: 'QUELLE BULLE !', rate: 'POP ! ELLE A ECLATE…',
    dessin(c, M, P, b) {
      R(c, b.x, b.y, b.w, b.h, '#e8f4fb'); for (let k = 0; k < b.w; k += 20) R(c, b.x + k, b.y + b.h - 10, 19, 10, '#bfe7ff');
      const cx = b.x + b.w / 2, cy = b.y + b.h - 34, r = 4 + M.p * 34;
      R(c, cx - 1, cy + 6, 2, 18, '#ff3d8b'); c.strokeStyle = '#ff3d8b'; c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, 5, 0, 6.3); c.stroke();
      if (M.fini === null || M.fini >= 0) {
        c.strokeStyle = 'rgba(90,169,255,0.9)'; c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy - r + 4, r, 0, 6.3); c.stroke();
        c.fillStyle = 'rgba(255,158,203,0.18)'; c.fill(); R(c, cx - r / 2, cy - r - r / 2 + 4, 3, 3, '#ffffff');
      }
    }
  });

  /* ---------------- encore des mini-jeux (avec les moules de mondes.js) ✏️ ---------------- */
  const CUIS = { ciel: '#fff3d6', sol: '#c98d4e' }, CHAMB = { ciel: '#c9e8ff', sol: '#ff9ecb' }, BAIN = { ciel: '#e8f4fb', sol: '#8fd3ff' }, JARD = { ciel: '#c9f2c7', sol: '#3f8f3a' };
  PB.MINIJEUX.crepes = PB.jeuEmpile(Object.assign({ titre: 'LA PILE DE CREPES', emoji: '🥞', unite: 'CREPES', bravo: 'MIAM MIAM !', couleurs: ['#ecc06a', '#d9a04a', '#f5da9a'], sommet: '🍓' }, CUIS));
  PB.MINIJEUX.fouetter = PB.jeuTapeVite(Object.assign({ titre: 'FOUETTER LA PATE', emoji: '🥣', consigne: 'TAPE TRES VITE POUR FOUETTER LA PATE !', bravo: 'BIEN MOUSSEUX !', mode: 'grandit', perso: '🥣' }, CUIS));
  PB.MINIJEUX.billes = PB.jeuViser(Object.assign({ titre: 'LES BILLES', emoji: '🔵', consigne: 'TOUCHE QUAND LA BILLE EST SOUS LE BUT', unite: 'BUTS', bravo: 'BUT !', cible: '🥅', curseur: '🔵' }, CHAMB));
  PB.MINIJEUX.jouets = PB.jeuAttrape(Object.assign({ titre: 'RANGER LES JOUETS', emoji: '🧸', unite: 'JOUETS', panier: '📦', objets: ['🧸', '🚗', '🎲', '⚽'], bravo: 'RANGE !' }, CHAMB));
  PB.MINIJEUX.canards = PB.jeuViser(Object.assign({ titre: 'LAVER LE CANARD', emoji: '🦆', consigne: 'TOUCHE QUAND L\'EPONGE EST SOUS LE CANARD', unite: 'CANARDS', bravo: 'TOUT PROPRE !', cible: '🦆', curseur: '🧽' }, BAIN));
  PB.MINIJEUX.savon = PB.jeuAttrape(Object.assign({ titre: 'LE SAVON QUI GLISSE', emoji: '🧼', unite: 'SAVONS', panier: '🛁', objets: ['🧼', '🧴', '🧽'] }, BAIN));
  PB.MINIJEUX.pollen = PB.jeuViser(Object.assign({ titre: 'L\'ABEILLE ET LA FLEUR', emoji: '🐝', consigne: 'TOUCHE QUAND L\'ABEILLE EST SOUS LA FLEUR', unite: 'FLEURS', bravo: 'BZZZ !', cible: '🌼', curseur: '🐝' }, JARD));
  PB.MINIJEUX.arrosage = PB.jeuAttrape(Object.assign({ titre: 'LA GRAINE A SOIF', emoji: '🌱', unite: 'GOUTTES', panier: '🌱', objets: ['💧'], bravo: 'ELLE POUSSE !' }, JARD));
  PB.MINIJEUX.chenille = PB.jeuTapeVite(Object.assign({ titre: 'LA COURSE DE LA CHENILLE', emoji: '🐛', consigne: 'TAPE TRES VITE : LA CHENILLE VA VERS LA FRAISE !', bravo: 'MIAM LA FRAISE !', mode: 'course', perso: '🐛', but: '🍓' }, JARD));

  /* ---------------- la musique (inventée) ---------------- */
  PB.MUSIQUES.petit = {
    tempo: 136, lead: 'cloche', volLead: 0.07,
    melodie: ['E6 . C6 . G5 . C6 .', 'D6 . B5 . G5 . B5 .', 'C6 . E6 . G6 . E6 .', 'D6 - - . . . G5 .',
      'A5 . C6 . F6 . C6 .', 'G5 . C6 . E6 . C6 .', 'F5 . A5 . D6 . B5 .', 'C6 - - . . . . .'],
    basse: ['C3 . G3 . C3 . G3 .', 'G2 . D3 . G2 . D3 .', 'A2 . E3 . A2 . E3 .', 'G2 . D3 . G2 . B2 .',
      'F2 . C3 . F2 . C3 .', 'C3 . G3 . C3 . G3 .', 'D3 . A3 . G2 . D3 .', 'C3 . G3 . C3 . . .'],
    batterie: 'k h h h s h h h'
  };

  /* ---------------- les étapes ---------------- */
  const B = (x, y, w, look) => ({ x, y, w, type: 'bloc', look });
  const E = { monde: 8, arme: 'pois', musique: 'petit', couleurs: ['#ff3d8b', '#ffffff'] };
  const Z = (sol, motif, fond, bas) => ({ sol, motif, fond, bas });

  PB.ajouterEtape(Object.assign({ id: 'cuisine', nom: 'La cuisine', ville: 'Sous la table', emoji: '🍪', dialogue: [
    { qui: 'Papa', texte: 'Oups… ma machine à rétrécir a marché trop fort ! On est grands comme des fourmis 🐜' },
    { qui: 'Fiston', texte: 'La cuisine est GÉANTE ! Les miettes sont grosses comme des rochers !' },
    { qui: 'Papa', texte: 'Aidons la fourmi : touche pour changer de sens et attrape les miettes qui tombent de la table' },
    { qui: 'Fiston', texte: 'Attention aux grains de raisin qui roulent et aux mouches !' }
  ] }, E), {
    zones: PB.zones8(Array(8).fill(Z('carrelage', 'cuisine', '#fff3d6', '#c9bfa6'))),
    epreuves: [{ x: 2450, jeu: 'miettes' }, { x: 3700, jeu: 'crepes' }, { x: 5000, jeu: 'fouetter' }],
    plateformes: [B(950, 124, 40, 'biscuit'), B(1300, 110, 44, 'biscuit'), B(1700, 122, 36, 'livres'), B(3100, 120, 44, 'biscuit'), B(3500, 104, 40, 'biscuit'), B(3900, 90, 36, 'livres'),
      B(4700, 122, 44, 'biscuit'), B(5300, 108, 40, 'livres'), B(5800, 124, 36, 'biscuit')],
    dore: { x: 3918, h: 104 },
    decors: [{ type: 'd_miette', x: 1150 }, { type: 'd_miette', x: 4500 }, { type: 'd_machineRetrecir', x: 6300 }]
  });
  PB.ajouterEtape(Object.assign({ id: 'chambre', nom: 'La chambre', ville: 'Dans la chambre de Fiston', emoji: '🧸', dialogue: [
    { qui: 'Fiston', texte: 'C\'est ma chambre ! Mais mes jouets sont plus grands que moi !' },
    { qui: 'Papa', texte: 'Construis la plus haute tour de cubes : touche pour poser chaque cube bien droit 🧸' },
    { qui: 'Papa', texte: 'Le lit fait trampoline ! Et méfie-toi de l\'aspirateur robot qui avale tout…' }
  ] }, E), {
    zones: PB.zones8(Array(8).fill(Z('tapis', 'chambre', '#c9e8ff', '#ff9ecb'))),
    epreuves: [{ x: 1750, jeu: 'tour' }, { x: 3200, jeu: 'billes' }, { x: 4450, jeu: 'jouets' }],
    plateformes: [B(950, 124, 40, 'cubes'), B(1300, 110, 28, 'cubes'), { x: 2500, w: 30, type: 'trampoline' }, B(3000, 118, 40, 'livres'), B(3400, 100, 28, 'cubes'),
      { x: 4000, w: 30, type: 'trampoline' }, B(4600, 120, 42, 'cubes'), B(5200, 106, 40, 'livres'), { x: 5700, w: 30, type: 'trampoline' }],
    dore: { x: 3412, h: 96 },
    decors: [{ type: 'd_crayon', x: 2200 }, { type: 'd_crayon', x: 4900 }, { type: 'd_machineRetrecir', x: 6300 }]
  });
  PB.ajouterEtape(Object.assign({ id: 'bain', nom: 'La salle de bain', ville: 'Au bord de la baignoire', emoji: '🛁', dialogue: [
    { qui: 'Papa', texte: 'La salle de bain ! Pour nous, la baignoire, c\'est une vraie piscine 🛁' },
    { qui: 'Fiston', texte: 'Je souffle dans la bulle de savon : je tape très vite pour la faire grandir !' },
    { qui: 'Papa', texte: 'Ensuite on nage dans les flaques : touche l\'écran pour nager. Gare aux canards en plastique !' }
  ] }, E), {
    eauLibre: true, annonceEau: '🛁 Plouf, une flaque géante ! Touche l\'écran pour nager',
    zones: PB.zones8(Array(8).fill(Z('carrelageBain', 'bain', '#e8f4fb', '#8fd3ff'))),
    epreuves: [{ x: 1750, jeu: 'bulles' }, { x: 3450, jeu: 'canards' }, { x: 5150, jeu: 'savon' }],
    eaux: [{ x: 2500, w: 420 }, { x: 4400, w: 440 }],
    plateformes: [B(950, 124, 40, 'savon'), B(1300, 112, 36, 'savon'), B(3200, 118, 44, 'savon'), B(3600, 104, 36, 'savon'), B(5300, 120, 40, 'savon'), B(5700, 106, 36, 'savon')],
    dore: { x: 3618, h: 90 },
    decors: [{ type: 'd_brosse', x: 1150 }, { type: 'd_brosse', x: 5000 }, { type: 'd_machineRetrecir', x: 6300 }]
  });
  PB.ajouterEtape(Object.assign({ id: 'jardinPetit', nom: 'Le jardin', ville: 'Dans l\'herbe haute', emoji: '🌼', dialogue: [
    { qui: 'Fiston', texte: 'Le jardin ! L\'herbe est aussi haute que des arbres !' },
    { qui: 'Papa', texte: 'Les champignons font trampoline. Saute de pot de fleurs en pot de fleurs !' },
    { qui: 'Papa', texte: 'Au bout du jardin, la machine nous rendra notre taille normale. Courage, on y est presque 🌼' }
  ] }, E), {
    zones: PB.zones8(Array(8).fill(Z('herbeGeante', 'jardinGeant', '#c9f2c7', '#3f8f3a'))),
    epreuves: [{ x: 1800, jeu: 'pollen' }, { x: 3500, jeu: 'arrosage' }, { x: 5200, jeu: 'chenille' }],
    plateformes: [B(950, 124, 40, 'pot'), { x: 1500, w: 30, type: 'trampoline' }, B(2100, 112, 44, 'pot'), B(2500, 98, 36, 'pot'), { x: 3200, w: 30, type: 'trampoline' },
      B(3800, 120, 40, 'pot'), B(4200, 104, 36, 'pot'), { x: 4900, w: 30, type: 'trampoline' }, B(5500, 116, 44, 'pot')],
    dore: { x: 2518, h: 98 },
    decors: [{ type: 'd_champiJardin', x: 1515 }, { type: 'd_champiJardin', x: 3215 }, { type: 'd_champiJardin', x: 4915 }, { type: 'd_machineRetrecir', x: 6300 }]
  });
})();

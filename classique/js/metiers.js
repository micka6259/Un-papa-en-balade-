/* =========================================================
   NIVEAU 9 · LES MÉTIERS 🚒  ✏️
   Une journée pour essayer des métiers !
   Étapes : pompier (le coussin de saut fait trampoline),
   docteur des doudous, boulanger, policier (à cheval).
   Mini-jeux : ÉTEINDRE LE FEU, ÉCOUTER LE CŒUR,
   LE GRAND GÂTEAU, RATTRAPER LA PIE VOLEUSE
   ========================================================= */
window.PB = window.PB || {};
(function () {
  const R = PB.px, rond = PB.rond;
  const ovale = (c, x, y, rx, ry, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); };
  const coeur = (c, x, y, s, col) => { rond(c, x - s * 0.5, y, s * 0.6, col); rond(c, x + s * 0.5, y, s * 0.6, col); c.fillStyle = col; c.beginPath(); c.moveTo(x - s * 1.05, y + s * 0.2); c.lineTo(x, y + s * 1.3); c.lineTo(x + s * 1.05, y + s * 0.2); c.fill(); };

  /* ---------------- dessins ---------------- */
  const S = {
    flamme(c, x, sol, t) {
      const h = 12 + Math.sin(t * 14 + x) * 3;
      c.fillStyle = '#ff7a1a'; c.beginPath(); c.moveTo(x - 7, sol); c.quadraticCurveTo(x - 7, sol - h * 0.6, x, sol - h); c.quadraticCurveTo(x + 7, sol - h * 0.6, x + 7, sol); c.fill();
      c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(x - 4, sol); c.quadraticCurveTo(x - 3, sol - h * 0.4, x, sol - h * 0.6); c.quadraticCurveTo(x + 3, sol - h * 0.4, x + 4, sol); c.fill();
      R(c, x - 2, sol - 5, 1, 1, '#1d1f26'); R(c, x + 1, sol - 5, 1, 1, '#1d1f26');
    },
    braise(c, x, cy, t) { rond(c, x, cy, 6, '#c8102e'); rond(c, x - 1, cy - 1, 3, Math.sin(t * 10) > 0 ? '#ffd23f' : '#ff7a1a'); },
    fumee(c, x, y, t) { const b = Math.sin(t * 4) * 1.5; rond(c, x - 5, y + b, 5, '#5b5f68'); rond(c, x + 2, y - 2 - b, 6, '#6b7280'); rond(c, x + 8, y + 1, 4, '#5b5f68'); R(c, x - 1, y - 2, 1, 1, '#ffffff'); R(c, x + 4, y - 2, 1, 1, '#ffffff'); },
    etincelle(c, x, y, pose, t) {
      if (pose) { R(c, x - 4, y - 2, 8, 2, '#5b5f68'); return; }
      rond(c, x, y - 4, 3, '#ff7a1a'); R(c, x - 1, y - 9, 2, 3, '#ffd23f');
    },
    microbe(c, x, sol, t) {
      const b = Math.sin(t * 8) * 1.5; rond(c, x, sol - 8 + b, 7, '#7bd389');
      for (let k = 0; k < 6; k++) { const a = k * 1.05 + t; R(c, x + Math.cos(a) * 8 - 1, sol - 8 + b + Math.sin(a) * 8 - 1, 2, 2, '#4fa04a'); }
      R(c, x - 3, sol - 10 + b, 2, 2, '#1d1f26'); R(c, x + 2, sol - 10 + b, 2, 2, '#1d1f26'); R(c, x - 2, sol - 6 + b, 5, 1, '#1d1f26');
    },
    pastille(c, x, cy, t) { c.save(); c.translate(x, cy); c.rotate(t * 5); R(c, -6, -3, 6, 6, '#ff3d8b'); R(c, 0, -3, 6, 6, '#ffffff'); c.restore(); },
    microbeVol(c, x, y, t) { const a = Math.sin(t * 20) * 2; rond(c, x, y, 5, '#c9a6ff'); R(c, x - 9, y - 2 - a, 5, 2, '#e8d8ff'); R(c, x + 4, y - 2 + a, 5, 2, '#e8d8ff'); R(c, x - 2, y - 1, 1, 1, '#1d1f26'); R(c, x + 1, y - 1, 1, 1, '#1d1f26'); },
    sirop(c, x, y, pose) {
      if (pose) { ovale(c, x, y - 1, 7, 2, '#ff3d8b'); return; }
      c.fillStyle = '#ff3d8b'; c.beginPath(); c.moveTo(x, y - 11); c.quadraticCurveTo(x + 5, y - 3, x, y); c.quadraticCurveTo(x - 5, y - 3, x, y - 11); c.fill();
    },
    souris(c, x, sol, t) {
      const p = Math.sin(t * 16) > 0 ? 1 : 0; ovale(c, x, sol - 5, 8, 5, '#9aa3ad'); rond(c, x + 7, sol - 7, 4, '#9aa3ad'); rond(c, x + 5, sol - 11, 3, '#ffb3c7');
      R(c, x + 9, sol - 8, 1, 1, '#1d1f26'); R(c, x + 11, sol - 6, 1, 1, '#ff3d8b'); R(c, x - 14, sol - 4 - p, 6, 1, '#9aa3ad'); R(c, x - 4, sol - 1, 2, 1, '#9aa3ad'); R(c, x + 3, sol - 1, 2, 1, '#9aa3ad');
    },
    painRond(c, x, cy, t) { rond(c, x, cy, 7, '#c98d4e'); c.strokeStyle = '#a8703c'; c.lineWidth = 1; c.beginPath(); c.moveTo(x - 4, cy - 3); c.lineTo(x + 3, cy + 4); c.moveTo(x - 1, cy - 5); c.lineTo(x + 5, cy + 1); c.stroke(); },
    pigeon(c, x, y, t) { const a = Math.sin(t * 12) * 4; R(c, x - 5, y - 2, 10, 5, '#8a9099'); rond(c, x + 6, y - 3, 3, '#6b7280'); R(c, x + 9, y - 3, 2, 1, '#ff9e1a'); R(c, x - 3, y - 2 - a, 7, 2, '#c9cdd2'); R(c, x + 6, y - 4, 1, 1, '#1d1f26'); },
    farine(c, x, y, pose, t) {
      if (pose) { ovale(c, x, y - 1, 8, 2, '#ffffff'); return; }
      R(c, x - 5, y - 10, 10, 10, '#f5f0e6'); R(c, x - 5, y - 10, 10, 2, '#c9bfa6'); R(c, x - 2, y - 6, 4, 3, '#c9bfa6');
    },
    plot(c, x, sol, t) { c.fillStyle = '#ff7a1a'; c.beginPath(); c.moveTo(x - 6, sol); c.lineTo(x, sol - 16); c.lineTo(x + 6, sol); c.fill(); R(c, x - 3, sol - 9, 6, 2, '#ffffff'); R(c, x - 8, sol - 2, 16, 2, '#1d1f26'); },
    pneu(c, x, cy, t) { rond(c, x, cy, 7, '#2b2e35'); rond(c, x, cy, 3, '#9aa3ad'); c.save(); c.translate(x, cy); c.rotate(t * 8); R(c, -1, -7, 2, 2, '#5b5f68'); c.restore(); },
    pie(c, x, y, t) {
      const a = Math.sin(t * 12) * 4; R(c, x - 5, y - 2, 10, 5, '#1d1f26'); R(c, x - 3, y, 5, 3, '#ffffff'); rond(c, x + 6, y - 3, 3, '#1d1f26'); R(c, x + 9, y - 3, 2, 1, '#1d1f26');
      R(c, x - 12, y - 1, 7, 2, '#2f3a6b'); R(c, x - 3, y - 2 - a, 7, 2, '#2f3a6b'); rond(c, x + 3, y + 5, 2, '#ffd23f');
    },
    potFleur(c, x, y, pose, t) {
      if (pose) { R(c, x - 6, y - 3, 5, 3, '#c8553d'); R(c, x + 1, y - 2, 5, 2, '#6b4422'); rond(c, x + 3, y - 5, 2, '#ff3d8b'); return; }
      R(c, x - 4, y - 8, 8, 8, '#c8553d'); R(c, x - 5, y - 9, 10, 2, '#e07a5f'); R(c, x, y - 13, 1, 4, '#3f8f3a'); rond(c, x, y - 14, 2, '#ff3d8b');
    },
    goutteArme(c, x, y, t) { c.fillStyle = '#5aa9ff'; c.beginPath(); c.moveTo(x + 7, y); c.quadraticCurveTo(x, y - 5, x - 5, y); c.quadraticCurveTo(x, y + 5, x + 7, y); c.fill(); R(c, x - 2, y - 1, 2, 1, '#ffffff'); },
    cheval(c, cx, pied, t) {
      const p = Math.sin(t * 16) > 0 ? 2 : 0;
      ovale(c, cx, pied - 14, 14, 6, '#5b3a24'); R(c, cx - 10, pied - 10, 3, 10 - p, '#4a2e1c'); R(c, cx + 7, pied - 10, 3, 8 + p, '#4a2e1c');
      R(c, cx + 10, pied - 25, 6, 12, '#5b3a24'); ovale(c, cx + 16, pied - 24, 6, 3, '#5b3a24'); R(c, cx + 18, pied - 25, 1, 1, '#ffffff');
      R(c, cx + 9, pied - 27, 3, 10, '#1d1f26'); R(c, cx - 17, pied - 16, 3, 10, '#1d1f26'); R(c, cx - 6, pied - 20, 14, 3, '#2f3a6b'); R(c, cx - 6, pied - 17, 14, 1, '#ffd23f');
    },
    /* la pie voleuse avec le doudou */
    camion(c, x, sol, t) {
      R(c, x - 40, sol - 26, 56, 20, '#e8232b'); R(c, x + 16, sol - 22, 20, 16, '#e8232b'); R(c, x + 20, sol - 20, 12, 7, '#bfe7ff'); R(c, x - 38, sol - 30, 50, 3, '#c9cdd2');
      for (let k = 0; k < 6; k++) R(c, x - 36 + k * 8, sol - 33, 1, 4, '#c9cdd2'); rond(c, x - 26, sol - 5, 5, '#2b2e35'); rond(c, x + 24, sol - 5, 5, '#2b2e35');
      R(c, x + 24, sol - 27, 6, 4, Math.floor(t * 4) % 2 ? '#2f6fd8' : '#ff3d8b');
    }
  };

  /* ---------------- les décors ---------------- */
  PB.theme('villeFeu', {
    ciel: ['#ff9e6b', '#ffd59a'],
    couches: [{ type: 'immeubles', col: '#8a5a4a', col2: '#ffd23f', h: 100, per: 56, k: 0.25 }, { type: 'immeubles', col: '#a8703c', col2: '#fff3c4', h: 70, per: 44, k: 0.45 }],
    plus(c, Rr, a, b, camX, t) { for (let k = 0; k < 4; k++) { const x = a + ((k * 97 + camX * 0.1) % (b - a)), y = 20 + k * 9 - ((t * 10 + k * 20) % 30); rond(c, x, y, 8 + k % 3 * 2, 'rgba(91,95,104,0.35)'); } }
  });
  PB.theme('hopital', {
    ciel: ['#e8fbf2', '#ffffff'],
    couches: [],
    plus(c, Rr, a, b, camX, t, bas) {
      R(c, a, bas - 40, b - a, 3, '#7bd389');
      for (let x = Math.floor((camX * 0.5 + a) / 300) * 300; x - camX * 0.5 < b + 100; x += 300) {
        const sx = x - camX * 0.5; R(c, sx + 40, 30, 60, 44, '#bfe7ff'); R(c, sx + 69, 30, 2, 44, '#ffffff'); R(c, sx + 40, 51, 60, 2, '#ffffff');
        coeur(c, sx + 200, 46, 8, '#ff7fbf'); R(c, sx + 150, bas - 30, 60, 6, '#ffffff'); R(c, sx + 150, bas - 24, 4, 24, '#c9cdd2'); R(c, sx + 206, bas - 24, 4, 24, '#c9cdd2'); R(c, sx + 150, bas - 36, 18, 6, '#bfe7ff');
      }
    }
  });
  PB.theme('fournil', {
    ciel: ['#ffe8c9', '#fff3e0'],
    couches: [],
    plus(c, Rr, a, b, camX, t, bas) {
      for (let x = Math.floor((camX * 0.5 + a) / 360) * 360; x - camX * 0.5 < b + 160; x += 360) {
        const sx = x - camX * 0.5;
        R(c, sx + 30, bas - 80, 110, 80, '#c8553d'); ovale(c, sx + 85, bas - 40, 34, 24, '#3a2010'); ovale(c, sx + 85, bas - 38, 26, 16, Math.sin(t * 3 + x) > 0 ? '#ff7a1a' : '#ff9e1a');   /* le four */
        for (let k = 0; k < 3; k++) { R(c, sx + 180, bas - 90 + k * 28, 120, 4, '#a8703c'); for (let j = 0; j < 4; j++) ovale(c, sx + 196 + j * 28, bas - 96 + k * 28, 10, 5, j % 2 ? '#d9a04a' : '#c98d4e'); }
      }
    }
  });
  PB.theme('villePolice', {
    ciel: ['#5aa9ff', '#c9e8ff'], astre: [70, 26, 10, '#ffe066'],
    couches: [{ type: 'immeubles', col: '#9aa3ad', col2: '#e8f4fb', h: 90, per: 54, k: 0.25 }, { type: 'arbres', col: '#4fa04a', h: 40, per: 120, k: 0.5 }],
    plus(c, Rr, a, b, camX, t, bas) {
      for (let x = Math.floor((camX * 0.8 + a) / 400) * 400; x - camX * 0.8 < b + 20; x += 400) {     /* feux tricolores */
        const sx = x - camX * 0.8 + 50, f = Math.floor(t / 2 + x) % 3; R(c, sx, bas - 50, 3, 50, '#2b2e35'); R(c, sx - 4, bas - 66, 11, 22, '#1d1f26');
        rond(c, sx + 1.5, bas - 61, 2.5, f === 0 ? '#e8232b' : '#3a1010'); rond(c, sx + 1.5, bas - 55, 2.5, f === 1 ? '#ffb000' : '#3a2a10'); rond(c, sx + 1.5, bas - 49, 2.5, f === 2 ? '#2fae5a' : '#103a1a');
      }
    }
  });
  PB.BLOCS.lit = { face: '#ffffff', dessus: '#bfe7ff', pieds: true };
  PB.BLOCS.painMie = { face: '#d9a04a', dessus: '#f5e2b0', motif: 'taches' };
  Object.assign(PB.SOLS, {
    bitume: { base: '#5b5f68', haut: '#8a9099', motif: 'bandes', cols: ['#6b7280', '#4f535b'] },
    solHopital: { base: '#e8fbf2', haut: '#ffffff', motif: 'carreaux', cols: ['#bfe7d6'] },
    tomettes: { base: '#c8553d', haut: '#e07a5f', motif: 'carreaux', cols: ['#a8432d'] },
    trottoir: { base: '#a8a8a8', haut: '#c9c9c9', motif: 'paves', cols: ['#8a8a8a'] }
  });
  Object.assign(PB.decors, {
    d_metiersFin(x, sol, t) { S.camion(this.c, x, sol, t); this.texte('BRAVO LES PROS !', x, sol - 58, 7, '#ff3d8b'); },
    d_bouche(x, sol) { const c = this.c; R(c, x - 4, sol - 16, 8, 16, '#e8232b'); R(c, x - 6, sol - 18, 12, 3, '#c8102e'); R(c, x - 7, sol - 12, 3, 4, '#c8102e'); R(c, x + 4, sol - 12, 3, 4, '#c8102e'); },
    d_vitrine(x, sol, t) {
      const c = this.c; R(c, x - 40, sol - 50, 80, 50, '#a8703c'); R(c, x - 34, sol - 44, 68, 30, '#fff3c4'); this.texte('PAIN CHAUD', x, sol - 56, 5, '#a8703c');
      for (let k = 0; k < 4; k++) ovale(c, x - 24 + k * 16, sol - 22, 7, 4, k % 2 ? '#d9a04a' : '#c98d4e');
    }
  });

  for (const [id, F] of Object.entries({
    pompier: { style: 'batiment', texte: 'LES POMPIERS', col: '#e8232b', mur: '#c8553d', deco: (D, c, Rr, x, sol, t) => { S.camion(c, x + 300, sol, t); D.d_bouche(x + 20, sol); } },
    docteur: { style: 'batiment', texte: 'HOPITAL', col: '#2fae5a', mur: '#ffffff', deco: (D, c, Rr, x, sol, t) => { coeur(c, x + 20, sol - 30, 8, '#ff7fbf'); S.microbe(c, x + 290, sol, t); } },
    boulanger: { style: 'batiment', texte: 'LA BOULANGERIE', col: '#a8703c', mur: '#f5e2b0', deco: (D, c, Rr, x, sol, t) => { D.d_vitrine(x + 300, sol, t); S.souris(c, x + 20, sol, t); } },
    policier: { style: 'batiment', texte: 'POSTE DE POLICE', col: '#2f3a6b', mur: '#c9cdd2', deco: (D, c, Rr, x, sol, t) => { S.cheval(c, x + 300, sol, t); S.plot(c, x + 20, sol, t); } }
  })) PB.facade(id, F);
  PB.dehors('pompier', { ciel: ['#ff9e6b', '#ffd59a'], couches: [{ type: 'immeubles', col: '#8a5a4a', col2: '#ffd23f', h: 100, per: 56, k: 0.25 }], sol: PB.SOLS.bitume });
  PB.dehors('docteur', { ciel: ['#8fd3ff', '#e8f4fb'], couches: [{ type: 'arbres', col: '#4fa04a', h: 40, per: 120, k: 0.4 }], sol: PB.SOLS.trottoir });
  PB.dehors('boulanger', { ciel: ['#ffd59a', '#fff3e0'], couches: [{ type: 'immeubles', col: '#e8c45a', col2: '#fff3c4', h: 70, per: 50, k: 0.3 }], sol: PB.SOLS.trottoir });
  PB.dehors('policier', { ciel: ['#5aa9ff', '#c9e8ff'], couches: [{ type: 'immeubles', col: '#9aa3ad', col2: '#e8f4fb', h: 90, per: 54, k: 0.25 }], sol: PB.SOLS.trottoir });

  PB.pieges('pompier', { cornet: S.flamme, ballon: S.braise, vol: S.fumee, tombe: S.etincelle });
  PB.pieges('docteur', { cornet: S.microbe, ballon: S.pastille, vol: S.microbeVol, tombe: S.sirop });
  PB.pieges('boulanger', { cornet: S.souris, ballon: S.painRond, vol: S.pigeon, tombe: S.farine });
  PB.pieges('policier', { cornet: S.plot, ballon: S.pneu, vol: S.pie, tombe: S.potFleur });
  PB.ajouterArme('jetEau', { emoji: '💧', txt: '💧 Jets d\'eau ! Lance-les : ça éteint, ça nettoie, ça fait fuir', halo: 'rgba(90,169,255,0.45)', dessin: (c, x, y, t) => S.goutteArme(c, x, y, t) });

  /* ---------------- les mini-jeux ---------------- */
  PB.MINIJEUX.pompier = PB.mjTiming({
    titre: 'ETEINDRE LE FEU', emoji: '🧯', consigne: 'TOUCHE QUAND LE JET EST PILE SUR LA FENETRE EN FEU', unite: 'FEUX ETEINTS', bravo: 'PSCHHH ! ETEINT !',
    dessin(c, M, P, b, X, D, Rr) {
      const sol = b.y + b.h - 10; R(c, b.x, b.y, b.w, b.h, '#ffd59a'); R(c, b.x, sol, b.w, 10, '#5b5f68');
      R(c, b.x + 10, b.y + 22, b.w - 20, sol - b.y - 22, '#c8553d');
      for (let k = 0; k < 8; k++) R(c, X(k / 7) - 5, b.y + 32, 10, 12, '#bfe7ff');
      const fx = X(M.z); R(c, fx - 6, b.y + 30, 12, 16, '#3a2010');
      if (!(M.etat === 'res' && M.res)) S.flamme(c, fx, b.y + 46, P.t); else { rond(c, fx - 3, b.y + 26, 4, '#c9cdd2'); rond(c, fx + 3, b.y + 22, 5, '#e8e2d8'); }
      const jx = X(M.u);                                           /* la lance à incendie */
      R(c, jx - 2, sol - 12, 4, 12, '#e8232b'); R(c, jx - 1, sol - 16, 2, 4, '#c9cdd2');
      if (M.etat === 'res') for (let y = sol - 18; y > b.y + 40; y -= 5) R(c, jx - 1 + Math.sin(y) * 1, y, 2, 3, '#5aa9ff');
      PB.barreTiming(M, b, X, Rr);
    }
  });
  PB.MINIJEUX.docteur = PB.mjTiming({
    titre: 'ECOUTER LE COEUR', emoji: '🩺', consigne: 'TOUCHE QUAND LE STETHOSCOPE EST PILE SUR LE COEUR', unite: 'DOUDOUS SOIGNES', bravo: 'BOUM-BOUM !', vitesse: 0.5,
    dessin(c, M, P, b, X, D, Rr) {
      R(c, b.x, b.y, b.w, b.h, '#e8fbf2'); R(c, b.x + 8, b.y + b.h - 26, b.w - 16, 8, '#ffffff'); R(c, b.x + 8, b.y + b.h - 18, b.w - 16, 4, '#bfe7ff');
      const cy = b.y + b.h - 40;                                     /* le gros doudou allongé */
      ovale(c, b.x + b.w / 2, cy, b.w / 2 - 20, 16, '#c98d4e'); rond(c, b.x + 26, cy - 4, 12, '#c98d4e'); rond(c, b.x + 20, cy - 14, 4, '#c98d4e'); rond(c, b.x + 32, cy - 15, 4, '#c98d4e');
      R(c, b.x + 22, cy - 6, 2, 2, '#1d1f26'); R(c, b.x + 28, cy - 6, 2, 2, '#1d1f26');
      const bat = 1 + 0.25 * Math.max(0, Math.sin(P.t * 8));
      coeur(c, X(M.z), cy - 4, 4 * bat, '#ff3d8b');
      const sx = X(M.u); c.strokeStyle = '#2b2e35'; c.lineWidth = 2; c.beginPath(); c.moveTo(sx, cy - 6); c.quadraticCurveTo(sx - 10, b.y + 14, sx + 20, b.y + 10); c.stroke();
      rond(c, sx, cy - 6, 4, '#9aa3ad'); rond(c, sx, cy - 6, 2, '#5b5f68');
      PB.barreTiming(M, b, X, Rr);
    }
  });
  const ETAGES = ['#f5e2b0', '#ff9ecb', '#6b3a1e', '#fff3c4', '#ffb3c7', '#8a5a2e'];
  PB.MINIJEUX.gateau = PB.mjEmpile({
    titre: 'LE GRAND GATEAU', emoji: '🎂', unite: 'ETAGES', bravo: 'SUPER GATEAU !',
    fond(c, b, D, Rr) { Rr(b.x, b.y, b.w, b.h, '#fff3e0'); Rr(b.x + b.w / 2 - 50, b.y + b.h - 6, 100, 6, '#c9cdd2'); },
    couche(c, x, y, w, h, i, Rr) { Rr(x, y, w, h, ETAGES[i % ETAGES.length]); Rr(x, y, w, 2, '#ffffff'); for (let k = 3; k < w - 2; k += 6) Rr(x + k, y + 2, 2, 2, '#ffffff'); },
    sommet(c, x, y) { R(c, x - 1, y - 12, 2, 10, '#5aa9ff'); R(c, x - 1, y - 16 + Math.sin(Date.now() / 80), 2, 4, '#ffd23f'); rond(c, x + 6, y - 3, 3, '#e8232b'); }
  });
  PB.MINIJEUX.policier = PB.mjTapeVite({
    titre: 'LA PIE VOLEUSE', emoji: '🐦', consigne: 'TAPE TRES VITE POUR RATTRAPER LA PIE !', bravo: 'DOUDOU RECUPERE !', rate: 'ELLE S\'EST ENVOLEE…',
    dessin(c, M, P, b) {
      const sol = b.y + b.h - 12; R(c, b.x, b.y, b.w, b.h, '#c9e8ff'); R(c, b.x, sol, b.w, 12, '#a8a8a8');
      for (let k = 0; k < 6; k++) R(c, b.x + ((k * 50 - M.tc * 80) % b.w + b.w) % b.w, sol - 40, 20, 40, '#9aa3ad');
      const pieX = b.x + b.w - 40 - Math.min(1, M.tc / M.T) * 10, polX = b.x + 20 + M.p * (b.w - 70);
      S.pie(c, pieX, sol - 30 + Math.sin(P.t * 6) * 4, P.t);
      S.cheval(c, polX, sol, P.t); R(c, polX - 3, sol - 34, 7, 10, '#2f3a6b'); rond(c, polX, sol - 37, 4, '#ffcc99'); R(c, polX - 4, sol - 42, 9, 3, '#2f3a6b'); R(c, polX - 1, sol - 42, 2, 2, '#ffd23f');
    }
  });

  /* ---------------- encore des mini-jeux (avec les moules de mondes.js) ✏️ ---------------- */
  const FEU = { ciel: '#ffd59a', sol: '#5b5f68' }, HOPI = { ciel: '#e8fbf2', sol: '#bfe7d6' }, FOUR = { ciel: '#fff3e0', sol: '#c8553d' }, RUE = { ciel: '#c9e8ff', sol: '#a8a8a8' };
  PB.MINIJEUX.echelle = PB.jeuTapeVite(Object.assign({ titre: 'LA GRANDE ECHELLE', emoji: '🧗', consigne: 'TAPE TRES VITE POUR GRIMPER JUSQU\'AU CHAT !', bravo: 'CHAT SAUVE !', mode: 'monte', perso: '🧗', but: '🐱' }, FEU));
  PB.MINIJEUX.sauvetage = PB.jeuAttrape(Object.assign({ titre: 'LE GRAND SAUVETAGE', emoji: '🐶', unite: 'ANIMAUX', panier: '🧺', objets: ['🐱', '🐶', '🐰'], bravo: 'SAUVE !' }, FEU));
  PB.MINIJEUX.vitamines = PB.jeuAttrape(Object.assign({ titre: 'LES VITAMINES', emoji: '🍎', unite: 'FRUITS', panier: '🧸', objets: ['🍎', '🍊', '🥕', '🍌'], bravo: 'EN FORME !' }, HOPI));
  PB.MINIJEUX.pansement = PB.jeuViser(Object.assign({ titre: 'LE PANSEMENT', emoji: '🩹', consigne: 'TOUCHE QUAND LE PANSEMENT EST SOUS LE DOUDOU', unite: 'BOBOS', bravo: 'PLUS DE BOBO !', cible: '🧸', curseur: '🩹' }, HOPI));
  PB.MINIJEUX.petrir = PB.jeuTapeVite(Object.assign({ titre: 'PETRIR LA PATE', emoji: '🍞', consigne: 'TAPE TRES VITE POUR PETRIR : LE PAIN GONFLE !', bravo: 'BEAU PAIN !', mode: 'grandit', perso: '🍞' }, FOUR));
  PB.MINIJEUX.croissants = PB.jeuAttrape(Object.assign({ titre: 'LES CROISSANTS', emoji: '🥐', unite: 'CROISSANTS', panier: '🧺', objets: ['🥐', '🥖', '🍪'] }, FOUR));
  PB.MINIJEUX.circulation = PB.jeuViser(Object.assign({ titre: 'LA CIRCULATION', emoji: '🚦', consigne: 'TOUCHE QUAND LA VOITURE EST SOUS LE FEU', unite: 'VOITURES', bravo: 'BIEN ARRETEE !', cible: '🚦', curseur: '🚗' }, RUE));
  PB.MINIJEUX.ballons = PB.jeuAttrape(Object.assign({ titre: 'LES BALLONS PERDUS', emoji: '🎈', unite: 'BALLONS', panier: '🧒', objets: ['🎈', '🪁', '🧢'], bravo: 'MERCI !' }, RUE));

  /* ---------------- la musique (inventée) ---------------- */
  PB.MUSIQUES.metiers = {
    tempo: 130, lead: 'square', volLead: 0.045,
    melodie: ['G5 . G5 . C6 . E6 .', 'D6 . C6 . A5 . G5 .', 'F5 . A5 . C6 . A5 .', 'G5 - - . E5 . G5 .',
      'C6 . C6 . D6 . E6 .', 'F6 . E6 . D6 . C6 .', 'A5 . C6 . B5 . D6 .', 'C6 - - . . . . .'],
    basse: ['C3 . G3 . C3 . G3 .', 'F2 . C3 . F2 . C3 .', 'F2 . C3 . A2 . C3 .', 'G2 . D3 . G2 . D3 .',
      'C3 . G3 . E3 . G3 .', 'F2 . C3 . G2 . D3 .', 'A2 . E3 . G2 . D3 .', 'C3 . G3 . C3 . . .'],
    batterie: 'k . h s k k s h'
  };

  /* ---------------- les étapes ---------------- */
  const B = (x, y, w, look) => ({ x, y, w, type: 'bloc', look });
  const E = { monde: 9, arme: 'jetEau', musique: 'metiers', couleurs: ['#e8232b', '#ffd23f'] };
  const Z = (sol, motif, fond, bas) => ({ sol, motif, fond, bas });

  PB.ajouterEtape(Object.assign({ id: 'pompier', nom: 'Pompier', ville: 'À la caserne', emoji: '🚒', dialogue: [
    { qui: 'Papa', texte: 'Aujourd\'hui, on essaie des métiers ! On commence par… pompier 🚒' },
    { qui: 'Fiston', texte: 'Il y a un feu dans l\'immeuble ! Je touche quand le jet d\'eau est pile sur la fenêtre !' },
    { qui: 'Papa', texte: 'Les gros coussins de saut font trampoline. Et éteins les petites flammes avec tes jets d\'eau 💧' }
  ] }, E), {
    zones: PB.zones8(Array(8).fill(Z('bitume', 'villeFeu', '#ffd59a', '#8a5a4a'))),
    epreuves: [{ x: 2450, jeu: 'pompier' }, { x: 3900, jeu: 'echelle' }, { x: 5050, jeu: 'sauvetage' }],
    plateformes: [B(950, 124, 40, 'caisse'), { x: 1500, w: 30, type: 'trampoline' }, B(1800, 108, 40, 'brique'), B(3100, 118, 44, 'brique'), { x: 3600, w: 30, type: 'trampoline' },
      B(4100, 100, 36, 'brique'), B(4800, 120, 44, 'caisse'), { x: 5300, w: 30, type: 'trampoline' }, B(5800, 112, 40, 'brique')],
    dore: { x: 4118, h: 98 },
    decors: [{ type: 'd_bouche', x: 1200 }, { type: 'd_bouche', x: 4500 }, { type: 'd_metiersFin', x: 6300 }]
  });
  PB.ajouterEtape(Object.assign({ id: 'docteur', nom: 'Docteur', ville: 'L\'hôpital des doudous', emoji: '🩺', dialogue: [
    { qui: 'Fiston', texte: 'Maintenant je suis docteur ! Mes patients, ce sont des doudous 🧸' },
    { qui: 'Papa', texte: 'Pour écouter leur cœur, touche quand le stéthoscope est pile dessus 🩺' },
    { qui: 'Fiston', texte: 'Et je chasse les microbes avec mes jets d\'eau ! Ils sont tout verts !' }
  ] }, E), {
    zones: PB.zones8(Array(8).fill(Z('solHopital', 'hopital', '#e8fbf2', '#bfe7d6'))),
    epreuves: [{ x: 1750, jeu: 'docteur' }, { x: 3300, jeu: 'vitamines' }, { x: 4800, jeu: 'pansement' }],
    plateformes: [B(950, 124, 44, 'lit'), B(1300, 112, 40, 'lit'), B(2400, 120, 44, 'lit'), B(2800, 104, 40, 'caisse'), B(3200, 90, 36, 'caisse'), B(4200, 122, 44, 'lit'),
      B(4600, 108, 40, 'lit'), B(5200, 118, 44, 'lit'), B(5700, 104, 36, 'caisse')],
    dore: { x: 3218, h: 104 },
    decors: [{ type: 'd_metiersFin', x: 6300 }]
  });
  PB.ajouterEtape(Object.assign({ id: 'boulanger', nom: 'Boulanger', ville: 'La boulangerie', emoji: '🥖', dialogue: [
    { qui: 'Papa', texte: 'Ça sent bon le pain chaud ! On est boulangers aujourd\'hui 🥖' },
    { qui: 'Fiston', texte: 'On fait le plus grand gâteau du monde ! Je touche pour poser chaque étage bien droit 🎂' },
    { qui: 'Papa', texte: 'Attention à la petite souris qui vient chiper les croissants… et aux pains ronds qui roulent !' }
  ] }, E), {
    zones: PB.zones8(Array(8).fill(Z('tomettes', 'fournil', '#fff3e0', '#e8c45a'))),
    epreuves: [{ x: 1750, jeu: 'gateau' }, { x: 3350, jeu: 'petrir' }, { x: 4750, jeu: 'croissants' }],
    plateformes: [B(950, 124, 40, 'painMie'), B(1300, 110, 44, 'painMie'), B(2400, 120, 40, 'caisse'), B(2800, 104, 44, 'painMie'), B(3200, 90, 36, 'painMie'), B(4200, 120, 44, 'caisse'),
      B(4600, 106, 40, 'painMie'), B(5200, 118, 44, 'painMie'), B(5700, 104, 36, 'caisse')],
    dore: { x: 3218, h: 104 },
    decors: [{ type: 'd_vitrine', x: 2100 }, { type: 'd_vitrine', x: 4900 }, { type: 'd_metiersFin', x: 6300 }]
  });
  PB.ajouterEtape(Object.assign({ id: 'policier', nom: 'Policier', ville: 'Dans les rues de la ville', emoji: '👮', dialogue: [
    { qui: 'Fiston', texte: 'Une pie a volé un doudou ! Je suis policier, je vais la rattraper !' },
    { qui: 'Papa', texte: 'Tape très vite pour courir derrière elle 🐦' },
    { qui: 'Papa', texte: 'Ensuite, ramasse le fer à cheval : on patrouille à cheval dans toute la ville !' }
  ] }, E), {
    monture: {
      dessin: S.cheval, selle: 14,
      bonus(c, x, y, t) { c.strokeStyle = '#9aa3ad'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 6, Math.PI * 0.1, Math.PI * 0.9, true); c.stroke(); R(c, x - 6, y + 2, 2, 2, '#5b5f68'); R(c, x + 4, y + 2, 2, 2, '#5b5f68'); },
      mots: [['🏂 Snowboard ! Fonce sur la piste', '🐴 Un cheval de police ! En selle'], ['🏂 Descente ! Saute sur les tremplins · ⬇ en l\'air = figure', '🐴 La patrouille à cheval ! · ⬇ en l\'air = figure'],
        ['❄️ Pas de snowboard : on s\'enfonce dans la neige…', '🚶 À pied, la patrouille avance tout doucement…'], ['SNOWBOARD RANGE', 'MERCI LE CHEVAL !']]
    },
    zones: PB.zones8(Array(8).fill(Z('trottoir', 'villePolice', '#c9e8ff', '#9aa3ad'))),
    epreuves: [{ x: 1750, jeu: 'policier' }, { x: 2550, jeu: 'circulation' }, { x: 5100, jeu: 'ballons' }],
    glisses: [{ x: 3000, w: 1400 }],
    plateformes: [B(950, 124, 40, 'caisse'), B(1300, 112, 36, 'brique'), B(2400, 120, 44, 'brique'), B(2700, 104, 36, 'caisse'), B(4900, 118, 44, 'brique'), B(5300, 104, 40, 'caisse'), B(5800, 120, 36, 'brique')],
    bonus: [{ x: 2860, h: 12, type: 'snowboard' }],
    dore: { x: 2718, h: 88 },
    decors: [{ type: 'd_metiersFin', x: 6300 }]
  });
})();

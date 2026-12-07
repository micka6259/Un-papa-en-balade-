/* =========================================================
   NIVEAUX 4 À 9 : LA BOÎTE À OUTILS 🧰  ✏️
   Toutes les nouvelles étapes (espace, voyage, animaux, temps,
   tout petit, métiers) sont construites avec ces briques.
   Chaque niveau a son fichier : espace.js, voyage.js,
   animaux.js, temps.js, petit.js, metiers.js.

   Ce qu'on peut mettre dans les données d'une étape :
     gravite   = 0.6 : on saute plus haut et plus lentement (Lune)
     eauLibre  = true : on nage dans l'eau sans matériel
     vol       = { engin, bonus, vide, mots } : les « ravins » (vols)
                 se traversent en fusée, en avion… au lieu du balai
     monture   = { dessin, bonus, selle, mots } : les « pistes »
                 (glisses) se font sur un animal au lieu du snowboard
     mots      = [['ancien texte', 'nouveau texte'], …] : change
                 les messages qui s'affichent pendant la partie
   ========================================================= */
window.PB = window.PB || {};
(function () {
  const SOLY = () => PB.CONFIG.SOL;
  /* deux petits outils de dessin pour tous les niveaux : un carré et un rond */
  PB.px = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  PB.rond = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(0.5, r), 0, Math.PI * 2); c.fill(); };

  /* ---------------------------------------------------------
     1. LES DÉCORS DU FOND : ciel + couches de silhouettes ✏️
     PB.theme('nom', { ciel: [haut, bas], etoiles, astre, couches: [
        { type: 'collines', col, h, per (espace), k (vitesse 0 à 1), y } …
     ], plus(c, R, a, b, camX, t, bas, D) })
     → s'utilise avec motif: 'nom' dans une zone
     --------------------------------------------------------- */
  PB.COUCHES = {
    collines(c, R, x, bas, L, i) { c.fillStyle = L.col; c.beginPath(); c.ellipse(x + L.per / 2, bas, L.per * 0.7, L.h * (0.75 + 0.25 * (i % 3)), 0, Math.PI, 0); c.fill(); },
    montagnes(c, R, x, bas, L, i) {
      const h = L.h * (0.7 + 0.3 * ((i * 7) % 3) / 2); c.fillStyle = L.col;
      c.beginPath(); c.moveTo(x, bas); c.lineTo(x + L.per / 2, bas - h); c.lineTo(x + L.per, bas); c.fill();
      if (L.col2) { c.fillStyle = L.col2; c.beginPath(); c.moveTo(x + L.per / 2 - h * 0.18, bas - h * 0.75); c.lineTo(x + L.per / 2, bas - h); c.lineTo(x + L.per / 2 + h * 0.18, bas - h * 0.75); c.fill(); }
    },
    immeubles(c, R, x, bas, L, i) {
      const h = L.h * (0.6 + 0.4 * ((i * 5) % 4) / 3), w = L.per - 8;
      R(x, bas - h, w, h, L.col);
      if (L.col2) for (let y = bas - h + 5; y < bas - 6; y += 9) for (let k = 4; k < w - 4; k += 8) if ((i + y + k) % 3) R(x + k, y, 4, 4, L.col2);
    },
    arbres(c, R, x, bas, L, i) {
      const h = L.h * (0.8 + 0.2 * (i % 3)); R(x + L.per / 2 - 2, bas - h * 0.5, 5, h * 0.5, L.col2 || '#7a4a2a');
      c.fillStyle = L.col; c.beginPath(); c.arc(x + L.per / 2, bas - h * 0.62, h * 0.32, 0, Math.PI * 2); c.fill();
    },
    sapins(c, R, x, bas, L, i) {
      const h = L.h * (0.8 + 0.2 * (i % 3)), m = x + L.per / 2; c.fillStyle = L.col;
      for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(m - h * 0.3 + k * 3, bas - k * h * 0.28); c.lineTo(m, bas - h + k * 4 - 4); c.lineTo(m + h * 0.3 - k * 3, bas - k * h * 0.28); c.fill(); }
    },
    palmiers(c, R, x, bas, L, i) {
      const h = L.h * (0.8 + 0.2 * (i % 3)), m = x + L.per / 2;
      for (let y = 0; y < h; y += 4) R(m + Math.round(Math.sin(y / 14) * 3), bas - y, 4, 4, y % 8 ? '#a8703c' : '#8a5a2e');
      for (let k = -2; k <= 2; k++) { const fx = m + Math.round(Math.sin(h / 14) * 3) + 2; c.fillStyle = L.col; c.beginPath(); c.ellipse(fx + k * 7, bas - h + Math.abs(k) * 3, 9, 3, k * 0.4, 0, Math.PI * 2); c.fill(); }
    },
    pyramides(c, R, x, bas, L, i) {
      const h = L.h * (0.6 + 0.4 * (i % 2)), m = x + L.per / 2; c.fillStyle = L.col;
      c.beginPath(); c.moveTo(m - h, bas); c.lineTo(m, bas - h); c.lineTo(m + h, bas); c.fill();
      c.fillStyle = L.col2 || 'rgba(0,0,0,0.12)'; c.beginPath(); c.moveTo(m, bas - h); c.lineTo(m + h, bas); c.lineTo(m + h * 0.3, bas); c.fill();
    },
    nuages(c, R, x, bas, L, i) { const y = (L.y || 30) + (i % 3) * 9; R(x + 6, y, 36, 8, L.col); R(x + 14, y - 6, 20, 6, L.col); },
    planetes(c, R, x, bas, L, i) {
      const y = 18 + (i * 13) % 40, r = 4 + (i * 5) % 9, cols = L.cols || ['#ff9e6b', '#9b6bff', '#2fd0c4', '#ffd23f'];
      c.fillStyle = cols[i % cols.length]; c.beginPath(); c.arc(x + L.per / 2, y, r, 0, Math.PI * 2); c.fill();
      if (i % 2) { c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 1; c.beginPath(); c.ellipse(x + L.per / 2, y, r * 1.7, r * 0.45, -0.3, 0, Math.PI * 2); c.stroke(); }
    },
    crateres(c, R, x, bas, L, i) {
      c.fillStyle = L.col; c.beginPath(); c.ellipse(x + L.per / 2, bas, L.per * 0.6, L.h, 0, Math.PI, 0); c.fill();
      c.fillStyle = L.col2; c.beginPath(); c.ellipse(x + L.per / 2 - 10, bas - L.h * 0.5, 8, 3, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(x + L.per / 2 + 14, bas - L.h * 0.25, 5, 2, 0, 0, Math.PI * 2); c.fill();
    },
    dunes(c, R, x, bas, L, i) { c.fillStyle = L.col; c.beginPath(); c.ellipse(x + L.per / 2, bas, L.per * 0.8, L.h * (0.7 + 0.3 * (i % 2)), 0, Math.PI, 0); c.fill(); },
    icebergs(c, R, x, bas, L, i) {
      const h = L.h * (0.6 + 0.4 * (i % 3) / 2), m = x + L.per / 2; c.fillStyle = L.col;
      c.beginPath(); c.moveTo(m - 30, bas); c.lineTo(m - 14, bas - h); c.lineTo(m + 6, bas - h * 0.8); c.lineTo(m + 30, bas); c.fill();
      c.fillStyle = L.col2 || '#bfe7ff'; c.beginPath(); c.moveTo(m + 6, bas - h * 0.8); c.lineTo(m + 30, bas); c.lineTo(m + 8, bas); c.fill();
    },
    chateaux(c, R, x, bas, L, i) {
      const h = L.h, w = L.per - 20; R(x, bas - h * 0.6, w, h * 0.6, L.col);
      for (let k = 0; k < w; k += 8) R(x + k, bas - h * 0.6 - 4, 5, 4, L.col);
      R(x - 4, bas - h, 14, h, L.col); R(x + w - 10, bas - h, 14, h, L.col);
      for (const tx of [x - 4, x + w - 10]) { c.fillStyle = L.col2 || '#c8553d'; c.beginPath(); c.moveTo(tx - 2, bas - h); c.lineTo(tx + 7, bas - h - 12); c.lineTo(tx + 16, bas - h); c.fill(); }
      R(x + w / 2 - 6, bas - 14, 12, 14, '#3a2a20');
    },
    volcans(c, R, x, bas, L, i, t) {
      const m = x + L.per / 2, h = L.h; c.fillStyle = L.col;
      c.beginPath(); c.moveTo(m - h, bas); c.lineTo(m - 10, bas - h); c.lineTo(m + 10, bas - h); c.lineTo(m + h, bas); c.fill();
      R(m - 8, bas - h - 2, 16, 4, '#ff7a1a'); R(m - 2, bas - h + 2, 4, h * 0.4, '#ff4d1a');
      for (let k = 0; k < 3; k++) { const s = (t * 8 + k * 9) % 30; c.fillStyle = 'rgba(80,70,70,' + (0.5 - s / 70) + ')'; c.beginPath(); c.arc(m + k * 4 - 4 + s / 3, bas - h - 6 - s, 4 + s / 5, 0, Math.PI * 2); c.fill(); }
    },
    herbes(c, R, x, bas, L, i) {                      /* brins d'herbe géants (quand on est tout petit) */
      for (let k = 0; k < L.per; k += 9) { const h = L.h * (0.6 + 0.4 * (((i * 13 + k) * 7) % 5) / 4); c.fillStyle = (k / 9) % 2 ? L.col : (L.col2 || L.col); c.beginPath(); c.moveTo(x + k, bas); c.quadraticCurveTo(x + k + 6, bas - h * 0.6, x + k + 2 + (k % 3), bas - h); c.lineTo(x + k + 6, bas); c.fill(); }
    },
    fleurs(c, R, x, bas, L, i) {
      const m = x + L.per / 2, h = L.h * (0.7 + 0.3 * (i % 3) / 2), col = (L.cols || ['#ff3d8b', '#ffd23f', '#9b6bff'])[i % 3];
      R(m - 2, bas - h, 4, h, '#3f8f3a'); c.fillStyle = '#3f8f3a'; c.beginPath(); c.ellipse(m + 8, bas - h * 0.4, 8, 3, -0.4, 0, Math.PI * 2); c.fill();
      c.fillStyle = col; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; c.beginPath(); c.arc(m + Math.cos(a) * 9, bas - h + Math.sin(a) * 9, 7, 0, Math.PI * 2); c.fill(); }
      c.fillStyle = '#ffe066'; c.beginPath(); c.arc(m, bas - h, 6, 0, Math.PI * 2); c.fill();
    },
    barriere(c, R, x, bas, L) { R(x, bas - L.h, L.per, 3, L.col); R(x, bas - L.h * 0.5, L.per, 3, L.col); R(x + 2, bas - L.h - 3, 4, L.h + 3, L.col2 || L.col); },
    vagues(c, R, x, bas, L, i, t) { R(x, bas - L.h, L.per, L.h, L.col); for (let k = 0; k < L.per; k += 12) R(x + k + Math.round(Math.sin(t * 2 + k) * 2), bas - L.h + 2 + (k % 3), 6, 1, L.col2 || '#ffffff'); }
  };
  PB.dessinTheme = function (D, c, a, b, camX, t, T, bas) {
    const R = D.R.bind(D);
    c.save(); c.beginPath(); c.rect(a, 0, b - a, bas); c.clip();
    const g = c.createLinearGradient(0, 0, 0, bas); g.addColorStop(0, T.ciel[0]); g.addColorStop(1, T.ciel[1]);
    c.fillStyle = g; c.fillRect(a, 0, b - a, bas);
    if (T.etoiles) for (let x = Math.floor((camX * 0.1 + a) / 9) * 9; x - camX * 0.1 < b; x += 9) {
      const y = (x * 37) % 90 + 4; if (Math.sin(t * 2 + x) > -0.5) R(x - camX * 0.1, y, 1, 1, x % 4 ? '#ffffff' : '#ffe27a');
    }
    if (T.astre) { const [ax, ay, r, col] = T.astre; c.fillStyle = col; c.beginPath(); c.arc(a + ((ax - camX * 0.03) % 400 + 400) % 400, ay, r, 0, Math.PI * 2); c.fill(); }
    for (const L of T.couches || []) {
      const per = L.per || 120, k = L.k === undefined ? 0.5 : L.k;
      for (let x = Math.floor((camX * k + a) / per) * per - per; x - camX * k < b + per; x += per) PB.COUCHES[L.type](c, R, x - camX * k, L.y0 !== undefined ? L.y0 : bas, Object.assign({ per }, L), Math.abs(Math.round(x / per)), t);
    }
    if (T.plus) T.plus(c, R, a, b, camX, t, bas, D);
    c.restore();
  };
  PB.theme = function (nom, T) {
    PB.decors['motif_' + nom] = function (c, a, b, camX, t) { PB.dessinTheme(this, c, a, b, camX, t, T, SOLY() - 26); };
    return T;
  };

  /* ---------------------------------------------------------
     2. LES SOLS ✏️  PB.SOLS.nom = { base, haut, motif, cols, n }
     motifs : taches, carreaux, planches, bandes, herbe, crateres, paves, glace
     --------------------------------------------------------- */
  PB.SOLS = {};
  const couleurSolAvantMondes = PB.decors.couleurSol, solAvantMondes = PB.decors.sol;
  PB.decors.couleurSol = function (z) { return PB.SOLS[z.sol] ? PB.SOLS[z.sol].base : couleurSolAvantMondes.call(this, z); };
  PB.decors.sol = function (z, a, b, camX, H, t) {
    const S = PB.SOLS[z.sol];
    if (!S) return solAvantMondes.call(this, z, a, b, camX, H, t);
    PB.dessinSol(this, S, a, b, camX, H, t);
  };
  PB.dessinSol = function (D, S, a, b, camX, H, t) {
    const R = D.R.bind(D), SOL = SOLY(), c = D.c, n = S.n || 16, cols = S.cols || ['rgba(0,0,0,0.12)'];
    R(a, SOL, b - a, H - SOL, S.base);
    const de = Math.floor((camX + a) / n) * n;
    if (S.motif === 'taches' || S.motif === 'crateres') for (let x = Math.floor((camX + a) / 4) * 4; x < camX + b; x += 4) R(x - camX, SOL + 3 + (x * 13) % 24, 2, 1, cols[(x / 4) % cols.length | 0]);
    if (S.motif === 'crateres') for (let x = de; x < camX + b; x += n * 3) { c.fillStyle = cols[0]; c.beginPath(); c.ellipse(x - camX + 10, SOL + 10 + (x % 7), 7, 2, 0, 0, Math.PI * 2); c.fill(); }
    if (S.motif === 'carreaux') { for (let x = de; x < camX + b; x += n) R(x - camX, SOL, 1, H - SOL, cols[0]); for (let y = SOL + n / 2; y < H; y += n / 2) R(a, y, b - a, 1, cols[0]); }
    if (S.motif === 'planches') { for (let x = de; x < camX + b; x += n) R(x - camX, SOL, 1, H - SOL, cols[0]); R(a, SOL + 12, b - a, 1, cols[0]); }
    if (S.motif === 'bandes') for (let x = de; x < camX + b; x += n) R(x - camX, SOL, n / 2, H - SOL, cols[0]);
    if (S.motif === 'paves') for (let x = de; x < camX + b; x += n) for (let y = 0; SOL + y < H; y += 7) R(x - camX + ((y / 7) % 2) * n / 2, SOL + y, 1, 7, cols[0]), R(a, SOL + y, b - a, 1, cols[0]);
    if (S.motif === 'glace') for (let x = de; x < camX + b; x += n) R(x - camX + 3, SOL + 6 + (x % 11), 10, 1, cols[0]);
    if (S.motif === 'herbe') for (let x = Math.floor((camX + a) / 3) * 3; x < camX + b; x += 3) R(x - camX, SOL - 1 - (x * 7) % 3, 1, 2 + (x * 7) % 3, cols[(x / 3) % cols.length | 0]);
    R(a, SOL, b - a, 2, S.haut || S.base);
  };

  /* ---------------------------------------------------------
     3. LES BLOCS SUR LESQUELS ON SAUTE ✏️
     { x, y, w, type: 'bloc', look: 'caisse' } (voir PB.BLOCS)
     --------------------------------------------------------- */
  PB.BLOCS = {
    caisse: { face: '#c98d4e', dessus: '#e0aa6a', motif: 'planches' },
    metal: { face: '#8a9099', dessus: '#d6dde6', motif: 'rivets' },
    pierre: { face: '#9a8f80', dessus: '#c4b8a6', motif: 'briques' },
    brique: { face: '#c8553d', dessus: '#e07a5f', motif: 'briques' },
    sable: { face: '#d9b56a', dessus: '#ecd08a', motif: 'briques' },
    glace: { face: '#bfe7ff', dessus: '#ffffff', motif: 'reflets' },
    nuage: { face: '#ffffff', dessus: '#ffffff', motif: 'nuage' },
    foin: { face: '#e8c45a', dessus: '#f5da7a', motif: 'paille' },
    rocher: { face: '#6b5a4a', dessus: '#8a7562', motif: 'taches' },
    tronc: { face: '#7a4a2a', dessus: '#c98d4e', motif: 'anneaux' },
    alien: { face: '#7b4fe0', dessus: '#c9a6ff', motif: 'taches' },
    futur: { face: '#2b2e45', dessus: '#2fd0c4', motif: 'neon' },
    table: { face: '#a8703c', dessus: '#c98d4e', pieds: true },
    livres: { motif: 'livres' }, cubes: { motif: 'cubes' }, valises: { motif: 'valises' }
  };
  const plateformeAvantMondes = PB.decors.plateforme;
  PB.decors.plateforme = function (c, p, camX, t) {
    if (p.type !== 'bloc') return plateformeAvantMondes.call(this, c, p, camX, t);
    this.c = c;
    const R = this.R.bind(this), SOL = SOLY(), x = p.x - camX, y = p.yAct !== undefined ? p.yAct : p.y, w = p.w, h = SOL - y, L = PB.BLOCS[p.look] || PB.BLOCS.caisse;
    if (L.dessin) return L.dessin(this, c, R, x, y, w, h, t);
    if (L.pieds) { R(x, y, w, 5, L.face); R(x, y, w, 2, L.dessus); R(x + 3, y + 5, 4, h - 5, L.face); R(x + w - 7, y + 5, 4, h - 5, L.face); return; }
    if (L.motif === 'livres') { const cols = ['#e8232b', '#2f6fd8', '#2fae5a', '#ffd23f', '#9b6bff']; for (let k = 0; k < h; k += 7) { const d = (k * 3) % 5; R(x + d - 2, y + k, w - 2, 7, cols[(k / 7) % 5 | 0]); R(x + d - 2, y + k + 1, w - 2, 1, '#ffffff'); R(x + d + w - 6, y + k, 2, 7, '#f5f0e6'); } return; }
    if (L.motif === 'cubes') { const cols = ['#ff3d8b', '#2f6fd8', '#ffd23f', '#2fae5a']; for (let k = 0; k < h; k += 14) for (let j = 0; j < w; j += 14) { const col = cols[((k + j) / 14) % 4 | 0]; R(x + j, y + k, 14, 14, col); R(x + j + 1, y + k + 1, 12, 1, '#ffffff'); this.texte('ABCD'[((k + j) / 14) % 4 | 0], x + j + 7, y + k + 8, 6, '#ffffff'); } return; }
    if (L.motif === 'valises') { const cols = ['#e8232b', '#2f6fd8', '#ffd23f', '#2fae5a', '#9b6bff']; for (let k = 0; k < h; k += 12) { const col = cols[(k / 12) % 5 | 0], d = (k / 12) % 2 * 3; R(x + d, y + k, w - 3, 12, col); R(x + d + w / 2 - 6, y + k - 2, 10, 2, '#1d1f26'); R(x + d + 3, y + k + 5, w - 9, 1, 'rgba(0,0,0,0.25)'); } return; }
    if (L.motif === 'nuage') { c.fillStyle = '#ffffff'; for (let k = 0; k < w; k += 10) { c.beginPath(); c.arc(x + k + 5, y + 5, 7, 0, Math.PI * 2); c.fill(); } R(x, y + 4, w, Math.min(h - 4, 8), '#ffffff'); R(x, y + 11, w, 2, '#d6e6f5'); return; }
    R(x, y, w, h, L.face); R(x, y, w, 2, L.dessus);
    if (L.motif === 'planches') { for (let k = y + 8; k < SOL; k += 8) R(x, k, w, 1, 'rgba(0,0,0,0.18)'); R(x + 2, y + 2, 2, h - 2, 'rgba(0,0,0,0.12)'); R(x + w - 4, y + 2, 2, h - 2, 'rgba(0,0,0,0.12)'); }
    else if (L.motif === 'briques') for (let k = y + 6; k < SOL; k += 6) { R(x, k, w, 1, 'rgba(0,0,0,0.18)'); for (let j = ((k - y) / 6) % 2 * 6; j < w; j += 12) R(x + j, k, 1, 6, 'rgba(0,0,0,0.18)'); }
    else if (L.motif === 'rivets') { for (let k = y + 4; k < SOL - 2; k += 8) { R(x + 2, k, 2, 2, '#5b5f68'); R(x + w - 4, k, 2, 2, '#5b5f68'); } R(x, y + 2, w, 1, '#ffffff'); }
    else if (L.motif === 'reflets') { R(x + 3, y + 4, 2, Math.min(10, h - 6), '#ffffff'); R(x + 7, y + 4, 1, Math.min(6, h - 6), '#ffffff'); }
    else if (L.motif === 'paille') for (let k = 0; k < w; k += 3) R(x + k, y + 2 + (k * 7) % 5, 1, h - 6, 'rgba(160,120,40,0.35)');
    else if (L.motif === 'taches') for (let k = 0; k < w * h / 60; k++) R(x + (k * 37) % (w - 3), y + 3 + (k * 23) % Math.max(1, h - 5), 3, 2, 'rgba(0,0,0,0.15)');
    else if (L.motif === 'anneaux') { c.fillStyle = '#e0aa6a'; c.beginPath(); c.ellipse(x + w / 2, y + 1, w / 2, 2, 0, 0, Math.PI * 2); c.fill(); for (let k = y + 6; k < SOL; k += 7) R(x + 2, k, w - 4, 1, 'rgba(0,0,0,0.2)'); }
    else if (L.motif === 'neon') { R(x, y, w, 1, '#ffffff'); for (let k = y + 6; k < SOL; k += 8) R(x + 2, k, w - 4, 1, Math.sin(t * 4 + k) > 0 ? '#2fd0c4' : '#ff3d8b'); }
  };

  /* ---------------------------------------------------------
     4. L'ENTRÉE DE L'ÉTAPE ✏️
     PB.facade(id, { texte, style: 'batiment' | 'arche', col, col2, mur, deco(D, c, R, x, sol, t) })
     PB.dehors(id, { ciel, couches, sol: { base, haut, motif, cols } })
     --------------------------------------------------------- */
  PB.facade = function (id, F) {
    PB.decors['facade_' + id] = function (x, sol, t) {
      const R = this.R.bind(this), c = this.c;
      if (F.style === 'arche') {
        R(x + 60, sol - 120, 14, 120, F.mur || '#f2f2f2'); R(x + 186, sol - 120, 14, 120, F.mur || '#f2f2f2');
        R(x + 52, sol - 138, 156, 26, F.col); R(x + 52, sol - 138, 156, 3, F.col2 || '#ffffff');
        this.texte(F.texte, x + 130, sol - 124, 7, F.col2 || '#ffffff');
      } else if (F.style === 'batiment') {
        R(x - 50, sol - 80, 360, 80, F.mur || '#e8e2d8'); R(x - 50, sol - 80, 360, 4, 'rgba(0,0,0,0.15)');
        for (let k = 0; k < 10; k++) R(x - 40 + k * 34, sol - 68, 20, 22, '#9fd8f5');
        R(x + 108, sol - 40, 44, 40, '#1d2433'); R(x + 110, sol - 38, 19, 38, '#5aa9ff'); R(x + 131, sol - 38, 19, 38, '#5aa9ff');
        R(x + 66, sol - 106, 128, 22, F.col); this.texte(F.texte, x + 130, sol - 95, 7, F.col2 || '#ffffff');
      }
      if (F.deco) F.deco(this, c, R, x, sol, t);
    };
  };
  PB.dehors = function (id, T) {
    PB.decors['dehors_' + id] = function (c, camX, W, H, t, fin) {
      PB.dessinTheme(this, c, 0, W, camX, t, T, SOLY());
      PB.dessinSol(this, T.sol, 0, fin, camX, H, t);
    };
  };

  /* ---------------------------------------------------------
     5. LES ADVERSAIRES ✏️ : 4 dessins par étape
     PB.pieges(id, { cornet(c, x, sol, t), ballon(c, x, cy, t),
                     vol(c, x, y, t), tombe(c, x, y, pose, t) })
     cornet = au sol (à sauter) · ballon = rebondit
     vol = à hauteur de tête (baisse-toi) · tombe = tombe du ciel
     --------------------------------------------------------- */
  PB.pieges = function (id, S) {
    PB.jeu['piege_' + id] = function (c, o, sx, P, tombeY) {
      const t = P.t + o.x;
      if (o.t === 'cornet') S.cornet(c, sx, o.sol, t);
      else if (o.t === 'ballon') { const cy = this.hautBallon(o, P); PB.sprites.ombre(c, sx, o.sol, 6 - (o.sol - cy) / 8); S.ballon(c, sx, cy, t); }
      else if (o.t === 'ballonVol') S.vol(c, sx, o.sol - 20 + Math.sin(P.t * 2 + o.x) * 1.5, t);
      else if (o.t === 'glace') {
        if (o.pose) S.tombe(c, sx, o.sol, true, t);
        else { PB.sprites.ombre(c, sx, o.sol, 4); S.tombe(c, sx, tombeY, false, t); }
      }
    };
  };

  /* ---------------------------------------------------------
     6. LES OBJETS À LANCER ✏️
     PB.ajouterArme('type', { emoji, txt, halo, dessin(c, x, y, t) })
     --------------------------------------------------------- */
  PB.ARMES_THEME = {};
  PB.ajouterArme = function (type, A) { PB.ARMES_THEME[type] = A; PB.ARMES_SPORT[type] = { emoji: A.emoji, txt: A.txt, halo: A.halo }; };

  const nivIci = () => PB.jeu.partie && PB.jeu.partie.niv;
  const bonusAvantMondes = PB.sprites.bonus, projectileAvantMondes = PB.sprites.projectile;
  PB.sprites.bonus = function (c, x, y, type, t) {
    const A = PB.ARMES_THEME[type], niv = nivIci();
    let dessin = A && A.dessin, halo = A && A.halo;
    if (niv && type === 'balai' && niv.vol) { dessin = niv.vol.bonus; halo = 'rgba(255,255,255,0.55)'; }
    if (niv && type === 'snowboard' && niv.monture) { dessin = niv.monture.bonus; halo = 'rgba(255,224,102,0.5)'; }
    if (!dessin) return bonusAvantMondes.call(this, c, x, y, type, t);
    y = Math.round(y + Math.sin(t * 3) * 2);
    c.fillStyle = halo; c.beginPath(); c.arc(x, y, 12 + Math.sin(t * 5), 0, Math.PI * 2); c.fill();
    dessin.call(this, c, x, y, t);
  };
  PB.sprites.projectile = function (c, x, y, a, age) {
    const A = PB.ARMES_THEME[a.type];
    if (A) return A.dessin.call(this, c, x, y, age * 3);
    return projectileAvantMondes.call(this, c, x, y, a, age);
  };

  /* ---------------------------------------------------------
     7. VOLER (fusée, avion…) ET MONTER SUR UN ANIMAL
     On réutilise le balai et le snowboard du Niveau 2,
     avec un autre dessin et d'autres messages.
     --------------------------------------------------------- */
  const balaiAvantMondes = PB.sprites.balaiSorciere;
  PB.sprites.balaiSorciere = function (c, cx, y) {
    const niv = nivIci();
    if (niv && niv.vol && niv.vol.engin) return niv.vol.engin.call(this, c, cx, y, PB.jeu.partie.t);
    return balaiAvantMondes.call(this, c, cx, y);
  };
  const ravinAvantMondes = PB.decors.ravin;
  PB.decors.ravin = function (c, x, w, H, t) {
    const niv = nivIci();
    if (niv && niv.vol && niv.vol.vide) { this.c = c; return niv.vol.vide.call(this, c, x, w, H, t); }
    return ravinAvantMondes.call(this, c, x, w, H, t);
  };
  const joueurAvantMondes = PB.sprites.joueur;
  PB.sprites.joueur = function (c, id, cx, pied, f, etat, tenue) {
    const F = this.fete, niv = nivIci(), Mo = niv && niv.monture;
    if (!F || !F.snow || !Mo) return joueurAvantMondes.call(this, c, id, cx, pied, f, etat, tenue);
    const haut = (PB.CONFIG.PERSOS[id] || {}).haut || 32;
    c.save();
    if (F.spin) { const cy = pied - haut / 2; c.translate(cx, cy); c.rotate(F.spin); c.translate(-cx, -cy); }
    this.fete = null;
    joueurAvantMondes.call(this, c, id, cx, pied - (Mo.selle || 12), 0, 'debout', tenue);
    this.fete = F;
    Mo.dessin.call(this, c, cx, pied, PB.jeu.partie.t);
    c.restore();
  };
  /* les messages changent selon l'étape (niv.mots, niv.vol.mots, niv.monture.mots) */
  const motsIci = niv => (niv.mots || []).concat((niv.vol && niv.vol.mots) || [], (niv.monture && niv.monture.mots) || []);
  PB.remplacerMots = function (txt) {
    const niv = nivIci();
    if (!niv || typeof txt !== 'string') return txt;
    for (const [de, vers] of motsIci(niv)) txt = txt.split(de).join(vers);
    return txt;
  };
  /* (ui.js est chargé après ce fichier : on branche les messages au 1er départ) */
  const brancherAnnonce = () => {
    if (!PB.ui || PB.ui.annonce.mondes) return;
    const avant = PB.ui.annonce;
    PB.ui.annonce = function (txt) { return avant.call(this, PB.remplacerMots(txt)); };
    PB.ui.annonce.mondes = true;
  };

  /* ---------------------------------------------------------
     8. GRAVITÉ (Lune 🌙) ET MESSAGES
     --------------------------------------------------------- */
  PB.GRAVITE_NORMALE = PB.CONFIG.GRAVITE;
  const regler = niv => { PB.CONFIG.GRAVITE = PB.GRAVITE_NORMALE * ((niv && niv.gravite) || 1); };
  const avantPhysiqueAvantMondes = PB.jeu.avantPhysique;
  PB.jeu.avantPhysique = function (P, dt) { regler(P.niv); return avantPhysiqueAvantMondes.call(this, P, dt); };
  const apresPhysiqueAvantMondes = PB.jeu.apresPhysique;
  PB.jeu.apresPhysique = function (P, dt) {
    const r = apresPhysiqueAvantMondes.call(this, P, dt);
    for (const e of P.textes) if (!e.mots) { e.mots = true; e.txt = PB.remplacerMots(e.txt); }
    return r;
  };
  const demarrerAvantMondes = PB.jeu.demarrer;
  PB.jeu.demarrer = function (etape) { brancherAnnonce(); regler(PB.NIVEAUX[etape]); return demarrerAvantMondes.call(this, etape); };
  const routeAvantMondes = PB.jeu.lancerRoute;
  PB.jeu.lancerRoute = function (etape) { regler(null); return routeAvantMondes.call(this, etape); };

  /* une musique pour tout un niveau : PB.MUSIQUE_ETAPE.lune = 'espace' */
  PB.MUSIQUE_ETAPE = {};
  const jouerAvantMondes = PB.musique.jouer;
  PB.musique.jouer = function (id) { return jouerAvantMondes.call(this, PB.MUSIQUES[id] ? id : PB.MUSIQUE_ETAPE[id] || id); };

  /* ---------------------------------------------------------
     9. AJOUTER UNE ÉTAPE ✏️
     PB.ajouterEtape({ id, monde, nom, ville, emoji, dialogue, couleurs, musique, arme }, donnéesDuNiveau)
     --------------------------------------------------------- */
  PB.COULEUR_ETAPE = {};
  PB.ajouterEtape = function (E, niv) {
    PB.ETAPES.push({ id: E.id, monde: E.monde, nom: E.nom, ville: E.ville, emoji: E.emoji, dialogue: E.dialogue });
    niv.nom = niv.nom || E.nom; niv.fin = niv.fin || 6300;
    niv.facade = niv.facade || 'facade_' + E.id; niv.dehors = niv.dehors || 'dehors_' + E.id;
    (niv.bonus = niv.bonus || []).unshift({ x: 250, h: 12, type: E.arme });
    PB.NIVEAUX[E.id] = niveauSport(niv);
    PB.ALLONGER[E.id] = 550; PB.ARME_ETAPE[E.id] = E.arme;
    if (E.couleurs) PB.COULEUR_ETAPE[E.id] = E.couleurs;
    if (E.musique) PB.MUSIQUE_ETAPE[E.id] = E.musique;
    PB.allongerTout([E.id]); PB.ajouterTrousEtPanneaux([E.id]);
  };
  /* 8 décors de 700 pixels après le dehors : PB.zones8([style1, style2, …]) */
  PB.zones8 = function (styles) {
    return [{ de: 0, a: 700, id: 'dehors' }].concat(styles.map((s, i) => Object.assign({ de: 700 + i * 700, a: i === styles.length - 1 ? 6900 : 1400 + i * 700, id: 'z' + i }, s)));
  };

  /* =========================================================
     10. LES MOTEURS DE MINI-JEUX ✏️ (chaque niveau les habille)
     ========================================================= */
  const X01 = b => u => b.x + 14 + u * (b.w - 28);
  const diffN = P => P.diff.niveau;

  /* ⏱️ TIMING : un curseur va et vient, touche quand il est dans la cible (n manches) */
  PB.mjTiming = cfg => {
    const N = cfg.n || 5;
    return {
      titre: cfg.titre, emoji: cfg.emoji, consigne: cfg.consigne,
      init(M, P) { M.k = 0; M.ok = 0; M.ph = Math.random(); M.v = (cfg.vitesse || 0.55) * (0.85 + 0.15 * diffN(P)); M.larg = (cfg.zone || 0.22) * (1.15 - 0.1 * diffN(P)); M.u = 0; this.manche(M); },
      manche(M) { M.z = 0.2 + Math.random() * 0.6; M.etat = 'vise'; M.te = 0; M.res = null; },
      maj(M, P, dt, tap) {
        M.te += dt;
        if (M.etat === 'vise') {
          M.ph += M.v * (1 + 0.1 * M.k) * dt; M.u = triangle(M.ph);
          if (tap || M.te > 7) { M.res = !!tap && Math.abs(M.u - M.z) <= M.larg / 2; if (M.res) M.ok++; M.etat = 'res'; M.te = 0; PB.audio.jouer(M.res ? (cfg.son || 'tic') : 'faux'); }
        } else if (M.te > 0.8) { M.k++; if (M.k >= N) return true; this.manche(M); }
        return M.t > 90;
      },
      dessin(c, M, P, b) {
        const D = PB.decors, X = X01(b);
        cfg.dessin(c, M, P, b, X, D, D.R.bind(D));
        D.texte(M.ok + ' / ' + N, b.x + b.w - 18, b.y + 8, 5, '#1d2433');
        if (M.etat === 'res') D.texte(M.res ? (cfg.bravo || 'BRAVO !') : (cfg.rate || 'RATE !'), b.x + b.w / 2, b.y + 20, 8, M.res ? '#2fae5a' : '#e8232b');
      },
      note(M) { return { medaille: medailleSelon(M.ok, N - 1, N - 2, N - 3), txt: M.ok + ' / ' + N + ' ' + (cfg.unite || 'REUSSIS') }; }
    };
  };
  /* la petite barre du timing (cible verte + curseur), à dessiner si on veut */
  PB.barreTiming = (M, b, X, R) => {
    R(b.x + 14, b.y + b.h - 7, b.w - 28, 5, 'rgba(0,0,0,0.25)');
    R(X(M.z - M.larg / 2), b.y + b.h - 7, (b.w - 28) * M.larg, 5, '#7bd389');
    R(X(M.u) - 1, b.y + b.h - 10, 3, 11, '#e8232b');
  };

  /* 👆 TAPE VITE : remplis la jauge avant la fin du temps */
  PB.mjTapeVite = cfg => ({
    titre: cfg.titre, emoji: cfg.emoji, consigne: cfg.consigne,
    init(M, P) { M.p = 0; M.N = (cfg.taps || 26) + 4 * diffN(P); M.T = cfg.temps || 8; M.tc = 0; M.cd = 1.2; M.fini = null; },
    maj(M, P, dt, tap) {
      if (M.cd > 0) { M.cd -= dt; if (M.cd <= 0) PB.audio.jouer('sifflet'); return false; }
      if (M.fini !== null) { M.apres = (M.apres || 0) + dt; return M.apres > 1; }
      M.tc += dt;
      if (tap) { M.p = Math.min(1, M.p + 1 / M.N); PB.audio.jouer('tic'); }
      if (M.p >= 1) { M.fini = M.T - M.tc; PB.audio.jouer('foule'); }
      else if (M.tc >= M.T) { M.fini = -1; PB.audio.jouer('faux'); }
      return false;
    },
    dessin(c, M, P, b) {
      const D = PB.decors, R = D.R.bind(D);
      cfg.dessin(c, M, P, b, X01(b), D, R);
      const reste = Math.max(0, M.T - M.tc);
      R(b.x + 6, b.y + 4, 60, 4, 'rgba(0,0,0,0.25)'); R(b.x + 6, b.y + 4, 60 * reste / M.T, 4, reste < 2 ? '#e8232b' : '#ffd23f');
      if (M.cd > 0) D.texte('PRETS ?', b.x + b.w / 2, b.y + 30, 9, '#ff3d8b');
      else if (M.fini === null) D.texte('TAPE VITE !', b.x + b.w / 2, b.y + 16, 6, Math.floor(M.tc * 8) % 2 ? '#ff3d8b' : '#2f6fd8');
      else D.texte(M.fini >= 0 ? (cfg.bravo || 'GAGNE !') : (cfg.rate || 'TROP TARD !'), b.x + b.w / 2, b.y + 18, 8, M.fini >= 0 ? '#2fae5a' : '#e8232b');
    },
    note(M) {
      const r = M.fini < 0 ? -1 : M.fini / M.T;
      return { medaille: r >= 0.35 ? 'or' : r >= 0.18 ? 'argent' : r >= 0 ? 'bronze' : null, txt: M.fini >= 0 ? 'EN ' + (M.T - M.fini).toFixed(1) + ' SECONDES' : 'PAS ASSEZ VITE…' };
    }
  });

  /* 🧺 ATTRAPE : le panier va et vient tout seul, touche pour changer de sens */
  PB.mjAttrape = cfg => {
    const N = cfg.n || 8;
    return {
      titre: cfg.titre, emoji: cfg.emoji, consigne: cfg.consigne || 'TOUCHE POUR CHANGER DE SENS · ATTRAPE TOUT !',
      init(M, P) { M.x = 0.5; M.dir = 1; M.v = (cfg.vitesse || 0.62) * (0.9 + 0.1 * diffN(P)); M.chute = (cfg.chute || 1.9) * (1.1 - 0.1 * diffN(P)); M.n = 0; M.ok = 0; this.objet(M); },
      objet(M) { M.o = { x: 0.08 + Math.random() * 0.84, y: 0, sorte: M.n }; M.te = 0; M.etat = 'tombe'; },
      maj(M, P, dt, tap) {
        M.te += dt;
        if (tap) { M.dir = -M.dir; PB.audio.jouer('blip'); }
        M.x += M.dir * M.v * dt; if (M.x < 0.05) { M.x = 0.05; M.dir = 1; } if (M.x > 0.95) { M.x = 0.95; M.dir = -1; }
        if (M.etat === 'tombe') {
          M.o.y += dt / M.chute;
          if (M.o.y >= 1) { M.res = Math.abs(M.x - M.o.x) < 0.11; if (M.res) M.ok++; M.etat = 'res'; M.te = 0; PB.audio.jouer(M.res ? 'tic' : 'faux'); }
        } else if (M.te > 0.45) { M.n++; if (M.n >= N) return true; this.objet(M); }
        return M.t > 90;
      },
      dessin(c, M, P, b) {
        const D = PB.decors;
        cfg.dessin(c, M, P, b, X01(b), D, D.R.bind(D));
        D.texte(M.ok + ' / ' + N, b.x + b.w - 18, b.y + 8, 5, '#1d2433');
      },
      note(M) { return { medaille: medailleSelon(M.ok, N - 1, N - 3, Math.ceil(N / 2)), txt: M.ok + ' / ' + N + ' ' + (cfg.unite || 'ATTRAPES') }; }
    };
  };

  /* 🧱 EMPILE : le bloc va et vient, touche pour le poser bien droit sur la pile */
  PB.mjEmpile = cfg => {
    const N = cfg.n || 8;
    return {
      titre: cfg.titre, emoji: cfg.emoji, consigne: cfg.consigne || 'TOUCHE POUR POSER · BIEN AU-DESSUS !',
      init(M, P) { M.pile = [{ c: 0.5, w: 0.6 }]; M.w = 0.6; M.ph = 0; M.v = (cfg.vitesse || 0.5) * (0.85 + 0.15 * diffN(P)); M.etat = 'bouge'; M.te = 0; M.cx = 0.3; },
      maj(M, P, dt, tap) {
        M.te += dt;
        if (M.etat === 'bouge') {
          M.ph += M.v * (1 + 0.07 * M.pile.length) * dt; M.cx = M.w / 2 + triangle(M.ph) * (1 - M.w);
          if (tap || M.te > 8) {
            const top = M.pile[M.pile.length - 1], lo = Math.max(M.cx - M.w / 2, top.c - top.w / 2), hi = Math.min(M.cx + M.w / 2, top.c + top.w / 2);
            M.te = 0;
            if (hi - lo <= 0.02) { M.etat = 'rate'; PB.audio.jouer('faux'); }
            else {
              if (Math.abs(M.cx - top.c) < 0.03) { M.pile.push({ c: top.c, w: top.w, parfait: true }); PB.audio.jouer('blip'); }
              else { M.w = hi - lo; M.pile.push({ c: (lo + hi) / 2, w: M.w }); PB.audio.jouer('tic'); }
              if (M.pile.length - 1 >= N) { M.etat = 'fini'; PB.audio.jouer('foule'); }
            }
          }
        } else if (M.te > 1.2) return true;
        return M.t > 90;
      },
      dessin(c, M, P, b) {
        const D = PB.decors, R = D.R.bind(D), X = X01(b), hh = 8, bas = b.y + b.h - 6, larg = b.w - 28;
        if (cfg.fond) cfg.fond(c, b, D, R);
        M.pile.forEach((k, i) => cfg.couche(c, X(k.c - k.w / 2), bas - (i + 1) * hh, larg * k.w, hh, i, R, D));
        if (M.etat === 'bouge') cfg.couche(c, X(M.cx - M.w / 2), bas - (M.pile.length + 1) * hh - 4, larg * M.w, hh, M.pile.length, R, D);
        if (M.etat === 'fini' && cfg.sommet) { const k = M.pile[M.pile.length - 1]; cfg.sommet(c, X(k.c), bas - M.pile.length * hh, R, D); }
        D.texte((M.pile.length - 1) + ' / ' + N, b.x + b.w - 18, b.y + 8, 5, '#1d2433');
        if (M.etat === 'rate') D.texte('OUPS ! TOMBE !', b.x + b.w / 2, b.y + 20, 7, '#e8232b');
        if (M.etat === 'fini') D.texte(cfg.bravo || 'BRAVO !', b.x + b.w / 2, b.y + 20, 8, '#2fae5a');
      },
      note(M) {
        const n = M.pile.length - 1;
        return { medaille: n >= N && M.w >= 0.25 ? 'or' : n >= N ? 'argent' : n >= Math.ceil(N / 2) ? 'bronze' : null, txt: n + ' / ' + N + ' ' + (cfg.unite || 'ETAGES') };
      }
    };
  };

  /* =========================================================
     11. LES MOULES À MINI-JEUX ✏️ : un mini-jeu en quelques lignes
     On choisit un moule, des couleurs et des emojis :
       PB.jeuAttrape({ titre, emoji, unite, ciel, sol, panier: '🧺', objets: ['🥚'] })
       PB.jeuViser({ titre, emoji, consigne, unite, ciel, sol, cible: '🎯', curseur: '🏹' })
       PB.jeuTapeVite({ titre, emoji, consigne, ciel, sol, mode: 'course' | 'monte' | 'grandit', perso: '🐆', but: '🏁' })
       PB.jeuEmpile({ titre, emoji, unite, ciel, sol, couleurs: ['#…'], sommet: '🍒' })
     ========================================================= */
  PB.emo = (c, e, x, y, s) => {
    c.save(); c.font = Math.round(s) + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(e, x, y); c.restore();
  };
  const fond = (c, b, cfg) => { PB.px(c, b.x, b.y, b.w, b.h, cfg.ciel || '#c9e8ff'); PB.px(c, b.x, b.y + b.h - 10, b.w, 10, cfg.sol || '#7cc46a'); };

  PB.jeuAttrape = cfg => PB.mjAttrape(Object.assign({}, cfg, {
    dessin(c, M, P, b, X, D) {
      fond(c, b, cfg);
      const o = cfg.objets || ['⭐'];
      if (M.etat === 'tombe') PB.emo(c, o[M.o.sorte % o.length], X(M.o.x), b.y + 14 + M.o.y * (b.h - 38), 15);
      PB.emo(c, cfg.panier || '🧺', X(M.x), b.y + b.h - 20, 20);
      if (M.etat === 'res') D.texte(M.res ? (cfg.bravo || 'ATTRAPE !') : (cfg.rate || 'RATE !'), b.x + b.w / 2, b.y + 30, 8, M.res ? '#2fae5a' : '#e8232b');
    }
  }));
  PB.jeuViser = cfg => PB.mjTiming(Object.assign({}, cfg, {
    dessin(c, M, P, b, X, D, Rr) {
      fond(c, b, cfg);
      const cy = b.y + 34, by = b.y + b.h - 28;
      PB.emo(c, cfg.cible || '🎯', X(M.z), cy, 20);
      if (M.etat === 'res') {                                          /* le curseur file vers la cible */
        const k = Math.min(1, M.te * 4), y = by + (cy - by) * k;
        PB.emo(c, cfg.curseur || '🏹', X(M.u), y, 16);
        if (M.res && k >= 1) PB.emo(c, cfg.ok || '✨', X(M.z) + 10, cy - 10, 12);
      } else PB.emo(c, cfg.curseur || '🏹', X(M.u), by, 16);
      PB.barreTiming(M, b, X, Rr);
    }
  }));
  PB.jeuTapeVite = cfg => PB.mjTapeVite(Object.assign({}, cfg, {
    dessin(c, M, P, b, X) {
      fond(c, b, cfg);
      const p = M.p, saut = M.cd <= 0 && M.fini === null ? Math.abs(Math.sin(P.t * 14)) * 2 : 0;
      if (cfg.mode === 'monte') {
        const x = b.x + b.w / 2, haut = b.y + 22, bas = b.y + b.h - 22;
        if (cfg.but) PB.emo(c, cfg.but, x + 34, haut, 16);
        PB.emo(c, cfg.perso || '🚀', x, bas - p * (bas - haut) - saut, 20);
      } else if (cfg.mode === 'grandit') {
        PB.emo(c, cfg.perso || '🎈', b.x + b.w / 2, b.y + b.h / 2 + 6 - saut, 12 + p * 44);
      } else {
        const y = b.y + b.h - 22;
        if (cfg.but) PB.emo(c, cfg.but, X(0.95), y, 18);
        PB.emo(c, cfg.perso || '🏃', X(0.04 + p * 0.82), y - saut, 20);
      }
    }
  }));
  PB.jeuEmpile = cfg => PB.mjEmpile(Object.assign({}, cfg, {
    fond: (c, b) => fond(c, b, cfg),
    couche(c, x, y, w, h, i) {
      const cols = cfg.couleurs || ['#e8232b', '#2f6fd8', '#ffd23f', '#2fae5a'];
      PB.px(c, x, y, w, h, cols[i % cols.length]); PB.px(c, x, y, w, 1, 'rgba(255,255,255,0.6)'); PB.px(c, x, y + h - 1, w, 1, 'rgba(0,0,0,0.2)');
    },
    sommet: (c, x, y) => PB.emo(c, cfg.sommet || '⭐', x, y - 8, 14)
  }));
})();

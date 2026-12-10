/* =========================================================
   DÉCORS : rue de Lille, route, et Little Cabana.
   Tout est dessiné par le code (aucune photo n'est utilisée).
   ========================================================= */
window.PB = window.PB || {};

PB.decors = {
  c: null,
  R(x, y, w, h, col) { this.c.fillStyle = col; this.c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); },
  texte(t, x, y, taille, col, align) {
    const c = this.c;
    c.font = taille + 'px "Press Start 2P", monospace';
    c.textAlign = align || 'center'; c.textBaseline = 'middle';
    c.fillStyle = col; c.fillText(t, Math.round(x), Math.round(y));
  },

  /* Inscription FACTICE : des petites lettres en pixels qui ressemblent à de
     l'écriture mais ne veulent rien dire (pas de vrais noms de lieux).
     t sert seulement à choisir la longueur des mots (les espaces restent). */
  factice(t, x, y, taille, col, align) {
    const R = this.R.bind(this), u = Math.max(1, Math.round(taille / 5));
    const larg = t.length * taille, x0 = Math.round(align === 'left' ? x : x - larg / 2), y0 = Math.round(y - taille / 2);
    const hauteur = Math.max(3, Math.round(taille * 0.8));
    for (let i = 0; i < t.length; i++) {
      if (t[i] === ' ' || t[i] === '·') continue;
      const lx = x0 + Math.round(i * taille), lw = Math.max(2, Math.round(taille * 0.7));
      let h = (t.charCodeAt(i) * 37 + i * 101 + t.length * 13) % 997;
      R(lx, y0, u, hauteur, col);                                 /* le trait de gauche, toujours */
      if (h & 1) R(lx + lw - u, y0, u, hauteur, col);              /* trait de droite */
      if (h & 2) R(lx, y0, lw, u, col);                            /* barre du haut */
      if (h & 4) R(lx, y0 + Math.round(hauteur / 2) - u + 1, lw, u, col);   /* barre du milieu */
      if (h & 8 || !(h & 3)) R(lx, y0 + hauteur - u, lw, u, col);  /* barre du bas */
    }
  },

  /* Ciel : du jour (prog 0) au soir (prog 1) */
  ciel(c, W, H, prog) {
    this.c = c;
    const g = c.createLinearGradient(0, 0, 0, H);
    const m = (a, b) => Math.round(a + (b - a) * prog);
    g.addColorStop(0, `rgb(${m(110, 120)},${m(185, 110)},${m(240, 190)})`);
    g.addColorStop(1, `rgb(${m(200, 255)},${m(232, 170)},${m(250, 140)})`);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  },

  nuages(c, W, decal, y0) {
    this.c = c;
    for (let i = 0; i < 6; i++) {
      const x = ((i * 97 - decal) % (W + 80) + W + 80) % (W + 80) - 40;
      const y = y0 + (i * 37) % 40;
      this.R(x, y, 26, 6, '#ffffff'); this.R(x + 5, y - 4, 14, 5, '#ffffff'); this.R(x + 2, y + 5, 22, 2, '#e6f0fb');
    }
  },

  /* Une maison de Lille en briques rouges */
  maison(x, base, w, h, brique, porte) {
    const R = this.R.bind(this);
    R(x - 2, base - h - 7, w + 4, 7, '#3d4250');
    R(x, base - h - 9, w, 2, '#4b5162');
    R(x, base - h, w, h, brique);
    for (let y = base - h + 3; y < base; y += 4) R(x, y, w, 1, 'rgba(60,20,10,0.25)');
    R(x, base - h, w, 2, '#e9e1d2');
    const cols = Math.max(1, Math.floor((w - 6) / 14));
    for (let i = 0; i < cols; i++) {
      const wx = x + 5 + i * 14;
      for (const wy of [base - h + 8, base - h + 30]) {
        if (wy + 14 > base - 4) continue;
        if (porte && i === 0 && wy > base - h + 20) continue;
        R(wx - 1, wy - 2, 10, 16, '#efe8da');
        R(wx, wy, 8, 12, '#5b7896'); R(wx + 1, wy + 1, 2, 4, '#9fb9d0');
        R(wx + 3, wy, 1, 12, '#efe8da'); R(wx, wy + 5, 8, 1, '#efe8da');
      }
    }
    if (porte) {
      R(x + 4, base - 22, 12, 22, '#efe8da');
      R(x + 5, base - 20, 10, 20, porte);
      R(x + 13, base - 11, 1, 2, '#e8c34a');
    }
  },

  /* La rue de l'intro (et le fond de la route) */
  rue(c, W, H, decal, avecPorte) {
    this.c = c;
    this.ciel(c, W, H, 0);
    this.nuages(c, W, decal * 0.2, 14);
    const briques = ['#a84b2f', '#b5573a', '#9c4429', '#b04e33'];
    const larg = [52, 44, 60, 48];
    let x = -((decal * 0.6) % 204);
    for (let i = 0; x < W + 60; i++) {
      const w = larg[i % 4];
      const porteIci = avecPorte && i === 1 ? '#2c4a3a' : (i % 2 ? '#5a2e22' : '#30455c');
      this.maison(x, 140, w, 70 + (i % 3) * 10, briques[i % 4], porteIci);
      x += w + 2;
    }
    this.R(0, 140, W, 10, '#c9c4bb');
    for (let xx = -((decal * 0.6) % 12); xx < W; xx += 12) this.R(xx, 140, 1, 10, '#b3aea4');
    this.R(0, 150, W, 2, '#8c8a85');
    this.R(0, 152, W, 28, '#4a4c52');
    for (let xx = -(decal % 40); xx < W; xx += 40) this.R(xx, 166, 18, 2, '#e8e2c8');
  },

  /* ================= LITTLE CABANA ================= */
  couleursRuban: ['#ffb3c7', '#b8e3ff', '#fff1a8', '#c9f2c7', '#e2c6ff', '#ffd3a8'],

  niveau(c, camX, W, H, t, niv, prog) {
    this.c = c;
    const R = this.R.bind(this);
    const SOL = PB.CONFIG.SOL;
    const vx = (wx) => wx - camX;            // monde -> écran
    const ENTREE = 700;
    /* Dehors : ciel, sol et façade */
    if (camX < ENTREE && niv.dehors) {           /* dehors dessiné par l'étape (neige, nuit…) */
      this[niv.dehors](c, camX, W, H, t, Math.min(W, vx(ENTREE)));
      this[niv.facade](vx(360), SOL, t);
    } else if (camX < ENTREE) {
      this.ciel(c, W, H, prog);
      this.nuages(c, W, camX * 0.3, 10);
      for (let i = 0; i < 12; i++) {
        const x = i * 60 - (camX * 0.5) % 60;
        R(x, 118, 20, 32, '#6fae6a'); R(x + 4, 112, 12, 6, '#7dbd77');
      }
      this[niv.facade](vx(360), SOL, t);
      const fin = Math.min(W, vx(ENTREE));
      if (niv.solDehors === 'grille') {
        R(0, SOL, fin, H - SOL, '#a7acb3');
        for (let x = -(camX % 4); x < fin; x += 4) R(x, SOL, 1, H - SOL, '#8f949b');
        for (let y = SOL + 3; y < H; y += 4) R(0, y, fin, 1, '#8f949b');
        R(0, SOL - 12, fin, 2, '#6b7078');
        for (let x = -(camX % 30); x < fin; x += 30) R(x, SOL - 12, 2, 12, '#6b7078');
      } else if (niv.solDehors === 'paves') {
        R(0, SOL, fin, H - SOL, '#b8a48c');
        for (let x = -(camX % 12); x < fin; x += 12) {
          for (let k = 0; k < 5; k++) { R(x + (k % 2) * 6, SOL + 2 + k * 6, 6, 2, '#a08b72'); R(x + 6 - (k % 2) * 6, SOL + 4 + k * 6, 2, 4, '#a08b72'); }
        }
      } else {
        R(0, SOL, fin, H - SOL, '#7b7d84');
        for (let x = -(camX % 8); x < fin; x += 8) {
          R(x, SOL + 4, 4, 2, '#8a8c93'); R(x + 4, SOL + 10, 4, 2, '#8a8c93'); R(x, SOL + 16, 4, 2, '#8a8c93');
        }
      }
      R(0, SOL, fin, 2, '#a9abb2');
    }
    /* Dedans */
    const debut = Math.max(0, vx(ENTREE));
    if (debut < W) {
      for (const z of niv.zones) {
        if (z.id === 'dehors') continue;
        const a = Math.max(debut, vx(z.de)), b = Math.min(W, vx(z.a));
        if (b <= a) continue;
        R(a, 0, b - a, SOL, z.fond);
        if (z.motif === 'etoiles') {
          for (let x = Math.floor((camX + a) / 11) * 11; x < camX + b; x += 11) {
            const y = (x * 37) % 115 + 6;
            if (Math.sin(t * 3 + x) > -0.6) R(x - camX, y, 1, 1, (x % 3) ? '#ffffff' : '#ffe27a');
          }
        } else if (z.motif === 'neon') {
          for (let x = Math.floor((camX + a) / 17) * 17; x < camX + b; x += 17) {
            const y = (x * 29) % 110 + 8, r = 1 + (x % 3);
            if (Math.sin(t * 2 + x) > -0.4) { this.c.fillStyle = (x % 2) ? '#7dff6a' : '#ff5ab4'; this.c.beginPath(); this.c.arc(x - camX, y, r, 0, Math.PI * 2); this.c.fill(); }
          }
        } else if (z.motif === 'vitres') {
          for (let x = Math.floor((camX + a) / 30) * 30; x < camX + b; x += 30) R(x - camX, 0, 2, SOL - 26, '#9aa8b4');
          for (let y = 20; y < SOL - 26; y += 28) R(a, y, b - a, 2, '#9aa8b4');
        } else if (z.motif === 'neige') {
          for (let k = 0; k < 40; k++) {
            const fx = ((k * 53 + t * 8 * (1 + k % 3)) % (b - a + 40)) + a - 20, fy = (k * 31 + t * (14 + k % 5 * 4)) % (SOL - 10);
            R(fx + Math.sin(t + k) * 3, fy, k % 3 ? 1 : 2, k % 3 ? 1 : 2, '#ffffff');
          }
        } else if (z.motif === 'lattes') {
          for (let x = Math.floor((camX + a) / 5) * 5; x < camX + b; x += 5) R(x - camX, 0, 1, SOL - 26, 'rgba(120,80,40,0.25)');
        } else if (this['motif_' + z.motif]) {          /* motifs ajoutés par les étapes suivantes */
          this['motif_' + z.motif](c, a, b, camX, t);
        } else if (z.motif === 'hangar') {
          this.hangar(c, a, b, camX, t);
        } else if (z.motif === 'parc') {
          this.parc(c, a, b, camX, t);
        } else if (z.motif === 'pierre') {
          for (let y = 0; y < SOL - 26; y += 8) {
            R(a, y, b - a, 1, 'rgba(40,36,50,0.35)');
            for (let x = Math.floor((camX + a) / 16) * 16 + ((y / 8) % 2) * 8; x < camX + b; x += 16) R(x - camX, y, 1, 8, 'rgba(40,36,50,0.35)');
          }
        }
        R(a, SOL - 26, b - a, 26, z.bas);
        this.sol(z, a, b, camX, H, t);
        const pf = z.plafond === undefined ? niv.plafond : z.plafond;
        if (pf) this.plafond(pf, a, b, camX, t);
      }
      this.fondus(c, niv, camX, W, H);
      if (vx(ENTREE) > -20 && !niv.sansMur) R(vx(ENTREE), 0, 4, SOL, '#bfc3cc');
    }
    /* décors devant le mur */
    for (const d of niv.decors) {
      const sx = vx(d.x);
      if (sx < -160 || sx > W + 160) continue;
      this[d.type](sx, SOL, t);
    }
  },

  /* Fondu doux entre deux décors (au lieu d'un changement d'un coup).
     LARGEUR = longueur du fondu de chaque côté, en pixels du jeu ✏️ */
  LARGEUR_FONDU: 80,
  couleurSol(z) {
    if (z.sol === 'balles') return z.balles ? '#e8b64a' : '#48c9c4';
    if (z.sol === 'moquette') return z.moquette;
    return { gazon: '#6cbf5a', garage: '#8b9099', rose: '#f3c9cf', damier: '#efe9d2', carreaux: '#ffcccc', dalles: '#c9cdd2',
      liege: '#d9a066', neige: '#f2f6fb', pierre: '#5d5866', metal: '#3a4270', magie: '#2b1f4f', bitume: '#5b5f68', gravier: '#a39a8e' }[z.sol] || '#e8c9a0';
  },
  rgba(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
  },
  fondus(c, niv, camX, W, H) {
    const SOL = PB.CONFIG.SOL, L = this.LARGEUR_FONDU, Z = niv.zones;
    for (let i = 1; i < Z.length - 1; i++) {
      const A = Z[i], B = Z[i + 1], x = A.a - camX;
      if (x < -L || x > W + L) continue;
      const couches = [[0, SOL - 26, A.fond, B.fond], [SOL - 26, 26, A.bas, B.bas], [SOL, H - SOL, this.couleurSol(A), this.couleurSol(B)]];
      for (const [y, h, ca, cb] of couches) {
        /* à gauche : on mélange peu à peu la couleur suivante ; à droite : la couleur d'avant s'efface */
        let g = c.createLinearGradient(x - L, 0, x, 0);
        g.addColorStop(0, this.rgba(cb, 0)); g.addColorStop(1, this.rgba(cb, 0.5));
        c.fillStyle = g; c.fillRect(x - L, y, L, h);
        g = c.createLinearGradient(x, 0, x + L, 0);
        g.addColorStop(0, this.rgba(ca, 0.5)); g.addColorStop(1, this.rgba(ca, 0));
        c.fillStyle = g; c.fillRect(x, y, L, h);
      }
    }
  },

  sol(z, a, b, camX, H, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    if (z.sol === 'balles') {
      R(a, SOL, b - a, H - SOL, z.balles ? '#e8b64a' : '#48c9c4');
      const cols = z.balles || ['#ff6b8b', '#ffd23f', '#5aa9ff', '#ffffff', '#9b6bff'];
      for (let x = Math.floor((camX + a) / 7) * 7; x < camX + b; x += 7) {
        for (let k = 0; k < 4; k++) R(x - camX + (k % 2) * 3, SOL + 4 + k * 6, 3, 3, cols[(Math.floor(x / 7) + k) % cols.length]);
      }
      const arc = ['#ff6b6b', '#ffb347', '#ffe66d', '#7bd389', '#5aa9ff', '#b388ff'];
      for (let k = 0; k < 6; k++) R(a, SOL + k, b - a, 1, z.balles ? (k % 2 ? '#ffffff' : '#f5c542') : arc[k]);
    } else if (z.sol === 'moquette') {
      R(a, SOL, b - a, H - SOL, z.moquette);
      for (let x = Math.floor((camX + a) / 4) * 4; x < camX + b; x += 4) R(x - camX, SOL + (x * 11) % 28, 1, 1, 'rgba(255,255,255,0.08)');
    } else if (z.sol === 'gazon') {
      R(a, SOL, b - a, H - SOL, '#6cbf5a');
      for (let x = Math.floor((camX + a) / 3) * 3; x < camX + b; x += 3) R(x - camX, SOL + (x * 7) % 26, 1, 2, '#5aa94a');
      R(a, SOL, b - a, 2, '#86d672');
    } else if (z.sol === 'garage') {
      R(a, SOL, b - a, H - SOL, '#8b9099');
      for (let x = Math.floor((camX + a) / 40) * 40; x < camX + b; x += 40) { R(x - camX, SOL + 12, 20, 3, ['#ff6b6b', '#ffd23f', '#5aa9ff', '#7bd389'][(x / 40) % 4 | 0]); }
      R(a, SOL, b - a, 2, '#a9adb5');
    } else if (z.sol === 'rose') {
      R(a, SOL, b - a, H - SOL, '#f3c9cf'); R(a, SOL + 8, b - a, 2, '#e8606b'); R(a, SOL + 22, b - a, 2, '#e8606b');
    } else if (z.sol === 'damier' || z.sol === 'carreaux') {
      const c1 = z.sol === 'damier' ? '#e9e4cf' : '#ffffff', c2 = z.sol === 'damier' ? '#f6f0d6' : '#ff9a9a';
      for (let x = Math.floor((camX + a) / 10) * 10; x < camX + b; x += 10) for (let k = 0; k < 3; k++) R(x - camX, SOL + k * 10, 10, 10, ((x / 10) + k) % 2 ? c1 : c2);
    } else if (z.sol === 'dalles') {
      R(a, SOL, b - a, H - SOL, '#c9cdd2');
      for (let x = Math.floor((camX + a) / 20) * 20; x < camX + b; x += 20) R(x - camX, SOL, 1, H - SOL, '#b3b8be');
      R(a, SOL + 14, b - a, 1, '#b3b8be');
    } else if (z.sol === 'liege') {
      R(a, SOL, b - a, H - SOL, '#d9a066');
      for (let x = Math.floor((camX + a) / 5) * 5; x < camX + b; x += 5) R(x - camX, SOL + (x * 13) % 28, 1, 1, '#b97f45');
      R(a, SOL + 6, b - a, 4, '#e8742c');
    } else if (z.sol === 'neige') {
      R(a, SOL, b - a, H - SOL, '#f2f6fb'); R(a, SOL, b - a, 2, '#ffffff');
      for (let x = Math.floor((camX + a) / 12) * 12; x < camX + b; x += 12) R(x - camX, SOL + 6 + (x * 5) % 18, 4, 1, '#d6e2ef');
    } else if (z.sol === 'pierre') {
      R(a, SOL, b - a, H - SOL, '#5d5866');
      for (let x = Math.floor((camX + a) / 14) * 14; x < camX + b; x += 14) { R(x - camX, SOL, 1, H - SOL, '#4a4653'); R(x - camX + 7, SOL + 10, 1, H - SOL, '#4a4653'); }
      R(a, SOL + 10, b - a, 1, '#4a4653'); R(a, SOL, b - a, 2, '#77727f');
    } else if (z.sol === 'metal') {
      R(a, SOL, b - a, H - SOL, '#3a4270');
      for (let x = Math.floor((camX + a) / 20) * 20; x < camX + b; x += 20) { R(x - camX, SOL, 1, H - SOL, '#2b3158'); R(x - camX + 3, SOL + 4, 1, 1, '#8b93c8'); }
      R(a, SOL, b - a, 2, Math.sin(t * 4) > 0 ? '#6bf0ff' : '#4fc3d9');
    } else if (z.sol === 'bitume') {                          /* allées du parc */
      R(a, SOL, b - a, H - SOL, '#5b5f68');
      for (let x = Math.floor((camX + a) / 5) * 5; x < camX + b; x += 5) R(x - camX, SOL + 3 + (x * 13) % 24, 1, 1, '#6c707a');
      R(a, SOL, b - a, 2, '#8a8f99');
    } else if (z.sol === 'gravier') {
      R(a, SOL, b - a, H - SOL, '#a39a8e');
      for (let x = Math.floor((camX + a) / 3) * 3; x < camX + b; x += 3) R(x - camX, SOL + 2 + (x * 7) % 26, 1, 1, (x % 2) ? '#8a8174' : '#c2b9ad');
      R(a, SOL, b - a, 2, '#bdb3a6');
    } else if (z.sol === 'magie') {
      R(a, SOL, b - a, H - SOL, '#2b1f4f');
      for (let x = Math.floor((camX + a) / 9) * 9; x < camX + b; x += 9) if (Math.sin(t * 2 + x) > 0.5) R(x - camX, SOL + 4 + (x * 7) % 20, 1, 1, '#ffe27a');
      R(a, SOL, b - a, 2, '#7a5cc9');
    } else {
      R(a, SOL, b - a, H - SOL, '#e8c9a0');
      for (let x = Math.floor((camX + a) / 24) * 24; x < camX + b; x += 24) R(x - camX, SOL, 1, H - SOL, '#d4b086');
      R(a, SOL + 12, b - a, 1, '#d4b086');
      R(a, SOL, b - a, 2, '#f3dcbc');
      if (z.sol === 'nuages') {
        for (let x = Math.floor((camX + a) / 50) * 50; x < camX + b; x += 50) {
          R(x - camX + 6, SOL + 4, 16, 4, '#ffffff'); R(x - camX + 10, SOL + 2, 8, 2, '#ffffff');
        }
      }
    }
  },

  plafond(type, a, b, camX, t) {
    const R = this.R.bind(this);
    if (type === 'rubans') {
      R(a, 0, b - a, 4, '#e86aa6');
      R(a, 14, b - a, 2, '#e86aa6');
      for (let x = Math.floor((camX + a) / 16) * 16; x < camX + b; x += 16) {
        for (let k = 0; k < 10; k++) { const sx = x - camX + k * 1.6; if (sx >= a && sx < b) R(sx, 4 + k, 2, 1, '#e86aa6'); }
      }
      for (let x = Math.ceil((camX + a) / 22) * 22; x < camX + b; x += 22) {
        const i = Math.floor(x / 22), long = 18 + (i * 7) % 22, col = this.couleursRuban[i % 6];
        for (let s = 0; s < long; s += 2) R(x - camX + Math.sin(t * 2 + i + s * 0.12) * s * 0.12, 16 + s, 3, 2, col);
      }
    } else if (type === 'guirlandes') {
      R(a, 0, b - a, 3, '#5b3a22');
      for (let x = Math.ceil((camX + a) / 6) * 6; x < camX + b; x += 6) {
        const p = ((x % 90) + 90) % 90 / 90;
        const y = 4 + Math.sin(Math.PI * p) * 12;
        if (x % 12 === 0) { R(x - camX, y, 5, 2, '#f08a3c'); R(x - camX + 1, y + 2, 3, 2, '#f08a3c'); R(x - camX + 2, y + 4, 1, 1, '#f08a3c'); }
        const y2 = 18 + Math.sin(Math.PI * (((x + 45) % 90) / 90)) * 10;
        R(x - camX, y2, 1, 1, Math.sin(t * 5 + x) > 0 ? '#fff3a0' : '#ffcf4a');
      }
    } else if (type === 'poutresRouges') {
      R(a, 0, b - a, 3, '#c23b2e'); R(a, 16, b - a, 2, '#c23b2e');
      for (let x = Math.floor((camX + a) / 18) * 18; x < camX + b; x += 18) {
        for (let k = 0; k < 13; k++) { const sx = x - camX + k * 1.4; if (sx >= a && sx < b) R(sx, 3 + k, 2, 1, '#c23b2e'); }
      }
      R(a, 6, b - a, 4, '#c9ced6');
    } else if (type === 'lanternes') {
      R(a, 0, b - a, 3, '#c23b2e');
      for (let x = Math.ceil((camX + a) / 40) * 40; x < camX + b; x += 40) {
        const i = x / 40, ly = 22 + (i % 3) * 8, col = ['#ff9a3c', '#f5b0d0', '#ffc56b'][i % 3];
        R(x - camX, 0, 1, ly - 8, '#888'); this.c.fillStyle = col; this.c.beginPath(); this.c.arc(x - camX, ly, 8, 0, Math.PI * 2); this.c.fill();
        R(x - camX - 8, ly, 16, 1, 'rgba(0,0,0,0.15)');
      }
    } else if (type === 'lattes') {
      R(a, 0, b - a, 8, '#c79a62');
      R(a, 8, b - a, 2, '#a87c47');
      for (let x = Math.ceil((camX + a) / 30) * 30; x < camX + b; x += 30) R(x - camX, 0, 3, 14, '#a87c47');
    }
  },

  /* Façade du magasin (inspirée de la photo, couleurs simplifiées) */
  facadeCabana(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 112, 340, 112, '#9ea3ab');
    for (let k = 0; k < 340; k += 6) R(x + k, sol - 112, 1, 112, '#8b9099');
    R(x, sol - 114, 340, 3, '#6d727b');
    /* arcs-en-ciel */
    const arc = ['#ff6b6b', '#ffb347', '#ffe66d', '#7bd389', '#5aa9ff', '#b388ff'];
    for (const ax of [x + 40, x + 290]) {
      for (let k = 0; k < 6; k++) {
        this.c.strokeStyle = arc[k]; this.c.lineWidth = 3;
        this.c.beginPath(); this.c.arc(ax, sol - 40, 30 - k * 3, Math.PI, 0); this.c.stroke();
      }
    }
    /* nuage enseigne */
    const nx = x + 165;
    R(nx - 62, sol - 100, 124, 34, '#ffffff');
    R(nx - 52, sol - 108, 50, 10, '#ffffff'); R(nx + 4, sol - 106, 44, 8, '#ffffff');
    R(nx - 68, sol - 92, 8, 20, '#ffffff'); R(nx + 60, sol - 92, 8, 20, '#ffffff');
    this.texte('Little', nx, sol - 94, 8, '#ff5fa2');
    this.texte('CABANA', nx, sol - 79, 10, '#ff3d8b');
    this.texte('Rêve ta ville en couleurs !', nx, sol - 58, 5, '#ffffff');
    /* fenêtres à confettis */
    const conf = ['#ff6b8b', '#ffd23f', '#5aa9ff', '#7bd389'];
    for (const fx of [x + 100, x + 200]) {
      R(fx, sol - 46, 40, 26, '#cfe6f2');
      for (let k = 0; k < 14; k++) R(fx + 3 + (k * 13) % 34, sol - 43 + (k * 7) % 20, 2, 2, conf[k % 4]);
      R(fx - 1, sol - 47, 42, 1, '#ffffff');
    }
    /* portes vitrées */
    R(x + 290, sol - 34, 40, 34, '#2c3340');
    R(x + 292, sol - 32, 17, 32, '#9fd3ea'); R(x + 311, sol - 32, 17, 32, '#9fd3ea');
    R(x + 294, sol - 30, 3, 20, '#d9f0f9');
  },

  /* Arche fleurie arc-en-ciel avec deux totems tiki */
  arcAloha(x, sol, t) {
    const c = this.c, R = this.R.bind(this);
    const arc = ['#ff6b6b', '#ffb347', '#ffe66d', '#7bd389', '#5aa9ff', '#b388ff'];
    for (let k = 0; k < 6; k++) {
      c.strokeStyle = arc[k]; c.lineWidth = 4;
      c.beginPath(); c.arc(x + 50, sol - 10, 56 - k * 4, Math.PI, 0); c.stroke();
    }
    const fleurs = ['#ff5fa2', '#ffffff', '#ffd23f'];
    for (let k = 0; k < 14; k++) {
      const a = Math.PI + (k / 13) * Math.PI;
      R(x + 50 + Math.cos(a) * 58 - 2, sol - 10 + Math.sin(a) * 58 - 2, 4, 4, fleurs[k % 3]);
    }
    for (const tx of [x - 14, x + 104]) {
      R(tx, sol - 36, 12, 36, '#8a5a32');
      R(tx + 2, sol - 32, 3, 3, '#ffe66d'); R(tx + 7, sol - 32, 3, 3, '#ffe66d');
      R(tx + 3, sol - 25, 6, 3, '#4a2c16');
      R(tx, sol - 16, 12, 2, '#5aa9ff'); R(tx, sol - 10, 12, 2, '#ff6b6b');
      R(tx - 2, sol - 40, 16, 4, '#7bd389');
    }
    this.texte('ALOHA !', x + 50, sol - 76, 8, '#ff5fa2');
  },

  parasol(x, sol, t) {
    const c = this.c;
    this.R(x, sol - 44, 2, 44, '#8a5a32');
    c.fillStyle = '#e3c26b'; c.beginPath(); c.moveTo(x - 26, sol - 36); c.lineTo(x + 1, sol - 52); c.lineTo(x + 28, sol - 36); c.closePath(); c.fill();
    for (let k = -24; k < 26; k += 4) this.R(x + k, sol - 37 + Math.abs(k) * 0, 1, 4, '#c9a24c');
  },

  /* Grand panneau peint "plage" (sans les mascottes) */
  panneauSurf(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 96, 110, 66, '#ffffff');
    R(x + 4, sol - 92, 102, 30, '#7fd3f7');
    R(x + 4, sol - 62, 102, 14, '#2fa6d8');
    for (let k = 0; k < 102; k += 10) R(x + 4 + k + Math.sin(t * 2 + k) * 2, sol - 64, 6, 2, '#ffffff');
    R(x + 4, sol - 48, 102, 14, '#f6dd9b');
    R(x + 80, sol - 88, 10, 10, '#ffd23f');
    this.texte('SURFE TA', x + 40, sol - 84, 6, '#ffffff');
    this.texte('JOURNÉE', x + 40, sol - 74, 6, '#ffffff');
  },

  /* Arche du primeur : auvent rayé */
  arcPrimeur(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 80, 4, 80, '#ffffff'); R(x + 116, sol - 80, 4, 80, '#ffffff');
    for (let k = 0; k < 120; k += 10) {
      R(x + k, sol - 92, 10, 14, (k / 10) % 2 ? '#ffffff' : '#7bd389');
      this.c.fillStyle = (k / 10) % 2 ? '#ffffff' : '#7bd389';
      this.c.beginPath(); this.c.arc(x + k + 5, sol - 78, 5, 0, Math.PI); this.c.fill();
    }
    R(x + 10, sol - 108, 100, 16, '#ff8fb1');
    this.texte('LITTLE PRIMEUR', x + 60, sol - 100, 6, '#ffffff');
  },

  /* Petite boulangerie : étagères pastel et cupcakes */
  boulangerie(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 100, 300, 14, '#c9a8ff');
    this.texte('LITTLE BOULANGERIE', x + 150, sol - 93, 7, '#ffffff');
    const cols = ['#ffb3c7', '#e2c6ff', '#fff1a8'];
    for (let i = 0; i < 6; i++) {
      const bx = x + 8 + i * 48;
      R(bx, sol - 80, 40, 6, cols[i % 3]);
      for (let k = 0; k < 4; k++) {
        R(bx + 3 + k * 9, sol - 86, 6, 3, '#ffffff');
        R(bx + 3 + k * 9, sol - 90, 6, 4, ['#ff6b8b', '#ffd23f', '#9b6bff', '#7bd389'][(i + k) % 4]);
      }
    }
  },

  /* Arrivée : arche arc-en-ciel BRAVO */
  arcFin(x, sol, t) {
    const c = this.c;
    const arc = ['#ff6b6b', '#ffb347', '#ffe66d', '#7bd389', '#5aa9ff', '#b388ff'];
    for (let k = 0; k < 6; k++) {
      c.strokeStyle = arc[k]; c.lineWidth = 5;
      c.beginPath(); c.arc(x, sol, 70 - k * 5, Math.PI, 0); c.stroke();
    }
    this.texte('BRAVO !', x, sol - 84, 10, '#ff3d8b');
    const flags = ['#ff6b6b', '#ffd23f', '#5aa9ff', '#7bd389'];
    for (let k = 0; k < 8; k++) this.R(x - 60 + k * 16, sol - 76 + Math.sin(t * 3 + k) * 2, 6, 6, flags[k % 4]);
  },

  /* ================= LE CHAPELIER FOU ================= */
  facadeChapelier(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    /* briques sombres, bardage orange en haut */
    R(x, sol - 110, 340, 110, '#4a4a4f');
    for (let y = sol - 108; y < sol; y += 4) { R(x, y, 340, 1, '#3a3a3f'); for (let k = (y / 4) % 2 ? 0 : 6; k < 340; k += 12) R(x + k, y, 1, 4, '#3a3a3f'); }
    R(x, sol - 110, 340, 22, '#c4602c');
    for (let k = 0; k < 340; k += 40) R(x + k, sol - 110, 1, 22, '#a94f22');
    /* grande vitrine aux rideaux de théâtre blancs */
    const vx = x + 60, vw = 220, vy = sol - 80;
    R(vx - 3, vy - 3, vw + 6, 83, '#3a3d46');
    R(vx, vy, vw, 80, '#5d6b78');
    R(vx + 30, vy + 54, 160, 26, '#a8733a');
    for (let k = 0; k < 4; k++) { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(vx + 28 + k * 55, vy + 2, 28, 0, Math.PI); c.fill(); }
    for (let k = 0; k < vw; k += 6) R(vx + k, vy, 1, 16, '#222');
    c.fillStyle = '#ffffff';
    c.beginPath(); c.moveTo(vx, vy); c.lineTo(vx + 34, vy); c.quadraticCurveTo(vx + 14, vy + 40, vx + 26, vy + 80); c.lineTo(vx, vy + 80); c.fill();
    c.beginPath(); c.moveTo(vx + vw, vy); c.lineTo(vx + vw - 34, vy); c.quadraticCurveTo(vx + vw - 14, vy + 40, vx + vw - 26, vy + 80); c.lineTo(vx + vw, vy + 80); c.fill();
    for (let k = 0; k < 5; k++) { R(vx + 6 + k * 5, vy + 10, 1, 60, '#222'); R(vx + vw - 7 - k * 5, vy + 10, 1, 60, '#222'); }
    R(vx + 16, vy + 50, 10, 3, '#222'); R(vx + vw - 26, vy + 50, 10, 3, '#222');
    R(vx + 72, vy, 2, 80, '#3a3d46'); R(vx + 146, vy, 2, 80, '#3a3d46');
    /* lapin rouge dans la vitrine, dans un cercle */
    c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.beginPath(); c.arc(vx + 110, vy + 36, 18, 0, Math.PI * 2); c.stroke();
    R(vx + 104, vy + 40, 12, 14, '#e8423f'); R(vx + 106, vy + 30, 8, 10, '#e8423f'); R(vx + 106, vy + 20, 3, 10, '#e8423f'); R(vx + 111, vy + 20, 3, 10, '#e8423f');
    R(vx + 102, vy + 54, 16, 4, '#e8423f');
    /* lettres qui dansent */
    const mots = 'LE CHAPELIER FOU';
    for (let i = 0; i < mots.length; i++) this.texte(mots[i], vx + 36 + i * 10, vy + 62 + Math.round(Math.sin(i * 1.3 + t * 2) * 4), 7, '#111');
    /* moulinets et haies */
    for (const mx of [x + 12, x + 316]) {
      R(mx, sol - 18, 1, 18, '#ffffff');
      const cols = ['#ff5a7a', '#ffd23f', '#5aa9ff', '#7bd389'];
      for (let k = 0; k < 4; k++) R(mx + Math.round(Math.cos(t * 4 + k * 1.57) * 3) - 1, sol - 20 + Math.round(Math.sin(t * 4 + k * 1.57) * 3) - 1, 3, 3, cols[k]);
    }
    for (const hx of [x + 20, x + 290]) { R(hx, sol - 10, 26, 10, '#3f8f4a'); R(hx + 2, sol - 12, 22, 2, '#4fa55a'); }
  },

  maisonViolette(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    /* tour de château bleue */
    R(x, sol - 96, 40, 96, '#3d6fd1');
    for (let k = 0; k < 40; k += 10) R(x + k, sol - 102, 6, 6, '#e0a92a');
    R(x + 14, sol - 70, 12, 18, '#1b2a55');
    /* maison violette à toit festonné */
    R(x + 60, sol - 70, 70, 70, '#8c5bd6');
    for (let k = 0; k < 70; k += 10) { c.fillStyle = '#b48cf0'; c.beginPath(); c.arc(x + 65 + k, sol - 70, 5, 0, Math.PI); c.fill(); }
    c.fillStyle = '#ffe27a'; c.beginPath(); c.arc(x + 95, sol - 44, 9, 0, Math.PI * 2); c.fill();
    R(x + 94, sol - 53, 2, 18, '#8c5bd6'); R(x + 86, sol - 45, 18, 2, '#8c5bd6');
    R(x + 85, sol - 22, 20, 22, '#5b3a22');
  },

  boutique(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 74, 90, 74, '#2fa59a');
    for (let k = 0; k < 90; k += 6) R(x + k, sol - 74, 1, 74, '#26877e');
    R(x - 4, sol - 80, 98, 8, '#c98d4e');
    R(x + 10, sol - 56, 30, 22, '#bfe8e3'); R(x + 50, sol - 56, 30, 22, '#bfe8e3');
    for (let k = 0; k < 4; k++) R(x + 14 + k * 7, sol - 46, 4, 6, ['#ff6b8b', '#ffd23f', '#9b6bff', '#f08a3c'][k]);
    /* calèche décor : peluche lapin orange à la fenêtre */
    R(x + 58, sol - 50, 6, 8, '#f08a3c'); R(x + 58, sol - 56, 2, 6, '#f08a3c'); R(x + 62, sol - 56, 2, 6, '#f08a3c');
  },

  toboggan(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x, sol - 90, 8, 90, '#ffffff'); R(x + 30, sol - 90, 8, 90, '#ffffff');
    R(x - 4, sol - 94, 46, 6, '#ffffff');
    c.strokeStyle = '#ffffff'; c.lineWidth = 8;
    c.beginPath(); c.moveTo(x + 40, sol - 88); c.quadraticCurveTo(x + 90, sol - 70, x + 120, sol - 6); c.stroke();
    for (const nx of [x - 60, x + 150]) { R(nx, sol - 120, 40, 10, '#ffffff'); R(nx + 8, sol - 126, 22, 6, '#ffffff'); }
  },

  hublots(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    for (let k = 0; k < 4; k++) {
      const hx = x + 30 + k * 80;
      c.fillStyle = '#9aa3c9'; c.beginPath(); c.arc(hx, sol - 80, 16, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#05081c'; c.beginPath(); c.arc(hx, sol - 80, 12, 0, Math.PI * 2); c.fill();
      R(hx - 5 + Math.round(Math.sin(t + k) * 2), sol - 84, 2, 2, '#ffffff'); R(hx + 4, sol - 76, 1, 1, '#ffe27a');
      if (k === 1) { c.fillStyle = '#f08a3c'; c.beginPath(); c.arc(hx + 3, sol - 79, 4, 0, Math.PI * 2); c.fill(); }
    }
    for (let k = 0; k < 3; k++) {
      const cx = x + 60 + k * 100;
      R(cx, sol - 40, 40, 14, '#4a5490'); R(cx + 4, sol - 37, 32, 6, '#0d1233');
      for (let j = 0; j < 5; j++) R(cx + 6 + j * 6, sol - 35, 3, 2, Math.sin(t * 6 + j + k) > 0 ? '#6bf0ff' : '#ff5a7a');
    }
  },

  etageresPots(x, sol, t) {
    const R = this.R.bind(this);
    for (let k = 0; k < 2; k++) {
      const y = sol - 100 + k * 30;
      R(x, y, 120, 4, '#5b3a22');
      for (let j = 0; j < 7; j++) {
        const col = ['#7bd389', '#b388ff', '#ff6b8b', '#ffd23f'][(j + k) % 4];
        R(x + 6 + j * 16, y - 12, 8, 12, '#d9e6ef'); R(x + 7 + j * 16, y - 8, 6, 7, col); R(x + 8 + j * 16, y - 14, 4, 2, '#8a5a32');
      }
    }
    /* chaudron qui bouillonne au fond */
    const c = this.c;
    c.fillStyle = '#1c1a22'; c.beginPath(); c.arc(x + 80, sol - 14, 14, 0, Math.PI); c.fill();
    R(x + 64, sol - 16, 32, 3, '#2c2a33');
    for (let k = 0; k < 4; k++) R(x + 70 + k * 6, sol - 20 - ((t * 20 + k * 7) % 14), 3, 3, '#7bd389');
  },

  /* Porte à énigme (chapeau haut-de-forme au-dessus) */
  porteEnigme(c, x, sol, ouverte, t) {
    this.c = c;
    const R = this.R.bind(this);
    R(x - 11, sol - 46, 22, 46, '#6b3fa0');
    R(x - 9, sol - 42, 18, 42, ouverte ? '#1a1024' : '#c0392b');
    if (!ouverte) { this.texte('?', x, sol - 22 + Math.round(Math.sin(t * 4)), 10, '#ffd23f'); R(x + 5, sol - 20, 2, 2, '#ffd23f'); }
    R(x - 9, sol - 50, 18, 3, '#141414'); R(x - 6, sol - 64, 12, 14, '#141414'); R(x - 6, sol - 54, 12, 3, '#e8423f');
  },

  /* ================= SORTIE AU MAGASIN ================= */
  facadeKiabi(x, sol, t) {
    const R = this.R.bind(this);
    /* grand bâtiment moderne vitré, avec lattes de bois */
    R(x - 60, sol - 122, 440, 122, '#7e848d');
    for (let e = 0; e < 4; e++) {
      const y = sol - 118 + e * 26;
      R(x - 60, y, 440, 22, '#9fb6c8');
      for (let k = 0; k < 440; k += 10) R(x - 60 + k, y, 2, 22, e % 2 ? '#c9a77a' : '#6b7280');
      R(x - 60, y + 22, 440, 4, '#5d636c');
    }
    R(x + 60, sol - 30, 200, 30, '#2c3340');
    R(x + 62, sol - 28, 196, 28, '#a9d4ea');
    for (let k = 0; k < 196; k += 28) R(x + 62 + k, sol - 28, 2, 28, '#4a5568');
    /* enseigne aux lettres multicolores */
    R(x + 90, sol - 46, 140, 14, '#ffffff');
    const lettres = 'ABCDE FGHIJKL', cols = ['#3a3d46', '#e8423f', '#ffb347', '#3fae8f', '#5aa9ff', '#b388ff'];
    for (let i = 0; i < lettres.length; i++) this.factice(lettres[i], x + 102 + i * 9.6, sol - 39, 6, i < 5 ? '#3a3d46' : cols[i % 6]);
  },

  pictos(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    const cols = ['#ff6b6b', '#ffd23f', '#5aa9ff', '#7bd389', '#ff9ad5'];
    for (let k = 0; k < 5; k++) {
      const px = x + k * 34, py = sol - 96 + (k % 2) * 14;
      R(px, py, 26, 26, cols[k]);
      c.fillStyle = '#ffffff';
      if (k % 3 === 0) { c.beginPath(); c.arc(px + 13, py + 13, 7, 0, Math.PI * 2); c.fill(); }
      else if (k % 3 === 1) { R(px + 6, py + 6, 14, 14, '#ffffff'); }
      else { c.beginPath(); c.moveTo(px + 13, py + 5); c.lineTo(px + 21, py + 20); c.lineTo(px + 5, py + 20); c.fill(); }
    }
  },

  /* cage de l'ascenseur (la plateforme qui monte et descend) */
  gaine(x, sol, t) {
    const R = this.R.bind(this);
    R(x - 6, sol - 120, 38, 120, '#cfd6de');
    R(x - 4, sol - 118, 34, 118, '#a7b2bf');
    for (let k = 0; k < 120; k += 12) R(x - 4, sol - 118 + k, 34, 1, '#8f9aa8');
    R(x + 8, sol - 128, 10, 6, '#3a3d46'); this.texte('↕', x + 13, sol - 125, 5, '#7bd389');
  },

  /* château magique (inventé) : pignon bleu étoilé et deux flèches */
  chateau(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x, sol - 90, 160, 90, '#2b3c8f');
    c.fillStyle = '#2b3c8f'; c.beginPath(); c.moveTo(x + 30, sol - 90); c.lineTo(x + 80, sol - 128); c.lineTo(x + 130, sol - 90); c.fill();
    for (let k = 0; k < 18; k++) R(x + 6 + (k * 53) % 148, sol - 120 + (k * 29) % 100, 2, 2, Math.sin(t * 3 + k) > 0 ? '#ffe27a' : '#ffffff');
    for (const tx of [x - 12, x + 156]) {
      R(tx, sol - 110, 16, 110, '#3a4ca8');
      c.fillStyle = '#5b3fa0'; c.beginPath(); c.moveTo(tx - 3, sol - 110); c.lineTo(tx + 8, sol - 146); c.lineTo(tx + 19, sol - 110); c.fill();
      R(tx + 7, sol - 152, 2, 6, '#e0a92a'); R(tx + 5, sol - 70, 6, 10, '#ffe27a');
    }
    c.fillStyle = '#141a3d'; c.beginPath(); c.arc(x + 80, sol - 30, 20, Math.PI, 0); c.fill();
    R(x + 60, sol - 30, 40, 30, '#141a3d');
    R(x + 70, sol - 70, 20, 14, '#ffe27a'); R(x + 79, sol - 70, 2, 14, '#2b3c8f');
  },

  potions(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 70, 100, 4, '#8a5a32'); R(x, sol - 40, 100, 4, '#8a5a32');
    for (let k = 0; k < 6; k++) {
      for (const y of [sol - 70, sol - 40]) {
        const col = ['#7bd389', '#b388ff', '#ff6b8b', '#6bf0ff'][(k + (y === sol - 40 ? 1 : 0)) % 4];
        R(x + 6 + k * 16, y - 10, 8, 10, col); R(x + 8 + k * 16, y - 14, 4, 4, '#d9e6ef');
        if (Math.sin(t * 4 + k) > 0.7) R(x + 9 + k * 16, y - 18, 1, 1, '#ffffff');
      }
    }
  },

  /* ================= LITTLE CABANA : décors des métiers ================= */
  nounou(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    for (const [nx, ny] of [[x + 20, 22], [x + 170, 30], [x + 360, 20], [x + 520, 28]]) { R(nx, ny, 34, 8, '#ffffff'); R(nx + 8, ny - 5, 18, 5, '#ffffff'); }
    R(x + 40, sol - 112, 60, 20, '#ffffff'); R(x + 46, sol - 116, 48, 4, '#ffffff');
    this.texte('Little', x + 70, sol - 108, 5, '#3f8f6a'); this.texte('NOUNOU', x + 70, sol - 99, 6, '#3f8f6a');
    c.fillStyle = '#e9a3a3'; c.beginPath(); c.arc(x + 150, sol - 60, 20, Math.PI, 0); c.fill(); R(x + 130, sol - 60, 40, 60, '#e9a3a3');
    c.fillStyle = '#f7e3c8'; c.beginPath(); c.arc(x + 150, sol - 58, 16, Math.PI, 0); c.fill(); R(x + 134, sol - 58, 32, 58, '#f7e3c8');
    for (let k = 0; k < 12; k++) R(x + 136 + (k * 7) % 28, sol - 66 + (k * 11) % 56, 2, 2, '#e07b7b');
    c.fillStyle = '#4fae83'; c.beginPath(); c.moveTo(x + 210, sol - 70); c.lineTo(x + 222, sol - 90); c.lineTo(x + 234, sol - 70); c.fill();
    c.beginPath(); c.arc(x + 222, sol - 55, 9, 0, Math.PI * 2); c.fill();
    R(x + 213, sol - 40, 18, 18, '#4fae83');
    /* landau */
    R(x + 50, sol - 30, 28, 10, '#3fa39a'); c.fillStyle = '#3fa39a'; c.beginPath(); c.arc(x + 54, sol - 30, 12, Math.PI, Math.PI * 1.5); c.lineTo(x + 54, sol - 30); c.fill();
    for (const rx of [x + 54, x + 74]) { c.fillStyle = '#b58ee0'; c.beginPath(); c.arc(rx, sol - 14, 5, 0, Math.PI * 2); c.fill(); }
    /* empileur arc-en-ciel */
    const cols = ['#ff6b6b', '#ffb347', '#ffe66d', '#7bd389', '#5aa9ff', '#b388ff'];
    for (let k = 0; k < 6; k++) R(x + 420 + k, sol - 8 - k * 5, 18 - k * 2, 5, cols[k]);
  },

  bolides(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x + 60, sol - 120, 220, 24, '#ffe66d');
    this.texte('Little BOLIDES', x + 170, sol - 108, 8, '#2e8b57');
    R(x + 250, sol - 116, 3, 14, '#2e8b57'); R(x + 246, sol - 116, 11, 3, '#2e8b57');
    c.fillStyle = '#3fbf7f'; c.beginPath(); c.arc(x + 170, sol - 60, 52, Math.PI, 0); c.fill(); R(x + 118, sol - 60, 104, 60, '#3fbf7f');
    c.fillStyle = '#a6e6b8'; c.beginPath(); c.arc(x + 170, sol - 58, 46, Math.PI, 0); c.fill(); R(x + 124, sol - 58, 92, 58, '#a6e6b8');
    const arc = ['#ff6b6b', '#ffb347', '#ffe66d', '#7bd389', '#5aa9ff'];
    for (let k = 0; k < 5; k++) { c.strokeStyle = arc[k]; c.lineWidth = 2; c.beginPath(); c.arc(x + 150, sol - 60, 22 - k * 2, Math.PI, 0); c.stroke(); }
    /* étagère à outils */
    R(x + 380, sol - 80, 50, 80, '#e8d6b8');
    for (let k = 0; k < 3; k++) { R(x + 380, sol - 80 + k * 26, 50, 2, '#c9a77a'); for (let j = 0; j < 4; j++) R(x + 384 + j * 12, sol - 74 + k * 26, 6, 8, ['#ff6b6b', '#5aa9ff', '#ffd23f', '#7bd389'][(j + k) % 4]); }
  },

  caserne(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    /* écran projeté BRAVO */
    R(x + 10, sol - 110, 120, 70, '#dccbf2');
    R(x + 24, sol - 96, 92, 34, '#a97ce0');
    this.texte('BRAVO !', x + 70, sol - 84, 7, '#ffffff');
    this.texte('feu éteint', x + 70, sol - 72, 4, '#ffffff');
    for (let k = 0; k < 10; k++) R(x + 14 + (k * 37) % 110, sol - 106 + ((t * 20 + k * 13) % 60), 3, 2, ['#ffffff', '#ffe27a', '#ff9ad5'][k % 3]);
    /* lances sur leurs socles */
    for (let k = 0; k < 3; k++) {
      const lx = x + 30 + k * 34;
      R(lx, sol - 30, 18, 30, '#d9b98c'); R(lx + 4, sol - 42, 10, 12, '#d9b98c');
      R(lx + 6, sol - 40, 10, 4, '#222'); R(lx + 14, sol - 42, 5, 8, '#c98d4e');
    }
    /* barre de pompier */
    R(x + 400, 20, 3, sol - 20, '#b8bcc4'); R(x + 398, 18, 7, 3, '#8b9099');
    /* panneaux ronds */
    c.fillStyle = '#ffe66d'; c.beginPath(); c.arc(x + 470, sol - 80, 14, 0, Math.PI * 2); c.fill();
    this.texte('112', x + 470, sol - 80, 5, '#c0392b');
  },

  ecole(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    const bandes = ['#e8742c', '#9b6bd6', '#3fae8f', '#ffd23f'];
    for (let k = 0; k < 4; k++) R(x, k * 7, 650, 7, bandes[k]);
    this.texte('EXPRIME-TOI !', x + 110, sol - 90, 8, '#ffe66d');
    this.texte('LANCE TON AVION !', x + 330, sol - 80, 7, '#ffe66d');
    /* gribouillis à la craie */
    R(x + 60, sol - 70, 18, 1, '#e8e8e8'); R(x + 62, sol - 64, 14, 1, '#ff9ad5'); R(x + 160, sol - 66, 6, 6, '#ffe66d');
    /* paniers à points */
    for (const [px, py, col, pts] of [[x + 420, sol - 104, '#ff8a3c', '20'], [x + 450, sol - 74, '#3fae8f', '10'], [x + 430, sol - 46, '#f2f2f2', '5']]) {
      R(px, py, 12, 12, col); for (let k = 0; k < 12; k += 3) R(px + k, py, 1, 12, 'rgba(0,0,0,0.2)');
      this.texte(pts + ' PTS', px + 6, py - 6, 4, '#ffffff');
    }
    /* avions en papier qui volent */
    for (let k = 0; k < 3; k++) {
      const ax = x + 220 + ((t * 30 + k * 90) % 260), ay = sol - 100 + k * 18 + Math.sin(t * 2 + k) * 4;
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(ax, ay); c.lineTo(ax - 10, ay - 4); c.lineTo(ax - 7, ay + 3); c.fill();
    }
    /* panneau en bois avec miroirs */
    R(x + 520, sol - 100, 110, 74, '#e3c79a');
    this.texte("L'ATELIER", x + 575, sol - 110, 6, '#3fae8f');
    for (let k = 0; k < 3; k++) { R(x + 530 + k * 34, sol - 90 + (k % 2) * 10, 22, 34, '#3f9b45'); R(x + 533 + k * 34, sol - 87 + (k % 2) * 10, 16, 28, '#d8eef2'); }
  },

  restaurant(x, sol, t) {
    const R = this.R.bind(this);
    R(x + 150, sol - 128, 140, 20, '#fff1a8');
    this.texte('RESTAURANT', x + 220, sol - 118, 8, '#8c5bd6');
    R(x + 120, sol - 96, 200, 96, '#fff6e6');
    for (let k = 0; k < 200; k += 10) {
      R(x + 120 + k, sol - 108, 10, 12, (k / 10) % 2 ? '#ffffff' : '#ff8fa3');
      this.c.fillStyle = (k / 10) % 2 ? '#ffffff' : '#ff8fa3';
      this.c.beginPath(); this.c.arc(x + 125 + k, sol - 96, 5, 0, Math.PI); this.c.fill();
    }
    R(x + 120, sol - 96, 4, 96, '#ff8a6a'); R(x + 316, sol - 96, 4, 96, '#ff8a6a');
    for (const [sx, sy, col] of [[x + 150, sol - 70, '#ffd23f'], [x + 210, sol - 60, '#ff6b6b'], [x + 270, sol - 72, '#9b6bd6']]) {
      R(sx, sy, 12, 10, col); R(sx - 4, sy + 3, 4, 3, col); R(sx + 12, sy - 3, 4, 3, col); R(sx + 4, sy + 10, 3, 4, col);
    }
    R(x + 190, sol - 88, 50, 10, '#ffd23f'); this.texte('AUX FOURNEAUX !', x + 215, sol - 83, 3, '#c0392b');
    for (let k = 0; k < 6; k++) { const fx = x + 20 + k * 18, fy = sol - 50 + (k % 3) * 14; this.R(fx, fy, 5, 5, '#ffffff'); this.R(fx + 1, fy + 1, 3, 3, k % 2 ? '#ffd23f' : '#ff8a3c'); }
    for (let k = 0; k < 6; k++) { const fx = x + 360 + k * 18, fy = sol - 50 + (k % 3) * 14; this.R(fx, fy, 5, 5, '#ffffff'); this.R(fx + 1, fy + 1, 3, 3, '#ffd23f'); }
  },

  /* ================= SORTIE AU MAGASIN : décors ================= */
  arcRubans(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 70, 3, 70, '#8a7a66'); R(x + 50, sol - 70, 3, 70, '#8a7a66'); R(x, sol - 72, 53, 3, '#8a7a66');
    const cols = ['#ff5a7a', '#ffd23f', '#5aa9ff', '#7bd389', '#b388ff', '#ff8a3c'];
    for (let k = 0; k < 14; k++) {
      const rx = x + 2 + k * 3.6, long = 20 + (k * 13) % 30;
      for (let s = 0; s < long; s += 2) R(rx + Math.sin(t * 2.5 + k + s * 0.15) * s * 0.1, sol - 69 + s, 2, 2, cols[k % 6]);
    }
  },

  escaliers(x, sol, t) {
    const R = this.R.bind(this);
    for (let k = 0; k < 14; k++) { R(x + 10 + k * 8, sol - 20 - k * 6, 10, 3, '#c98d4e'); R(x + 10 + k * 8, sol - 17 - k * 6, 10, 2, '#3a3d46'); }
    for (let k = 0; k < 10; k++) { R(x + 130 - k * 8, 40 + k * 5, 10, 3, '#c98d4e'); R(x + 130 - k * 8, 43 + k * 5, 10, 2, '#3a3d46'); }
    R(x, 30, 160, 6, '#3a3d46');
    R(x + 120, sol - 130, 4, 130, '#3a3d46');
    for (let k = 0; k < 4; k++) R(x + 20 + k * 40, 36, 1, 30 + k * 8, '#ffffff');
  },

  mannequins(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 14, 70, 14, '#ffffff'); R(x, sol - 14, 70, 2, '#e3e3e3');
    const habits = ['#c98d4e', '#d4a24a', '#f2f2f2', '#b5652f'];
    for (let k = 0; k < 4; k++) {
      const mx = x + 8 + k * 16, h = k % 2 ? 36 : 44;
      R(mx + 2, sol - 14 - h, 6, 6, '#f6f6f6');
      R(mx, sol - 8 - h, 10, h - 16, habits[k]);
      R(mx + 3, sol - 24, 4, 10, '#f6f6f6');
    }
  },

  colonnes(x, sol, t) {
    const R = this.R.bind(this);
    const cols = ['#ff6b6b', '#3fa7ff', '#ffd23f', '#7bd389', '#b388ff', '#ff8a3c', '#2fb5a5'];
    for (const cx of [x + 40, x + 260, x + 520]) {
      for (let k = 0; k < 10; k++) {
        R(cx, k * 15, 22, 15, cols[(k + cx) % 7]);
        if (k % 2) R(cx + 6, k * 15 + 4, 10, 6, '#ffffff'); else for (let j = 0; j < 22; j += 4) R(cx + j, k * 15 + 7, 2, 2, '#ffffff');
      }
      R(cx - 8, sol - 6, 38, 6, ['#ffd23f', '#ff8a3c', '#3fa7ff'][(cx / 10 | 0) % 3]);
    }
    R(x + 320, sol - 100, 70, 18, '#ffffff');
    this.factice('CANTINE', x + 355, sol - 91, 6, '#3a3d46');
    for (let k = 0; k < 3; k++) { R(x + 100 + k * 26, sol - 14, 20, 14, '#ff8a3c'); R(x + 100 + k * 26, sol - 18, 20, 4, '#ffa866'); }
  },

  rayonSoin(x, sol, t) {
    const R = this.R.bind(this);
    R(x + 60, sol - 120, 150, 18, '#f1e4cf');
    R(x + 60, sol - 120, 150, 18, 'rgba(201,141,78,0.6)');
    this.factice('HYGIÈNE · SOIN', x + 135, sol - 111, 6, '#ffffff');
    R(x + 230, sol - 100, 70, 100, '#f2d9c2');
    for (let k = 0; k < 5; k++) for (let j = 0; j < 6; j++) R(x + 236 + j * 10, sol - 94 + k * 18, 7, 10, ['#ff9ad5', '#b388ff', '#ffffff', '#ff6b8b'][(j + k) % 4]);
    /* maisonnette au toit rouge */
    R(x + 10, sol - 60, 40, 60, '#e8d6b8');
    this.c.fillStyle = '#d64545'; this.c.beginPath(); this.c.moveTo(x + 4, sol - 60); this.c.lineTo(x + 30, sol - 84); this.c.lineTo(x + 56, sol - 60); this.c.fill();
    R(x + 300, sol - 2, 300, 2, '#e8742c');
  },

  fabriqueCookies(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x + 20, sol - 128, 200, 20, '#8a5a32');
    this.factice('FABRIQUE DE COOKIES', x + 120, sol - 118, 7, '#ffe6b0');
    /* grand four */
    R(x + 30, sol - 100, 90, 100, '#c0563a'); R(x + 30, sol - 100, 90, 4, '#a8462e');
    c.fillStyle = '#ffb347'; c.beginPath(); c.arc(x + 75, sol - 50, 24, Math.PI, 0); c.fill(); R(x + 51, sol - 50, 48, 20, '#ffb347');
    for (let k = 0; k < 5; k++) R(x + 56 + k * 9, sol - 40 - ((t * 25 + k * 6) % 16), 4, 6, k % 2 ? '#ff6b3c' : '#ffe066');
    for (let k = 0; k < 3; k++) R(x + 60 + k * 14, sol - 96 - ((t * 15 + k * 10) % 30), 6, 4, 'rgba(255,255,255,0.6)');
    /* bocaux de cookies */
    for (let k = 0; k < 4; k++) {
      const bx = x + 260 + k * 40;
      R(bx, sol - 92, 26, 30, 'rgba(220,240,255,0.7)'); R(bx + 4, sol - 96, 18, 4, '#c98d4e');
      for (let j = 0; j < 3; j++) { c.fillStyle = '#c98d4e'; c.beginPath(); c.arc(bx + 8 + (j % 2) * 10, sol - 70 - j * 7, 5, 0, Math.PI * 2); c.fill(); R(bx + 7 + (j % 2) * 10, sol - 71 - j * 7, 2, 2, '#4a2c16'); }
    }
    R(x + 250, sol - 60, 180, 3, '#8a5a32');
  },

  paques(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    this.factice('JOYEUSES PÂQUES !', x + 160, 30, 8, '#ff7eb6');
    /* collines et fleurs */
    c.fillStyle = '#a6e6b8'; c.beginPath(); c.arc(x + 100, sol + 40, 120, Math.PI, 0); c.fill();
    c.fillStyle = '#8fdca5'; c.beginPath(); c.arc(x + 420, sol + 60, 160, Math.PI, 0); c.fill();
    for (let k = 0; k < 16; k++) { const fx = x + 10 + k * 40, fy = sol - 10 - (k % 3) * 8; R(fx, fy, 1, 10, '#3f8f4a'); R(fx - 2, fy - 3, 5, 3, ['#ff9ad5', '#ffe066', '#ffffff', '#b388ff'][k % 4]); }
    /* lapin géant (générique) */
    const lx = x + 520, b = Math.round(Math.sin(t * 3) * 2);
    R(lx, sol - 50 + b, 30, 40, '#f4f0ea'); R(lx + 4, sol - 72 + b, 22, 22, '#f4f0ea');
    R(lx + 6, sol - 96 + b, 6, 24, '#f4f0ea'); R(lx + 18, sol - 96 + b, 6, 24, '#f4f0ea');
    R(lx + 8, sol - 92 + b, 2, 18, '#ffb3c7'); R(lx + 20, sol - 92 + b, 2, 18, '#ffb3c7');
    R(lx + 9, sol - 64 + b, 2, 2, '#3a2440'); R(lx + 19, sol - 64 + b, 2, 2, '#3a2440'); R(lx + 14, sol - 60 + b, 2, 2, '#ff7eb6');
    R(lx + 8, sol - 36 + b, 14, 16, '#ffffff');
    /* panier d'oeufs */
    R(x + 200, sol - 16, 40, 16, '#c98d4e'); for (let k = 0; k < 4; k++) { c.fillStyle = ['#ff9ad5', '#5aa9ff', '#ffe066', '#7bd389'][k]; c.beginPath(); c.ellipse(x + 206 + k * 9, sol - 18, 4, 6, 0, 0, Math.PI * 2); c.fill(); }
  },

  noel(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    this.factice('JOYEUX NOËL !', x + 200, 26, 9, '#ffe066');
    /* guirlande lumineuse */
    for (let k = 0; k < 60; k++) { const gx = x + k * 14, gy = 40 + Math.sin(k * 0.6) * 5; R(gx, gy, 2, 2, ['#ff5a5a', '#ffe066', '#7bd389', '#5aa9ff'][(k + Math.floor(t * 3)) % 4]); }
    /* grand sapin */
    const sx = x + 120;
    for (let k = 0; k < 5; k++) { c.fillStyle = k % 2 ? '#2e8b57' : '#277a4b'; c.beginPath(); c.moveTo(sx - 16 - k * 10, sol - 20 - k * 0 - (4 - k) * 18); c.lineTo(sx, sol - 50 - (4 - k) * 18); c.lineTo(sx + 16 + k * 10, sol - 20 - (4 - k) * 18); c.fill(); }
    R(sx - 4, sol - 20, 8, 20, '#6b4226');
    for (let k = 0; k < 14; k++) R(sx - 30 + (k * 23) % 60, sol - 110 + (k * 17) % 86, 3, 3, Math.sin(t * 4 + k) > 0 ? '#ffe066' : '#ff5a5a');
    c.fillStyle = '#ffe066'; c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 3 : 7; c.lineTo(sx + Math.cos(a) * r, sol - 132 + Math.sin(a) * r); } c.fill();
    /* bonhomme de neige */
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x + 420, sol - 14, 14, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(x + 420, sol - 36, 10, 0, Math.PI * 2); c.fill();
    R(x + 416, sol - 40, 2, 2, '#222'); R(x + 422, sol - 40, 2, 2, '#222'); R(x + 420, sol - 37, 6, 2, '#ff8a3c'); R(x + 412, sol - 50, 16, 4, '#d62828'); R(x + 414, sol - 58, 12, 8, '#d62828');
    /* maisons enneigées au loin */
    for (let k = 0; k < 4; k++) { const hx = x + 520 + k * 70; R(hx, sol - 50, 50, 50, '#3a5a86'); R(hx - 4, sol - 56, 58, 8, '#ffffff'); R(hx + 18, sol - 38, 12, 12, '#ffe066'); }
  },

  /* ===== Chapelier Fou : nouveaux décors (d'après les photos) ===== */
  terrier(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    /* maison terracotta avec grande porte ronde */
    c.fillStyle = '#c0644a'; c.beginPath(); c.moveTo(x, sol - 100); c.lineTo(x + 90, sol - 140); c.lineTo(x + 180, sol - 100); c.fill();
    R(x, sol - 100, 180, 100, '#c0644a');
    c.fillStyle = '#f6eed2'; c.beginPath(); c.arc(x + 90, sol - 40, 62, Math.PI, 0); c.fill(); R(x + 28, sol - 40, 124, 40, '#f6eed2');
    /* lianes vertes qui coulent */
    for (let k = 0; k < 6; k++) R(x + 20 + k * 28, sol - 100, 3, 10 + (k * 7) % 16, '#2fa37a');
    R(x + 74, sol - 132, 32, 24, '#f6eed2'); R(x + 76, sol - 130, 28, 20, '#ffffff'); R(x + 89, sol - 130, 2, 20, '#f6eed2');
    /* intérieur : grottes brunes avec trous, guirlande lumineuse */
    c.fillStyle = '#7a3f2a'; c.beginPath(); c.moveTo(x + 36, sol); c.lineTo(x + 36, sol - 60); c.quadraticCurveTo(x + 60, sol - 80, x + 80, sol - 64); c.quadraticCurveTo(x + 100, sol - 50, x + 120, sol - 70); c.lineTo(x + 140, sol - 56); c.lineTo(x + 140, sol); c.fill();
    for (const [hx, hy] of [[x + 50, sol - 48], [x + 78, sol - 40], [x + 108, sol - 50], [x + 62, sol - 22]]) { c.fillStyle = '#3b1f14'; c.beginPath(); c.ellipse(hx, hy, 8, 6, 0, 0, Math.PI * 2); c.fill(); }
    for (let k = 0; k < 18; k++) R(x + 96 + (k * 5) % 16, sol - 86 + k * 2, 1, 1, Math.sin(t * 5 + k) > 0 ? '#fff6a0' : '#ffe066');
    /* peluche cheval à bascule */
    R(x + 118, sol - 22, 14, 8, '#ffffff'); R(x + 128, sol - 30, 6, 10, '#ffffff'); R(x + 130, sol - 32, 5, 3, '#ffb3c7'); R(x + 118, sol - 14, 2, 8, '#ffffff'); R(x + 129, sol - 14, 2, 8, '#ffffff');
    R(x + 114, sol - 4, 24, 2, '#c98d4e');
    /* affiches squelettes d'animaux */
    for (let k = 0; k < 3; k++) { R(x + 220 + k * 30, sol - 100, 20, 26, '#1d2340'); R(x + 226 + k * 30, sol - 92, 8, 2, '#ffffff'); R(x + 229 + k * 30, sol - 90, 2, 8, '#ffffff'); }
  },

  merveilles(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    this.texte('LE CHAPELIER FOU', x + 90, sol - 128, 6, '#c2185b');
    /* grande porte bleue en forme de serrure */
    R(x, sol - 116, 180, 116, '#8fc3e6');
    for (let k = 0; k < 180; k += 12) R(x + k, sol - 116, 1, 116, '#7aaed2');
    c.fillStyle = '#f2c79a'; c.beginPath(); c.arc(x + 90, sol - 72, 30, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.moveTo(x + 66, sol); c.lineTo(x + 76, sol - 60); c.lineTo(x + 104, sol - 60); c.lineTo(x + 114, sol); c.fill();
    c.strokeStyle = '#e8423f'; c.lineWidth = 2; c.beginPath(); c.arc(x + 90, sol - 72, 31, Math.PI * 0.62, Math.PI * 2.38); c.stroke();
    /* cheminée et horloge au fond */
    R(x + 78, sol - 52, 24, 4, '#ffffff'); R(x + 92, sol - 62, 2, 10, '#3a2440'); c.fillStyle = '#3a2440'; c.beginPath(); c.arc(x + 93, sol - 64, 3, 0, Math.PI * 2); c.fill();
    /* cœurs rouges */
    for (const [hx, hy] of [[x + 20, sol - 90], [x + 30, sol - 50], [x + 14, sol - 24], [x + 150, sol - 96], [x + 160, sol - 60], [x + 148, sol - 30], [x + 166, sol - 14]]) {
      R(hx, hy, 3, 3, '#e8336b'); R(hx + 4, hy, 3, 3, '#e8336b'); R(hx, hy + 2, 7, 2, '#e8336b'); R(hx + 1, hy + 4, 5, 1, '#e8336b'); R(hx + 2, hy + 5, 3, 1, '#e8336b');
    }
    /* tapis */
    c.fillStyle = '#efe1cc'; c.beginPath(); c.ellipse(x + 260, sol - 2, 40, 4, 0, 0, Math.PI * 2); c.fill();
  },

  sensoriel(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    /* maison rose aux écailles avec fenêtre ronde */
    c.fillStyle = '#c8479a'; c.beginPath(); c.moveTo(x - 6, sol - 96); c.lineTo(x + 70, sol - 136); c.lineTo(x + 146, sol - 96); c.fill();
    R(x, sol - 96, 140, 96, '#c8479a');
    for (let y = sol - 92; y < sol; y += 8) for (let k = (y / 8) % 2 ? 0 : 5; k < 140; k += 10) { c.fillStyle = '#b23a87'; c.beginPath(); c.arc(x + k + 5, y, 5, 0, Math.PI); c.fill(); }
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x + 30, sol - 34, 18, Math.PI, 0); c.fill(); R(x + 12, sol - 34, 36, 34, '#ffffff');
    c.fillStyle = '#2a1fb0'; c.beginPath(); c.arc(x + 30, sol - 34, 14, Math.PI, 0); c.fill(); R(x + 16, sol - 34, 28, 34, '#2a1fb0');
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x + 100, sol - 56, 14, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#2a1fb0'; c.beginPath(); c.arc(x + 100, sol - 56, 11, 0, Math.PI * 2); c.fill();
    R(x + 99, sol - 67, 2, 22, '#ffffff'); R(x + 89, sol - 57, 22, 2, '#ffffff');
    for (let k = 0; k < 6; k++) R(x + 20 + (k * 7) % 22, sol - 30 + ((t * 10 + k * 9) % 26), 2, 2, k % 2 ? '#7dff6a' : '#ff5ab4');
    /* mur lumineux à pastilles qui clignotent */
    R(x + 200, sol - 100, 80, 56, '#efe6d8');
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) R(x + 206 + i * 12, sol - 94 + j * 12, 7, 7, ['#ff5a5a', '#ffd23f', '#7dff6a', '#5aa9ff', '#ff5ab4'][(i + j + Math.floor(t * 3)) % 5]);
    /* dalles de gel colorées au sol */
    for (let k = 0; k < 3; k++) R(x + 320 + k * 26, sol - 3, 22, 3, ['#ff5ab4', '#5aa9ff', '#7dff6a'][(k + Math.floor(t)) % 3]);
  },

  pirate(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    /* filet de corde avec des perroquets */
    R(x + 120, sol - 130, 180, 80, '#c4521e');
    for (let k = 0; k <= 180; k += 8) R(x + 120 + k, sol - 130, 1, 80, '#f3e3c3');
    for (let k = 0; k <= 80; k += 8) R(x + 120, sol - 130 + k, 180, 1, '#f3e3c3');
    R(x + 118, sol - 132, 184, 3, '#222'); R(x + 118, sol - 52, 184, 3, '#222');
    const perro = [['#2952c8', '#2952c8'], ['#ffd23f', '#2fa6d8'], ['#d62828', '#2fa6d8'], ['#2fa6d8', '#ffd23f']];
    for (let k = 0; k < 7; k++) {
      const [corps, ventre] = perro[k % 4], px = x + 136 + k * 24, py = sol - 120 + (k % 3) * 16 + Math.round(Math.sin(t * 2 + k));
      R(px, py, 6, 12, corps); R(px + 1, py + 4, 4, 6, ventre); R(px + 1, py + 12, 4, 10, corps); R(px + 4, py + 1, 3, 2, '#222');
    }
    /* mur d'escalade avec des prises */
    c.fillStyle = '#d9581f'; c.beginPath(); c.moveTo(x, sol); c.lineTo(x, sol - 70); c.lineTo(x + 90, sol); c.fill();
    for (let k = 0; k < 9; k++) R(x + 6 + (k * 17) % 50, sol - 60 + (k * 13) % 50, 5, 5, ['#f08a3c', '#222', '#b8c4d0'][k % 3]);
    /* hublot bleu et passage */
    c.fillStyle = '#3f7fae'; c.beginPath(); c.arc(x + 200, sol - 30, 12, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#2d5a80'; c.beginPath(); c.arc(x + 270, sol - 24, 14, Math.PI, 0); c.fill(); R(x + 256, sol - 24, 28, 24, '#2d5a80');
    /* lanterne */
    R(x + 330, sol - 120, 1, 12, '#222'); R(x + 326, sol - 108, 9, 12, '#3a3d46'); R(x + 328, sol - 106, 5, 8, Math.sin(t * 6) > 0 ? '#ffe066' : '#ffc040');
    /* petit bassin bleu avec barrière de corde */
    R(x + 520, sol - 6, 90, 6, '#2fa6d8');
    for (let k = 0; k < 5; k++) R(x + 520 + k * 22, sol - 22, 5, 22, '#c98d4e');
    R(x + 520, sol - 18, 92, 1, '#f3e3c3'); R(x + 520, sol - 12, 92, 1, '#f3e3c3');
    /* tapis crocodile */
    R(x + 380, sol - 2, 50, 2, '#4f8a4a'); R(x + 426, sol - 3, 8, 3, '#4f8a4a');
  },

  boutiqueSorciere(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x, sol - 110, 260, 110, '#b8b8b0');
    R(x + 8, sol - 98, 244, 58, '#244a63');
    for (let k = 0; k < 244; k += 12) R(x + 8 + k, sol - 106, 8, 4, '#d6d6ce');
    c.fillStyle = '#244a63'; c.beginPath(); c.arc(x + 130, sol - 110, 26, Math.PI, 0); c.fill();
    /* fenêtres condamnées par des planches + araignée */
    for (const fx of [x + 24, x + 186]) for (let k = 0; k < 5; k++) R(fx + (k % 2) * 2, sol - 92 + k * 10, 48, 8, '#e8cfa0');
    R(x + 40, sol - 82, 6, 4, '#111'); for (let k = 0; k < 4; k++) { R(x + 36, sol - 82 + k, 3, 1, '#111'); R(x + 46, sol - 82 + k, 3, 1, '#111'); }
    /* porte ouverte sur la cuisine aux murs de pierre */
    R(x + 100, sol - 70, 60, 70, '#d6d6ce'); R(x + 106, sol - 64, 48, 64, '#3b3842');
    for (let k = 0; k < 6; k++) { c.fillStyle = '#5d5866'; c.beginPath(); c.ellipse(x + 112 + (k % 3) * 16, sol - 54 + Math.floor(k / 3) * 16, 6, 5, 0, 0, Math.PI * 2); c.fill(); }
    c.fillStyle = '#1c1a22'; c.beginPath(); c.arc(x + 130, sol - 10, 10, 0, Math.PI * 2); c.fill();
    /* champignons et pigeons */
    R(x - 20, sol - 14, 4, 14, '#f2ede4'); c.fillStyle = '#9c4f2a'; c.beginPath(); c.arc(x - 18, sol - 14, 10, Math.PI, 0); c.fill();
    for (const px of [x + 220, x + 236]) { R(px, sol - 118, 10, 6, '#e6e6e6'); R(px + 8, sol - 121, 4, 4, '#222'); R(px - 2, sol - 116, 4, 2, '#222'); }
  },

  /* ---------- Plateformes ---------- */
  plateforme(c, p, camX, t) {
    this.c = c;
    const R = this.R.bind(this);
    const x = p.x - camX, y = Math.round(p.yAct !== undefined ? p.yAct : p.y), w = p.w, SOL = PB.CONFIG.SOL;
    if (p.type === 'cabane') {
      R(x, y, w, SOL - y, '#5fae6e');
      for (let k = 4; k < SOL - y; k += 5) R(x, y + k, w, 1, '#4c9a5b');
      R(x + w / 2 - 6, y + 8, 12, SOL - y - 8, '#2e5a37');
      R(x - 3, y - 3, w + 6, 4, '#e3c26b');
      for (let k = 0; k < w + 6; k += 3) R(x - 3 + k, y + 1, 1, 3, '#c9a24c');
    } else if (p.type === 'caisse') {
      R(x, y + 3, w, SOL - y - 3, '#c98d4e');
      for (let k = y + 7; k < SOL; k += 6) R(x, k, w, 1, '#9e6a35');
      R(x, y + 3, 2, SOL - y - 3, '#9e6a35'); R(x + w - 2, y + 3, 2, SOL - y - 3, '#9e6a35');
      const fruits = ['#ff8a3c', '#e8423f', '#ffd23f', '#7bd389'];
      for (let k = 0; k < w; k += 5) R(x + k, y, 5, 4, fruits[(k / 5 + p.x) % 4]);
    } else if (p.type === 'etagere') {
      R(x, y, w, SOL - y, '#f5c9e0');
      R(x, y, w, 3, '#c9a8ff');
      for (let k = y + 12; k < SOL - 4; k += 12) {
        R(x, k, w, 2, '#c9a8ff');
        for (let j = 4; j < w - 4; j += 9) { R(x + j, k - 7, 6, 4, '#ff6b8b'); R(x + j, k - 3, 6, 3, '#ffffff'); }
      }
    } else if (p.type === 'bouee') {
      const by = y + Math.sin(t * 3 + p.x) * 0.5;
      R(x, by, w, 6, '#ff5a5a');
      for (let k = 0; k < w; k += 8) R(x + k, by, 4, 6, '#ffffff');
      R(x + 4, by + 2, w - 8, 2, '#c43b3b');
    } else if (p.type === 'tour') {
      R(x, y, w, SOL - y, '#3d6fd1');
      for (let k = 0; k < w; k += 8) R(x + k, y - 4, 5, 4, '#e0a92a');
      R(x + w / 2 - 4, y + 10, 8, 12, '#1b2a55');
    } else if (p.type === 'caleche') {
      R(x, y, w, 16, '#f5c542'); R(x + 4, y + 3, 14, 9, '#fff3c4'); R(x + 26, y + 3, 14, 9, '#fff3c4');
      R(x + 8, y + 5, 6, 6, '#a8703c');
      for (const rx of [x + 8, x + w - 8]) { this.c.fillStyle = '#7a4c24'; this.c.beginPath(); this.c.arc(rx, SOL - 6, 6, 0, Math.PI * 2); this.c.fill(); }
      R(x, y - 2, w, 2, '#e0a92a');
    } else if (p.type === 'cabaneBateau') {
      R(x, y, w, SOL - y, '#a8703c');
      for (let k = 4; k < SOL - y; k += 5) R(x, y + k, w, 1, '#8a5a2b');
      this.c.strokeStyle = '#5b3a22'; this.c.lineWidth = 2; this.c.beginPath(); this.c.arc(x + w / 2, y + 12, 6, 0, Math.PI * 2); this.c.stroke();
      R(x - 2, y - 2, w + 4, 3, '#5b3a22');
    } else if (p.type === 'nuage') {
      R(x, y, w, 6, '#ffffff'); R(x + 5, y - 3, w - 12, 3, '#ffffff'); R(x + 2, y + 6, w - 4, 2, '#e6eefb');
    } else if (p.type === 'console') {
      R(x, y, w, SOL - y, '#4a5490'); R(x + 3, y + 3, w - 6, 6, '#0d1233');
      for (let j = 0; j < 4; j++) R(x + 5 + j * 6, y + 5, 3, 2, Math.sin(t * 6 + j) > 0 ? '#6bf0ff' : '#ffd23f');
      R(x, y, w, 2, '#8b93c8');
    } else if (p.type === 'chaudron') {
      this.c.fillStyle = '#1c1a22'; this.c.beginPath(); this.c.arc(x + w / 2, y + 4, w / 2, 0, Math.PI); this.c.fill();
      R(x, y, w, 4, '#2c2a33'); R(x + 3, y + 1, w - 6, 2, '#7bd389');
      R(x + 4, y + 18, 3, SOL - y - 18, '#1c1a22'); R(x + w - 7, y + 18, 3, SOL - y - 18, '#1c1a22');
      for (let k = 0; k < 3; k++) R(x + 6 + k * 7, y - 3 - ((t * 15 + k * 5) % 8), 2, 2, '#9cf0a8');
    } else if (p.type === 'banc') {
      R(x, y, w, 4, '#c79a62'); R(x + 3, y + 4, 3, SOL - y - 4, '#8a5a32'); R(x + w - 6, y + 4, 3, SOL - y - 4, '#8a5a32');
    } else if (p.type === 'ascenseur') {
      R(x, y, w, 26, '#dfe5ec'); R(x + 2, y + 3, w - 4, 20, '#8fa4b8'); R(x + w / 2, y + 3, 1, 20, '#6b7f94');
      R(x, y, w, 2, '#ffffff');
    } else if (p.type === 'cube') {
      R(x, y, w, SOL - y, ['#ff6b6b', '#ffd23f', '#5aa9ff', '#7bd389'][(p.x / 10) % 4 | 0]);
      R(x + 2, y + 2, w - 4, 2, 'rgba(255,255,255,0.5)');
    } else if (p.type === 'livres') {
      const cols = ['#c0392b', '#2e7d4f', '#3d6fd1', '#e0a92a', '#6b3fa0'];
      for (let k = 0; y + k * 5 < SOL; k++) R(x + (k % 2) * 2, y + k * 5, w - 2, 5, cols[k % 5]);
    } else if (p.type === 'balai') {
      R(x, y + 1, w - 10, 2, '#8a5a32'); R(x + w - 10, y - 1, 10, 6, '#e3c26b');
      for (let k = 0; k < 10; k += 2) R(x + w - 10 + k, y + 5, 1, 2, '#c9a24c');
      if (Math.sin(t * 8) > 0) R(x + w + 1, y + 2, 2, 1, '#ffe27a');
    } else if (p.type === 'pouf') {
      this.c.fillStyle = '#f2a7b8'; this.c.beginPath(); this.c.ellipse(x + w / 2, y + (SOL - y) / 2, w / 2, (SOL - y) / 2 + 1, 0, 0, Math.PI * 2); this.c.fill();
      R(x + 4, y + 2, w - 8, 2, '#f8c6d2');
    } else if (p.type === 'voitureJouet') {
      R(x + 6, y, w - 20, 10, '#3fbf7f'); R(x + 10, y + 2, 12, 6, '#d8f3ff');
      R(x, y + 10, w, 10, '#ffe066'); R(x, y + 10, w, 2, '#ffd23f'); R(x + w - 3, y + 12, 3, 3, '#ffffff');
      for (const rx of [x + 10, x + w - 10]) { this.c.fillStyle = '#2b2b2b'; this.c.beginPath(); this.c.arc(rx, SOL - 4, 4, 0, Math.PI * 2); this.c.fill(); }
    } else if (p.type === 'camion') {
      R(x, y, w - 22, SOL - y - 8, '#e23b2e'); R(x, y, w - 22, 2, '#f06a5e');
      for (let k = 4; k < w - 26; k += 6) R(x + k, y + 4, 2, 6, '#e8e8e8'); R(x + 2, y + 4, w - 26, 1, '#e8e8e8'); R(x + 2, y + 10, w - 26, 1, '#e8e8e8');
      R(x + w - 22, y - 10, 22, SOL - y + 2, '#e23b2e'); R(x + w - 18, y - 6, 14, 10, '#d8eef2'); R(x + w - 14, y - 16, 8, 6, '#fff3a0');
      R(x, SOL - 16, w, 4, '#ffffff');
      for (const rx of [x + 12, x + 32, x + w - 10]) { this.c.fillStyle = '#2b2b2b'; this.c.beginPath(); this.c.arc(rx, SOL - 6, 6, 0, Math.PI * 2); this.c.fill(); R(rx - 2, SOL - 8, 4, 4, '#bfe8d8'); }
    } else if (p.type === 'caisson') {
      R(x, y, w, SOL - y, '#d9b98c'); R(x, y, w, 2, '#e8cfa8'); R(x + 2, y - 8, 6, 8, '#222'); R(x + 8, y - 9, 6, 4, '#c98d4e');
    } else if (p.type === 'bureau' || p.type === 'table') {
      R(x, y, w, 4, p.type === 'bureau' ? '#ffffff' : '#9fb8a8'); R(x, y + 4, w, 1, '#3a3d46');
      R(x + 2, y + 5, 3, SOL - y - 5, '#dfe5ec'); R(x + w - 5, y + 5, 3, SOL - y - 5, '#dfe5ec');
      if (p.type === 'bureau') R(x + w - 18, y + 5, 14, 12, '#ffffff');
    } else if (p.type === 'comptoir') {
      R(x, y, w, 5, '#ff8a6a'); R(x + 4, y + 5, w - 8, SOL - y - 5, '#e3c79a');
      for (let k = 0; k < w - 8; k += 10) R(x + 4 + k, y + 5, 1, SOL - y - 5, '#c9a77a');
    } else if (p.type === 'accueil') {
      R(x, y, w, SOL - y, '#ffffff'); R(x, SOL - 8, w, 8, '#1f2a4a');
      const cols = ['#e8423f', '#ffb347', '#3fae8f', '#5aa9ff', '#b388ff'];
      for (let k = 0; k < 7; k++) R(x + 6 + k * 7, y + 6, 5, 6, cols[k % 5]);
    } else if (p.type === 'jeuRond') {
      R(x, y, w, SOL - y, '#f4b6c2'); R(x, y, w, 3, '#ffffff');
      this.c.fillStyle = '#e8423f'; this.c.beginPath(); this.c.arc(x + 14, y + 14, 6, 0, Math.PI * 2); this.c.fill();
      R(x + 30, y + 8, 14, 12, '#5aa9ff');
    } else if (p.type === 'etagereOrange') {
      R(x, y, w, SOL - y, '#e8742c'); R(x, y, w, 3, '#f0d9b5');
      for (let k = y + 10; k < SOL - 4; k += 10) { R(x + 2, k, w - 4, 1, '#f0d9b5'); for (let j = 4; j < w - 4; j += 6) R(x + j, k - 6, 4, 6, ['#ffffff', '#ff9ad5', '#7bd389'][(j + k) % 3]); }
    } else if (p.type === 'tapis') {
      R(x, y, w, 6, '#3a3d46');
      for (let k = 0; k < w; k += 6) R(x + ((k + t * 30) % w), y + 1, 2, 4, '#6b7078');
      R(x + 4, y + 6, 4, SOL - y - 6, '#6b7078'); R(x + w - 8, y + 6, 4, SOL - y - 6, '#6b7078');
      for (let k = 0; k < 4; k++) { const cx = x + ((k * 24 + t * 30) % w); this.c.fillStyle = '#c98d4e'; this.c.beginPath(); this.c.arc(cx, y - 2, 4, Math.PI, 0); this.c.fill(); }
    } else if (p.type === 'four') {
      R(x, y, w, SOL - y, '#c0563a'); R(x, y, w, 3, '#8a3a26'); R(x + 6, y + 8, w - 12, 14, '#ffb347');
      R(x + 6, y + 8, w - 12, 2, '#ff6b3c');
    } else if (p.type === 'oeuf') {
      const col = ['#ff9ad5', '#5aa9ff', '#ffe066', '#7bd389'][(p.x / 10 | 0) % 4];
      this.c.fillStyle = col; this.c.beginPath(); this.c.ellipse(x + w / 2, y + (SOL - y) / 2 + 2, w / 2, (SOL - y) / 2 + 3, 0, 0, Math.PI * 2); this.c.fill();
      R(x + 2, y + 8, w - 4, 2, '#ffffff'); R(x + 4, y + 14, w - 8, 2, 'rgba(255,255,255,0.6)');
    } else if (p.type === 'cadeau') {
      const col = ['#d62828', '#2e8b57', '#5aa9ff', '#b388ff'][(p.x / 10 | 0) % 4];
      R(x, y, w, SOL - y, col); R(x + w / 2 - 2, y, 4, SOL - y, '#ffe066'); R(x, y + 6, w, 3, '#ffe066');
      R(x + w / 2 - 6, y - 4, 5, 4, '#ffe066'); R(x + w / 2 + 1, y - 4, 5, 4, '#ffe066');
    } else if (p.type === 'traineau') {
      R(x, y, w, 12, '#c0392b'); R(x, y, w, 2, '#e8a33c'); R(x + w - 6, y - 8, 6, 8, '#c0392b');
      R(x, SOL - 3, w + 4, 2, '#e8a33c'); R(x + 8, y + 12, 2, SOL - y - 14, '#e8a33c'); R(x + w - 10, y + 12, 2, SOL - y - 14, '#e8a33c');
      for (let k = 0; k < 3; k++) R(x + 6 + k * 12, y - 6, 8, 6, ['#5aa9ff', '#7bd389', '#ffe066'][k]);
    } else if (p.type === 'escalator') {
      const c = this.c, h = SOL - y;
      c.fillStyle = 'rgba(190,225,245,0.35)'; c.beginPath(); c.moveTo(x, SOL - 2); c.lineTo(x + w, y - 2); c.lineTo(x + w, y - 16); c.lineTo(x, SOL - 16); c.fill();
      c.fillStyle = '#5d636c'; c.beginPath(); c.moveTo(x, SOL); c.lineTo(x + w, y); c.lineTo(x + w, y + 12); c.lineTo(x + 10, SOL); c.fill();
      for (let k = 0; k < w; k += 6) { const kk = (k + t * 16) % w, sy = SOL - h * kk / w; R(x + kk, sy - 1, 5, 2, '#b8bcc4'); }
      c.strokeStyle = '#1b1b1f'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 4, SOL - 16); c.lineTo(x + w, y - 16); c.stroke();
      R(x + w - 4, y, 6, SOL - y, '#9aa3ad');
    } else if (p.type === 'passerelle') {
      R(x, y, w, 5, '#b8bcc4'); R(x, y + 5, w, 3, '#6b7078');
      R(x, y - 14, w, 14, 'rgba(190,225,245,0.25)'); R(x, y - 15, w, 1, '#3a3d46');
      for (let k = 0; k < w; k += 40) R(x + k, y - 15, 1, 15, '#8f949b');
      for (let k = 60; k < w; k += 160) R(x + k, y + 8, 6, SOL - y - 8, '#d3d7dc');
    } else if (p.type === 'ascenseurAuto') {
      const yc = Math.round(p.yAct);
      R(x - 4, y - 50, w + 8, SOL - y + 50, 'rgba(160,175,190,0.35)');
      R(x - 4, y - 50, 2, SOL - y + 50, '#8f9aa8'); R(x + w + 2, y - 50, 2, SOL - y + 50, '#8f9aa8');
      R(x, yc - 44, w, 44, 'rgba(170,215,240,0.35)');
      R(x, yc - 46, w, 3, '#6b7f94'); R(x, yc, w, 3, '#6b7f94');
      R(x + w / 2 - 4, y - 60, 9, 8, '#3a3d46'); this.texte('↑', x + w / 2, y - 56, 5, '#7bd389');
    } else if (p.type === 'souche') {
      R(x, y, w, SOL - y, '#7a3f2a'); R(x, y, w, 3, '#2fa37a');
      for (let k = 0; k < w; k += 9) R(x + k, y + 3, 3, 4 + (k % 5), '#2fa37a');
      this.c.fillStyle = '#3b1f14'; this.c.beginPath(); this.c.ellipse(x + w / 2, y + 14, 5, 4, 0, 0, Math.PI * 2); this.c.fill();
    } else if (p.type === 'cheminee') {
      R(x, y, w, SOL - y, '#f4ede0'); R(x - 2, y, w + 4, 4, '#ffffff');
      R(x + 10, y + 12, w - 20, SOL - y - 12, '#e8423f'); for (let k = y + 14; k < SOL; k += 4) R(x + 10, k, w - 20, 2, '#ffffff');
    } else if (p.type === 'coffre') {
      R(x, y + 4, w, SOL - y - 4, '#c8479a'); this.c.fillStyle = '#c8479a'; this.c.beginPath(); this.c.arc(x + w / 2, y + 5, w / 2, Math.PI, 0); this.c.fill();
      for (let k = 8; k < SOL - y; k += 5) R(x, y + k, w, 1, '#a13a7c'); R(x + w / 2 - 2, y + 7, 4, 4, '#e0a92a');
      R(x - 1, y - 1, w + 2, 2, '#c8479a');
    } else if (p.type === 'tonneau') {
      R(x, y, w, SOL - y, '#8a5a32'); R(x - 1, y + 3, w + 2, 2, '#3a3d46'); R(x - 1, SOL - 6, w + 2, 2, '#3a3d46');
      for (let k = 3; k < w; k += 5) R(x + k, y, 1, SOL - y, '#6b4226');
    } else if (p.type === 'escalade') {
      R(x, y, w, SOL - y, '#d9581f'); R(x, y, w, 2, '#f08a3c');
      for (let k = 0; k < 5; k++) R(x + 4 + (k * 11) % (w - 8), y + 6 + k * 7, 5, 4, ['#f08a3c', '#222', '#b8c4d0'][k % 3]);
    } else if (p.type === 'planche') {
      R(x + 2, y, w - 4, 5, '#ffd23f'); R(x, y + 1, w, 3, '#ffd23f');
      R(x + 4, y + 2, w - 8, 1, '#ff6b8b');
    }
  }
};

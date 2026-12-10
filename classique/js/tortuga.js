/* =========================================================
   L'ÎLE DE TORTUGA 🏴‍☠️ : parc de jeux couvert
   murs d'escalade, trampolines, bateau pirate, toboggans.
   (inspiré des photos, en version pixel simplifiée)  ✏️
   ========================================================= */
window.PB = window.PB || {};

/* ---------------- Fond du hangar et sols ---------------- */
Object.assign(PB.decors, {
  /* grand hangar : bardage métallique, fenêtres en haut et la grande structure en bois au loin */
  hangar(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    R(a, 22, b - a, 10, '#f6fafd');                                       /* bande de fenêtres */
    for (let x = Math.floor((camX + a) / 24) * 24; x < camX + b; x += 24) R(x - camX, 22, 2, 10, '#b9c3cc');
    for (let y = 36; y < SOL - 26; y += 5) R(a, y, b - a, 1, 'rgba(110,120,132,0.18)');   /* bardage */
    /* structure de jeux au loin (bouge plus lentement = effet de profondeur) */
    const k0 = Math.floor((camX * 0.5 + a) / 70) - 1;
    for (let k = k0; k * 70 - camX * 0.5 < b + 70; k++) {
      const sx = k * 70 - camX * 0.5, h = 40 + ((k * 13) % 3 + 3) % 3 * 12;
      R(sx, SOL - 26 - h, 3, h, 'rgba(120,80,50,0.35)');
      R(sx, SOL - 26 - h, 70, 3, 'rgba(120,80,50,0.35)');
      R(sx, SOL - 26 - h / 2, 70, 2, 'rgba(120,80,50,0.25)');
      for (let y = SOL - 26 - h + 6; y < SOL - 30; y += 6) R(sx + 4, y, 64, 1, 'rgba(60,60,70,0.10)');
      if (((k % 4) + 4) % 4 === 1) { R(sx + 20, SOL - 26 - h - 10, 26, 10, 'rgba(150,110,70,0.35)'); }   /* cabane */
      if (((k % 5) + 5) % 5 === 2) for (let s = 0; s < 6; s++) R(sx + 30 + s * 5, SOL - 26 - h + 8 + s * 4, 7, 6, 'rgba(255,140,40,0.35)');   /* tube orange */
    }
    c.restore();
  },
  couleursTortuga: { souple: '#3fbac2', trampo: '#2b2e34', cafe: '#c9a27e' }
});

const couleurSolAvantTortuga = PB.decors.couleurSol, solAvantTortuga = PB.decors.sol, plafondAvantTortuga = PB.decors.plafond;
PB.decors.couleurSol = function (z) { return this.couleursTortuga[z.sol] || couleurSolAvantTortuga.call(this, z); };
PB.decors.sol = function (z, a, b, camX, H, t) {
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
  if (z.sol === 'souple') {                         /* sol souple turquoise */
    R(a, SOL, b - a, H - SOL, '#3fbac2'); R(a, SOL, b - a, 2, '#78d9de');
    for (let x = Math.floor((camX + a) / 6) * 6; x < camX + b; x += 6) R(x - camX, SOL + 4 + (x * 11) % 24, 1, 1, '#36a7ae');
  } else if (z.sol === 'trampo') {                   /* rangées de trampolines (décor) */
    R(a, SOL, b - a, H - SOL, '#ff7a3c');
    for (let x = Math.floor((camX + a) / 34) * 34; x < camX + b; x += 34) {
      R(x - camX + 3, SOL + 4, 28, 22, '#26282e'); R(x - camX + 5, SOL + 6, 24, 1, '#ffd23f'); R(x - camX + 5, SOL + 6, 1, 18, '#ffd23f');
    }
    R(a, SOL, b - a, 2, '#ffa06a');
  } else if (z.sol === 'cafe') {                     /* parquet du café */
    R(a, SOL, b - a, H - SOL, '#c9a27e');
    for (let x = Math.floor((camX + a) / 22) * 22; x < camX + b; x += 22) R(x - camX, SOL, 1, H - SOL, '#b08b68');
    R(a, SOL + 10, b - a, 1, '#b08b68'); R(a, SOL, b - a, 2, '#dcbb98');
  } else solAvantTortuga.call(this, z, a, b, camX, H, t);
};
PB.decors.plafond = function (type, a, b, camX, t) {
  if (type !== 'charpente') return plafondAvantTortuga.call(this, type, a, b, camX, t);
  const R = this.R.bind(this);
  R(a, 0, b - a, 3, '#d8cdb2'); R(a, 16, b - a, 2, '#d8cdb2');               /* poutres en treillis */
  for (let x = Math.floor((camX + a) / 16) * 16; x < camX + b; x += 16) {
    for (let k = 0; k < 13; k++) { const sx = x - camX + k * 1.2 * (Math.floor(x / 16) % 2 ? 1 : -1) + (Math.floor(x / 16) % 2 ? 0 : 16); if (sx >= a && sx < b) R(sx, 3 + k, 1, 1, '#c4b796'); }
  }
  R(a, 9, b - a, 1, '#ffffff');                                              /* néons */
  for (let x = Math.ceil((camX + a) / 90) * 90; x < camX + b; x += 90) R(x - camX, 18, 3, 10, '#9aa3ad');   /* gaines */
};

/* ---------------- Décors ---------------- */
Object.assign(PB.decors, {
  /* l'emblème : une tortue qui porte un bateau pirate sur sa carapace */
  tortue(x, y, k) {
    const R = this.R.bind(this), c = this.c, s = k || 1;
    c.fillStyle = '#5a3a1e'; c.beginPath(); c.ellipse(x, y, 26 * s, 14 * s, 0, Math.PI, 0); c.fill();
    c.fillStyle = '#8a5a2e'; c.beginPath(); c.ellipse(x, y - 1, 22 * s, 11 * s, 0, Math.PI, 0); c.fill();
    for (let i = -2; i <= 2; i++) R(x + i * 9 * s - 1, y - 9 * s, 2, 8 * s, '#5a3a1e');
    R(x - 30 * s, y - 2, 60 * s, 3 * s, '#5a3a1e');
    c.fillStyle = '#d8b27a'; c.beginPath(); c.ellipse(x - 20 * s, y - 2 * s, 8 * s, 5 * s, 0, 0, Math.PI * 2); c.fill();  /* tête */
    R(x - 24 * s, y - 4 * s, 2 * s, 2 * s, '#2b1a0e');
    R(x - 12 * s, y - 16 * s, 24 * s, 4 * s, '#6b4a2e');                      /* bateau */
    R(x - 1, y - 40 * s, 2, 24 * s, '#4a3220');
    const voile = (vx, vy, w, h) => { for (let i = 0; i < 4; i++) R(vx, vy + i * h / 4, w, h / 4, i % 2 ? '#f0d9a8' : '#e8572e'); };
    voile(x - 12 * s, y - 36 * s, 11 * s, 16 * s); voile(x + 2 * s, y - 38 * s, 12 * s, 18 * s);
    R(x + 5 * s, y - 32 * s, 4 * s, 4 * s, '#3a2412');
    R(x, y - 44 * s, 6 * s, 3 * s, '#e8232b');
  },

  facadeTortuga(x, sol, t) {
    const R = this.R.bind(this);
    R(x - 70, sol - 104, 380, 104, '#aab3bd');                                /* le hangar */
    for (let y = sol - 100; y < sol; y += 5) R(x - 70, y, 380, 1, '#98a2ad');
    R(x - 74, sol - 108, 388, 5, '#7d8893');
    R(x + 70, sol - 46, 100, 46, '#8fd0f0'); R(x + 70, sol - 48, 100, 3, '#2a8fb0');   /* entrée vitrée */
    for (let k = 0; k < 4; k++) R(x + 70 + k * 33, sol - 46, 2, 46, '#2a8fb0');
    R(x + 40, sol - 100, 160, 52, '#fff7ea'); R(x + 40, sol - 100, 160, 2, '#6b4a2e'); R(x + 40, sol - 50, 160, 2, '#6b4a2e');
    this.tortue(x + 70, sol - 58, 0.8);
    this.texte("L'ILE DE", x + 145, sol - 88, 7, '#5a3a1e');
    this.texte('TORTUGA', x + 145, sol - 70, 11, '#5a3a1e');
    const cols = ['#e8232b', '#1d1f26', '#ffffff'];
    for (let k = 0; k < 10; k++) {                                            /* fanions pirates */
      const fx = x - 50 + k * 34;
      this.c.fillStyle = cols[k % 3]; this.c.beginPath(); this.c.moveTo(fx, sol - 104); this.c.lineTo(fx + 12, sol - 104); this.c.lineTo(fx + 6, sol - 94 + Math.sin(t * 3 + k)); this.c.fill();
    }
  },

  /* espace des tout-petits : petite structure en pierre noire, toboggan bleu, cubes en mousse */
  coinPetits(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 70, 120, 70, '#2f3136');
    for (let y = sol - 66; y < sol; y += 8) for (let k = (y / 8) % 2 ? 0 : 6; k < 116; k += 12) R(x + 2 + k, y, 10, 6, '#3d4046');
    R(x + 16, sol - 50, 22, 26, '#1d1f24'); R(x + 26, sol - 50, 2, 26, '#2f3136');
    R(x + 120, sol - 96, 70, 96, '#8a5a34');                                 /* cabane en bois */
    for (let y = sol - 92; y < sol; y += 6) R(x + 120, y, 70, 1, '#74482a');
    R(x + 134, sol - 84, 20, 22, '#6b3a22'); R(x + 136, sol - 82, 16, 18, '#a8d8ee');
    for (let s = 0; s < 10; s++) R(x + 60 + s * 6, sol - 46 + s * 4, 10, 4, '#2f7fd8');   /* toboggan bleu */
    R(x + 196, sol - 60, 40, 30, '#ffffff'); R(x + 198, sol - 56, 36, 2, '#e8232b');   /* panneau des règles */
    for (let k = 0; k < 3; k++) { R(x + 200 + k * 12, sol - 50, 8, 8, '#e8232b'); R(x + 202 + k * 12, sol - 48, 4, 4, '#ffffff'); }
    R(x + 20, sol - 30, 22, 22, '#2fc27a'); R(x + 22, sol - 28, 18, 18, '#ffd23f');     /* panneau de jeu */
    for (let k = 0; k < 9; k++) R(x + 24 + (k % 3) * 5, sol - 26 + Math.floor(k / 3) * 5, 3, 3, ['#e8232b', '#2f7fd8', '#2fc27a'][k % 3]);
  },
  baleine(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    c.fillStyle = '#26282e'; c.beginPath(); c.ellipse(x, sol - 10, 22, 10, 0, Math.PI, 0); c.fill();
    R(x - 22, sol - 10, 44, 10, '#26282e'); R(x - 18, sol - 6, 30, 6, '#ffffff');
    R(x + 20, sol - 20, 6, 6, '#26282e'); R(x + 24, sol - 24, 6, 6, '#26282e');
    R(x - 12, sol - 14, 2, 2, '#ffffff');
    R(x - 6, sol - 26 - Math.abs(Math.sin(t * 3)) * 3, 2, 6, '#8fd0f0');     /* le jet d'eau */
    R(x + 40, sol - 14, 14, 14, '#5aa9ff'); R(x + 42, sol - 12, 10, 4, '#ffffff');   /* cubes */
    this.texte('5', x + 47, sol - 5, 7, '#e8232b');
    R(x + 56, sol - 12, 12, 12, '#ffd23f'); this.texte('x', x + 62, sol - 6, 7, '#e8232b');
  },

  /* la grande structure en bois : cabanes, filets, ailes rouges, bouées, pierres */
  structureBois(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    const poteau = (px, h) => R(px, sol - h, 3, h, '#6b4228');
    for (let k = 0; k <= 8; k++) poteau(x + k * 50, 124);
    for (const y of [sol - 124, sol - 84, sol - 44]) R(x, y, 403, 3, '#7a4a2c');
    for (let y = sol - 120; y < sol - 26; y += 4) R(x + 3, y, 400, 1, 'rgba(40,40,46,0.16)');   /* filets */
    for (let xx = x + 3; xx < x + 403; xx += 4) R(xx, sol - 120, 1, 94, 'rgba(40,40,46,0.12)');
    const cabane = (cx, cy, w, h) => {
      R(cx, cy, w, h, '#a06a3e'); for (let y = cy + 3; y < cy + h; y += 5) R(cx, y, w, 1, '#86552f');
      R(cx + w / 2 - 8, cy + 6, 16, 14, '#6b3a22'); R(cx + w / 2 - 6, cy + 8, 5, 5, '#2b2e35'); R(cx + w / 2 + 1, cy + 8, 5, 5, '#2b2e35');
      R(cx + w / 2 - 6, cy + 14, 5, 5, '#2b2e35'); R(cx + w / 2 + 1, cy + 14, 5, 5, '#2b2e35');
    };
    cabane(x + 10, sol - 124, 60, 40); cabane(x + 300, sol - 124, 56, 40);
    /* ailes rouges et tête de mort */
    const ax = x + 150, ay = sol - 112;
    for (const d of [-1, 1]) for (let k = 0; k < 6; k++) R(ax + d * (8 + k * 5) - (d < 0 ? 5 : 0), ay - k * 2, 5, 10 + (k % 2) * 3, '#d8232b');
    R(ax - 7, ay - 6, 14, 14, '#26282e'); R(ax - 5, ay, 10, 6, '#f2f2f2'); R(ax - 3, ay + 2, 2, 2, '#26282e'); R(ax + 1, ay + 2, 2, 2, '#26282e');
    /* bouées */
    for (const by of [sol - 74, sol - 58]) {
      c.strokeStyle = '#ffffff'; c.lineWidth = 3; c.beginPath(); c.arc(x + 230, by, 6, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = '#e8232b'; for (let q = 0; q < 4; q++) { c.beginPath(); c.arc(x + 230, by, 6, q * Math.PI / 2, q * Math.PI / 2 + 0.5); c.stroke(); }
    }
    /* grosses pierres grises */
    for (const [px, py, w, h] of [[200, 82, 16, 18], [218, 80, 14, 16], [204, 62, 18, 16], [240, 100, 18, 14]]) { R(x + px, sol - py, w, h, '#8f949b'); R(x + px + 2, sol - py + 2, w - 4, 2, '#a7acb3'); }
    /* guirlande de fanions à pois */
    for (let k = 0; k < 14; k++) {
      const fx = x + 20 + k * 26, fy = sol - 84 + Math.sin(k * 0.8) * 2;
      c.fillStyle = k % 2 ? '#1d1f26' : '#d8232b'; c.beginPath(); c.moveTo(fx, fy); c.lineTo(fx + 10, fy); c.lineTo(fx + 5, fy + 10); c.fill();
      R(fx + 4, fy + 2, 2, 2, '#ffffff');
    }
    for (let s = 0; s < 9; s++) R(x + 360 + s * 4, sol - 100 + s * 7, 10, 9, s % 2 ? '#ffd23f' : '#ff9a1a');   /* tube jaune */
  },

  panneauEscalade(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    c.fillStyle = '#ffd23f'; c.beginPath(); c.ellipse(x + 340, sol + 12, 260, 9, 0, 0, Math.PI * 2); c.fill();
    R(x + 10, sol - 120, 110, 18, '#7a3fc0'); R(x + 10, sol - 120, 110, 2, '#c9a6ff');
    this.texte('ESCALADE', x + 65, sol - 110, 8, '#ffffff');
    R(x + 20, sol - 102, 2, 24, '#9aa3ad'); R(x + 108, sol - 102, 2, 24, '#9aa3ad');
  },

  salleTrampo(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 110, 640, 84, '#4a4e57');
    for (let y = sol - 106; y < sol - 26; y += 6) R(x, y, 640, 2, '#3a3e46');
    R(x, sol - 30, 640, 4, '#e8232b');
    for (let k = 0; k < 4; k++) {                                       /* écrans et cibles */
      R(x + 60 + k * 150, sol - 92, 34, 22, '#1d1f24'); R(x + 63 + k * 150, sol - 89, 28, 16, Math.sin(t * 2 + k) > 0 ? '#3fae5a' : '#2f8fd8');
      R(x + 120 + k * 150, sol - 90, 16, 20, '#26282e'); R(x + 122 + k * 150, sol - 88, 12, 6, '#e8232b');
    }
    this.texte('TRAMPOLINES', x + 320, sol - 100, 7, '#ff8c3c');
  },

  drapeauPirate(x, sol, t) {
    const R = this.R.bind(this);
    R(x, 18, 1, 20, '#5b5f68');
    const o = Math.round(Math.sin(t * 2) * 1);
    R(x - 14, 38 + o, 28, 18, '#1d1f26'); R(x - 4, 42 + o, 8, 7, '#f2f2f2'); R(x - 3, 44 + o, 2, 2, '#1d1f26'); R(x + 1, 44 + o, 2, 2, '#1d1f26');
    R(x - 8, 51 + o, 16, 2, '#f2f2f2');
  },

  /* mât du bateau, avec la voile noire et le nid-de-pie */
  mat(x, sol, t) {
    const R = this.R.bind(this);
    R(x, 4, 4, sol - 4, '#6b4228');
    R(x - 30, 30, 64, 3, '#8a5a34');
    const o = Math.round(Math.sin(t * 1.5) * 1.5);
    R(x - 26, 33, 56, 30 + o, '#26282e');
    for (let k = 0; k < 4; k++) R(x - 26 + k * 15, 61 + o, 8, 3, '#e6dcc4');
    R(x - 5, 40, 14, 11, '#f2f2f2'); R(x - 3, 43, 3, 3, '#26282e'); R(x + 4, 43, 3, 3, '#26282e'); R(x - 6, 54, 16, 2, '#f2f2f2');
    R(x - 10, 6, 24, 6, '#8a5a34'); R(x - 10, 4, 24, 2, '#a87c47');
  },

  enseignePirates(x, sol, t) {
    const R = this.R.bind(this);
    R(x + 30, sol - 70, 3, 70, '#5a3a1e');
    R(x + 4, sol - 92, 56, 24, '#b08a3a'); R(x + 6, sol - 90, 52, 20, '#3a2a1e');
    R(x + 26, sol - 98, 12, 8, '#b08a3a');
    this.texte('PIRATES', x + 32, sol - 80, 6, '#e8c56a');
  },

  /* tour ronde : créneaux, fanions orange, barre du bateau et grand toboggan en spirale */
  tourRonde(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x + 66, sol - 64, 16, 64, '#f2f2f2');
    R(x + 30, sol - 70, 90, 6, '#8a5a34');
    R(x + 32, sol - 110, 86, 40, '#2b2e35');
    for (let y = sol - 108; y < sol - 70; y += 4) R(x + 32, y, 86, 1, 'rgba(255,255,255,0.08)');
    R(x + 30, sol - 122, 90, 12, '#e8d3a8');
    for (let k = 0; k < 8; k++) R(x + 31 + k * 11, sol - 128, 6, 6, '#e8d3a8');
    for (let k = 0; k < 9; k++) { c.fillStyle = '#ff7a1a'; c.beginPath(); c.moveTo(x + 32 + k * 10, sol - 110); c.lineTo(x + 42 + k * 10, sol - 110); c.lineTo(x + 37 + k * 10, sol - 100); c.fill(); }
    c.strokeStyle = '#a87c47'; c.lineWidth = 2; c.beginPath(); c.arc(x + 75, sol - 86, 9, 0, Math.PI * 2); c.stroke();
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4 + t * 0.3; R(x + 75 + Math.cos(a) * 11 - 1, sol - 86 + Math.sin(a) * 11 - 1, 2, 2, '#a87c47'); }
    /* toboggan orange en spirale */
    for (let s = 0; s < 22; s++) {
      const a = s * 0.55, sx = x + 140 + Math.cos(a) * 14, sy = sol - 100 + s * 4.3;
      R(sx - 6, sy, 13, 7, Math.cos(a) > 0 ? '#ff6a1a' : '#d84d10');
    }
  },

  /* fresque du bateau pirate derrière le volcan */
  volcanFond(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 104, 150, 78, '#8fd0f0');
    R(x + 30, sol - 50, 90, 16, '#6b4228'); R(x + 36, sol - 54, 78, 4, '#8a5a34');
    R(x + 72, sol - 100, 3, 50, '#4a3220');
    R(x + 48, sol - 96, 24, 34, '#f0e3c4'); R(x + 76, sol - 94, 26, 32, '#f0e3c4');
    for (let k = 0; k < 8; k++) R(x + 6 + k * 18, sol - 32, 12, 4, '#2f7fd8');
  },

  /* hélicoptères accrochés au rail rond, au-dessus du café */
  helicos(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x, 40, 420, 3, '#c9b98a'); R(x, 46, 420, 2, '#c9b98a');
    for (const px of [0, 140, 280, 418]) R(x + px, 40, 4, sol - 40, '#cfc2a0');
    const cols = ['#2fb0b8', '#3fae5a', '#ffd23f', '#3fae5a'];
    for (let k = 0; k < 4; k++) {
      const hx = x + 50 + k * 100 + Math.sin(t * 0.8 + k) * 6, hy = 62 + Math.sin(t * 1.3 + k) * 2;
      R(hx + 12, 48, 1, hy - 48, '#5b5f68');
      R(hx, hy, 28, 16, cols[k]); R(hx + 3, hy + 3, 10, 9, '#d8f3ff'); R(hx + 5, hy + 4, 2, 7, cols[k]); R(hx + 9, hy + 4, 2, 7, cols[k]);
      R(hx + 26, hy + 4, 14, 4, cols[k]); R(hx + 38, hy + 1, 3, 9, cols[k]);
      R(hx + 2, hy + 17, 24, 2, '#3a3e46');
      R(hx - 6 + Math.sin(t * 20) * 4, hy - 2, 36, 1, '#3a3e46');
    }
    for (let k = 0; k < 5; k++) { R(x + 30 + k * 90, 48, 1, 14, '#5b5f68'); R(x + 26 + k * 90, 62, 9, 4, '#e8b04a'); }   /* lampes */
  },
  comptoir(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 34, 90, 34, '#8a5a34'); R(x - 2, sol - 36, 94, 4, '#c9a27e');
    for (let k = 0; k < 6; k++) R(x + 6 + k * 14, sol - 30, 2, 26, '#74482a');
    R(x + 110, sol - 22, 40, 22, '#2f6fd8'); R(x + 110, sol - 24, 40, 3, '#d8f3ff');   /* congélateur à glaces */
    R(x + 116, sol - 18, 10, 12, '#f0e3c4'); R(x + 118, sol - 22, 6, 6, '#7a4a2c');
  },

  tortueFin(x, sol, t) {
    this.arcFin(x, sol, t);
    this.tortue(x, sol - 96 - Math.abs(Math.sin(t * 2)) * 3, 0.6);
  },

  /* trampoline (x = bord gauche à l'écran) : il s'enfonce quand on rebondit */
  trampoline(c, x, w, t) {
    this.c = c;
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    const creux = t < 0.25 ? Math.round(Math.sin(t / 0.25 * Math.PI) * 3) : 0;
    R(x, SOL - 6, w, 6, '#ff7a3c'); R(x, SOL - 6, w, 1, '#ffa06a');
    R(x + 4, SOL - 5 + creux, w - 8, 2, '#1d1f26');
    R(x + 4, SOL - 6 + creux, w - 8, 1, '#ffd23f');
    for (let k = 4; k < w - 4; k += 6) R(x + k, SOL - 3, 1, 3, '#d85a20');
    if (t < 0.4) this.texte('BOING', x + w / 2, SOL - 18 - t * 30, 5, '#ff7a3c');
  }
});

/* ---------------- Plateformes ---------------- */
const plateformeAvantTortuga = PB.decors.plateforme;
PB.decors.plateforme = function (c, p, camX, t) {
  this.c = c;
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
  const x = p.x - camX, y = Math.round(p.yAct !== undefined ? p.yAct : p.y), w = p.w;

  if (p.type === 'murEscalade') {                      /* mur d'escalade : chaque mur a son look */
    const fond = { prises: '#4a3fb0', labyrinthe: '#3fae3a', lumieres: '#c9ced6', boules: '#2f6fd8' }[p.look];
    R(x - 2, y - 4, w + 4, SOL - y + 4, '#ffd23f'); R(x, y, w, SOL - y, fond);
    if (p.look === 'prises') for (let k = 0; k < 16; k++) R(x + 3 + (k * 7) % (w - 6), y + 4 + k * 5.4, 3, 3, ['#ff6b6b', '#7bd389', '#ffd23f', '#5aa9ff'][k % 4]);
    else if (p.look === 'labyrinthe') for (let k = 0; k < 14; k++) { R(x + 2 + (k * 9) % (w - 8), y + 4 + k * 6, 8, 3, '#d8232b'); R(x + 2 + (k * 13) % (w - 4), y + 6 + k * 6, 3, 6, '#d8232b'); }
    else if (p.look === 'lumieres') for (let k = 0; k < 18; k++) R(x + 3 + (k * 11) % (w - 6), y + 3 + k * 5, 3, 2, Math.sin(t * 4 + k) > 0 ? ['#ff5ab4', '#6bf0ff', '#7dff6a', '#ffd23f'][k % 4] : '#ffffff');
    else for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? '#ffd23f' : '#e8232b'; c.beginPath(); c.arc(x + (k % 2 ? 7 : 16), y + 10 + k * 14, 6, 0, Math.PI * 2); c.fill(); }
    R(x + w / 2, 0, 1, y - 4, '#3a3e46');               /* la corde d'assurage */
    c.fillStyle = '#4a2f9a'; c.beginPath(); c.moveTo(x - 10, SOL); c.lineTo(x + w / 2, SOL - 16); c.lineTo(x + w + 10, SOL); c.fill();   /* coussin violet */
    R(x + w / 2 - 3, SOL - 9, 6, 4, '#ffffff');
    return;
  }
  if (p.type === 'blocMousse') {                       /* grand bloc de mousse de la salle de trampolines */
    for (let yy = y; yy < SOL; yy += 16) { R(x, yy, w, Math.min(16, SOL - yy), (yy - y) / 16 % 2 ? '#ff7a3c' : '#ffd23f'); R(x, yy, w, 1, 'rgba(0,0,0,0.15)'); }
    R(x, y, w, 2, '#ffffff');
    return;
  }
  if (p.type === 'coque') {                            /* coque du bateau pirate (on monte sur le pont) */
    R(x, y, w, 4, '#e8d3a8');
    R(x, y + 4, w, 30, '#6b3a22'); for (let yy = y + 8; yy < y + 34; yy += 6) R(x, yy, w, 1, '#5a2f1a');
    R(x, y + 34, w, 3, '#f2f2f2');
    R(x, y + 37, w, SOL - y - 37, '#d8282b'); R(x, y + 60, w, 2, '#f2f2f2');
    for (let k = 0; k < 4; k++) { c.fillStyle = '#f2f2f2'; c.beginPath(); c.arc(x + 40 + k * 44, y + 50, 6, 0, Math.PI * 2); c.fill(); c.fillStyle = '#5a6a7a'; c.beginPath(); c.arc(x + 40 + k * 44, y + 50, 4, 0, Math.PI * 2); c.fill(); }
    for (let k = 0; k < 7; k++) {                       /* vagues bleues au pied */
      const vx = x + 4 + k * 28;
      c.fillStyle = k % 2 ? '#2a4fb0' : '#4f8fe0'; c.beginPath(); c.arc(vx + 8, SOL - 6, 8 + (k % 3) * 2, Math.PI, 0); c.fill();
    }
    for (let k = 0; k < w; k += 12) R(x + k, y - 6, 6, 6, '#e8d3a8');   /* créneaux du pont */
    return;
  }
  if (p.type === 'toboggan' || p.type === 'rampe') {  /* pentes : toboggan orange ou volcan rayé */
    const haut = p.type === 'rampe' ? (k) => SOL - (SOL - y) * k : (k) => y + (SOL - y) * k;
    if (p.look === 'volcan' || p.type === 'rampe') {
      for (let i = 0; i < w; i++) {
        const sy = Math.round(haut(i / w));
        R(x + i, sy, 1, SOL - sy, Math.floor((i + (p.type === 'rampe' ? 0 : 5)) / 10) % 2 ? '#ff9a1a' : '#ffd23f');
      }
      for (let i = 0; i < w; i += 14) R(x + i + 3, Math.round(haut((i + 3) / w)) + 6, 2, 2, '#2f6fd8');
    } else {
      for (let i = 0; i < w; i += 2) {
        const sy = Math.round(haut(i / w));
        R(x + i, sy - 2, 2, 7, '#ff6a1a'); R(x + i, sy - 2, 2, 1, '#ffa06a');
      }
      for (let i = 20; i < w; i += 40) { const sy = Math.round(haut(i / w)); R(x + i, sy + 5, 3, SOL - sy - 5, '#6b4228'); }
    }
    return;
  }
  if (p.type === 'cubeMousse') {                       /* cubes en mousse empilés */
    const cols = [p.c, '#5aa9ff', '#ff6b8b', '#ffd23f'];
    for (let yy = SOL - w, k = 0; yy >= y - 1; yy -= w, k++) { R(x, yy, w, w, cols[k % 4]); R(x + 2, yy + 2, w - 4, w - 4, 'rgba(255,255,255,0.18)'); }
    this.texte(p.n, x + w / 2, y + w / 2 + 1, 8, '#e8232b');
    return;
  }
  if (p.type === 'cabaneBois') {                       /* toit d'une cabane en bois */
    R(x, y, w, SOL - y, '#a06a3e'); for (let yy = y + 4; yy < SOL; yy += 5) R(x, yy, w, 1, '#86552f');
    R(x - 2, y - 2, w + 4, 4, '#6b4228');
    R(x + w / 2 - 8, y + 10, 16, 14, '#6b3a22'); R(x + w / 2 - 6, y + 12, 12, 10, '#2b2e35');
    return;
  }
  if (p.type === 'canonTable') {                       /* table en pierre avec le canon et les boulets */
    R(x, y, w, 6, '#d8d6d0'); R(x, y + 6, w, 2, '#b4b0a8');
    for (const px of [2, w - 5]) R(x + px, y + 8, 3, SOL - y - 8, '#6b4228');
    for (let yy = y + 12; yy < SOL; yy += 4) R(x + 5, yy, w - 10, 1, 'rgba(40,40,46,0.25)');
    R(x + 10, y - 10, 22, 6, '#8f949b'); R(x + 30, y - 12, 6, 9, '#8f949b'); R(x + 10, y - 6, 14, 6, '#e0c48a');
    c.fillStyle = '#1d1f26'; for (const [bx, by] of [[44, -3], [50, -3], [47, -7]]) { c.beginPath(); c.arc(x + bx, y + by, 3, 0, Math.PI * 2); c.fill(); }
    return;
  }
  if (p.type === 'tableCafe') {                        /* table du café et sa chaise */
    R(x, y, w, 4, '#a68a6a'); R(x, y + 4, w, 1, '#7a5f45');
    R(x + w / 2 - 1, y + 5, 3, SOL - y - 5, '#2b2e35'); R(x + w / 2 - 6, SOL - 2, 13, 2, '#2b2e35');
    R(x + w + 4, SOL - 22, 2, 22, '#6b4228'); R(x + w + 4, SOL - 12, 10, 2, '#6b4228'); R(x + w + 12, SOL - 12, 2, 12, '#6b4228');
    return;
  }
  plateformeAvantTortuga.call(this, c, p, camX, t);
};

/* ---------------- Pièges et balles ---------------- */
Object.assign(PB.sprites, {
  /* crabe qui pince, posé par terre */
  crabe(c, x, sol, t) {
    this.c = c; const R = this.R.bind(this), p = Math.floor(t * 5) % 2;
    R(x - 6, sol - 7, 12, 6, '#e8402b'); R(x - 4, sol - 9, 8, 2, '#e8402b');
    R(x - 3, sol - 12, 1, 3, '#e8402b'); R(x + 2, sol - 12, 1, 3, '#e8402b'); R(x - 4, sol - 13, 2, 2, '#ffffff'); R(x + 2, sol - 13, 2, 2, '#ffffff');
    R(x - 3, sol - 13, 1, 1, '#1d1f26'); R(x + 3, sol - 13, 1, 1, '#1d1f26');
    R(x - 11, sol - 10 - p, 4, 4, '#ff5a3a'); R(x + 7, sol - 10 - p, 4, 4, '#ff5a3a');
    R(x - 10, sol - 11 - p * 2, 2, 2, '#ff5a3a'); R(x + 8, sol - 11 - p * 2, 2, 2, '#ff5a3a');
    for (const d of [-5, -2, 2, 5]) R(x + d, sol - 2, 1, 2, '#c0301e');
  },
  /* boulet de canon qui rebondit */
  boulet(c, x, cy, t) {
    this.c = c;
    c.fillStyle = '#1d1f26'; c.beginPath(); c.arc(x, cy, 6, 0, Math.PI * 2); c.fill();
    this.R(x - 3, cy - 4, 2, 2, '#5b5f68');
    this.R(x + 3, cy - 8, 1, 3, '#a87c47');
    if (Math.floor(t * 12) % 2) this.R(x + 3, cy - 10, 2, 2, '#ffd23f');
  },
  /* perroquet pirate qui vole bas (on se baisse) */
  perroquet(c, x, cy, t) {
    this.c = c; const R = this.R.bind(this), aile = Math.sin(t * 10) > 0;
    R(x - 5, cy - 3, 10, 6, '#e8232b'); R(x + 3, cy - 6, 6, 6, '#e8232b'); R(x + 8, cy - 4, 3, 3, '#ffd23f'); R(x + 6, cy - 5, 1, 1, '#1d1f26');
    R(x - 10, cy - 1, 6, 2, '#2f6fd8'); R(x - 9, cy + 1, 5, 1, '#ffd23f');
    if (aile) { R(x - 3, cy - 9, 7, 6, '#3fae5a'); R(x - 3, cy - 10, 4, 2, '#2f6fd8'); }
    else { R(x - 3, cy + 3, 7, 5, '#3fae5a'); R(x - 3, cy + 7, 4, 2, '#2f6fd8'); }
  },
  /* noix de coco qui tombe… */
  cocoTombe(c, x, bas) {
    this.c = c;
    c.fillStyle = '#6b4228'; c.beginPath(); c.arc(x, bas - 6, 6, 0, Math.PI * 2); c.fill();
    this.R(x - 2, bas - 9, 1, 1, '#2b1a0e'); this.R(x + 1, bas - 9, 1, 1, '#2b1a0e'); this.R(x - 1, bas - 7, 1, 1, '#2b1a0e');
    this.R(x - 4, bas - 10, 2, 1, '#8a5a34');
  },
  /* … et cassée par terre */
  cocoSol(c, x, sol) {
    this.c = c; const R = this.R.bind(this);
    R(x - 9, sol - 5, 7, 5, '#6b4228'); R(x - 8, sol - 5, 5, 2, '#f6f2e6');
    R(x + 2, sol - 5, 7, 5, '#6b4228'); R(x + 3, sol - 5, 5, 2, '#f6f2e6');
  },
  /* balles colorées de la piscine à balles */
  balles(c, x, y, r, n) {
    const cols = ['#e8232b', '#ffd23f', '#2f8fd8', '#3fae5a'];
    c.fillStyle = cols[n % 4]; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    this.c = c; this.R(x - 1, y - r + 1, 2, 1, '#ffffff');
  },
  /* en train de grimper : bras levés, petit balancement */
  grimpeur(c, id, cx, pied, f, tenue) {
    joueurAvantTortuga.call(this, c, id, cx, pied + (f % 2), f, 'saut', tenue);
    this.c = c;
    const haut = (PB.CONFIG.PERSOS[id] || {}).haut || 32;
    this.R(cx + 3, pied - haut - 2 + (f % 2 ? 0 : 3), 3, 3, '#e8b88a');
    this.R(cx + 3, pied - haut + 5 + (f % 2 ? 3 : 0), 3, 3, '#e8b88a');
  }
});
const projectileAvantTortuga = PB.sprites.projectile, bonusAvantTortuga = PB.sprites.bonus, joueurAvantTortuga = PB.sprites.joueur;
PB.sprites.joueur = function (c, id, cx, pied, f, etat, tenue) {
  if (etat === 'grimpe') return this.grimpeur(c, id, cx, pied, f, tenue);
  return joueurAvantTortuga.call(this, c, id, cx, pied, f, etat, tenue);
};
PB.sprites.projectile = function (c, x, y, a, age) {
  if (a.type !== 'balles') return projectileAvantTortuga.call(this, c, x, y, a, age);
  this.c = c;
  for (let k = 1; k < 4; k++) this.R(x - k * 5, y + k, 2, 1, 'rgba(255,255,255,0.6)');
  this.balles(c, x, y, 4, Math.floor(x / 7));
};
PB.sprites.bonus = function (c, x, y, type, t) {
  if (type !== 'balles') return bonusAvantTortuga.call(this, c, x, y, type, t);
  this.c = c;
  y = Math.round(y + Math.sin(t * 3) * 2);
  c.fillStyle = 'rgba(90,169,255,0.4)'; c.beginPath(); c.arc(x, y, 11 + Math.sin(t * 5), 0, Math.PI * 2); c.fill();
  this.balles(c, x - 4, y + 2, 4, 0); this.balles(c, x + 4, y + 2, 4, 1); this.balles(c, x, y - 4, 4, 2);
};

/* pièges de Tortuga : crabes, boulets de canon, perroquets, noix de coco */
PB.jeu.piegeTortuga = function (c, o, sx, P, tombeY) {
  const S = PB.sprites;
  if (o.t === 'cornet') S.crabe(c, sx, o.sol, P.t + o.x);
  else if (o.t === 'ballon') { const cy = this.hautBallon(o, P); S.ombre(c, sx, o.sol, 6 - (o.sol - cy) / 8); S.boulet(c, sx, cy, P.t + o.x); }
  else if (o.t === 'ballonVol') S.perroquet(c, sx, o.sol - 20 + Math.sin(P.t * 2 + o.x) * 1.5, P.t * 1.5 + o.x);
  else if (o.t === 'glace') {
    if (o.pose) S.cocoSol(c, sx, o.sol);
    else { S.ombre(c, sx, o.sol, 4); S.cocoTombe(c, sx, tombeY); }
  }
};

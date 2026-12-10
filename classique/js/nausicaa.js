/* =========================================================
   NAUSICAÁ 🐠 : aquariums, tunnel sous l'eau, lagon,
   manchots et otaries dehors… et des requins ! 🦈
   (inspiré des photos, en version pixel simplifiée)  ✏️
   ========================================================= */
window.PB = window.PB || {};

/* ---------------- Fonds des zones (motifs) ---------------- */
Object.assign(PB.decors, {
  /* grand hall blanc : grandes lettres et anneaux de lumière */
  motif_hall(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    for (let x = Math.floor((camX * 0.7 + a) / 140) * 140; x - camX * 0.7 < b + 140; x += 140) {
      const sx = x - camX * 0.7;
      c.strokeStyle = '#d6dde6'; c.lineWidth = 2; c.beginPath(); c.ellipse(sx + 60, 26, 26, 5, 0, 0, Math.PI * 2); c.stroke();
      R(sx + 10, 40, 2, SOL - 66, '#e2e8ef');
    }
    c.restore();
  },
  /* tunnel : de l'eau tout autour, des rayons de lumière et les arches de verre */
  motif_tunnel(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    const g = c.createLinearGradient(0, 0, 0, SOL); g.addColorStop(0, '#5fc4d8'); g.addColorStop(1, '#0d3f74');
    c.fillStyle = g; c.fillRect(a, 0, b - a, SOL);
    for (let k = 0; k < 6; k++) {                              /* rayons de soleil */
      const rx = ((k * 97 - camX * 0.2) % (b - a + 60) + (b - a + 60)) % (b - a + 60) + a - 30;
      c.fillStyle = 'rgba(255,255,255,0.08)'; c.beginPath(); c.moveTo(rx, 0); c.lineTo(rx + 14, 0); c.lineTo(rx + 40, SOL); c.lineTo(rx + 22, SOL); c.fill();
    }
    for (let x = Math.floor((camX * 0.4 + a) / 50) * 50; x - camX * 0.4 < b + 50; x += 50) {   /* rochers au fond */
      const sx = x - camX * 0.4, h = 18 + ((x / 50) % 3 + 3) % 3 * 8;
      R(sx, SOL - 26 - h, 46, h, '#2c5f6e'); R(sx + 4, SOL - 28 - h, 30, 4, '#3a7480');
    }
    for (let k = 0; k < 14; k++) {                             /* petits poissons */
      const fx = ((k * 61 + t * (12 + k % 4 * 6) - camX * 0.5) % (b - a + 40) + (b - a + 40)) % (b - a + 40) + a - 20, fy = 20 + (k * 37) % 90;
      R(fx, fy, 4, 2, k % 3 ? '#cfe8f5' : '#ffd23f'); R(fx - 2, fy - 1, 2, 4, k % 3 ? '#a8cfe3' : '#ffb000');
    }
    c.strokeStyle = 'rgba(220,235,245,0.55)'; c.lineWidth = 2;      /* arches du tunnel */
    for (let x = Math.floor((camX + a) / 120) * 120; x < camX + b + 120; x += 120) { c.beginPath(); c.arc(x - camX, SOL, 118, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); }
    c.restore();
  },
  /* grand bassin vu à travers une immense vitre */
  motif_bassin(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    const g = c.createLinearGradient(0, 0, 0, SOL); g.addColorStop(0, '#2f8fd8'); g.addColorStop(1, '#0d3a6a');
    c.fillStyle = g; c.fillRect(a, 6, b - a, SOL - 34);
    for (let x = Math.floor((camX * 0.5 + a) / 70) * 70; x - camX * 0.5 < b + 70; x += 70) {
      const sx = x - camX * 0.5, h = 22 + ((x / 70) % 3 + 3) % 3 * 10;
      R(sx, SOL - 28 - h, 30, h, '#1f4f78'); R(sx + 30, SOL - 40 - h / 2, 22, h / 2 + 12, '#244f72');
    }
    for (let k = 0; k < 24; k++) {                             /* banc de poissons */
      const fx = ((k * 23 + t * 18 - camX * 0.6) % (b - a + 30) + (b - a + 30)) % (b - a + 30) + a - 15, fy = 40 + Math.sin(k + t) * 8 + (k % 5) * 6;
      R(fx, fy, 3, 1, '#bfe3f2');
    }
    R(a, 0, b - a, 6, '#1d2433'); R(a, SOL - 30, b - a, 4, '#1d2433');
    c.restore();
  },
  /* lagon : falaise de rochers couverte de plantes qui pendent */
  motif_jungle(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    for (let x = Math.floor((camX * 0.8 + a) / 30) * 30; x - camX * 0.8 < b + 30; x += 30) {
      const sx = x - camX * 0.8, k = ((x / 30) % 7 + 7) % 7;
      R(sx, 20, 30, SOL - 46, k % 2 ? '#8e938c' : '#7f857d');
      R(sx + 4, 30 + k * 9, 20, 2, '#6f756d');
      for (let v = 0; v < 3; v++) {                        /* lianes */
        const vx = sx + 4 + v * 9, l = 30 + ((k + v * 3) % 5) * 12;
        for (let y = 20; y < 20 + l; y += 3) R(vx + Math.sin(t * 1.5 + y * 0.1 + v) * 1.5, y, 3, 3, (y + v) % 9 < 3 ? '#3f8f3a' : (v === 2 && k % 3 === 0 ? '#6a4c8a' : '#2f7a34'));
      }
    }
    c.restore();
  },
  /* dehors : ciel, mer, plage et vitres du bâtiment */
  motif_mer(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    for (let k = Math.floor((camX * 0.3 + a) / 130) - 1; k * 130 - camX * 0.3 < b + 60; k++) {
      const nx = k * 130 - camX * 0.3, ny = 12 + ((k * 3) % 4 + 4) % 4 * 6;
      R(nx, ny, 30, 6, '#ffffff'); R(nx + 6, ny - 4, 16, 4, '#ffffff');
    }
    R(a, 78, b - a, 30, '#2f8fd8');                          /* la mer */
    for (let x = Math.floor((camX * 0.5 + a) / 12) * 12; x - camX * 0.5 < b; x += 12) R(x - camX * 0.5 + Math.sin(t * 2 + x) * 2, 84 + (x * 7) % 18, 5, 1, '#8fd0f5');
    R(a, 106, b - a, 18, '#ecd9a8');                         /* la plage */
    c.restore();
  },
  /* salle noire et immense écran d'aquarium */
  motif_salleNoire(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    for (let x = Math.floor((camX + a) / 60) * 60; x < camX + b; x += 60) R(x - camX, 10, 3, 3, '#ffe9a8');
    c.restore();
  }
});

/* ---------------- Sols et plafonds ---------------- */
const couleurSolAvantNausicaa = PB.decors.couleurSol, solAvantNausicaa = PB.decors.sol, plafondAvantNausicaa = PB.decors.plafond;
PB.decors.couleursNausicaa = { blanc: '#dfe6ee', moquetteBleue: '#24305e', planches: '#a8774a', rocheBeige: '#d9c6a2', sable: '#c98f5a', noir: '#1a1f2c' };
PB.decors.couleurSol = function (z) { return this.couleursNausicaa[z.sol] || couleurSolAvantNausicaa.call(this, z); };
PB.decors.sol = function (z, a, b, camX, H, t) {
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL, col = this.couleursNausicaa[z.sol];
  if (!col) return solAvantNausicaa.call(this, z, a, b, camX, H, t);
  R(a, SOL, b - a, H - SOL, col);
  if (z.sol === 'moquetteBleue') for (let x = Math.floor((camX + a) / 50) * 50; x < camX + b; x += 50) { this.c.fillStyle = '#ffd23f'; this.c.beginPath(); this.c.ellipse(x - camX, SOL + 14, 8, 3, 0, 0, Math.PI * 2); this.c.fill(); }
  else if (z.sol === 'planches') for (let x = Math.floor((camX + a) / 14) * 14; x < camX + b; x += 14) R(x - camX, SOL, 1, H - SOL, '#8a5f38');
  else if (z.sol === 'blanc') { R(a, SOL + 6, b - a, 1, '#ffffff'); }
  else if (z.sol === 'rocheBeige' || z.sol === 'sable') for (let x = Math.floor((camX + a) / 20) * 20; x < camX + b; x += 20) { R(x - camX, SOL + 8 + (x % 3) * 5, 14, 2, 'rgba(0,0,0,0.1)'); }
  R(a, SOL, b - a, 2, 'rgba(255,255,255,0.25)');
};
PB.decors.plafond = function (type, a, b, camX, t) {
  const R = this.R.bind(this);
  if (type === 'spots') {                                 /* poutres noires et spots bleus */
    R(a, 0, b - a, 6, '#1d2433');
    for (let x = Math.ceil((camX + a) / 40) * 40; x < camX + b; x += 40) { R(x - camX - 5, 6, 10, 4, '#3a4256'); R(x - camX - 4, 10, 8, 2, '#9fe0ff'); }
  } else if (type === 'voiles') {                         /* voiles bleu-vert qui pendent */
    R(a, 0, b - a, 4, '#2b2e35');
    for (let x = Math.floor((camX + a) / 34) * 34; x < camX + b; x += 34) { const sx = x - camX; R(sx, 6 + (x % 3) * 3, 30, 9, x % 68 ? '#2f8f96' : '#4aa6ad'); }
    for (let x = Math.ceil((camX + a) / 26) * 26; x < camX + b; x += 26) { R(x - camX - 4, 18, 8, 4, '#3a4256'); R(x - camX - 3, 22, 6, 2, '#bfe7ff'); }
  } else plafondAvantNausicaa.call(this, type, a, b, camX, t);
};

/* ---------------- L'eau ---------------- */
Object.assign(PB.decors, {
  /* derrière le joueur : l'eau, le sable, les algues */
  eauFond(c, x, w, H, t) {
    this.c = c;
    const R = this.R.bind(this), C = PB.CONFIG, SOL = C.SOL, top = C.EAU_HAUT;
    R(x, SOL, w, H - SOL, '#e6d3a0');
    for (let k = 3; k < w; k += 9) R(x + k, SOL + 4 + (k * 7) % 20, 3, 1, '#cdb87f');
    const g = c.createLinearGradient(0, top, 0, SOL); g.addColorStop(0, 'rgba(70,180,230,0.55)'); g.addColorStop(1, 'rgba(15,80,150,0.7)');
    c.fillStyle = g; c.fillRect(x, top, w, SOL - top);
    for (let k = 10; k < w - 6; k += 26) {                    /* algues qui ondulent */
      for (let y = 0; y < 22 + (k % 3) * 6; y += 3) R(x + k + Math.sin(t * 2 + y * 0.2 + k) * 2, SOL - y - 3, 3, 3, k % 4 ? '#2f9a5a' : '#c94a7a');
    }
    for (let k = 0; k < 4; k++) {                             /* poissons */
      const fx = x + ((k * 83 + t * 20) % w), fy = top + 20 + k * 18;
      R(fx, fy, 5, 3, ['#ffd23f', '#ff7a3c', '#ffffff', '#5aa9ff'][k]); R(fx - 2, fy - 1, 2, 5, ['#ffb000', '#e85a20', '#cfe8f5', '#2f6fd8'][k]);
    }
    for (const bx of [x, x + w - 2]) R(bx, top - 6, 2, SOL - top + 6, 'rgba(220,240,255,0.8)');   /* vitres du bassin */
  },
  /* devant le joueur : un voile d'eau, la surface qui bouge et des bulles */
  eauDevant(c, x, w, H, t) {
    this.c = c;
    const R = this.R.bind(this), C = PB.CONFIG, SOL = C.SOL, top = C.EAU_HAUT;
    R(x, top, w, SOL - top, 'rgba(80,170,235,0.16)');
    for (let k = 0; k < w; k += 4) R(x + k, top + Math.round(Math.sin(t * 3 + k * 0.15) * 1.5), 4, 2, 'rgba(230,248,255,0.8)');
    for (let k = 0; k < Math.floor(w / 30); k++) {
      const by = SOL - ((t * 26 + k * 37) % (SOL - top));
      R(x + 8 + k * 30 + Math.sin(t * 3 + k) * 2, by, 2, 2, 'rgba(255,255,255,0.7)');
    }
  }
});

/* ---------------- Décors ---------------- */
Object.assign(PB.decors, {
  poisson(x, y, col, dir) {
    const R = this.R.bind(this);
    R(x, y, 6, 3, col); R(dir > 0 ? x - 2 : x + 6, y - 1, 2, 5, col); R(dir > 0 ? x + 4 : x + 1, y, 1, 1, '#1d1f26');
  },
  /* un manchot : dos noir, ventre blanc, bande noire */
  manchot(x, sol, t, k) {
    const R = this.R.bind(this), d = Math.floor(t * 4 + k) % 2;
    R(x - 3, sol - 14, 7, 12, '#1d1f26'); R(x - 2, sol - 11, 5, 8, '#f2f2f2'); R(x - 2, sol - 8, 5, 1, '#1d1f26');
    R(x - 2, sol - 17, 5, 4, '#1d1f26'); R(x - 1, sol - 16, 3, 2, '#f2f2f2'); R(x + 2, sol - 15, 2, 1, '#1d1f26');
    R(x - 3 + d, sol - 2, 2, 2, '#1d1f26'); R(x + 1 - d, sol - 2, 2, 2, '#1d1f26');
    R(x - 4, sol - 12 + d, 1, 6, '#1d1f26'); R(x + 4, sol - 12 + (1 - d), 1, 6, '#1d1f26');
  },
  /* une otarie (assise, la tête vers le ciel) */
  otarie(x, sol, t, k) {
    const R = this.R.bind(this), h = Math.round(Math.sin(t * 2 + k) * 1);
    R(x - 10, sol - 6, 16, 6, '#5a3c28'); R(x + 2, sol - 14, 7, 10, '#5a3c28'); R(x + 5, sol - 20 + h, 6, 7, '#5a3c28');
    R(x + 10, sol - 18 + h, 3, 2, '#3a2618'); R(x + 7, sol - 19 + h, 1, 1, '#1d1f26');
    R(x - 13, sol - 3, 4, 3, '#4a3020'); R(x + 1, sol - 2, 6, 2, '#4a3020');
  },

  facadeNausicaa(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x - 60, sol - 110, 360, 110, '#cfe3ef');                /* grandes vitres */
    for (let k = 0; k < 13; k++) R(x - 60 + k * 30, sol - 110, 2, 110, '#8aa6b8');
    for (let y = sol - 100; y < sol; y += 22) R(x - 60, y, 360, 2, '#8aa6b8');
    R(x - 64, sol - 116, 368, 6, '#5f7d90');
    R(x + 200, sol - 104, 70, 104, '#16406e');                 /* la grande colonne bleue */
    for (let k = 0; k < 7; k++) this.poisson(x + 208 + (k * 23) % 54, sol - 96 + k * 13, '#bfe3f2', -1);
    c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.beginPath(); c.arc(x + 235, sol - 70, 12, 0, Math.PI * 2); c.stroke();
    this.poisson(x + 229, sol - 72, '#ffffff', -1);
    this.factice('AQUARIUM', x + 235, sol - 46, 7, '#ffffff');
    R(x + 40, sol - 40, 90, 40, '#7fb9d6'); R(x + 40, sol - 42, 90, 3, '#16406e');   /* entrée */
    R(x + 84, sol - 40, 2, 40, '#16406e');
    for (let k = 0; k < 6; k++) R(x - 40 + k * 14, sol - 6 - Math.abs(Math.sin(t * 2 + k)) * 2, 8, 4, '#2f8fd8');   /* vaguelettes du parvis */
  },

  hallRivages(x, sol, t) {
    const R = this.R.bind(this);
    R(x + 20, sol - 116, 300, 70, '#e6ebf1');
    this.factice('BIENVENUE', x + 170, sol - 98, 12, '#c2cad3');
    this.factice('SOUS LA MER', x + 170, sol - 72, 12, '#c2cad3');
    R(x + 330, sol - 110, 30, 110, '#16406e');
    for (let k = 0; k < 6; k++) this.poisson(x + 334 + (k * 9) % 20, sol - 100 + k * 16, '#bfe3f2', -1);
    R(x + 380, sol - 70, 44, 30, '#1d2433'); R(x + 383, sol - 67, 38, 24, '#2f6fd8');   /* écran */
    this.factice('MER', x + 402, sol - 55, 6, '#ffffff');
  },
  raieManta(x, sol, t) {
    const R = this.R.bind(this), c = this.c, mx = x + Math.sin(t * 0.4) * 60, my = 44 + Math.sin(t * 0.8) * 6, a = Math.sin(t * 2) * 4;
    c.fillStyle = '#2b3a52'; c.beginPath(); c.moveTo(mx - 34, my - a); c.lineTo(mx, my - 8); c.lineTo(mx + 34, my - a); c.lineTo(mx + 6, my + 10); c.lineTo(mx - 6, my + 10); c.fill();
    R(mx - 1, my + 10, 2, 22, '#2b3a52');
    R(mx - 6, my - 2, 3, 2, '#e8f4ff'); R(mx + 3, my - 2, 3, 2, '#e8f4ff');
  },
  bancPoissons(x, sol, t) {
    for (let k = 0; k < 30; k++) this.poisson(x + Math.sin(t * 0.6 + k * 0.3) * 70 + (k % 6) * 10, 50 + (k * 7) % 40 + Math.sin(t + k) * 3, k % 4 ? '#cfe8f5' : '#ffd23f', 1);
  },
  grandeVitre(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    const mx = x + 300 + Math.sin(t * 0.3) * 120, my = 60 + Math.sin(t * 0.7) * 5, a = Math.sin(t * 1.6) * 5;   /* raie qui passe */
    c.fillStyle = '#d6e9f7'; c.beginPath(); c.moveTo(mx - 30, my - a); c.lineTo(mx, my - 8); c.lineTo(mx + 30, my - a); c.lineTo(mx + 5, my + 9); c.lineTo(mx - 5, my + 9); c.fill();
    R(mx - 1, my + 9, 2, 18, '#d6e9f7');
    for (let k = 0; k < 5; k++) {                              /* spectateurs assis (silhouettes) */
      const px = x + 40 + k * 22;
      R(px, sol - 40, 10, 12, '#141a28'); R(px + 2, sol - 47, 6, 7, '#141a28');
    }
    R(x + 88, sol - 56, 2, 10, '#141a28');
  },
  panneauRequin(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    for (const px of [x, x + 500]) {
      R(px, sol - 50, 2, 50, '#6b4228');
      c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(px + 1, sol - 70); c.lineTo(px + 15, sol - 56); c.lineTo(px + 1, sol - 42); c.lineTo(px - 13, sol - 56); c.fill();
      R(px - 6, sol - 57, 12, 3, '#1d1f26'); R(px - 1, sol - 61, 3, 4, '#1d1f26');
    }
  },
  barque(x, sol, t) {
    const R = this.R.bind(this), y = PB.CONFIG.EAU_HAUT - 6 + Math.round(Math.sin(t * 1.5));
    R(x, y, 50, 6, '#ffffff'); R(x + 4, y + 6, 42, 2, '#ffffff'); R(x, y, 50, 1, '#2f6fd8');
    R(x + 14, y - 3, 14, 3, '#ff7a3c');
  },
  cabaneLagon(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 70, 70, 4, '#b3412b');
    R(x + 4, sol - 66, 62, 40, '#a8774a'); for (let k = 0; k < 6; k++) R(x + 8 + k * 10, sol - 62, 6, 32, '#8a5f38');
    R(x + 4, sol - 26, 3, 26, '#6b4228'); R(x + 63, sol - 26, 3, 26, '#6b4228');
    R(x + 30, sol - 76, 10, 6, '#ffe9a8');
  },
  aquariumsColonnes(x, sol, t) {
    const R = this.R.bind(this);
    for (let k = 0; k < 4; k++) {
      const px = x + 140 + k * 140;
      R(px, sol - 110, 40, 110, '#ffffff'); R(px + 2, sol - 72, 36, 26, '#3f8fe0');
      for (let n = 0; n < 4; n++) R(px + 5 + n * 8, sol - 52 - (n % 2) * 6, 5, 6 + (n % 2) * 6, ['#7dffa0', '#ff8fb8', '#ffd23f', '#9fe0ff'][n]);
      this.poisson(px + 10 + Math.sin(t + k) * 8, sol - 66, '#ff7a3c', 1);
      R(px + 2, sol - 50, 36, 4, '#f2f2f2');
    }
    this.c.strokeStyle = '#f2f2f2'; this.c.lineWidth = 2; this.c.beginPath(); this.c.ellipse(x + 420, 30, 30, 5, 0, 0, Math.PI * 2); this.c.stroke();
  },
  enclosManchots(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x + 20, sol - 60, 420, 34, '#f0efe9');                  /* le mur blanc de l'enclos */
    c.fillStyle = '#d9c6a2'; c.beginPath(); c.ellipse(x + 90, sol - 26, 60, 26, 0, Math.PI, 0); c.fill();   /* rochers */
    c.beginPath(); c.ellipse(x + 380, sol - 26, 50, 20, 0, Math.PI, 0); c.fill();
    const caisse = (cx, cy, w, h) => { R(cx, cy, w, h, '#c9a46a'); R(cx + 2, cy + 2, w - 4, 2, '#a8844e'); R(cx + w / 2 - 5, cy + h - 10, 10, 10, '#3a2a1e'); R(cx - 2, cy - 2, w + 4, 3, '#b8925a'); };
    caisse(x + 170, sol - 56, 34, 30); caisse(x + 300, sol - 46, 30, 20);
    R(x + 240, 0, 2, sol - 44, '#ffd23f');                    /* la chaîne jaune et noire */
    for (let y = 0; y < sol - 44; y += 6) R(x + 239, y, 4, 3, '#1d1f26');
    R(x + 232, sol - 44, 18, 3, '#e8742c');
    const pos = [[70, 52], [110, 48], [190, 26], [280, 30], [330, 26], [395, 44]];
    pos.forEach(([px, py], k) => this.manchot(x + px + Math.sin(t * 0.5 + k) * 3, sol - py, t, k));
  },
  batimentVitre(x, sol, t) {
    const R = this.R.bind(this);
    R(x + 40, 14, 170, 92, '#bfdcf0');
    for (let k = 0; k < 8; k++) R(x + 40 + k * 22, 14, 2, 92, '#7f9cb0');
    for (let y = 30; y < 106; y += 18) R(x + 40, y, 170, 2, '#7f9cb0');
    R(x + 210, 30, 110, 76, '#6b5a4a'); R(x + 214, 46, 102, 4, '#8a7a6a');
    for (let k = 0; k < 5; k++) R(x + 216 + k * 20, 52, 2, 20, '#8a7a6a');
  },
  otariesBassin(x, sol, t) {
    /* des otaries qui nagent dans le bassin (derrière le joueur) */
    const R = this.R.bind(this);
    for (let k = 0; k < 2; k++) {
      const ox = x + 60 + k * 140 + Math.sin(t * 0.7 + k * 2) * 40, oy = 90 + Math.sin(t * 1.2 + k) * 10;
      R(ox, oy, 22, 7, '#4a3020'); R(ox + 20, oy - 3, 7, 6, '#4a3020'); R(ox - 4, oy + 2, 5, 3, '#3a2618'); R(ox + 24, oy - 2, 1, 1, '#ffffff');
    }
  },
  ecranGeant(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x + 40, 18, 560, 100, '#0d3f86');
    const g = c.createLinearGradient(0, 18, 0, 118); g.addColorStop(0, '#2f6fe0'); g.addColorStop(1, '#2fd0c0');
    c.fillStyle = g; c.fillRect(x + 42, 20, 556, 96);
    for (let k = 0; k < 8; k++) R(x + 60 + k * 70, 96 - (k % 3) * 8, 40, 20 + (k % 3) * 8, '#1f4f9a');
    const mx = x + 320 + Math.sin(t * 0.35) * 200, my = 50 + Math.sin(t) * 6, a = Math.sin(t * 2) * 5;
    c.fillStyle = '#16233a'; c.beginPath(); c.moveTo(mx - 26, my - a); c.lineTo(mx, my - 7); c.lineTo(mx + 26, my - a); c.lineTo(mx + 5, my + 8); c.lineTo(mx - 5, my + 8); c.fill();
    for (let k = 0; k < 12; k++) this.poisson(x + 80 + ((k * 47 + t * 15) % 480), 40 + (k * 13) % 50, '#cfe8f5', 1);
  },
  arcNausicaa(x, sol, t) {
    this.arcFin(x, sol, t);
    const c = this.c; c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.beginPath(); c.arc(x, sol - 104, 10, 0, Math.PI * 2); c.stroke();
    this.poisson(x - 5, sol - 106, '#ffffff', -1);
  }
});

/* ---------------- Plateformes ---------------- */
const plateformeAvantNausicaa = PB.decors.plateforme;
PB.decors.plateforme = function (c, p, camX, t) {
  this.c = c;
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
  const x = p.x - camX, y = Math.round(p.yAct !== undefined ? p.yAct : p.y), w = p.w;
  if (p.type === 'colonneAquarium') {                  /* petit aquarium de corail sur une colonne blanche */
    R(x, y, w, SOL - y, '#ffffff'); R(x, y, w, 2, '#e2e8ef');
    R(x + 2, y + 6, w - 4, 20, '#3f8fe0');
    for (let n = 0; n < 4; n++) R(x + 4 + n * 8, y + 20 - (n % 2) * 6, 5, 6 + (n % 2) * 6, ['#7dffa0', '#ff8fb8', '#ffd23f', '#9fe0ff'][n]);
    R(x + 2, y + 24, w - 4, 2, '#e8dcc0');
    this.poisson(x + 10 + Math.sin(t * 1.5 + p.x) * 8, y + 12, '#ff7a3c', 1);
    return;
  }
  if (p.type === 'bancTunnel' || p.type === 'gradin') {
    R(x, y, w, 4, '#d8b27a'); R(x, y + 4, w, SOL - y - 4, p.type === 'gradin' ? '#3a3f4e' : '#1d2433');
    R(x, y + 4, w, 1, '#9a7a4a');
    return;
  }
  if (p.type === 'ponton') {                            /* ponton en bois au-dessus du lagon */
    R(x - 2, y, w + 4, 4, '#b8865a'); for (let k = 0; k < w; k += 6) R(x + k, y, 1, 4, '#8a5f38');
    R(x + 4, y + 4, 3, SOL - y - 4, '#6b4228'); R(x + w - 7, y + 4, 3, SOL - y - 4, '#6b4228');
    R(x, y - 10, 2, 10, '#c9d6e0'); R(x + w - 2, y - 10, 2, 10, '#c9d6e0'); R(x, y - 10, w, 1, '#c9d6e0');
    return;
  }
  if (p.type === 'corail') {                            /* rocher de corail sous l'eau */
    R(x, y + 4, w, SOL - y - 4, '#8a6a7a');
    R(x + 2, y, w - 4, 6, '#e86a8a');
    for (let k = 0; k < w; k += 6) R(x + k, y - 4 - (k % 12) / 3, 3, 6, ['#ffb14a', '#7dffa0', '#ff8fb8'][(k / 6) % 3]);
    return;
  }
  if (p.type === 'rocher' || p.type === 'rocherOtarie') {
    const col = p.type === 'rocher' ? '#d9c6a2' : '#b9763f', fonce = p.type === 'rocher' ? '#c2ad86' : '#9a5f30';
    R(x, y, w, SOL - y, col); for (let yy = y + 5; yy < SOL; yy += 6) R(x + 2, yy, w - 4, 2, fonce);
    R(x, y, w, 2, '#ffffff');
    if (p.type === 'rocherOtarie') this.otarie(x + w - 16, y, t, p.x);
    else this.manchot(x + w - 10, y, t, 3);
    return;
  }
  if (p.type === 'caisseBois') {                        /* abri en caisses de bois des manchots */
    R(x, y, w, SOL - y, '#c9a46a'); for (let yy = y + 6; yy < SOL; yy += 7) R(x, yy, w, 1, '#a8844e');
    R(x - 2, y - 2, w + 4, 3, '#b8925a'); R(x + w / 2 - 5, SOL - 12, 10, 12, '#3a2a1e');
    return;
  }
  plateformeAvantNausicaa.call(this, c, p, camX, t);
};

/* ---------------- Requins et autres pièges ---------------- */
Object.assign(PB.sprites, {
  /* requin qui nage vers le joueur (tourné vers la gauche) */
  requin(c, x, cy, t, col) {
    this.c = c; const R = this.R.bind(this), q = Math.round(Math.sin(t * 8) * 1.5);
    col = col || '#7f93a6';
    R(x - 10, cy - 3, 18, 7, col); R(x - 13, cy - 1, 4, 4, col); R(x - 10, cy + 2, 16, 2, '#e8eef3');
    R(x - 2, cy - 7, 4, 4, col); R(x - 1, cy - 9, 2, 2, col);             /* aileron */
    R(x + 8, cy - 4 + q, 3, 5, col); R(x + 11, cy - 6 + q, 2, 4, col); R(x + 11, cy + 1 + q, 2, 3, col);   /* queue */
    R(x - 3, cy + 4, 4, 2, col);
    R(x - 9, cy - 1, 1, 1, '#1d1f26');
    R(x - 12, cy + 2, 4, 1, '#ffffff');                                   /* les dents */
  },
  /* requin endormi posé sur le sable */
  requinFond(c, x, sol, t) {
    this.requin(c, x, sol - 4, t * 0.3, '#9a8466');
    if (Math.floor(t) % 3 === 0) { this.c = c; this.R(x - 8, sol - 12 - (t % 1) * 6, 2, 2, 'rgba(255,255,255,0.8)'); }
  },
  /* aileron qui tourne dans une flaque */
  aileron(c, x, sol, t) {
    this.c = c; const R = this.R.bind(this), d = Math.round(Math.sin(t * 3) * 3);
    R(x - 9, sol - 2, 18, 2, '#2f8fd8'); R(x - 7, sol - 3, 14, 1, '#8fd0f5');
    R(x - 2 + d, sol - 8, 5, 6, '#7f93a6'); R(x - 1 + d, sol - 11, 3, 3, '#7f93a6'); R(x + d, sol - 13, 1, 2, '#7f93a6');
  },
  /* requin qui saute hors d'une flaque */
  requinSaut(c, x, sol, cy, t) {
    this.c = c; this.R(x - 10, sol - 2, 20, 2, '#2f8fd8');
    this.requin(c, x, cy, t);
  },
  /* requin gonflable de la boutique, qui flotte au bout de sa ficelle */
  requinGonflable(c, x, cy, t) {
    this.requin(c, x, cy, t * 0.5, '#5aa9ff');
    this.c = c; this.R(x, cy + 4, 1, 10, '#ffffff'); this.R(x - 6, cy - 2, 3, 1, '#ffffff');
  },
  /* méduse qui descend… */
  meduse(c, x, bas, t) {
    this.c = c; const R = this.R.bind(this);
    c.fillStyle = 'rgba(255,140,200,0.85)'; c.beginPath(); c.arc(x, bas - 10, 6, Math.PI, 0); c.fill();
    R(x - 6, bas - 10, 12, 2, '#ff8cc8');
    for (let k = -4; k <= 4; k += 3) R(x + k + Math.round(Math.sin(t * 6 + k)), bas - 8, 1, 7, '#ffc0e0');
  },
  /* … et posée par terre */
  meduseSol(c, x, sol) {
    this.c = c; this.R(x - 7, sol - 3, 14, 3, '#ff8cc8'); this.R(x - 5, sol - 5, 10, 2, '#ffc0e0');
  },
  /* bulle envoyée par le pistolet à bulles */
  bulle(c, x, y, r) {
    c.strokeStyle = '#ffffff'; c.lineWidth = 1; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
    c.fillStyle = 'rgba(180,230,255,0.35)'; c.fill();
    this.c = c; this.R(x - r / 2, y - r / 2, 1, 1, '#ffffff');
  }
});
const projectileAvantNausicaa = PB.sprites.projectile, bonusAvantNausicaa = PB.sprites.bonus, joueurAvantNausicaa = PB.sprites.joueur;
PB.sprites.projectile = function (c, x, y, a, age) {
  if (a.type !== 'bulles') return projectileAvantNausicaa.call(this, c, x, y, a, age);
  this.bulle(c, x, y + Math.sin(age * 12) * 2, 4); this.bulle(c, x - 7, y + 2, 2);
};
PB.sprites.bonus = function (c, x, y, type, t) {
  if (type !== 'bulles' && type !== 'plongee') return bonusAvantNausicaa.call(this, c, x, y, type, t);
  this.c = c; const R = this.R.bind(this);
  y = Math.round(y + Math.sin(t * 3) * 2);
  c.fillStyle = type === 'plongee' ? 'rgba(255,210,63,0.45)' : 'rgba(143,211,255,0.45)';
  c.beginPath(); c.arc(x, y, 12 + Math.sin(t * 5), 0, Math.PI * 2); c.fill();
  if (type === 'bulles') { this.bulle(c, x - 3, y + 2, 4); this.bulle(c, x + 4, y - 3, 3); this.bulle(c, x + 1, y + 5, 2); return; }
  R(x - 2, y - 7, 5, 13, '#ffd23f'); R(x - 2, y - 7, 5, 2, '#9aa3ad'); R(x - 1, y - 9, 3, 2, '#5b5f68');   /* bouteille */
  R(x - 9, y - 4, 7, 5, '#2f6fd8'); R(x - 8, y - 3, 5, 3, '#bfe7ff');                              /* masque */
  R(x + 4, y - 9, 2, 10, '#ff7a3c');                                                               /* tuba */
};
/* le joueur avec son matériel de plongée : bouteille jaune dans le dos et masque bleu */
PB.sprites.joueur = function (c, id, cx, pied, f, etat, tenue) {
  joueurAvantNausicaa.call(this, c, id, cx, pied, f, etat, tenue);
  if (!this.plongeur) return;
  this.c = c;
  const P = PB.CONFIG.PERSOS[id] || {}, haut = etat === 'baisse' ? 14 : (P.haut || 32), demi = (P.larg || 10) / 2;
  this.R(cx - demi - 3, pied - haut * 0.8, 4, haut * 0.4, '#ffd23f'); this.R(cx - demi - 3, pied - haut * 0.8, 4, 1, '#9aa3ad');
  const tete = id === 'duo' ? pied - haut + 10 : pied - haut + 4;
  this.R(cx - 1, tete, 6, 4, '#2f6fd8'); this.R(cx, tete + 1, 4, 2, '#bfe7ff');
  this.R(cx - 3, tete - 6, 2, 8, '#ff7a3c');
};

/* pièges de la mer : des requins partout ! (et des méduses qui tombent) */
PB.jeu.piegeNausicaa = function (c, o, sx, P, tombeY) {
  const S = PB.sprites, eau = this.dansEau(P, o.x);
  if (o.t === 'cornet') { if (eau) S.requinFond(c, sx, o.sol, P.t + o.x); else S.aileron(c, sx, o.sol, P.t + o.x); }
  else if (o.t === 'ballon') {
    const cy = this.hautBallon(o, P);
    S.ombre(c, sx, o.sol, 6 - (o.sol - cy) / 8);
    if (eau) S.requin(c, sx, cy, P.t + o.x); else S.requinSaut(c, sx, o.sol, cy, P.t + o.x);
  }
  else if (o.t === 'ballonVol') { const cy = o.sol - 20 + Math.sin(P.t * 2 + o.x) * 1.5; if (eau) S.requin(c, sx, cy, P.t * 1.5 + o.x); else S.requinGonflable(c, sx, cy, P.t + o.x); }
  else if (o.t === 'glace') {
    if (o.pose) S.meduseSol(c, sx, o.sol);
    else { S.ombre(c, sx, o.sol, 4); S.meduse(c, sx, tombeY, P.t + o.x); }
  }
};

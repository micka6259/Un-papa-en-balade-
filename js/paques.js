/* =========================================================
   NIVEAU 2 · PÂQUES 🐣 : la grande chasse aux œufs
   Ennemis : les LAPINS ROUGES (méchants !) et les œufs pourris.
   Actions spéciales : la CHASSE AUX ŒUFS cachés 🥚 et les
   ŒUFS GÉANTS en chocolat qu'il faut casser en tapant 🍫
   ========================================================= */
window.PB = window.PB || {};

Object.assign(PB.decors, {
  /* dehors : ciel bleu, collines vertes, herbe fleurie */
  dehorsPrintemps(c, camX, W, H, t, fin) {
    this.motif_printemps(c, 0, W, camX, t);
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    R(0, SOL - 26, W, 26, '#7cc46a');
    for (let x = -(camX % 3); x < W; x += 3) R(x, SOL - 26 + (x * 7 + camX * 7) % 20, 1, 3, '#6cb45a');
    this.sol({ sol: 'herbe' }, 0, fin, camX, H, t);
  },
  cielPrintemps(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    const g = c.createLinearGradient(0, 0, 0, SOL); g.addColorStop(0, '#7cc4f2'); g.addColorStop(1, '#dff2ff');
    c.fillStyle = g; c.fillRect(a, 0, b - a, SOL);
    for (let k = Math.floor((camX * 0.3 + a) / 110) - 1; k * 110 - camX * 0.3 < b + 60; k++) {
      const nx = k * 110 - camX * 0.3, ny = 12 + ((k * 3) % 4 + 4) % 4 * 7;
      R(nx, ny, 30, 6, '#ffffff'); R(nx + 6, ny - 4, 16, 4, '#ffffff');
    }
  },
  /* les cloches de Pâques qui volent (et sèment des œufs) */
  cloche(x, y, t) {
    const R = this.R.bind(this), c = this.c;
    c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(x - 7, y + 6); c.quadraticCurveTo(x - 6, y - 8, x, y - 8); c.quadraticCurveTo(x + 6, y - 8, x + 7, y + 6); c.fill();
    R(x - 8, y + 5, 16, 2, '#e0a81a'); R(x - 1, y + 7, 3, 3, '#c08a2e');
    R(x - 4, y - 10, 8, 3, '#ff7fbf'); R(x - 6, y - 12 + Math.round(Math.sin(t * 8)), 4, 3, '#ffffff'); R(x + 2, y - 12 - Math.round(Math.sin(t * 8)), 4, 3, '#ffffff');   /* ruban et ailes */
  },
  motif_printemps(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    this.cielPrintemps(c, a, b, camX, t);
    for (let i = Math.floor((camX * 0.4 + a) / 90) - 1; i * 90 - camX * 0.4 < b + 90; i++) {   /* collines */
      c.fillStyle = i % 2 ? '#8fd17a' : '#7cc46a'; c.beginPath(); c.ellipse(i * 90 - camX * 0.4, SOL - 26, 70, 38, 0, Math.PI, 0); c.fill();
    }
    for (let i = Math.floor((camX * 0.6 + a) / 64) - 1; i * 64 - camX * 0.6 < b + 64; i++) {   /* arbres en fleurs */
      const sx = i * 64 - camX * 0.6;
      R(sx + 10, SOL - 50, 4, 24, '#7a5234');
      c.fillStyle = (i % 3) ? '#ffc0dc' : '#ffffff'; c.beginPath(); c.arc(sx + 12, SOL - 56, 13, 0, Math.PI * 2); c.fill();
      R(sx + 6, SOL - 60, 2, 2, '#ff7fbf'); R(sx + 16, SOL - 54, 2, 2, '#ff7fbf');
    }
    for (let k = 0; k < 2; k++) this.cloche(a + ((t * 16 + k * 170 + camX * 0.1) % (b - a + 60)) - 30, 26 + k * 18 + Math.sin(t * 2 + k) * 4, t + k);
    c.restore();
  },
  /* champ de tulipes et moulin */
  motif_tulipes(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    this.cielPrintemps(c, a, b, camX, t);
    const cols = ['#e8232b', '#ffd23f', '#ff7fbf', '#9b6bff', '#ff7a1a'];
    for (let r = 0; r < 3; r++) {                                          /* rangées de tulipes, de loin à près */
      const k = 0.45 + r * 0.12, y0 = SOL - 64 + r * 13;
      R(a, y0 + 4, b - a, 13, r % 2 ? '#6cbf5a' : '#5aa94a');
      for (let x = Math.floor((camX * k + a) / 7) * 7; x - camX * k < b; x += 7) {
        const sx = x - camX * k;
        R(sx + 1, y0 + 2, 1, 5, '#3f8f3a');
        R(sx, y0 - 2 + r, 3, 4 + r, cols[(Math.floor(x / 70) + r) % 5]); R(sx + 1, y0 - 3 + r, 1, 1, cols[(Math.floor(x / 70) + r) % 5]);
      }
    }
    const mx = 2400 - camX * 0.3;                                         /* moulin */
    for (const off of [0, 900]) {
      const sx = ((mx + off) % 900 + 900) % 900 - 100;
      if (sx < a - 60 || sx > b + 60) continue;
      R(sx - 10, SOL - 96, 20, 38, '#c9a27e'); R(sx - 12, SOL - 100, 24, 6, '#8a5a34');
      c.save(); c.translate(sx, SOL - 92); c.rotate(t * 0.8);
      for (let k = 0; k < 4; k++) { c.rotate(Math.PI / 2); c.fillStyle = '#f5f0e6'; c.fillRect(0, -2, 30, 4); }
      c.restore();
    }
    c.restore();
  },
  /* la chocolaterie : murs crème, coulées de chocolat */
  motif_chocolaterie(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    for (let x = Math.floor((camX + a) / 14) * 14; x < camX + b; x += 14) {
      const l = 10 + ((x * 7) % 5) * 5 + Math.sin(t + x) * 2;
      R(x - camX, 0, 10, l, '#6b3a1e'); R(x - camX + 3, l, 4, 3, '#6b3a1e');
    }
    for (let x = Math.floor((camX * 0.9 + a) / 120) * 120; x - camX * 0.9 < b; x += 120) {
      const sx = x - camX * 0.9;
      R(sx + 20, 50, 60, 40, '#f5e6d0'); R(sx + 20, 50, 60, 3, '#a8703c');
      for (let k = 0; k < 5; k++) { c.fillStyle = ['#6b3a1e', '#ff7fbf', '#ffd23f', '#5aa9ff', '#7bd389'][k]; c.beginPath(); c.ellipse(sx + 28 + k * 11, 76, 4, 6, 0, 0, Math.PI * 2); c.fill(); }
      this.texte('CHOCOLATS', sx + 50, 60, 5, '#6b3a1e');
    }
    c.restore();
  },
  couleursPaques: { herbe: '#7cc46a', allee: '#e8d3a8', carrelageChoco: '#f5e6d0' }
});
const couleurSolAvantPaques = PB.decors.couleurSol, solAvantPaques = PB.decors.sol;
PB.decors.couleurSol = function (z) { return this.couleursPaques[z.sol] || couleurSolAvantPaques.call(this, z); };
PB.decors.sol = function (z, a, b, camX, H, t) {
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
  if (z.sol === 'herbe') {                          /* hautes herbes avec des fleurs (cachette des œufs) */
    R(a, SOL, b - a, H - SOL, '#7cc46a'); R(a, SOL, b - a, 2, '#9ade82');
    for (let x = Math.floor((camX + a) / 3) * 3; x < camX + b; x += 3) R(x - camX, SOL - 3 - (x * 7) % 4, 1, 4 + (x * 7) % 4, (x % 2) ? '#5aa94a' : '#8fd17a');
    for (let x = Math.floor((camX + a) / 17) * 17; x < camX + b; x += 17) { R(x - camX, SOL + 6 + (x * 3) % 16, 3, 3, ['#ffffff', '#ffd23f', '#ff7fbf'][(x / 17) % 3 | 0]); R(x - camX + 1, SOL + 7 + (x * 3) % 16, 1, 1, '#ffd23f'); }
  } else if (z.sol === 'allee') {
    R(a, SOL, b - a, H - SOL, '#e8d3a8'); R(a, SOL, b - a, 2, '#f5e6c8');
    for (let x = Math.floor((camX + a) / 5) * 5; x < camX + b; x += 5) R(x - camX, SOL + 3 + (x * 13) % 24, 1, 1, '#cdb888');
  } else if (z.sol === 'carrelageChoco') {
    for (let x = Math.floor((camX + a) / 10) * 10; x < camX + b; x += 10) for (let k = 0; k < 3; k++) R(x - camX, SOL + k * 10, 10, 10, ((x / 10) + k) % 2 ? '#f5e6d0' : '#a8703c');
  } else solAvantPaques.call(this, z, a, b, camX, H, t);
};

Object.assign(PB.decors, {
  facadePaques(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    for (let k = 0; k < 20; k++) R(x - 40 + k * 16, sol - 30, 12, 30, '#ffffff');      /* barrière blanche */
    R(x - 40, sol - 24, 320, 3, '#ffffff'); R(x - 40, sol - 12, 320, 3, '#ffffff');
    c.strokeStyle = '#7cc46a'; c.lineWidth = 8; c.beginPath(); c.arc(x + 120, sol - 60, 56, Math.PI, 0); c.stroke();   /* arche fleurie */
    for (let k = 0; k < 16; k++) { const a = Math.PI + k * Math.PI / 15; R(x + 120 + Math.cos(a) * 56 - 2, sol - 60 + Math.sin(a) * 56 - 2, 4, 4, ['#ff7fbf', '#ffd23f', '#ffffff', '#9b6bff'][k % 4]); }
    R(x + 62, sol - 60, 8, 60, '#7cc46a'); R(x + 170, sol - 60, 8, 60, '#7cc46a');
    R(x + 70, sol - 128, 100, 18, '#ff7fbf'); this.texte('CHASSE AUX OEUFS', x + 120, sol - 119, 6, '#ffffff');
    this.lapinGentil(x + 30, sol, t); this.panier(x + 210, sol, t, 1);
  },
  /* le gentil lapin blanc qui accueille (les méchants sont rouges) */
  lapinGentil(x, sol, t) {
    const R = this.R.bind(this), s = Math.abs(Math.sin(t * 3)) * 2;
    R(x - 6, sol - 12 - s, 12, 12, '#ffffff'); R(x - 4, sol - 20 - s, 8, 8, '#ffffff');
    R(x - 4, sol - 30 - s, 3, 10, '#ffffff'); R(x + 1, sol - 30 - s, 3, 10, '#ffffff'); R(x - 3, sol - 28 - s, 1, 7, '#ffc0dc'); R(x + 2, sol - 28 - s, 1, 7, '#ffc0dc');
    R(x - 2, sol - 17 - s, 1, 1, '#1d1f26'); R(x + 2, sol - 17 - s, 1, 1, '#1d1f26'); R(x, sol - 15 - s, 1, 1, '#ff7fbf');
    R(x - 6, sol - 10 - s, 12, 3, '#5aa9ff');
  },
  panier(x, sol, t, k) {
    const R = this.R.bind(this), c = this.c; k = k || 1;
    c.strokeStyle = '#a8703c'; c.lineWidth = 2; c.beginPath(); c.arc(x, sol - 14 * k, 12 * k, Math.PI, 0); c.stroke();
    R(x - 14 * k, sol - 14 * k, 28 * k, 14 * k, '#c08a5a');
    for (let y = 0; y < 14 * k; y += 3) R(x - 14 * k, sol - 14 * k + y, 28 * k, 1, '#a8703c');
    const cols = ['#ff7fbf', '#5aa9ff', '#ffd23f', '#7bd389'];
    for (let j = 0; j < 4; j++) { c.fillStyle = cols[j]; c.beginPath(); c.ellipse(x - 9 * k + j * 6 * k, sol - 15 * k, 3 * k, 4 * k, 0, 0, Math.PI * 2); c.fill(); }
  },
  poussins(x, sol, t) {
    const R = this.R.bind(this);
    for (let k = 0; k < 4; k++) {
      const px = x + k * 16, s = Math.floor(t * 4 + k) % 2;
      R(px - 4, sol - 8, 8, 8, '#ffd23f'); R(px - 2, sol - 11 - s, 5, 4, '#ffd23f'); R(px + 3, sol - 9 - s, 2, 1, '#ff7a1a'); R(px + 1, sol - 10 - s, 1, 1, '#1d1f26');
    }
    for (let k = 0; k < 2; k++) { R(x + 70 + k * 12, sol - 10, 9, 10, '#fff4e0'); R(x + 70 + k * 12, sol - 6, 9, 2, '#e8d3a8'); }   /* coquilles */
  },
  potager(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 10, 140, 10, '#7a5234');
    for (let k = 0; k < 10; k++) { R(x + 6 + k * 13, sol - 18, 3, 8, '#3fae5a'); R(x + 4 + k * 13, sol - 20, 7, 3, '#5ac46a'); R(x + 6 + k * 13, sol - 10, 3, 4, '#ff7a1a'); }
    R(x + 150, sol - 50, 4, 50, '#8a5a34'); R(x + 140, sol - 46, 24, 3, '#8a5a34');            /* épouvantail */
    R(x + 146, sol - 60, 12, 10, '#f3c9a0'); R(x + 143, sol - 62, 18, 3, '#d9a441'); R(x + 146, sol - 46, 12, 18, '#5aa9ff');
  },
  campLapins(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    for (let k = 0; k < 3; k++) {                                                   /* terriers */
      c.fillStyle = '#7a5234'; c.beginPath(); c.ellipse(x + k * 60, sol, 22, 14, 0, Math.PI, 0); c.fill();
      R(x + k * 60 - 7, sol - 9, 14, 9, '#2a1a0e');
      R(x + k * 60 - 4, sol - 7, 2, 1, '#ff3b3b'); R(x + k * 60 + 2, sol - 7, 2, 1, '#ff3b3b');
    }
    R(x + 160, sol - 40, 3, 40, '#8a5a34'); R(x + 163, sol - 40, 26, 16, '#c8102e');
    this.texte('DANGER', x + 176, sol - 32, 4, '#ffffff');
  },
  grandeCloche(x, sol, t) {
    const R = this.R.bind(this);
    R(x - 30, sol - 90, 4, 90, '#8a5a34'); R(x + 26, sol - 90, 4, 90, '#8a5a34'); R(x - 34, sol - 94, 68, 6, '#8a5a34');
    const b = Math.sin(t * 2) * 0.25;
    this.c.save(); this.c.translate(x, sol - 88); this.c.rotate(b); this.c.scale(2.2, 2.2); this.cloche(0, 8, t); this.c.restore();
  },
  feteDePaques(x, sol, t) {
    const R = this.R.bind(this);
    this.panier(x, sol, t, 3.2);
    this.texte('BRAVO !', x, sol - 104, 9, '#ff7fbf');
    for (let k = 0; k < 10; k++) R(x - 80 + k * 18, sol - 120 + Math.sin(t * 2 + k) * 3, 8, 6, ['#ff7fbf', '#ffd23f', '#5aa9ff', '#7bd389', '#c9a6ff'][k % 5]);
    this.lapinGentil(x - 70, sol, t); this.lapinGentil(x + 70, sol, t + 1);
  }
});

/* ---------------- plateformes ---------------- */
const plateformeAvantPaques = PB.decors.plateforme;
PB.decors.plateforme = function (c, p, camX, t) {
  this.c = c;
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL, x = p.x - camX, y = p.yAct !== undefined ? p.yAct : p.y, w = p.w;
  if (p.type === 'botteFoin') {
    R(x, y, w, SOL - y, '#e8c060'); for (let yy = y + 3; yy < SOL; yy += 4) R(x, yy, w, 1, '#c9a040');
    R(x + 6, y, 2, SOL - y, '#a8703c'); R(x + w - 8, y, 2, SOL - y, '#a8703c');
    return;
  }
  if (p.type === 'champignon') {
    R(x + w / 2 - 4, y + 4, 8, SOL - y - 4, '#fff4e0');
    R(x, y, w, 6, '#e8232b'); R(x + 2, y - 2, w - 4, 2, '#e8232b');
    R(x + 4, y + 1, 3, 2, '#ffffff'); R(x + w - 9, y, 3, 2, '#ffffff');
    return;
  }
  if (p.type === 'tablette') {                     /* tablette de chocolat géante */
    R(x, y, w, SOL - y, '#6b3a1e');
    for (let xx = 0; xx < w; xx += 10) for (let yy = y; yy < SOL; yy += 10) { R(x + xx + 1, yy + 1, 8, 8, '#8a5230'); R(x + xx + 1, yy + 1, 8, 1, '#a8703c'); }
    return;
  }
  if (p.type === 'nid') {
    R(x, y, w, 6, '#a8703c'); for (let k = 0; k < w; k += 3) R(x + k, y - 1 + (k % 2), 4, 1, '#8a5a34');
    R(x + w / 2 - 2, y + 6, 4, SOL - y - 6, '#7a5234');
    return;
  }
  plateformeAvantPaques.call(this, c, p, camX, t);
};

/* ---------------- les lapins rouges (méchants) ---------------- */
Object.assign(PB.sprites, {
  lapinRouge(c, x, pied, t, saute) {
    this.c = c; const R = this.R.bind(this), b = Math.floor(t * 6) % 2, C1 = '#d42a2a', C2 = '#a01818';
    R(x - 6, pied - 9, 11, 8, C1); R(x - 7, pied - 2, 4, 2, C2); R(x + 2, pied - 2, 4, 2, C2);   /* corps */
    R(x + 5, pied - 7, 3, 3, '#ffffff');                                                     /* queue… non : touffe */
    R(x - 8, pied - 15, 8, 7, C1);                                                           /* tête (regarde à gauche) */
    R(x - 7, pied - 23 + (saute ? 0 : b), 2, 8, C1); R(x - 4, pied - 24, 2, 9, C1); R(x - 4, pied - 22, 1, 6, '#ff9a9a');
    R(x - 7, pied - 14, 2, 1, '#1d1f26'); R(x - 7, pied - 13, 2, 1, '#ffe066');             /* œil jaune méchant */
    R(x - 8, pied - 15, 3, 1, '#1d1f26');                                                    /* sourcil froncé */
    R(x - 9, pied - 11, 2, 1, '#ff7fbf'); R(x - 8, pied - 9, 2, 2, '#ffffff');               /* nez et dents */
  },
  lapinBallon(c, x, cy, t) {
    this.c = c; const R = this.R.bind(this);
    c.fillStyle = '#7bd389'; c.beginPath(); c.arc(x + 4, cy - 18, 6, 0, Math.PI * 2); c.fill();
    R(x + 4, cy - 12, 1, 8, '#ffffff');
    this.lapinRouge(c, x, cy + 8, t, true);
  },
  oeufPourri(c, x, bas, t) {
    c.fillStyle = '#c9d18a'; c.beginPath(); c.ellipse(x, bas - 6, 4, 6, 0, 0, Math.PI * 2); c.fill();
    this.c = c; this.R(x - 2, bas - 8, 2, 2, '#8a9a4a'); this.R(x + 1, bas - 4, 2, 1, '#8a9a4a');
    this.R(x - 1, bas - 16 - Math.sin(t * 6) * 2, 1, 3, 'rgba(140,170,70,0.7)'); this.R(x + 2, bas - 15 - Math.cos(t * 6) * 2, 1, 3, 'rgba(140,170,70,0.7)');
  },
  oeufPourriSol(c, x, sol, t) {
    this.c = c; const R = this.R.bind(this);
    R(x - 7, sol - 2, 14, 2, '#d6d08a'); R(x - 3, sol - 4, 6, 3, '#ffd23f'); R(x - 6, sol - 5, 3, 3, '#c9d18a'); R(x + 3, sol - 4, 3, 2, '#c9d18a');
    R(x - 1, sol - 10 - (t * 8) % 4, 1, 3, 'rgba(140,170,70,0.6)');
  }
});
PB.jeu.piege_paques = function (c, o, sx, P, tombeY) {
  const S = PB.sprites;
  if (o.t === 'cornet') S.lapinRouge(c, sx + 1, o.sol, P.t + o.x, false);
  else if (o.t === 'ballon') { const cy = this.hautBallon(o, P); S.ombre(c, sx, o.sol, 6 - (o.sol - cy) / 8); S.lapinRouge(c, sx + 1, cy + 6, P.t + o.x, true); }
  else if (o.t === 'ballonVol') S.lapinBallon(c, sx, o.sol - 20 + Math.sin(P.t * 2 + o.x) * 1.5, P.t + o.x);
  else if (o.t === 'glace') {
    if (o.pose) S.oeufPourriSol(c, sx, o.sol, P.t);
    else { S.ombre(c, sx, o.sol, 4); S.oeufPourri(c, sx, tombeY, P.t); }
  }
};

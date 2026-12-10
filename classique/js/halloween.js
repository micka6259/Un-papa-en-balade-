/* =========================================================
   NIVEAU 2 · HALLOWEEN 🎃 : le manoir hanté
   Ennemis : citrouilles, squelettes, chauves-souris, araignées.
   Actions spéciales : traverser les ravins sur le BALAI 🧹,
   et le COULOIR TOUT NOIR (la lanterne 🏮 aide à voir)
   ========================================================= */
window.PB = window.PB || {};

Object.assign(PB.decors, {
  /* dehors : nuit violette, grosse lune, arbres morts */
  dehorsNuit(c, camX, W, H, t, fin) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    this.cielHalloween(c, 0, W, camX, t);
    for (let i = 0; i < 8; i++) this.arbreMortLoin(i * 80 - (camX * 0.5) % 80, SOL);
    R(0, SOL, fin, H - SOL, '#2a2033'); R(0, SOL, fin, 2, '#4a3a5a');
    for (let x = -(camX % 7); x < fin; x += 7) R(x, SOL - 2 - (x * 3 + camX * 3) % 3, 1, 2, '#3e5a2a');
  },
  cielHalloween(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    const g = c.createLinearGradient(0, 0, 0, SOL); g.addColorStop(0, '#1a0f2e'); g.addColorStop(1, '#5a2a6a');
    c.fillStyle = g; c.fillRect(a, 0, b - a, SOL);
    for (let k = 0; k < 30; k++) { const x = ((k * 71 - camX * 0.08) % 800 + 800) % 800; if (x > a && x < b && Math.sin(t + k) > -0.3) R(x, (k * 29) % 70 + 4, 1, 1, '#ffffff'); }
    const lx = 300 - (camX * 0.05) % 600;                              /* la lune */
    if (lx > a - 30 && lx < b + 30) {
      c.fillStyle = 'rgba(255,240,180,0.15)'; c.beginPath(); c.arc(lx, 34, 26, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff2b8'; c.beginPath(); c.arc(lx, 34, 17, 0, Math.PI * 2); c.fill();
      R(lx - 6, 28, 4, 3, '#e8d690'); R(lx + 4, 38, 5, 4, '#e8d690');
    }
    for (let k = 0; k < 3; k++) {                                        /* chauves-souris au loin */
      const bx = ((k * 140 + t * 25) % (b - a + 40)) + a - 20, by = 20 + k * 14 + Math.sin(t * 3 + k) * 4, ail = Math.floor(t * 8 + k) % 2;
      R(bx - 1, by, 3, 2, '#120b1c'); R(bx - 5, by - ail, 4, 1, '#120b1c'); R(bx + 2, by - ail, 4, 1, '#120b1c');
    }
  },
  arbreMortLoin(x, sol) {
    const R = this.R.bind(this);
    R(x + 10, sol - 60, 4, 60, '#1d1428'); R(x + 2, sol - 50, 8, 2, '#1d1428'); R(x, sol - 56, 2, 6, '#1d1428');
    R(x + 14, sol - 44, 9, 2, '#1d1428'); R(x + 22, sol - 50, 2, 6, '#1d1428'); R(x + 6, sol - 66, 2, 8, '#1d1428'); R(x + 14, sol - 70, 2, 10, '#1d1428');
  },
  motif_nuitLune(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    this.cielHalloween(c, a, b, camX, t);
    for (let k = Math.floor((camX * 0.5 + a) / 80) - 1; k * 80 - camX * 0.5 < b + 80; k++) this.arbreMortLoin(k * 80 - camX * 0.5, SOL - 26);
    for (let k = Math.floor((camX * 0.7 + a) / 36) - 1; k * 36 - camX * 0.7 < b + 36; k++) {   /* tombes au loin */
      const sx = k * 36 - camX * 0.7;
      if (((k % 3) + 3) % 3 === 0) { R(sx, SOL - 40, 10, 14, '#3a3048'); R(sx + 1, SOL - 42, 8, 2, '#3a3048'); R(sx + 4, SOL - 37, 2, 6, '#2a2033'); R(sx + 2, SOL - 35, 6, 2, '#2a2033'); }
    }
    c.restore();
  },
  /* dans le manoir : papier peint, portraits aux yeux qui bougent, bougies */
  motif_manoir(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    for (let x = Math.floor((camX + a) / 12) * 12; x < camX + b; x += 12) for (let y = 8; y < SOL - 26; y += 14) R(x - camX + ((y / 14) % 2) * 6, y, 2, 2, 'rgba(255,200,255,0.08)');
    for (let x = Math.floor((camX * 0.9 + a) / 110) * 110; x - camX * 0.9 < b; x += 110) {
      const sx = x - camX * 0.9, k = Math.floor(x / 110);
      R(sx + 20, 34, 28, 34, '#8a6a2a'); R(sx + 23, 37, 22, 28, '#2a2033');                    /* portrait */
      R(sx + 28, 44, 12, 14, '#c9b28a'); R(sx + 26, 40, 16, 5, '#3a2a1e');
      const yeux = Math.round(Math.sin(t * 1.5 + k) * 1.5);
      R(sx + 30 + yeux, 48, 2, 2, '#c8102e'); R(sx + 36 + yeux, 48, 2, 2, '#c8102e');
      R(sx + 70, 64, 3, 12, '#e8e0c8'); R(sx + 70, 60 + (Math.sin(t * 12 + k) > 0 ? 0 : 1), 3, 4, '#ffb347');   /* bougie */
      c.fillStyle = 'rgba(255,180,70,0.12)'; c.beginPath(); c.arc(sx + 71, 62, 10, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  },
  motif_marais(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL - 26); c.clip();
    this.cielHalloween(c, a, b, camX, t);
    for (let k = Math.floor((camX * 0.5 + a) / 60) - 1; k * 60 - camX * 0.5 < b + 60; k++) this.arbreMortLoin(k * 60 - camX * 0.5, SOL - 26);
    for (let k = 0; k < 4; k++) R(a + ((t * 10 + k * 90) % (b - a + 60)) - 30, SOL - 34 - k * 4, 60, 4, 'rgba(120,220,140,0.12)');
    c.restore();
  },
  couleursHalloween: { terre: '#2a2033', parquetSombre: '#3a2418', boue: '#2a3020' }
});
const couleurSolAvantHalloween = PB.decors.couleurSol, solAvantHalloween = PB.decors.sol, plafondAvantHalloween = PB.decors.plafond;
PB.decors.couleurSol = function (z) { return this.couleursHalloween[z.sol] || couleurSolAvantHalloween.call(this, z); };
PB.decors.sol = function (z, a, b, camX, H, t) {
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
  if (z.sol === 'terre') {
    R(a, SOL, b - a, H - SOL, '#2a2033'); R(a, SOL, b - a, 2, '#4a3a5a');
    for (let x = Math.floor((camX + a) / 7) * 7; x < camX + b; x += 7) { R(x - camX, SOL - 2 - (x * 3) % 3, 1, 2, '#3e5a2a'); R(x - camX + 3, SOL + 6 + (x * 5) % 20, 1, 1, '#3a2a48'); }
  } else if (z.sol === 'parquetSombre') {
    R(a, SOL, b - a, H - SOL, '#3a2418');
    for (let x = Math.floor((camX + a) / 18) * 18; x < camX + b; x += 18) R(x - camX, SOL, 1, H - SOL, '#24160e');
    R(a, SOL + 12, b - a, 1, '#24160e'); R(a, SOL, b - a, 2, '#5a3a24');
  } else if (z.sol === 'boue') {
    R(a, SOL, b - a, H - SOL, '#2a3020'); R(a, SOL, b - a, 2, '#4a5a30');
    for (let x = Math.floor((camX + a) / 15) * 15; x < camX + b; x += 15) if (Math.sin(t * 2 + x) > 0.6) R(x - camX, SOL + 6 + (x * 7) % 16, 3, 2, '#5a6a3a');
  } else solAvantHalloween.call(this, z, a, b, camX, H, t);
};
PB.decors.plafond = function (type, a, b, camX, t) {
  if (type !== 'toiles') return plafondAvantHalloween.call(this, type, a, b, camX, t);
  const R = this.R.bind(this), c = this.c;
  R(a, 0, b - a, 4, '#1d1428');
  for (let x = Math.ceil((camX + a) / 70) * 70; x < camX + b; x += 70) {      /* toiles d'araignée dans les coins */
    const sx = x - camX;
    c.strokeStyle = 'rgba(220,220,230,0.35)'; c.lineWidth = 1;
    for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(sx, 4); c.lineTo(sx + Math.cos(k * 0.5) * 18, 4 + Math.sin(k * 0.5) * 18); c.stroke(); }
    for (let r = 6; r < 18; r += 5) { c.beginPath(); c.arc(sx, 4, r, 0, Math.PI / 2); c.stroke(); }
  }
  for (let x = Math.ceil((camX + a) / 140) * 140 + 40; x < camX + b; x += 140) {   /* lustres */
    const sx = x - camX;
    R(sx, 4, 1, 14, '#5b5f68'); R(sx - 10, 18, 21, 2, '#8a6a2a');
    for (let k = -1; k <= 1; k++) { R(sx + k * 9, 14, 2, 4, '#e8e0c8'); R(sx + k * 9, 11 + (Math.sin(t * 10 + k) > 0 ? 0 : 1), 2, 3, '#ffb347'); }
  }
};

Object.assign(PB.decors, {
  facadeHalloween(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x + 20, sol - 96, 200, 96, '#3a2a48');                                      /* le manoir */
    c.fillStyle = '#241a30'; c.beginPath(); c.moveTo(x + 10, sol - 96); c.lineTo(x + 120, sol - 126); c.lineTo(x + 230, sol - 96); c.fill();
    R(x + 40, sol - 132, 24, 40, '#3a2a48'); c.fillStyle = '#241a30'; c.beginPath(); c.moveTo(x + 34, sol - 132); c.lineTo(x + 52, sol - 150); c.lineTo(x + 70, sol - 132); c.fill();
    R(x + 47, sol - 124, 10, 12, Math.sin(t * 3) > 0 ? '#ffb347' : '#1d1428');
    R(x + 70, sol - 92, 100, 15, '#ff7a1a'); this.texte('MANOIR HANTE', x + 120, sol - 84, 7, '#1d1428');
    for (let k = 0; k < 4; k++) { const on = Math.sin(t * 2 + k * 2) > -0.2; R(x + 36 + k * 48, sol - 70, 16, 18, on ? '#ffb347' : '#1d1428'); R(x + 43 + k * 48, sol - 70, 2, 18, '#241a30'); }
    R(x + 108, sol - 44, 26, 44, '#1d1428'); R(x + 106, sol - 46, 30, 3, '#5a3a24');
    for (let k = 0; k < 15; k++) R(x - 40 + k * 22, sol - 40, 3, 40, '#1d1428');    /* grille */
    R(x - 40, sol - 34, 330, 2, '#1d1428'); R(x - 40, sol - 14, 330, 2, '#1d1428');
    this.citrouilleDecor(x - 10, sol, t, 1); this.citrouilleDecor(x + 250, sol, t, 1.3);
  },
  citrouilleDecor(x, sol, t, k) {
    const c = this.c, R = this.R.bind(this); k = k || 1;
    c.fillStyle = '#ff7a1a'; c.beginPath(); c.ellipse(x, sol - 7 * k, 10 * k, 7 * k, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#e0601a'; c.fillRect(x - 1, sol - 14 * k, 2, 14 * k);
    R(x - 1, sol - 17 * k, 3, 4 * k, '#3e5a2a');
    const f = Math.sin(t * 9 + x) > 0 ? '#ffe066' : '#ffb347';
    R(x - 6 * k, sol - 10 * k, 3 * k, 3 * k, f); R(x + 3 * k, sol - 10 * k, 3 * k, 3 * k, f); R(x - 5 * k, sol - 5 * k, 10 * k, 2 * k, f);
  },
  tombes(x, sol, t) {
    const R = this.R.bind(this);
    for (let k = 0; k < 4; k++) {
      const tx = x + k * 34, h = 18 + (k % 2) * 6;
      R(tx, sol - h, 16, h, '#6a6478'); R(tx + 2, sol - h - 2, 12, 2, '#6a6478'); R(tx + 2, sol - h + 4, 12, 1, '#4a4458');
      this.texte('RIP', tx + 8, sol - h + 9, 4, '#3a3048');
      R(tx - 2, sol - 2, 20, 2, '#3e5a2a');
    }
  },
  arbreMort(x, sol, t) {
    const R = this.R.bind(this);
    R(x - 4, sol - 90, 8, 90, '#2a1f33'); R(x - 22, sol - 70, 18, 3, '#2a1f33'); R(x - 24, sol - 80, 3, 12, '#2a1f33');
    R(x + 4, sol - 60, 20, 3, '#2a1f33'); R(x + 22, sol - 72, 3, 14, '#2a1f33'); R(x - 2, sol - 104, 3, 16, '#2a1f33'); R(x - 12, sol - 96, 12, 2, '#2a1f33');
    R(x - 3, sol - 40, 6, 8, '#120b1c'); R(x - 1, sol - 38, 1, 1, '#ffe066'); R(x + 1, sol - 38, 1, 1, '#ffe066');   /* trou avec des yeux */
  },
  fantome(x, sol, t) {
    const c = this.c, R = this.R.bind(this), y = sol - 70 + Math.sin(t * 2 + x * 0.01) * 6;
    c.fillStyle = 'rgba(240,240,255,0.8)'; c.beginPath(); c.arc(x, y, 10, Math.PI, 0); c.fill();
    R(x - 10, y, 20, 12, 'rgba(240,240,255,0.8)');
    for (let k = 0; k < 4; k++) R(x - 10 + k * 5, y + 12, 3, 2 + (k + Math.floor(t * 6)) % 2 * 2, 'rgba(240,240,255,0.8)');
    R(x - 5, y - 3, 3, 4, '#1d1428'); R(x + 2, y - 3, 3, 4, '#1d1428'); R(x - 2, y + 4, 4, 3, '#1d1428');
  },
  chaudron(x, sol, t) {
    const c = this.c, R = this.R.bind(this);
    R(x - 6, sol - 6, 3, 6, '#ff7a1a'); R(x + 3, sol - 6, 3, 6, '#ff9a3c'); R(x - 2, sol - 8, 4, 8, '#ffd23f');   /* feu */
    c.fillStyle = '#1d1f26'; c.beginPath(); c.ellipse(x, sol - 18, 16, 12, 0, 0, Math.PI * 2); c.fill();
    R(x - 17, sol - 30, 34, 4, '#2a2d36'); R(x - 14, sol - 31, 28, 2, '#7bd389');
    for (let k = 0; k < 4; k++) { const by = sol - 34 - ((t * 20 + k * 9) % 26); R(x - 8 + k * 5, by, 3, 3, 'rgba(123,211,137,0.7)'); }
  },
  bibliothequeHantee(x, sol, t) {
    const R = this.R.bind(this);
    R(x, sol - 90, 70, 90, '#3a2418'); for (let k = 0; k < 4; k++) R(x, sol - 90 + k * 22, 70, 3, '#24160e');
    const cols = ['#6a2bb8', '#c8102e', '#3fae5a', '#ffd23f', '#2f6fb0'];
    for (let r = 0; r < 4; r++) for (let k = 0; k < 9; k++) { const vol = (r === 1 && k === 4) ? Math.round(Math.sin(t * 3) * 3) : 0; R(x + 4 + k * 7, sol - 86 + r * 22 - vol, 5, 18, cols[(r + k) % 5]); }
  },
  portailCimetiere(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x - 30, sol - 70, 8, 70, '#3a3048'); R(x + 22, sol - 70, 8, 70, '#3a3048');
    c.strokeStyle = '#1d1428'; c.lineWidth = 2; c.beginPath(); c.arc(x, sol - 70, 26, Math.PI, 0); c.stroke();
    for (let k = -20; k <= 20; k += 6) R(x + k, sol - 60, 2, 60, '#1d1428');
    this.texte('CIMETIERE', x, sol - 104, 6, '#c9a6ff');
  },
  feteHalloween(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x - 70, sol - 80, 140, 80, '#6a2bb8'); c.fillStyle = '#4a1d88'; c.beginPath(); c.moveTo(x - 80, sol - 80); c.lineTo(x, sol - 118); c.lineTo(x + 80, sol - 80); c.fill();
    R(x - 14, sol - 40, 28, 40, '#1d1428'); R(x - 54, sol - 64, 24, 20, '#ffb347'); R(x + 30, sol - 64, 24, 20, '#ffb347');
    this.texte('FETE DES BONBONS', x, sol - 92, 6, '#ffe066');
    for (let k = 0; k < 12; k++) { const fx = x - 70 + k * 12; R(fx, sol - 82 + Math.sin(k) * 2, 6, 6, k % 2 ? '#ff7a1a' : '#1d1428'); }
    this.citrouilleDecor(x - 50, sol, t, 1.2); this.citrouilleDecor(x + 50, sol, t, 1.2);
  }
});

/* ---------------- plateformes ---------------- */
const plateformeAvantHalloween = PB.decors.plateforme;
PB.decors.plateforme = function (c, p, camX, t) {
  this.c = c;
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL, x = p.x - camX, y = p.yAct !== undefined ? p.yAct : p.y, w = p.w;
  if (p.type === 'tombe') {
    R(x, y, w, SOL - y, '#6a6478'); R(x + 2, y - 3, w - 4, 3, '#6a6478'); R(x, y, w, 2, '#8a8498');
    R(x + w / 2 - 1, y + 6, 2, 10, '#4a4458'); R(x + w / 2 - 5, y + 9, 10, 2, '#4a4458');
    R(x + 2, y + 2, 3, 6, '#3e5a2a');
    return;
  }
  if (p.type === 'cercueil') {
    R(x, y, w, SOL - y, '#5a3a24'); R(x, y, w, 3, '#7a5234'); R(x + 3, y + 5, w - 6, 1, '#3a2418');
    R(x + w / 2 - 1, y + 8, 2, 12, '#c9a46a'); R(x + w / 2 - 5, y + 11, 10, 2, '#c9a46a');
    return;
  }
  if (p.type === 'potiron') {
    c.fillStyle = '#ff7a1a'; c.beginPath(); c.ellipse(x + w / 2, (y + SOL) / 2 + 1, w / 2, (SOL - y) / 2, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#e0601a'; for (let k = 1; k < 4; k++) c.fillRect(x + k * w / 4, y + 3, 2, SOL - y - 6);
    R(x + w / 2 - 2, y - 4, 4, 5, '#3e5a2a');
    return;
  }
  if (p.type === 'etagere') {
    R(x, y, w, 4, '#5a3a24'); R(x, y + 4, w, 2, '#24160e');
    for (let k = 0; k < w - 4; k += 6) R(x + 2 + k, y - 8, 4, 8, ['#6a2bb8', '#c8102e', '#3fae5a'][(k / 6) % 3]);
    R(x + 4, y + 6, 2, 8, '#5a3a24'); R(x + w - 6, y + 6, 2, 8, '#5a3a24');
    return;
  }
  plateformeAvantHalloween.call(this, c, p, camX, t);
};

/* ---------------- les monstres ---------------- */
Object.assign(PB.sprites, {
  citrouille(c, x, sol, t) {
    this.c = c; const R = this.R.bind(this), b = Math.floor(t * 3) % 2;
    c.fillStyle = '#ff7a1a'; c.beginPath(); c.ellipse(x, sol - 6, 8, 6, 0, 0, Math.PI * 2); c.fill();
    R(x - 1, sol - 12, 2, 12, '#e0601a'); R(x - 1, sol - 15, 3, 4, '#3e5a2a'); R(x + 2, sol - 14 + b, 3, 1, '#3e5a2a');
    const f = Math.sin(t * 11) > 0 ? '#ffe066' : '#ffb347';
    R(x - 5, sol - 9, 3, 2, f); R(x + 2, sol - 9, 3, 2, f);                  /* yeux méchants */
    R(x - 5, sol - 10, 3, 1, '#1d1428'); R(x + 2, sol - 10, 3, 1, '#1d1428');
    R(x - 5, sol - 5, 10, 2, f); R(x - 3, sol - 5, 1, 1, '#ff7a1a'); R(x + 2, sol - 4, 1, 1, '#ff7a1a');   /* dents */
  },
  squelette(c, x, cy, t) {
    this.c = c; const R = this.R.bind(this), b = Math.floor(t * 8) % 2, B = '#eeeae0';
    R(x - 4, cy - 14, 8, 7, B); R(x - 3, cy - 12, 2, 2, '#1d1428'); R(x + 1, cy - 12, 2, 2, '#1d1428'); R(x - 2, cy - 9, 4, 1, '#1d1428');   /* crâne */
    R(x - 1, cy - 7, 2, 10, B);                                                                   /* colonne */
    for (let k = 0; k < 3; k++) R(x - 4, cy - 5 + k * 2, 8, 1, B);                                /* côtes */
    R(x - 7, cy - 6 - b * 2, 3, 1, B); R(x - 8, cy - 8 - b * 2, 1, 3, B); R(x + 4, cy - 6 - b * 2, 3, 1, B); R(x + 7, cy - 8 - b * 2, 1, 3, B);   /* bras levés */
    R(x - 3, cy + 3, 1, 5, B); R(x + 2, cy + 3, 1, 5, B); R(x - 4, cy + 8, 2, 1, B); R(x + 2, cy + 8, 2, 1, B);
  },
  chauveSouris(c, x, cy, t) {
    this.c = c; const R = this.R.bind(this), a = Math.floor(t * 10) % 2;
    R(x - 3, cy - 3, 6, 6, '#2a1f33'); R(x - 3, cy - 5, 2, 2, '#2a1f33'); R(x + 1, cy - 5, 2, 2, '#2a1f33');
    R(x - 2, cy - 1, 1, 1, '#ff3b3b'); R(x + 1, cy - 1, 1, 1, '#ff3b3b'); R(x - 1, cy + 2, 1, 1, '#ffffff'); R(x + 1, cy + 2, 1, 1, '#ffffff');
    if (a) { R(x - 10, cy - 4, 7, 2, '#2a1f33'); R(x - 12, cy - 6, 3, 2, '#2a1f33'); R(x + 3, cy - 4, 7, 2, '#2a1f33'); R(x + 9, cy - 6, 3, 2, '#2a1f33'); }
    else { R(x - 10, cy, 7, 2, '#2a1f33'); R(x - 12, cy + 2, 3, 2, '#2a1f33'); R(x + 3, cy, 7, 2, '#2a1f33'); R(x + 9, cy + 2, 3, 2, '#2a1f33'); }
  },
  araignee(c, x, bas, t, fil) {
    this.c = c; const R = this.R.bind(this), b = Math.floor(t * 8) % 2;
    if (fil) R(x, 0, 1, bas - 8, 'rgba(230,230,240,0.7)');
    R(x - 4, bas - 9, 8, 6, '#1d1428'); R(x - 2, bas - 11, 4, 3, '#1d1428');
    R(x - 2, bas - 8, 1, 1, '#ff3b3b'); R(x + 1, bas - 8, 1, 1, '#ff3b3b');
    for (let k = 0; k < 3; k++) { R(x - 8, bas - 9 + k * 2 + b, 4, 1, '#1d1428'); R(x + 4, bas - 9 + k * 2 - b, 4, 1, '#1d1428'); }
    R(x - 1, bas - 6, 2, 1, '#c9a6ff');
  }
});
PB.jeu.piege_halloween = function (c, o, sx, P, tombeY) {
  const S = PB.sprites;
  if (o.t === 'cornet') S.citrouille(c, sx, o.sol, P.t + o.x);
  else if (o.t === 'ballon') { const cy = this.hautBallon(o, P); S.ombre(c, sx, o.sol, 6 - (o.sol - cy) / 8); S.squelette(c, sx, cy + 2, P.t + o.x); }
  else if (o.t === 'ballonVol') S.chauveSouris(c, sx, o.sol - 20 + Math.sin(P.t * 2 + o.x) * 1.5, P.t + o.x);
  else if (o.t === 'glace') {
    if (o.pose) S.araignee(c, sx, o.sol + 3, P.t + o.x, false);
    else S.araignee(c, sx, tombeY, P.t, true);
  }
};

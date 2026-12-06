/* =========================================================
   SORTIE AU PARC 🎢 : décors des manèges, plateformes,
   pièges et ballon sang et or.  ✏️ couleurs modifiables
   (inspiré des photos du parc, en version pixel simplifiée)
   ========================================================= */
window.PB = window.PB || {};

/* ---------------- Décors ---------------- */
Object.assign(PB.decors, {
  /* texte d'enseigne : la police pixel n'a pas de É majuscule, on dessine l'accent nous-mêmes */
  enseigne(t, x, y, taille, col) {
    this.texte(t.replace(/É/g, 'E'), x, y, taille, col);
    const x0 = x - t.length * taille / 2;
    for (let i = 0; i < t.length; i++) if (t[i] === 'É') this.R(x0 + i * taille + taille * 0.45, y - taille * 0.95, Math.max(1, taille * 0.35), Math.max(1, taille * 0.2), col);
  },
  /* fond du parc : ciel, nuages et grands arbres (dessiné dans chaque zone) */
  parc(c, a, b, camX, t) {
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, SOL); c.clip();
    for (let k = Math.floor((camX * 0.3 + a) / 150) - 1; k * 150 - camX * 0.3 < b + 60; k++) {
      const nx = k * 150 - camX * 0.3, ny = 14 + (((k * 37) % 5) + 5) % 5 * 7;
      R(nx, ny, 34, 6, '#ffffff'); R(nx + 6, ny - 4, 18, 4, '#ffffff'); R(nx + 3, ny + 6, 26, 2, '#e3f2fb');
    }
    for (let k = Math.floor((camX * 0.6 + a) / 16) - 2; k * 16 - camX * 0.6 < b + 20; k++) {
      const tx = k * 16 - camX * 0.6, h = 26 + (((k * 7) % 4) + 4) % 4 * 5;
      R(tx, SOL - 26 - h, 20, h, ((k % 3) + 3) % 3 ? '#3e7f44' : '#356f3b');
      R(tx + 3, SOL - 30 - h, 14, 5, '#4b8f4f');
    }
    c.restore();
  },

  /* entrée du parc : arche avec le nom, guichets et drapeaux */
  facadeDenain(x, sol, t) {
    const R = this.R.bind(this);
    for (const kx of [x - 50, x + 250]) {                 /* conteneurs noirs des guichets */
      R(kx, sol - 34, 80, 34, '#2b2e35'); R(kx, sol - 36, 80, 3, '#9aa0aa');
      R(kx + 8, sol - 28, 26, 12, '#8fd0f5'); R(kx + 8, sol - 30, 26, 3, '#3a7fd5');
      R(kx + 46, sol - 26, 24, 26, '#1d2026');
    }
    this.factice('BILLETS', x - 29, sol - 22, 4, '#ffffff');
    R(x + 40, sol - 96, 8, 96, '#e8742c'); R(x + 192, sol - 96, 8, 96, '#e8742c');    /* piliers */
    R(x + 30, sol - 108, 180, 34, '#ffffff'); R(x + 30, sol - 108, 180, 3, '#3a7fd5'); R(x + 30, sol - 77, 180, 3, '#3a7fd5');
    this.factice('Le grand', x + 120, sol - 99, 10, '#ff7a1a');
    this.factice('PARC', x + 120, sol - 84, 9, '#2fa6d8');
    R(x + 160, sol - 118, 3, 3, '#ffd23f'); R(x + 159, sol - 117, 5, 1, '#ffd23f'); R(x + 161, sol - 120, 1, 7, '#ffd23f');
    const cols = ['#e8423f', '#ffd23f', '#2fa6d8', '#7bd389'];
    for (let k = 0; k < 9; k++) {                        /* fanions */
      const fx = x + 36 + k * 20;
      this.c.fillStyle = cols[k % 4]; this.c.beginPath(); this.c.moveTo(fx, sol - 74); this.c.lineTo(fx + 10, sol - 74); this.c.lineTo(fx + 5, sol - 66 + Math.sin(t * 3 + k)); this.c.fill();
    }
  },

  petitesPousses(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    /* petit carrousel */
    R(x + 10, sol - 8, 80, 8, '#c9a26b'); R(x + 10, sol - 10, 80, 2, '#f0d9b5');
    for (let k = 0; k < 4; k++) R(x + 18 + k * 20, sol - 56, 3, 48, '#e0a92a');
    R(x + 6, sol - 66, 88, 10, '#fff3dd'); for (let k = 0; k < 11; k++) R(x + 6 + k * 8, sol - 66, 4, 10, k % 2 ? '#e8423f' : '#2fa6d8');
    c.fillStyle = '#e8423f'; c.beginPath(); c.moveTo(x + 4, sol - 66); c.lineTo(x + 50, sol - 86); c.lineTo(x + 96, sol - 66); c.fill();
    R(x + 48, sol - 92, 4, 6, '#ffd23f');
    for (let k = 0; k < 3; k++) {                        /* chevaux qui montent et descendent */
      const hy = sol - 34 + Math.round(Math.sin(t * 3 + k * 2) * 4), hx = x + 24 + k * 20;
      R(hx, hy, 12, 6, '#ffffff'); R(hx + 10, hy - 5, 4, 6, '#ffffff'); R(hx + 2, hy + 6, 2, 5, '#ffffff'); R(hx + 8, hy + 6, 2, 5, '#ffffff');
      R(hx + 3, hy + 1, 6, 2, ['#e8423f', '#2fa6d8', '#ffd23f'][k]); R(hx + 12, hy - 4, 1, 1, '#222');
    }
    /* manège d'avions */
    const cx = x + 160;
    R(cx - 3, sol - 60, 6, 60, '#7a4cc9'); R(cx - 14, sol - 6, 28, 6, '#5aa9ff');
    const ang = t * 1.4;
    for (let k = 0; k < 2; k++) {
      const d = Math.cos(ang + k * Math.PI) * 42, px = cx + d, py = sol - 44 + Math.sin(ang + k * Math.PI) * 3;
      R(Math.min(cx, px), sol - 56, Math.abs(d), 2, '#9aa3ad');
      R(px - 10, py, 20, 7, k ? '#d23cc0' : '#ffd23f'); R(px - 3, py - 4, 4, 4, '#3a7fd5');
      R(px - 14, py + 2, 28, 2, '#7bd389');
      R(px + 10, py - 2 + (Math.floor(t * 20) % 2) * 6, 2, 5, '#e8423f');
    }
    this.factice('LES PETITES POUSSES', x + 100, sol - 116, 5, '#ff7a1a');
  },

  canardsDecor(x, sol, t) {
    const R = this.R.bind(this);
    R(x + 30, sol - 6, 220, 6, '#2f8fd8');
    for (let k = 0; k < 220; k += 10) R(x + 30 + ((k + t * 12) % 220), sol - 8, 6, 2, '#8fd0f5');
    R(x + 30, sol - 26, 2, 26, '#2b2e35'); R(x + 248, sol - 26, 2, 26, '#2b2e35');
    R(x + 30, sol - 26, 220, 1, '#2b2e35'); R(x + 30, sol - 16, 220, 1, '#2b2e35');
    this.factice('LES CANARDS', x + 140, sol - 40, 5, '#ffb000');
  },

  tasses(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x + 8, sol - 120, 10, 120, '#ffd23f');             /* mât rayé jaune et violet */
    for (let k = 0; k < 120; k += 10) R(x + 8, sol - 120 + k, 10, 4, '#7a4cc9');
    R(x + 5, sol - 128, 16, 8, '#2fa6d8');
    c.fillStyle = '#b48cc8'; c.beginPath(); c.ellipse(x + 210, sol - 3, 160, 6, 0, 0, Math.PI * 2); c.fill();
    R(x + 50, sol - 3, 320, 3, '#e3c26b');
    /* grande théière turquoise au milieu */
    const tx = x + 260;
    R(tx - 16, sol - 52, 32, 44, '#1fa8a0'); R(tx - 20, sol - 44, 40, 30, '#1fa8a0');
    R(tx - 16, sol - 40, 32, 2, '#e3c26b'); R(tx - 16, sol - 22, 32, 2, '#e3c26b');
    R(tx - 10, sol - 60, 20, 8, '#c9a24c'); R(tx - 3, sol - 66, 6, 6, '#c9a24c');
    R(tx + 20, sol - 40, 12, 3, '#1fa8a0'); R(tx + 30, sol - 46, 3, 8, '#1fa8a0');
    R(tx - 28, sol - 46, 8, 3, '#1fa8a0'); R(tx - 28, sol - 46, 3, 20, '#1fa8a0'); R(tx - 28, sol - 28, 8, 3, '#1fa8a0');
    R(tx - 4, sol - 8, 8, 8, '#c95fa8');
    this.factice('LES TASSES', x + 210, sol - 108, 6, '#e8423f');
    this.factice('ENCHANTÉES', x + 210, sol - 97, 6, '#e8423f');
  },

  ferme(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x, sol - 96, 150, 96, '#d9b780');                  /* maison en bois */
    for (let k = sol - 92; k < sol; k += 6) R(x, k, 150, 1, '#b8955f');
    c.fillStyle = '#8a5a32'; c.beginPath(); c.moveTo(x - 8, sol - 96); c.lineTo(x + 75, sol - 128); c.lineTo(x + 158, sol - 96); c.fill();
    R(x + 18, sol - 82, 18, 46, '#f4ede0');              /* fenêtre en losanges */
    for (let k = 0; k < 4; k++) { c.fillStyle = '#2b2e35'; c.beginPath(); c.moveTo(x + 27, sol - 80 + k * 11); c.lineTo(x + 32, sol - 75 + k * 11); c.lineTo(x + 27, sol - 70 + k * 11); c.lineTo(x + 22, sol - 75 + k * 11); c.fill(); }
    R(x + 60, sol - 70, 30, 6, '#8a5a32'); for (let k = 0; k < 30; k += 5) R(x + 60 + k, sol - 78, 2, 8, '#8a5a32');
    R(x + 100, sol - 50, 28, 50, '#6b3f22'); R(x + 104, sol - 46, 9, 46, '#7a4a2a');
    /* tour blanche avec spirale bleue et bouclier */
    R(x + 150, sol - 110, 34, 110, '#f4f4f0');
    for (let k = 0; k < 6; k++) R(x + 150 + (k % 2) * 14, sol - 100 + k * 16, 20, 5, '#7a8fd5');
    R(x + 156, sol - 128, 24, 20, '#c95fa8'); R(x + 160, sol - 124, 16, 12, '#e3c26b'); R(x + 166, sol - 120, 4, 4, '#8a5a32');
    /* barrière et petite vache */
    for (let k = 0; k < 7; k++) R(x + 200 + k * 14, sol - 18, 3, 18, '#c98d4e');
    R(x + 200, sol - 14, 90, 2, '#c98d4e'); R(x + 200, sol - 8, 90, 2, '#c98d4e');
    R(x + 300, sol - 18, 18, 10, '#ffffff'); R(x + 304, sol - 18, 5, 5, '#222'); R(x + 314, sol - 14, 3, 3, '#222');
    R(x + 316, sol - 22, 7, 7, '#ffffff'); R(x + 321, sol - 18, 3, 3, '#f2a7b8'); R(x + 320, sol - 21, 1, 1, '#222');
    R(x + 301, sol - 8, 2, 8, '#ffffff'); R(x + 313, sol - 8, 2, 8, '#ffffff');
    this.factice('LA PETITE', x + 75, sol - 140, 6, '#3f8f4f');
    this.factice('FERME', x + 75, sol - 131, 5, '#3f8f4f');
  },

  grandeRoue(x, sol, t) {
    const R = this.R.bind(this), c = this.c, cx = x + 80, cy = sol - 72, r = 50;
    c.fillStyle = '#2fae5a'; c.beginPath(); c.moveTo(cx - 3, cy); c.lineTo(cx + 3, cy); c.lineTo(cx + 16, sol); c.lineTo(cx - 16, sol); c.fill();
    R(cx - 22, sol - 4, 44, 4, '#2fae5a');
    c.strokeStyle = '#e8742c'; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();
    const a0 = t * 0.5, cols = ['#e8423f', '#2f6fd8', '#ffd23f', '#ff8c1a', '#d23cc0', '#2fa6d8'];
    for (let k = 0; k < 12; k++) {
      const a = a0 + k * Math.PI / 6;
      c.strokeStyle = k % 2 ? '#ffd23f' : '#e8742c'; c.lineWidth = 1; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); c.stroke();
      if (Math.sin(t * 6 + k) > 0) R(cx + Math.cos(a + 0.26) * r - 1, cy + Math.sin(a + 0.26) * r - 1, 2, 2, '#fff3a0');
    }
    c.fillStyle = '#2fae5a'; c.beginPath(); c.arc(cx, cy, 8, 0, Math.PI * 2); c.fill(); R(cx - 3, cy - 3, 6, 6, '#ffd23f');
    for (let k = 0; k < 6; k++) {                        /* nacelles (elles restent droites) */
      const a = a0 + k * Math.PI / 3, gx = cx + Math.cos(a) * r, gy = cy + Math.sin(a) * r;
      R(gx - 1, gy, 2, 5, '#9aa3ad');
      R(gx - 8, gy + 3, 16, 3, cols[k]); R(gx - 7, gy + 6, 14, 10, cols[k]); R(gx - 5, gy + 8, 10, 4, '#fff8ee');
    }
  },

  serpentinTaches(x, sol, t) {
    const R = this.R.bind(this);
    const y0 = sol - 34;
    for (let k = 0; k < 300; k += 30) R(x + k + 4, y0 + 4, 3, sol - y0 - 4, '#c9ced6');
    R(x, y0, 300, 3, '#e8423f'); R(x, y0 + 5, 300, 2, '#e8423f');
    for (let k = 0; k < 4; k++) {                        /* wagons blancs à taches noires */
      const wx = x + ((t * 60 + k * 24) % 300);
      R(wx, y0 - 9, 20, 9, '#ffffff'); R(wx + 3, y0 - 7, 4, 3, '#1d1f26'); R(wx + 12, y0 - 5, 3, 3, '#1d1f26');
      if (k === 3) { R(wx + 18, y0 - 13, 7, 8, '#ffffff'); R(wx + 21, y0 - 12, 2, 4, '#1d1f26'); R(wx + 24, y0 - 8, 2, 2, '#1d1f26'); }
    }
    R(x + 120, sol - 22, 50, 22, '#e8423f'); for (let k = 0; k < 5; k++) R(x + 122 + k * 10, sol - 22 + k * 4, 10, 2, '#b8bcc4');
  },

  galion(x, sol, t) {
    const R = this.R.bind(this), c = this.c, px = x + 110, py = sol - 122;
    c.strokeStyle = '#e8318f'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(x + 20, sol); c.lineTo(px, py); c.lineTo(x + 200, sol); c.stroke();
    c.lineWidth = 3; c.beginPath(); c.moveTo(x + 52, sol - 44); c.lineTo(x + 168, sol - 44); c.stroke();
    R(x + 50, sol - 64, 120, 16, '#e8742c'); R(x + 52, sol - 62, 116, 12, '#ffd23f');
    this.factice('LE GALION', x + 110, sol - 56, 5, '#8a3a1a');
    /* tête de pirate tout en haut */
    R(px - 6, py - 12, 12, 10, '#f0c39a'); R(px - 9, py - 17, 18, 6, '#6b3f22'); R(px - 4, py - 4, 8, 3, '#8a5a32');
    /* le bateau qui se balance */
    const a = Math.sin(t * 1.3) * 0.9, bx = px + Math.sin(a) * 82, by = py + Math.cos(a) * 82;
    c.strokeStyle = '#e8318f'; c.lineWidth = 2; c.beginPath(); c.moveTo(px - 4, py); c.lineTo(bx - 14, by - 6); c.moveTo(px + 4, py); c.lineTo(bx + 14, by - 6); c.stroke();
    c.save(); c.translate(bx, by); c.rotate(a);
    c.fillStyle = '#c4521e'; c.beginPath(); c.moveTo(-44, -10); c.lineTo(44, -10); c.lineTo(36, 8); c.lineTo(-36, 8); c.fill();
    c.fillStyle = '#8a3a1a'; c.fillRect(-46, -14, 8, 6); c.fillRect(38, -14, 8, 6);
    for (let k = 0; k < 6; k++) { c.fillStyle = '#ffd23f'; c.fillRect(-36 + k * 13, -6, 8, 8); c.fillStyle = '#e8742c'; c.fillRect(-34 + k * 13, -4, 4, 4); }
    c.fillStyle = '#3a2414'; for (let k = 0; k < 6; k++) c.fillRect(-34 + k * 13, -14, 5, 4);
    c.restore();
  },

  miniPirate(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    R(x, sol - 30, 100, 30, '#2fae5a'); R(x, sol - 32, 100, 3, '#c98d4e');
    c.fillStyle = '#4fc36a'; c.beginPath(); c.arc(x + 30, sol - 50, 24, 0, Math.PI * 2); c.fill();
    R(x + 10, sol - 26, 6, 10, '#ffffff'); R(x + 80, sol - 24, 10, 10, '#c9ced6');
    c.strokeStyle = '#e8423f'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 40, sol - 30); c.lineTo(x + 60, sol - 84); c.lineTo(x + 80, sol - 30); c.stroke();
    const a = Math.sin(t * 1.8) * 0.7, bx = x + 60 + Math.sin(a) * 40, by = sol - 84 + Math.cos(a) * 40;
    c.beginPath(); c.moveTo(x + 60, sol - 84); c.lineTo(bx, by); c.stroke();
    c.save(); c.translate(bx, by); c.rotate(a);
    c.fillStyle = '#c9ced6'; c.fillRect(-16, -6, 32, 10); c.fillStyle = '#8a5a32'; c.fillRect(-18, -8, 4, 4); c.fillRect(14, -8, 4, 4);
    c.restore();
    this.factice('LE MINI', x + 50, sol - 104, 5, '#e8423f');
    this.factice('BATEAU PIRATE', x + 50, sol - 96, 5, '#e8423f');
  },

  asPilotage(x, sol, t) {
    const R = this.R.bind(this), cx = x + 100;
    R(cx - 12, sol - 76, 24, 76, '#b9a27c'); for (let k = sol - 72; k < sol; k += 6) R(cx - 12, k, 24, 1, '#9e8862');
    R(cx - 16, sol - 90, 32, 14, '#d6d6ce'); R(cx - 13, sol - 87, 26, 6, '#8fd0f5'); R(cx - 18, sol - 92, 36, 3, '#e8423f');
    R(cx - 40, sol - 6, 80, 6, '#d6d6ce'); for (let k = 0; k < 80; k += 8) R(cx - 40 + k, sol - 6, 4, 2, '#ffd23f');
    const planes = [['#ffd23f', '#e8423f'], ['#c9ced6', '#2f6fd8'], ['#ffd23f', '#e8423f'], ['#c9ced6', '#2f6fd8']];
    const devant = [];
    for (let k = 0; k < 4; k++) {
      const a = t * 1.1 + k * Math.PI / 2, d = Math.cos(a) * 70, z = Math.sin(a), py = sol - 50 + Math.round(z * 3);
      devant.push([z, () => {
        R(Math.min(cx, cx + d), sol - 74, Math.abs(d), 2, '#9aa3ad');
        R(cx + d - 10, py, 20, 7, planes[k][0]); R(cx + d - 13, py - 1, 4, 3, planes[k][1]);
        R(cx + d - 3, py - 4, 6, 4, '#8fd0f5'); R(cx + d - 14, py + 2, 28, 2, planes[k][0]);
        R(cx + d + 10, py - 1 + (Math.floor(t * 20) % 2) * 5, 2, 5, '#8a5a32');
      }]);
    }
    devant.sort((p, q) => p[0] - q[0]).forEach(p => p[1]());
    this.factice('LES AS DU PILOTAGE', x + 100, sol - 112, 5, '#e8423f');
  },

  kiosques(x, sol, t) {
    const R = this.R.bind(this);
    R(x + 140, sol - 40, 120, 40, '#2b2e35'); R(x + 140, sol - 42, 120, 3, '#9aa0aa');
    R(x + 148, sol - 32, 48, 14, '#8fd0f5'); R(x + 206, sol - 32, 48, 14, '#8fd0f5');
    R(x + 146, sol - 50, 108, 10, '#ff7a1a');
    this.factice('LES DÉLICES SALÉS', x + 200, sol - 44, 4, '#ffffff');
    R(x + 280, sol - 22, 14, 22, '#e3c26b'); for (let k = 0; k < 22; k += 5) R(x + 280, sol - 22 + k, 14, 1, '#c9a24c');
  },

  trainMine(x, sol, t) {
    const R = this.R.bind(this), L = 620;
    const yr = (u) => sol - 46 - Math.sin(u / L * Math.PI * 3) * 22;
    for (let u = 0; u < L; u += 40) R(x + u, yr(u) + 3, 3, sol - yr(u) - 3, '#c9ced6');
    for (let u = 0; u < L; u += 2) { R(x + u, yr(u), 2, 3, '#8a4a22'); if (u % 8 === 0) R(x + u, yr(u) + 3, 2, 2, '#6b3a1a'); }
    const pos = (t * 90) % (L + 120) - 60;
    for (let k = 3; k >= 0; k--) {                       /* locomotive verte + wagons */
      const u = pos - k * 18; if (u < 0 || u > L) continue;
      const wy = Math.round(yr(u)) - 10, wx = x + u - 8;
      if (k === 0) { R(wx, wy, 16, 10, '#1f8a4a'); R(wx + 10, wy - 8, 4, 8, '#2b2e35'); R(wx + 1, wy - 5, 7, 5, '#1f8a4a'); R(wx + 14, wy + 3, 3, 3, '#ffe066'); }
      else { R(wx, wy + 2, 16, 8, '#1f6a3a'); R(wx + 3, wy - 2, 3, 4, '#f0c39a'); R(wx + 9, wy - 2, 3, 4, '#f0c39a'); }
    }
    this.factice('LE TRAIN DE LA MINE', x + 160, sol - 108, 5, '#e8742c');
  },

  dropTour(x, sol, t) {
    const R = this.R.bind(this), cx = x + 50;
    R(cx - 7, 8, 14, sol - 8, '#7a3a22');
    for (let y = 12; y < sol; y += 12) { R(cx - 7, y, 14, 1, '#a85a32'); for (let k = 0; k < 12; k++) R(cx - 6 + k, y + k, 1, 1, '#a85a32'); }
    R(cx - 2, 8, 4, sol - 8, '#c9ced6');
    R(cx - 12, 0, 24, 12, '#ffd23f'); R(cx - 12, 10, 24, 2, '#c9a24c');
    /* la nacelle : monte doucement, tombe d'un coup ! */
    const cyc = (t % 7) / 7, haut = 20, bas = sol - 28;
    const gy = cyc < 0.6 ? bas - (bas - haut) * (cyc / 0.6) : cyc < 0.75 ? haut : haut + (bas - haut) * Math.min(1, Math.pow((cyc - 0.75) / 0.1, 2));
    R(cx - 22, gy, 44, 6, '#c9a24c'); R(cx - 20, gy + 6, 40, 2, '#9e7f3a');
    this.c.strokeStyle = '#c9ced6'; this.c.lineWidth = 1; this.c.beginPath(); this.c.ellipse(cx, gy - 8, 26, 4, 0, 0, Math.PI * 2); this.c.stroke();
    for (let k = 0; k < 5; k++) { const sx = cx - 18 + k * 9; R(sx, gy - 5, 4, 5, '#2b2e35'); R(sx + 1, gy + 8, 2, 5, k % 2 ? '#2f6fd8' : '#f0c39a'); }
    R(cx - 30, sol - 8, 60, 8, '#e8423f'); R(cx - 30, sol - 8, 60, 2, '#ffffff');
  },

  chaisesVolantes(x, sol, t) {
    const R = this.R.bind(this), c = this.c, cx = x + 70;
    R(cx - 4, sol - 92, 8, 92, '#ffd23f'); R(cx - 26, sol - 10, 52, 10, '#ffffff'); R(cx - 26, sol - 10, 52, 3, '#e8423f');
    c.strokeStyle = '#e8423f'; c.lineWidth = 2; c.beginPath(); c.ellipse(cx, sol - 96, 30, 5, 0, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = '#ffd23f'; c.beginPath(); c.ellipse(cx, sol - 102, 22, 4, 0, 0, Math.PI * 2); c.stroke();
    const seats = [];
    for (let k = 0; k < 8; k++) {
      const a = t * 1.6 + k * Math.PI / 4, ex = cx + Math.cos(a) * 52, z = Math.sin(a), ey = sol - 52 + z * 4;
      seats.push([z, () => {
        c.strokeStyle = '#c9ced6'; c.lineWidth = 1; c.beginPath(); c.moveTo(cx + Math.cos(a) * 28, sol - 96); c.lineTo(ex, ey); c.stroke();
        R(ex - 4, ey, 8, 6, k % 2 ? '#d23cc0' : '#2f6fd8'); R(ex - 2, ey + 6, 2, 4, '#f0c39a');
      }]);
    }
    seats.sort((p, q) => p[0] - q[0]).forEach(p => p[1]());
  },

  terrasse(x, sol, t) {
    const R = this.R.bind(this), c = this.c;
    for (const px of [x + 30, x + 150, x + 270]) {      /* grands parasols blancs */
      R(px - 1, sol - 54, 3, 54, '#5b5f68');
      c.fillStyle = '#f6f2e6'; c.beginPath(); c.moveTo(px - 40, sol - 46); c.lineTo(px, sol - 62); c.lineTo(px + 40, sol - 46); c.fill();
      R(px - 40, sol - 46, 80, 2, '#ddd6c4');
    }
    for (let k = 0; k < 320; k += 6) R(x + k, sol - 14 + (k % 12 ? 0 : -3), 5, 14 - (k % 12 ? 0 : -3), '#c98d4e');
  }
});

/* ---------------- Plateformes ---------------- */
const plateformeAvantDenain = PB.decors.plateforme;
PB.decors.plateforme = function (c, p, camX, t) {
  this.c = c;
  const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
  const x = p.x - camX, y = Math.round(p.yAct !== undefined ? p.yAct : p.y), w = p.w;
  const roue = (rx, r) => { c.fillStyle = '#2b2b2b'; c.beginPath(); c.arc(rx, SOL - r, r, 0, Math.PI * 2); c.fill(); R(rx - 1, SOL - r - 1, 2, 2, '#9aa3ad'); };
  if (p.type === 'camionPousses') {                    /* camion de pompiers du manège des petits */
    R(x, y + 4, w, SOL - y - 10, '#5ab8e8'); R(x, y, w - 14, 4, '#ff8c1a');
    R(x + 4, y + 8, 14, 10, '#ffe066'); R(x + 6, y + 10, 10, 6, '#ff5a3a');
    R(x + w - 14, y - 6, 14, SOL - y, '#ffd23f'); R(x + w - 11, y - 3, 8, 7, '#d8f3ff'); R(x + w - 8, y - 10, 4, 4, '#2f6fd8');
    roue(x + 9, 5); roue(x + w - 8, 5);
    return;
  }
  if (p.type === 'canardManege') {
    R(x - 2, SOL - 6, w + 4, 6, '#2f8fd8');
    R(x, y + 6, w, SOL - y - 12, '#ffd23f'); R(x + 2, y + 10, w - 8, 4, '#ff8c1a');
    R(x + w - 10, y - 4, 10, 10, '#ffd23f'); R(x + w - 3, y + 1, 6, 3, '#ff8c1a'); R(x + w - 5, y - 1, 2, 2, '#1d1f26');
    R(x, y + 4, w - 10, 2, '#e0b520');
    return;
  }
  if (p.type === 'tasse') {
    const col = ['#d23cc0', '#ff8c1a', '#1fa8a0'][(p.x / 10 | 0) % 3];
    R(x - 4, SOL - 4, w + 8, 4, col);
    R(x, y, w, SOL - y - 8, col); R(x + 2, y + 2, w - 4, 2, 'rgba(255,255,255,0.35)');
    R(x + 4, y + 8, w - 8, 1, '#ffe066'); R(x + w, y + 4, 4, 10, col); R(x + w + 3, y + 6, 2, 6, col);
    R(x + 2, SOL - 8, w - 4, 4, col);
    return;
  }
  if (p.type === 'tracteur') {                         /* tracteur vert de la ferme (on monte sur le toit) */
    R(x, y, w, 4, '#2fae5a'); R(x + 4, y + 4, 2, 18, '#2fae5a'); R(x + w - 6, y + 4, 2, 18, '#2fae5a');
    R(x + 2, SOL - 22, w - 4, 10, '#3fbf5a'); R(x + w - 18, SOL - 30, 16, 10, '#3fbf5a'); R(x + w - 14, SOL - 36, 3, 8, '#9aa3ad');
    R(x + w - 3, SOL - 26, 3, 3, '#ff5a3a');
    roue(x + 12, 10); R(x + 9, SOL - 13, 6, 6, '#3fbf5a'); roue(x + w - 10, 6);
    return;
  }
  if (p.type === 'foin') {
    R(x, y, w, SOL - y, '#e8c860'); for (let k = y + 4; k < SOL; k += 5) R(x, k, w, 1, '#c9a840');
    R(x + 6, y, 2, SOL - y, '#a8742c'); R(x + w - 8, y, 2, SOL - y, '#a8742c');
    return;
  }
  if (p.type === 'tableBois') {                        /* table de pique-nique en bois clair */
    R(x, y, w, 4, '#e8c06a'); R(x, y + 4, w, 1, '#b8903c');
    R(x + 6, y + 5, 4, SOL - y - 5, '#d4a84c'); R(x + w - 10, y + 5, 4, SOL - y - 5, '#d4a84c');
    R(x - 4, SOL - 10, w + 8, 3, '#e8c06a');
    return;
  }
  if (p.type === 'conteneur') {
    R(x, y, w, SOL - y, '#2b2e35'); R(x, y, w, 3, '#9aa0aa');
    for (let k = 4; k < w; k += 6) R(x + k, y + 4, 1, SOL - y - 4, '#3a3d46');
    R(x + 6, y + 8, w - 12, 8, '#8fd0f5'); R(x + 6, y + 6, w - 12, 2, '#2f6fd8');
    return;
  }
  if (p.type === 'wagonMine') {
    R(x - 10, SOL - 3, w + 20, 3, '#8a4a22');
    R(x, y, w, SOL - y - 8, '#1f8a4a'); R(x, y, w, 2, '#3fbf5a'); R(x + 4, y + 6, w - 8, 2, '#ffd23f');
    roue(x + 8, 4); roue(x + w - 8, 4);
    return;
  }
  plateformeAvantDenain.call(this, c, p, camX, t);
};

/* ---------------- Pièges et ballon ---------------- */
Object.assign(PB.sprites, {
  /* canard jaune du manège, posé par terre */
  canardPiege(c, x, sol, t) {
    this.c = c; const R = this.R.bind(this), b = Math.floor(t * 4) % 2;
    R(x - 7, sol - 7, 12, 7, '#ffd23f'); R(x - 8, sol - 5, 2, 3, '#ffd23f');
    R(x + 1, sol - 13, 7, 7, '#ffd23f'); R(x + 8, sol - 10 + b, 4, 2, '#ff8c1a'); R(x + 5, sol - 11, 1, 1, '#1d1f26');
    R(x - 4, sol - 5, 6, 2, '#e0b520'); R(x - 9, sol - 1, 18, 1, '#2f8fd8');
  },
  /* tasse folle qui saute */
  tasseSaut(c, x, cy, t) {
    this.c = c; const R = this.R.bind(this), col = ['#d23cc0', '#ff8c1a', '#1fa8a0'][Math.floor(t) % 3 < 0 ? 0 : Math.floor(t) % 3];
    R(x - 7, cy - 5, 14, 10, col); R(x - 6, cy - 6, 12, 2, '#ffffff'); R(x - 5, cy, 10, 1, '#ffe066');
    R(x + 7, cy - 3, 3, 6, col); R(x - 8, cy + 5, 16, 2, col);
    R(x - 3, cy - 2, 1, 2, '#1d1f26'); R(x + 2, cy - 2, 1, 2, '#1d1f26');
  },
  /* mouette qui vole bas (Fiston passe dessous) */
  mouette(c, x, cy, t) {
    this.c = c; const R = this.R.bind(this), aile = Math.sin(t * 10) > 0;
    R(x - 6, cy - 2, 12, 5, '#ffffff'); R(x + 5, cy - 4, 5, 5, '#ffffff'); R(x + 10, cy - 2, 3, 2, '#ffb000'); R(x + 8, cy - 3, 1, 1, '#1d1f26');
    R(x - 9, cy - 1, 4, 3, '#c9ced6');
    if (aile) { R(x - 4, cy - 9, 8, 7, '#e6e9ee'); R(x - 4, cy - 10, 4, 2, '#5b5f68'); }
    else { R(x - 4, cy + 3, 8, 5, '#e6e9ee'); R(x - 4, cy + 7, 4, 2, '#5b5f68'); }
  },
  /* barbe à papa qui tombe… */
  barbeTombe(c, x, bas) {
    this.c = c; const R = this.R.bind(this);
    R(x - 1, bas - 4, 2, 4, '#f6f2e6');
    c.fillStyle = '#8fd3ff'; c.beginPath(); c.arc(x, bas - 10, 6, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(x - 4, bas - 12, 4, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(x + 4, bas - 13, 4, 0, Math.PI * 2); c.fill();
    R(x - 3, bas - 15, 2, 2, '#e6f6ff'); R(x + 2, bas - 9, 2, 2, '#ff9ad5');
  },
  /* … et collée par terre */
  barbeSol(c, x, sol) {
    this.c = c; const R = this.R.bind(this);
    R(x - 7, sol - 4, 14, 4, '#8fd3ff'); R(x - 5, sol - 7, 10, 3, '#8fd3ff'); R(x - 3, sol - 9, 6, 2, '#ff9ad5');
    R(x + 3, sol - 12, 2, 6, '#f6f2e6');
  },
  /* ballon de foot sang et or */
  ballonLens(c, x, y, r, a) {
    c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#e8232b'; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, a, a + Math.PI / 2); c.fill();
    c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, a + Math.PI, a + Math.PI * 1.5); c.fill();
    this.c = c; this.R(x - 1, y - r + 1, 2, 1, '#ffffff');
  }
});
const projectileAvantDenain = PB.sprites.projectile, bonusAvantDenain = PB.sprites.bonus;
PB.sprites.projectile = function (c, x, y, a, age) {
  if (a.type !== 'foot') return projectileAvantDenain.call(this, c, x, y, a, age);
  this.c = c;
  for (let k = 1; k < 4; k++) this.R(x - k * 5, y + k, 2, 1, 'rgba(255,255,255,0.6)');
  this.ballonLens(c, x, y, 4, age * 16);
};
PB.sprites.bonus = function (c, x, y, type, t) {
  if (type !== 'foot') return bonusAvantDenain.call(this, c, x, y, type, t);
  this.c = c;
  y = Math.round(y + Math.sin(t * 3) * 2);
  c.fillStyle = 'rgba(255,210,63,0.45)'; c.beginPath(); c.arc(x, y, 11 + Math.sin(t * 5), 0, Math.PI * 2); c.fill();
  this.ballonLens(c, x, y, 6, t * 2);
};

/* pièges du parc : canards, tasses folles, mouettes, barbe à papa */
PB.jeu.piegeDenain = function (c, o, sx, P, tombeY) {
  const S = PB.sprites;
  if (o.t === 'cornet') S.canardPiege(c, sx, o.sol, P.t + o.x);
  else if (o.t === 'ballon') { const cy = this.hautBallon(o, P); S.ombre(c, sx, o.sol, 6 - (o.sol - cy) / 8); S.tasseSaut(c, sx, cy, P.t + o.x); }
  else if (o.t === 'ballonVol') S.mouette(c, sx, o.sol - 20 + Math.sin(P.t * 2 + o.x) * 1.5, P.t * 1.5 + o.x);
  else if (o.t === 'glace') {
    if (o.pose) S.barbeSol(c, sx, o.sol);
    else { S.ombre(c, sx, o.sol, 4); S.barbeTombe(c, sx, tombeY); }
  }
};

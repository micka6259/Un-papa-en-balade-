/* =========================================================
   SCÈNES DOUCES : les décors de fond de toutes les étapes,
   en formes rondes (ciel, montagnes, arbres, murs…).

   Chaque ambiance = un ciel (ou un mur) + des « couches »
   qui défilent plus ou moins vite (effet de profondeur).
   ✏️ Change les couleurs ou ajoute des couches librement.
   ========================================================= */
window.PB = window.PB || {};

(function () {
  const TRAIT = '#2a1e30';
  const hasard = (n) => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5; return s - Math.floor(s); };
  const rond = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, Math.PI * 2); c.fill(); };
  const ovale = (c, x, y, rx, ry, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, Math.PI * 2); c.fill(); };
  const boite = (c, x, y, w, h, r, col) => { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, Math.max(0.1, w), Math.max(0.1, h), r); c.fill(); };
  const contour = (c, ep) => { c.lineWidth = ep || 0.7; c.strokeStyle = TRAIT; c.lineJoin = 'round'; c.stroke(); };

  /* éclaircir / assombrir une couleur '#rrggbb' (k > 0 = plus clair) */
  function teinte(hex, k) {
    if (!hex || hex[0] !== '#' || hex.length < 7) return hex || '#888888';
    const n = [1, 3, 5].map(i => parseInt(hex.substr(i, 2), 16));
    const m = n.map(v => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)));
    return '#' + m.map(v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join('');
  }
  PB.teinte = teinte;

  /* répète un dessin tous les « pas » pixels, en tenant compte de la profondeur v */
  function repete(X, v, pas, fn) {
    const dec = X.camX * v;
    for (let k = Math.floor((dec + X.a) / pas) - 1; k * pas - dec < X.b + pas; k++) fn(k * pas - dec, k);
  }
  /* une ligne de crêtes douces (montagnes, collines, vagues…) */
  function cretes(c, X, v, base, amp, col, freq, phase) {
    c.fillStyle = col; c.beginPath(); c.moveTo(X.a - 2, X.SOL + 2);
    for (let x = X.a - 2; x <= X.b + 4; x += 3) {
      const m = (x + X.camX * v) * (freq || 1);
      c.lineTo(x, base - amp * (0.5 + 0.3 * Math.sin(m * 0.011 + (phase || 0)) + 0.2 * Math.sin(m * 0.027 + 1.3 + (phase || 0))));
    }
    c.lineTo(X.b + 4, X.SOL + 2); c.closePath(); c.fill();
  }

  /* ---------------- les couches ---------------- */
  const G = {
    montagnes(c, X, L) {
      cretes(c, X, L.v, L.y, L.h, L.col, 0.7);
      if (L.col2) {                                         /* neige sur les sommets */
        c.save(); c.beginPath(); c.rect(X.a, 0, X.b - X.a, L.y - L.h * 0.62); c.clip();
        cretes(c, X, L.v, L.y, L.h, L.col2, 0.7); c.restore();
      }
    },
    collines(c, X, L) { cretes(c, X, L.v, L.y, L.h, L.col, 1, L.phase || 2); },
    vagues(c, X, L) {
      boite(c, X.a, L.y, X.b - X.a, X.SOL - L.y + 2, 0, L.col);
      c.fillStyle = L.col2 || '#ffffff';
      repete(X, L.v, 14, (x, k) => { const y = L.y + 2 + Math.sin(X.t * 2 + k) * 1.2; c.beginPath(); c.ellipse(x, y, 5, 0.8, 0, 0, Math.PI * 2); c.fill(); });
      c.fillStyle = 'rgba(255,255,255,0.25)'; repete(X, L.v * 1.2, 23, (x, k) => { c.fillRect(x, L.y + 8 + hasard(k) * (X.SOL - L.y - 12), 8, 0.8); });
    },
    arbres(c, X, L) {
      repete(X, L.v, L.pas || 34, (x, k) => {
        x += hasard(k) * 12; const r = L.h * (0.7 + hasard(k + 4) * 0.5), y = L.y - hasard(k + 2) * 6;
        boite(c, x - 1.2, y - 2, 2.4, X.SOL - y, 1, L.tronc || '#7a5634');
        rond(c, x, y - r * 0.7, r, hasard(k + 7) > 0.5 ? L.col : teinte(L.col, -0.1));
        rond(c, x - r * 0.45, y - r * 0.3, r * 0.7, teinte(L.col, -0.05));
        rond(c, x - r * 0.3, y - r * 1.05, r * 0.38, 'rgba(255,255,255,0.22)');
        if (L.col2) for (let i = 0; i < 4; i++) rond(c, x + (hasard(k * 5 + i) - 0.5) * r * 1.4, y - r * 0.7 + (hasard(k * 7 + i) - 0.5) * r * 1.2, 1.2, L.col2);
      });
    },
    arbresMorts(c, X, L) {
      repete(X, L.v, 46, (x, k) => {
        x += hasard(k) * 16; const h = L.h * (0.7 + hasard(k + 1) * 0.5);
        c.strokeStyle = L.col; c.lineCap = 'round'; c.lineWidth = 3;
        c.beginPath(); c.moveTo(x, X.SOL); c.quadraticCurveTo(x - 2, X.SOL - h * 0.5, x + 1, X.SOL - h); c.stroke();
        c.lineWidth = 1.4;
        for (let i = 0; i < 3; i++) { const yy = X.SOL - h * (0.45 + i * 0.18), s = i % 2 ? 1 : -1; c.beginPath(); c.moveTo(x, yy); c.quadraticCurveTo(x + s * 5, yy - 2, x + s * 8, yy - 7); c.stroke(); }
      });
    },
    sapins(c, X, L) {
      repete(X, L.v, L.pas || 22, (x, k) => {
        x += hasard(k) * 10; const h = L.h * (0.75 + hasard(k + 3) * 0.5), y = L.y;
        boite(c, x - 1, y - 3, 2, X.SOL - y + 3, 1, '#6b4a2c');
        for (let i = 0; i < 3; i++) {
          const yy = y - i * h * 0.28, l = h * (0.42 - i * 0.1);
          c.beginPath(); c.moveTo(x, yy - h * 0.42); c.quadraticCurveTo(x + l * 0.4, yy - h * 0.1, x + l, yy); c.lineTo(x - l, yy); c.quadraticCurveTo(x - l * 0.4, yy - h * 0.1, x, yy - h * 0.42);
          c.fillStyle = i % 2 ? L.col : teinte(L.col, 0.08); c.fill();
          if (L.col2) { c.fillStyle = L.col2; c.beginPath(); c.ellipse(x, yy - h * 0.34, l * 0.3, 1.2, 0, 0, Math.PI * 2); c.fill(); }
        }
        if (L.lumieres) for (let i = 0; i < 4; i++) rond(c, x + (hasard(k + i) - 0.5) * h * 0.5, y - hasard(k * 3 + i) * h * 0.7, 0.9, ['#ff5a5a', '#ffe066', '#5aa9ff'][i % 3]);
      });
    },
    palmiers(c, X, L) {
      repete(X, L.v, L.pas || 58, (x, k) => {
        x += hasard(k) * 20; const h = L.h * (0.8 + hasard(k + 2) * 0.4), tx = x + 6, ty = X.SOL - h;
        c.strokeStyle = L.tronc || '#a8763c'; c.lineWidth = 3; c.lineCap = 'round';
        c.beginPath(); c.moveTo(x, X.SOL); c.quadraticCurveTo(x + 1, X.SOL - h * 0.5, tx, ty); c.stroke();
        c.fillStyle = L.col;
        for (let i = 0; i < 5; i++) {
          const a = -Math.PI / 2 + (i - 2) * 0.75 + Math.sin(X.t + k) * 0.05;
          c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + Math.cos(a - 0.3) * 10, ty + Math.sin(a - 0.3) * 10 - 3, tx + Math.cos(a) * 15, ty + Math.sin(a) * 9 + 5);
          c.quadraticCurveTo(tx + Math.cos(a + 0.2) * 8, ty + Math.sin(a + 0.2) * 6, tx, ty); c.fill();
        }
        rond(c, tx, ty + 2, 1.8, '#7a4c24');
      });
    },
    acacias(c, X, L) {
      repete(X, L.v, 70, (x, k) => {
        x += hasard(k) * 30; const h = L.h * (0.8 + hasard(k) * 0.4);
        c.strokeStyle = '#6b4a2c'; c.lineWidth = 2; c.lineCap = 'round';
        c.beginPath(); c.moveTo(x, X.SOL); c.lineTo(x, X.SOL - h * 0.7); c.lineTo(x - 6, X.SOL - h); c.moveTo(x, X.SOL - h * 0.7); c.lineTo(x + 7, X.SOL - h); c.stroke();
        ovale(c, x, X.SOL - h - 2, 16, 4.5, L.col); ovale(c, x - 3, X.SOL - h - 4, 9, 2.5, teinte(L.col, 0.12));
      });
    },
    immeubles(c, X, L) {
      repete(X, L.v, L.pas || 30, (x, k) => {
        const w = 18 + hasard(k) * 10, h = L.h * (0.55 + hasard(k + 1) * 0.6), y = L.y - h;
        const col = L.cols ? L.cols[((k % L.cols.length) + L.cols.length) % L.cols.length] : L.col;
        boite(c, x, y, w, X.SOL - y, 2.5, col);
        for (let yy = y + 4; yy < L.y - 4; yy += 6) for (let xx = x + 3; xx < x + w - 4; xx += 5) {
          const allume = L.nuit ? hasard(xx * 7 + yy) > 0.45 : true;
          boite(c, xx, yy, 2.6, 3, 0.8, allume ? (L.col2 || 'rgba(255,255,255,0.55)') : 'rgba(0,0,0,0.2)');
        }
        if (L.antenne && hasard(k + 9) > 0.6) { boite(c, x + w / 2 - 0.4, y - 6, 0.8, 6, 0.4, col); rond(c, x + w / 2, y - 6, 1, Math.sin(X.t * 4 + k) > 0 ? '#ff5a5a' : '#ffe066'); }
      });
    },
    maisons(c, X, L) {
      repete(X, L.v, 52, (x, k) => {
        x += hasard(k) * 16; const w = 20, h = 14, y = L.y - h;
        boite(c, x, y, w, h + 6, 1.5, L.cols ? L.cols[Math.abs(k) % L.cols.length] : L.col);
        c.fillStyle = L.toit || '#c9453a'; c.beginPath(); c.moveTo(x - 3, y + 1); c.lineTo(x + w / 2, y - 9); c.lineTo(x + w + 3, y + 1); c.closePath(); c.fill();
        boite(c, x + 4, y + 4, 4, 4, 1, L.nuit ? '#ffd76a' : '#bfe6ff'); boite(c, x + 12, y + 6, 4, 8, 1, '#7a4c24');
      });
    },
    tribunes(c, X, L) {
      boite(c, X.a, L.y, X.b - X.a, X.SOL - L.y, 0, L.col);
      const rangs = 5;
      for (let r = 0; r < rangs; r++) {
        const y = L.y + 3 + r * ((X.SOL - L.y - 8) / rangs);
        boite(c, X.a, y + 4, X.b - X.a, 1, 0, 'rgba(0,0,0,0.18)');
        repete(X, L.v, 5, (x, k) => {
          const cols = L.cols || ['#e8232b', '#ffd23f', '#ffffff', '#3a7fd5'];
          const saute = Math.sin(X.t * 6 + k * 1.7 + r) > 0.85 ? 1 : 0;
          rond(c, x + (r % 2) * 2.5, y - saute, 1.6, cols[Math.abs(k * 3 + r) % cols.length]);
        });
      }
      boite(c, X.a, L.y - 2, X.b - X.a, 2.5, 0, teinte(L.col, -0.25));
      if (L.projecteurs) repete(X, L.v, 160, (x) => {
        boite(c, x, L.y - 40, 2, 40, 1, '#9aa3ad'); boite(c, x - 5, L.y - 46, 12, 7, 2, '#dfe6ee');
        const g = c.createRadialGradient(x + 1, L.y - 42, 1, x + 1, L.y - 42, 26); g.addColorStop(0, 'rgba(255,255,220,0.6)'); g.addColorStop(1, 'rgba(255,255,220,0)');
        c.fillStyle = g; c.fillRect(x - 25, L.y - 68, 52, 52);
      });
    },
    pyramides(c, X, L) {
      repete(X, L.v, 120, (x, k) => {
        x += hasard(k) * 40; const h = L.h * (0.6 + hasard(k + 1) * 0.5);
        c.fillStyle = L.col; c.beginPath(); c.moveTo(x - h, L.y); c.lineTo(x, L.y - h); c.lineTo(x + h, L.y); c.fill();
        c.fillStyle = teinte(L.col, -0.15); c.beginPath(); c.moveTo(x, L.y - h); c.lineTo(x + h, L.y); c.lineTo(x + h * 0.25, L.y); c.fill();
      });
    },
    tours(c, X, L) {
      repete(X, L.v, 90, (x, k) => {
        x += hasard(k) * 20; const h = L.h * (0.7 + hasard(k) * 0.4), w = 16, y = L.y - h;
        boite(c, x, y, w, X.SOL - y, 1, L.col);
        for (let i = 0; i < 4; i++) boite(c, x - 1 + i * 5, y - 4, 3.4, 5, 0.8, L.col);
        boite(c, x + 6, y + 8, 4, 6, 2, 'rgba(40,30,50,0.55)');
        c.fillStyle = L.toit || '#3a5fd1'; c.beginPath(); c.moveTo(x - 1, y - 4); c.lineTo(x + w / 2, y - 18); c.lineTo(x + w + 1, y - 4); c.fill();
        boite(c, x + w / 2 - 0.4, y - 26, 0.8, 8, 0.4, '#5b5f68');
        c.fillStyle = L.col2 || '#e8423f'; c.beginPath(); c.moveTo(x + w / 2, y - 26); c.quadraticCurveTo(x + w / 2 + 4, y - 25 + Math.sin(X.t * 4 + k), x + w / 2 + 8, y - 24); c.lineTo(x + w / 2, y - 21); c.fill();
      });
    },
    volcans(c, X, L) {
      repete(X, L.v, 150, (x, k) => {
        x += hasard(k) * 40; const h = L.h;
        c.fillStyle = L.col; c.beginPath(); c.moveTo(x - h * 1.3, L.y); c.quadraticCurveTo(x - h * 0.3, L.y - h * 0.6, x - 7, L.y - h); c.lineTo(x + 7, L.y - h); c.quadraticCurveTo(x + h * 0.3, L.y - h * 0.6, x + h * 1.3, L.y); c.fill();
        c.fillStyle = '#ff7a2a'; c.beginPath(); c.moveTo(x - 7, L.y - h); c.quadraticCurveTo(x - 3, L.y - h + 10, x - 5, L.y - h + 16); c.lineTo(x + 2, L.y - h + 6); c.lineTo(x + 7, L.y - h); c.fill();
        for (let i = 0; i < 4; i++) { const p = (X.t * 0.3 + i / 4) % 1; rond(c, x + Math.sin(p * 6 + i) * 4, L.y - h - 4 - p * 30, 3 + p * 6, `rgba(120,110,120,${(0.5 * (1 - p)).toFixed(2)})`); }
      });
    },
    icebergs(c, X, L) {
      repete(X, L.v, 80, (x, k) => {
        x += hasard(k) * 30; const h = L.h * (0.6 + hasard(k + 3) * 0.6);
        c.fillStyle = L.col; c.beginPath(); c.moveTo(x - 18, L.y); c.lineTo(x - 10, L.y - h * 0.6); c.lineTo(x - 2, L.y - h); c.lineTo(x + 8, L.y - h * 0.7); c.lineTo(x + 20, L.y); c.fill();
        c.fillStyle = 'rgba(140,200,240,0.5)'; c.beginPath(); c.moveTo(x - 2, L.y - h); c.lineTo(x + 8, L.y - h * 0.7); c.lineTo(x + 20, L.y); c.lineTo(x + 4, L.y); c.fill();
      });
    },
    nuagesBas(c, X, L) {
      repete(X, L.v, 40, (x, k) => { for (let i = 0; i < 3; i++) rond(c, x + i * 9, L.y + Math.sin(k + i) * 3, 9 + hasard(k + i) * 6, i % 2 ? L.col : teinte(L.col, -0.05)); });
    },
    domes(c, X, L) {
      repete(X, L.v, 90, (x, k) => {
        x += hasard(k) * 30; const r = L.h * (0.6 + hasard(k) * 0.5);
        c.fillStyle = L.col; c.beginPath(); c.arc(x, L.y, r, Math.PI, 0); c.fill();
        c.fillStyle = 'rgba(180,230,255,0.45)'; c.beginPath(); c.arc(x, L.y, r * 0.75, Math.PI, Math.PI * 1.5); c.lineTo(x, L.y); c.fill();
        if (hasard(k + 5) > 0.5) {                                        /* une fusée à côté */
          const fx = x + r + 10;
          boite(c, fx - 3, L.y - 30, 6, 30, 3, '#f2f2f2'); c.fillStyle = '#e8423f'; c.beginPath(); c.moveTo(fx - 3, L.y - 28); c.lineTo(fx, L.y - 38); c.lineTo(fx + 3, L.y - 28); c.fill();
          rond(c, fx, L.y - 20, 1.6, '#5aa9ff');
        }
      });
    },
    coraux(c, X, L) {
      repete(X, L.v, 26, (x, k) => {
        x += hasard(k) * 10; const h = L.h * (0.5 + hasard(k + 1) * 0.6), col = L.cols[Math.abs(k) % L.cols.length];
        c.strokeStyle = col; c.lineCap = 'round'; c.lineWidth = 2.4;
        c.beginPath(); c.moveTo(x, X.SOL); c.quadraticCurveTo(x - 4, X.SOL - h * 0.6, x - 2 + Math.sin(X.t + k) * 1.5, X.SOL - h);
        c.moveTo(x, X.SOL - h * 0.4); c.quadraticCurveTo(x + 5, X.SOL - h * 0.6, x + 4 + Math.sin(X.t * 1.2 + k) * 1.5, X.SOL - h * 0.85); c.stroke();
      });
    },
    poissons(c, X, L) {
      repete(X, L.v, 60, (x, k) => {
        const px = x + ((X.t * (8 + hasard(k) * 10)) % 60), py = L.y + hasard(k + 2) * L.h, col = L.cols[Math.abs(k) % L.cols.length];
        ovale(c, px, py, 4, 2.4, col);
        c.fillStyle = col; c.beginPath(); c.moveTo(px - 3, py); c.lineTo(px - 7, py - 2.5); c.lineTo(px - 7, py + 2.5); c.fill();
        rond(c, px + 2, py - 0.5, 0.6, '#1a1020');
      });
    },
    bulles(c, X, L) {
      c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 0.6;
      repete(X, L.v, 18, (x, k) => {
        const p = (X.t * (0.15 + hasard(k) * 0.1) + hasard(k + 1)) % 1;
        c.beginPath(); c.arc(x + Math.sin(X.t * 2 + k) * 2, X.SOL - p * (X.SOL - 10), 1 + hasard(k + 3) * 2, 0, Math.PI * 2); c.stroke();
      });
    },
    feuilles(c, X, L) {                                                    /* grandes feuilles de jungle */
      repete(X, L.v, 24, (x, k) => {
        x += hasard(k) * 10; const h = L.h * (0.6 + hasard(k + 4) * 0.6), col = hasard(k) > 0.5 ? L.col : teinte(L.col, 0.12);
        for (const s of [-1, 1]) {
          c.fillStyle = col; c.beginPath(); c.moveTo(x, X.SOL);
          c.quadraticCurveTo(x + s * h * 0.6, X.SOL - h * 0.7, x + s * h * 0.25, X.SOL - h); c.quadraticCurveTo(x + s * h * 0.1, X.SOL - h * 0.5, x, X.SOL); c.fill();
        }
      });
    },
    lianes(c, X, L) {
      c.strokeStyle = L.col; c.lineWidth = 1.4;
      repete(X, L.v, 37, (x, k) => {
        const l = 20 + hasard(k) * 40, s = Math.sin(X.t + k) * 2;
        c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + 4 + s, l / 2, x + s, l); c.stroke();
        ovale(c, x + s + 1.5, l, 2.5, 1.4, teinte(L.col, 0.15));
      });
    },
    roseaux(c, X, L) {
      c.lineCap = 'round';
      repete(X, L.v, 9, (x, k) => {
        const h = L.h * (0.5 + hasard(k) * 0.6), s = Math.sin(X.t * 1.5 + k) * 1.5;
        c.strokeStyle = L.col; c.lineWidth = 1; c.beginPath(); c.moveTo(x, X.SOL); c.quadraticCurveTo(x, X.SOL - h / 2, x + s, X.SOL - h); c.stroke();
        if (hasard(k + 1) > 0.6) ovale(c, x + s, X.SOL - h + 2, 1.2, 3, '#6b4a2c');
      });
    },
    tombes(c, X, L) {
      repete(X, L.v, 44, (x, k) => {
        x += hasard(k) * 14;
        if (hasard(k + 2) > 0.5) { c.fillStyle = L.col; c.beginPath(); c.roundRect(x, L.y - 12, 9, 13, [4.5, 4.5, 0, 0]); c.fill(); boite(c, x + 4, L.y - 9, 1, 5, 0.5, teinte(L.col, -0.3)); boite(c, x + 2.5, L.y - 8, 4, 1, 0.5, teinte(L.col, -0.3)); }
        else { boite(c, x + 3, L.y - 14, 2.4, 15, 1, L.col); boite(c, x, L.y - 10, 8.4, 2.4, 1, L.col); }
      });
    },
    tulipes(c, X, L) {
      repete(X, L.v, 6, (x, k) => {
        const h = L.h * (0.6 + hasard(k) * 0.4), y = X.SOL - h;
        boite(c, x - 0.4, y, 0.8, h, 0.4, '#3f9a3c');
        const col = L.cols[Math.abs(k) % L.cols.length];
        c.fillStyle = col; c.beginPath(); c.moveTo(x - 2, y - 3); c.lineTo(x - 1, y - 1); c.lineTo(x, y - 3); c.lineTo(x + 1, y - 1); c.lineTo(x + 2, y - 3); c.quadraticCurveTo(x + 2.4, y + 1.5, x, y + 1.5); c.quadraticCurveTo(x - 2.4, y + 1.5, x - 2, y - 3); c.fill();
      });
    },
    herbesGeantes(c, X, L) {
      c.lineCap = 'round';
      repete(X, L.v, 15, (x, k) => {
        const h = L.h * (0.6 + hasard(k) * 0.5), s = Math.sin(X.t + k) * 3;
        c.fillStyle = hasard(k + 1) > 0.5 ? L.col : teinte(L.col, 0.12);
        c.beginPath(); c.moveTo(x - 4, X.SOL); c.quadraticCurveTo(x - 2, X.SOL - h * 0.6, x + s, X.SOL - h); c.quadraticCurveTo(x + 2, X.SOL - h * 0.5, x + 4, X.SOL); c.fill();
        if (hasard(k + 7) > 0.8) { const fx = x + s, fy = X.SOL - h; for (let i = 0; i < 5; i++) rond(c, fx + Math.cos(i * 1.26) * 4, fy + Math.sin(i * 1.26) * 4, 3, L.col2 || '#ff8fb8'); rond(c, fx, fy, 2.6, '#ffe066'); }
      });
    },
    planetes(c, X, L) {
      for (const [px, py, r, col] of L.liste) {
        const x = px * X.W - X.camX * L.v % (X.W * 3);
        const xx = ((x % (X.W + 80)) + X.W + 80) % (X.W + 80) - 40;
        rond(c, xx, py, r, col); rond(c, xx - r * 0.3, py - r * 0.3, r * 0.45, 'rgba(255,255,255,0.25)');
        if (r > 10) { c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(xx, py, r * 1.6, r * 0.35, -0.3, 0, Math.PI * 2); c.stroke(); }
      }
    },
    cristaux(c, X, L) {
      repete(X, L.v, 30, (x, k) => {
        x += hasard(k) * 10; const h = L.h * (0.5 + hasard(k) * 0.6), col = L.cols[Math.abs(k) % L.cols.length];
        c.fillStyle = col; c.beginPath(); c.moveTo(x - 4, X.SOL); c.lineTo(x - 3, X.SOL - h * 0.8); c.lineTo(x, X.SOL - h); c.lineTo(x + 3, X.SOL - h * 0.8); c.lineTo(x + 4, X.SOL); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.moveTo(x - 3, X.SOL - h * 0.8); c.lineTo(x, X.SOL - h); c.lineTo(x - 1, X.SOL); c.lineTo(x - 4, X.SOL); c.fill();
      });
    },
    champignons(c, X, L) {
      repete(X, L.v, 40, (x, k) => {
        x += hasard(k) * 16; const h = L.h * (0.6 + hasard(k) * 0.5), col = L.cols[Math.abs(k) % L.cols.length];
        boite(c, x - 2, X.SOL - h, 4, h, 2, '#f2e6dc');
        c.fillStyle = col; c.beginPath(); c.ellipse(x, X.SOL - h, 10, 6, 0, Math.PI, 0); c.fill();
        rond(c, x - 4, X.SOL - h - 3, 1.4, 'rgba(255,255,255,0.7)'); rond(c, x + 3, X.SOL - h - 4, 1.1, 'rgba(255,255,255,0.7)');
      });
    },
    rampes(c, X, L) {
      repete(X, L.v, 110, (x, k) => {
        const h = L.h, col = L.cols[Math.abs(k) % L.cols.length];
        c.fillStyle = col; c.beginPath(); c.moveTo(x, X.SOL); c.quadraticCurveTo(x + 24, X.SOL, x + 30, X.SOL - h); c.lineTo(x + 40, X.SOL - h); c.lineTo(x + 40, X.SOL); c.fill();
        boite(c, x + 29, X.SOL - h - 1.5, 12, 1.5, 0.7, '#5b5f68');
        boite(c, x + 50, X.SOL - h * 0.6, 22, h * 0.6, 2, teinte(col, 0.15));
        c.fillStyle = 'rgba(255,255,255,0.5)'; c.font = 'bold 6px sans-serif'; c.fillText(['COOL', 'GO!', 'ZOU'][Math.abs(k) % 3], x + 52, X.SOL - h * 0.25);
      });
    },
    /* ----- intérieurs ----- */
    fenetres(c, X, L) {
      repete(X, L.v, L.pas || 70, (x, k) => {
        const w = L.w || 26, h = L.h, y = L.y;
        boite(c, x - 2, y - 2, w + 4, h + 4, 3, L.cadre || '#ffffff');
        const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, L.ciel || '#6cc8ff'); g.addColorStop(1, L.ciel2 || '#d8f3ff');
        boite(c, x, y, w, h, 2, g);
        if (L.dehors === 'etoiles') for (let i = 0; i < 5; i++) rond(c, x + hasard(k * 9 + i) * w, y + hasard(k * 5 + i) * h, 0.6, '#ffffff');
        else if (L.dehors === 'poissons') { ovale(c, x + w * 0.4 + Math.sin(X.t + k) * 4, y + h * 0.5, 3, 1.8, '#ff9a3c'); }
        else if (L.dehors === 'defile') { for (let i = 0; i < 3; i++) { const tx = x + ((i * 13 - X.t * 60) % w + w) % w; rond(c, tx, y + h - 3, 4, '#5cc25a'); } }
        else { rond(c, x + w * 0.3, y + h * 0.4, 3.5, '#ffffff'); rond(c, x + w * 0.45, y + h * 0.35, 4, '#ffffff'); }
        brillance(c, x + 3, y + 3, w * 0.25);
        boite(c, x + w / 2 - 0.6, y, 1.2, h, 0.6, L.cadre || '#ffffff'); boite(c, x, y + h / 2 - 0.6, w, 1.2, 0.6, L.cadre || '#ffffff');
        if (L.rideaux) { for (const s of [0, 1]) { c.fillStyle = L.rideaux; c.beginPath(); const rx = s ? x + w + 3 : x - 3; c.moveTo(rx, y - 4); c.quadraticCurveTo(rx + (s ? -8 : 8), y + h * 0.5, rx + (s ? -3 : 3), y + h + 3); c.lineTo(rx + (s ? 4 : -4), y + h + 3); c.lineTo(rx + (s ? 4 : -4), y - 4); c.fill(); } }
      });
    },
    cadres(c, X, L) {
      repete(X, L.v, L.pas || 90, (x, k) => {
        x += 40; const w = 12 + hasard(k) * 6, h = 10 + hasard(k + 1) * 5, y = L.y + hasard(k + 2) * 8;
        boite(c, x - 1.5, y - 1.5, w + 3, h + 3, 1.5, L.col || '#e0a92a');
        boite(c, x, y, w, h, 1, ['#8fd0f5', '#ffd0e0', '#c8f0b0', '#fff0a8'][Math.abs(k) % 4]);
        if (L.croix) { boite(c, x + w / 2 - 1.2, y + 2, 2.4, h - 4, 0.8, '#e8423f'); boite(c, x + w / 2 - 3.5, y + h / 2 - 1.2, 7, 2.4, 0.8, '#e8423f'); }
        else { c.fillStyle = '#5cc25a'; c.beginPath(); c.moveTo(x, y + h); c.lineTo(x + w * 0.4, y + h * 0.4); c.lineTo(x + w * 0.7, y + h * 0.7); c.lineTo(x + w, y + h * 0.5); c.lineTo(x + w, y + h); c.fill(); rond(c, x + w * 0.75, y + h * 0.3, 1.5, '#ffd23f'); }
      });
    },
    etageres(c, X, L) {
      repete(X, L.v, L.pas || 80, (x, k) => {
        x += 10; const w = 40;
        for (let i = 0; i < (L.n || 2); i++) {
          const y = L.y + i * 18;
          boite(c, x, y, w, 2.5, 1, L.col || '#b8743a');
          for (let j = 0; j < 5; j++) {
            const ox = x + 3 + j * 8, kind = Math.abs(k * 5 + j + i) % 3, col = (L.cols || ['#e8423f', '#5aa9ff', '#ffd23f', '#7bd389', '#c77dff'])[Math.abs(k + j * 2 + i) % 5];
            if (kind === 0) boite(c, ox, y - 7, 5, 7, 1.2, col);
            else if (kind === 1) { boite(c, ox + 1, y - 9, 3, 9, 1, col); rond(c, ox + 2.5, y - 9, 1.5, col); }
            else rond(c, ox + 2.5, y - 3, 3, col);
          }
        }
      });
    },
    carrelage(c, X, L) {
      const p = L.pas || 10, dec = (X.camX * L.v) % p;
      c.fillStyle = L.col;
      for (let x = X.a - dec - p; x < X.b; x += p) c.fillRect(x, L.y, 0.7, L.h);
      for (let y = L.y; y < L.y + L.h; y += p) c.fillRect(X.a, y, X.b - X.a, 0.7);
    },
    poutres(c, X, L) {
      repete(X, L.v, 60, (x) => { boite(c, x, 0, 4, X.SOL, 1, L.col); });
      boite(c, X.a, L.y, X.b - X.a, 4, 1, L.col);
      repete(X, L.v, 60, (x) => { c.strokeStyle = L.col; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x + 2, L.y + 4); c.lineTo(x + 30, 0); c.stroke(); });
    },
    casiers(c, X, L) {
      repete(X, L.v, 14, (x, k) => {
        boite(c, x, L.y, 12, X.SOL - L.y - 8, 1.5, Math.abs(k) % 2 ? L.col : teinte(L.col, -0.08));
        for (let i = 0; i < 3; i++) boite(c, x + 3, L.y + 3 + i * 1.6, 6, 0.6, 0.3, 'rgba(0,0,0,0.25)');
        rond(c, x + 9.5, L.y + 14, 0.8, '#dfe6ee');
      });
      boite(c, X.a, X.SOL - 10, X.b - X.a, 3, 1, '#b8743a');
    },
    hublots(c, X, L) {
      repete(X, L.v, 46, (x, k) => {
        rond(c, x, L.y, L.h + 2.5, L.cadre || '#c9d2dc'); rond(c, x, L.y, L.h, '#0e1030');
        for (let i = 0; i < 4; i++) rond(c, x + (hasard(k * 3 + i) - 0.5) * L.h * 1.4, L.y + (hasard(k * 7 + i) - 0.5) * L.h * 1.4, 0.5, '#ffffff');
        if (hasard(k) > 0.6) rond(c, x + 2, L.y - 1, L.h * 0.4, '#5aa9ff');
        brillance(c, x - L.h * 0.4, L.y - L.h * 0.4, L.h * 0.3);
        for (let i = 0; i < 6; i++) rond(c, x + Math.cos(i) * (L.h + 1.3), L.y + Math.sin(i) * (L.h + 1.3), 0.5, '#7a8494');
      });
    },
    briques(c, X, L) {
      c.fillStyle = L.col; const dec = (X.camX * L.v) % 12;
      for (let y = L.y, r = 0; y < L.y + L.h; y += 6, r++) {
        for (let x = X.a - dec - 12 + (r % 2) * 6; x < X.b; x += 12) { c.beginPath(); c.roundRect(x + 0.5, y + 0.5, 11, 5, 1.5); c.fill(); }
      }
    },
    fours(c, X, L) {
      repete(X, L.v, 120, (x) => {
        boite(c, x, L.y, 44, X.SOL - L.y, 6, L.col);
        c.fillStyle = '#2a1a14'; c.beginPath(); c.arc(x + 22, L.y + 26, 12, Math.PI, 0); c.lineTo(x + 34, L.y + 32); c.lineTo(x + 10, L.y + 32); c.fill();
        const g = c.createRadialGradient(x + 22, L.y + 28, 1, x + 22, L.y + 28, 12); g.addColorStop(0, 'rgba(255,200,80,0.95)'); g.addColorStop(1, 'rgba(255,120,40,0)');
        c.fillStyle = g; c.fillRect(x + 8, L.y + 12, 28, 22);
        boite(c, x + 16, L.y - 14, 10, 14, 2, teinte(L.col, -0.1));
      });
    },
    hieroglyphes(c, X, L) {
      c.fillStyle = L.col;
      repete(X, L.v, 16, (x, k) => {
        for (let i = 0; i < 5; i++) {
          const y = L.y + i * 12, f = Math.abs(k * 3 + i) % 4;
          if (f === 0) rond(c, x + 4, y + 4, 2.5, L.col);
          else if (f === 1) { boite(c, x + 3, y, 2, 8, 1, L.col); boite(c, x + 1, y + 2, 6, 1.5, 0.7, L.col); }
          else if (f === 2) { ovale(c, x + 4, y + 4, 4, 2, L.col); rond(c, x + 4, y + 4, 0.9, teinte(L.col, 0.4)); }
          else { c.beginPath(); c.moveTo(x, y + 8); c.lineTo(x + 4, y); c.lineTo(x + 8, y + 8); c.fill(); }
        }
      });
    },
    torches(c, X, L) {
      repete(X, L.v, 90, (x, k) => {
        boite(c, x - 1, L.y, 2, 8, 1, '#6b4a2c');
        const f = Math.sin(X.t * 12 + k) * 0.8;
        const g = c.createRadialGradient(x, L.y - 3, 0.5, x, L.y - 3, 16); g.addColorStop(0, 'rgba(255,220,120,0.6)'); g.addColorStop(1, 'rgba(255,160,60,0)');
        c.fillStyle = g; c.fillRect(x - 16, L.y - 19, 32, 32);
        c.fillStyle = '#ff9a2a'; c.beginPath(); c.moveTo(x - 2.5, L.y); c.quadraticCurveTo(x - 2.5, L.y - 4, x + f, L.y - 7); c.quadraticCurveTo(x + 2.5, L.y - 4, x + 2.5, L.y); c.fill();
        ovale(c, x, L.y - 1.5, 1.2, 2, '#ffe066');
      });
    },
    espaliers(c, X, L) {
      repete(X, L.v, 50, (x) => {
        boite(c, x, L.y, 2, X.SOL - L.y, 1, L.col); boite(c, x + 22, L.y, 2, X.SOL - L.y, 1, L.col);
        for (let y = L.y + 4; y < X.SOL - 2; y += 5) boite(c, x, y, 24, 1.3, 0.6, L.col);
      });
    },
    miroirs(c, X, L) {
      repete(X, L.v, 100, (x) => {
        boite(c, x - 1.5, L.y - 1.5, 25, 31, 12, L.col || '#ffffff');
        const g = c.createLinearGradient(x, L.y, x + 22, L.y + 28); g.addColorStop(0, '#dff4ff'); g.addColorStop(1, '#9cc8e8');
        boite(c, x, L.y, 22, 28, 11, g);
        c.fillStyle = 'rgba(255,255,255,0.6)'; c.beginPath(); c.moveTo(x + 5, L.y + 18); c.lineTo(x + 14, L.y + 4); c.lineTo(x + 17, L.y + 6); c.lineTo(x + 8, L.y + 20); c.fill();
      });
    },
    guirlandes(c, X, L) {
      repete(X, L.v, 60, (x, k) => {
        c.strokeStyle = 'rgba(60,40,60,0.6)'; c.lineWidth = 0.6; c.beginPath(); c.moveTo(x, L.y); c.quadraticCurveTo(x + 30, L.y + 12, x + 60, L.y); c.stroke();
        for (let i = 1; i < 6; i++) {
          const px = x + i * 10, py = L.y + Math.sin((i / 6) * Math.PI) * 8.5;
          const allume = Math.sin(X.t * 3 + i + k) > -0.3;
          rond(c, px, py + 1.5, 1.4, allume ? (L.cols || ['#ff5a5a', '#ffe066', '#5aa9ff', '#7bd389'])[i % 4] : '#555');
        }
      });
    },
    lucioles(c, X, L) {
      repete(X, L.v, 23, (x, k) => {
        const y = L.y + hasard(k) * L.h + Math.sin(X.t * 1.5 + k) * 4, a = 0.5 + Math.sin(X.t * 3 + k * 2) * 0.4;
        const col = L.cols ? L.cols[Math.abs(k) % L.cols.length] : L.col;
        c.globalAlpha = Math.max(0, a) * 0.5; rond(c, x, y, 3.5, col); c.globalAlpha = Math.max(0, a); rond(c, x, y, 1.2, col); c.globalAlpha = 1;
      });
    },
    neigeTombe(c, X) {
      c.fillStyle = 'rgba(255,255,255,0.9)';
      for (let k = 0; k < 40; k++) {
        const fx = X.a + ((k * 53 + X.t * 10 * (1 + k % 3)) % (X.b - X.a + 40)) - 20, fy = (k * 31 + X.t * (14 + k % 5 * 4)) % (X.SOL - 4);
        c.beginPath(); c.arc(fx + Math.sin(X.t + k) * 3, fy, k % 3 ? 0.8 : 1.4, 0, Math.PI * 2); c.fill();
      }
    },
    bandeau(c, X, L) { boite(c, X.a, L.y, X.b - X.a, L.h, 0, L.col); if (L.col2) boite(c, X.a, L.y, X.b - X.a, 1.5, 0, L.col2); },
    feux(c, X, L) {
      repete(X, L.v, 30, (x, k) => {
        for (let i = 0; i < 3; i++) {
          const p = (X.t * 0.5 + i / 3 + hasard(k)) % 1;
          rond(c, x + Math.sin(p * 5 + k) * 3, L.y - p * 40, 4 + p * 8, `rgba(110,100,110,${(0.4 * (1 - p)).toFixed(2)})`);
        }
      });
    }
  };
  function brillance(c, x, y, r) { c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.ellipse(x + r * 0.5, y + r * 0.4, r * 0.6, r * 0.25, -0.6, 0, Math.PI * 2); c.fill(); }

  /* ---------------- les ambiances ----------------
     ciel : 3 couleurs de haut en bas (ou celles du mur)
     astre : 'soleil' | 'lune'    nuages : couleur ou rien    etoiles : true
     couches : [type, {réglages}] du plus loin au plus près            */
  const S = {
    parc: { ciel: ['#36b4ff', '#8fdcff', '#fff3cf'], astre: 'soleil', nuages: '#ffffff', couches: [
      ['montagnes', { v: 0.05, y: 92, h: 40, col: '#b9c8f2' }], ['collines', { v: 0.18, y: 118, h: 30, col: '#9fe08f' }],
      ['arbres', { v: 0.32, y: 128, h: 8, col: '#6cc860' }], ['collines', { v: 0.4, y: 142, h: 22, col: '#5cc25a', phase: 5 }]] },
    ville: { ciel: ['#4fbaff', '#a8e2ff', '#fff3d6'], astre: 'soleil', nuages: '#ffffff', couches: [
      ['immeubles', { v: 0.12, y: 132, h: 60, cols: ['#a9c4ec', '#b8cdf0', '#c4d6f4'], pas: 26 }],
      ['arbres', { v: 0.35, y: 138, h: 9, col: '#62c65a', pas: 44 }]] },
    salle: { mur: true, couches: [['fenetres', { v: 0.6, y: 40, h: 34, pas: 110, rideaux: '#ff8fb8' }], ['cadres', { v: 0.6, y: 50, pas: 110 }]] },
    neon: { ciel: ['#1a1030', '#2a1650', '#3a1e60'], couches: [['lucioles', { v: 0.3, y: 10, h: 110, cols: ['#7dff6a', '#ff5ab4', '#5ad8ff', '#ffe066'] }], ['lucioles', { v: 0.6, y: 20, h: 100, cols: ['#ff5ab4', '#7dff6a'] }]] },
    etoiles: { ciel: ['#0b1236', '#1e2a6a', '#3a3a8a'], etoiles: true, couches: [['planetes', { v: 0.05, liste: [[0.2, 40, 12, '#ff9a5a'], [0.7, 30, 6, '#7bd8ff']] }]] },
    pierre: { mur: true, couches: [['briques', { v: 0.6, y: 0, h: 124, col: 'rgba(0,0,0,0.12)' }], ['torches', { v: 0.6, y: 60 }]] },
    vitres: { ciel: ['#eef6ff', '#dbe9f6', '#c9d9ea'], couches: [['fenetres', { v: 0.4, y: 12, h: 90, w: 50, pas: 60, cadre: '#9aa8b4' }]] },
    magie: { ciel: ['#3a1460', '#6a2a9a', '#9a4ac0'], etoiles: true, couches: [['lucioles', { v: 0.4, y: 10, h: 110, cols: ['#ffe066', '#ff9ad5', '#ffffff'] }]] },
    neige: { ciel: ['#9fc8ef', '#cfe4f7', '#f2f8ff'], nuages: '#ffffff', couches: [
      ['montagnes', { v: 0.06, y: 100, h: 46, col: '#c9d8f0', col2: '#ffffff' }], ['sapins', { v: 0.3, y: 140, h: 40, col: '#2f8a5a', col2: '#ffffff' }], ['neigeTombe', {}]] },
    hangar: { mur: true, couches: [['poutres', { v: 0.5, y: 18, col: 'rgba(60,70,90,0.35)' }], ['lucioles', { v: 0.5, y: 6, h: 10, cols: ['#ffffff'] }]] },
    hall: { ciel: ['#d8f0ff', '#bfe2f8', '#a6d4f0'], couches: [['fenetres', { v: 0.5, y: 30, h: 60, w: 60, pas: 90, ciel: '#1f8ad8', ciel2: '#0b4a8a', cadre: '#e6f4ff', dehors: 'poissons' }]] },
    tunnel: { ciel: ['#0e5aa8', '#1478c8', '#2a9ae0'], couches: [['poissons', { v: 0.25, y: 30, h: 70, cols: ['#ffd23f', '#ff8a3c', '#ff6b8b', '#ffffff'] }], ['bulles', { v: 0.4 }], ['coraux', { v: 0.5, h: 28, cols: ['#ff6b8b', '#ff9a3c', '#c77dff', '#ffe066'] }]] },
    bassin: { ciel: ['#2aa0e8', '#5ac0f0', '#8ad8f8'], couches: [['poissons', { v: 0.3, y: 40, h: 60, cols: ['#ffd23f', '#ff8a3c', '#ffffff'] }], ['bulles', { v: 0.5 }], ['coraux', { v: 0.55, h: 22, cols: ['#ff9a3c', '#ff6b8b'] }]] },
    jungle: { ciel: ['#6fd0b0', '#a8e8c8', '#e8f8d8'], couches: [['feuilles', { v: 0.2, h: 70, col: '#3a9a5a' }], ['lianes', { v: 0.4, col: '#2f7a3a' }], ['feuilles', { v: 0.45, h: 40, col: '#4fbf5a' }]] },
    mer: { ciel: ['#4fbaff', '#a8e2ff', '#f0faff'], astre: 'soleil', nuages: '#ffffff', couches: [['icebergs', { v: 0.1, y: 118, h: 30, col: '#f2f8ff' }], ['vagues', { v: 0.25, y: 118, col: '#2f8fd8' }]] },
    salleNoire: { ciel: ['#04081a', '#081430', '#0e1e44'], couches: [['lucioles', { v: 0.2, y: 10, h: 120, cols: ['#5ad8ff', '#c77dff', '#7dffd8'] }], ['bulles', { v: 0.35 }]] },
    nuitNoel: { ciel: ['#0e1a48', '#24307a', '#4a4a9a'], astre: 'lune', etoiles: true, couches: [
      ['maisons', { v: 0.15, y: 132, cols: ['#c9b8a0', '#e0d0b8'], toit: '#f2f8ff', nuit: true }], ['sapins', { v: 0.35, y: 144, h: 34, col: '#1f6a44', col2: '#ffffff', lumieres: true }], ['neigeTombe', {}]] },
    atelier: { ciel: ['#c98d4e', '#b8743a', '#9e6030'], couches: [['guirlandes', { v: 0.5, y: 8 }], ['etageres', { v: 0.55, y: 50, n: 3, col: '#7a4c24' }]] },
    sapins: { ciel: ['#8fc8ef', '#c8e4f7', '#f2f8ff'], nuages: '#ffffff', couches: [['sapins', { v: 0.15, y: 120, h: 36, col: '#5a9a7a', col2: '#ffffff' }], ['sapins', { v: 0.35, y: 146, h: 48, col: '#2f8a5a', col2: '#ffffff' }], ['neigeTombe', {}]] },
    montagne: { ciel: ['#5ab0f0', '#a8d8f8', '#f2f8ff'], astre: 'soleil', nuages: '#ffffff', couches: [['montagnes', { v: 0.06, y: 110, h: 70, col: '#a8b8e0', col2: '#ffffff' }], ['montagnes', { v: 0.15, y: 130, h: 40, col: '#c8d4f0', col2: '#ffffff' }], ['sapins', { v: 0.35, y: 146, h: 26, col: '#2f8a5a', col2: '#ffffff' }]] },
    lacGele: { ciel: ['#9ab8f0', '#d8c8f0', '#ffe8e8'], astre: 'soleil', couches: [['montagnes', { v: 0.06, y: 120, h: 50, col: '#b8c0e8', col2: '#ffffff' }], ['bandeau', { y: 128, h: 30, col: '#bfe4f8', col2: '#ffffff' }], ['sapins', { v: 0.3, y: 130, h: 22, col: '#3a8a6a', col2: '#ffffff' }]] },
    nuitLune: { ciel: ['#1a0e38', '#3a1e60', '#7a3a80'], astre: 'lune', etoiles: true, couches: [['collines', { v: 0.1, y: 120, h: 30, col: '#2a1a48' }], ['arbresMorts', { v: 0.25, h: 50, col: '#1a1030' }], ['tombes', { v: 0.4, y: 150, col: '#5a5a7a' }], ['lucioles', { v: 0.5, y: 80, h: 50, cols: ['#ffd23f', '#ff9a2a'] }]] },
    manoir: { ciel: ['#3a2450', '#2a1a3a', '#1e1228'], couches: [['fenetres', { v: 0.55, y: 30, h: 50, w: 24, pas: 90, ciel: '#1a1040', ciel2: '#4a2a6a', cadre: '#6b4a2c', dehors: 'etoiles', rideaux: '#7a1e3a' }], ['cadres', { v: 0.55, y: 44, pas: 90, col: '#c9a040' }], ['torches', { v: 0.55, y: 78 }]] },
    marais: { ciel: ['#1a2a30', '#2a4a40', '#4a6a50'], astre: 'lune', couches: [['arbresMorts', { v: 0.2, h: 60, col: '#14201c' }], ['roseaux', { v: 0.45, h: 26, col: '#2a5a3a' }], ['lucioles', { v: 0.5, y: 60, h: 70, cols: ['#c8ff6a', '#7dffb0'] }]] },
    printemps: { ciel: ['#6ccaff', '#bfe8ff', '#fff6e0'], astre: 'soleil', nuages: '#ffffff', couches: [['collines', { v: 0.12, y: 116, h: 30, col: '#b0e8a0' }], ['arbres', { v: 0.3, y: 132, h: 9, col: '#7ad06a', col2: '#ffb3d1', pas: 40 }], ['collines', { v: 0.42, y: 144, h: 18, col: '#6ccf5a', phase: 4 }]] },
    chocolaterie: { ciel: ['#8a5a3a', '#6e4428', '#5a3420'], couches: [['etageres', { v: 0.55, y: 46, n: 3, col: '#3a2010', cols: ['#e8b877', '#ff9ad5', '#f2e6dc', '#c97b3c', '#ffd23f'] }]] },
    tulipes: { ciel: ['#6ccaff', '#bfe8ff', '#fff6e0'], astre: 'soleil', nuages: '#ffffff', couches: [['collines', { v: 0.12, y: 120, h: 24, col: '#a8e098' }], ['tulipes', { v: 0.35, h: 16, cols: ['#ff5a7a', '#ffd23f', '#ff9a3c', '#c77dff'] }]] },
    vestiaires: { ciel: ['#cfe0f4', '#b8cfe8', '#a0bcdc'], couches: [['casiers', { v: 0.6, y: 50, col: '#3a7fd5' }]] },
    tribunes: { ciel: ['#3aa8ff', '#9adcff', '#eaf8ff'], nuages: '#ffffff', couches: [['tribunes', { v: 0.3, y: 70, col: '#5a6a80', projecteurs: true }], ['bandeau', { y: 136, h: 14, col: '#e8232b', col2: '#ffd23f' }]] },
    stadeAthle: { ciel: ['#3aa8ff', '#9adcff', '#eaf8ff'], astre: 'soleil', nuages: '#ffffff', couches: [['tribunes', { v: 0.3, y: 80, col: '#4a5a70', projecteurs: true, cols: ['#ff6b6b', '#ffffff', '#5aa9ff', '#ffd23f'] }], ['bandeau', { y: 138, h: 12, col: '#3fae4a' }]] },
    hallPiscine: { ciel: ['#e8f6ff', '#d0ecfa', '#b8e0f4'], couches: [['carrelage', { v: 0.6, y: 70, h: 54, col: 'rgba(60,140,190,0.25)' }], ['fenetres', { v: 0.4, y: 14, h: 40, w: 46, pas: 70, cadre: '#ffffff' }]] },
    piscine: { ciel: ['#d8f2ff', '#b8e6fa', '#98d8f4'], couches: [['fenetres', { v: 0.3, y: 10, h: 36, w: 54, pas: 64, cadre: '#ffffff' }], ['carrelage', { v: 0.6, y: 60, h: 64, col: 'rgba(40,120,180,0.22)', pas: 8 }]] },
    gymnase: { ciel: ['#f2e2c4', '#e8d0a8', '#d8bc90'], couches: [['fenetres', { v: 0.35, y: 8, h: 26, w: 44, pas: 60 }], ['espaliers', { v: 0.6, y: 60, col: '#c98d4e' }]] },
    skatepark: { ciel: ['#ff9ad5', '#ffc8a0', '#fff0c8'], astre: 'soleil', couches: [['immeubles', { v: 0.12, y: 130, h: 60, cols: ['#c8a8e8', '#b8b8f0', '#d8b0d8'] }], ['rampes', { v: 0.45, h: 22, cols: ['#5ad8ff', '#ffd23f', '#ff6b8b'] }]] },
    minigolf: { ciel: ['#4fbaff', '#a8e2ff', '#fff3cf'], astre: 'soleil', nuages: '#ffffff', couches: [['collines', { v: 0.12, y: 116, h: 28, col: '#a8e098' }], ['tours', { v: 0.25, y: 140, h: 30, col: '#f2e6dc', toit: '#ff6b8b' }], ['arbres', { v: 0.4, y: 144, h: 8, col: '#5cc25a', pas: 50 }]] },
    golf: { ciel: ['#4fbaff', '#a8e2ff', '#fff3cf'], astre: 'soleil', nuages: '#ffffff', couches: [['collines', { v: 0.1, y: 112, h: 30, col: '#b8e8a8' }], ['arbres', { v: 0.28, y: 130, h: 10, col: '#4fae4a', pas: 60 }], ['collines', { v: 0.4, y: 146, h: 14, col: '#7ad66a', phase: 3 }]] },
    baseSpatiale: { ciel: ['#3a2a80', '#c86a9a', '#ffc890'], astre: 'soleil', couches: [['montagnes', { v: 0.06, y: 120, h: 36, col: '#8a5a8a' }], ['domes', { v: 0.25, y: 144, h: 20, col: '#e6ecf4' }]] },
    lune: { ciel: ['#05061a', '#0c0e2a', '#1a1c40'], etoiles: true, couches: [['planetes', { v: 0.03, liste: [[0.3, 36, 14, '#3a8ae0'], [0.8, 26, 5, '#ffd27a']] }], ['montagnes', { v: 0.12, y: 132, h: 34, col: '#8a8ea0' }], ['collines', { v: 0.3, y: 146, h: 14, col: '#a8acbc' }]] },
    station: { ciel: ['#dfe6ee', '#c9d2dc', '#b3bec9'], couches: [['bandeau', { y: 24, h: 3, col: '#9aa3ad' }], ['hublots', { v: 0.55, y: 66, h: 15 }], ['bandeau', { y: 104, h: 3, col: '#9aa3ad' }]] },
    planete: { ciel: ['#3a0e5a', '#8a2a8a', '#ff8a6a'], etoiles: true, couches: [['planetes', { v: 0.04, liste: [[0.2, 30, 16, '#5ad8a8'], [0.65, 22, 7, '#ffd23f']] }], ['cristaux', { v: 0.2, h: 40, cols: ['#a06ae0', '#ff7ac0'] }], ['champignons', { v: 0.4, h: 20, cols: ['#5ad8a8', '#ffd23f', '#ff6b8b'] }]] },
    aeroport: { ciel: ['#eef4fa', '#dfe9f2', '#cfdce8'], couches: [['fenetres', { v: 0.3, y: 10, h: 90, w: 64, pas: 70, cadre: '#9aa8b4' }]] },
    gare: { ciel: ['#4fbaff', '#a8e2ff', '#fff3cf'], nuages: '#ffffff', couches: [['immeubles', { v: 0.12, y: 132, h: 54, cols: ['#d8c4a8', '#e8d4b8'] }], ['poutres', { v: 0.5, y: 18, col: 'rgba(70,80,100,0.6)' }]] },
    wagon: { ciel: ['#f0e0c0', '#e8d0a8', '#d8bc90'], couches: [['fenetres', { v: 0, y: 36, h: 36, w: 46, pas: 64, cadre: '#7a4c24', dehors: 'defile', rideaux: '#c9453a' }]] },
    pleineMer: { ciel: ['#3aa8ff', '#a0dcff', '#f0faff'], astre: 'soleil', nuages: '#ffffff', couches: [['vagues', { v: 0.1, y: 110, col: '#3a8ae0' }], ['vagues', { v: 0.25, y: 124, col: '#2a78d0' }]] },
    cielHaut: { ciel: ['#2a8ae8', '#7ac4ff', '#d8f0ff'], astre: 'soleil', couches: [['nuagesBas', { v: 0.08, y: 110, col: '#ffffff' }], ['nuagesBas', { v: 0.2, y: 136, col: '#f2f8ff' }]] },
    ferme: { ciel: ['#4fbaff', '#a8e2ff', '#fff3cf'], astre: 'soleil', nuages: '#ffffff', couches: [['collines', { v: 0.1, y: 112, h: 28, col: '#b8e8a0' }], ['maisons', { v: 0.25, y: 136, cols: ['#d8423a', '#e8e0d0'], toit: '#7a3a2a' }], ['arbres', { v: 0.38, y: 144, h: 8, col: '#5cc25a', pas: 55 }]] },
    jungleSauvage: { ciel: ['#4fc8a0', '#9ae8c0', '#e8f8d8'], couches: [['feuilles', { v: 0.15, h: 80, col: '#2f8a4a' }], ['palmiers', { v: 0.28, h: 70, col: '#3aae4a' }], ['lianes', { v: 0.45, col: '#2a6a30' }], ['feuilles', { v: 0.5, h: 34, col: '#5ac85a' }]] },
    savane: { ciel: ['#ffb060', '#ffd890', '#fff4d0'], astre: 'soleil', couches: [['collines', { v: 0.08, y: 124, h: 16, col: '#e8c080' }], ['acacias', { v: 0.25, h: 34, col: '#6a9a3a' }], ['collines', { v: 0.4, y: 146, h: 10, col: '#d8b060', phase: 4 }]] },
    banquise: { ciel: ['#8ac4f0', '#c8e4f8', '#f4fbff'], astre: 'soleil', nuages: '#ffffff', couches: [['montagnes', { v: 0.06, y: 120, h: 40, col: '#dfeefa', col2: '#ffffff' }], ['icebergs', { v: 0.25, y: 146, h: 34, col: '#f4fbff' }]] },
    dinos: { ciel: ['#ff9a5a', '#ffc890', '#fff0c8'], astre: 'soleil', couches: [['volcans', { v: 0.08, y: 130, h: 60, col: '#8a5a4a' }], ['palmiers', { v: 0.25, h: 46, col: '#4fa84a', tronc: '#8a5a3a' }], ['feuilles', { v: 0.45, h: 26, col: '#3f9a3c' }]] },
    chateau: { ciel: ['#4fbaff', '#a8e2ff', '#fff3cf'], astre: 'soleil', nuages: '#ffffff', couches: [['collines', { v: 0.08, y: 118, h: 30, col: '#a8d898' }], ['tours', { v: 0.22, y: 142, h: 50, col: '#c9c0b0', toit: '#3a5fd1', col2: '#e8423f' }], ['arbres', { v: 0.4, y: 146, h: 7, col: '#5cc25a', pas: 60 }]] },
    egypte: { ciel: ['#4fb0f0', '#a8dcf8', '#fff0c8'], astre: 'soleil', couches: [['pyramides', { v: 0.08, y: 134, h: 44, col: '#e8c070' }], ['collines', { v: 0.2, y: 142, h: 12, col: '#f0d090' }], ['palmiers', { v: 0.38, h: 44, col: '#4fa84a' }]] },
    tombeau: { ciel: ['#8a6a3a', '#7a5a2e', '#6a4a24'], couches: [['hieroglyphes', { v: 0.55, y: 26, col: 'rgba(60,40,20,0.45)' }], ['torches', { v: 0.55, y: 70 }]] },
    futur: { ciel: ['#1a0e48', '#5a1e8a', '#ff6aa8'], etoiles: true, couches: [['immeubles', { v: 0.12, y: 132, h: 80, cols: ['#2a2a6a', '#3a2a7a'], col2: '#5ad8ff', nuit: true, antenne: true }], ['lucioles', { v: 0.35, y: 20, h: 60, cols: ['#5ad8ff', '#ff5ab4'] }]] },
    cuisine: { ciel: ['#fff6e8', '#f8ead4', '#f0dcc0'], couches: [['carrelage', { v: 0.6, y: 64, h: 60, col: 'rgba(90,160,210,0.25)', pas: 9 }], ['fenetres', { v: 0.6, y: 14, h: 34, pas: 110, rideaux: '#ff6b6b' }], ['etageres', { v: 0.6, y: 30, n: 1, pas: 110 }]] },
    chambre: { ciel: ['#cfe6ff', '#bcdaf8', '#a8ccf0'], couches: [['fenetres', { v: 0.6, y: 26, h: 40, pas: 120, rideaux: '#ffd23f', ciel: '#1a2a6a', ciel2: '#4a5aaa', dehors: 'etoiles' }], ['cadres', { v: 0.6, y: 30, pas: 120 }], ['etageres', { v: 0.6, y: 92, n: 1, pas: 120 }]] },
    bain: { ciel: ['#e8fbff', '#d0f4fa', '#b8ecf4'], couches: [['carrelage', { v: 0.6, y: 0, h: 124, col: 'rgba(40,150,170,0.25)', pas: 9 }], ['miroirs', { v: 0.6, y: 36, col: '#ffffff' }], ['bulles', { v: 0.4 }]] },
    jardinGeant: { ciel: ['#4fbaff', '#a8e2ff', '#fff3cf'], astre: 'soleil', nuages: '#ffffff', couches: [['herbesGeantes', { v: 0.15, h: 110, col: '#5ab84a', col2: '#ff8fb8' }], ['herbesGeantes', { v: 0.35, h: 70, col: '#4caa3c', col2: '#ffe066' }]] },
    villeFeu: { ciel: ['#ff8a4a', '#ffb878', '#ffe8c0'], astre: 'soleil', couches: [['immeubles', { v: 0.12, y: 132, h: 60, cols: ['#b87a6a', '#c88a70', '#a86a5a'] }], ['feux', { v: 0.12, y: 90 }]] },
    hopital: { ciel: ['#eafaf2', '#d8f2e6', '#c4ead8'], couches: [['fenetres', { v: 0.6, y: 24, h: 40, pas: 110 }], ['cadres', { v: 0.6, y: 36, pas: 110, croix: true }], ['bandeau', { y: 98, h: 4, col: '#7ad0a8' }]] },
    fournil: { ciel: ['#f8e0c0', '#f0d0a8', '#e8c090'], couches: [['briques', { v: 0.6, y: 0, h: 124, col: 'rgba(200,110,70,0.35)' }], ['fours', { v: 0.6, y: 84, col: '#c98d6a' }]] },
    villePolice: { ciel: ['#4fbaff', '#a8e2ff', '#fff3d6'], astre: 'soleil', nuages: '#ffffff', couches: [['immeubles', { v: 0.12, y: 132, h: 66, cols: ['#a9c4ec', '#c4d6f4', '#e0c8b0'], antenne: true }], ['arbres', { v: 0.35, y: 140, h: 8, col: '#5cc25a', pas: 60 }]] }
  };
  /* le « dehors » (avant l'entrée) de chaque étape */
  const DEHORS = {
    noel: 'nuitNoel', halloween: 'nuitLune', paques: 'printemps', foot: 'tribunes', athle: 'stadeAthle', golf: 'golf', urbain: 'skatepark',
    base: 'baseSpatiale', lune: 'lune', station: 'baseSpatiale', planete: 'planete', bateau: 'pleineMer', montgolfiere: 'ferme', ferme: 'ferme',
    jungle: 'jungleSauvage', savane: 'savane', banquise: 'banquise', dinos: 'dinos', chevaliers: 'chateau', egypte: 'egypte', futur: 'futur',
    jardinPetit: 'jardinGeant', pompier: 'villeFeu', policier: 'villePolice', denain: 'parc', nausicaa: 'mer'
  };
  PB.SCENES_DOUCES = S; PB.DEHORS_DOUX = DEHORS; PB.COUCHES_DOUCES = G;
  PB.outilsDoux = { rond, ovale, boite, contour, repete, cretes, hasard, teinte };

  /* ---------------- les sols ---------------- [dessus, terre haut, terre bas, motif] */
  const SOLS = {
    bitume: ['#8a8c94', '#6e7078', '#55575e', 'bitume'], gazon: ['#6fd65a', '#e9a85c', '#c97b3c', 'herbe'], gravier: ['#c8b8a0', '#b0a088', '#8a7a64', 'cailloux'],
    garage: ['#9aa0aa', '#7a8088', '#5a6068', 'bitume'], rose: ['#ffc8d8', '#f3a9bf', '#e08aa8', 'moquette'], balles: ['#48c9c4', '#48c9c4', '#2fa6a0', 'balles'],
    damier: ['#f6f0d6', '#e9e4cf', '#d8d0b0', 'damier'], bois: ['#e0b070', '#c98d4e', '#a8703a', 'planches'], moquette: ['#c46ac0', '#a855a4', '#8a4088', 'moquette'],
    metal: ['#b8c0cc', '#8a94a2', '#6a7482', 'metal'], pierre: ['#a8a0b0', '#8a8294', '#6a6278', 'paves'], dalles: ['#d8dce2', '#c9cdd2', '#aab0b8', 'carreaux'],
    liege: ['#e8c08a', '#d4a870', '#b88a54', 'planches'], carreaux: ['#ffffff', '#ffb0b0', '#ff9a9a', 'damier'], neige: ['#ffffff', '#e8f2fc', '#c8dcf0', 'neige'],
    magie: ['#c8a0f0', '#9a6ad0', '#7a4ab0', 'etoiles'], souple: ['#5ab8e8', '#3a98d0', '#2a78b0', 'moquette'], trampo: ['#3a3a4a', '#2a2a38', '#1e1e28', 'moquette'],
    cafe: ['#e0b070', '#c98d4e', '#a8703a', 'planches'], blanc: ['#f4f8fc', '#e0e8f0', '#c8d4e0', 'carreaux'], moquetteBleue: ['#3a7fd5', '#2a68b8', '#1e5098', 'moquette'],
    planches: ['#d8a868', '#b8844a', '#946434', 'planches'], rocheBeige: ['#e8d8b8', '#d0bc98', '#b0a078', 'cailloux'], sable: ['#f8e4a8', '#f0d490', '#e0bc70', 'sable'],
    noir: ['#2a3048', '#1a2034', '#10141e', 'rien'], parquetNoel: ['#d89a5a', '#b87a3e', '#94602c', 'planches'], piste: ['#ffffff', '#e8f2fc', '#c8dcf0', 'neige'],
    glaceLac: ['#d8f2ff', '#b8e0f8', '#90c8ec', 'glace'], terre: ['#6a5a6a', '#4a3a48', '#2e2430', 'cailloux'], parquetSombre: ['#7a4a3a', '#5a3428', '#40241c', 'planches'],
    boue: ['#5a6a3a', '#4a5530', '#343c22', 'cailloux'], herbe: ['#7ad86a', '#e9a85c', '#c97b3c', 'herbe'], allee: ['#e8d0a0', '#d4b888', '#b89a6a', 'cailloux'],
    carrelageChoco: ['#a86a40', '#8a5030', '#6a3a20', 'damier'], beton: ['#c8ccd2', '#aab0b8', '#8a9098', 'carreaux'], pelouse: ['#5ccf4a', '#4ab83a', '#3a9a2e', 'pelouse'],
    carrelage: ['#f2fbff', '#d8eef8', '#bcdcec', 'carreaux'], parquetGym: ['#f0c888', '#d8a868', '#b88a50', 'planches'], praticable: ['#3a7fd5', '#2a68b8', '#1e5098', 'moquette'],
    gazonMini: ['#5ccf4a', '#4ab83a', '#3a9a2e', 'pelouse'], fairway: ['#7ad86a', '#5cbf4a', '#4aa03a', 'pelouse'], solBase: ['#c8ccd8', '#a0a6b4', '#7a8090', 'metal'],
    lune: ['#c8ccd8', '#a8acbc', '#80849a', 'cratere'], solStation: ['#c8d0dc', '#a8b2c0', '#848e9e', 'metal'], solAlien: ['#c87ad8', '#a05ab8', '#7a3a98', 'cratere'],
    dalleAero: ['#e8ecf2', '#d0d6de', '#b0b8c4', 'carreaux'], quai: ['#c8c0b0', '#a8a090', '#888070', 'paves'], plancherTrain: ['#c8945a', '#a8763e', '#88582c', 'planches'],
    pont: ['#d8a868', '#b8844a', '#946434', 'planches'], colline: ['#7ad86a', '#e9a85c', '#c97b3c', 'herbe'], herbeFerme: ['#7ad86a', '#c98d4e', '#a8703a', 'herbe'],
    terreJungle: ['#5ac85a', '#a8743a', '#7a5028', 'herbe'], savane: ['#e8c870', '#d8a860', '#b88848', 'sable'], banquise: ['#ffffff', '#e0f0fc', '#b8d8f0', 'neige'],
    terreDino: ['#8ac85a', '#b8804a', '#8a5a30', 'herbe'], paves: ['#c8c0b4', '#b0a898', '#908878', 'paves'], sableEgypte: ['#f8dc98', '#f0c878', '#d8a858', 'sable'],
    dalleTombeau: ['#c8a868', '#a88a50', '#886c3a', 'paves'], solFutur: ['#5ad8ff', '#3a3a7a', '#24245a', 'metal'], tapis: ['#ff9ab8', '#e87a9a', '#c85a7a', 'moquette'],
    carrelageBain: ['#ffffff', '#c8f0f8', '#a0e0ec', 'carreaux'], herbeGeante: ['#6fd65a', '#a8743a', '#7a5028', 'herbe'], solHopital: ['#e8f4ee', '#cfe6da', '#b0d4c0', 'carreaux'],
    tomettes: ['#d8784a', '#c0603a', '#9a4a2a', 'damier'], trottoir: ['#c8ccd2', '#aab0b8', '#8a9098', 'paves']
  };
  PB.SOLS_DOUX = SOLS;

  /* ---------------- dessin d'une ambiance entre a et b ---------------- */
  function astre(c, X, type) {
    const sx = X.W * 0.82, sy = 24;
    if (type === 'soleil') {
      const g = c.createRadialGradient(sx, sy, 2, sx, sy, 70);
      g.addColorStop(0, 'rgba(255,255,230,0.95)'); g.addColorStop(0.2, 'rgba(255,250,200,0.5)'); g.addColorStop(1, 'rgba(255,250,200,0)');
      c.fillStyle = g; c.fillRect(X.a, 0, X.b - X.a, X.SOL);
      c.save(); c.globalAlpha = 0.16; c.fillStyle = '#ffffff';
      for (let k = 0; k < 5; k++) {
        const an = 1.9 + k * 0.32 + Math.sin(X.t * 0.3 + k) * 0.03;
        c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + Math.cos(an) * 260, sy + Math.sin(an) * 260); c.lineTo(sx + Math.cos(an + 0.09) * 260, sy + Math.sin(an + 0.09) * 260); c.fill();
      }
      c.restore();
    } else if (type === 'lune') {
      const g = c.createRadialGradient(sx, sy, 4, sx, sy, 40); g.addColorStop(0, 'rgba(255,250,220,0.5)'); g.addColorStop(1, 'rgba(255,250,220,0)');
      c.fillStyle = g; c.fillRect(X.a, 0, X.b - X.a, X.SOL);
      rond(c, sx, sy, 11, '#fff6d8'); rond(c, sx - 3, sy - 2, 2.2, '#efe2b8'); rond(c, sx + 4, sy + 4, 1.6, '#efe2b8');
    }
  }
  function nuages(c, X, col) {
    for (let k = Math.floor(X.camX * 0.15 / 90) - 1; k * 90 - X.camX * 0.15 < X.W + 60; k++) {
      const nx = k * 90 - X.camX * 0.15 + Math.sin(X.t * 0.2 + k) * 3, ny = 14 + hasard(k) * 32, e = 0.7 + hasard(k + 9) * 0.6;
      const bulles = [[0, 3, 7], [9, 0, 9], [19, 3, 7], [26, 5, 5]];
      for (const [dx, dy, r] of bulles) rond(c, nx + dx * e, ny + dy * e + 1.5, r * e, 'rgba(160,190,220,0.35)');
      for (const [dx, dy, r] of bulles) rond(c, nx + dx * e, ny + dy * e, r * e, col);
    }
  }
  PB.dessinerScene = function (c, nom, X, fond) {
    const sc = S[nom] || S.salle;
    c.save(); c.beginPath(); c.rect(X.a, 0, X.b - X.a, X.SOL + 2); c.clip();
    const cols = sc.mur ? [teinte(fond || '#e8dcc8', 0.18), fond || '#e8dcc8', teinte(fond || '#e8dcc8', -0.1)] : sc.ciel;
    const g = c.createLinearGradient(0, 0, 0, X.SOL);
    g.addColorStop(0, cols[0]); g.addColorStop(0.55, cols[1]); g.addColorStop(1, cols[2]);
    c.fillStyle = g; c.fillRect(X.a, 0, X.b - X.a, X.SOL + 2);
    if (sc.etoiles) for (let k = 0; k < 40; k++) {
      const ex = ((k * 97 - X.camX * 0.02) % X.W + X.W) % X.W, ey = (k * 53) % 100;
      if (ex >= X.a && ex <= X.b) rond(c, ex, ey, (k % 4 ? 0.5 : 0.9) * (0.7 + Math.sin(X.t * 3 + k) * 0.3), '#ffffff');
    }
    if (sc.astre) astre(c, X, sc.astre);
    if (sc.nuages) nuages(c, X, sc.nuages);
    for (const [type, L] of sc.couches) { if (G[type]) G[type](c, X, L); }
    if (sc.mur || sc.ciel[2] && !sc.astre && !sc.nuages && !sc.etoiles) {      /* plinthe en bas des murs */
      boite(c, X.a, X.SOL - 8, X.b - X.a, 8, 0, 'rgba(0,0,0,0.12)'); boite(c, X.a, X.SOL - 8, X.b - X.a, 1, 0, 'rgba(255,255,255,0.35)');
    }
    c.restore();
  };

  PB.dessinerSol = function (c, solNom, X) {
    const s = SOLS[solNom] || SOLS.bitume, [haut, t0, t1, motif] = s, H = X.H, SOL = X.SOL, a = X.a, b = X.b;
    c.save(); c.beginPath(); c.rect(a, SOL - 2, b - a, H - SOL + 4); c.clip();
    const g = c.createLinearGradient(0, SOL, 0, H); g.addColorStop(0, t0); g.addColorStop(1, t1);
    c.fillStyle = g; c.fillRect(a, SOL, b - a, H - SOL);
    const motifs = {
      herbe() {}, rien() {},
      cailloux() { repete(X, 1, 14, (x, k) => { for (let i = 0; i < 3; i++) { const px = x + hasard(k * 3 + i) * 12, py = SOL + 9 + i * 7 + hasard(k + i) * 3; ovale(c, px, py, 2.6, 1.6, 'rgba(0,0,0,0.18)'); ovale(c, px - 0.5, py - 0.5, 1.2, 0.6, 'rgba(255,255,255,0.3)'); } }); },
      bitume() { repete(X, 1, 40, (x) => boite(c, x, SOL + 14, 20, 2, 1, 'rgba(255,255,255,0.7)')); },
      moquette() { repete(X, 1, 6, (x, k) => rond(c, x + hasard(k) * 5, SOL + 5 + hasard(k + 1) * (H - SOL - 8), 0.7, 'rgba(255,255,255,0.15)')); },
      balles() { const cl = ['#ff6b8b', '#ffd23f', '#5aa9ff', '#ffffff', '#9b6bff']; repete(X, 1, 7, (x, k) => { for (let i = 0; i < 4; i++) { rond(c, x + (i % 2) * 3.5, SOL + 5 + i * 6.5, 3, cl[Math.abs(k + i) % 5]); rond(c, x + (i % 2) * 3.5 - 1, SOL + 4 + i * 6.5, 0.9, 'rgba(255,255,255,0.6)'); } }); },
      damier() { repete(X, 1, 10, (x, k) => { for (let i = 0; i < 3; i++) if ((k + i) % 2) boite(c, x + 0.3, SOL + 2 + i * 10 + 0.3, 9.4, 9.4, 1.5, 'rgba(255,255,255,0.3)'); }); },
      planches() { repete(X, 1, 22, (x, k) => { for (let i = 0; i < 4; i++) boite(c, x + (i % 2) * 11, SOL + 4 + i * 7, 21, 0.8, 0.4, 'rgba(0,0,0,0.18)'); rond(c, x + 4, SOL + 8, 0.6, 'rgba(0,0,0,0.25)'); }); },
      metal() { repete(X, 1, 24, (x) => { boite(c, x, SOL + 2, 0.9, H - SOL, 0, 'rgba(0,0,0,0.2)'); for (const yy of [SOL + 6, SOL + 22]) { rond(c, x + 3, yy, 0.8, 'rgba(255,255,255,0.5)'); rond(c, x + 21, yy, 0.8, 'rgba(255,255,255,0.5)'); } }); },
      paves() { repete(X, 1, 12, (x, k) => { for (let i = 0; i < 4; i++) boite(c, x + (i % 2) * 6 + 0.5, SOL + 3 + i * 7, 11, 6, 2.2, hasard(k * 4 + i) > 0.5 ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.1)'); }); },
      carreaux() { repete(X, 1, 16, (x) => { boite(c, x, SOL, 0.8, H - SOL, 0, 'rgba(0,0,0,0.12)'); }); boite(c, a, SOL + 14, b - a, 0.8, 0, 'rgba(0,0,0,0.12)'); },
      neige() { repete(X, 1, 9, (x, k) => rond(c, x + hasard(k) * 8, SOL + 6 + hasard(k + 3) * (H - SOL - 8), 0.9, 'rgba(160,200,240,0.5)')); },
      sable() { repete(X, 1, 5, (x, k) => rond(c, x + hasard(k) * 5, SOL + 4 + hasard(k + 2) * (H - SOL - 6), 0.5, 'rgba(160,110,50,0.35)')); },
      glace() { c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 0.6; repete(X, 1, 30, (x) => { c.beginPath(); c.moveTo(x, SOL + 6); c.lineTo(x + 12, SOL + 14); c.lineTo(x + 8, SOL + 24); c.stroke(); }); },
      etoiles() { repete(X, 1, 12, (x, k) => rond(c, x + hasard(k) * 10, SOL + 5 + hasard(k + 1) * 22, 0.8, Math.sin(X.t * 4 + k) > 0 ? '#ffe066' : '#ffffff')); },
      cratere() { repete(X, 1, 26, (x, k) => { const px = x + hasard(k) * 14, py = SOL + 10 + hasard(k + 1) * 16; ovale(c, px, py, 5, 2, 'rgba(0,0,0,0.18)'); ovale(c, px, py + 0.6, 4, 1.3, 'rgba(255,255,255,0.12)'); }); },
      pelouse() { repete(X, 1, 40, (x) => boite(c, x, SOL, 20, H - SOL, 0, 'rgba(255,255,255,0.08)')); }
    };
    (motifs[motif] || motifs.rien)();
    /* le bord du dessus, avec un contour : ondulé pour l'herbe et la neige */
    const vague = motif === 'herbe' || motif === 'neige' || motif === 'pelouse';
    const bordCol = teinte(haut, -0.45);
    if (vague) {
      c.beginPath(); c.moveTo(a - 10, SOL - 1);
      for (let x = Math.floor((X.camX + a) / 8) * 8 - X.camX - 8; x < b + 16; x += 8) c.quadraticCurveTo(x + 4, SOL + 8, x + 8, SOL + 4);
      c.lineTo(b + 20, SOL - 1); c.closePath();
      c.fillStyle = teinte(haut, -0.15); c.fill(); c.lineWidth = 0.8; c.strokeStyle = bordCol; c.stroke();
    }
    c.fillStyle = haut; c.fillRect(a, SOL - 1, b - a, vague ? 4 : 3);
    c.fillStyle = 'rgba(255,255,255,0.45)'; c.fillRect(a, SOL - 1, b - a, 1.1);
    c.lineWidth = 0.8; c.strokeStyle = bordCol; c.beginPath(); c.moveTo(a, SOL - 1); c.lineTo(b, SOL - 1); c.stroke();
    if (motif === 'herbe') {
      c.fillStyle = teinte(haut, -0.25);
      repete(X, 1, 11, (x, k) => { const hx = x + hasard(k) * 6; c.beginPath(); c.moveTo(hx - 2, SOL); c.quadraticCurveTo(hx - 1, SOL - 4, hx - 2.5, SOL - 5); c.quadraticCurveTo(hx, SOL - 3, hx + 2, SOL); c.fill(); });
    }
    c.restore();
  };

  /* choisit l'ambiance d'une zone */
  PB.sceneDeZone = function (etape, z) {
    if (z.id === 'dehors') return DEHORS[etape] || 'ville';
    if (z.motif && S[z.motif]) return z.motif;
    return 'salle';
  };
})();

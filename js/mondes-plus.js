/* =========================================================
   NIVEAUX 10 ET 11 : LES DÉCORS EN PLUS 🏝️🏙️  ✏️
   Tout ce qui sert aux vacances (vacances.js) et aux grandes
   villes (villes.js) : les monuments, les fonds marins, la
   fête foraine… dessinés en formes rondes (style doux).

   ✏️ Un monument = une fonction (c, x, y, h, t, L) :
      x = le milieu, y = le sol, h = la hauteur.
   ✏️ Une ambiance = un ciel + des couches (comme scenes-doux.js)
   ========================================================= */
window.PB = window.PB || {};
(function () {
  const O = PB.outilsDoux, G = PB.COUCHES_DOUCES, S = PB.SCENES_DOUCES;
  const { repete, hasard, teinte } = O;
  const TRAIT = '#2a1e30';

  /* ---------------- petits outils de dessin (avec un contour) ---------------- */
  function f(c, trace, col, ep) {
    c.beginPath(); trace(); c.fillStyle = col; c.fill();
    if (ep !== 0) { c.lineWidth = ep || 0.7; c.strokeStyle = TRAIT; c.lineJoin = 'round'; c.stroke(); }
  }
  const dx = PB.dx = {
    TRAIT, f,
    rond: (c, x, y, r, col, ep) => f(c, () => c.arc(x, y, Math.max(0.1, r), 0, Math.PI * 2), col, ep),
    ovale: (c, x, y, rx, ry, col, ep, a) => f(c, () => c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, Math.PI * 2), col, ep),
    boite: (c, x, y, w, h, r, col, ep) => f(c, () => c.roundRect(x, y, Math.max(0.1, w), Math.max(0.1, h), r), col, ep),
    poly: (c, pts, col, ep) => f(c, () => { c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); }, col, ep),
    trait: (c, pts, col, ep) => { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.strokeStyle = col; c.lineWidth = ep || 1; c.lineCap = 'round'; c.stroke(); },
    yeux(c, x, y, e, r) { r = r || 1.4; for (const s of [-1, 1]) { dx.rond(c, x + s * e, y, r, '#ffffff', 0.4); dx.rond(c, x + s * e + r * 0.2, y + r * 0.15, r * 0.5, TRAIT, 0); } },
    sourire(c, x, y, l) { c.beginPath(); c.arc(x, y - l * 0.4, l, 0.4, Math.PI - 0.4); c.strokeStyle = TRAIT; c.lineWidth = 0.6; c.stroke(); },
    joues(c, x, y, e) { dx.ovale(c, x - e, y, 1.4, 0.8, 'rgba(255,110,140,0.55)', 0); dx.ovale(c, x + e, y, 1.4, 0.8, 'rgba(255,110,140,0.55)', 0); }
  };
  const { rond, ovale, boite, poly, trait } = dx;
  const plein = (c, col) => { c.fillStyle = col; c.fill(); };

  /* =========================================================
     1. LES MONUMENTS ✏️ (sans contour : ils sont loin)
     ========================================================= */
  const M = PB.MONUMENTS = {
    /* 🗼 une grande tour en dentelle de fer (Paris) */
    eiffel(c, x, y, h, t, L) {
      const col = L.col || '#8e6e52', d = teinte(col, -0.18);
      c.beginPath();
      c.moveTo(x - h * 0.3, y); c.quadraticCurveTo(x - h * 0.12, y - h * 0.3, x - h * 0.065, y - h * 0.62);
      c.lineTo(x - h * 0.025, y - h * 0.9); c.lineTo(x, y - h); c.lineTo(x + h * 0.025, y - h * 0.9); c.lineTo(x + h * 0.065, y - h * 0.62);
      c.quadraticCurveTo(x + h * 0.12, y - h * 0.3, x + h * 0.3, y); c.closePath();
      c.moveTo(x + h * 0.15, y); c.ellipse(x, y, h * 0.15, h * 0.16, 0, 0, Math.PI, true); c.closePath();
      c.fillStyle = col; c.fill('evenodd');
      c.save(); c.clip('evenodd');
      c.strokeStyle = d; c.lineWidth = 0.5;
      for (let k = 0; k < 14; k++) { const yy = y - k * h * 0.07; c.beginPath(); c.moveTo(x - h * 0.3, yy); c.lineTo(x + h * 0.3, yy - h * 0.07); c.moveTo(x + h * 0.3, yy); c.lineTo(x - h * 0.3, yy - h * 0.07); c.stroke(); }
      c.restore();
      boite(c, x - h * 0.17, y - h * 0.3, h * 0.34, h * 0.035, 1, d, 0);
      boite(c, x - h * 0.085, y - h * 0.6, h * 0.17, h * 0.03, 1, d, 0);
      boite(c, x - h * 0.035, y - h * 0.9, h * 0.07, h * 0.025, 1, d, 0);
      if (L.nuit) for (let k = 0; k < 12; k++) if (Math.sin(t * 9 + k * 7) > 0.6) rond(c, x + (hasard(k) - 0.5) * h * 0.4 * (1 - hasard(k + 3)), y - hasard(k + 3) * h * 0.95, 0.8, '#fff6b0', 0);
      if (L.nuit) rond(c, x, y - h, 1.4, Math.sin(t * 3) > 0 ? '#fff6b0' : '#ffd23f', 0);
    },
    /* la tour rouge et blanche (Tokyo) : même forme, en couleurs */
    tourTokyo(c, x, y, h, t, L) {
      M.eiffel(c, x, y, h, t, { col: '#e8442e' });
      c.save(); c.beginPath(); c.moveTo(x - h * 0.3, y); c.quadraticCurveTo(x - h * 0.12, y - h * 0.3, x - h * 0.065, y - h * 0.62); c.lineTo(x - h * 0.025, y - h * 0.9); c.lineTo(x, y - h); c.lineTo(x + h * 0.025, y - h * 0.9); c.lineTo(x + h * 0.065, y - h * 0.62); c.quadraticCurveTo(x + h * 0.12, y - h * 0.3, x + h * 0.3, y); c.closePath(); c.clip();
      for (const k of [0.36, 0.5, 0.72, 0.84]) boite(c, x - h * 0.3, y - h * k, h * 0.6, h * 0.05, 0, 'rgba(255,255,255,0.85)', 0);
      c.restore();
      boite(c, x - h * 0.1, y - h * 0.62, h * 0.2, h * 0.06, 2, '#f2f2f2', 0); boite(c, x - h * 0.1, y - h * 0.6, h * 0.2, h * 0.015, 0, '#5aa9ff', 0);
      if (L.nuit) for (let k = 0; k < 8; k++) rond(c, x + (hasard(k) - 0.5) * h * 0.3, y - hasard(k + 9) * h * 0.9, 0.7, Math.sin(t * 5 + k) > 0 ? '#ffe066' : '#ff9a6a', 0);
    },
    /* l'arc de triomphe */
    arc(c, x, y, h, t, L) {
      const col = L.col || '#eadfc6', d = teinte(col, -0.15), w = h * 0.9, H = h * 0.82, aw = w * 0.17;
      c.beginPath(); c.rect(x - w / 2, y - H, w, H);
      c.moveTo(x + aw, y); c.lineTo(x + aw, y - H * 0.42); c.arc(x, y - H * 0.42, aw, 0, Math.PI, true); c.lineTo(x - aw, y); c.closePath();
      c.fillStyle = col; c.fill('evenodd');
      boite(c, x - w / 2 - 2, y - H - 1, w + 4, H * 0.13, 1, d, 0); boite(c, x - w / 2, y - H * 0.66, w, 1.4, 0, d, 0);
      for (const s of [-1, 1]) boite(c, x + s * w * 0.33 - w * 0.08, y - H * 0.6, w * 0.16, H * 0.22, 1, teinte(col, -0.08), 0);
      ovale(c, x, y - H * 0.58, aw * 0.6, 1.2, d, 0);
    },
    /* la cathédrale aux deux tours */
    notreDame(c, x, y, h, t, L) {
      const col = L.col || '#e6dcc4', d = teinte(col, -0.18), w = h * 0.95, tw = w * 0.3;
      poly(c, [x - 1.2, y - h * 0.7, x, y - h * 1.18, x + 1.2, y - h * 0.7], d, 0);
      boite(c, x - w / 2 + tw, y - h * 0.68, w - tw * 2, h * 0.68, 1, col, 0);
      for (const s of [-1, 1]) {
        const tx = s < 0 ? x - w / 2 : x + w / 2 - tw;
        boite(c, tx, y - h, tw, h, 1, col, 0);
        boite(c, tx + tw * 0.2, y - h * 0.92, tw * 0.25, h * 0.22, 2, d, 0); boite(c, tx + tw * 0.55, y - h * 0.92, tw * 0.25, h * 0.22, 2, d, 0);
        boite(c, tx - 1, y - h - 1, tw + 2, 2, 0.5, d, 0);
      }
      boite(c, x - w / 2, y - h * 0.62, w, 1.4, 0, d, 0);
      rond(c, x, y - h * 0.47, h * 0.11, d, 0); rond(c, x, y - h * 0.47, h * 0.08, '#8aa8d8', 0);
      for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; trait(c, [x, y - h * 0.47, x + Math.cos(a) * h * 0.08, y - h * 0.47 + Math.sin(a) * h * 0.08], d, 0.5); }
      for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(x + k * w * 0.32 - w * 0.07, y); c.lineTo(x + k * w * 0.32 - w * 0.07, y - h * 0.15); c.quadraticCurveTo(x + k * w * 0.32, y - h * 0.26, x + k * w * 0.32 + w * 0.07, y - h * 0.15); c.lineTo(x + k * w * 0.32 + w * 0.07, y); plein(c, teinte(col, -0.35)); }
    },
    /* le grand palais avec sa pyramide de verre */
    louvre(c, x, y, h, t, L) {
      const col = '#eadfc6', d = teinte(col, -0.18), w = h * 3.2;
      boite(c, x - w / 2, y - h * 0.55, w, h * 0.55, 0, col, 0);
      for (let k = 0; k < 3; k++) { const px = x - w / 2 + k * w / 2 - (k === 2 ? w * 0.12 : 0); poly(c, [px, y - h * 0.55, px + w * 0.02, y - h * 0.75, px + w * 0.1, y - h * 0.75, px + w * 0.12, y - h * 0.55], '#7a8494', 0); }
      poly(c, [x - w / 2, y - h * 0.55, x - w / 2 + w * 0.04, y - h * 0.65, x + w / 2 - w * 0.04, y - h * 0.65, x + w / 2, y - h * 0.55], '#8a94a4', 0);
      for (let k = 0; k < 20; k++) boite(c, x - w / 2 + 4 + k * (w - 8) / 20, y - h * 0.45, 2.4, h * 0.14, 1, d, 0);
      for (let k = 0; k < 20; k++) boite(c, x - w / 2 + 4 + k * (w - 8) / 20, y - h * 0.24, 2.4, h * 0.14, 1, d, 0);
      M.pyramide(c, x, y, h * 0.7, t, L);
    },
    pyramide(c, x, y, h, t, L) {
      poly(c, [x - h * 0.8, y, x, y - h, x + h * 0.8, y], 'rgba(150,200,235,0.92)', 0);
      c.save(); c.beginPath(); c.moveTo(x - h * 0.8, y); c.lineTo(x, y - h); c.lineTo(x + h * 0.8, y); c.closePath(); c.clip();
      c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 0.5;
      for (let k = 1; k < 8; k++) { c.beginPath(); c.moveTo(x - h * 0.8, y - k * h / 8); c.lineTo(x + h * 0.8, y - k * h / 8); c.stroke(); }
      for (let k = -6; k <= 6; k++) { c.beginPath(); c.moveTo(x + k * h * 0.13, y); c.lineTo(x + k * h * 0.13 + h * 0.4, y - h); c.moveTo(x + k * h * 0.13, y); c.lineTo(x + k * h * 0.13 - h * 0.4, y - h); c.stroke(); }
      c.restore();
      poly(c, [x, y - h, x + h * 0.8, y, x + h * 0.2, y], 'rgba(255,255,255,0.18)', 0);
    },
    /* la basilique blanche sur la colline */
    sacreCoeur(c, x, y, h, t, L) {
      const col = '#f6f2ea', d = '#dcd4c4';
      ovale(c, x, y + h * 0.1, h * 1.3, h * 0.3, '#7ccf6a', 0);
      boite(c, x - h * 0.55, y - h * 0.45, h * 1.1, h * 0.45, 1, col, 0);
      for (const s of [-1, 1]) { boite(c, x + s * h * 0.38 - h * 0.08, y - h * 0.6, h * 0.16, h * 0.16, 1, col, 0); ovale(c, x + s * h * 0.38, y - h * 0.6, h * 0.08, h * 0.1, col, 0); }
      boite(c, x - h * 0.18, y - h * 0.68, h * 0.36, h * 0.24, 1, col, 0);
      c.beginPath(); c.moveTo(x - h * 0.2, y - h * 0.66); c.quadraticCurveTo(x - h * 0.2, y - h * 1.0, x, y - h * 1.02); c.quadraticCurveTo(x + h * 0.2, y - h * 1.0, x + h * 0.2, y - h * 0.66); plein(c, col);
      boite(c, x - 1.2, y - h * 1.12, 2.4, h * 0.11, 1, col, 0); rond(c, x, y - h * 1.13, 1.3, col, 0);
      for (let k = -2; k <= 2; k++) boite(c, x + k * h * 0.16 - 1.5, y - h * 0.3, 3, h * 0.2, 1.5, d, 0);
    },
    /* 🔔 le beffroi (Lille) */
    beffroi(c, x, y, h, t, L) {
      const col = L.col || '#c8754a', pierre = '#f0e2c4', w = h * 0.2;
      boite(c, x - w / 2, y - h * 0.72, w, h * 0.72, 0, col, 0);
      for (let k = 1; k < 6; k++) boite(c, x - w / 2, y - h * 0.72 + k * h * 0.12, w, 1.2, 0, pierre, 0);
      for (const s of [-1, 1]) boite(c, x + s * w / 2 - (s > 0 ? 2 : 0), y - h * 0.72, 2, h * 0.72, 0, pierre, 0);
      boite(c, x - w * 0.62, y - h * 0.78, w * 1.24, h * 0.07, 1, pierre, 0);
      rond(c, x, y - h * 0.68, w * 0.3, '#ffffff', 0); rond(c, x, y - h * 0.68, w * 0.26, '#f6f0e0', 0);
      trait(c, [x, y - h * 0.68, x, y - h * 0.68 - w * 0.2], TRAIT, 0.6); trait(c, [x, y - h * 0.68, x + w * 0.14, y - h * 0.68], TRAIT, 0.6);
      boite(c, x - w * 0.38, y - h * 0.88, w * 0.76, h * 0.1, 1, pierre, 0);
      for (let k = 0; k < 3; k++) boite(c, x - w * 0.3 + k * w * 0.22, y - h * 0.86, w * 0.14, h * 0.07, 2, teinte(pierre, -0.3), 0);
      poly(c, [x - w * 0.42, y - h * 0.88, x, y - h * 0.97, x + w * 0.42, y - h * 0.88], '#5a7a6a', 0);
      boite(c, x - w * 0.12, y - h * 0.97, w * 0.24, h * 0.05, 1, pierre, 0);
      poly(c, [x - w * 0.14, y - h * 0.97, x, y - h * 1.05, x + w * 0.14, y - h * 0.97], '#5a7a6a', 0);
      rond(c, x, y - h * 1.06, 1.2, '#ffd23f', 0);
      for (const s of [-1, 1]) { boite(c, x + s * w * 0.55 - 1.5, y - h * 0.86, 3, h * 0.08, 1, pierre, 0); poly(c, [x + s * w * 0.55 - 2, y - h * 0.86, x + s * w * 0.55, y - h * 0.91, x + s * w * 0.55 + 2, y - h * 0.86], '#5a7a6a', 0); }
    },
    /* une rangée de maisons flamandes à pignons */
    flamandes(c, x, y, h, t, L) {
      const cols = L.cols || ['#c8553d', '#f0dfb8', '#e8a84a', '#d87a5a', '#efe6d0'], w = h * 0.3;
      for (let i = 0; i < 4; i++) {
        const hx = x - 2 * w + i * w, col = cols[(i + (L.dec || 0)) % cols.length], hh = h * (0.62 + (i % 2) * 0.08), pierre = col === '#f0dfb8' || col === '#efe6d0' ? '#c8553d' : '#f6ecd6';
        boite(c, hx, y - hh, w, hh, 0, col, 0);
        if (i % 2) { for (let k = 0; k < 4; k++) boite(c, hx + k * w / 8, y - hh - (k + 1) * h * 0.05, w - k * w / 4, h * 0.05, 0, col, 0); }
        else { c.beginPath(); c.moveTo(hx, y - hh); c.quadraticCurveTo(hx + w * 0.05, y - hh - h * 0.12, hx + w * 0.3, y - hh - h * 0.14); c.quadraticCurveTo(hx + w * 0.5, y - hh - h * 0.3, hx + w * 0.7, y - hh - h * 0.14); c.quadraticCurveTo(hx + w * 0.95, y - hh - h * 0.12, hx + w, y - hh); plein(c, col); rond(c, hx + w / 2, y - hh - h * 0.26, 1.2, '#ffd23f', 0); }
        for (let r = 0; r < 3; r++) for (let k = 0; k < 2; k++) {
          const fx = hx + w * 0.16 + k * w * 0.44, fy = y - hh + h * 0.06 + r * hh * 0.28;
          boite(c, fx - 0.8, fy - 0.8, w * 0.28 + 1.6, h * 0.14 + 1.6, 1.5, pierre, 0);
          boite(c, fx, fy, w * 0.28, h * 0.14, 1.5, L.nuit ? '#ffd76a' : '#9fd0ee', 0);
        }
        boite(c, hx, y - hh * 0.3, w, 1.2, 0, pierre, 0);
      }
    },
    /* la vieille bourse : un grand bâtiment très décoré */
    vieilleBourse(c, x, y, h, t, L) {
      const w = h * 1.4, col = '#c8553d', pierre = '#f2e2bc', H = h * 0.6;
      boite(c, x - w / 2, y - H, w, H, 0, col, 0);
      for (let i = 0; i < 4; i++) {
        const gx = x - w / 2 + i * w / 4;
        c.beginPath(); c.moveTo(gx, y - H); c.quadraticCurveTo(gx + w * 0.03, y - H - h * 0.14, gx + w * 0.08, y - H - h * 0.16); c.quadraticCurveTo(gx + w * 0.125, y - H - h * 0.36, gx + w * 0.17, y - H - h * 0.16); c.quadraticCurveTo(gx + w * 0.22, y - H - h * 0.14, gx + w / 4, y - H); plein(c, pierre);
        rond(c, gx + w * 0.125, y - H - h * 0.2, h * 0.04, '#ffd23f', 0);
      }
      for (let r = 0; r < 3; r++) { boite(c, x - w / 2, y - H + r * H * 0.33, w, 1.6, 0, pierre, 0); for (let k = 0; k < 12; k++) boite(c, x - w / 2 + 3 + k * (w - 6) / 12, y - H + 3 + r * H * 0.33, w / 12 - 3, H * 0.2, 2, L.nuit ? '#ffd76a' : '#9fd0ee', 0); }
      c.beginPath(); c.moveTo(x - h * 0.1, y); c.lineTo(x - h * 0.1, y - h * 0.14); c.arc(x, y - h * 0.14, h * 0.1, Math.PI, 0); c.lineTo(x + h * 0.1, y); plein(c, '#5a3a2a');
    },
    /* l'opéra : colonnes et fronton */
    opera(c, x, y, h, t, L) {
      const w = h * 1.1, col = '#efe4c8', d = teinte(col, -0.2), H = h * 0.62;
      boite(c, x - w / 2, y - H, w, H, 0, col, 0);
      poly(c, [x - w * 0.42, y - H, x, y - H - h * 0.22, x + w * 0.42, y - H], col, 0);
      poly(c, [x - w * 0.34, y - H - 1.5, x, y - H - h * 0.18, x + w * 0.34, y - H - 1.5], d, 0);
      for (let k = -1; k <= 1; k++) rond(c, x + k * h * 0.08, y - H - h * 0.06, h * 0.03, '#ffd23f', 0);
      for (let k = 0; k < 6; k++) { const cx = x - w * 0.4 + k * w * 0.16; boite(c, cx - 1.6, y - H * 0.9, 3.2, H * 0.62, 1, '#fbf6ea', 0); boite(c, cx - 2.4, y - H * 0.92, 4.8, 1.6, 0.5, d, 0); }
      boite(c, x - w / 2, y - H * 0.95, w, 2, 0, d, 0); boite(c, x - w / 2, y - H * 0.28, w, 2, 0, d, 0);
      for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x - w * 0.3 + k * w * 0.3 - 4, y); c.lineTo(x - w * 0.3 + k * w * 0.3 - 4, y - H * 0.16); c.arc(x - w * 0.3 + k * w * 0.3, y - H * 0.16, 4, Math.PI, 0); c.lineTo(x - w * 0.3 + k * w * 0.3 + 4, y); plein(c, '#7a5a3a'); }
    },
    /* la colonne avec sa statue dorée (Grand'Place) */
    deesse(c, x, y, h, t, L) {
      boite(c, x - h * 0.08, y - h * 0.12, h * 0.16, h * 0.12, 1, '#c8c0b0', 0);
      boite(c, x - h * 0.035, y - h * 0.8, h * 0.07, h * 0.7, 1, '#e8e0d0', 0);
      boite(c, x - h * 0.05, y - h * 0.82, h * 0.1, h * 0.03, 1, '#c8c0b0', 0);
      poly(c, [x - h * 0.04, y - h * 0.82, x - h * 0.02, y - h * 0.95, x + h * 0.02, y - h * 0.95, x + h * 0.04, y - h * 0.82], '#e8b840', 0);
      rond(c, x, y - h * 0.97, h * 0.025, '#e8b840', 0); trait(c, [x + h * 0.02, y - h * 0.92, x + h * 0.06, y - h * 1.02], '#e8b840', 1.2);
    },
    /* 🎡 la grande roue */
    grandeRoue(c, x, y, h, t, L) {
      const r = h * 0.42, cy = y - h * 0.52, an = t * 0.25;
      trait(c, [x - r * 0.55, y, x, cy, x + r * 0.55, y], '#8a94a4', 2.2);
      c.strokeStyle = L.nuit ? '#ffe066' : '#e8eef4'; c.lineWidth = 1.6; c.beginPath(); c.arc(x, cy, r, 0, Math.PI * 2); c.stroke();
      c.lineWidth = 0.6;
      for (let k = 0; k < 12; k++) { const a = an + k * Math.PI / 6; c.beginPath(); c.moveTo(x, cy); c.lineTo(x + Math.cos(a) * r, cy + Math.sin(a) * r); c.stroke(); }
      const cols = ['#ff5a7a', '#ffd23f', '#5ac8ff', '#7bd389', '#c77dff', '#ff9a3c'];
      for (let k = 0; k < 12; k++) { const a = an + k * Math.PI / 6, px = x + Math.cos(a) * r, py = cy + Math.sin(a) * r; boite(c, px - 2.6, py, 5.2, 4.4, 1.6, cols[k % 6], 0); boite(c, px - 1.6, py + 0.8, 3.2, 1.6, 0.6, 'rgba(255,255,255,0.7)', 0); }
      rond(c, x, cy, 2.2, '#ff5a7a', 0);
      if (L.nuit) for (let k = 0; k < 24; k++) { const a = -an + k * Math.PI / 12; if (Math.sin(t * 6 + k) > -0.2) rond(c, x + Math.cos(a) * r, cy + Math.sin(a) * r, 0.7, k % 2 ? '#ffffff' : '#ff9ad5', 0); }
    },
    /* 🎪 le chapiteau rayé */
    chapiteau(c, x, y, h, t, L) {
      const w = h * 0.9, cols = ['#e8423f', '#fbf6ea'];
      c.save(); c.beginPath(); c.rect(x - w / 2, y - h * 0.42, w, h * 0.42); c.clip();
      for (let k = 0; k < 10; k++) boite(c, x - w / 2 + k * w / 10, y - h * 0.42, w / 10 + 0.5, h * 0.42, 0, cols[k % 2], 0);
      c.restore();
      c.save(); c.beginPath(); c.moveTo(x - w * 0.56, y - h * 0.4); c.quadraticCurveTo(x - w * 0.2, y - h * 0.62, x, y - h * 0.92); c.quadraticCurveTo(x + w * 0.2, y - h * 0.62, x + w * 0.56, y - h * 0.4); c.closePath(); c.clip();
      for (let k = -5; k <= 5; k++) poly(c, [x, y - h * 0.95, x + k * w * 0.11 - w * 0.055, y - h * 0.38, x + k * w * 0.11 + w * 0.055, y - h * 0.38], cols[(k + 10) % 2], 0);
      c.restore();
      for (let k = 0; k < 8; k++) ovale(c, x - w * 0.5 + k * w / 7, y - h * 0.4, w / 14, 1.6, '#ffd23f', 0);
      c.beginPath(); c.moveTo(x - h * 0.08, y); c.lineTo(x - h * 0.08, y - h * 0.18); c.quadraticCurveTo(x, y - h * 0.25, x + h * 0.08, y - h * 0.18); c.lineTo(x + h * 0.08, y); plein(c, '#5a2a3a');
      trait(c, [x, y - h * 0.92, x, y - h * 1.04], '#8a94a4', 0.8); poly(c, [x, y - h * 1.04, x + h * 0.1, y - h * 1.0 + Math.sin(t * 5) * 1, x, y - h * 0.97], '#ffd23f', 0);
    },
    /* 🎢 les montagnes russes */
    montagnesRusses(c, x, y, h, t, L) {
      const w = h * 1.8, haut = u => y - h * (0.35 + 0.3 * Math.sin(u * 7) * Math.sin(u * 3 + 1) + 0.25 * u);
      c.strokeStyle = '#b8c0cc'; c.lineWidth = 0.7;
      for (let u = 0; u <= 1; u += 0.08) { c.beginPath(); c.moveTo(x - w / 2 + u * w, y); c.lineTo(x - w / 2 + u * w, haut(u)); c.stroke(); }
      c.strokeStyle = '#ff5a7a'; c.lineWidth = 1.8; c.beginPath();
      for (let u = 0; u <= 1.001; u += 0.02) { const px = x - w / 2 + u * w; u ? c.lineTo(px, haut(u)) : c.moveTo(px, haut(u)); }
      c.stroke();
      const u = (t * 0.12) % 1; for (let k = 0; k < 3; k++) { const uu = Math.max(0, u - k * 0.025), px = x - w / 2 + uu * w; boite(c, px - 2.4, haut(uu) - 3.6, 4.8, 3.4, 1.4, ['#ffd23f', '#5ac8ff', '#7bd389'][k], 0); }
    },
    /* un manège de chevaux de bois */
    carrousel(c, x, y, h, t, L) {
      const w = h * 0.9;
      boite(c, x - w / 2, y - h * 0.08, w, h * 0.08, 2, '#c77dff', 0);
      for (let k = 0; k < 6; k++) { const px = x - w * 0.42 + k * w * 0.168; trait(c, [px, y - h * 0.08, px, y - h * 0.6], '#ffd23f', 0.9); const hy = y - h * (0.28 + 0.06 * Math.sin(t * 3 + k)); ovale(c, px, hy, 3.2, 2, ['#ffffff', '#ffd0e0', '#c8e8ff'][k % 3], 0); rond(c, px + 2.6, hy - 1.6, 1.3, ['#ffffff', '#ffd0e0', '#c8e8ff'][k % 3], 0); }
      c.beginPath(); c.moveTo(x - w * 0.55, y - h * 0.6); c.quadraticCurveTo(x, y - h * 1.0, x + w * 0.55, y - h * 0.6); plein(c, '#ff5a7a');
      for (let k = 0; k < 7; k++) ovale(c, x - w * 0.5 + k * w / 6, y - h * 0.6, w / 12, 2, k % 2 ? '#ffd23f' : '#ffffff', 0);
      rond(c, x, y - h * 0.94, 2, '#ffd23f', 0);
    },
    /* 🗽 la statue de la Liberté (New York) */
    liberte(c, x, y, h, t, L) {
      const vert = '#7cc4a8', d = '#5aa88c', pierre = '#c8bca8';
      poly(c, [x - h * 0.3, y, x - h * 0.2, y - h * 0.12, x + h * 0.2, y - h * 0.12, x + h * 0.3, y], teinte(pierre, -0.1), 0);
      boite(c, x - h * 0.12, y - h * 0.45, h * 0.24, h * 0.34, 1, pierre, 0);
      boite(c, x - h * 0.15, y - h * 0.47, h * 0.3, h * 0.04, 1, teinte(pierre, -0.12), 0);
      poly(c, [x - h * 0.09, y - h * 0.46, x - h * 0.05, y - h * 0.8, x + h * 0.05, y - h * 0.8, x + h * 0.09, y - h * 0.46], vert, 0);
      trait(c, [x - h * 0.03, y - h * 0.5, x - h * 0.01, y - h * 0.78], d, 0.6); trait(c, [x + h * 0.04, y - h * 0.5, x + h * 0.02, y - h * 0.78], d, 0.6);
      rond(c, x, y - h * 0.84, h * 0.045, vert, 0);
      for (let k = -3; k <= 3; k++) { const a = -Math.PI / 2 + k * 0.32; poly(c, [x + Math.cos(a - 0.08) * h * 0.04, y - h * 0.86 + Math.sin(a - 0.08) * h * 0.04, x + Math.cos(a) * h * 0.1, y - h * 0.86 + Math.sin(a) * h * 0.1, x + Math.cos(a + 0.08) * h * 0.04, y - h * 0.86 + Math.sin(a + 0.08) * h * 0.04], vert, 0); }
      trait(c, [x + h * 0.05, y - h * 0.76, x + h * 0.1, y - h * 1.0], vert, h * 0.035);
      boite(c, x + h * 0.08, y - h * 1.04, h * 0.05, h * 0.03, 0.5, d, 0);
      const fl = 1 + Math.sin(t * 8) * 0.1;
      ovale(c, x + h * 0.105, y - h * 1.07, h * 0.025, h * 0.04 * fl, '#ffd23f', 0); ovale(c, x + h * 0.105, y - h * 1.065, h * 0.012, h * 0.022, '#fff6b0', 0);
      boite(c, x - h * 0.11, y - h * 0.66, h * 0.05, h * 0.1, 1, d, 0);
    },
    /* 🏙️ un gratte-ciel (deux modèles) */
    gratteCiel(c, x, y, h, t, L, k) {
      const v = Math.abs(k || 0) % 3, cols = L.cols || ['#b8c4d8', '#c8bcb0', '#a8b8cc'], col = cols[v % cols.length], d = teinte(col, -0.15), w = h * 0.2;
      if (v === 0) {        /* en escalier, avec une antenne */
        boite(c, x - w / 2, y - h * 0.7, w, h * 0.7, 0, col, 0); boite(c, x - w * 0.36, y - h * 0.82, w * 0.72, h * 0.13, 0, col, 0); boite(c, x - w * 0.22, y - h * 0.9, w * 0.44, h * 0.09, 0, col, 0);
        boite(c, x - w * 0.1, y - h * 0.95, w * 0.2, h * 0.06, 0, d, 0); trait(c, [x, y - h * 0.95, x, y - h * 1.08], d, 1);
        if (L.nuit) rond(c, x, y - h * 1.08, 1, Math.sin(t * 4) > 0 ? '#ff5a5a' : '#ffe066', 0);
      } else if (v === 1) { /* avec une couronne en arcs et une flèche */
        boite(c, x - w / 2, y - h * 0.72, w, h * 0.72, 0, col, 0);
        for (let i = 0; i < 4; i++) { const r = w * (0.5 - i * 0.1), cy = y - h * (0.72 + i * 0.06); c.beginPath(); c.moveTo(x - r, cy + 1); c.arc(x, cy + 1, r, Math.PI, 0); plein(c, i % 2 ? '#dfe6ee' : '#c8d0dc'); for (let j = -2; j <= 2; j++) poly(c, [x + j * r * 0.35 - 0.9, cy - r * 0.55, x + j * r * 0.35, cy - r * 0.75, x + j * r * 0.35 + 0.9, cy - r * 0.55], '#2a3048', 0); }
        poly(c, [x - 1.2, y - h * 0.92, x, y - h * 1.1, x + 1.2, y - h * 0.92], '#dfe6ee', 0);
      } else {              /* tout en verre */
        poly(c, [x - w / 2, y, x - w / 2, y - h * 0.8, x + w / 2, y - h * 0.9, x + w / 2, y], '#8ab8e0', 0);
        poly(c, [x, y, x, y - h * 0.85, x + w / 2, y - h * 0.9, x + w / 2, y], 'rgba(255,255,255,0.25)', 0);
      }
      for (let yy = y - h * 0.66; yy < y - 4; yy += 5) for (let xx = x - w / 2 + 2; xx < x + w / 2 - 2; xx += 3.4) {
        const on = L.nuit ? hasard(xx * 3 + yy) > 0.45 : true;
        boite(c, xx, yy, 1.8, 2.6, 0.5, on ? (L.nuit ? '#ffd76a' : 'rgba(255,255,255,0.55)') : 'rgba(0,0,0,0.25)', 0);
      }
    },
    /* 🌉 le grand pont suspendu */
    brooklyn(c, x, y, h, t, L) {
      const w = h * 2.6, pierre = '#c8a888', d = teinte(pierre, -0.2), tab = y - h * 0.28;
      boite(c, x - w / 2 - 20, tab, w + 40, h * 0.05, 0, '#7a6a5a', 0);
      c.strokeStyle = '#5a4a3a'; c.lineWidth = 0.7;
      const tours = [x - w * 0.28, x + w * 0.28];
      c.beginPath(); c.moveTo(x - w / 2 - 20, tab); c.quadraticCurveTo(x - w * 0.42, tab - h * 0.05, tours[0], y - h * 0.95);
      c.quadraticCurveTo(x, tab + h * 0.1, tours[1], y - h * 0.95); c.quadraticCurveTo(x + w * 0.42, tab - h * 0.05, x + w / 2 + 20, tab); c.stroke();
      for (let k = -14; k <= 14; k++) { const px = x + k * w / 30; const top = Math.abs(px - x) < w * 0.28 ? (tab + h * 0.1) + (y - h * 0.95 - tab - h * 0.1) * Math.pow((px - x) / (w * 0.28), 2) : tab - h * 0.3 * (1 - (Math.abs(px - x) - w * 0.28) / (w * 0.22 + 20)); c.beginPath(); c.moveTo(px, tab); c.lineTo(px, Math.min(tab, top)); c.stroke(); }
      for (const tx of tours) {
        boite(c, tx - h * 0.13, y - h, h * 0.26, h, 1, pierre, 0);
        for (const s of [-1, 1]) { c.beginPath(); c.moveTo(tx + s * h * 0.06 - h * 0.035, y - h * 0.3); c.lineTo(tx + s * h * 0.06 - h * 0.035, y - h * 0.72); c.quadraticCurveTo(tx + s * h * 0.06, y - h * 0.82, tx + s * h * 0.06 + h * 0.035, y - h * 0.72); c.lineTo(tx + s * h * 0.06 + h * 0.035, y - h * 0.3); plein(c, d); }
        boite(c, tx - h * 0.15, y - h * 1.02, h * 0.3, h * 0.05, 1, d, 0);
      }
    },
    /* 🗻 la grande montagne enneigée (Tokyo) */
    fuji(c, x, y, h, t, L) {
      const w = h * 1.6;
      c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x - w * 0.35, y - h * 0.55, x - w * 0.12, y - h); c.lineTo(x + w * 0.12, y - h); c.quadraticCurveTo(x + w * 0.35, y - h * 0.55, x + w, y); plein(c, L.col || '#8a9ad8');
      c.save(); c.clip();
      c.beginPath(); c.moveTo(x - w, y - h * 0.72); for (let k = 0; k <= 12; k++) c.lineTo(x - w + k * w / 6, y - h * 0.7 + (k % 2 ? h * 0.08 : 0)); c.lineTo(x + w, y - h * 1.2); c.lineTo(x - w, y - h * 1.2); plein(c, '#ffffff');
      c.restore();
    },
    /* ⛩️ la pagode à 5 toits */
    pagode(c, x, y, h, t, L) {
      const toit = '#3a3a4a', corps = '#d84a3a';
      for (let i = 0; i < 5; i++) {
        const l = h * (0.3 - i * 0.04), yy = y - i * h * 0.17;
        boite(c, x - l * 0.6, yy - h * 0.12, l * 1.2, h * 0.12, 0, corps, 0);
        boite(c, x - l * 0.45, yy - h * 0.1, l * 0.9, h * 0.06, 1, '#f2e6cc', 0);
        c.beginPath(); c.moveTo(x - l * 1.1, yy - h * 0.13); c.quadraticCurveTo(x - l * 0.6, yy - h * 0.15, x - l * 0.5, yy - h * 0.18); c.lineTo(x + l * 0.5, yy - h * 0.18); c.quadraticCurveTo(x + l * 0.6, yy - h * 0.15, x + l * 1.1, yy - h * 0.13); c.lineTo(x + l * 0.9, yy - h * 0.115); c.lineTo(x - l * 0.9, yy - h * 0.115); plein(c, toit);
      }
      boite(c, x - 0.8, y - h * 1.0, 1.6, h * 0.17, 0.5, '#c8a040', 0);
      for (let k = 0; k < 5; k++) rond(c, x, y - h * 0.86 - k * h * 0.03, 1.4 - k * 0.15, '#c8a040', 0);
    },
    /* ⛩️ le grand portique rouge */
    torii(c, x, y, h, t, L) {
      const w = h * 0.9, rouge = '#e8442e';
      for (const s of [-1, 1]) { boite(c, x + s * w * 0.32 - h * 0.04, y - h * 0.82, h * 0.08, h * 0.82, 1, rouge, 0); boite(c, x + s * w * 0.32 - h * 0.05, y - h * 0.08, h * 0.1, h * 0.08, 1, '#2a2a3a', 0); }
      boite(c, x - w * 0.45, y - h * 0.66, w * 0.9, h * 0.07, 1, rouge, 0);
      c.beginPath(); c.moveTo(x - w * 0.6, y - h * 0.9); c.quadraticCurveTo(x, y - h * 0.8, x + w * 0.6, y - h * 0.9); c.lineTo(x + w * 0.55, y - h * 0.8); c.quadraticCurveTo(x, y - h * 0.74, x - w * 0.55, y - h * 0.8); plein(c, '#2a2a3a');
      boite(c, x - w * 0.5, y - h * 0.8, w, h * 0.06, 1, rouge, 0);
    },
    /* 🏮 une lanterne japonaise sur pied */
    lanterne(c, x, y, h, t, L) {
      boite(c, x - h * 0.05, y - h * 0.5, h * 0.1, h * 0.5, 1, '#b8b0a0', 0);
      boite(c, x - h * 0.15, y - h * 0.72, h * 0.3, h * 0.22, 2, '#d8d0c0', 0);
      boite(c, x - h * 0.08, y - h * 0.68, h * 0.16, h * 0.13, 1, L.nuit ? '#ffd76a' : '#f8f2e0', 0);
      poly(c, [x - h * 0.24, y - h * 0.72, x, y - h * 0.86, x + h * 0.24, y - h * 0.72], '#8a8478', 0);
    },
    /* 🏖️ le phare rayé */
    phare(c, x, y, h, t, L) {
      ovale(c, x, y, h * 0.3, h * 0.06, '#8a8a8a', 0);
      c.save(); c.beginPath(); c.moveTo(x - h * 0.12, y); c.lineTo(x - h * 0.07, y - h * 0.75); c.lineTo(x + h * 0.07, y - h * 0.75); c.lineTo(x + h * 0.12, y); c.closePath(); c.fillStyle = '#ffffff'; c.fill(); c.clip();
      for (let k = 0; k < 4; k++) boite(c, x - h * 0.2, y - h * (0.12 + k * 0.18), h * 0.4, h * 0.09, 0, '#e8423f', 0);
      c.restore();
      boite(c, x - h * 0.1, y - h * 0.79, h * 0.2, h * 0.05, 1, '#3a3a4a', 0);
      boite(c, x - h * 0.06, y - h * 0.9, h * 0.12, h * 0.11, 1, '#fff6b0', 0);
      poly(c, [x - h * 0.08, y - h * 0.9, x, y - h * 0.99, x + h * 0.08, y - h * 0.9], '#e8423f', 0);
      c.save(); c.globalAlpha = 0.18 + 0.12 * Math.sin(t * 2); poly(c, [x, y - h * 0.85, x + h * 1.2, y - h * 1.05, x + h * 1.2, y - h * 0.65], '#fff6b0', 0); c.restore();
    },
    /* 🌋 un volcan qui fume */
    volcanFume(c, x, y, h, t, L) {
      const col = L.col || '#6a4a4a';
      c.beginPath(); c.moveTo(x - h * 1.3, y); c.quadraticCurveTo(x - h * 0.4, y - h * 0.6, x - h * 0.14, y - h); c.lineTo(x + h * 0.14, y - h); c.quadraticCurveTo(x + h * 0.4, y - h * 0.6, x + h * 1.3, y); plein(c, col);
      c.save(); c.clip();
      for (const s of [-1, 0.6]) { c.beginPath(); c.moveTo(x + s * h * 0.06, y - h); c.quadraticCurveTo(x + s * h * 0.3, y - h * 0.6, x + s * h * 0.5, y - h * 0.2); c.strokeStyle = '#ff7a2a'; c.lineWidth = 2.4; c.stroke(); c.strokeStyle = '#ffd23f'; c.lineWidth = 0.8; c.stroke(); }
      c.restore();
      ovale(c, x, y - h, h * 0.14, h * 0.03, '#ff7a2a', 0);
      for (let k = 0; k < 4; k++) { const p = (t * 0.25 + k / 4) % 1; rond(c, x + Math.sin(k * 2 + t * 0.5) * 6 * p + p * 10, y - h - p * h * 0.6, 3 + p * 8, 'rgba(120,110,120,' + (0.55 * (1 - p)).toFixed(2) + ')', 0); }
    },
    /* 🏚️ une épave de bateau au fond de l'eau */
    epave(c, x, y, h, t, L) {
      c.save(); c.translate(x, y); c.rotate(-0.12);
      c.beginPath(); c.moveTo(-h * 0.9, -h * 0.35); c.lineTo(h * 0.8, -h * 0.35); c.quadraticCurveTo(h * 0.7, 0, h * 0.3, h * 0.05); c.lineTo(-h * 0.6, h * 0.05); c.quadraticCurveTo(-h * 0.85, -h * 0.1, -h * 0.9, -h * 0.35); plein(c, '#5a4a3a');
      for (let k = 0; k < 4; k++) boite(c, -h * 0.8, -h * 0.3 + k * h * 0.08, h * 1.5, 0.8, 0, 'rgba(0,0,0,0.25)', 0);
      boite(c, -h * 0.05, -h * 1.1, h * 0.05, h * 0.75, 1, '#4a3a2a', 0); trait(c, [-h * 0.03, -h * 1.0, -h * 0.4, -h * 0.4], '#4a3a2a', 0.5);
      poly(c, [0, -h * 1.0, h * 0.4, -h * 0.7, 0, -h * 0.55], 'rgba(220,220,200,0.6)', 0);
      rond(c, h * 0.4, -h * 0.2, h * 0.07, '#3a5a7a', 0);
      c.restore();
    },
    /* 🏡 un chalet sous la neige */
    chalet(c, x, y, h, t, L) {
      const w = h * 1.1;
      boite(c, x - w / 2, y - h * 0.55, w, h * 0.55, 0, '#b8743a', 0);
      for (let k = 1; k < 5; k++) boite(c, x - w / 2, y - h * 0.55 + k * h * 0.11, w, 0.7, 0, 'rgba(0,0,0,0.2)', 0);
      poly(c, [x - w * 0.62, y - h * 0.52, x, y - h, x + w * 0.62, y - h * 0.52], '#7a4a2a', 0);
      c.beginPath(); c.moveTo(x - w * 0.66, y - h * 0.5); c.lineTo(x, y - h * 1.04); c.lineTo(x + w * 0.66, y - h * 0.5); c.quadraticCurveTo(x + w * 0.5, y - h * 0.62, x + w * 0.3, y - h * 0.68); c.lineTo(x, y - h * 0.9); c.lineTo(x - w * 0.3, y - h * 0.68); c.quadraticCurveTo(x - w * 0.5, y - h * 0.62, x - w * 0.66, y - h * 0.5); plein(c, '#ffffff');
      boite(c, x - w * 0.3, y - h * 0.42, w * 0.18, h * 0.16, 1, L.nuit ? '#ffd76a' : '#bfe6ff', 0); boite(c, x + w * 0.12, y - h * 0.42, w * 0.18, h * 0.16, 1, L.nuit ? '#ffd76a' : '#bfe6ff', 0);
      boite(c, x - w * 0.08, y - h * 0.24, w * 0.16, h * 0.24, 1, '#5a3420', 0);
      boite(c, x + w * 0.22, y - h * 1.0, w * 0.1, h * 0.22, 0, '#8a5a3a', 0); boite(c, x + w * 0.2, y - h * 1.02, w * 0.14, h * 0.04, 1, '#ffffff', 0);
      for (let k = 0; k < 3; k++) { const p = (t * 0.3 + k / 3) % 1; rond(c, x + w * 0.27 + p * 6, y - h * 1.05 - p * 14, 1.5 + p * 3, 'rgba(230,236,244,' + (0.7 * (1 - p)).toFixed(2) + ')', 0); }
    },
    /* ⛺ une tente de camping */
    tente(c, x, y, h, t, L, k) {
      const cols = ['#ff7a3c', '#3fa8d8', '#7bd389', '#ffd23f'], col = cols[Math.abs(k || 0) % 4];
      poly(c, [x - h * 0.7, y, x, y - h * 0.75, x + h * 0.7, y], col, 0);
      poly(c, [x, y - h * 0.75, x + h * 0.7, y, x + h * 0.2, y], teinte(col, -0.15), 0);
      poly(c, [x - h * 0.16, y, x, y - h * 0.45, x + h * 0.16, y], L.nuit ? '#ffd76a' : '#3a2a3a', 0);
      trait(c, [x, y - h * 0.75, x, y - h * 0.9], '#8a8a8a', 0.6);
      trait(c, [x - h * 0.7, y, x - h * 0.9, y + 1], '#8a8a8a', 0.4);
    },
    /* 🔥 un feu de camp */
    feuCamp(c, x, y, h, t, L) {
      for (const s of [-1, 1]) trait(c, [x - h * 0.3 * s, y, x + h * 0.3 * s, y - h * 0.12], '#7a4a2a', 1.6);
      for (let k = 0; k < 3; k++) { const fl = Math.sin(t * 9 + k * 2) * 0.12 + 1; c.beginPath(); c.moveTo(x - h * (0.2 - k * 0.05), y - 1); c.quadraticCurveTo(x - h * 0.2, y - h * 0.4 * fl, x, y - h * (0.7 - k * 0.15) * fl); c.quadraticCurveTo(x + h * 0.2, y - h * 0.4 * fl, x + h * (0.2 - k * 0.05), y - 1); plein(c, ['#ff7a2a', '#ffb02a', '#fff0a0'][k]); }
      if (L.nuit) { const g = c.createRadialGradient(x, y - 4, 1, x, y - 4, 40); g.addColorStop(0, 'rgba(255,180,80,0.35)'); g.addColorStop(1, 'rgba(255,180,80,0)'); c.fillStyle = g; c.fillRect(x - 40, y - 44, 80, 48); }
    },
    /* ⛱️ un parasol et sa serviette */
    parasol(c, x, y, h, t, L, k) {
      const cols = [['#ff5a7a', '#ffffff'], ['#3fa8d8', '#ffe066'], ['#7bd389', '#ffffff'], ['#ff9a3c', '#ffffff']][Math.abs(k || 0) % 4];
      boite(c, x - h * 0.5, y - 1.5, h * 0.7, 2, 0.8, cols[0], 0);
      trait(c, [x, y, x + h * 0.08, y - h * 0.85], '#e8e8e8', 0.9);
      c.save(); c.beginPath(); c.moveTo(x - h * 0.5, y - h * 0.68); c.quadraticCurveTo(x + h * 0.08, y - h * 1.12, x + h * 0.66, y - h * 0.68); c.closePath(); c.clip();
      for (let i = 0; i < 6; i++) boite(c, x - h * 0.5 + i * h * 0.2, y - h * 1.1, h * 0.2, h * 0.5, 0, cols[i % 2], 0);
      c.restore();
    },
    /* 🏰 un château de sable */
    chateauSable(c, x, y, h, t, L) {
      const s = '#f0d08a', d = '#d8b468';
      boite(c, x - h * 0.5, y - h * 0.35, h, h * 0.35, 1, s, 0);
      for (const px of [-0.45, 0, 0.45]) { boite(c, x + px * h - h * 0.12, y - h * 0.65, h * 0.24, h * 0.3, 1, s, 0); for (let k = 0; k < 3; k++) boite(c, x + px * h - h * 0.12 + k * h * 0.09, y - h * 0.72, h * 0.06, h * 0.07, 0.5, s, 0); }
      c.beginPath(); c.moveTo(x - h * 0.08, y); c.arc(x, y, h * 0.08, Math.PI, 0); plein(c, d);
      trait(c, [x, y - h * 0.72, x, y - h * 0.95], '#8a6a4a', 0.5); poly(c, [x, y - h * 0.95, x + h * 0.15, y - h * 0.9, x, y - h * 0.85], '#e8423f', 0);
    },
    /* 🛒 un étal de braderie (Lille) */
    etal(c, x, y, h, t, L, k) {
      const cols = [['#e8423f', '#ffffff'], ['#3a7fd5', '#ffffff'], ['#2fae5a', '#fff6d0'], ['#ffd23f', '#ff7a3c']][Math.abs(k || 0) % 4], w = h * 1.4;
      boite(c, x - w / 2, y - h * 0.38, w, h * 0.08, 1, '#a8703c', 0);
      for (const s of [-1, 1]) boite(c, x + s * w * 0.45 - 0.8, y - h * 0.9, 1.6, h * 0.9, 0.5, '#8a5a2e', 0);
      for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(x - w / 2 + i * w / 6, y - h * 0.92); c.lineTo(x - w / 2 + (i + 1) * w / 6, y - h * 0.92); c.lineTo(x - w / 2 + (i + 1) * w / 6, y - h * 0.78); c.arc(x - w / 2 + (i + 0.5) * w / 6, y - h * 0.78, w / 12, 0, Math.PI); plein(c, cols[i % 2]); }
      const objets = ['#c98d4e', '#ff9ad5', '#5aa9ff', '#ffd23f', '#7bd389', '#ffffff'];
      for (let i = 0; i < 5; i++) boite(c, x - w * 0.42 + i * w * 0.18, y - h * 0.38 - 3 - hasard(k * 5 + i) * 3, w * 0.12, 3 + hasard(k * 5 + i) * 3, 1, objets[(i + Math.abs(k)) % 6], 0);
    },
    /* 🧱 un morceau de rempart en briques (la Citadelle) */
    rempart(c, x, y, h, t, L) {
      const w = h * 2.2;
      ovale(c, x, y, w * 0.6, h * 0.25, '#7ccf6a', 0);
      poly(c, [x - w / 2, y, x - w / 2 + h * 0.2, y - h * 0.6, x + w / 2 - h * 0.2, y - h * 0.6, x + w / 2, y], '#c8654a', 0);
      for (let r = 1; r < 5; r++) boite(c, x - w / 2 + h * 0.2 * (r / 5), y - h * 0.6 + r * h * 0.12, w - h * 0.4 * (r / 5), 0.6, 0, 'rgba(0,0,0,0.18)', 0);
      boite(c, x - w / 2 + h * 0.2, y - h * 0.64, w - h * 0.4, h * 0.06, 1, '#f0e2c4', 0);
      c.beginPath(); c.moveTo(x - h * 0.12, y); c.lineTo(x - h * 0.12, y - h * 0.2); c.arc(x, y - h * 0.2, h * 0.12, Math.PI, 0); c.lineTo(x + h * 0.12, y); plein(c, '#5a3a2a');
      ovale(c, x, y - h * 0.64, w * 0.4, h * 0.12, '#8ad86a', 0);
    }
  };

  /* ---- 🇬🇧 les monuments de Londres ---- */
  Object.assign(M, {
    /* 🕰️ la grande tour à l'horloge */
    bigBen(c, x, y, h, t, L) {
      const col = L.col || '#d8b878', d = teinte(col, -0.2), w = h * 0.17;
      boite(c, x - w / 2, y - h * 0.68, w, h * 0.68, 0, col, 0);
      for (let k = 1; k < 7; k++) boite(c, x - w / 2, y - h * 0.68 + k * h * 0.09, w, 0.8, 0, d, 0);
      for (const s of [-1, 1]) boite(c, x + s * w * 0.3 - 0.6, y - h * 0.66, 1.2, h * 0.6, 0, d, 0);
      boite(c, x - w * 0.62, y - h * 0.82, w * 1.24, h * 0.15, 1, col, 0);
      rond(c, x, y - h * 0.745, w * 0.46, '#f6ecd0', 0); c.beginPath(); c.arc(x, y - h * 0.745, w * 0.46, 0, Math.PI * 2); c.strokeStyle = '#3a3a4a'; c.lineWidth = 0.8; c.stroke();
      const hh = t * 0.02, mm = t * 0.25;
      trait(c, [x, y - h * 0.745, x + Math.sin(hh) * w * 0.25, y - h * 0.745 - Math.cos(hh) * w * 0.25], '#2a2a3a', 0.9);
      trait(c, [x, y - h * 0.745, x + Math.sin(mm) * w * 0.38, y - h * 0.745 - Math.cos(mm) * w * 0.38], '#2a2a3a', 0.6);
      boite(c, x - w * 0.5, y - h * 0.88, w, h * 0.06, 1, col, 0);
      for (let k = 0; k < 3; k++) boite(c, x - w * 0.38 + k * w * 0.28, y - h * 0.875, w * 0.18, h * 0.045, 1, d, 0);
      poly(c, [x - w * 0.55, y - h * 0.88, x, y - h * 1.02, x + w * 0.55, y - h * 0.88], '#4a5a6a', 0);
      trait(c, [x, y - h * 1.02, x, y - h * 1.08], '#c8a040', 0.8); rond(c, x, y - h * 1.08, 1, '#ffd23f', 0);
      for (const s of [-1, 1]) poly(c, [x + s * w * 0.62 - 1.4, y - h * 0.82, x + s * w * 0.62, y - h * 0.87, x + s * w * 0.62 + 1.4, y - h * 0.82], '#4a5a6a', 0);
    },
    /* 🌉 le pont-levis aux deux tours */
    pontLevis(c, x, y, h, t, L) {
      const w = h * 2.2, pierre = '#d8ccb0', bleu = '#5a9ad8', tours = [x - w * 0.22, x + w * 0.22], tab = y - h * 0.3;
      const o = Math.max(0, Math.sin(t * 0.4)) * 0.35;
      boite(c, x - w / 2 - 20, tab, w * 0.28 + 20, h * 0.05, 0, bleu, 0); boite(c, x + w * 0.22, tab, w * 0.28 + 20, h * 0.05, 0, bleu, 0);
      for (const s of [-1, 1]) { c.save(); c.translate(s < 0 ? tours[0] + h * 0.1 : tours[1] - h * 0.1, tab); c.rotate(s * o); boite(c, s < 0 ? 0 : -(w * 0.22 - h * 0.1), 0, w * 0.22 - h * 0.1, h * 0.05, 0, bleu, 0); c.restore(); }
      boite(c, tours[0], y - h * 0.82, tours[1] - tours[0], h * 0.06, 1, bleu, 0);
      trait(c, [x - w / 2 - 20, tab, tours[0], y - h * 0.7], bleu, 1); trait(c, [x + w / 2 + 20, tab, tours[1], y - h * 0.7], bleu, 1);
      for (const tx of tours) {
        boite(c, tx - h * 0.12, y - h * 0.92, h * 0.24, h * 0.92, 1, pierre, 0);
        for (let k = 0; k < 3; k++) boite(c, tx - h * 0.06, y - h * (0.82 - k * 0.18), h * 0.12, h * 0.1, 2, teinte(pierre, -0.25), 0);
        for (const s of [-1, 1]) poly(c, [tx + s * h * 0.1 - h * 0.025, y - h * 0.92, tx + s * h * 0.1, y - h * 1.02, tx + s * h * 0.1 + h * 0.025, y - h * 0.92], '#4a5a6a', 0);
        poly(c, [tx - h * 0.07, y - h * 0.92, tx, y - h * 1.04, tx + h * 0.07, y - h * 0.92], '#4a5a6a', 0);
      }
    },
    /* 🏛️ un grand palais avec ses grilles */
    palais(c, x, y, h, t, L) {
      const w = h * 2.4, col = '#efe8d8', d = teinte(col, -0.15), H = h * 0.5;
      boite(c, x - w / 2, y - H, w, H, 0, col, 0); boite(c, x - w / 2 - 2, y - H - 2, w + 4, 3, 1, d, 0);
      poly(c, [x - w * 0.12, y - H - 1, x, y - H - h * 0.14, x + w * 0.12, y - H - 1], col, 0);
      for (let r = 0; r < 3; r++) for (let k = 0; k < 16; k++) boite(c, x - w / 2 + 3 + k * (w - 6) / 16, y - H + 3 + r * H * 0.3, w / 16 - 3, H * 0.18, 1, '#9fc0dc', 0);
      for (let k = 0; k < 6; k++) boite(c, x - w * 0.1 + k * w * 0.04, y - H * 0.75, 1.6, H * 0.75, 0.5, '#fbf6ea', 0);
      trait(c, [x - w * 0.02, y - H - h * 0.14, x - w * 0.02, y - H - h * 0.28], '#8a8a8a', 0.6);
      boite(c, x - w * 0.02, y - H - h * 0.28, h * 0.16, h * 0.09, 0.5, '#3a5fd1', 0); trait(c, [x - w * 0.02, y - H - h * 0.235, x - w * 0.02 + h * 0.16, y - H - h * 0.235], '#e8232b', 0.9);
      for (let k = 0; k < 30; k++) trait(c, [x - w * 0.6 + k * w * 0.04, y, x - w * 0.6 + k * w * 0.04, y - h * 0.16], '#2a2a3a', 0.5);
      trait(c, [x - w * 0.6, y - h * 0.14, x + w * 0.6, y - h * 0.14], '#2a2a3a', 0.6);
    },
    /* ☎️ une cabine téléphonique rouge */
    cabine(c, x, y, h, t, L) {
      boite(c, x - h * 0.2, y - h * 0.9, h * 0.4, h * 0.9, 2, '#e8232b', 0);
      c.beginPath(); c.moveTo(x - h * 0.22, y - h * 0.88); c.quadraticCurveTo(x, y - h * 1.02, x + h * 0.22, y - h * 0.88); c.fillStyle = '#e8232b'; c.fill();
      boite(c, x - h * 0.16, y - h * 0.84, h * 0.32, h * 0.07, 1, '#2a2a3a', 0);
      for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) boite(c, x - h * 0.13 + k * h * 0.14, y - h * 0.72 + r * h * 0.12, h * 0.11, h * 0.09, 0.5, L.nuit ? '#ffd76a' : '#d8eef8', 0);
    },
    /* 🚌 un bus rouge à étage */
    busRouge(c, x, y, h, t, L) {
      const w = h * 1.5;
      boite(c, x - w / 2, y - h * 0.9, w, h * 0.8, h * 0.1, '#e8232b', 0);
      for (const r of [0.78, 0.42]) for (let k = 0; k < 5; k++) boite(c, x - w * 0.44 + k * w * 0.18, y - h * r, w * 0.14, h * 0.2, 1.5, '#d8eef8', 0);
      boite(c, x - w / 2, y - h * 0.52, w, h * 0.04, 0, '#f6ecd0', 0);
      for (const s of [-1, 1]) { rond(c, x + s * w * 0.3, y - h * 0.1, h * 0.12, '#2a2a3a', 0); rond(c, x + s * w * 0.3, y - h * 0.1, h * 0.05, '#c8c8c8', 0); }
    }
  });

  /* =========================================================
     2. LES COUCHES QUI DÉFILENT ✏️
     ========================================================= */
  /* monuments : L.liste = ['eiffel', …], L.pas = écart, L.y = sol, L.h = taille */
  G.monuments = function (c, X, L) {
    const n = L.liste.length;
    repete(X, L.v, L.pas || 200, (x, k) => {
      const nom = L.liste[((k % n) + n) % n], fn = M[nom]; if (!fn) return;
      const h = L.h * (L.varie ? 0.8 + hasard(k + 5) * 0.4 : 1);
      fn(c, x + (L.decale ? (hasard(k) - 0.5) * L.decale : 0), L.y, h, X.t, L, k);
    });
  };
  /* algues qui ondulent */
  G.algues = function (c, X, L) {
    repete(X, L.v, L.pas || 16, (x, k) => {
      x += hasard(k) * 10; const h = L.h * (0.5 + hasard(k + 2) * 0.7);
      c.strokeStyle = L.cols ? L.cols[Math.abs(k) % L.cols.length] : L.col; c.lineWidth = 2.2; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, X.SOL);
      for (let i = 1; i <= 6; i++) c.lineTo(x + Math.sin(X.t * 1.6 + k + i * 0.8) * i * 0.8, X.SOL - h * i / 6);
      c.stroke();
    });
  };
  /* rayons de soleil sous l'eau */
  G.rayons = function (c, X, L) {
    c.save(); c.globalAlpha = 0.1 + Math.sin(X.t * 0.7) * 0.03; c.fillStyle = '#ffffff';
    repete(X, L.v || 0.1, 70, (x, k) => { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 14, 0); c.lineTo(x + 40 + hasard(k) * 20, X.SOL); c.lineTo(x + 18 + hasard(k) * 20, X.SOL); c.fill(); });
    c.restore();
  };
  /* méduses qui montent et descendent */
  G.meduses = function (c, X, L) {
    repete(X, L.v, L.pas || 90, (x, k) => {
      const y = L.y + hasard(k) * L.h + Math.sin(X.t * 1.2 + k) * 6, col = L.cols[Math.abs(k) % L.cols.length];
      c.save(); c.globalAlpha = 0.75;
      c.beginPath(); c.arc(x, y, 5, Math.PI, 0); c.quadraticCurveTo(x, y + 2, x - 5, y); c.fillStyle = col; c.fill();
      c.strokeStyle = col; c.lineWidth = 0.6; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(x + i * 1.8, y + 0.5); c.quadraticCurveTo(x + i * 1.8 + Math.sin(X.t * 3 + i) * 1.5, y + 5, x + i * 1.8, y + 9); c.stroke(); }
      c.restore();
    });
  };
  /* le télésiège qui passe */
  G.telesiege = function (c, X, L) {
    c.strokeStyle = '#4a5060'; c.lineWidth = 0.5; c.beginPath(); c.moveTo(X.a, L.y); c.lineTo(X.b, L.y - (X.b - X.a) * 0.08); c.stroke();
    const dec = (X.camX * L.v - X.t * 10);
    for (let k = Math.floor((dec + X.a) / 50) - 1; k * 50 - dec < X.b + 50; k++) {
      const x = k * 50 - dec, y = L.y - (x - X.a) * 0.08;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 7); c.stroke();
      boite(c, x - 3.5, y + 7, 7, 1.4, 0.6, '#e8423f', 0); boite(c, x + 2.4, y + 3.5, 1.2, 4.6, 0.5, '#e8423f', 0);
      if (hasard(k) > 0.4) { rond(c, x - 0.6, y + 4.6, 1.4, ['#ffd23f', '#5aa9ff', '#ff5a7a'][Math.abs(k) % 3], 0); rond(c, x - 0.6, y + 2.6, 1, '#f2c8a0', 0); }
    }
  };
  /* des pétales de fleurs de cerisier qui volent */
  G.petales = function (c, X, L) {
    repete(X, 0.5, 26, (x, k) => {
      const p = (X.t * (0.08 + hasard(k) * 0.05) + hasard(k + 1)) % 1, px = x + Math.sin(X.t + k) * 8 - p * 30, py = p * X.SOL;
      ovale(c, px, py, 1.4, 0.8, L.col || '#ffc8dc', 0, X.t * 2 + k);
    });
  };
  /* enseignes lumineuses (la ville la nuit) */
  G.enseignes = function (c, X, L) {
    repete(X, L.v, L.pas || 38, (x, k) => {
      const col = L.cols[Math.abs(k) % L.cols.length], w = 6 + hasard(k) * 4, h = 16 + hasard(k + 1) * 18, y = L.y - hasard(k + 2) * 30;
      const on = Math.sin(X.t * (2 + hasard(k) * 3) + k) > -0.7;
      c.save(); if (on) { c.shadowColor = col; c.shadowBlur = 6; }
      boite(c, x, y, w, h, 1.5, on ? col : teinte(col, -0.5), 0); c.restore();
      for (let i = 0; i < 3; i++) boite(c, x + 1.5, y + 3 + i * h / 3.4, w - 3, 1.2, 0.5, 'rgba(255,255,255,0.75)', 0);
    });
  };
  /* des voitures qui roulent au loin (les taxis jaunes) */
  G.voitures = function (c, X, L) {
    repete(X, L.v, L.pas || 70, (x, k) => {
      const px = x + ((X.t * 18 * (1 + hasard(k))) % 70), col = L.cols ? L.cols[Math.abs(k) % L.cols.length] : '#ffd23f';
      boite(c, px - 6, L.y - 4, 12, 4, 1.5, col, 0); boite(c, px - 3.5, L.y - 7, 7, 3.4, 1.4, col, 0); boite(c, px - 2.6, L.y - 6.4, 5.2, 2, 0.6, '#bfe6ff', 0);
      rond(c, px - 3.5, L.y, 1.4, '#2a2a3a', 0); rond(c, px + 3.5, L.y, 1.4, '#2a2a3a', 0);
    });
  };

  /* =========================================================
     3. LES AMBIANCES (une par motif de zone) ✏️
     ========================================================= */
  const SOLEIL = { astre: 'soleil', nuages: '#ffffff' };
  const A = (ciel, couches, plus) => Object.assign({ ciel, couches }, plus || {});
  Object.assign(S, {
    /* ---- 🏖️ la plage ---- */
    plage: A(['#3ab4ff', '#9adcff', '#fff0c8'], [['vagues', { v: 0.08, y: 108, col: '#3a9ae8' }], ['monuments', { v: 0.12, y: 110, h: 54, pas: 430, liste: ['phare'] }],
      ['collines', { v: 0.25, y: 136, h: 12, col: '#f8e0a0' }], ['palmiers', { v: 0.3, h: 52, col: '#3aae4a', pas: 110 }], ['monuments', { v: 0.45, y: 148, h: 26, pas: 120, liste: ['parasol', 'parasol', 'chateauSable'] }]], SOLEIL),
    plageDunes: A(['#2aa8f8', '#8fd8ff', '#fff4d8'], [['vagues', { v: 0.06, y: 112, col: '#2f8fd8' }], ['collines', { v: 0.18, y: 128, h: 18, col: '#f6dc98' }],
      ['monuments', { v: 0.4, y: 146, h: 28, pas: 90, liste: ['parasol', 'chateauSable', 'parasol', 'parasol'] }]], SOLEIL),
    /* ---- 🎡 la fête foraine ---- */
    foraine: A(['#5ab8ff', '#b8e4ff', '#fff0d8'], [['monuments', { v: 0.12, y: 136, h: 100, pas: 230, liste: ['grandeRoue', 'montagnesRusses', 'chapiteau'] }],
      ['monuments', { v: 0.35, y: 148, h: 44, pas: 160, liste: ['carrousel', 'chapiteau'] }], ['guirlandes', { v: 0.5, y: 6 }]], SOLEIL),
    foraineNuit: A(['#1a1448', '#3a2a7a', '#8a4a9a'], [['monuments', { v: 0.12, y: 136, h: 100, pas: 230, nuit: true, liste: ['grandeRoue', 'chapiteau', 'montagnesRusses'] }],
      ['lucioles', { v: 0.3, y: 10, h: 80, cols: ['#ffe066', '#ff9ad5', '#5ad8ff'] }], ['monuments', { v: 0.35, y: 148, h: 44, pas: 160, liste: ['carrousel'] }], ['guirlandes', { v: 0.5, y: 6 }]], { etoiles: true }),
    /* ---- 🏔️ la montagne en hiver ---- */
    montagneHiver: A(['#4aa8f0', '#a8d8f8', '#f2f8ff'], [['montagnes', { v: 0.05, y: 100, h: 70, col: '#a8b8e0', col2: '#ffffff' }], ['telesiege', { v: 0.12, y: 30 }],
      ['sapins', { v: 0.25, y: 136, h: 36, col: '#3a8a6a', col2: '#ffffff' }], ['monuments', { v: 0.38, y: 148, h: 34, pas: 260, liste: ['chalet'] }], ['neigeTombe', {}]], SOLEIL),
    pisteSki: A(['#5ab0f0', '#b8e0fa', '#f6fbff'], [['montagnes', { v: 0.05, y: 96, h: 80, col: '#b8c4e8', col2: '#ffffff' }], ['montagnes', { v: 0.15, y: 128, h: 40, col: '#dfe8f8', col2: '#ffffff' }],
      ['sapins', { v: 0.35, y: 146, h: 44, col: '#2f8a5a', col2: '#ffffff' }], ['neigeTombe', {}]], SOLEIL),
    /* ---- 🌋 l'île aux volcans ---- */
    volcans: A(['#ff8a5a', '#ffc08a', '#fff0c8'], [['monuments', { v: 0.06, y: 126, h: 80, pas: 340, liste: ['volcanFume'] }], ['collines', { v: 0.2, y: 132, h: 18, col: '#3f8a4a' }],
      ['palmiers', { v: 0.32, h: 50, col: '#3aae4a', tronc: '#8a5a3a', pas: 90 }]], { astre: 'soleil' }),
    volcansNuit: A(['#2a0e20', '#6a2030', '#d85a3a'], [['monuments', { v: 0.06, y: 126, h: 80, pas: 300, liste: ['volcanFume'], col: '#3a2a30' }], ['lucioles', { v: 0.3, y: 20, h: 100, cols: ['#ff7a2a', '#ffd23f'] }],
      ['collines', { v: 0.25, y: 140, h: 16, col: '#2a1a20' }]], {}),
    /* ---- 🐠 les fonds marins ---- */
    fondsMarins: A(['#0e6ab8', '#1a8ad0', '#3ab8e8'], [['rayons', { v: 0.1 }], ['poissons', { v: 0.2, y: 20, h: 70, cols: ['#ffd23f', '#ff8a3c', '#ff6b8b', '#ffffff'] }],
      ['monuments', { v: 0.2, y: 146, h: 46, pas: 430, liste: ['epave'] }], ['algues', { v: 0.35, h: 40, cols: ['#2fae5a', '#3ac87a', '#1f8a4a'] }],
      ['coraux', { v: 0.5, h: 26, cols: ['#ff6b8b', '#ff9a3c', '#c77dff', '#ffd23f'] }], ['bulles', { v: 0.4 }]], {}),
    abysses: A(['#04163a', '#0a2a5a', '#0e3e70'], [['lucioles', { v: 0.2, y: 10, h: 120, cols: ['#5ad8ff', '#c77dff', '#7dffd8'] }], ['meduses', { v: 0.3, y: 20, h: 70, cols: ['#ff9ad5', '#c8a0ff', '#8af0ff'] }],
      ['algues', { v: 0.4, h: 46, cols: ['#1a5a5a', '#1a4a6a'] }], ['bulles', { v: 0.45 }]], {}),
    /* ---- ⛺ le camping ---- */
    camping: A(['#4fbaff', '#a8e2ff', '#fff3cf'], [['montagnes', { v: 0.04, y: 104, h: 40, col: '#a8c0e0', col2: '#ffffff' }], ['sapins', { v: 0.15, y: 124, h: 40, col: '#4a9a6a' }],
      ['bandeau', { y: 124, h: 8, col: '#5aa8e8', col2: '#bfe6ff' }], ['sapins', { v: 0.3, y: 146, h: 46, col: '#2f8a5a', pas: 60 }], ['monuments', { v: 0.42, y: 148, h: 30, pas: 120, liste: ['tente', 'tente', 'feuCamp'] }]], SOLEIL),
    campingNuit: A(['#0e1a48', '#24307a', '#4a4a9a'], [['sapins', { v: 0.15, y: 126, h: 40, col: '#1a3a3a' }], ['lucioles', { v: 0.3, y: 50, h: 80, cols: ['#ffe066', '#c8ff7a'] }],
      ['monuments', { v: 0.42, y: 148, h: 30, pas: 130, nuit: true, liste: ['tente', 'feuCamp', 'tente'] }]], { astre: 'lune', etoiles: true }),

    /* ---- 🗼 Paris ---- */
    parisEiffel: A(['#4fb4ff', '#a8dcff', '#ffeed8'], [['immeubles', { v: 0.06, y: 136, h: 36, cols: ['#efe2c8', '#e6d6b8', '#f2e8d4'], pas: 24 }], ['monuments', { v: 0.1, y: 142, h: 128, pas: 420, liste: ['eiffel'] }],
      ['arbres', { v: 0.35, y: 140, h: 9, col: '#62c65a', pas: 40 }]], SOLEIL),
    parisSeine: A(['#5ab8ff', '#b0e0ff', '#fff2dc'], [['monuments', { v: 0.12, y: 128, h: 62, pas: 300, liste: ['notreDame', 'arc'] }], ['vagues', { v: 0.2, y: 128, col: '#4a8ac0' }],
      ['arbres', { v: 0.38, y: 144, h: 8, col: '#5cbf5a', pas: 56 }]], SOLEIL),
    parisLouvre: A(['#4fb4ff', '#a8dcff', '#fff0dc'], [['monuments', { v: 0.12, y: 140, h: 46, pas: 420, liste: ['louvre'] }], ['arbres', { v: 0.38, y: 144, h: 8, col: '#5cbf5a', pas: 70 }]], SOLEIL),
    parisMontmartre: A(['#5ab8ff', '#b8e4ff', '#fff3dc'], [['monuments', { v: 0.06, y: 108, h: 50, pas: 420, liste: ['sacreCoeur'] }], ['collines', { v: 0.14, y: 120, h: 18, col: '#8ad87a' }],
      ['maisons', { v: 0.28, y: 140, cols: ['#f2e6d0', '#e8d8b8', '#f6eee0'], toit: '#8a94a4' }]], SOLEIL),
    parisNuit: A(['#0e1a48', '#2a3a8a', '#6a5a9a'], [['immeubles', { v: 0.06, y: 136, h: 36, cols: ['#3a3a6a', '#4a4a7a'], nuit: true, col2: '#ffd76a' }], ['monuments', { v: 0.1, y: 142, h: 128, pas: 420, liste: ['eiffel'], nuit: true, col: '#c8904a' }]], { astre: 'lune', etoiles: true }),
    /* ---- 🔔 Lille ---- */
    lilleGrandPlace: A(['#5ab0f0', '#b0dcf8', '#fff2dc'], [['monuments', { v: 0.1, y: 140, h: 80, pas: 150, liste: ['flamandes', 'vieilleBourse', 'flamandes', 'deesse'] }]], SOLEIL),
    lilleBeffroi: A(['#4aa8f0', '#a8d8f8', '#fff0dc'], [['monuments', { v: 0.06, y: 140, h: 124, pas: 400, liste: ['beffroi'] }], ['monuments', { v: 0.22, y: 148, h: 56, pas: 140, liste: ['flamandes'], dec: 2 }]], SOLEIL),
    lilleOpera: A(['#5ab8ff', '#b8e4ff', '#fff3dc'], [['monuments', { v: 0.12, y: 142, h: 76, pas: 260, liste: ['opera', 'flamandes'] }], ['arbres', { v: 0.38, y: 144, h: 8, col: '#5cbf5a', pas: 80 }]], SOLEIL),
    lilleBraderie: A(['#5ab8ff', '#b8e4ff', '#fff3dc'], [['monuments', { v: 0.12, y: 140, h: 64, pas: 120, liste: ['flamandes'], dec: 1 }], ['guirlandes', { v: 0.3, y: 8 }],
      ['monuments', { v: 0.4, y: 148, h: 30, pas: 64, liste: ['etal'] }]], SOLEIL),
    lilleCitadelle: A(['#4fb4ff', '#a8dcff', '#fff3dc'], [['monuments', { v: 0.08, y: 130, h: 40, pas: 380, liste: ['rempart'] }], ['monuments', { v: 0.14, y: 136, h: 100, pas: 430, liste: ['grandeRoue'] }],
      ['arbres', { v: 0.3, y: 140, h: 11, col: '#4fae4a', pas: 36 }]], SOLEIL),
    /* ---- 🗽 New York ---- */
    nyLiberte: A(['#4aa8f0', '#a8d8f8', '#fff0dc'], [['immeubles', { v: 0.03, y: 118, h: 46, cols: ['#a8b8cc', '#b8c4d4'], pas: 20 }], ['vagues', { v: 0.08, y: 120, col: '#3a7ac0' }],
      ['monuments', { v: 0.1, y: 122, h: 84, pas: 420, liste: ['liberte'] }]], SOLEIL),
    nyGratteCiel: A(['#5ab0f0', '#b0dcf8', '#fff2dc'], [['monuments', { v: 0.08, y: 140, h: 124, pas: 46, liste: ['gratteCiel'], varie: true }], ['immeubles', { v: 0.22, y: 142, h: 56, cols: ['#c8b8a8', '#b8a898', '#d8c8b8'], pas: 22 }],
      ['voitures', { v: 0.4, y: 148, cols: ['#ffd23f', '#ffd23f', '#e8423f', '#5aa9ff'] }]], SOLEIL),
    nyPont: A(['#5ab8ff', '#b8e4ff', '#ffeed8'], [['immeubles', { v: 0.03, y: 120, h: 50, cols: ['#a8b8cc', '#b8c4d4'], pas: 18 }], ['vagues', { v: 0.08, y: 122, col: '#3a7ac0' }],
      ['monuments', { v: 0.14, y: 130, h: 70, pas: 440, liste: ['brooklyn'] }]], SOLEIL),
    nyParc: A(['#4fb4ff', '#a8dcff', '#fff3dc'], [['monuments', { v: 0.05, y: 120, h: 100, pas: 36, liste: ['gratteCiel'], varie: true }], ['collines', { v: 0.15, y: 126, h: 16, col: '#7ad06a' }],
      ['arbres', { v: 0.3, y: 140, h: 12, col: '#4fae4a', pas: 26 }]], SOLEIL),
    nyNuit: A(['#0a0e30', '#1e2a6a', '#5a3a8a'], [['monuments', { v: 0.08, y: 140, h: 124, pas: 46, liste: ['gratteCiel'], varie: true, nuit: true, cols: ['#2a3050', '#3a3060', '#2a3a5a'] }],
      ['enseignes', { v: 0.25, y: 100, cols: ['#ff5ab4', '#5ad8ff', '#ffe066', '#7dff6a'] }], ['voitures', { v: 0.4, y: 148 }]], { etoiles: true }),
    /* ---- 🗻 Tokyo ---- */
    tokyoFuji: A(['#7ac0f8', '#c8e4fa', '#fff0f0'], [['monuments', { v: 0.03, y: 128, h: 80, pas: 420, liste: ['fuji'] }], ['collines', { v: 0.14, y: 130, h: 14, col: '#9ad88a' }],
      ['arbres', { v: 0.3, y: 140, h: 11, col: '#ffb3d1', col2: '#ffffff', tronc: '#6a4a3a', pas: 40 }], ['petales', {}]], SOLEIL),
    tokyoTour: A(['#5ab8ff', '#b8e4ff', '#fff0f0'], [['monuments', { v: 0.08, y: 140, h: 120, pas: 420, liste: ['tourTokyo'] }], ['immeubles', { v: 0.2, y: 142, h: 56, cols: ['#e8e0f0', '#d8d8e8', '#f0e8e0'], pas: 22 }]], SOLEIL),
    tokyoTemple: A(['#6ab8f8', '#c0e0fa', '#fff2f0'], [['monuments', { v: 0.12, y: 142, h: 84, pas: 240, liste: ['pagode', 'torii'] }], ['arbres', { v: 0.3, y: 140, h: 11, col: '#ffb3d1', col2: '#ffffff', tronc: '#6a4a3a', pas: 46 }],
      ['monuments', { v: 0.42, y: 148, h: 26, pas: 140, liste: ['lanterne'] }], ['petales', {}]], SOLEIL),
    tokyoNeons: A(['#140a30', '#2a1650', '#5a2a7a'], [['immeubles', { v: 0.1, y: 136, h: 80, cols: ['#2a2050', '#3a2a60'], nuit: true, col2: '#ff9ad5', antenne: true }],
      ['enseignes', { v: 0.25, y: 96, cols: ['#ff5ab4', '#5ad8ff', '#ffe066', '#7dff6a', '#ff7a3c'] }], ['monuments', { v: 0.42, y: 148, h: 26, pas: 110, liste: ['lanterne'], nuit: true }]], { etoiles: true })
  });

  /* ---- 🇬🇧 Londres ---- */
  Object.assign(S, {
    londresBigBen: { ciel: ['#6aa8e0', '#b8d4ee', '#f0ece0'], nuages: '#ffffff', couches: [['immeubles', { v: 0.05, y: 136, h: 40, cols: ['#c8bca8', '#d8ccb8'], pas: 22 }],
      ['monuments', { v: 0.1, y: 140, h: 130, pas: 420, liste: ['bigBen'] }], ['monuments', { v: 0.35, y: 148, h: 30, pas: 150, liste: ['cabine', 'busRouge', 'cabine'] }]] },
    londresTamise: { ciel: ['#7ab0e0', '#c0d8ee', '#f2eee4'], nuages: '#ffffff', couches: [['immeubles', { v: 0.04, y: 122, h: 44, cols: ['#b8b8c4', '#c8c4c0'], pas: 20 }], ['vagues', { v: 0.08, y: 124, col: '#5a7a98' }],
      ['monuments', { v: 0.12, y: 126, h: 70, pas: 430, liste: ['pontLevis'] }]] },
    londresEye: { ciel: ['#6aa8e0', '#b8d4ee', '#f0ece0'], nuages: '#ffffff', couches: [['vagues', { v: 0.08, y: 130, col: '#5a7a98' }], ['monuments', { v: 0.1, y: 134, h: 110, pas: 420, liste: ['grandeRoue'] }],
      ['arbres', { v: 0.35, y: 142, h: 10, col: '#4fae4a', pas: 46 }]] },
    londresPalais: { ciel: ['#6aa8e0', '#b8d4ee', '#f0ece0'], nuages: '#ffffff', couches: [['arbres', { v: 0.06, y: 130, h: 12, col: '#6ab85a', pas: 30 }], ['monuments', { v: 0.12, y: 140, h: 60, pas: 420, liste: ['palais'] }],
      ['monuments', { v: 0.4, y: 148, h: 28, pas: 170, liste: ['cabine'] }]] },
    londresBrouillard: { ciel: ['#8a94a4', '#aab2be', '#c8ccd2'], couches: [['monuments', { v: 0.06, y: 140, h: 124, pas: 420, liste: ['bigBen'], col: '#9a9488' }], ['nuagesBas', { v: 0.15, y: 120, col: 'rgba(230,234,240,0.75)' }],
      ['monuments', { v: 0.35, y: 148, h: 30, pas: 150, liste: ['busRouge', 'cabine'], nuit: true }], ['nuagesBas', { v: 0.3, y: 146, col: 'rgba(230,234,240,0.6)' }]] }
  });
  PB.DEHORS_DOUX.londres = 'londresBigBen';
  PB.SOLS_DOUX.pavesLondres = ['#c8c4bc', '#a8a49c', '#88847c', 'paves'];
  PB.SOLS.pavesLondres = { base: '#a8a49c', haut: '#c8c4bc', motif: 'paves', cols: ['#88847c'] };

  /* le dehors (avant l'entrée) de chaque nouvelle étape */
  Object.assign(PB.DEHORS_DOUX, {
    plage: 'plage', foraine: 'foraine', montagneHiver: 'montagneHiver', volcans: 'volcans', fondsMarins: 'plageDunes', camping: 'camping',
    paris: 'parisEiffel', lille: 'lilleGrandPlace', newyork: 'nyLiberte', tokyo: 'tokyoFuji'
  });

  /* les sols : [dessus, terre haut, terre bas, motif] */
  Object.assign(PB.SOLS_DOUX, {
    plage: ['#fbe8b0', '#f4d898', '#e8c078', 'sable'], fondMarin: ['#f0dca0', '#d8c088', '#b8a070', 'sable'], rocheVolcan: ['#7a6a6a', '#5a4a4a', '#3a2e2e', 'cailloux'],
    allee: ['#e8d0a0', '#d4b888', '#b89a6a', 'cailloux'], campHerbe: ['#7ad86a', '#b8844a', '#946434', 'herbe'], pistePoudreuse: ['#ffffff', '#eef6ff', '#d0e2f4', 'neige'],
    pavesParis: ['#d8d0c4', '#c0b8a8', '#a09888', 'paves'], pavesLille: ['#c8b8a8', '#b0a090', '#8a7a6a', 'paves'], trottoirNY: ['#c8ccd2', '#9aa0aa', '#7a8088', 'bitume'], dallesTokyo: ['#e8e4ec', '#d0ccd8', '#b0acb8', 'carreaux']
  });
  /* les anciens sols (si on repasse en style pixel) */
  Object.assign(PB.SOLS, {
    plage: { base: '#f4d898', haut: '#fbe8b0', motif: 'taches', cols: ['#e8c078'] }, fondMarin: { base: '#d8c088', haut: '#f0dca0', motif: 'taches', cols: ['#b8a070'] },
    rocheVolcan: { base: '#5a4a4a', haut: '#7a6a6a', motif: 'taches', cols: ['#3a2e2e'] }, campHerbe: { base: '#b8844a', haut: '#7ad86a', motif: 'herbe', cols: ['#946434'] },
    pistePoudreuse: { base: '#eef6ff', haut: '#ffffff', motif: 'glace', cols: ['#d0e2f4'] }, pavesParis: { base: '#c0b8a8', haut: '#d8d0c4', motif: 'paves', cols: ['#a09888'] },
    pavesLille: { base: '#b0a090', haut: '#c8b8a8', motif: 'paves', cols: ['#8a7a6a'] }, trottoirNY: { base: '#9aa0aa', haut: '#c8ccd2', motif: 'carreaux', cols: ['#7a8088'] },
    dallesTokyo: { base: '#d0ccd8', haut: '#e8e4ec', motif: 'carreaux', cols: ['#b0acb8'] }
  });

  /* =========================================================
     4. LES BLOCS SUR LESQUELS ON SAUTE (formes douces) ✏️
     ========================================================= */
  const bloc = dessin => ({ dessin: (D, c, R, x, y, w, h, t) => dessin(c, x, y, w, h, t) });
  Object.assign(PB.BLOCS, {
    /* une serviette sur un rocher */
    serviette: bloc((c, x, y, w, h) => { boite(c, x, y + 3, w, h - 3, 4, '#c8b8a8'); boite(c, x - 1, y, w + 2, 5, 2, '#ff5a7a'); for (let k = 0; k < w; k += 6) boite(c, x + k, y, 3, 5, 0, '#ffffff', 0); }),
    /* une baraque à gaufres / un stand de fête */
    stand: bloc((c, x, y, w, h, t) => {
      boite(c, x, y + 4, w, h - 4, 2, '#fbf6ea');
      c.save(); c.beginPath(); c.roundRect(x - 2, y, w + 4, 6, 2); c.clip(); for (let k = 0; k < w + 4; k += 6) boite(c, x - 2 + k, y, 3, 6, 0, '#e8423f', 0); c.restore();
      c.beginPath(); c.roundRect(x - 2, y, w + 4, 6, 2); c.lineWidth = 0.7; c.strokeStyle = TRAIT; c.stroke();
      boite(c, x + 4, y + 9, w - 8, Math.min(10, h - 12), 2, '#ffd23f', 0.5);
    }),
    /* un chalet en bois */
    chalet: bloc((c, x, y, w, h) => { boite(c, x, y, w, h, 2, '#b8743a'); for (let k = y + 6; k < y + h - 2; k += 6) boite(c, x + 1, k, w - 2, 0.7, 0, 'rgba(0,0,0,0.25)', 0); boite(c, x - 2, y - 2, w + 4, 5, 2.5, '#ffffff'); }),
    /* un rocher de lave encore chaud */
    lave: bloc((c, x, y, w, h, t) => { boite(c, x, y, w, h, 5, '#5a4a4a'); for (let k = 0; k < 3; k++) boite(c, x + 4 + k * (w - 8) / 3, y + 5 + (k % 2) * 6, 4, 2, 1, Math.sin(t * 3 + k) > 0 ? '#ff7a2a' : '#ffb02a', 0); boite(c, x + 2, y + 1, w - 4, 2, 1, 'rgba(255,255,255,0.18)', 0); }),
    /* un rocher couvert de corail */
    corail: bloc((c, x, y, w, h) => { boite(c, x, y, w, h, 6, '#8a7a9a'); for (let k = 0; k < w - 4; k += 7) rond(c, x + 4 + k, y + 1, 2.6, ['#ff6b8b', '#ffd23f', '#c77dff'][k % 3], 0.5); }),
    /* une glacière de camping */
    glaciere: bloc((c, x, y, w, h) => { boite(c, x, y + 2, w, h - 2, 3, '#3a9ad8'); boite(c, x - 1, y, w + 2, 6, 2, '#ffffff'); boite(c, x + w / 2 - 5, y - 2, 10, 3, 1.5, '#e8423f', 0.5); }),
    /* un kiosque à journaux / une grosse malle de voyage */
    kiosque: bloc((c, x, y, w, h) => { boite(c, x, y + 3, w, h - 3, 2, '#2f6a4a'); boite(c, x - 2, y, w + 4, 5, 2.5, '#3f8a5a'); for (let k = 0; k < 3; k++) boite(c, x + 3 + k * (w - 6) / 3, y + 9, (w - 6) / 3 - 2, 8, 1, ['#ffffff', '#ffd23f', '#ff9ad5'][k], 0.4); }),
    /* un taxi jaune (New York) */
    taxi: bloc((c, x, y, w, h) => {
      boite(c, x, y + 6, w, Math.min(h - 6, 12), 3, '#ffd23f'); boite(c, x + w * 0.18, y, w * 0.64, 8, 3, '#ffd23f');
      boite(c, x + w * 0.24, y + 1.5, w * 0.24, 5, 1.2, '#bfe6ff', 0.4); boite(c, x + w * 0.52, y + 1.5, w * 0.24, 5, 1.2, '#bfe6ff', 0.4);
      for (let k = 0; k < w - 4; k += 6) boite(c, x + 2 + k, y + 12, 3, 2, 0, (k / 6) % 2 ? '#2a2a3a' : '#ffffff', 0);
      if (h > 20) boite(c, x + 3, y + 18, w - 6, h - 18, 2, '#8a8a94');
      rond(c, x + w * 0.22, y + Math.min(h, 18), 3.2, '#2a2a3a'); rond(c, x + w * 0.78, y + Math.min(h, 18), 3.2, '#2a2a3a');
    }),
    /* un distributeur de boissons (Tokyo) */
    distributeur: bloc((c, x, y, w, h, t) => { boite(c, x, y, w, h, 2, '#e8423f'); boite(c, x + 3, y + 3, w - 6, 12, 1.5, '#f2f8ff', 0.5); for (let k = 0; k < 4; k++) boite(c, x + 5 + k * (w - 10) / 4, y + 6, 3, 6, 1, ['#5aa9ff', '#ffd23f', '#7bd389', '#ff9a3c'][k], 0); rond(c, x + w - 5, y + 20, 1.2, Math.sin(t * 4) > 0 ? '#7bd389' : '#2a7a3a', 0); }),
    /* une baraque à frites / un banc parisien */
    banc: bloc((c, x, y, w, h) => { boite(c, x, y, w, 4, 2, '#3f7a4a'); boite(c, x, y - 6, w, 3, 1.5, '#3f7a4a'); boite(c, x + 3, y + 4, 3, h - 4, 1, '#2a2a3a'); boite(c, x + w - 6, y + 4, 3, h - 4, 1, '#2a2a3a'); })
  });

  /* =========================================================
     5. OUTILS POUR LES PIÈGES, LES BOSS ET LES FINS D'ÉTAPE
     ========================================================= */
  /* une grande pancarte de fin d'étape */
  PB.pancarteFin = function (D, x, sol, texte, col, t) {
    const c = D.c;
    boite(c, x - 2, sol - 60, 4, 60, 1, '#8a5a2e');
    boite(c, x - 44, sol - 74, 88, 24, 5, col); boite(c, x - 40, sol - 71, 80, 18, 4, 'rgba(255,255,255,0.25)', 0);
    D.texte(texte, x, sol - 62, 7, '#ffffff');
    for (let k = 0; k < 5; k++) { const a = t * 2 + k * 1.26; PB.sprites.etoile(c, x + Math.cos(a) * 56, sol - 62 + Math.sin(a) * 18, '#ffe066'); }
  };
})();

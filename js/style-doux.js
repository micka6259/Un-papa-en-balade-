/* =========================================================
   STYLE DOUX : un rendu « dessin animé » lisse et lumineux
   (collines, contours, lumière douce) au lieu des pixels.

   ✏️ Tout le jeu en style doux : PB.STYLE_DOUX = { tout: true };
   ✏️ Seulement certaines étapes : PB.STYLE_DOUX = { denain: true, noel: true };
   ✏️ Retour au style pixel partout : PB.STYLE_DOUX = {};
   (L'ancienne version complète est gardée dans papa-en-balade-classique/.)

   Ce fichier ne modifie pas les autres : il « enveloppe »
   les fonctions de dessin et ne change rien quand le style
   doux n'est pas actif.
   ========================================================= */
window.PB = window.PB || {};

PB.STYLE_DOUX = { tout: true };
PB.doux = { on: false, K: 1 };

(function () {
  const J = PB.jeu, D = PB.decors, S = PB.sprites;
  const TRAIT = '#2a1e30';              /* ✏️ couleur des contours */
  const EP = 0.8;                       /* ✏️ épaisseur des contours (en pixels du jeu) */

  /* ---------- petits outils de dessin ---------- */
  function forme(c, trace, couleur, ep) {
    c.beginPath(); trace(c);
    c.fillStyle = couleur; c.fill();
    if (ep !== 0) { c.lineWidth = ep || EP; c.strokeStyle = TRAIT; c.lineJoin = 'round'; c.stroke(); }
  }
  const ovale = (c, x, y, rx, ry, col, ep) => forme(c, k => k.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, Math.PI * 2), col, ep);
  const rond = (c, x, y, r, col, ep) => ovale(c, x, y, r, r, col, ep);
  const boite = (c, x, y, w, h, r, col, ep) => forme(c, k => k.roundRect(x, y, Math.max(0.1, w), Math.max(0.1, h), r), col, ep);
  function membre(c, x1, y1, x2, y2, larg, col) {      /* bras ou jambe : un trait arrondi avec contour */
    c.lineCap = 'round';
    c.strokeStyle = TRAIT; c.lineWidth = larg + EP * 2;
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    c.strokeStyle = col; c.lineWidth = larg;
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  }
  function brillance(c, x, y, rx, ry) {                 /* petit reflet blanc */
    c.fillStyle = 'rgba(255,255,255,0.55)';
    c.beginPath(); c.ellipse(x, y, rx, ry, -0.5, 0, Math.PI * 2); c.fill();
  }
  const ombreSol = (c, x, sol, l) => { c.fillStyle = 'rgba(30,60,20,0.25)'; c.beginPath(); c.ellipse(x, sol, l, l * 0.22 + 0.8, 0, 0, Math.PI * 2); c.fill(); };
  const hasard = (n) => { const s = Math.sin(n * 127.1) * 43758.5; return s - Math.floor(s); };   /* toujours le même "hasard" */

  /* ---------- 1. Image plus fine : on dessine 2 à 4 fois plus de pixels ---------- */
  const dessinerAvant = J.dessiner;
  J.dessiner = function () {
    const P = this.partie;
    const on = !!PB.STYLE_DOUX.tout || !!(P && PB.STYLE_DOUX[P.etape]);
    const echelle = (parseFloat(this.canvas.style.width) || this.W) / this.W * (window.devicePixelRatio || 1);
    const K = on ? Math.max(2, Math.min(4, Math.round(echelle))) : 1;   /* ✏️ 4 = le plus fin */
    if (this.canvas.width !== this.W * K || this.canvas.height !== this.H * K) {
      this.canvas.width = this.W * K; this.canvas.height = this.H * K;
    }
    this.ctx.setTransform(K, 0, 0, K, 0, 0);
    PB.doux.on = on; PB.doux.K = K;
    try { dessinerAvant.call(this); }
    finally { PB.doux.on = false; this.ctx.setTransform(1, 0, 0, 1, 0, 0); }
  };

  /* ---------- 2. Les petits rectangles deviennent arrondis (décors des manèges…) ---------- */
  for (const o of [D, S]) {
    const R0 = o.R;
    o.R = function (x, y, w, h, col) {
      if (!PB.doux.on) return R0.call(this, x, y, w, h, col);
      const c = this.c; c.fillStyle = col;
      const r = Math.min(Math.abs(w), Math.abs(h)) * 0.3;
      if (r < 0.5 || w <= 0 || h <= 0) { c.fillRect(x, y, w, h); return; }
      c.beginPath(); c.roundRect(x, y, w, h, Math.min(r, 2)); c.fill();
    };
  }

  /* ---------- 3. Le décor : chaque zone reçoit son ambiance douce (voir scenes-doux.js) ---------- */
  const niveauAvant = D.niveau;
  D.niveau = function (c, camX, W, H, t, niv, prog) {
    if (!PB.doux.on || !PB.dessinerScene) return niveauAvant.apply(this, arguments);
    this.c = c;
    const SOL = PB.CONFIG.SOL, P = J.partie, etape = P ? P.etape : '';
    const ENTREE = 700;
    const solDehors = (niv.zones[1] && niv.zones[1].sol) || 'bitume';
    for (const z of niv.zones) {
      const de = z.id === 'dehors' ? -99999 : z.de, a2 = z.id === 'dehors' ? ENTREE : z.a;
      const a = Math.max(0, de - camX), b = Math.min(W, a2 - camX);
      if (b <= a) continue;
      const X = { c, W, H, SOL, camX, t, a, b };
      PB.dessinerScene(c, PB.sceneDeZone(etape, z), X, z.fond);
      PB.dessinerSol(c, z.id === 'dehors' ? (niv.solDehors === 'paves' ? 'paves' : solDehors) : z.sol, X);
      const pf = z.plafond === undefined ? niv.plafond : z.plafond;
      if (pf && z.id !== 'dehors') this.plafond(pf, a, b, camX, t);
    }
    /* petit fondu entre deux ambiances */
    for (const z of niv.zones) {
      const x = z.de - camX;
      if (z.id === 'dehors' || x < -20 || x > W + 20) continue;
      const g = c.createLinearGradient(x - 14, 0, x + 14, 0);
      g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g; c.fillRect(x - 14, 0, 28, SOL);
    }
    /* la façade d'entrée puis les décors de l'étape */
    if (camX < ENTREE + 200 && niv.facade && this[niv.facade]) this[niv.facade](360 - camX, SOL, t);
    for (const d of niv.decors || []) {
      const x = d.x - camX;
      if (x < -160 || x > W + 160 || !this[d.type]) continue;
      this[d.type](x, SOL, t);
    }
    /* ce que fetes.js et sports.js ajoutent par-dessus le décor : ravins (vols), drapeaux des pistes,
       œufs géants et cachés, panneaux des épreuves */
    if (!P || P.niv !== niv) return;
    const vu = (x, w) => x - camX < W + 40 && x + (w || 0) - camX > -40;
    for (const v of P.vols || []) if (vu(v.x, v.w)) this.ravin(c, v.x - camX, v.w, H, t);
    for (const g of P.glisses || []) {
      if (vu(g.x)) this.drapeauPiste(c, g.x - camX, SOL, true, t);
      if (vu(g.x + g.w)) this.drapeauPiste(c, g.x + g.w - camX, SOL, false, t);
    }
    for (const g of P.geants || []) if (vu(g.x)) this.oeufGeant(c, g.x - camX, SOL, g, t);
    (P.oeufsCaches || []).forEach((o, i) => { if (!o.pris && vu(o.x)) PB.sprites.oeufCache(c, o.x - camX, SOL - o.h, i, t); });
    for (const e of P.epreuves || []) if (e.x - camX > -60 && e.x - camX < W + 60) this.panneauEpreuve(c, e.x + 20 - camX, SOL, e, t);
  };

  /* ---------- 4. Les plateformes (manèges sur lesquels on saute) ---------- */
  const plateformeAvant = D.plateforme;
  D.plateforme = function (c, p, camX, t) {
    if (!PB.doux.on) return plateformeAvant.apply(this, arguments);
    const SOL = PB.CONFIG.SOL, x = p.x - camX, y = p.yAct !== undefined ? p.yAct : p.y, w = p.w, h = SOL - y;
    const roue = (rx, r) => { rond(c, rx, SOL - r, r, '#33343c'); rond(c, rx, SOL - r, r * 0.45, '#c9d2dc', 0.5); };
    const dessus = (col, clair) => {                       /* le dessus sur lequel on atterrit */
      boite(c, x - 1, y - 1, w + 2, 5, 2.5, col);
      c.fillStyle = clair; c.beginPath(); c.roundRect(x + 1, y, w - 2, 1.4, 1); c.fill();
    };
    ombreSol(c, x + w / 2, SOL, w * 0.6);
    switch (p.type) {
      case 'camionPousses':
        boite(c, x, y + 4, w - 12, h - 10, 3, '#5ab8e8'); boite(c, x + 4, y + 8, 14, 10, 2, '#ffe066');
        boite(c, x + w - 14, y - 6, 14, h + 1, 3, '#ffd23f'); boite(c, x + w - 11, y - 3, 8, 7, 2, '#d8f3ff');
        rond(c, x + w - 6, y - 8, 2.2, '#2f6fd8'); dessus('#ff8c1a', '#ffc27a');
        roue(x + 9, 5); roue(x + w - 8, 5); break;
      case 'canardManege':
        boite(c, x - 2, SOL - 6, w + 4, 6, 3, '#2f8fd8');
        ovale(c, x + w / 2 - 3, y + 10, w / 2, (h - 10) / 2, '#ffd23f');
        rond(c, x + w - 5, y + 1, 5, '#ffd23f'); ovale(c, x + w + 1, y + 2.5, 3, 1.6, '#ff8c1a');
        rond(c, x + w - 4, y - 0.5, 1, '#1d1f26', 0); brillance(c, x + 6, y + 6, 4, 1.5);
        dessus('#ffcf2a', '#fff2a0'); break;
      case 'tasse': {
        const col = ['#d23cc0', '#ff8c1a', '#1fa8a0'][(p.x / 10 | 0) % 3];
        ovale(c, x + w / 2, SOL - 2.5, w / 2 + 5, 2.5, '#ffffff');
        forme(c, k => { k.moveTo(x, y); k.lineTo(x + w, y); k.quadraticCurveTo(x + w, SOL - 6, x + w / 2 + 6, SOL - 5); k.lineTo(x + w / 2 - 6, SOL - 5); k.quadraticCurveTo(x, SOL - 6, x, y); }, col);
        c.lineWidth = 3 + EP * 2; c.strokeStyle = TRAIT; c.beginPath(); c.arc(x + w, y + 9, 5, -1.3, 1.3); c.stroke();
        c.lineWidth = 3; c.strokeStyle = col; c.stroke();
        c.fillStyle = '#ffe066'; for (let k = 6; k < w - 3; k += 7) { c.beginPath(); c.arc(x + k, y + 9, 1.4, 0, Math.PI * 2); c.fill(); }
        brillance(c, x + 5, y + 6, 1.5, 4); dessus(col, 'rgba(255,255,255,0.6)'); break;
      }
      case 'tracteur':
        boite(c, x + 2, SOL - 22, w - 4, 10, 3, '#3fbf5a'); boite(c, x + w - 18, SOL - 30, 16, 10, 3, '#3fbf5a');
        boite(c, x + w - 14, SOL - 37, 3, 8, 1, '#9aa3ad');
        boite(c, x + 3, y + 3, 3, SOL - y - 24, 1, '#2fae5a'); boite(c, x + w - 7, y + 3, 3, SOL - y - 24, 1, '#2fae5a');
        rond(c, x + w - 2, SOL - 25, 1.5, '#ff5a3a', 0.5);
        roue(x + 12, 10); roue(x + w - 10, 6); dessus('#2fae5a', '#8ae69a'); break;
      case 'foin':
        boite(c, x, y, w, h, 4, '#f0cf62');
        c.strokeStyle = 'rgba(170,120,40,0.45)'; c.lineWidth = 0.6;
        for (let k = y + 4; k < SOL - 2; k += 4) { c.beginPath(); c.moveTo(x + 2, k); c.quadraticCurveTo(x + w / 2, k + 1.5, x + w - 2, k); c.stroke(); }
        boite(c, x + 6, y, 2.5, h, 1, '#a8742c', 0.5); boite(c, x + w - 8.5, y, 2.5, h, 1, '#a8742c', 0.5);
        brillance(c, x + 4, y + 3, 3, 1); break;
      case 'tableBois':
        boite(c, x - 4, SOL - 10, w + 8, 3.5, 1.5, '#e8c06a');
        boite(c, x + 6, y + 4, 4, h - 4, 1.5, '#cf9e44'); boite(c, x + w - 10, y + 4, 4, h - 4, 1.5, '#cf9e44');
        dessus('#f0c86e', '#fff0bf'); break;
      case 'tonneau':
        boite(c, x, y, w, h, 5, '#b8743a');
        for (const k of [0.25, 0.75]) boite(c, x - 0.5, y + h * k - 1.2, w + 1, 2.4, 1, '#5b5f68', 0.5);
        brillance(c, x + 4, y + h * 0.45, 1.3, 4); break;
      case 'cabaneBateau':
        boite(c, x, y + 2, w, h - 2, 3, '#7a4c24');
        for (let k = y + 7; k < SOL - 2; k += 6) { c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(x + 1, k, w - 2, 0.8); }
        rond(c, x + w / 2, y + 12, 4, '#8fd0f5'); dessus('#e8423f', '#ff9a8a'); break;
      case 'conteneur':
        boite(c, x, y, w, h, 3, '#3a7fd5');
        c.fillStyle = 'rgba(0,0,0,0.18)'; for (let k = 5; k < w - 2; k += 6) c.fillRect(x + k, y + 5, 1.5, h - 7);
        boite(c, x + 6, y + 8, w - 12, 8, 2, '#d8f3ff'); dessus('#ffd23f', '#fff2a0'); break;
      case 'wagonMine':
        boite(c, x - 10, SOL - 3, w + 20, 3, 1, '#8a4a22');
        boite(c, x, y + 1, w, h - 9, 4, '#1f8a4a'); boite(c, x + 4, y + 6, w - 8, 2, 1, '#ffd23f', 0.5);
        dessus('#3fbf5a', '#a6f0b0'); roue(x + 8, 4); roue(x + w - 8, 4); break;
      default: plateformeAvant.apply(this, arguments);
    }
  };

  /* ---------- 5. Les personnages, en dessin lisse (mêmes couleurs) ---------- */
  const humainAvant = S.humain;
  S.humain = function (c, cx, pied, L, G, f, etat) {
    if (!PB.doux.on) return humainAvant.apply(this, arguments);
    this.c = c;
    let g = G;
    if (etat === 'baisse') g = Object.assign({}, G, { jambe: 1, corps: 5, bras: 3 });
    const cours = etat === 'cours', saut = etat === 'saut';
    const sw = cours ? [-2.6, -1, 2.6, 1][f % 4] : (saut ? 2.5 : 0);
    const y = pied - (cours && f % 2 ? 1 : 0);
    const jy = y - 2 - g.jambe, ty = jy - g.corps, demi = g.corpsL / 2;
    const ep = g.enfant ? 2.4 : 2.8;                               /* épaisseur des bras et jambes */
    if (etat !== 'saut') ombreSol(c, cx, pied, g.enfant ? 5 : 7);
    const jambe = (dx, ombre) => {
      const pied2 = y - 1.2, x1 = cx + dx * 0.3, x2 = cx + dx + (saut ? -1 : 0);
      if (g.jambe > 1) {
        membre(c, x1, jy + 1, x2, pied2, ep, ombre ? L.basOmbre : L.bas);
        if (L.court && g.jambe > 2) membre(c, (x1 + x2) / 2, (jy + pied2) / 2 + 0.6, x2, pied2, ep - 0.4, L.peau);
        if (L.chaussettes && g.jambe > 2) membre(c, x2, pied2 - 1.6, x2, pied2, ep - 0.4, L.chaussettes);
      }
      ovale(c, x2 + 1.2, y - 1, g.enfant ? 2.3 : 2.8, 1.4, L.chaussures);
    };
    const bras = (dx, ombre) => {
      const ex = cx - 0.5 + dx, ey = ty + 1 + g.bras;
      membre(c, cx - 0.5, ty + 1.6, ex, ey, ep - 0.3, ombre ? L.hautOmbre : L.haut);
      if (L.court) membre(c, (cx - 0.5 + ex) / 2, (ty + 1.6 + ey) / 2 + 0.6, ex, ey, ep - 0.6, L.peau);
      rond(c, ex, ey + 0.5, g.enfant ? 1.2 : 1.4, L.peau, 0.6);
    };
    bras(sw, true);
    jambe(-sw, true);
    /* le corps, avec un léger dégradé */
    const gc = c.createLinearGradient(0, ty, 0, ty + g.corps);
    gc.addColorStop(0, L.haut); gc.addColorStop(1, L.hautOmbre || L.haut);
    boite(c, cx - demi, ty, g.corpsL, g.corps + 0.8, Math.min(3, g.corps / 2), gc);
    c.save(); c.beginPath(); c.roundRect(cx - demi, ty, g.corpsL, g.corps + 0.8, Math.min(3, g.corps / 2)); c.clip();
    if (L.motif === 'lens' && L.bande) { c.fillStyle = L.bande; c.fillRect(cx - 1, ty, 2.4, g.corps + 1); }
    if (L.motif === 'veste') { c.fillStyle = 'rgba(255,255,255,0.85)'; c.fillRect(cx + 0.6, ty, 0.8, g.corps + 1); }
    if (L.motif === 'doudoune') { c.fillStyle = 'rgba(255,255,255,0.12)'; for (let k = 2; k < g.corps; k += 2.2) c.fillRect(cx - demi, ty + k, g.corpsL, 0.8); }
    if (L.motif === 'foot' || L.motif === 'sport') { c.fillStyle = '#ffffff'; c.fillRect(cx - demi, ty + g.corps * 0.4, g.corpsL, 1); }
    if (L.motif === 'palmier') { c.fillStyle = '#2e9e4f'; c.beginPath(); c.arc(cx + 0.5, ty + 2.2, 1.6, 0, Math.PI * 2); c.fill(); }
    if (L.motif === 'pull') { c.fillStyle = '#ffffff'; c.fillRect(cx - demi, ty + 3, g.corpsL, 1); }
    brillance(c, cx - demi + 2, ty + 2, 1, 1.6);
    c.restore();
    if (L.echarpe) { boite(c, cx - demi, ty - 0.5, g.corpsL, 2.2, 1, '#e8232b', 0.5); boite(c, cx + demi - 3, ty + 1, 2, 6, 1, '#ffd23f', 0.5); }
    if (L.robe && g.jambe > 2) forme(c, k => { k.moveTo(cx - demi, jy - 1); k.lineTo(cx + demi, jy - 1); k.lineTo(cx + demi + 1.5, jy + g.jambe * 0.7); k.lineTo(cx - demi - 1.5, jy + g.jambe * 0.7); k.closePath(); }, L.haut);
    jambe(sw, false);
    bras(-sw, false);
    /* la tête : ronde, un peu plus grosse, avec de grands yeux */
    const r = g.teteL * (g.enfant ? 0.68 : 0.62);
    const hx = cx + 0.6, hy = ty - r + 0.6;
    if (L.long) boite(c, hx - r - 0.5, hy - r * 0.4, r * 1.1, r * 2.1, r * 0.5, L.cheveux);
    if (L.queue) ovale(c, hx - r - 1.5, hy + 0.5, 2, 3, L.cheveux);
    if (L.chignon) rond(c, hx - r * 0.6, hy - r * 0.9, 2.2, L.cheveux);
    rond(c, hx, hy, r, L.peau);
    /* cheveux : une calotte sur le haut et l'arrière de la tête */
    if (L.chauve) forme(c, k => { k.arc(hx, hy, r, Math.PI * 0.8, Math.PI * 1.15); k.closePath(); }, L.cheveux, 0.5);
    else forme(c, k => { k.arc(hx, hy, r + 0.3, Math.PI * 0.82, Math.PI * 1.82); k.quadraticCurveTo(hx + r * 0.05, hy - r * 0.55, hx - r * 0.6, hy + r * 0.15); k.closePath(); }, L.cheveux, 0.6);
    if (L.boucles) for (let k = 0; k < 4; k++) rond(c, hx - r * 0.8 + k * r * 0.5, hy - r * 0.85, 1.4, L.cheveux, 0.4);
    if (L.bandeau) { c.strokeStyle = L.bandeau; c.lineWidth = 1.1; c.beginPath(); c.arc(hx, hy, r - 0.4, Math.PI * 1.05, Math.PI * 1.85); c.stroke(); }
    if (L.barbe) forme(c, k => { k.arc(hx, hy, r + 0.2, Math.PI * 0.05, Math.PI * 0.75); k.quadraticCurveTo(hx, hy + r * 0.35, hx + r, hy + r * 0.05); }, L.barbe, 0.5);
    /* l'œil (il regarde à droite) */
    const ox = hx + r * 0.42, oy = hy - r * 0.08;
    ovale(c, ox, oy, r * 0.22, r * 0.3, '#ffffff', 0.4);
    rond(c, ox + r * 0.06, oy + r * 0.04, r * 0.14, '#1a1020', 0);
    rond(c, ox + r * 0.1, oy - r * 0.06, r * 0.05, '#ffffff', 0);
    if (!L.barbe) { c.fillStyle = 'rgba(255,110,120,0.35)'; c.beginPath(); c.arc(hx + r * 0.25, hy + r * 0.42, r * 0.2, 0, Math.PI * 2); c.fill(); }
    if (L.lunettes) { c.strokeStyle = '#3a2440'; c.lineWidth = 0.6; c.beginPath(); c.arc(ox, oy, r * 0.32, 0, Math.PI * 2); c.stroke(); }
    if (L.moustache) ovale(c, hx + r * 0.55, hy + r * 0.45, r * 0.3, r * 0.1, L.moustache, 0);
    /* sourire */
    c.strokeStyle = L.barbe ? '#f2e6dc' : '#6e3b2a'; c.lineWidth = 0.6; c.lineCap = 'round';
    c.beginPath(); c.arc(hx + r * 0.5, hy + r * 0.38, r * 0.2, 0.2, Math.PI * 0.8); c.stroke();
    if (this.chapeau) this.dessinChapeau(this.R.bind(this), Math.round(hx - r), Math.round(hy - r), Math.round(r * 2), this.chapeau);
  };

  /* Papa qui porte Fiston sur le dos */
  const duoAvant = S.duo;
  S.duo = function (c, cx, pied, f, etat, tenue) {
    if (!PB.doux.on) return duoAvant.apply(this, arguments);
    const F = PB.LOOKS.fiston[tenue || 'hiver'];
    const bal = etat === 'cours' ? (f % 2) * 0.8 : 0;
    const ty = pied - (etat === 'cours' && f % 2 ? 1 : 0) - 24 + bal;
    boite(c, cx - 10, ty - 4, 7.5, 9, 3, F.haut);                       /* corps de Fiston derrière */
    membre(c, cx - 8, ty + 4, cx - 10, ty + 8, 2.2, F.court ? F.peau : F.bas);
    ovale(c, cx - 9.5, ty + 9, 2, 1.2, F.chaussures);
    this.humain(c, cx, pied, PB.LOOKS.papa, PB.GEO.adulte, f, etat);
    this.c = c;
    membre(c, cx - 5, ty + 1.5, cx + 4, ty + 2, 2, F.haut);               /* ses bras autour du cou de Papa */
    rond(c, cx + 4.5, ty + 2, 1.2, F.peau, 0.5);
    const r = 4.6, hx = cx - 6, hy = ty - 8;
    rond(c, hx, hy, r, F.peau);
    forme(c, k => { k.arc(hx, hy, r + 0.3, Math.PI * 0.82, Math.PI * 1.82); k.quadraticCurveTo(hx + r * 0.05, hy - r * 0.55, hx - r * 0.6, hy + r * 0.15); k.closePath(); }, F.cheveux, 0.6);
    ovale(c, hx + r * 0.42, hy - 0.3, 1, 1.4, '#ffffff', 0.4); rond(c, hx + r * 0.48, hy - 0.1, 0.65, '#1a1020', 0);
    c.strokeStyle = '#6e3b2a'; c.lineWidth = 0.6; c.beginPath(); c.arc(hx + r * 0.5, hy + r * 0.4, 1, 0.2, Math.PI * 0.8); c.stroke();
  };

  /* ---------- 6. Les doudous à ramasser ---------- */
  const doudouAvant = S.doudou;
  S.doudou = function (c, x, y, dore, t) {
    if (!PB.doux.on) return doudouAvant.apply(this, arguments);
    y = y + Math.sin(t * 4 + x * 0.1) * 1.5;
    const col = dore ? '#ffcf3a' : '#c88a4a', clair = dore ? '#fff3b8' : '#f0c89a';
    const halo = c.createRadialGradient(x, y, 1, x, y, dore ? 16 : 10);
    halo.addColorStop(0, dore ? 'rgba(255,240,150,0.8)' : 'rgba(255,255,255,0.55)'); halo.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = halo; c.beginPath(); c.arc(x, y, dore ? 16 : 10, 0, Math.PI * 2); c.fill();
    rond(c, x - 3.4, y - 6, 1.8, col, 0.5); rond(c, x + 3.4, y - 6, 1.8, col, 0.5);
    ovale(c, x, y + 2.5, 3.6, 3.2, col, 0.6);
    rond(c, x, y - 2.5, 4, col, 0.6);
    ovale(c, x, y - 1.3, 1.8, 1.3, clair, 0);
    rond(c, x - 1.4, y - 3.3, 0.6, '#1a1010', 0); rond(c, x + 1.4, y - 3.3, 0.6, '#1a1010', 0);
    rond(c, x, y - 1.8, 0.55, '#3a2010', 0);
    brillance(c, x - 2, y - 4.5, 1.1, 0.6);
    if (dore) {
      const e = 1 + Math.sin(t * 6) * 0.4;
      c.fillStyle = '#ffffff'; c.beginPath();
      c.moveTo(x + 6, y - 11 - 2.5 * e); c.lineTo(x + 6.6, y - 11); c.lineTo(x + 6 + 2.5 * e, y - 10.4); c.lineTo(x + 6.6, y - 9.8);
      c.lineTo(x + 6, y - 7.6 - e); c.lineTo(x + 5.4, y - 9.8); c.lineTo(x + 6 - 2.5 * e, y - 10.4); c.lineTo(x + 5.4, y - 11); c.fill();
    }
  };

  /* ---------- 7. Les pièges du parc ---------- */
  const enveloppe = (nom, doux) => {
    const avant = S[nom];
    S[nom] = function () { return PB.doux.on ? doux.apply(this, arguments) : avant.apply(this, arguments); };
  };
  enveloppe('canardPiege', function (c, x, sol, t) {                  /* canard du manège */
    const b = Math.sin(t * 8) * 0.6;
    ombreSol(c, x, sol, 8);
    ovale(c, x - 1, sol - 4, 7, 4, '#ffd23f');
    forme(c, k => { k.moveTo(x - 7, sol - 5); k.quadraticCurveTo(x - 11, sol - 8, x - 8, sol - 3); k.closePath(); }, '#ffd23f');
    rond(c, x + 4, sol - 10, 4, '#ffd23f');
    ovale(c, x + 9, sol - 9 + b, 2.6, 1.2, '#ff8c1a', 0.6);
    rond(c, x + 5.5, sol - 11, 0.9, '#1d1f26', 0); rond(c, x + 5.8, sol - 11.4, 0.3, '#ffffff', 0);
    ovale(c, x - 2, sol - 4.5, 3, 1.6, '#f0b820', 0.5);
    brillance(c, x + 2.5, sol - 12, 1, 0.6);
  });
  enveloppe('tasseSaut', function (c, x, cy, t) {                     /* tasse folle qui saute */
    const col = ['#d23cc0', '#ff8c1a', '#1fa8a0'][Math.abs(Math.floor(t)) % 3];
    c.lineWidth = 2.2 + EP * 2; c.strokeStyle = TRAIT; c.beginPath(); c.arc(x + 7, cy, 3.2, -1.4, 1.4); c.stroke();
    c.lineWidth = 2.2; c.strokeStyle = col; c.stroke();
    forme(c, k => { k.moveTo(x - 7.5, cy - 5); k.lineTo(x + 7.5, cy - 5); k.quadraticCurveTo(x + 7.5, cy + 5, x, cy + 5); k.quadraticCurveTo(x - 7.5, cy + 5, x - 7.5, cy - 5); }, col);
    ovale(c, x, cy - 5, 7.5, 1.6, '#ffffff', 0.6);
    ovale(c, x, cy + 6, 8, 1.5, '#ffffff', 0.6);
    rond(c, x - 2.5, cy - 1, 0.9, '#1d1f26', 0); rond(c, x + 2.5, cy - 1, 0.9, '#1d1f26', 0);
    c.strokeStyle = '#1d1f26'; c.lineWidth = 0.6; c.beginPath(); c.arc(x, cy + 0.8, 1.6, 0.2, Math.PI - 0.2); c.stroke();
    brillance(c, x - 5, cy - 1.5, 0.8, 2);
  });
  enveloppe('mouette', function (c, x, cy, t) {                       /* mouette qui vole bas */
    const a = Math.sin(t * 10) * 6;
    forme(c, k => { k.moveTo(x - 2, cy); k.quadraticCurveTo(x - 5, cy - 4 - a, x - 9, cy - 2 - a * 1.3); k.quadraticCurveTo(x - 3, cy - a * 0.2, x + 3, cy); k.closePath(); }, '#e6e9ee');
    ovale(c, x - 0.5, cy + 0.5, 7, 3.3, '#ffffff');
    forme(c, k => { k.moveTo(x - 6.5, cy); k.lineTo(x - 10, cy - 1.5); k.lineTo(x - 9.5, cy + 2); k.closePath(); }, '#c9ced6');
    rond(c, x + 6.5, cy - 2, 3, '#ffffff');
    forme(c, k => { k.moveTo(x + 8.6, cy - 2.4); k.lineTo(x + 12.5, cy - 1.4); k.lineTo(x + 8.8, cy - 0.6); k.closePath(); }, '#ffb000', 0.5);
    rond(c, x + 7.2, cy - 2.6, 0.7, '#1d1f26', 0);
    forme(c, k => { k.moveTo(x + 1, cy + 0.5); k.quadraticCurveTo(x - 3, cy + 1 + a * 0.4, x - 6, cy + 0.5 + a * 0.7); k.quadraticCurveTo(x - 2, cy + 3, x + 2, cy + 2); k.closePath(); }, '#d8dce3', 0.6);
  });
  const barbe = (c, x, y, s) => {                                     /* nuage de barbe à papa */
    for (const [dx, dy, r, col] of [[-4, 0, 4, '#8fd3ff'], [4, -1, 4, '#ff9ad5'], [0, -4, 5, '#b9e4ff'], [0, 1, 4.5, '#ffb7e0']]) rond(c, x + dx * s, y + dy * s, r * s, col, 0.6);
    brillance(c, x - 2 * s, y - 5 * s, 1.5 * s, 0.8 * s);
  };
  enveloppe('barbeTombe', function (c, x, bas) {
    boite(c, x - 0.8, bas - 5, 1.6, 5, 0.8, '#f6f2e6', 0.5);
    barbe(c, x, bas - 10, 1);
  });
  enveloppe('barbeSol', function (c, x, sol) {
    boite(c, x + 3, sol - 11, 1.6, 6, 0.8, '#f6f2e6', 0.5);
    barbe(c, x, sol - 3, 0.85);
  });

  /* ---------- 8. Les trous : un creux tout rond bordé d'herbe ---------- */
  const trouAvant = D.trou;
  D.trou = function (c, x, w, H, t) {
    if (!PB.doux.on) return trouAvant.apply(this, arguments);
    const SOL = PB.CONFIG.SOL;
    const g = c.createLinearGradient(0, SOL, 0, H);
    g.addColorStop(0, '#5a3418'); g.addColorStop(1, '#1e1008');
    forme(c, k => { k.moveTo(x - 2, SOL - 1); k.lineTo(x + w + 2, SOL - 1); k.lineTo(x + w - 1, H + 2); k.lineTo(x + 1, H + 2); k.closePath(); }, g);
    for (const bx of [x - 1, x + w + 1]) boite(c, bx - 3, SOL - 2.5, 6, 5, 2.5, '#4fbf45');
  };
})();

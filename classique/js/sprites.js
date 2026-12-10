/* =========================================================
   SPRITES : les personnages et objets, dessinés pixel par
   pixel avec des petits rectangles.  ✏️ couleurs modifiables
   ========================================================= */
window.PB = window.PB || {};

PB.LOOKS = {
  papa: { peau: '#6b4226', cheveux: '#141414', barbe: '#1c1410', haut: '#2f6fb0', hautOmbre: '#245a91', bas: '#2b3550', basOmbre: '#20283d', chaussures: '#f2f2f2', motif: 'veste' },
  fiston: {
    hiver: { peau: '#c68a5e', cheveux: '#3a2414', haut: '#1d1f26', hautOmbre: '#3a3d48', bas: '#1f2a4a', basOmbre: '#172038', chaussures: '#f5f5f5', motif: 'doudoune' },
    ete:   { peau: '#c68a5e', cheveux: '#3a2414', haut: '#f4f4f0', hautOmbre: '#d6d6cc', bas: '#f08a3c', basOmbre: '#c96d28', chaussures: '#f5f5f5', motif: 'palmier', court: true }
  },
  /* personnages des cartes à collectionner */
  maman: { peau: '#f1c9a5', cheveux: '#f2cf63', long: true, haut: '#e8577a', hautOmbre: '#c94465', bas: '#3b5a8c', basOmbre: '#2c4570', chaussures: '#ffffff', motif: 'collier' },
  sofia: { peau: '#b07a52', cheveux: '#2a1a10', queue: true, bandeau: '#ff4d6d', haut: '#ffd23f', hautOmbre: '#e0b520', bas: '#1d3b8f', basOmbre: '#152c6b', chaussures: '#ff4d6d', motif: 'dossard', court: true },
  gigi: { peau: '#f0c9a8', cheveux: '#bfc3c8', chauve: true, lunettes: true, moustache: '#9da2a8', haut: '#4f8a5b', hautOmbre: '#3d6e47', bas: '#c9b48a', basOmbre: '#ad9a73', chaussures: '#5a3a24', motif: 'gilet' },
  gaby: { peau: '#f3cdb0', cheveux: '#f2f2f2', boucles: true, lunettes: true, haut: '#9b6bff', hautOmbre: '#7b4fe0', bas: '#4a3a5c', basOmbre: '#3a2d4a', chaussures: '#3a2440', robe: true, motif: 'collier' },
  noel: { peau: '#8a5634', cheveux: '#e8e8e8', barbe: '#e8e8e8', haut: '#c62f3a', hautOmbre: '#9e222c', bas: '#2b3550', basOmbre: '#20283d', chaussures: '#3b2414', motif: 'pull' },
  marieange: { peau: '#8a5634', cheveux: '#c9ccd1', chignon: true, lunettes: true, haut: '#ff8c1a', hautOmbre: '#e06a00', bas: '#5a3424', basOmbre: '#45281b', chaussures: '#7a3b14', robe: true, motif: 'fleurs' },
  /* le parc */
  martial: { peau: '#f1c9a5', cheveux: '#f2d26b', haut: '#e8232b', hautOmbre: '#b81b21', bas: '#2b3550', basOmbre: '#20283d', chaussures: '#ffffff', motif: 'lens', bande: '#ffd23f', echarpe: true },
  lili: { peau: '#e8b48c', cheveux: '#3a2414', queue: true, bandeau: '#ff4d9d', haut: '#2fc4b2', hautOmbre: '#22a090', bas: '#1d1f26', basOmbre: '#14161b', chaussures: '#ff4d9d', motif: 'sport' },
  arthur: { peau: '#f3cdb0', cheveux: '#f2d26b', haut: '#ffd23f', hautOmbre: '#e0b520', bas: '#e8232b', basOmbre: '#b81b21', chaussures: '#141414', chaussettes: '#ffd23f', motif: 'lens', bande: '#e8232b', court: true },
  issa: { peau: '#8a5634', cheveux: '#141414', haut: '#e63946', hautOmbre: '#b82a35', bas: '#ffffff', basOmbre: '#dddddd', chaussures: '#141414', chaussettes: '#e63946', motif: 'foot', court: true }
};

/* Proportions : adulte = 32 pixels de haut, enfant = 20 */
PB.GEO = {
  adulte: { tete: 8, teteL: 8, corps: 11, corpsL: 10, jambe: 11, bras: 9, enfant: false },
  enfant: { tete: 7, teteL: 7, corps: 6, corpsL: 8, jambe: 5, bras: 5, enfant: true }
};

PB.sprites = {
  c: null,
  R(x, y, w, h, col) { this.c.fillStyle = col; this.c.fillRect(Math.round(x), Math.round(y), w, h); },

  /* Un personnage vu de profil (il regarde à droite).
     cx = milieu, pied = bas des pieds, f = image d'animation,
     etat = 'debout' | 'cours' | 'saut' | 'baisse' */
  humain(c, cx, pied, L, G, f, etat) {
    this.c = c;
    const R = this.R.bind(this);
    let g = G;
    if (etat === 'baisse') g = Object.assign({}, G, { jambe: 1, corps: 4, bras: 3 });
    const sw = etat === 'cours' ? [-2, -1, 2, 1][f % 4] : (etat === 'saut' ? 2 : 0);
    const y = pied - (etat === 'cours' && f % 2 ? 1 : 0);
    const jy = y - 2 - g.jambe;
    const ty = jy - g.corps;
    const hy = ty - g.tete;
    const demi = g.corpsL / 2;
    const jambe = (x, ombre) => {
      R(x, jy, 3, g.jambe, ombre ? L.basOmbre : L.bas);
      if (L.court && g.jambe > 2) R(x, jy + Math.ceil(g.jambe / 2), 3, g.jambe - Math.ceil(g.jambe / 2), L.peau);
      if (L.chaussettes && g.jambe > 2) R(x, jy + g.jambe - 2, 3, 2, L.chaussettes);
      R(x, jy + g.jambe, 4, 2, L.chaussures);
    };
    const bras = (x, ombre) => {
      R(x, ty + 1, 3, L.court ? 2 : g.bras, ombre ? L.hautOmbre : L.haut);
      if (L.court) R(x, ty + 3, 3, g.bras - 2, L.peau);
      R(x, ty + 1 + g.bras, 3, 2, L.peau);
    };
    bras(cx - 2 + sw, true);
    jambe(cx - 2 - sw, true);
    R(cx - demi, ty, g.corpsL, g.corps, L.haut);
    if (L.motif === 'veste') { R(cx + 1, ty + 2, 1, g.corps - 2, L.hautOmbre); R(cx, ty, 3, 2, '#eeeeee'); }
    if (L.motif === 'doudoune') { for (let k = 2; k < g.corps; k += 2) R(cx - demi, ty + k, g.corpsL, 1, L.hautOmbre); }
    if (L.motif === 'palmier' && g.corps > 4) {
      R(cx, ty + 2, 1, 4, '#8a5a2b'); R(cx - 2, ty + 1, 5, 1, '#2e9e4f'); R(cx - 2, ty + 2, 1, 1, '#2e9e4f'); R(cx + 2, ty + 2, 1, 1, '#2e9e4f');
    }
    if (L.motif === 'gilet') { R(cx, ty, 1, g.corps, '#e8e2d0'); R(cx - 2, ty + 3, 1, 1, '#e8e2d0'); R(cx - 2, ty + 6, 1, 1, '#e8e2d0'); }
    if (L.motif === 'pull') { R(cx - demi, ty + 3, g.corpsL, 1, '#ffffff'); R(cx - demi, ty + 6, g.corpsL, 1, '#3f8f4f'); }
    if (L.motif === 'fleurs') { R(cx - 3, ty + 3, 1, 1, '#ffe066'); R(cx + 2, ty + 6, 1, 1, '#ffffff'); R(cx - 1, ty + 8, 1, 1, '#ffe066'); }
    if (L.motif === 'collier') { R(cx - 2, ty + 1, 5, 1, '#ffe066'); R(cx, ty + 2, 1, 1, '#ffe066'); }
    if (L.motif === 'dossard' && g.corps > 4) { R(cx - 2, ty + 1, 5, 4, '#ffffff'); R(cx - 1, ty + 2, 1, 2, '#222'); R(cx + 1, ty + 2, 1, 2, '#222'); }
    if (L.motif === 'foot' && g.corps > 4) { R(cx - demi, ty, g.corpsL, 1, '#ffffff'); R(cx - 1, ty + 2, 1, 3, '#ffffff'); R(cx + 1, ty + 2, 2, 3, '#ffffff'); R(cx + 2, ty + 3, 1, 1, L.haut); }
    if (L.motif === 'lens') { R(cx - 1, ty, 3, g.corps, L.bande); R(cx - demi, ty, g.corpsL, 1, L.bande); }   /* maillot sang et or */
    if (L.motif === 'sport' && g.corps > 4) { R(cx - demi, ty + 3, g.corpsL, 1, '#ffffff'); R(cx - demi, ty + 5, g.corpsL, 1, '#ffffff'); }
    if (L.echarpe) { R(cx - demi, ty, g.corpsL, 2, '#e8232b'); R(cx - 1, ty, 2, 2, '#ffd23f'); R(cx + demi - 3, ty + 1, 2, 6, '#e8232b'); R(cx + demi - 3, ty + 3, 2, 1, '#ffd23f'); R(cx + demi - 3, ty + 6, 2, 1, '#ffd23f'); }
    jambe(cx - 1 + sw, false);
    if (L.robe && g.jambe > 2) {                       /* robe ou jupe longue */
      const rh = Math.ceil(g.jambe * 0.7);
      R(cx - demi - 1, jy, g.corpsL + 2, rh, L.haut); R(cx - demi - 1, jy + rh - 1, g.corpsL + 2, 1, L.hautOmbre);
    }
    bras(cx - 1 - sw, false);
    /* tête */
    const hx = cx - g.teteL / 2 + 1;
    if (L.long) { R(hx - 2, hy + 1, 4, g.tete + 5, L.cheveux); R(hx - 3, hy + 3, 1, g.tete + 2, L.cheveux); }
    if (L.queue) { R(hx - 4, hy, 3, 2, L.cheveux); R(hx - 5, hy + 2, 3, 4, L.cheveux); }
    if (L.chignon) R(hx - 3, hy - 2, 4, 4, L.cheveux);
    R(hx, hy, g.teteL, g.tete, L.peau);
    if (L.chauve) { R(hx - 1, hy + 1, 3, 3, L.cheveux); R(hx - 1, hy, 2, 1, L.cheveux); }
    else {
      R(hx - 1, hy - 1, g.teteL + 1, 3, L.cheveux);
      R(hx - 1, hy + 1, 3, 3, L.cheveux);
    }
    if (L.boucles) { R(hx - 2, hy - 2, g.teteL + 2, 2, L.cheveux); R(hx - 2, hy, 2, 4, L.cheveux); R(hx + 1, hy - 3, 2, 1, L.cheveux); R(hx + 4, hy - 3, 2, 1, L.cheveux); }
    if (g.enfant) { R(hx, hy - 2, g.teteL - 1, 1, L.cheveux); R(hx + g.teteL - 1, hy, 1, 1, L.cheveux); }
    R(hx + g.teteL - 3, hy + 3, 1, 2, '#120c08');
    if (L.long) R(hx + g.teteL - 1, hy, 1, 3, L.cheveux);
    if (L.bandeau) R(hx - 1, hy, g.teteL + 1, 1, L.bandeau);
    if (L.lunettes) { R(hx + g.teteL - 4, hy + 2, 4, 3, '#3a2440'); R(hx + g.teteL - 3, hy + 3, 2, 1, '#cfe8ff'); R(hx + 2, hy + 3, 2, 1, '#3a2440'); }
    if (L.moustache) R(hx + g.teteL - 4, hy + g.tete - 3, 4, 1, L.moustache);
    if (this.chapeau) this.dessinChapeau(R, hx, hy, g.teteL, this.chapeau);
    if (L.barbe) { R(hx + 1, hy + g.tete - 3, g.teteL - 1, 3, L.barbe); R(hx + 3, hy + 2, 2, 1, L.barbe); }
    else R(hx + g.teteL - 3, hy + g.tete - 2, 2, 1, '#6e3b2a');
  },

  /* Chapeau du métier (Little Cabana) */
  chapeau: null,
  dessinChapeau(R, hx, hy, l, type) {
    if (type === 'casque') { R(hx - 2, hy - 4, l + 3, 4, '#d62828'); R(hx - 3, hy - 1, l + 6, 1, '#a51d1d'); R(hx + l - 3, hy - 3, 2, 2, '#ffd23f'); }
    else if (type === 'casquette') { R(hx - 1, hy - 3, l + 1, 3, '#2f6fb0'); R(hx + l - 1, hy - 1, 4, 1, '#245a91'); }
    else if (type === 'toque') { R(hx, hy - 8, l, 6, '#ffffff'); R(hx - 1, hy - 9, l + 2, 3, '#ffffff'); R(hx - 1, hy - 2, l + 1, 2, '#e6e6e6'); }
    else if (type === 'bonnet') { R(hx - 1, hy - 3, l + 1, 3, '#ff9ad5'); R(hx + 2, hy - 5, 3, 2, '#ffffff'); }
    else if (type === 'visiere') { R(hx - 1, hy - 2, l + 1, 2, '#ff5a5a'); R(hx + l - 1, hy - 1, 4, 1, '#ff5a5a'); }
    else if (type === 'papier') { this.c.fillStyle = '#f6f2e6'; this.c.beginPath(); this.c.moveTo(hx - 2, hy - 1); this.c.lineTo(hx + l / 2, hy - 9); this.c.lineTo(hx + l + 2, hy - 1); this.c.fill(); }
    else if (type === 'paille') { R(hx - 3, hy - 1, l + 6, 1, '#e3c26b'); R(hx, hy - 4, l, 3, '#e3c26b'); R(hx, hy - 2, l, 1, '#d62828'); }
  },

  /* Objets des métiers (assez gros pour qu'on les voie bien) */
  objetMetier(c, x, y, m, t, enVol) {
    this.c = c;
    const R = this.R.bind(this);
    if (!enVol) {
      y = Math.round(y + Math.sin(t * 3) * 2);
      c.fillStyle = 'rgba(255,255,200,0.45)'; c.beginPath(); c.arc(x, y, 10 + Math.sin(t * 5), 0, Math.PI * 2); c.fill();
    }
    if (m === 'nounou') { R(x - 3, y - 4, 6, 10, '#f4f4f4'); R(x - 3, y - 1, 6, 4, '#ffffff'); R(x - 2, y - 7, 4, 3, '#ff9ad5'); R(x - 1, y - 9, 2, 2, '#f2c27a'); }
    else if (m === 'mecanicien') { R(x - 7, y - 1, 10, 3, '#9aa3ad'); R(x + 2, y - 4, 4, 3, '#9aa3ad'); R(x + 2, y + 2, 4, 3, '#9aa3ad'); R(x - 8, y - 2, 3, 5, '#d62828'); }
    else if (m === 'pompier') { R(x - 8, y, 8, 3, '#d62828'); R(x, y - 1, 6, 5, '#222'); R(x + 6, y, 3, 3, '#c98d4e'); R(x - 10, y - 2, 3, 6, '#f2c27a'); }
    else if (m === 'nageur') { c.strokeStyle = '#ff5a5a'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.stroke(); R(x - 1, y - 7, 2, 3, '#ffffff'); R(x - 1, y + 4, 2, 3, '#ffffff'); }
    else if (m === 'maitre') { c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x + 8, y); c.lineTo(x - 8, y - 5); c.lineTo(x - 3, y + 1); c.lineTo(x - 8, y + 5); c.fill(); }
    else if (m === 'cuisinier') { R(x - 1, y - 8, 2, 10, '#9aa3ad'); c.fillStyle = '#9aa3ad'; c.beginPath(); c.arc(x, y + 3, 4, 0, Math.PI); c.fill(); R(x - 4, y + 2, 8, 1, '#9aa3ad'); }
    else if (m === 'marchand') { R(x - 6, y - 1, 12, 7, '#c98d4e'); R(x - 6, y + 1, 12, 1, '#a8733a'); c.strokeStyle = '#a8733a'; c.lineWidth = 1; c.beginPath(); c.arc(x, y - 1, 5, Math.PI, 0); c.stroke(); R(x - 4, y - 3, 3, 3, '#e8423f'); R(x + 1, y - 3, 3, 3, '#7bd389'); }
    else if (m === 'boulanger') { R(x - 9, y - 1, 18, 4, '#d9a05b'); R(x - 8, y - 2, 16, 1, '#e8b877'); for (let k = -6; k < 8; k += 4) R(x + k, y - 1, 2, 1, '#f3d8a8'); }
  },

  /* Ballons "déguisés" selon le décor (le magasin) */
  ballonSkin(c, x, cy, r, t, skin) {
    this.c = c;
    if (skin === 'cookie') {
      c.fillStyle = '#c98d4e'; c.beginPath(); c.arc(x, cy, r, 0, Math.PI * 2); c.fill();
      for (let k = 0; k < 5; k++) { const a = t * 3 + k * 1.3; this.R(x + Math.cos(a) * (r - 3) - 1, cy + Math.sin(a) * (r - 3) - 1, 2, 2, '#4a2c16'); }
    } else if (skin === 'oeuf') {
      c.fillStyle = '#ff9ad5'; c.beginPath(); c.ellipse(x, cy, r - 1, r + 1, Math.sin(t * 6) * 0.3, 0, Math.PI * 2); c.fill();
      this.R(x - r + 2, cy - 1, 2 * r - 4, 2, '#5aa9ff'); this.R(x - r + 3, cy + 3, 2 * r - 6, 1, '#ffe066');
    } else if (skin === 'neige') {
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x, cy, r, 0, Math.PI * 2); c.fill();
      this.R(x + 1, cy + 1, 3, 3, '#d6e2ef');
    } else this.ballonPlage(c, x, cy, r, t);
  },

  papa(c, cx, pied, f, etat) { this.humain(c, cx, pied, PB.LOOKS.papa, PB.GEO.adulte, f, etat); },
  fiston(c, cx, pied, f, etat, tenue) { this.humain(c, cx, pied, PB.LOOKS.fiston[tenue || 'hiver'], PB.GEO.enfant, f, etat); },

  /* Papa qui porte Fiston sur le dos */
  duo(c, cx, pied, f, etat, tenue) {
    this.c = c;
    const R = this.R.bind(this);
    const F = PB.LOOKS.fiston[tenue || 'hiver'];
    const ty = pied - (etat === 'cours' && f % 2 ? 1 : 0) - 24;
    const balance = etat === 'cours' ? (f % 2) : 0;
    R(cx - 9, ty - 4 + balance, 7, 9, F.haut);
    R(cx - 10, ty + 4 + balance, 3, 4, F.court ? F.peau : F.bas);
    R(cx - 11, ty + 8 + balance, 3, 2, F.chaussures);
    this.humain(c, cx, pied, PB.LOOKS.papa, PB.GEO.adulte, f, etat);
    this.c = c;
    const hx = cx - 9, hy = ty - 11 + balance;
    R(hx, hy, 7, 7, F.peau);
    R(hx - 1, hy - 2, 8, 3, F.cheveux); R(hx - 1, hy, 2, 3, F.cheveux);
    R(hx + 5, hy + 3, 1, 1, '#120c08'); R(hx + 4, hy + 5, 2, 1, '#6e3b2a');
    R(cx - 4, ty + 1, 8, 2, F.haut); R(cx + 4, ty + 1, 2, 2, F.peau);
  },

  /* Dessine le personnage choisi (ou les deux personnages d'un duo « a+b ») */
  joueur(c, id, cx, pied, f, etat, tenue) {
    if (id.indexOf('+') < 0) return this.joueurSeul(c, id, cx, pied, f, etat, tenue);
    const [devant, derriere] = id.split('+');
    this.joueurSeul(c, derriere, cx - 12, pied, (f + 2) % 4, etat, tenue);   /* le copain suit juste derrière */
    this.joueurSeul(c, devant, cx, pied, f, etat, tenue);
  },
  joueurSeul(c, id, cx, pied, f, etat, tenue) {
    if (id === 'papa') this.papa(c, cx, pied, f, etat);
    else if (id === 'fiston') this.fiston(c, cx, pied, f, etat, tenue);
    else if (id === 'duo' && etat === 'baisse') {         /* Papa accroupi, Fiston penché sur son dos */
      const F = PB.LOOKS.fiston[tenue || 'hiver'];
      this.c = c; this.R(cx - 9, pied - 13, 6, 5, F.haut);
      this.humain(c, cx, pied, PB.LOOKS.papa, PB.GEO.adulte, f, 'baisse');
      this.c = c; this.R(cx - 8, pied - 18, 6, 6, F.peau); this.R(cx - 9, pied - 20, 7, 3, F.cheveux); this.R(cx - 4, pied - 16, 1, 1, '#120c08');
    }
    else if (id === 'duo') this.duo(c, cx, pied, f, etat, tenue);
    else {                                                   /* personnage d'une carte */
      const adulte = PB.CARTES.find(k => k.id === id).geo === 'adulte';
      this.persoCarte(c, id, cx, pied, f, etat);
    }
  },

  /* ---------- Objets ---------- */
  doudou(c, x, y, dore, t) {
    this.c = c;
    const R = this.R.bind(this);
    const col = dore ? '#f5c542' : '#a8703c', clair = dore ? '#fff0b0' : '#dcaa72', fonce = dore ? '#c9952a' : '#7a4c24';
    y = Math.round(y + Math.sin(t * 4 + x * 0.1) * 1.5);
    R(x - 4, y - 6, 3, 3, col); R(x + 1, y - 6, 3, 3, col);
    R(x - 3, y - 5, 6, 5, col);
    R(x - 1, y - 2, 2, 2, clair);
    R(x - 2, y - 4, 1, 1, '#1a1010'); R(x + 1, y - 4, 1, 1, '#1a1010');
    R(x - 3, y, 6, 5, col); R(x - 1, y + 1, 2, 2, clair);
    R(x - 4, y + 1, 1, 3, fonce); R(x + 3, y + 1, 1, 3, fonce);
    if (dore && Math.sin(t * 6) > 0.2) { R(x + 5, y - 9, 1, 3, '#ffffff'); R(x + 4, y - 8, 3, 1, '#ffffff'); }
  },

  /* Ballon de plage qui rebondit */
  ballonPlage(c, x, cy, r, t) {
    const cols = ['#ff5a5a', '#ffd23f', '#3fa7ff', '#ffffff'];
    for (let i = 0; i < 4; i++) {
      c.fillStyle = cols[i]; c.beginPath(); c.moveTo(x, cy);
      c.arc(x, cy, r, t * 3 + i * Math.PI / 2, t * 3 + (i + 1) * Math.PI / 2); c.fill();
    }
    this.c = c; this.R(x - 3, cy - 4, 2, 2, 'rgba(255,255,255,0.8)');
  },

  /* Ballon de baudruche avec sa ficelle */
  ballon(c, x, cy, r, couleur) {
    c.fillStyle = couleur; c.beginPath(); c.ellipse(x, cy, r, r + 1, 0, 0, Math.PI * 2); c.fill();
    this.c = c;
    this.R(x - 3, cy - 4, 2, 3, 'rgba(255,255,255,0.75)');
    this.R(x - 1, cy + r + 1, 2, 1, couleur);
    this.R(x, cy + r + 2, 1, 7, 'rgba(255,255,255,0.8)');
  },

  /* Glace renversée par terre (le cornet pointe vers le haut) */
  cornet(c, x, sol, parfum) {
    this.c = c;
    const R = this.R.bind(this);
    R(x - 7, sol - 3, 14, 3, parfum); R(x - 5, sol - 5, 10, 2, parfum);
    c.fillStyle = '#d9a05b'; c.beginPath(); c.moveTo(x - 4, sol - 4); c.lineTo(x + 4, sol - 4); c.lineTo(x, sol - 15); c.closePath(); c.fill();
    R(x - 2, sol - 9, 1, 1, '#a8733a'); R(x + 1, sol - 7, 1, 1, '#a8733a'); R(x - 1, sol - 6, 1, 1, '#a8733a');
  },

  /* Glace qui tombe du ciel (cornet vers le bas) */
  glaceTombe(c, x, bas, parfum) {
    this.c = c;
    c.fillStyle = '#d9a05b'; c.beginPath(); c.moveTo(x - 4, bas - 9); c.lineTo(x + 4, bas - 9); c.lineTo(x, bas); c.closePath(); c.fill();
    c.fillStyle = parfum; c.beginPath(); c.arc(x, bas - 11, 5, 0, Math.PI * 2); c.fill();
    this.R(x - 2, bas - 14, 2, 2, 'rgba(255,255,255,0.7)');
  },

  /* Personnage d'une carte (pied = bas des pieds) */
  persoCarte(c, id, cx, pied, f, etat) {
    const C = PB.CARTES.find(k => k.id === id);
    this.humain(c, cx, pied, PB.LOOKS[id], PB.GEO[C.geo], f || 0, etat || 'debout');
    if (etat && etat !== 'debout') return;                /* le ballon seulement à l'arrêt */
    if (id === 'arthur') { this.ballonLens(c, cx + 9, pied - 3, 3, 0.5); return; }   /* ballon sang et or */
    if (id === 'issa') {                                     /* son ballon de foot */
      this.R(cx + 6, pied - 5, 5, 5, '#ffffff'); this.R(cx + 7, pied - 4, 2, 2, '#141414'); this.R(cx + 9, pied - 2, 1, 1, '#141414');
    }
  },

  /* Personnage caché dans le niveau, avec sa carte qui brille au-dessus */
  persoCache(c, id, cx, pied, t, deja) {
    this.c = c;
    const C = PB.CARTES.find(k => k.id === id), haut = C.geo === 'adulte' ? 32 : 20;
    c.fillStyle = 'rgba(255,230,120,' + (0.25 + Math.sin(t * 4) * 0.1).toFixed(2) + ')';
    c.beginPath(); c.ellipse(cx, pied - haut / 2, 13, haut / 2 + 6, 0, 0, Math.PI * 2); c.fill();
    this.persoCarte(c, id, cx, pied, Math.floor(t * 3) % 2 ? 0 : 2, 'debout');
    if (deja) return;
    const y = Math.round(pied - haut - 15 + Math.sin(t * 3) * 2);    /* petite carte "?" */
    this.R(cx - 5, y, 10, 13, '#3a2440'); this.R(cx - 4, y + 1, 8, 11, '#ffd23f');
    this.R(cx - 1, y + 3, 3, 1, '#3a2440'); this.R(cx + 1, y + 4, 1, 2, '#3a2440'); this.R(cx, y + 6, 1, 2, '#3a2440'); this.R(cx, y + 9, 1, 1, '#3a2440');
    if (Math.floor(t * 6) % 2) { this.R(cx + 7, y - 2, 1, 1, '#ffffff'); this.R(cx - 8, y + 6, 1, 1, '#ffffff'); }
  },

  /* ===== Objets à lancer et bonus ===== */
  /* objet en vol (a.type : metier, carotte, sort) */
  projectile(c, x, y, a, age) {
    this.c = c;
    const R = this.R.bind(this);
    if (a.type === 'metier' && a.m === 'pompier') {      /* jet d'eau de la lance */
      for (let k = 0; k < 5; k++) R(x - k * 4, y + Math.sin(age * 20 + k) * 1.5, 3, 2, k % 2 ? '#8fd3ff' : '#3a9bff');
      R(x + 1, y - 1, 3, 3, '#ffffff');
    } else if (a.type === 'metier') {
      this.objetMetier(c, x, y, a.m, age, true);
    } else if (a.type === 'carotte') {
      c.save(); c.translate(x, y); c.rotate(age * 14);
      c.fillStyle = '#ff8c1a'; c.beginPath(); c.moveTo(-6, -2); c.lineTo(-6, 2); c.lineTo(6, 0); c.closePath(); c.fill();
      c.fillStyle = '#3fbf5a'; c.fillRect(-9, -2, 3, 1); c.fillRect(-9, 1, 3, 1); c.fillRect(-8, -1, 2, 2);
      c.restore();
    } else {                                               /* sort magique : étoile + traînée */
      for (let k = 1; k < 5; k++) R(x - k * 4, y + Math.sin(age * 15 + k) * 2, 2, 2, k % 2 ? '#c77dff' : '#ffe066');
      const b = Math.floor(age * 12) % 2;
      R(x - 1, y - 4, 2, 8, '#ffe066'); R(x - 4, y - 1, 8, 2, '#ffe066'); R(x - 1, y - 1, 2, 2, b ? '#ffffff' : '#c77dff');
    }
  },

  /* lapin blanc qui suit le joueur (pied = bas) */
  lapin(c, x, pied, t) {
    this.c = c;
    const R = this.R.bind(this);
    R(x - 4, pied - 6, 9, 6, '#ffffff'); R(x - 5, pied - 4, 2, 2, '#ffffff');   /* corps + queue */
    R(x + 2, pied - 10, 6, 5, '#ffffff');                                         /* tête */
    R(x + 3, pied - 16, 2, 6, '#ffffff'); R(x + 6, pied - 15, 2, 5, '#ffffff');   /* oreilles */
    R(x + 3, pied - 15, 1, 4, '#ffb3c7'); R(x + 6, pied - 14, 1, 3, '#ffb3c7');
    R(x + 6, pied - 9, 1, 1, '#222'); R(x + 7, pied - 7, 1, 1, '#ff6b8b');
    R(x - 3, pied - 1, 3, 1, '#e6e6e6'); R(x + 2, pied - 1, 3, 1, '#e6e6e6');
    R(x + 8, pied - 6, 4, 2, '#ff8c1a'); R(x + 11, pied - 7, 2, 1, '#3fbf5a');     /* carotte */
  },

  /* bonus à ramasser */
  bonus(c, x, y, type, t) {
    this.c = c;
    const R = this.R.bind(this);
    y = Math.round(y + Math.sin(t * 3) * 2);
    c.fillStyle = type === 'lapin' ? 'rgba(255,200,120,0.5)' : type === 'coeur' ? 'rgba(255,120,150,0.45)' : 'rgba(200,140,255,0.5)';
    c.beginPath(); c.arc(x, y, 11 + Math.sin(t * 5), 0, Math.PI * 2); c.fill();
    if (type === 'coeur') {                               /* gros cœur rouge qui bat */
      const k = Math.sin(t * 8) > 0.6 ? 1 : 0;
      R(x - 6 - k, y - 4, 5 + k, 4, '#ff3355'); R(x + 1, y - 4, 5 + k, 4, '#ff3355');
      R(x - 7 - k, y - 2, 14 + 2 * k, 3, '#ff3355'); R(x - 5 - k, y + 1, 10 + 2 * k, 2, '#ff3355');
      R(x - 3, y + 3, 6, 2, '#ff3355'); R(x - 1, y + 5, 2, 1, '#ff3355');
      R(x - 5, y - 3, 2, 2, '#ffffff'); R(x + 4, y - 1, 1, 1, '#ffb3c7');
    } else if (type === 'lapin') {
      this.lapin(c, x - 3, y + 8, t);
      R(x - 9, y + 2, 5, 2, '#ff8c1a'); R(x - 10, y + 1, 2, 1, '#3fbf5a');
    } else {
      c.save(); c.translate(x, y); c.rotate(-0.6);
      c.fillStyle = '#6b4226'; c.fillRect(-1, -8, 3, 15); c.fillStyle = '#e8c07a'; c.fillRect(-1, 4, 3, 3);
      c.restore();
      const b = Math.floor(t * 8) % 2;
      R(x + 4, y - 9, 2, 6, '#ffe066'); R(x + 2, y - 7, 6, 2, '#ffe066'); R(x + 4, y - 7, 2, 2, b ? '#fff' : '#c77dff');
    }
  },

  /* ===== Pièges du Chapelier Fou ===== */
  /* Magicien (pied = bas de la robe), ~12 px de haut */
  magicien(c, x, pied, t) {
    this.c = c;
    const R = this.R.bind(this);
    R(x - 5, pied - 6, 10, 6, '#6a2bb8'); R(x - 4, pied - 8, 8, 2, '#6a2bb8');
    R(x - 4, pied - 4, 1, 1, '#ffe066'); R(x + 2, pied - 2, 1, 1, '#ffe066');
    R(x - 3, pied - 11, 6, 3, '#f0c39a');           /* visage */
    R(x - 2, pied - 10, 1, 1, '#222'); R(x + 1, pied - 10, 1, 1, '#222');
    R(x - 3, pied - 8, 6, 3, '#ffffff');            /* barbe */
    c.fillStyle = '#4a1d8a'; c.beginPath();          /* chapeau pointu */
    c.moveTo(x - 5, pied - 11); c.lineTo(x + 5, pied - 11); c.lineTo(x + 2, pied - 19); c.closePath(); c.fill();
    R(x - 1, pied - 15, 1, 1, '#ffe066'); R(x + 1, pied - 13, 1, 1, '#ffe066');
    const bras = Math.sin(t * 6) * 2;                /* baguette */
    R(x + 5, pied - 8 + bras, 4, 1, '#3b2414');
    R(x + 9, pied - 9 + bras, 2, 2, Math.floor(t * 8) % 2 ? '#ffffff' : '#ffe066');
  },

  /* Nuage d'orage centré sur cy */
  nuageOrage(c, x, cy, t) {
    this.c = c;
    c.fillStyle = '#4b4f63';
    c.beginPath(); c.arc(x - 4, cy + 1, 4, 0, Math.PI * 2); c.arc(x + 4, cy + 1, 4, 0, Math.PI * 2); c.arc(x, cy - 2, 5, 0, Math.PI * 2); c.fill();
    this.R(x - 2, cy - 1, 1, 1, '#fff'); this.R(x + 2, cy - 1, 1, 1, '#fff'); /* yeux grognons */
    if (Math.floor(t * 5) % 3 !== 0) this.eclair(c, x, cy + 12, 0.6);
  },

  /* Éclair jaune (bas = pointe), echelle 1 = 14 px */
  eclair(c, x, bas, e) {
    e = e || 1;
    const R = (a, b, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x + a * e), Math.round(bas + b * e), Math.max(1, Math.round(w * e)), Math.max(1, Math.round(h * e))); };
    /* zigzag en marches de pixels : jaune avec un cœur blanc */
    [[1, -14, 4, 3], [-1, -11, 4, 3], [-3, -8, 7, 2], [0, -6, 3, 3], [-2, -3, 3, 3]].forEach(([a, b, w, h]) => R(a + 1, b + 1, w, h, '#e06a00'));
    R(1, -14, 4, 3, '#ffd23f'); R(-1, -11, 4, 3, '#ffd23f'); R(-3, -8, 7, 2, '#ffd23f');
    R(0, -6, 3, 3, '#ffd23f'); R(-2, -3, 3, 3, '#ffd23f');
    R(2, -13, 1, 2, '#fff'); R(0, -10, 1, 2, '#fff'); R(-1, -7, 4, 1, '#fff'); R(1, -5, 1, 2, '#fff'); R(-1, -2, 1, 2, '#fff');
  },

  /* Éclair tombé au sol : étincelles */
  etincelles(c, x, sol, t) {
    this.c = c;
    this.eclair(c, x, sol, 0.85);
    for (let k = 0; k < 4; k++) {
      const a = t * 9 + k * 1.6, r = 4 + (Math.sin(t * 13 + k) + 1) * 2;
      this.R(x + Math.cos(a) * r, sol - 3 - Math.abs(Math.sin(a)) * r, 1, 1, k % 2 ? '#ffffff' : '#ffe066');
    }
  },

  /* ===== Pièges de le magasin : les serpents ===== */
  serpentTete(c, x, y, couleur, gauche, t) {
    const R = this.R.bind(this), s = gauche ? -1 : 1;
    R(x - 3, y - 3, 6, 5, couleur);
    R(x + (s < 0 ? -2 : 1), y - 2, 1, 1, '#ffffff');
    if (Math.floor(t * 6) % 2) R(x + s * 3 - (s < 0 ? 2 : 0), y, 2, 1, '#ff3355'); /* langue */
  },
  /* Serpent enroulé au sol */
  serpentSol(c, x, sol, couleur, t) {
    this.c = c;
    c.fillStyle = couleur;
    c.beginPath(); c.ellipse(x, sol - 3, 7, 3, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.ellipse(x, sol - 3, 4, 1.5, 0, 0, Math.PI * 2); c.fill();
    this.R(x - 6, sol - 4, 1, 1, '#ffe066'); this.R(x + 4, sol - 2, 1, 1, '#ffe066');
    const h = Math.sin(t * 4 + x) * 1;
    this.R(x - 3, sol - 9 + h, 3, 5, couleur);              /* cou dressé */
    this.serpentTete(c, x - 2, sol - 10 + h, couleur, true, t);
  },
  /* Serpent qui saute (forme de S, centré sur cy) */
  serpentSaut(c, x, cy, couleur, t) {
    this.c = c;
    for (let k = 0; k < 6; k++) {
      const yy = cy + 4 - k * 2, xx = x + Math.sin(t * 8 + k * 1.1) * 3;
      this.R(xx - 2, yy, 4, 3, couleur);
      if (k % 2) this.R(xx - 1, yy + 1, 2, 1, '#ffe066');
    }
    this.serpentTete(c, x + Math.sin(t * 8 + 6.6) * 3, cy - 7, couleur, true, t);
  },
  /* Serpent qui pend du plafond, tête en bas à cy */
  serpentPendu(c, x, cy, couleur, t) {
    this.c = c;
    for (let y = Math.max(0, cy - 45); y < cy - 3; y += 3) {
      const xx = x + Math.sin(y * 0.25 + t * 3) * 2;
      this.R(xx - 2, y, 4, 3, couleur);
      if ((y / 3) % 2) this.R(xx - 1, y + 1, 2, 1, '#ffe066');
    }
    this.serpentTete(c, x, cy + 1, couleur, true, t);
  },
  /* Serpent qui tombe, tête en bas (bas = tête) */
  serpentTombe(c, x, bas, couleur, t) {
    this.c = c;
    for (let k = 0; k < 4; k++) this.R(x - 2 + Math.sin(t * 10 + k) * 1.5, bas - 14 + k * 3, 4, 3, couleur);
    this.serpentTete(c, x, bas - 2, couleur, true, t);
  },

  ombre(c, x, sol, l) {
    c.fillStyle = 'rgba(0,0,0,0.22)'; c.beginPath(); c.ellipse(x, sol, l, 2, 0, 0, Math.PI * 2); c.fill();
  },

  /* La voiture de Papa (x = gauche, sol = bas des roues) */
  voiture(c, x, sol, t) {
    this.c = c;
    const R = this.R.bind(this);
    R(x + 8, sol - 20, 26, 9, '#c93434');
    R(x + 11, sol - 18, 10, 6, '#bfe3f5'); R(x + 23, sol - 18, 9, 6, '#bfe3f5');
    R(x, sol - 12, 46, 8, '#e04444');
    R(x, sol - 12, 46, 2, '#f06a6a');
    R(x + 43, sol - 10, 3, 2, '#ffe680'); R(x, sol - 10, 2, 2, '#ff8a3c');
    R(x + 2, sol - 5, 42, 1, '#9b2424');
    for (const rx of [x + 10, x + 36]) {
      c.fillStyle = '#1b1b1f'; c.beginPath(); c.arc(rx, sol - 4, 4, 0, Math.PI * 2); c.fill();
      R(rx - 1, sol - 5, 2, 2, '#aaaaaa');
      R(rx + Math.round(Math.cos(t * 12) * 2) - 0.5, sol - 4 + Math.round(Math.sin(t * 12) * 2) - 0.5, 1, 1, '#dddddd');
    }
  }
};

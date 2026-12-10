/* =========================================================
   BOSS DE FIN : à la fin de chaque étape, un grand méchant
   (gentil quand même !) barre la route.

   Comment le battre :
   - sauter sur sa tête quand il fonce (ou lui lancer un objet)
   - éviter ce qu'il lance : sauter par-dessus ce qui roule,
     se baisser sous ce qui vole.
   3 coups et il s'envole : la route est libre !

   ✏️ PB.BOSS_VIE = nombre de coups pour gagner
   ✏️ PB.BOSS = la fiche de chaque boss (nom, forme, couleurs,
      accessoires, ce qu'il lance). Tu peux tout changer !
   ========================================================= */
window.PB = window.PB || {};
PB.BOSS_ACTIF = true;          /* ✏️ false = pas de boss */
PB.BOSS_VIE = 3;

/* formes : rond, carre, oeuf, goutte, nuage, bonhomme, flamme
   accessoires (acc) : couronne, toque, chapeauHaut, chapeauPointu, casquette, bonnetNoel, casque,
     bandeau, masque, antennes, cyclope, cornes, oreillesLapin, oreillesRondes, oreillesChat, crete, bec,
     ailes, bras, gants, tentacules, pinces, criniere, defenses, moustache, dents, lunettes, coquille,
     picots, tige, aileron, rayures, bandelettes, manche, carotte, skate, nageoires, queue, croute, ecailles
   proj (ce qu'il lance) : forme = rond | etoile | carre | goutte | oeuf | ballon | losange */
PB.BOSS = {
  cabana:      { nom: 'Le Grand Chef Bougon', forme: 'rond', col: '#f6efe4', col2: '#ffffff', acc: ['toque', 'moustache', 'bras'], proj: { forme: 'rond', col: '#e8423f' } },
  chapelier:   { nom: 'Le Chapelier Géant', forme: 'oeuf', col: '#9b6bff', col2: '#ffe066', acc: ['chapeauHaut', 'moustache', 'bras'], proj: { forme: 'carre', col: '#ffffff', col2: '#e8423f' } },
  kiabi:       { nom: 'Le Mannequin Farceur', forme: 'carre', col: '#ffd0e0', col2: '#c77dff', acc: ['lunettes', 'casquette', 'bras'], proj: { forme: 'carre', col: '#c77dff', col2: '#ffe066' } },
  denain:      { nom: 'Le Roi des Canards', forme: 'rond', col: '#ffd23f', col2: '#fff2a0', acc: ['couronne', 'bec', 'ailes'], proj: { forme: 'rond', col: '#ffd23f', col2: '#ff8c1a' } },
  tortuga:     { nom: 'Capitaine Rebondi', forme: 'rond', col: '#3fbac2', col2: '#ffe066', acc: ['bandeau', 'chapeauHaut', 'bras'], proj: { forme: 'ballon', col: '#ff7a3c' } },
  nausicaa:    { nom: 'La Pieuvre Géante', forme: 'oeuf', col: '#c77dff', col2: '#e8c8ff', acc: ['tentacules'], proj: { forme: 'goutte', col: '#3a2a5a' } },
  noel:        { nom: 'Le Bonhomme de Neige Grognon', forme: 'bonhomme', col: '#ffffff', col2: '#e8f2fc', acc: ['bonnetNoel', 'carotte'], proj: { forme: 'rond', col: '#ffffff', col2: '#cfe4f7' } },
  halloween:   { nom: 'La Citrouille Géante', forme: 'rond', col: '#ff8a1a', col2: '#ffb347', acc: ['tige', 'chapeauPointu', 'dents'], proj: { forme: 'rond', col: '#ff8a1a', col2: '#3a7a2a' } },
  paques:      { nom: 'Le Lapin en Chocolat', forme: 'oeuf', col: '#8a5030', col2: '#c98d4e', acc: ['oreillesLapin', 'dents'], proj: { forme: 'oeuf', col: '#ff9ad5', col2: '#5aa9ff' } },
  foot:        { nom: 'Le Gardien Géant', forme: 'carre', col: '#2fae5a', col2: '#ffffff', acc: ['casquette', 'gants'], proj: { forme: 'ballon', col: '#ffffff' } },
  athle:       { nom: 'Le Champion Fusée', forme: 'oeuf', col: '#e8423f', col2: '#ffffff', acc: ['bandeau', 'bras'], proj: { forme: 'rond', col: '#9aa3ad', col2: '#5b5f68' } },
  natation:    { nom: 'Le Requin Bouée', forme: 'goutte', col: '#8aa8c8', col2: '#f2f8ff', acc: ['aileron', 'dents', 'nageoires'], proj: { forme: 'goutte', col: '#5ac8ff' } },
  gym:         { nom: 'Le Gros Ballon Sauteur', forme: 'rond', col: '#ff6b8b', col2: '#ffd0dc', acc: ['bandeau', 'bras'], proj: { forme: 'rond', col: '#5aa9ff', col2: '#ffffff' } },
  urbain:      { nom: 'Le Skateur Fou', forme: 'carre', col: '#ffd23f', col2: '#5ad8ff', acc: ['casquette', 'lunettes', 'skate'], proj: { forme: 'rond', col: '#ff6b8b', col2: '#ffffff' } },
  golf:        { nom: 'La Taupe du Green', forme: 'oeuf', col: '#7a5a4a', col2: '#c8a890', acc: ['oreillesRondes', 'lunettes', 'dents'], proj: { forme: 'rond', col: '#ffffff', col2: '#dddddd' } },
  base:        { nom: 'Le Robot Mécano', forme: 'carre', col: '#c9d2dc', col2: '#5aa9ff', acc: ['antennes', 'cyclope', 'bras'], proj: { forme: 'losange', col: '#9aa3ad', col2: '#ffd23f' } },
  lune:        { nom: 'Le Martien Sauteur', forme: 'rond', col: '#7bd389', col2: '#c8f0b0', acc: ['antennes', 'cyclope'], proj: { forme: 'etoile', col: '#ffe066' } },
  station:     { nom: "Le Robot de l'Espace", forme: 'carre', col: '#f2f2f2', col2: '#ff6b8b', acc: ['antennes', 'lunettes', 'bras'], proj: { forme: 'losange', col: '#5ad8ff', col2: '#ffffff' } },
  planete:     { nom: 'Zorg le Géant', forme: 'goutte', col: '#a06ae0', col2: '#ffb0f0', acc: ['cornes', 'cyclope', 'picots'], proj: { forme: 'etoile', col: '#5ad8a8' } },
  aeroport:    { nom: "Le Nuage d'Orage", forme: 'nuage', col: '#8a94a8', col2: '#c8d0dc', acc: [], proj: { forme: 'goutte', col: '#5aa9ff' } },
  train:       { nom: 'Le Contrôleur Grincheux', forme: 'carre', col: '#3a5fd1', col2: '#f2e6dc', acc: ['casquette', 'moustache', 'bras'], proj: { forme: 'carre', col: '#ffe066', col2: '#e8423f' } },
  bateau:      { nom: 'Le Crabe Géant', forme: 'rond', col: '#e8423f', col2: '#ffb0a0', acc: ['pinces'], proj: { forme: 'goutte', col: '#5ac8ff' } },
  montgolfiere:{ nom: 'Le Corbeau Chipeur', forme: 'oeuf', col: '#3a3a4a', col2: '#6a6a80', acc: ['bec', 'ailes'], proj: { forme: 'goutte', col: '#3a3a4a' } },
  ferme:       { nom: 'Le Coq Bagarreur', forme: 'oeuf', col: '#ffffff', col2: '#f2e6dc', acc: ['crete', 'bec', 'ailes', 'queue'], proj: { forme: 'oeuf', col: '#fff6e0', col2: '#e8c070' } },
  jungle:      { nom: 'Le Gorille Grondeur', forme: 'carre', col: '#5a4a44', col2: '#b8a090', acc: ['oreillesRondes', 'gants'], proj: { forme: 'rond', col: '#8a5a30', col2: '#c98d4e' } },
  savane:      { nom: 'Le Lion Rugissant', forme: 'rond', col: '#f0b040', col2: '#ffe0a0', acc: ['criniere', 'oreillesRondes', 'queue'], proj: { forme: 'rond', col: '#c98d4e' } },
  banquise:    { nom: 'Le Morse Géant', forme: 'oeuf', col: '#9a7a6a', col2: '#c8b0a0', acc: ['defenses', 'moustache', 'nageoires'], proj: { forme: 'rond', col: '#ffffff', col2: '#cfe4f7' } },
  dinos:       { nom: 'Le T-Rex Tout Vert', forme: 'goutte', col: '#5ab84a', col2: '#c8f0a0', acc: ['ecailles', 'dents', 'queue'], proj: { forme: 'rond', col: '#8a7a6a', col2: '#6a5a4a' } },
  chevaliers:  { nom: 'Le Dragon du Château', forme: 'goutte', col: '#e8423f', col2: '#ffd23f', acc: ['cornes', 'ailes', 'dents', 'queue'], proj: { forme: 'goutte', col: '#ff9a2a', col2: '#ffe066' } },
  egypte:      { nom: 'La Momie Géante', forme: 'carre', col: '#f2ead8', col2: '#d8c8a8', acc: ['bandelettes', 'bras'], proj: { forme: 'rond', col: '#2a5a8a', col2: '#5ad8ff' } },
  futur:       { nom: 'Le Robot Laser', forme: 'carre', col: '#2a2a6a', col2: '#5ad8ff', acc: ['antennes', 'cyclope', 'bras'], proj: { forme: 'losange', col: '#ff5ab4', col2: '#ffffff' } },
  cuisine:     { nom: 'La Casserole en Colère', forme: 'carre', col: '#b8c0cc', col2: '#dfe6ee', acc: ['manche', 'dents'], proj: { forme: 'rond', col: '#5cc25a', col2: '#8ae68a' } },
  chambre:     { nom: 'Le Monstre du Placard', forme: 'rond', col: '#7a5ad8', col2: '#b8a0f0', acc: ['cornes', 'dents', 'bras'], proj: { forme: 'carre', col: '#ffd23f', col2: '#e8423f' } },
  bain:        { nom: 'Le Canard de Bain Géant', forme: 'rond', col: '#ffe066', col2: '#fff6b0', acc: ['bec', 'ailes', 'couronne'], proj: { forme: 'rond', col: '#bfe8ff', col2: '#ffffff' } },
  jardinPetit: { nom: "L'Escargot Géant", forme: 'oeuf', col: '#a8d860', col2: '#d8f0a0', acc: ['coquille', 'antennes'], proj: { forme: 'goutte', col: '#a8e0a0' } },
  pompier:     { nom: 'Le Grand Feu Farceur', forme: 'flamme', col: '#ff7a2a', col2: '#ffe066', acc: [], proj: { forme: 'goutte', col: '#ff7a2a', col2: '#ffe066' } },
  docteur:     { nom: 'Le Microbe Géant', forme: 'rond', col: '#7bd389', col2: '#c8f0b0', acc: ['picots', 'cyclope', 'dents'], proj: { forme: 'rond', col: '#7bd389', col2: '#c8f0b0' } },
  boulanger:   { nom: 'Le Croissant Rebelle', forme: 'oeuf', col: '#e8a850', col2: '#f8d890', acc: ['croute', 'toque', 'bras'], proj: { forme: 'rond', col: '#d9a05b', col2: '#f3d8a8' } },
  policier:    { nom: 'Le Voleur Masqué', forme: 'carre', col: '#f2f2f2', col2: '#2a2a3a', acc: ['rayures', 'masque', 'casquette', 'bras'], proj: { forme: 'carre', col: '#a8703c', col2: '#ffd23f' } }
};

(function () {
  const J = PB.jeu, TRAIT = '#2a1e30';
  const hasard = (n) => { const s = Math.sin(n * 91.7 + 1.3) * 43758.5; return s - Math.floor(s); };

  /* ---------------- dessin ---------------- */
  function forme(c, trace, col, ep) {
    c.beginPath(); trace(); c.fillStyle = col; c.fill();
    if (ep !== 0) { c.lineWidth = ep || 0.9; c.strokeStyle = TRAIT; c.lineJoin = 'round'; c.stroke(); }
  }
  const rond = (c, x, y, r, col, ep) => forme(c, () => c.arc(x, y, Math.max(0.1, r), 0, Math.PI * 2), col, ep);
  const ovale = (c, x, y, rx, ry, col, ep, a) => forme(c, () => c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, Math.PI * 2), col, ep);
  const boite = (c, x, y, w, h, r, col, ep) => forme(c, () => c.roundRect(x, y, w, h, r), col, ep);
  const sombre = (hex, k) => (PB.teinte ? PB.teinte(hex, k) : hex);

  /* le corps selon la forme (origine = entre les pieds, le boss regarde à gauche) */
  function tracerCorps(c, F, w, h, t) {
    if (F === 'carre') c.roundRect(-w / 2, -h, w, h, 7);
    else if (F === 'oeuf') { c.moveTo(0, -h); c.bezierCurveTo(w * 0.62, -h, w * 0.6, 0, 0, 0); c.bezierCurveTo(-w * 0.6, 0, -w * 0.62, -h, 0, -h); }
    else if (F === 'goutte') { c.moveTo(w * 0.1, -h); c.quadraticCurveTo(w * 0.62, -h * 0.4, w * 0.4, -h * 0.08); c.quadraticCurveTo(0, h * 0.06, -w * 0.45, -h * 0.1); c.quadraticCurveTo(-w * 0.6, -h * 0.55, w * 0.1, -h); }
    else if (F === 'flamme') {
      const f = Math.sin(t * 9) * 2;
      c.moveTo(0, 0); c.quadraticCurveTo(w * 0.6, -h * 0.1, w * 0.4, -h * 0.55); c.quadraticCurveTo(w * 0.3, -h * 0.8, f, -h - 4);
      c.quadraticCurveTo(-w * 0.2, -h * 0.75, -w * 0.25, -h * 0.85); c.quadraticCurveTo(-w * 0.6, -h * 0.45, -w * 0.45, -h * 0.15); c.quadraticCurveTo(-w * 0.3, 0, 0, 0);
    } else c.ellipse(0, -h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
  }

  function dessinerBoss(c, B, t) {
    const F = B.fiche, w = B.w, h = B.h, acc = new Set(F.acc);
    c.save();
    c.translate(B.x, B.y);
    if (B.etat === 'ko') c.rotate(B.tEtat * 8);
    const ecrase = B.ecrase > 0 ? B.ecrase : 0;
    const sx = 1 + ecrase * 0.35, sy = 1 - ecrase * 0.35;
    const tremble = B.etat === 'prepare' ? Math.sin(t * 60) * 1.2 : 0;
    c.translate(tremble, 0); c.scale(sx, sy);
    /* ombre */
    if (B.etat !== 'ko') { c.fillStyle = 'rgba(0,0,0,0.22)'; c.beginPath(); c.ellipse(0, PB.CONFIG.SOL - B.y, w * 0.5, 2.5, 0, 0, Math.PI * 2); c.fill(); }
    const marche = (B.etat === 'charge' || B.etat === 'retour') ? Math.sin(t * 20) * 2 : 0;
    /* derrière le corps */
    if (acc.has('queue')) { c.lineWidth = 3.4; c.lineCap = 'round'; c.strokeStyle = TRAIT; c.beginPath(); c.moveTo(w * 0.35, -h * 0.3); c.quadraticCurveTo(w * 0.75, -h * 0.35 + marche, w * 0.7, -h * 0.75); c.stroke(); c.lineWidth = 2.2; c.strokeStyle = F.col; c.stroke(); rond(c, w * 0.7, -h * 0.78, 2.6, F.forme === 'oeuf' && acc.has('crete') ? '#e8423f' : sombre(F.col, -0.25), 0.6); }
    if (acc.has('ailes')) { const a = Math.sin(t * (B.etat === 'charge' ? 18 : 6)) * 0.4; c.save(); c.translate(w * 0.15, -h * 0.55); c.rotate(-0.6 + a); ovale(c, 7, 0, 9, 4.5, sombre(F.col, -0.12)); c.restore(); }
    if (acc.has('coquille')) { rond(c, w * 0.2, -h * 0.62, h * 0.42, '#c98d4e'); c.strokeStyle = '#8a5a30'; c.lineWidth = 1.2; c.beginPath(); c.arc(w * 0.2, -h * 0.62, h * 0.27, 0.5, 5.5); c.stroke(); c.beginPath(); c.arc(w * 0.2, -h * 0.62, h * 0.12, 0.5, 5.5); c.stroke(); }
    if (acc.has('criniere')) for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2; rond(c, Math.cos(an) * w * 0.5, -h * 0.5 + Math.sin(an) * h * 0.5, 6, i % 2 ? '#c8642a' : '#a84e20', 0.6); }
    if (acc.has('tentacules')) for (let i = 0; i < 5; i++) { const x = -w * 0.4 + i * w * 0.2, o = Math.sin(t * 6 + i) * 3; c.lineWidth = 5.6; c.lineCap = 'round'; c.strokeStyle = TRAIT; c.beginPath(); c.moveTo(x, -h * 0.25); c.quadraticCurveTo(x + o, -2, x - o, 3); c.stroke(); c.lineWidth = 4; c.strokeStyle = F.col; c.stroke(); }
    if (acc.has('picots')) for (let i = 0; i < 10; i++) { const an = i / 10 * Math.PI * 2 + t * 0.5; const rx = Math.cos(an), ry = Math.sin(an); c.lineWidth = 2; c.strokeStyle = sombre(F.col, -0.3); c.beginPath(); c.moveTo(rx * w * 0.45, -h * 0.5 + ry * h * 0.45); c.lineTo(rx * w * 0.62, -h * 0.5 + ry * h * 0.62); c.stroke(); rond(c, rx * w * 0.64, -h * 0.5 + ry * h * 0.64, 1.6, F.col2, 0.5); }
    if (acc.has('oreillesLapin')) for (const s of [-1, 1]) { ovale(c, s * w * 0.2, -h - 9, 4, 11, F.col, 0.9, s * 0.15); ovale(c, s * w * 0.2, -h - 9, 2, 7.5, '#ffb0c8', 0, s * 0.15); }
    /* pieds */
    if (F.forme !== 'nuage' && F.forme !== 'flamme' && !acc.has('tentacules') && !acc.has('skate')) for (const s of [-1, 1]) ovale(c, s * w * 0.25 + (s < 0 ? marche : -marche) * 0.5, -1.5, 5.5, 3, sombre(F.col, -0.35));
    if (acc.has('skate')) { boite(c, -w * 0.6, -3, w * 1.2, 3, 1.5, '#e8423f'); rond(c, -w * 0.4, 1, 2.2, '#33343c'); rond(c, w * 0.4, 1, 2.2, '#33343c'); }
    /* le corps */
    if (F.forme === 'nuage') {
      const g = c.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, F.col2); g.addColorStop(1, F.col);
      for (const [x, y, r] of [[-w * 0.3, -h * 0.4, h * 0.35], [w * 0.05, -h * 0.6, h * 0.42], [w * 0.35, -h * 0.4, h * 0.33], [0, -h * 0.28, h * 0.35]]) rond(c, x, y, r, g, 0.9);
      for (const [x, y, r] of [[-w * 0.3, -h * 0.4, h * 0.35], [w * 0.05, -h * 0.6, h * 0.42], [w * 0.35, -h * 0.4, h * 0.33], [0, -h * 0.28, h * 0.35]]) rond(c, x, y, r - 0.5, g, 0);
      if (Math.sin(t * 3) > 0.7) { c.fillStyle = '#ffe066'; c.beginPath(); c.moveTo(-4, -h * 0.05); c.lineTo(2, -h * 0.05); c.lineTo(-2, 8); c.lineTo(4, 8); c.lineTo(-6, 22); c.lineTo(-3, 10); c.lineTo(-8, 10); c.fill(); }
    } else if (F.forme === 'bonhomme') {
      rond(c, 0, -h * 0.3, h * 0.32, F.col); rond(c, 0, -h * 0.75, h * 0.25, F.col);
      for (let i = 0; i < 3; i++) rond(c, -h * 0.05, -h * (0.18 + i * 0.12), 1.3, '#2a2a3a', 0);
    } else {
      const g = c.createLinearGradient(-w / 2, -h, w / 2, 0); g.addColorStop(0, sombre(F.col, 0.18)); g.addColorStop(1, sombre(F.col, -0.12));
      forme(c, () => tracerCorps(c, F.forme, w, h, t), g, 1);
      /* ventre */
      c.save(); c.beginPath(); tracerCorps(c, F.forme, w, h, t); c.clip();
      ovale(c, -w * 0.05, -h * 0.25, w * 0.32, h * 0.26, F.col2, 0);
      if (acc.has('rayures')) for (let y = -h + 4; y < 0; y += 6) { c.fillStyle = F.col2; c.fillRect(-w, y, w * 2, 2.6); }
      if (acc.has('bandelettes')) { c.strokeStyle = F.col2; c.lineWidth = 1.2; for (let y = -h + 3; y < 0; y += 4.5) { c.beginPath(); c.moveTo(-w, y + 2); c.lineTo(w, y - 2); c.stroke(); } }
      if (acc.has('ecailles')) for (let i = 0; i < 5; i++) { c.fillStyle = sombre(F.col, -0.2); c.beginPath(); c.moveTo(w * 0.1 + i * 3, -h + 2 + i * 6); c.lineTo(w * 0.1 + i * 3 + 6, -h + 5 + i * 6); c.lineTo(w * 0.1 + i * 3, -h + 8 + i * 6); c.fill(); }
      if (acc.has('croute')) { c.strokeStyle = sombre(F.col, -0.3); c.lineWidth = 1.4; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(0, -h * (0.2 + i * 0.28), w * 0.5, 0.3, Math.PI - 0.3); c.stroke(); } }
      c.restore();
      c.fillStyle = 'rgba(255,255,255,0.4)'; c.beginPath(); c.ellipse(-w * 0.2, -h * 0.78, w * 0.12, h * 0.07, -0.5, 0, Math.PI * 2); c.fill();
    }
    if (acc.has('aileron')) forme(c, () => { c.moveTo(w * 0.05, -h + 2); c.quadraticCurveTo(w * 0.15, -h - 10, w * 0.4, -h - 9); c.quadraticCurveTo(w * 0.3, -h * 0.85, w * 0.35, -h * 0.75); c.closePath(); }, sombre(F.col, -0.1));
    if (acc.has('ecailles')) for (let i = 0; i < 4; i++) forme(c, () => { c.moveTo(w * 0.1 + i * 4, -h + 1 + i * 5); c.lineTo(w * 0.25 + i * 4, -h - 4 + i * 5); c.lineTo(w * 0.28 + i * 4, -h + 4 + i * 5); c.closePath(); }, '#e8c040', 0.6);
    if (acc.has('nageoires')) for (const s of [-1, 1]) ovale(c, s * w * 0.5, -h * 0.3, 5, 2.6, sombre(F.col, -0.15), 0.8, s * 0.5);
    /* visage (côté gauche, vers le joueur) */
    const fy = F.forme === 'bonhomme' ? -h * 0.78 : F.forme === 'nuage' ? -h * 0.5 : -h * 0.66, fx = -w * 0.12;
    const fache = B.etat === 'prepare' || B.etat === 'charge';
    const assomme = B.etat === 'sonne' || B.etat === 'ko';
    if (acc.has('masque')) boite(c, fx - w * 0.38, fy - 4, w * 0.66, 7, 3.5, '#1a1a2a', 0);
    const yeux = acc.has('cyclope') ? [[fx, 6.5]] : [[fx - 6.5, 4.5], [fx + 5, 4.5]];
    for (const [ex, r] of yeux) {
      if (assomme) { c.strokeStyle = TRAIT; c.lineWidth = 1.2; c.beginPath(); c.moveTo(ex - r * 0.6, fy - r * 0.6); c.lineTo(ex + r * 0.6, fy + r * 0.6); c.moveTo(ex + r * 0.6, fy - r * 0.6); c.lineTo(ex - r * 0.6, fy + r * 0.6); c.stroke(); continue; }
      ovale(c, ex, fy, r * 0.85, r, '#ffffff', 0.7);
      rond(c, ex - r * 0.3, fy + r * 0.1, r * 0.48, '#1a1020', 0);
      rond(c, ex - r * 0.45, fy - r * 0.15, r * 0.16, '#ffffff', 0);
      c.strokeStyle = TRAIT; c.lineWidth = 1.5; c.lineCap = 'round';        /* sourcils froncés */
      c.beginPath(); c.moveTo(ex - r * 0.9, fy - r * (fache ? 1.4 : 1.15)); c.lineTo(ex + r * 0.8, fy - r * (fache ? 0.85 : 1.0)); c.stroke();
    }
    if (acc.has('lunettes')) { c.strokeStyle = '#1a1a2a'; c.lineWidth = 1.2; for (const [ex, r] of yeux) { c.beginPath(); c.arc(ex, fy, r + 1.4, 0, Math.PI * 2); c.stroke(); } }
    /* bouche */
    const by = fy + 8.5;
    if (acc.has('bec')) forme(c, () => { c.moveTo(fx - 3, by - 3); c.quadraticCurveTo(fx - 16, by - 1, fx - 3, by + 3); c.closePath(); }, '#ff8c1a', 0.8);
    else if (acc.has('carotte')) forme(c, () => { c.moveTo(fx - 1, by - 5); c.lineTo(fx - 14, by - 3); c.lineTo(fx - 1, by - 1); c.closePath(); }, '#ff8c1a', 0.7);
    if (!acc.has('bec')) {
      if (acc.has('dents')) {
        forme(c, () => { c.moveTo(fx - 8, by); c.quadraticCurveTo(fx, by + (fache ? 7 : 5), fx + 7, by); c.closePath(); }, '#5a1a2a', 0.7);
        c.fillStyle = '#ffffff'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(fx - 7 + i * 3.6, by + 0.2); c.lineTo(fx - 5.2 + i * 3.6, by + 2.6); c.lineTo(fx - 3.4 + i * 3.6, by + 0.2); c.fill(); }
      } else { c.strokeStyle = TRAIT; c.lineWidth = 1.2; c.beginPath(); if (assomme) c.arc(fx - 1, by + 1, 2, 0, Math.PI * 2); else c.arc(fx - 1, by + 4, 4.5, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
    }
    if (acc.has('moustache')) for (const s of [-1, 1]) ovale(c, fx - 1 + s * 4, by - 2.5, 4.2, 1.6, acc.has('defenses') ? '#6a4a3a' : '#3a2a20', 0.5, s * -0.3);
    if (acc.has('defenses')) for (const s of [-1, 1]) forme(c, () => { c.moveTo(fx - 1 + s * 3, by); c.quadraticCurveTo(fx + s * 3, by + 8, fx - 2 + s * 2, by + 11); c.lineTo(fx + s * 4.5, by); c.closePath(); }, '#fff6e0', 0.6);
    /* sur la tête */
    const top = F.forme === 'bonhomme' ? -h * 1.0 : F.forme === 'goutte' ? -h + 1 : -h;
    if (acc.has('couronne')) forme(c, () => { c.moveTo(-9, top + 2); c.lineTo(-9, top - 7); c.lineTo(-4.5, top - 2); c.lineTo(0, top - 9); c.lineTo(4.5, top - 2); c.lineTo(9, top - 7); c.lineTo(9, top + 2); c.closePath(); }, '#ffd23f');
    if (acc.has('toque')) { boite(c, -8, top - 4, 16, 5, 2, '#ffffff'); for (const x of [-5, 0, 5]) rond(c, x, top - 7, 5, '#ffffff', 0.8); boite(c, -8, top - 4, 16, 5, 2, '#ffffff'); }
    if (acc.has('chapeauHaut')) { boite(c, -12, top - 1, 24, 3, 1.5, '#3a2440'); boite(c, -7, top - 15, 14, 15, 2, '#3a2440'); boite(c, -7, top - 5, 14, 3, 0, '#e8423f', 0); }
    if (acc.has('chapeauPointu')) forme(c, () => { c.moveTo(-12, top + 1); c.lineTo(12, top + 1); c.lineTo(3, top - 6); c.quadraticCurveTo(4, top - 16, 10, top - 18); c.quadraticCurveTo(-2, top - 15, -4, top - 6); c.closePath(); }, '#3a2a5a');
    if (acc.has('casquette')) { forme(c, () => { c.arc(0, top + 3, 9, Math.PI, 0); c.closePath(); }, '#e8423f'); boite(c, -16, top + 1, 10, 2.6, 1.3, '#c42a2a'); }
    if (acc.has('bonnetNoel')) { forme(c, () => { c.moveTo(-9, top + 3); c.quadraticCurveTo(-4, top - 12, 8, top - 10); c.lineTo(9, top + 3); c.closePath(); }, '#e8232b'); boite(c, -10, top + 1, 20, 4, 2, '#ffffff'); rond(c, 9, top - 10, 2.6, '#ffffff', 0.6); }
    if (acc.has('casque')) forme(c, () => { c.arc(0, top + 4, 11, Math.PI, 0); c.closePath(); }, '#9aa3ad');
    if (acc.has('bandeau')) { boite(c, -w * 0.48, top + h * 0.12, w * 0.96, 3.5, 1.5, '#e8232b', 0.6); ovale(c, w * 0.5, top + h * 0.15, 3, 1.6, '#e8232b', 0.6, 0.4); }
    if (acc.has('antennes')) for (const s of [-1, 1]) { c.strokeStyle = TRAIT; c.lineWidth = 1; c.beginPath(); c.moveTo(s * 4, top + 1); c.quadraticCurveTo(s * 7, top - 6, s * 6 + Math.sin(t * 5) * 1.5, top - 10); c.stroke(); rond(c, s * 6 + Math.sin(t * 5) * 1.5, top - 10, 2, Math.sin(t * 6 + s) > 0 ? '#ff5a5a' : '#ffe066', 0.6); }
    if (acc.has('cornes')) for (const s of [-1, 1]) forme(c, () => { c.moveTo(s * 4, top + 3); c.quadraticCurveTo(s * 9, top - 2, s * 10, top - 8); c.quadraticCurveTo(s * 10, top + 1, s * 10, top + 4); c.closePath(); }, '#fff6e0', 0.7);
    if (acc.has('oreillesRondes')) for (const s of [-1, 1]) { rond(c, s * w * 0.38, top + 4, 4.5, F.col); rond(c, s * w * 0.38, top + 4, 2.3, F.col2, 0); }
    if (acc.has('oreillesChat')) for (const s of [-1, 1]) forme(c, () => { c.moveTo(s * 3, top + 3); c.lineTo(s * 9, top - 6); c.lineTo(s * 12, top + 5); c.closePath(); }, F.col);
    if (acc.has('crete')) for (let i = 0; i < 3; i++) rond(c, -4 + i * 4, top - 2 - (i === 1 ? 2 : 0), 3.2, '#e8232b', 0.7);
    if (acc.has('tige')) { boite(c, -1.6, top - 6, 3.2, 7, 1.4, '#3a7a2a'); ovale(c, 4, top - 4, 4, 2, '#5cc25a', 0.6, -0.4); }
    if (acc.has('manche')) boite(c, w * 0.45, -h * 0.65, 16, 4.5, 2.2, '#3a3a4a');
    if (acc.has('manche')) { boite(c, -w * 0.58, top - 3, w * 1.16, 4, 2, sombre(F.col, 0.15)); rond(c, 0, top - 5, 2.4, '#3a3a4a', 0.6); }
    /* bras et pinces */
    if (acc.has('bras') || acc.has('gants')) {
      const lv = B.etat === 'tir' ? Math.max(0, Math.sin(B.tEtat * 6)) * 6 : 0;
      for (const s of [-1, 1]) {
        const x0 = s * w * 0.42, y0 = -h * 0.45, x1 = x0 + s * 5 - (s < 0 ? lv : 0), y1 = y0 + 6 - (s < 0 ? lv * 1.5 : 0);
        c.lineCap = 'round'; c.lineWidth = 5.4; c.strokeStyle = TRAIT; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
        c.lineWidth = 3.8; c.strokeStyle = F.col; c.stroke();
        rond(c, x1, y1, acc.has('gants') ? 4.5 : 2.6, acc.has('gants') ? '#ffd23f' : sombre(F.col, 0.2), 0.7);
      }
    }
    if (acc.has('pinces')) for (const s of [-1, 1]) {
      const o = Math.sin(t * 8 + s) * 0.3;
      c.save(); c.translate(s * w * 0.6, -h * 0.55); c.rotate(s * 0.4);
      forme(c, () => { c.arc(0, 0, 6, 0.4 + o, Math.PI * 2 - 0.4 - o); c.lineTo(0, 0); c.closePath(); }, F.col);
      c.restore();
      c.strokeStyle = TRAIT; c.lineWidth = 2.4; c.beginPath(); c.moveTo(s * 6, -h * 0.85); c.lineTo(s * 7, -h - 4); c.stroke();
      rond(c, s * 7, -h - 5, 3, '#ffffff', 0.6); rond(c, s * 7 - 1, -h - 5, 1.4, '#1a1020', 0);
    }
    c.globalCompositeOperation = 'source-over';
    /* étoiles quand il est sonné */
    if (assomme && B.etat !== 'ko') for (let i = 0; i < 3; i++) {
      const an = t * 5 + i * 2.1, x = Math.cos(an) * 12, y = top - 6 + Math.sin(an) * 3;
      etoile(c, x, y, 2.6, '#ffe066');
    }
    if (B.etat === 'prepare') { boite(c, -3, top - 22, 6, 12, 2.5, '#ff2a3d', 0.7); rond(c, 0, top - 6, 2.4, '#ff2a3d', 0.7); }
    c.restore();
    if (B.inv > 0 && Math.floor(t * 20) % 2) {                          /* clignote en blanc quand il est touché */
      c.save(); c.globalAlpha = 0.5; c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(B.x, B.y - h / 2, w * 0.55, h * 0.55, 0, 0, Math.PI * 2); c.fill(); c.restore();
    }
  }
  function etoile(c, x, y, r, col) {
    forme(c, () => { for (let i = 0; i < 10; i++) { const an = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr); } c.closePath(); }, col, 0.6);
  }
  function dessinerProj(c, q, t) {
    const p = q.fiche, r = q.r;
    c.save(); c.translate(q.x, q.y); c.rotate(q.rot);
    if (p.forme === 'etoile') etoile(c, 0, 0, r + 1.5, p.col);
    else if (p.forme === 'carre') { boite(c, -r, -r, r * 2, r * 2, 2, p.col); if (p.col2) boite(c, -r, -0.8, r * 2, 1.6, 0, p.col2, 0); }
    else if (p.forme === 'goutte') forme(c, () => { c.moveTo(r + 3, 0); c.quadraticCurveTo(0, -r * 1.2, -r, 0); c.quadraticCurveTo(0, r * 1.2, r + 3, 0); }, p.col);
    else if (p.forme === 'oeuf') { ovale(c, 0, 0, r * 0.85, r * 1.1, p.col); if (p.col2) { c.save(); c.beginPath(); c.ellipse(0, 0, r * 0.85, r * 1.1, 0, 0, Math.PI * 2); c.clip(); c.fillStyle = p.col2; c.fillRect(-r, -1, r * 2, 2); c.restore(); } }
    else if (p.forme === 'losange') forme(c, () => { c.moveTo(r + 2, 0); c.lineTo(0, -r); c.lineTo(-r - 2, 0); c.lineTo(0, r); c.closePath(); }, p.col);
    else if (p.forme === 'ballon') { rond(c, 0, 0, r, p.col); rond(c, 0, 0, r * 0.38, '#1a1a2a', 0); for (let i = 0; i < 5; i++) { const an = i * 1.256; rond(c, Math.cos(an) * r * 0.75, Math.sin(an) * r * 0.75, r * 0.2, '#1a1a2a', 0); } }
    else { rond(c, 0, 0, r, p.col); if (p.col2) rond(c, -r * 0.3, -r * 0.3, r * 0.35, p.col2, 0); }
    if (p.forme !== 'etoile') { c.fillStyle = 'rgba(255,255,255,0.5)'; c.beginPath(); c.ellipse(-r * 0.35, -r * 0.4, r * 0.3, r * 0.18, -0.6, 0, Math.PI * 2); c.fill(); }
    c.restore();
  }

  /* barre de vie en haut de l'écran */
  function barreVie(c, B, W) {
    const l = 120, x = Math.round(W / 2 - l / 2), y = 26;
    c.save();
    c.fillStyle = 'rgba(30,20,40,0.6)'; c.beginPath(); c.roundRect(x - 4, y - 9, l + 8, 17, 6); c.fill();
    c.fillStyle = '#ffffff'; c.font = 'bold 6px sans-serif'; c.textAlign = 'center'; c.fillText(B.fiche.nom.toUpperCase(), W / 2, y - 2.5);
    c.fillStyle = 'rgba(255,255,255,0.25)'; c.beginPath(); c.roundRect(x, y + 1, l, 4.5, 2.2); c.fill();
    const g = c.createLinearGradient(x, 0, x + l, 0); g.addColorStop(0, '#ff5a6a'); g.addColorStop(1, '#ffb03a');
    c.fillStyle = g; c.beginPath(); c.roundRect(x, y + 1, Math.max(0.1, l * B.vieAff / B.vieMax), 4.5, 2.2); c.fill();
    c.restore();
  }

  /* ---------------- logique ---------------- */
  const demarrerAvant = J.demarrer;
  J.demarrer = function (etape) {
    demarrerAvant.apply(this, arguments);
    const P = this.partie;
    if (!P || !PB.BOSS_ACTIF) return;
    const fiche = PB.BOSS[etape] || PB.BOSS.denain;
    const fin = P.niv.fin, X0 = fin - 260;                  /* ✏️ où commence le combat */
    /* on libère l'arène : pas de pièges ni de trous pendant le combat */
    const libre = (x) => x < X0 - 50 || x > fin + 120;
    P.obstacles = P.obstacles.filter(o => libre(o.x));
    P.trous = P.trous.filter(k => k.x + k.w < X0 - 50 || k.x > fin + 120);
    P.plateformes = P.plateformes.filter(k => k.x + k.w < X0 - 50 || k.x > fin + 120);
    P.doudous = P.doudous.filter(d => libre(d.x));
    P.bonus = P.bonus.filter(b => libre(b.x));
    if (P.eaux) P.eaux = P.eaux.filter(e => e.x + e.w < X0 - 50 || e.x > fin + 120);
    let decal = 0;
    for (const K of P.cartes) if (!libre(K.x)) { K.x = X0 - 140 - decal; decal += 40; }
    if (P.doreObj && !libre(P.doreObj.x)) P.doreObj.x = X0 - 100;
    for (const e of P.enigmes || []) if (!libre(e.x)) e.x = X0 - 90;          /* une énigme reste avant le combat */
    const h = fiche.h || 34, w = fiche.w || 32;
    P.boss = { fiche, X0, fin, etat: 'attente', tEtat: 0, x: fin + 200, y: PB.CONFIG.SOL, vx: 0, vy: 0, w, h,
      vieMax: PB.BOSS_VIE, vie: PB.BOSS_VIE, vieAff: PB.BOSS_VIE, inv: 0, ecrase: 0, tirs: [], nbTirs: 0, maison: 0, fini: false, touche: false };
  };

  function degat(jeu, P) {
    const p = P.p;
    if (p.inv > 0 || P.fin) return;
    if (jeu.bouclier && jeu.bouclier(P)) return;
    P.coeurs--; p.inv = P.perso.invincible || 1.5; P.secousse = 0.25; P.combo = 0;
    PB.audio.jouer('aie'); PB.ui.hud(P, true);
    if (P.coeurs <= 0) jeu.terminer(false);
  }
  function changer(B, etat) { B.etat = etat; B.tEtat = 0; }
  function sauterVers(B, x, duree) {                       /* grand saut jusqu'à x */
    const g = PB.CONFIG.GRAVITE;
    B.vy = -g * duree / 2; B.vx = (x - B.x) / duree; changer(B, 'retour');
  }
  function toucherBoss(jeu, P, B) {
    B.vie--; B.inv = 0.9; B.ecrase = 1;
    P.pts += Math.round(100 * P.diff.multi);
    P.textes.push({ x: B.x, y: B.y - B.h - 8, txt: B.vie > 0 ? 'BOING ! +' + Math.round(100 * P.diff.multi) : 'GAGNÉ !', vie: 1, col: '#ffe066' });
    jeu.particules(P, B.x, B.y - B.h, 12, [B.fiche.col, '#ffffff', '#ffe066']);
    PB.audio.jouer('pouf'); P.secousse = 0.2;
    B.tirs = [];
    if (B.vie <= 0) { changer(B, 'ko'); B.vy = -380; B.vx = 60; PB.audio.jouer('dore'); }
    else changer(B, 'sonne');
  }

  function majBoss(jeu, P, dt) {
    const B = P.boss, p = P.p, C = PB.CONFIG, SOL = C.SOL;
    B.tEtat += dt; B.inv = Math.max(0, B.inv - dt); B.ecrase = Math.max(0, B.ecrase - dt * 4);
    B.vieAff += (B.vie - B.vieAff) * Math.min(1, dt * 6);
    if (B.etat === 'attente') {
      if (p.x < B.X0 - 30) return;
      const W = jeu.W;
      B.maison = B.X0 + Math.min(185, W * 0.72 - 26);
      B.x = B.maison; B.y = -40; B.vy = 0; changer(B, 'entree');
      PB.ui.bandeau('⚠️ ' + B.fiche.nom + ' ! Saute sur sa tête !');
      B.bandeau = true; B.tBandeau = 0;
      return;
    }
    /* le joueur s'arrête devant le boss tant qu'il n'est pas battu */
    if (!B.fini && p.x > B.X0) p.x = B.X0;
    B.tBandeau = (B.tBandeau || 0) + dt;
    if (B.bandeau && B.tBandeau > 3) { PB.ui.bandeau(null); B.bandeau = false; }
    const hw = P.perso.larg / 2, hp = p.baisse ? 12 : P.perso.haut;
    const moi = { x: p.x - hw + 1, y: p.y - hp + 2, w: P.perso.larg - 2, h: hp - 2 };
    const corps = { x: B.x - B.w * 0.42, y: B.y - B.h, w: B.w * 0.84, h: B.h };
    const vitesse = 1 + (B.vieMax - B.vie) * 0.15;
    switch (B.etat) {
      case 'entree':
        B.vy += C.GRAVITE * dt; B.y += B.vy * dt;
        if (B.y >= SOL) { B.y = SOL; if (B.vy > 100) { B.ecrase = 1; P.secousse = 0.3; PB.audio.jouer('tic'); jeu.particules(P, B.x, SOL - 2, 10, ['#ffffff', '#d8c8b0']); } B.vy = 0; }
        if (B.tEtat > 1.8) { changer(B, 'tir'); B.nbTirs = 0; }
        break;
      case 'tir': {
        const n = 2 + (B.vieMax - B.vie);
        if (B.tEtat > 0.95 / vitesse) {
          B.tEtat = 0;
          if (B.nbTirs >= n) { changer(B, 'prepare'); break; }
          B.nbTirs++;
          const vole = B.vie < B.vieMax && hasard(B.nbTirs + B.vie * 7 + P.t) > 0.6;
          B.tirs.push({ fiche: B.fiche.proj, x: B.x - B.w * 0.5, y: vole ? SOL - 26 : B.y - B.h * 0.6, vx: -(95 + 20 * vitesse), vy: vole ? 0 : -120, r: 4.2, rot: 0, vole });
          PB.audio.jouer('lancer');
        }
        break;
      }
      case 'prepare':
        if (B.tEtat > 0.7) { changer(B, 'charge'); B.vx = -(80 + 20 * vitesse);            /* ✏️ vitesse quand il fonce */ }
        break;
      case 'charge':
        B.x += B.vx * dt;
        if (B.x < B.X0 - 75) sauterVers(B, B.maison, 0.85);
        break;
      case 'sonne':
        if (B.tEtat > 0.9) sauterVers(B, B.maison, 0.75);
        break;
      case 'retour':
        B.vy += C.GRAVITE * dt; B.y += B.vy * dt; B.x += B.vx * dt;
        if (B.y >= SOL && B.vy > 0) { B.y = SOL; B.vy = 0; B.x = B.maison; B.ecrase = 0.7; changer(B, 'tir'); B.nbTirs = 0; }
        break;
      case 'ko':
        B.vy += C.GRAVITE * 0.5 * dt; B.y += B.vy * dt; B.x += B.vx * dt;
        if (Math.random() < 0.5) jeu.particules(P, B.x, B.y - 10, 1, ['#ff6b8b', '#ffd23f', '#5aa9ff', '#7bd389']);
        if (B.tEtat > 1.6 && !B.fini) {
          B.fini = true;
          const bonus = Math.round(500 * P.diff.multi);
          P.pts += bonus;
          P.textes.push({ x: p.x + 40, y: SOL - 60, txt: 'BOSS BATTU ! +' + bonus, vie: 2, col: '#ffe066' });
          PB.ui.bandeau(null); PB.ui.hud(P, true);
        }
        break;
    }
    /* sauter sur sa tête (ou le toucher en fonçant = aïe) */
    if (B.etat === 'charge' || B.etat === 'tir' || B.etat === 'prepare' || B.etat === 'sonne') {
      if (jeu.touche(moi, corps)) {
        const tete = p.vy > 0 && p.y - p.vy * dt <= corps.y + 14;
        if (tete && B.inv <= 0) { toucherBoss(jeu, P, B); p.vy = -280; p.auSol = false; p.sauts = 1; }
        else if (B.etat !== 'sonne' && !tete) degat(jeu, P);
      }
    }
    /* les objets lancés par le joueur touchent aussi le boss */
    if (B.etat !== 'ko' && B.etat !== 'entree' && B.etat !== 'attente' && B.inv <= 0) {
      for (const q of P.tirs) if (!q.fini && jeu.touche({ x: q.x - 7, y: q.y - 11, w: 14, h: 22 }, corps)) { q.fini = true; toucherBoss(jeu, P, B); break; }
    }
    /* ce que lance le boss */
    for (const q of B.tirs) {
      q.x += q.vx * dt; q.rot -= dt * 8;
      if (!q.vole) {
        q.vy += C.GRAVITE * 0.8 * dt; q.y += q.vy * dt;
        if (q.y > SOL - q.r) { q.y = SOL - q.r; q.vy = -Math.abs(q.vy) * 0.45; if (Math.abs(q.vy) < 40) q.vy = -60; }
      } else q.y = SOL - 26 + Math.sin(P.t * 8 + q.x * 0.05) * 1.5;
      if (jeu.touche(moi, { x: q.x - q.r + 1, y: q.y - q.r + 1, w: q.r * 2 - 2, h: q.r * 2 - 2 })) { q.fini = true; degat(jeu, P); jeu.particules(P, q.x, q.y, 6, [q.fiche.col, '#ffffff']); }
      if (q.x < p.x - 140) q.fini = true;
    }
    B.tirs = B.tirs.filter(q => !q.fini);
  }

  const majAvant = J.majPartie;
  J.majPartie = function (dt) {
    majAvant.apply(this, arguments);
    const P = this.partie;
    if (!P || !P.boss || P.sous || P.fin || P.mini) return;
    if (this.etat !== 'jeu') return;
    majBoss(this, P, dt);
  };

  const dessinerAvant = J.dessinerPartie;
  J.dessinerPartie = function (c) {
    dessinerAvant.apply(this, arguments);
    const P = this.partie;
    if (!P || !P.boss || P.sous) return;
    const B = P.boss;
    if (B.etat === 'attente' || (B.fini && B.y > 400)) return;
    const camX = Math.round(Math.min(P.p.x, P.niv.fin + 20) - this.W * 0.28);
    c.save(); c.translate(-camX, 0);
    if (!B.fini || B.etat === 'ko') dessinerBoss(c, B, P.t);
    for (const q of B.tirs) dessinerProj(c, q, P.t);
    c.restore();
    if (!B.fini) barreVie(c, B, this.W);
  };

  PB.dessinerBossApercu = function (c, etape, x, sol, t, etat) {   /* pour montrer un boss ailleurs (menu…) */
    const fiche = PB.BOSS[etape]; if (!fiche) return;
    dessinerBoss(c, { fiche, x, y: sol, w: fiche.w || 32, h: fiche.h || 34, etat: etat || 'tir', tEtat: t, inv: 0, ecrase: 0 }, t);
  };
})();

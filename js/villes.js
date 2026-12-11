/* =========================================================
   NIVEAU 11 · LES GRANDES VILLES 🏙️  ✏️
   Étapes : Paris (la tour Eiffel, l'Arc de triomphe, Notre-Dame,
   le Louvre, le Sacré-Cœur, on nage dans la Seine), Lille (la
   Grand'Place, le beffroi, la Vieille Bourse, l'Opéra, la braderie,
   la Citadelle… à vélo), New York (la statue de la Liberté, les
   gratte-ciel, le grand pont, en hélicoptère) et Tokyo (la tour
   rouge, le mont enneigé, les temples, les néons, en train rapide).
   Les monuments sont dessinés dans mondes-plus.js
   ========================================================= */
window.PB = window.PB || {};
(function () {
  const { rond, ovale, boite, poly, trait, yeux, sourire, joues, TRAIT } = PB.dx;

  /* ---------------- les petits adversaires (4 par étape) ✏️ ---------------- */
  const S = {
    /* 🗼 Paris */
    pigeon(c, x, sol, t) {
      const p = Math.sin(t * 10) > 0 ? 1 : 0;
      trait(c, [x - 1, sol - 4, x - 2, sol], '#ff8a6a', 0.8); trait(c, [x + 2, sol - 4, x + 2 + p, sol], '#ff8a6a', 0.8);
      ovale(c, x + 1, sol - 8, 6, 4.4, '#9a9ab0'); poly(c, [x + 6, sol - 9, x + 10, sol - 8, x + 6, sol - 6], '#7a7a90');
      rond(c, x - 4, sol - 13 + p, 3, '#8a8aa8'); ovale(c, x - 3, sol - 10, 2.4, 1.6, '#7ac8a0', 0); poly(c, [x - 7, sol - 13.4 + p, x - 9, sol - 12.6 + p, x - 7, sol - 12 + p], '#e8c070', 0.4);
      rond(c, x - 5, sol - 14 + p, 0.7, TRAIT, 0);
    },
    petanque(c, x, cy, t) { rond(c, x, cy, 5.6, '#b8c0cc'); for (let k = 0; k < 3; k++) trait(c, [x - 5 * Math.cos(t * 4 + k), cy - 4 + k * 4, x + 5 * Math.cos(t * 4 + k), cy - 4 + k * 4], '#7a8494', 0.5); rond(c, x - 2, cy - 2, 1.6, 'rgba(255,255,255,0.7)', 0); },
    pigeonVol(c, x, y, t) { const a = Math.sin(t * 12) * 4; poly(c, [x - 1, y, x - 8, y - 4 - a, x - 4, y + 1], '#8a8aa8'); poly(c, [x + 1, y, x + 8, y - 4 - a, x + 4, y + 1], '#8a8aa8'); ovale(c, x, y + 1, 5, 3, '#9a9ab0'); rond(c, x - 4, y - 0.6, 2.4, '#8a8aa8'); poly(c, [x - 6, y - 0.8, x - 8, y - 0.2, x - 6, y + 0.4], '#e8c070', 0.3); rond(c, x - 4.6, y - 1.2, 0.6, TRAIT, 0); },
    croissant(c, x, y, pose, t) { c.beginPath(); c.arc(x, y - 3, 6, Math.PI, 0); c.arc(x, y - 3, 3, 0, Math.PI, true); c.closePath(); c.fillStyle = '#e8a850'; c.fill(); c.lineWidth = 0.7; c.strokeStyle = TRAIT; c.stroke(); for (let k = -2; k <= 2; k++) trait(c, [x + k * 2, y - 8.6 + Math.abs(k) * 0.8, x + k * 1.2, y - 6], '#b87a30', 0.5); },
    /* 🔔 Lille */
    moules(c, x, sol, t) {
      boite(c, x - 8, sol - 9, 16, 9, 3, '#3a3a4a'); boite(c, x - 9, sol - 10, 18, 2.4, 1.2, '#5a5a6a');
      const o = Math.abs(Math.sin(t * 4)) * 3; boite(c, x - 7, sol - 13 - o, 14, 3, 1.5, '#5a5a6a'); rond(c, x, sol - 14 - o, 1.4, '#8a8a9a');
      for (let k = 0; k < 3; k++) ovale(c, x - 4 + k * 4, sol - 11, 2, 1.2, '#2a2a5a', 0.3);
      yeux(c, x, sol - 5, 3, 1.2);
    },
    ballonRouge(c, x, cy, t) { rond(c, x, cy, 5.8, '#e8232b'); trait(c, [x - 5.6, cy, x + 5.6, cy], '#ffd23f', 0.9); rond(c, x - 2, cy - 2.4, 1.4, 'rgba(255,255,255,0.6)', 0); },
    pigeonVoyageur(c, x, y, t) { S.pigeonVol(c, x, y, t); boite(c, x + 1, y + 2.4, 3, 2, 0.6, '#f2e6cc', 0.3); },
    gaufre(c, x, y, pose, t) { boite(c, x - 5, y - 10, 10, 10, 2, '#e8b060'); for (let k = 1; k < 4; k++) { trait(c, [x - 5 + k * 2.5, y - 10, x - 5 + k * 2.5, y], '#b8803a', 0.5); trait(c, [x - 5, y - 10 + k * 2.5, x + 5, y - 10 + k * 2.5], '#b8803a', 0.5); } for (let k = 0; k < 3; k++) rond(c, x - 3 + k * 3, y - 10.4, 1, '#ffffff', 0); },
    /* 🗽 New York */
    hydrant(c, x, sol, t) {
      boite(c, x - 6, sol - 3, 12, 3, 1, '#c8232b'); boite(c, x - 4.4, sol - 15, 8.8, 13, 2.4, '#e8423f'); boite(c, x - 7, sol - 11, 14, 3.4, 1.6, '#e8423f');
      c.beginPath(); c.arc(x, sol - 15, 4.4, Math.PI, 0); c.fillStyle = '#e8423f'; c.fill(); c.lineWidth = 0.7; c.strokeStyle = TRAIT; c.stroke(); rond(c, x, sol - 19.6, 1.4, '#c8232b');
      yeux(c, x, sol - 7, 2, 1.1); if (Math.sin(t * 3) > 0.6) for (let k = 0; k < 4; k++) rond(c, x + 8 + k * 2, sol - 10 + k * k * 0.6, 0.9, '#8ad8ff', 0);
    },
    basket(c, x, cy, t) { rond(c, x, cy, 6, '#ff8a2a'); trait(c, [x - 6, cy, x + 6, cy], TRAIT, 0.5); trait(c, [x, cy - 6, x, cy + 6], TRAIT, 0.5); c.beginPath(); c.arc(x - 7, cy, 6, -0.9, 0.9); c.stroke(); c.beginPath(); c.arc(x + 7, cy, 6, Math.PI - 0.9, Math.PI + 0.9); c.stroke(); },
    frisbee(c, x, y, t) { ovale(c, x, y, 8, 2.6, '#5ac8ff'); ovale(c, x, y - 0.6, 5, 1.4, '#bfe6ff', 0); trait(c, [x + 9, y, x + 14, y + Math.sin(t * 9)], 'rgba(255,255,255,0.7)', 0.6); },
    bretzel(c, x, y, pose, t) { c.lineWidth = 2.4; c.strokeStyle = '#a8602a'; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 1, y - 1); c.bezierCurveTo(x - 10, y - 9, x - 2, y - 13, x + 2, y - 6); c.moveTo(x + 1, y - 1); c.bezierCurveTo(x + 10, y - 9, x + 2, y - 13, x - 2, y - 6); c.stroke(); for (let k = 0; k < 4; k++) rond(c, x - 4 + k * 2.6, y - 8 + (k % 2) * 2, 0.5, '#ffffff', 0); },
    /* 🗻 Tokyo */
    chatSalut(c, x, sol, t) {
      boite(c, x - 6, sol - 12, 12, 12, 4, '#ffffff'); rond(c, x, sol - 15, 5.4, '#ffffff');
      poly(c, [x - 5, sol - 18, x - 4.6, sol - 22.4, x - 1.6, sol - 19.6], '#ffffff'); poly(c, [x + 5, sol - 18, x + 4.6, sol - 22.4, x + 1.6, sol - 19.6], '#ffffff');
      const b = Math.sin(t * 6) * 2.4; boite(c, x + 4.4, sol - 21 + b, 3.4, 6, 1.6, '#ffffff');
      boite(c, x - 3, sol - 9, 6, 1.4, 0.6, '#e8232b', 0); rond(c, x, sol - 7.4, 1.4, '#ffd23f', 0.4);
      yeux(c, x, sol - 15.4, 2, 0.9); sourire(c, x, sol - 13, 1.2); joues(c, x, sol - 13.4, 3.4);
    },
    daruma(c, x, cy, t) { ovale(c, x, cy, 6, 6.6, '#e8232b'); ovale(c, x, cy - 1, 3.6, 3, '#fff2e0', 0.5); yeux(c, x, cy - 1.4, 1.6, 0.9); trait(c, [x - 1.4, cy + 0.6, x + 1.4, cy + 0.6], TRAIT, 0.5); trait(c, [x - 4, cy + 4, x + 4, cy + 4], '#ffd23f', 0.8); },
    poissonVent(c, x, y, t) {
      const o = Math.sin(t * 7) * 1.4;
      c.beginPath(); c.moveTo(x - 7, y - 3); c.quadraticCurveTo(x + 2, y - 5 + o, x + 9, y - 2 + o); c.lineTo(x + 12, y - 4 + o); c.lineTo(x + 11, y + o); c.lineTo(x + 12, y + 4 + o); c.lineTo(x + 9, y + 2 + o); c.quadraticCurveTo(x + 2, y + 5 + o, x - 7, y + 3); c.closePath();
      c.fillStyle = '#3a7fd5'; c.fill(); c.lineWidth = 0.7; c.strokeStyle = TRAIT; c.stroke();
      for (let k = 0; k < 3; k++) ovale(c, x - 1 + k * 3.4, y + o * 0.5, 1.4, 2.4, '#bfe6ff', 0);
      ovale(c, x - 7, y, 1.4, 3, '#ffffff', 0.5); rond(c, x - 4.4, y - 1, 1.4, '#ffffff', 0.4); rond(c, x - 4.4, y - 1, 0.6, TRAIT, 0);
    },
    onigiri(c, x, y, pose, t) { c.beginPath(); c.moveTo(x, y - 11); c.quadraticCurveTo(x + 7, y - 1, x + 5, y); c.lineTo(x - 5, y); c.quadraticCurveTo(x - 7, y - 1, x, y - 11); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 0.7; c.strokeStyle = TRAIT; c.stroke(); boite(c, x - 3, y - 4, 6, 4, 0.8, '#2a3a2a', 0); yeux(c, x, y - 6.6, 1.6, 0.7); },
    /* 🍪 l'objet à lancer de ce niveau : un macaron */
    macaron(c, x, y, t) { const cols = ['#ff9ad5', '#7bd389', '#ffd23f', '#c8a0ff'], col = cols[((Math.floor(t * 2) % 4) + 4) % 4]; ovale(c, x, y - 2, 5, 2.2, col); ovale(c, x, y + 2, 5, 2.2, col); boite(c, x - 4.4, y - 0.8, 8.8, 1.6, 0.8, '#fff6ea', 0.4); }
  };

  /* ---------------- les entrées d'étape ---------------- */
  const M = PB.MONUMENTS;
  const portes = {
    paris: { style: 'arche', texte: 'PARIS', col: '#2a4a9a', mur: '#eadfc6', deco: (D, c, R, x, sol, t) => { M.eiffel(c, x + 300, sol, 140, t, {}); M.arc(c, x - 10, sol, 50, t, {}); } },
    lille: { style: 'arche', texte: 'LILLE', col: '#c8232b', mur: '#f0dfb8', deco: (D, c, R, x, sol, t) => { M.beffroi(c, x + 300, sol, 150, t, {}); M.flamandes(c, x - 10, sol, 60, t, {}); } },
    newyork: { style: 'arche', texte: 'NEW YORK', col: '#2a2a3a', mur: '#ffd23f', deco: (D, c, R, x, sol, t) => { M.liberte(c, x + 300, sol, 110, t, {}); M.gratteCiel(c, x - 10, sol, 100, t, {}, 1); } },
    tokyo: { style: 'arche', texte: 'TOKYO', col: '#e8442e', mur: '#fff2f0', deco: (D, c, R, x, sol, t) => { M.tourTokyo(c, x + 300, sol, 140, t, {}); M.torii(c, x - 10, sol, 50, t, {}); } }
  };
  for (const id in portes) PB.facade(id, portes[id]);
  PB.dehors('paris', { ciel: ['#4fb4ff', '#ffeed8'], couches: [], sol: PB.SOLS.pavesParis });
  PB.dehors('lille', { ciel: ['#5ab0f0', '#fff2dc'], couches: [], sol: PB.SOLS.pavesLille });
  PB.dehors('newyork', { ciel: ['#4aa8f0', '#fff0dc'], couches: [], sol: PB.SOLS.trottoirNY });
  PB.dehors('tokyo', { ciel: ['#7ac0f8', '#fff0f0'], couches: [], sol: PB.SOLS.dallesTokyo });

  PB.pieges('paris', { cornet: S.pigeon, ballon: S.petanque, vol: S.pigeonVol, tombe: S.croissant });
  PB.pieges('lille', { cornet: S.moules, ballon: S.ballonRouge, vol: S.pigeonVoyageur, tombe: S.gaufre });
  PB.pieges('newyork', { cornet: S.hydrant, ballon: S.basket, vol: S.frisbee, tombe: S.bretzel });
  PB.pieges('tokyo', { cornet: S.chatSalut, ballon: S.daruma, vol: S.poissonVent, tombe: S.onigiri });
  PB.ajouterArme('macaron', { emoji: '🍪', txt: '🍪 Macarons ! Lance-les sur les farceurs', halo: 'rgba(255,154,213,0.45)', dessin: (c, x, y, t) => S.macaron(c, x, y, t) });

  Object.assign(PB.decors, {
    d_finVille(x, sol, t) { PB.pancarteFin(this, x, sol, 'A BIENTOT !', '#3a7fd5', t); }
  });

  /* ---------------- les mini-jeux ✏️ ---------------- */
  const PARIS = { ciel: '#5ab8ff', sol: '#d8d0c4' }, LILLE = { ciel: '#5ab0f0', sol: '#c8b8a8' }, NY = { ciel: '#3a6ab0', sol: '#9aa0aa' }, TOKYO = { ciel: '#ffc8dc', sol: '#e8e4ec' };
  const J = (fn, cfg, decor) => fn(Object.assign(cfg, decor));
  Object.assign(PB.MINIJEUX, {
    tourEiffel: J(PB.jeuEmpile, { titre: 'LA TOUR DE FER', emoji: '🗼', unite: 'ETAGES', bravo: 'TOUT LA-HAUT !', couleurs: ['#8e6e52', '#a8805e', '#7a5a42', '#9a7a5a'], sommet: '🚩' }, PARIS),
    baguettes: J(PB.jeuAttrape, { titre: 'LES BAGUETTES', emoji: '🥖', unite: 'BAGUETTES', panier: '🧺', objets: ['🥖', '🥐', '🥖'], bravo: 'CROUSTILLANT !' }, PARIS),
    peintre: J(PB.jeuViser, { titre: 'LE PETIT PEINTRE', emoji: '🎨', consigne: 'TOUCHE QUAND LE PINCEAU EST SOUS LE TABLEAU', unite: 'TABLEAUX', bravo: 'MAGNIFIQUE !', cible: '🖼️', curseur: '🖌️' }, PARIS),
    carillon: J(PB.jeuViser, { titre: 'LE CARILLON DU BEFFROI', emoji: '🔔', consigne: 'TOUCHE QUAND LE MAILLET EST SOUS LA CLOCHE', unite: 'CLOCHES', bravo: 'DING DONG !', cible: '🔔', curseur: '🔨' }, LILLE),
    braderie: J(PB.jeuAttrape, { titre: 'LA BRADERIE', emoji: '🧸', unite: 'TRESORS', panier: '🛍️', objets: ['🧸', '📚', '🎲', '🪀'], bravo: 'QUELLES TROUVAILLES !' }, LILLE),
    gaufres: J(PB.jeuEmpile, { titre: 'LA PILE DE GAUFRES', emoji: '🧇', unite: 'GAUFRES', bravo: 'MIAM !', couleurs: ['#e8b060', '#d8a050', '#f0c070', '#c89040'], sommet: '🍓' }, LILLE),
    taxi: J(PB.jeuTapeVite, { titre: 'LA COURSE EN TAXI', emoji: '🚕', consigne: 'TAPE TRES VITE POUR ARRIVER A L\'HEURE !', bravo: 'PILE A L\'HEURE !', rate: 'EN RETARD…', mode: 'course', perso: '🚕', but: '🏁' }, NY),
    hotdogs: J(PB.jeuAttrape, { titre: 'LES HOT-DOGS', emoji: '🌭', unite: 'HOT-DOGS', panier: '🧺', objets: ['🌭', '🥨', '🍎'] }, NY),
    panier: J(PB.jeuViser, { titre: 'LE PANIER DE BASKET', emoji: '🏀', consigne: 'TOUCHE QUAND LE BALLON EST SOUS LE PANIER', unite: 'PANIERS', bravo: 'PANIER !', cible: '🗑️', curseur: '🏀' }, NY),
    sushis: J(PB.jeuAttrape, { titre: 'LE TAPIS DE SUSHIS', emoji: '🍣', unite: 'SUSHIS', panier: '🍱', objets: ['🍣', '🍙', '🍤'], bravo: 'OISHII !' }, TOKYO),
    origami: J(PB.jeuEmpile, { titre: 'LA TOUR EN PAPIER', emoji: '🏮', unite: 'LANTERNES', bravo: 'TRES JOLI !', couleurs: ['#e8442e', '#ffd23f', '#ff9ad5', '#ffffff'], sommet: '🏮' }, TOKYO),
    trainRapide: J(PB.jeuTapeVite, { titre: 'LE TRAIN RAPIDE', emoji: '🚄', consigne: 'TAPE TRES VITE POUR ALLER PLUS VITE QUE LE VENT !', bravo: 'SUPER RAPIDE !', rate: 'TROP LENT…', mode: 'course', perso: '🚄', but: '🗻' }, TOKYO)
  });

  /* ---------------- la musique (inventée) ---------------- */
  PB.MUSIQUES.villes = {
    tempo: 124, lead: 'square', volLead: 0.05,
    melodie: ['E5 . D5 E5 F5 . E5 .', 'D5 . C5 D5 E5 . D5 .', 'C5 . B4 C5 D5 . G5 .', 'E5 - - . . . C5 .',
      'A5 . G5 F5 E5 . D5 .', 'G5 . F5 E5 D5 . C5 .', 'F5 . E5 . D5 . B4 .', 'C5 - - . . . . .'],
    basse: ['C3 . G3 . C3 . G3 .', 'G2 . D3 . G2 . D3 .', 'A2 . E3 . A2 . E3 .', 'C3 . G3 . C3 . G3 .',
      'F2 . C3 . F2 . C3 .', 'C3 . G3 . C3 . G3 .', 'G2 . D3 . G2 . D3 .', 'C3 . G3 . C3 . . .'],
    batterie: 'k . h . s . h .'
  };

  /* ---------------- les étapes ---------------- */
  const B = (x, y, w, look) => ({ x, y, w, type: 'bloc', look });
  const T = x => ({ x, w: 30, type: 'trampoline' });
  const E = { monde: 11, arme: 'macaron', musique: 'villes', couleurs: ['#3a7fd5', '#ffffff'] };
  const Z = (sol, motif, fond, bas) => ({ sol, motif, fond, bas });
  const zones = (sol, motifs, fond, bas) => PB.zones8(motifs.map(m => Z(sol, m, fond, bas)));
  const FIN = [{ type: 'd_finVille', x: 6300 }];

  PB.ajouterEtape(Object.assign({ id: 'paris', nom: 'Paris', ville: 'La ville lumière', emoji: '🗼', dialogue: [
    { qui: 'Fiston', texte: 'Paris ! Regarde, la tour Eiffel ! Elle est immense !' },
    { qui: 'Papa', texte: 'On va voir l\'Arc de triomphe, Notre-Dame, le Louvre et le Sacré-Cœur 🗺️' },
    { qui: 'Papa', texte: 'Si tu tombes dans la Seine, touche l\'écran pour nager !' },
    { qui: 'Fiston', texte: 'Attention aux pigeons et aux boules de pétanque qui roulent 😄' }
  ] }, E), {
    eauLibre: true, annonceEau: '🌊 Plouf dans la Seine ! Touche l\'écran pour nager',
    zones: zones('pavesParis', ['parisEiffel', 'parisSeine', 'parisLouvre', 'parisSeine', 'parisMontmartre', 'parisEiffel', 'parisNuit', 'parisNuit'], '#a8dcff', '#c0b8a8'),
    epreuves: [{ x: 1600, jeu: 'tourEiffel' }, { x: 3500, jeu: 'baguettes' }, { x: 4950, jeu: 'peintre' }],
    eaux: [{ x: 2300, w: 440 }, { x: 4100, w: 420 }],
    plateformes: [B(950, 126, 40, 'banc'), B(1300, 110, 36, 'kiosque'), T(2000), B(3000, 116, 40, 'banc'), B(3200, 98, 36, 'kiosque'), B(4700, 120, 40, 'banc'), T(5400), B(5800, 108, 36, 'kiosque')],
    dore: { x: 3218, h: 96 }, decors: FIN
  });

  /* le vélo pour la balade à Lille */
  const velo = (c, cx, pied, t) => {
    const a = t * 10;
    for (const s of [-1, 1]) { c.beginPath(); c.arc(cx + s * 8, pied - 5, 5, 0, Math.PI * 2); c.strokeStyle = TRAIT; c.lineWidth = 1.4; c.stroke(); trait(c, [cx + s * 8 + Math.cos(a) * 4, pied - 5 + Math.sin(a) * 4, cx + s * 8 - Math.cos(a) * 4, pied - 5 - Math.sin(a) * 4], '#8a8a8a', 0.5); }
    trait(c, [cx - 8, pied - 5, cx - 1, pied - 13, cx + 7, pied - 12, cx + 8, pied - 5], '#e8232b', 1.6); trait(c, [cx - 8, pied - 5, cx + 1, pied - 5, cx - 1, pied - 13], '#e8232b', 1.6);
    trait(c, [cx + 7, pied - 12, cx + 6, pied - 16, cx + 9, pied - 16], TRAIT, 1); boite(c, cx - 3.4, pied - 15, 5, 2, 1, TRAIT, 0);
    boite(c, cx + 8, pied - 14, 6, 4, 1, '#c98d4e', 0.5);
  };
  PB.ajouterEtape(Object.assign({ id: 'lille', nom: 'Lille', ville: 'La capitale des Flandres', emoji: '🔔', dialogue: [
    { qui: 'Papa', texte: 'Bienvenue à Lille ! Voici la Grand\'Place, la Vieille Bourse et le grand beffroi 🔔' },
    { qui: 'Fiston', texte: 'Et c\'est la braderie : il y a des stands partout !' },
    { qui: 'Papa', texte: 'Ensuite, balade à vélo jusqu\'à la Citadelle 🚲 Attention aux casseroles de moules qui sautent !' },
    { qui: 'Fiston', texte: 'Et après… une gaufre ! 🧇' }
  ] }, E), {
    monture: {
      dessin: velo, selle: 14,
      bonus(c, x, y, t) { c.save(); c.translate(x, y + 6); c.scale(0.6, 0.6); velo(c, 0, 0, t); c.restore(); },
      mots: [['🏂 Snowboard ! Fonce sur la piste', '🚲 Vélo ! En route pour la Citadelle'], ['🏂 Descente ! Saute sur les tremplins · ⬇ en l\'air = figure', '🚲 Pédale ! Saute les bosses · ⬇ en l\'air = figure'],
        ['❄️ Pas de snowboard : on s\'enfonce dans la neige…', '🐾 À pied, on avance tout doucement…'], ['SNOWBOARD RANGE', 'VELO RANGE !']]
    },
    zones: zones('pavesLille', ['lilleGrandPlace', 'lilleBeffroi', 'lilleBraderie', 'lilleOpera', 'lilleCitadelle', 'lilleCitadelle', 'lilleBraderie', 'lilleGrandPlace'], '#b0dcf8', '#b0a090'),
    epreuves: [{ x: 1550, jeu: 'carillon' }, { x: 2350, jeu: 'braderie' }, { x: 5450, jeu: 'gaufres' }],
    glisses: [{ x: 3100, w: 1500 }],
    plateformes: [B(950, 124, 40, 'stand'), B(1250, 108, 36, 'caisse'), B(1900, 120, 44, 'stand'), B(2800, 112, 36, 'stand'), B(4950, 104, 36, 'caisse'), B(5800, 120, 44, 'stand')],
    bonus: [{ x: 2960, h: 12, type: 'snowboard' }],
    dore: { x: 4968, h: 92 }, decors: FIN
  });

  PB.ajouterEtape(Object.assign({ id: 'newyork', nom: 'New York', ville: 'La grande pomme', emoji: '🗽', dialogue: [
    { qui: 'Fiston', texte: 'Waouh ! La statue de la Liberté ! Et des immeubles qui touchent les nuages !' },
    { qui: 'Papa', texte: 'Pour passer d\'un toit à l\'autre, on prend l\'hélicoptère 🚁 Ramasse-le avant le vide et touche l\'écran pour voler !' },
    { qui: 'Fiston', texte: 'Attention aux bouches d\'incendie, aux ballons de basket et aux frisbees !' }
  ] }, E), {
    zones: zones('trottoirNY', ['nyLiberte', 'nyGratteCiel', 'nyPont', 'nyGratteCiel', 'nyParc', 'nyGratteCiel', 'nyNuit', 'nyNuit'], '#b0dcf8', '#9aa0aa'),
    epreuves: [{ x: 1550, jeu: 'taxi' }, { x: 3600, jeu: 'hotdogs' }, { x: 5550, jeu: 'panier' }],
    vols: [{ x: 2300, w: 460 }, { x: 4500, w: 480 }],
    vol: {
      engin(c, cx, y, t) {
        const a = Math.sin(t * 40) * 12;
        trait(c, [cx - a, y - 46, cx + a, y - 46], '#5a5a6a', 0.8); trait(c, [cx, y - 46, cx, y - 42], '#5a5a6a', 0.8);
        boite(c, cx - 9, y - 42, 16, 8, 4, '#e8423f'); boite(c, cx - 6, y - 41, 6, 4, 1.5, '#bfe6ff', 0.4); trait(c, [cx + 6, y - 38, cx + 14, y - 39], '#e8423f', 1.4); rond(c, cx + 14, y - 40, 1.6, '#5a5a6a', 0.4);
        trait(c, [cx - 6, y - 33, cx + 5, y - 33], '#5a5a6a', 0.8); trait(c, [cx - 3, y - 34, cx - 3, y - 26], '#5a5a6a', 0.6); trait(c, [cx + 3, y - 34, cx + 3, y - 26], '#5a5a6a', 0.6);
      },
      bonus(c, x, y, t) { const a = Math.sin(t * 40) * 6; trait(c, [x - a, y - 8, x + a, y - 8], '#5a5a6a', 0.6); boite(c, x - 5, y - 6, 9, 6, 3, '#e8423f'); boite(c, x - 3, y - 5, 3, 3, 1, '#bfe6ff', 0); trait(c, [x + 4, y - 3, x + 8, y - 4], '#e8423f', 1); },
      vide(c, x, w, H, t) {
        const SOL = PB.CONFIG.SOL;
        c.fillStyle = '#3a4a6a'; c.fillRect(x, SOL - 6, w, H - SOL + 6);
        for (let k = 0; k < w; k += 14) { c.fillStyle = (k / 14) % 2 ? '#2a3450' : '#34405e'; c.fillRect(x + k, SOL + 4, 12, H - SOL); }
        for (let k = 6; k < w - 6; k += 26) { boite(c, x + k, SOL + 14 + (k % 3) * 2, 8, 3, 1.4, '#ffd23f', 0); }
        boite(c, x - 2, SOL - 10, 6, H, 1, '#8a94a4', 0); boite(c, x + w - 4, SOL - 10, 6, H, 1, '#8a94a4', 0);
      },
      mots: [['🧹 Balai de sorcière ! Tu vas pouvoir voler', '🚁 Hélicoptère ! Tu vas pouvoir voler au-dessus de la ville'], ['🧹 Décollage ! Touche l\'écran pour voler · gare aux ronces', '🚁 Décollage ! Touche l\'écran pour voler · ne descends pas trop bas'],
        ['😱 Pas de balai pour traverser le ravin !', '😱 Pas d\'hélicoptère pour passer d\'un toit à l\'autre !'], ['LES RONCES PIQUENT !', 'TROP BAS !']]
    },
    plateformes: [B(950, 124, 44, 'taxi'), B(1300, 110, 36, 'caisse'), B(1900, 122, 44, 'taxi'), B(3100, 112, 44, 'taxi'), B(3300, 96, 36, 'caisse'), B(5100, 120, 44, 'taxi'), B(5900, 108, 36, 'caisse')],
    bonus: [{ x: 2160, h: 12, type: 'balai' }, { x: 4360, h: 12, type: 'balai' }],
    dore: { x: 3318, h: 98 }, decors: FIN
  });

  /* le petit train rapide (Tokyo) */
  const train = (c, cx, pied, t) => {
    const b = Math.sin(t * 20) * 0.4;
    c.beginPath(); c.moveTo(cx - 16, pied - 3 + b); c.lineTo(cx - 16, pied - 13 + b); c.lineTo(cx + 6, pied - 13 + b); c.quadraticCurveTo(cx + 20, pied - 12 + b, cx + 22, pied - 3 + b); c.closePath();
    c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 0.7; c.strokeStyle = TRAIT; c.stroke();
    boite(c, cx - 16, pied - 7 + b, 37, 2, 0.6, '#3a7fd5', 0); boite(c, cx + 8, pied - 12 + b, 8, 3.4, 1.4, '#2a3a5a', 0);
    for (let k = 0; k < 3; k++) boite(c, cx - 13 + k * 7, pied - 11.6 + b, 4.4, 3, 1, '#bfe6ff', 0.3);
    for (const s of [-10, 0, 12]) rond(c, cx + s, pied - 1.6, 1.8, '#5a5a6a', 0.4);
  };
  PB.ajouterEtape(Object.assign({ id: 'tokyo', nom: 'Tokyo', ville: 'Au pays du soleil levant', emoji: '🗻', dialogue: [
    { qui: 'Papa', texte: 'Konnichiwa ! Nous voilà à Tokyo, au Japon 🇯🇵' },
    { qui: 'Fiston', texte: 'Il y a une tour rouge, une montagne enneigée et des cerisiers en fleurs !' },
    { qui: 'Papa', texte: 'On monte dans le train super rapide pour traverser la ville 🚄 Ramasse-le et accroche-toi !' },
    { qui: 'Fiston', texte: 'Et les petits chats qui font coucou, je les saute 😺' }
  ] }, E), {
    monture: {
      dessin: train, selle: 15,
      bonus(c, x, y, t) { c.save(); c.translate(x, y + 6); c.scale(0.5, 0.5); train(c, 0, 0, t); c.restore(); },
      mots: [['🏂 Snowboard ! Fonce sur la piste', '🚄 Train rapide ! Monte dedans et fonce'], ['🏂 Descente ! Saute sur les tremplins · ⬇ en l\'air = figure', '🚄 À toute vitesse ! Saute les obstacles · ⬇ en l\'air = figure'],
        ['❄️ Pas de snowboard : on s\'enfonce dans la neige…', '🐾 À pied, on avance tout doucement…'], ['SNOWBOARD RANGE', 'TERMINUS !']]
    },
    zones: zones('dallesTokyo', ['tokyoFuji', 'tokyoTemple', 'tokyoTour', 'tokyoTour', 'tokyoNeons', 'tokyoTemple', 'tokyoFuji', 'tokyoNeons'], '#c8e4fa', '#d0ccd8'),
    epreuves: [{ x: 1550, jeu: 'sushis' }, { x: 2400, jeu: 'origami' }, { x: 5500, jeu: 'trainRapide' }],
    glisses: [{ x: 3100, w: 1500 }],
    plateformes: [B(950, 122, 30, 'distributeur'), B(1300, 108, 36, 'caisse'), B(1950, 118, 30, 'distributeur'), B(2850, 110, 36, 'caisse'), B(4950, 102, 30, 'distributeur'), B(5850, 120, 36, 'caisse')],
    bonus: [{ x: 2960, h: 12, type: 'snowboard' }],
    dore: { x: 4963, h: 92 }, decors: FIN
  });

  /* ================= 🇬🇧 LONDRES ================= */
  Object.assign(S, {
    garde(c, x, sol, t) {
      const p = Math.sin(t * 8) > 0 ? 1 : 0;
      boite(c, x - 3, sol - 6, 2.4, 6 - p, 1, '#2a2a3a'); boite(c, x + 0.6, sol - 6, 2.4, 5 + p, 1, '#2a2a3a');
      boite(c, x - 4, sol - 14, 8, 9, 2, '#e8232b'); boite(c, x - 4, sol - 9, 8, 1.2, 0.5, '#ffffff', 0); for (let k = 0; k < 3; k++) rond(c, x, sol - 13 + k * 2.4, 0.5, '#ffd23f', 0);
      rond(c, x, sol - 16.4, 2.8, '#f2c8a0'); boite(c, x - 3.4, sol - 26, 6.8, 9, 3.2, '#1a1a24');
      rond(c, x - 1, sol - 16.4, 0.5, TRAIT, 0); rond(c, x + 1, sol - 16.4, 0.5, TRAIT, 0); trait(c, [x - 1, sol - 14.6, x + 1, sol - 14.6], TRAIT, 0.5);
    },
    balleCricket(c, x, cy, t) { rond(c, x, cy, 5.4, '#c8232b'); c.beginPath(); c.arc(x, cy, 5.4, t * 4, t * 4 + Math.PI); c.strokeStyle = '#ffffff'; c.lineWidth = 0.6; c.stroke(); rond(c, x - 1.8, cy - 2, 1.2, 'rgba(255,255,255,0.5)', 0); },
    parapluie(c, x, y, t) {
      const a = Math.sin(t * 5) * 0.2;
      c.save(); c.translate(x, y); c.rotate(a);
      c.beginPath(); c.moveTo(-9, 1); c.quadraticCurveTo(0, -10, 9, 1); for (let k = 3; k >= 0; k--) c.quadraticCurveTo(-9 + (k + 0.5) * 4.5, -1.6, -9 + k * 4.5, 1); c.fillStyle = '#2a2a3a'; c.fill(); c.lineWidth = 0.7; c.strokeStyle = TRAIT; c.stroke();
      trait(c, [0, -1, 0, 8], '#7a5a3a', 0.9); c.beginPath(); c.arc(-1.4, 8, 1.4, 0, Math.PI); c.stroke();
      c.restore();
    },
    tasseThe(c, x, y, pose, t) { boite(c, x - 4.5, y - 7, 9, 7, 2.6, '#ffffff'); boite(c, x - 3.6, y - 7, 7.2, 1.4, 0.6, '#c87a4a', 0); c.beginPath(); c.arc(x + 5, y - 4, 2, -1.4, 1.4); c.strokeStyle = TRAIT; c.lineWidth = 0.8; c.stroke(); ovale(c, x, y, 6, 1.4, '#ffffff', 0.5); for (let k = 0; k < 2; k++) trait(c, [x - 1 + k * 2, y - 9, x - 2 + k * 2 + Math.sin(t * 4 + k), y - 13], 'rgba(200,200,210,0.7)', 0.5); }
  });
  PB.facade('londres', { style: 'arche', texte: 'LONDRES', col: '#e8232b', mur: '#d8ccb0', deco: (D, c, R, x, sol, t) => { M.bigBen(c, x + 300, sol, 150, t, {}); M.cabine(c, x - 10, sol, 40, t, {}); } });
  PB.dehors('londres', { ciel: ['#6aa8e0', '#f0ece0'], couches: [], sol: PB.SOLS.pavesLondres });
  PB.pieges('londres', { cornet: S.garde, ballon: S.balleCricket, vol: S.parapluie, tombe: S.tasseThe });
  const LONDRES = { ciel: '#8ab0d8', sol: '#c8c4bc' };
  Object.assign(PB.MINIJEUX, {
    heureDuThe: J(PB.jeuAttrape, { titre: 'L\'HEURE DU THE', emoji: '☕', unite: 'BISCUITS', panier: '☕', objets: ['🍪', '🧁', '🍰'], bravo: 'DELICIEUX !' }, LONDRES),
    grandeHorloge: J(PB.jeuViser, { titre: 'LA GRANDE HORLOGE', emoji: '🕰️', consigne: 'TOUCHE QUAND L\'AIGUILLE EST SOUS LA CLOCHE', unite: 'COUPS', bravo: 'BONG !', cible: '🔔', curseur: '🕰️' }, LONDRES),
    busEtages: J(PB.jeuEmpile, { titre: 'LE BUS A ETAGES', emoji: '🚌', unite: 'ETAGES', bravo: 'QUEL GRAND BUS !', couleurs: ['#e8232b', '#c8232b', '#ff4a4a', '#e8232b'], sommet: '🎩' }, LONDRES)
  });
  /* le bus rouge à étage, sur lequel on monte */
  const bus = (c, cx, pied, t) => {
    const b = Math.sin(t * 14) * 0.4;
    boite(c, cx - 18, pied - 22 + b, 36, 19, 4, '#e8232b');
    for (const r of [19, 11]) for (let k = 0; k < 4; k++) boite(c, cx - 15 + k * 8.4, pied - r + b, 6, 4.4, 1.2, '#d8eef8', 0.3);
    boite(c, cx - 18, pied - 13.4 + b, 36, 1.2, 0, '#f6ecd0', 0);
    for (const s of [-1, 1]) { rond(c, cx + s * 11, pied - 3, 3, '#2a2a3a', 0.5); rond(c, cx + s * 11, pied - 3, 1.2, '#c8c8c8', 0); }
  };
  PB.ajouterEtape(Object.assign({ id: 'londres', nom: 'Londres', ville: 'De l\'autre côté de la Manche', emoji: '🎡', dialogue: [
    { qui: 'Papa', texte: 'Hello ! Nous voilà à Londres, en Angleterre 🇬🇧' },
    { qui: 'Fiston', texte: 'Regarde la grande horloge, le pont qui s\'ouvre et la grande roue au bord de la rivière !' },
    { qui: 'Papa', texte: 'On monte sur le toit du bus rouge à étage pour visiter 🚌 Ramasse-le et accroche-toi !' },
    { qui: 'Fiston', texte: 'Attention aux gardes au grand chapeau, aux parapluies et aux tasses de thé qui tombent ☕' }
  ] }, E), {
    monture: {
      dessin: bus, selle: 24,
      bonus(c, x, y, t) { c.save(); c.translate(x, y + 6); c.scale(0.45, 0.45); bus(c, 0, 0, t); c.restore(); },
      mots: [['🏂 Snowboard ! Fonce sur la piste', '🚌 Bus à étage ! Grimpe sur le toit'], ['🏂 Descente ! Saute sur les tremplins · ⬇ en l\'air = figure', '🚌 En route ! Saute les obstacles · ⬇ en l\'air = figure'],
        ['❄️ Pas de snowboard : on s\'enfonce dans la neige…', '🐾 À pied, on avance tout doucement…'], ['SNOWBOARD RANGE', 'TERMINUS !']]
    },
    zones: zones('pavesLondres', ['londresBigBen', 'londresTamise', 'londresEye', 'londresPalais', 'londresBrouillard', 'londresBigBen', 'londresTamise', 'londresBrouillard'], '#b8d4ee', '#a8a49c'),
    epreuves: [{ x: 1550, jeu: 'heureDuThe' }, { x: 2400, jeu: 'grandeHorloge' }, { x: 5500, jeu: 'busEtages' }],
    glisses: [{ x: 3100, w: 1500 }],
    plateformes: [B(950, 124, 40, 'banc'), B(1300, 108, 36, 'kiosque'), B(1950, 120, 40, 'banc'), B(2850, 110, 36, 'kiosque'), B(4950, 102, 36, 'kiosque'), B(5850, 120, 40, 'banc')],
    bonus: [{ x: 2960, h: 12, type: 'snowboard' }],
    dore: { x: 4968, h: 92 }, decors: FIN
  });

  /* ---------------- les boss de fin ✏️ ---------------- */
  Object.assign(PB.BOSS, {
    paris:   { nom: 'Le Pigeon Géant', forme: 'oeuf', col: '#9a9ab0', col2: '#c8c8dc', acc: ['bec', 'ailes', 'moustache'], proj: { forme: 'goutte', col: '#e8b060', col2: '#c98d4e' } },
    lille:   { nom: 'Le Géant du Carnaval', forme: 'oeuf', col: '#3a5fd1', col2: '#ffe066', acc: ['chapeauHaut', 'moustache', 'bras'], proj: { forme: 'carre', col: '#e8b060', col2: '#c98d4e' } },
    newyork: { nom: 'Le Taxi Klaxon', forme: 'carre', col: '#ffd23f', col2: '#2a2a3a', acc: ['casquette', 'lunettes'], proj: { forme: 'rond', col: '#2a2a3a', col2: '#8a8a94' } },
    londres: { nom: 'Le Brouillard Farceur', forme: 'nuage', col: '#b8c0cc', col2: '#e8ecf2', acc: ['moustache'], proj: { forme: 'goutte', col: '#5a9ad8' } },
    tokyo:   { nom: 'Le Dragon de Papier', forme: 'goutte', col: '#e8442e', col2: '#ffd23f', acc: ['cornes', 'moustache', 'ecailles', 'queue'], proj: { forme: 'rond', col: '#ffb3d1', col2: '#ffffff' } }
  });
})();

/* =========================================================
   NIVEAU 10 · LES VACANCES 🏝️  ✏️
   Étapes : la plage (on nage dans la mer), la fête foraine
   (trampolines), la montagne en hiver (snowboard), l'île aux
   volcans, les fonds marins (on nage partout !) et le camping
   (balade à vélo).
   Les décors (plage, grande roue, volcans…) sont dans mondes-plus.js
   ========================================================= */
window.PB = window.PB || {};
(function () {
  const { rond, ovale, boite, poly, trait, yeux, sourire, joues, TRAIT } = PB.dx;

  /* ---------------- les petits adversaires (4 par étape) ✏️ ----------------
     cornet(c, x, sol, t) = au sol · ballon(c, x, cy, t) = rebondit
     vol(c, x, y, t) = à hauteur de tête · tombe(c, x, y, pose, t) = tombe du ciel */
  const S = {
    /* 🏖️ la plage */
    crabe(c, x, sol, t) {
      const p = Math.sin(t * 8) * 1.2;
      for (const s of [-1, 1]) { trait(c, [x + s * 4, sol - 4, x + s * 8, sol], TRAIT, 0.8); trait(c, [x + s * 5, sol - 8, x + s * 9, sol - 12 + p], '#e8423f', 1.6); rond(c, x + s * 9.5, sol - 13 + p, 2.4, '#e8423f'); }
      ovale(c, x, sol - 6, 7, 4.5, '#ff5a4a'); trait(c, [x - 2, sol - 10, x - 2, sol - 13], TRAIT, 0.6); trait(c, [x + 2, sol - 10, x + 2, sol - 13], TRAIT, 0.6);
      rond(c, x - 2, sol - 13.5, 1.4, '#ffffff', 0.4); rond(c, x + 2, sol - 13.5, 1.4, '#ffffff', 0.4); rond(c, x - 1.8, sol - 13.4, 0.6, TRAIT, 0); rond(c, x + 2.2, sol - 13.4, 0.6, TRAIT, 0); sourire(c, x, sol - 6, 1.6);
    },
    ballonPlage(c, x, cy, t) {
      rond(c, x, cy, 6, '#ffffff');
      c.save(); c.beginPath(); c.arc(x, cy, 6, 0, Math.PI * 2); c.clip();
      const cols = ['#e8423f', '#ffd23f', '#3a9ad8'];
      for (let k = 0; k < 3; k++) { const a = t * 3 + k * 2.09; c.beginPath(); c.moveTo(x, cy); c.arc(x, cy, 7, a, a + 0.9); c.closePath(); c.fillStyle = cols[k]; c.fill(); }
      c.restore(); c.beginPath(); c.arc(x, cy, 6, 0, Math.PI * 2); c.lineWidth = 0.7; c.strokeStyle = TRAIT; c.stroke(); rond(c, x - 2, cy - 2.5, 1.4, 'rgba(255,255,255,0.7)', 0);
    },
    mouette(c, x, y, t) {
      const a = Math.sin(t * 10) * 4;
      poly(c, [x - 2, y, x - 10, y - 3 - a, x - 6, y + 1], '#e8eef4'); poly(c, [x + 2, y, x + 10, y - 3 - a, x + 6, y + 1], '#e8eef4');
      ovale(c, x, y + 1, 5, 3.2, '#ffffff'); rond(c, x - 4, y - 1, 2.6, '#ffffff'); poly(c, [x - 6.4, y - 1, x - 9, y - 0.2, x - 6.4, y + 0.4], '#ffb02a', 0.4);
      rond(c, x - 4.6, y - 1.6, 0.6, TRAIT, 0);
    },
    coco(c, x, y, pose, t) { rond(c, x, y - 5, 5, '#7a4a2a'); rond(c, x - 1.6, y - 6.5, 0.8, '#3a2214', 0); rond(c, x + 1, y - 6.8, 0.8, '#3a2214', 0); rond(c, x - 0.3, y - 4.6, 0.8, '#3a2214', 0); if (pose) ovale(c, x, y - 0.5, 6, 1.2, 'rgba(0,0,0,0.15)', 0); },
    /* 🎡 la fête foraine */
    autoTampon(c, x, sol, t) {
      ovale(c, x, sol - 3, 9, 3.4, '#2a2a3a'); boite(c, x - 8, sol - 10, 16, 7, 3.4, '#5ac8ff'); boite(c, x - 3, sol - 13, 7, 4, 2, '#ff5a7a');
      trait(c, [x + 2, sol - 13, x + 2, sol - 26], '#8a94a4', 0.7); rond(c, x + 2, sol - 26, 1, Math.sin(t * 10) > 0 ? '#ffe066' : '#ff9a3c', 0);
      yeux(c, x - 4, sol - 7, 2.4, 1.2); rond(c, x + 6, sol - 6, 1.2, '#ffe066', 0.4);
    },
    chamboule(c, x, cy, t) { rond(c, x, cy, 5.6, '#ff9ad5'); for (let k = 0; k < 3; k++) trait(c, [x - 5, cy - 2 + k * 2.2, x + 5, cy - 2 + k * 2.2], 'rgba(255,255,255,0.7)', 0.8); yeux(c, x, cy - 1, 2, 1.1); },
    baudruche(c, x, y, t) { trait(c, [x, y + 6, x + Math.sin(t * 3) * 2, y + 14], '#8a8a8a', 0.5); ovale(c, x, y, 5.4, 6.4, '#ff5a7a'); poly(c, [x - 1.4, y + 7.4, x, y + 6, x + 1.4, y + 7.4], '#ff5a7a', 0.4); rond(c, x - 2, y - 2.4, 1.4, 'rgba(255,255,255,0.6)', 0); },
    pommeAmour(c, x, y, pose, t) { trait(c, [x, y - 9, x, y - 16], '#e8d0a0', 1.2); rond(c, x, y - 5, 5, '#e8232b'); rond(c, x - 1.8, y - 7, 1.4, 'rgba(255,255,255,0.6)', 0); },
    /* 🏔️ la montagne en hiver */
    petitBonhomme(c, x, sol, t) {
      rond(c, x, sol - 6, 6, '#ffffff'); rond(c, x, sol - 15, 4.4, '#ffffff'); boite(c, x - 4, sol - 21, 8, 3, 1.5, '#e8423f'); rond(c, x, sol - 22, 1.6, '#ffffff', 0.4);
      yeux(c, x, sol - 16, 1.6, 0.9); poly(c, [x, sol - 14.5, x + 4.5, sol - 14, x, sol - 13.2], '#ff8a2a', 0.4); trait(c, [x - 5, sol - 9, x - 10, sol - 13 + Math.sin(t * 4)], '#7a4a2a', 0.9);
    },
    bouleNeige(c, x, cy, t) { rond(c, x, cy, 6, '#ffffff'); rond(c, x - 2, cy - 2, 2, '#eef6ff', 0); rond(c, x + 2.4, cy + 1.6, 1.2, '#d8e8f8', 0); },
    rougeGorge(c, x, y, t) {
      const a = Math.sin(t * 12) * 3;
      poly(c, [x, y - 1, x + 3, y - 6 - a, x + 5, y], '#7a5a3a'); ovale(c, x, y, 5, 4, '#8a6a4a'); ovale(c, x - 2, y + 1, 3, 2.6, '#ff6a3a', 0); rond(c, x - 3.6, y - 2.2, 2.6, '#8a6a4a');
      poly(c, [x - 6, y - 2.4, x - 7.6, y - 1.8, x - 6, y - 1.2], '#ffb02a', 0.3); rond(c, x - 4.2, y - 2.6, 0.6, TRAIT, 0); poly(c, [x + 4, y, x + 8, y - 2, x + 7.4, y + 1.4], '#7a5a3a');
    },
    glacon(c, x, y, pose, t) { poly(c, [x - 4, y - 14, x + 4, y - 14, x + 1, y], '#cfeaff'); poly(c, [x - 2.4, y - 13, x - 0.6, y - 13, x - 0.4, y - 5], 'rgba(255,255,255,0.8)', 0); },
    /* 🌋 les volcans */
    rocherLave(c, x, sol, t) {
      boite(c, x - 7, sol - 13, 14, 13, 5, '#5a4a4a'); for (let k = 0; k < 3; k++) trait(c, [x - 5 + k * 4, sol - 2, x - 4 + k * 4, sol - 9], Math.sin(t * 3 + k) > 0 ? '#ff7a2a' : '#ffb02a', 1);
      yeux(c, x, sol - 8, 2.6, 1.3); trait(c, [x - 4, sol - 11.5, x - 1, sol - 10.5], TRAIT, 0.6); trait(c, [x + 4, sol - 11.5, x + 1, sol - 10.5], TRAIT, 0.6);
    },
    bouleLave(c, x, cy, t) { rond(c, x, cy, 6, '#ff7a2a'); rond(c, x - 1, cy - 1, 3.6, '#ffd23f', 0); rond(c, x - 2, cy - 2.4, 1.2, '#fff6b0', 0); for (let k = 0; k < 3; k++) rond(c, x + 6 + k * 2.4, cy + Math.sin(t * 9 + k) * 1.2, 1.4 - k * 0.4, 'rgba(255,140,40,0.6)', 0); },
    fumee(c, x, y, t) { for (let k = 0; k < 3; k++) rond(c, x - 4 + k * 4, y + Math.sin(t * 4 + k) * 1.2, 4.2 - Math.abs(k - 1), '#8a8090'); yeux(c, x, y - 0.6, 2.2, 1.1); joues(c, x, y + 1.6, 3.6); },
    pierreLave(c, x, y, pose, t) { boite(c, x - 4.6, y - 9, 9.2, 8, 3.4, '#4a3a3a'); trait(c, [x - 2, y - 7, x + 1, y - 4], Math.sin(t * 6) > 0 ? '#ff7a2a' : '#ffd23f', 0.9); if (!pose) for (let k = 1; k < 4; k++) rond(c, x, y - 9 - k * 4, 1.6 - k * 0.3, 'rgba(255,140,40,0.5)', 0); },
    /* 🐠 les fonds marins */
    oursin(c, x, sol, t) { for (let k = 0; k < 12; k++) { const a = Math.PI + k * Math.PI / 11; trait(c, [x, sol - 4, x + Math.cos(a) * 10, sol - 4 + Math.sin(a) * 10], '#3a2a5a', 0.8); } ovale(c, x, sol - 4, 6, 4.4, '#6a4a8a'); yeux(c, x, sol - 5, 2.2, 1.1); },
    poissonGlobe(c, x, cy, t) { for (let k = 0; k < 10; k++) { const a = k * 0.63; trait(c, [x + Math.cos(a) * 5, cy + Math.sin(a) * 5, x + Math.cos(a) * 7.6, cy + Math.sin(a) * 7.6], '#c8a040', 0.7); } rond(c, x, cy, 6, '#ffd860'); ovale(c, x, cy + 2.4, 4, 2.4, '#fff6d0', 0); yeux(c, x - 1, cy - 1.4, 2.4, 1.2); rond(c, x - 1, cy + 1.6, 0.9, '#ff7a6a', 0.4); },
    meduse(c, x, y, t) { for (let i = -2; i <= 2; i++) trait(c, [x + i * 1.8, y + 1, x + i * 1.8 + Math.sin(t * 5 + i) * 1.6, y + 9], '#ff9ad5', 0.7); c.beginPath(); c.arc(x, y + 1, 6, Math.PI, 0); c.quadraticCurveTo(x, y + 3, x - 6, y + 1); c.fillStyle = 'rgba(255,154,213,0.9)'; c.fill(); c.lineWidth = 0.7; c.strokeStyle = TRAIT; c.stroke(); yeux(c, x, y - 1.4, 2, 1); },
    coquillage(c, x, y, pose, t) { c.beginPath(); c.moveTo(x - 5, y - 1); c.quadraticCurveTo(x - 5, y - 9, x, y - 9); c.quadraticCurveTo(x + 5, y - 9, x + 5, y - 1); c.closePath(); c.fillStyle = '#ffb8a0'; c.fill(); c.lineWidth = 0.7; c.strokeStyle = TRAIT; c.stroke(); for (let k = -2; k <= 2; k++) trait(c, [x, y - 1, x + k * 2.2, y - 8], 'rgba(200,100,80,0.6)', 0.5); },
    /* ⛺ le camping */
    herisson(c, x, sol, t) { c.beginPath(); c.moveTo(x - 8, sol); for (let k = 0; k <= 8; k++) { const a = Math.PI + k * Math.PI / 8; c.lineTo(x + Math.cos(a) * (k % 2 ? 9 : 6.5), sol - 1 + Math.sin(a) * (k % 2 ? 9 : 6.5)); } c.closePath(); c.fillStyle = '#7a5a3a'; c.fill(); c.lineWidth = 0.7; c.strokeStyle = TRAIT; c.stroke(); ovale(c, x - 7, sol - 3, 3.4, 2.4, '#e8c8a0'); rond(c, x - 10, sol - 3, 0.9, TRAIT, 0); rond(c, x - 7, sol - 4, 0.6, TRAIT, 0); },
    pommePin(c, x, cy, t) { ovale(c, x, cy, 4.6, 6.4, '#a8703c', 0.7, t * 3); for (let k = 0; k < 4; k++) trait(c, [x - 3.4, cy - 4 + k * 2.6, x + 3.4, cy - 3 + k * 2.6], '#6a4024', 0.6); },
    moustique(c, x, y, t) { const a = Math.sin(t * 30) * 2; ovale(c, x - 2, y - 3 - a, 3, 1.6, 'rgba(220,240,255,0.85)', 0.4); ovale(c, x + 2, y - 3 + a, 3, 1.6, 'rgba(220,240,255,0.85)', 0.4); ovale(c, x, y, 4, 2.4, '#5a5a6a'); trait(c, [x - 4, y, x - 8, y + 1], TRAIT, 0.5); yeux(c, x - 2, y - 0.6, 1.2, 0.8); },
    gland(c, x, y, pose, t) { ovale(c, x, y - 4, 3.6, 4.4, '#c8904a'); c.beginPath(); c.arc(x, y - 7, 4.2, Math.PI, 0); c.closePath(); c.fillStyle = '#7a5030'; c.fill(); c.lineWidth = 0.6; c.strokeStyle = TRAIT; c.stroke(); trait(c, [x, y - 11, x + 1, y - 13], '#5a3a20', 0.8); },
    /* 🏐 l'objet à lancer de ce niveau */
    ballonJet(c, x, y, t) { S.ballonPlage(c, x, y, t * 2); }
  };

  /* ---------------- les entrées d'étape ---------------- */
  const M = PB.MONUMENTS;
  const portes = {
    plage: { style: 'arche', texte: 'LA PLAGE', col: '#3a9ad8', mur: '#f8e0a0', deco: (D, c, R, x, sol, t) => { M.parasol(c, x + 20, sol, 40, t, {}, 0); M.chateauSable(c, x + 250, sol, 30, t, {}); M.parasol(c, x + 300, sol, 36, t, {}, 1); } },
    foraine: { style: 'arche', texte: 'FETE FORAINE', col: '#e8423f', mur: '#ffd23f', deco: (D, c, R, x, sol, t) => { M.grandeRoue(c, x + 290, sol, 120, t, {}); M.chapiteau(c, x - 10, sol, 60, t, {}); } },
    montagneHiver: { style: 'arche', texte: 'LES PISTES', col: '#3a7fd5', mur: '#ffffff', deco: (D, c, R, x, sol, t) => { M.chalet(c, x + 290, sol, 56, t, {}); M.chalet(c, x - 10, sol, 40, t, {}); } },
    volcans: { style: 'arche', texte: 'ILE AUX VOLCANS', col: '#ff7a2a', mur: '#5a4a4a', deco: (D, c, R, x, sol, t) => { M.volcanFume(c, x + 300, sol, 70, t, {}); } },
    fondsMarins: { style: 'arche', texte: 'FONDS MARINS', col: '#1a8ad0', mur: '#f8e0a0', deco: (D, c, R, x, sol, t) => { M.phare(c, x + 290, sol, 110, t, {}); M.parasol(c, x, sol, 36, t, {}, 2); } },
    camping: { style: 'arche', texte: 'CAMPING', col: '#2f8a5a', mur: '#a8703c', deco: (D, c, R, x, sol, t) => { M.tente(c, x + 10, sol, 40, t, {}, 0); M.tente(c, x + 270, sol, 44, t, {}, 1); M.feuCamp(c, x + 320, sol, 18, t, {}); } }
  };
  for (const id in portes) PB.facade(id, portes[id]);
  PB.dehors('plage', { ciel: ['#3ab4ff', '#fff0c8'], couches: [], sol: PB.SOLS.plage });
  PB.dehors('foraine', { ciel: ['#5ab8ff', '#fff0d8'], couches: [], sol: PB.SOLS.plage });
  PB.dehors('montagneHiver', { ciel: ['#4aa8f0', '#f2f8ff'], couches: [], sol: PB.SOLS.pistePoudreuse });
  PB.dehors('volcans', { ciel: ['#ff8a5a', '#fff0c8'], couches: [], sol: PB.SOLS.rocheVolcan });
  PB.dehors('fondsMarins', { ciel: ['#2aa8f8', '#fff4d8'], couches: [], sol: PB.SOLS.plage });
  PB.dehors('camping', { ciel: ['#4fbaff', '#fff3cf'], couches: [], sol: PB.SOLS.campHerbe });

  PB.pieges('plage', { cornet: S.crabe, ballon: S.ballonPlage, vol: S.mouette, tombe: S.coco });
  PB.pieges('foraine', { cornet: S.autoTampon, ballon: S.chamboule, vol: S.baudruche, tombe: S.pommeAmour });
  PB.pieges('montagneHiver', { cornet: S.petitBonhomme, ballon: S.bouleNeige, vol: S.rougeGorge, tombe: S.glacon });
  PB.pieges('volcans', { cornet: S.rocherLave, ballon: S.bouleLave, vol: S.fumee, tombe: S.pierreLave });
  PB.pieges('fondsMarins', { cornet: S.oursin, ballon: S.poissonGlobe, vol: S.meduse, tombe: S.coquillage });
  PB.pieges('camping', { cornet: S.herisson, ballon: S.pommePin, vol: S.moustique, tombe: S.gland });
  PB.ajouterArme('ballonPlage', { emoji: '🏐', txt: '🏐 Ballons de plage ! Lance-les sur les farceurs', halo: 'rgba(90,200,255,0.45)', dessin: (c, x, y, t) => S.ballonJet(c, x, y, t) });

  /* la fin de chaque étape : une pancarte */
  Object.assign(PB.decors, {
    d_finVacances(x, sol, t) { PB.pancarteFin(this, x, sol, 'BONNES VACANCES', '#ff7a3c', t); }
  });

  /* ---------------- les mini-jeux ✏️ (avec les moules de mondes.js) ---------------- */
  const PLAGE = { ciel: '#5ac0ff', sol: '#f4d898' }, FETE = { ciel: '#3a2a7a', sol: '#c8a070' }, NEIGE = { ciel: '#8ac8f0', sol: '#ffffff' },
    VOLCAN = { ciel: '#ff9a6a', sol: '#5a4a4a' }, MER = { ciel: '#1a8ad0', sol: '#f0dca0' }, CAMP = { ciel: '#4fbaff', sol: '#7ad86a' };
  const J = (fn, cfg, decor) => fn(Object.assign(cfg, decor));
  Object.assign(PB.MINIJEUX, {
    chateauSable: J(PB.jeuEmpile, { titre: 'LE CHATEAU DE SABLE', emoji: '🏰', unite: 'ETAGES', bravo: 'QUEL CHATEAU !', couleurs: ['#f0d08a', '#e8c070', '#f8e0a0', '#d8b468'], sommet: '🚩' }, PLAGE),
    coquillages: J(PB.jeuAttrape, { titre: 'LES COQUILLAGES', emoji: '🐚', unite: 'COQUILLAGES', panier: '🪣', objets: ['🐚', '🦀', '⭐', '🐚'] }, PLAGE),
    glaces: J(PB.jeuAttrape, { titre: 'LES GLACES', emoji: '🍦', unite: 'GLACES', panier: '🧺', objets: ['🍦', '🍧', '🍨'], bravo: 'MIAM !' }, PLAGE),
    pecheCanards: J(PB.jeuViser, { titre: 'LA PECHE AUX CANARDS', emoji: '🦆', consigne: 'TOUCHE QUAND LA CANNE EST SOUS LE CANARD', unite: 'CANARDS', bravo: 'PECHE !', cible: '🦆', curseur: '🎣' }, FETE),
    tirBallons: J(PB.jeuViser, { titre: 'LE TIR AUX BALLONS', emoji: '🎈', consigne: 'TOUCHE QUAND LA FLECHETTE EST SOUS LE BALLON', unite: 'BALLONS', bravo: 'POP !', cible: '🎈', curseur: '🎯' }, FETE),
    barbeAPapa: J(PB.jeuTapeVite, { titre: 'LA BARBE A PAPA', emoji: '🍭', consigne: 'TAPE TRES VITE POUR FAIRE TOURNER LE SUCRE !', bravo: 'ENORME !', rate: 'TOUTE PETITE…', mode: 'monte', perso: '🍭', but: '☁️' }, FETE),
    slalom: J(PB.jeuViser, { titre: 'LE SLALOM', emoji: '⛷️', consigne: 'TOUCHE QUAND LE SKIEUR EST SOUS LE DRAPEAU', unite: 'PORTES', bravo: 'BIEN PASSE !', cible: '🚩', curseur: '⛷️' }, NEIGE),
    bonhommeNeige: J(PB.jeuEmpile, { titre: 'LE BONHOMME DE NEIGE', emoji: '⛄', unite: 'BOULES', bravo: 'IL EST GEANT !', couleurs: ['#ffffff', '#f2f8ff', '#e8f2fc', '#ffffff'], sommet: '🎩' }, NEIGE),
    chocolatChaud: J(PB.jeuAttrape, { titre: 'LE CHOCOLAT CHAUD', emoji: '☕', unite: 'GUIMAUVES', panier: '☕', objets: ['🍬', '🍪', '🧁'], bravo: 'TOUT CHAUD !' }, NEIGE),
    geyser: J(PB.jeuTapeVite, { titre: 'LE GEYSER', emoji: '💨', consigne: 'TAPE TRES VITE POUR FAIRE JAILLIR L\'EAU !', bravo: 'PSCHHHT !', rate: 'PLOUF…', mode: 'monte', perso: '💦', but: '☁️' }, VOLCAN),
    fruitsIle: J(PB.jeuAttrape, { titre: 'LES FRUITS DE L\'ILE', emoji: '🍍', unite: 'FRUITS', panier: '🧺', objets: ['🍍', '🥭', '🍌', '🥥'] }, VOLCAN),
    pierresPonce: J(PB.jeuEmpile, { titre: 'LA TOUR DE PIERRES', emoji: '🪨', unite: 'PIERRES', bravo: 'SOLIDE !', couleurs: ['#7a6a6a', '#5a4a4a', '#8a7a70', '#6a5a5a'], sommet: '🌺' }, VOLCAN),
    tresor: J(PB.jeuViser, { titre: 'LE TRESOR ENGLOUTI', emoji: '💎', consigne: 'TOUCHE QUAND LE PLONGEUR EST SOUS LE COFFRE', unite: 'COFFRES', bravo: 'TRESOR !', cible: '🧰', curseur: '🤿' }, MER),
    perles: J(PB.jeuAttrape, { titre: 'LES PERLES', emoji: '🦪', unite: 'PERLES', panier: '🦪', objets: ['⚪', '💎', '🐚'] }, MER),
    remonter: J(PB.jeuTapeVite, { titre: 'REMONTER A LA SURFACE', emoji: '🫧', consigne: 'TAPE TRES VITE POUR NAGER VERS LE HAUT !', bravo: 'DE L\'AIR !', rate: 'ENCORE UN PEU…', mode: 'monte', perso: '🤿', but: '☀️' }, MER),
    tente: J(PB.jeuEmpile, { titre: 'MONTER LA TENTE', emoji: '⛺', unite: 'PIQUETS', bravo: 'BIEN MONTEE !', couleurs: ['#ff7a3c', '#3fa8d8', '#7bd389', '#ffd23f'], sommet: '⛺' }, CAMP),
    guimauves: J(PB.jeuViser, { titre: 'LES GUIMAUVES GRILLEES', emoji: '🔥', consigne: 'TOUCHE QUAND LA GUIMAUVE EST AU-DESSUS DU FEU', unite: 'GUIMAUVES', bravo: 'DOREE !', cible: '🔥', curseur: '🍡' }, CAMP),
    pecheLac: J(PB.jeuAttrape, { titre: 'LA PECHE AU LAC', emoji: '🐟', unite: 'POISSONS', panier: '🪣', objets: ['🐟', '🐠', '🐡'] }, CAMP)
  });

  /* ---------------- la musique (inventée) ---------------- */
  PB.MUSIQUES.vacances = {
    tempo: 138, lead: 'triangle', volLead: 0.1,
    melodie: ['G4 . C5 . E5 . G5 .', 'A5 . G5 . E5 . C5 .', 'F5 . A5 . F5 . D5 .', 'E5 - - . D5 . C5 .',
      'G4 . C5 . E5 . G5 .', 'A5 . C6 . A5 . F5 .', 'G5 . E5 . D5 . B4 .', 'C5 - - . . . G4 .'],
    basse: ['C3 . G3 . E3 . G3 .', 'F2 . C3 . A2 . C3 .', 'D3 . A3 . F3 . A3 .', 'C3 . G3 . E3 . G3 .',
      'C3 . G3 . E3 . G3 .', 'F2 . C3 . A2 . C3 .', 'G2 . D3 . B2 . D3 .', 'C3 . G3 . C3 . . .'],
    batterie: 'k . h s k k s h'
  };

  /* ---------------- les étapes ---------------- */
  const B = (x, y, w, look) => ({ x, y, w, type: 'bloc', look });
  const T = x => ({ x, w: 30, type: 'trampoline' });
  const E = { monde: 10, arme: 'ballonPlage', musique: 'vacances', couleurs: ['#ff7a3c', '#ffffff'] };
  const Z = (sol, motif, fond, bas) => ({ sol, motif, fond, bas });
  const zones = (sol, motifs, fond, bas) => PB.zones8(motifs.map(m => Z(sol, m, fond, bas)));
  const FIN = [{ type: 'd_finVacances', x: 6300 }];

  PB.ajouterEtape(Object.assign({ id: 'plage', nom: 'La plage', ville: 'Au bord de la mer', emoji: '🏖️', dialogue: [
    { qui: 'Fiston', texte: 'La plage ! Il y a du sable, la mer et des parasols partout !' },
    { qui: 'Papa', texte: 'Quand tu tombes dans la mer, touche l\'écran pour nager 🌊' },
    { qui: 'Papa', texte: 'Attention aux crabes qui pincent, aux ballons et aux mouettes gourmandes !' },
    { qui: 'Fiston', texte: 'Et on fera le plus grand château de sable du monde 🏰' }
  ] }, E), {
    eauLibre: true, annonceEau: '🌊 Plouf dans la mer ! Touche l\'écran pour nager',
    zones: zones('plage', ['plage', 'plageDunes', 'plage', 'plageDunes', 'plage', 'plageDunes', 'plage', 'plage'], '#9adcff', '#f4d898'),
    epreuves: [{ x: 1600, jeu: 'chateauSable' }, { x: 3350, jeu: 'coquillages' }, { x: 5300, jeu: 'glaces' }],
    eaux: [{ x: 2300, w: 440 }, { x: 4300, w: 480 }],
    plateformes: [B(950, 126, 40, 'serviette'), B(1300, 112, 36, 'caisse'), T(2000), B(3000, 116, 40, 'serviette'), B(3700, 104, 36, 'caisse'), T(4000), B(5000, 120, 44, 'serviette'), B(5600, 108, 36, 'caisse')],
    dore: { x: 3718, h: 88 }, decors: FIN
  });

  PB.ajouterEtape(Object.assign({ id: 'foraine', nom: 'La fête foraine', ville: 'Les manèges', emoji: '🎡', dialogue: [
    { qui: 'Fiston', texte: 'Papa ! La grande roue, les montagnes russes et la barbe à papa !' },
    { qui: 'Papa', texte: 'Les gros coussins gonflables font trampoline : saute dessus pour monter très haut !' },
    { qui: 'Papa', texte: 'Méfie-toi des autos tamponneuses et des pommes d\'amour qui tombent 🍎' }
  ] }, E), {
    zones: zones('allee', ['foraine', 'foraine', 'foraineNuit', 'foraine', 'foraine', 'foraineNuit', 'foraineNuit', 'foraine'], '#b8e4ff', '#d4b888'),
    epreuves: [{ x: 1700, jeu: 'pecheCanards' }, { x: 3400, jeu: 'tirBallons' }, { x: 5100, jeu: 'barbeAPapa' }],
    plateformes: [B(950, 124, 40, 'stand'), T(1300), B(2200, 112, 44, 'stand'), T(2600), B(2950, 96, 36, 'caisse'), B(3900, 118, 40, 'stand'), T(4300), B(4700, 108, 44, 'stand'), B(5600, 120, 40, 'stand')],
    dore: { x: 2968, h: 96 }, decors: FIN
  });

  PB.ajouterEtape(Object.assign({ id: 'montagneHiver', nom: 'La montagne', ville: 'Les vacances au ski', emoji: '🏔️', dialogue: [
    { qui: 'Papa', texte: 'Tout est blanc ! On est à la montagne pour les vacances de ski ⛷️' },
    { qui: 'Fiston', texte: 'Je prends le snowboard pour descendre la grande piste !' },
    { qui: 'Papa', texte: 'Attention aux boules de neige, aux glaçons et aux petits bonshommes de neige farceurs !' }
  ] }, E), {
    zones: zones('pistePoudreuse', ['montagneHiver', 'pisteSki', 'montagneHiver', 'pisteSki', 'pisteSki', 'montagneHiver', 'pisteSki', 'montagneHiver'], '#a8d8f8', '#ffffff'),
    epreuves: [{ x: 1500, jeu: 'slalom' }, { x: 4700, jeu: 'bonhommeNeige' }, { x: 5600, jeu: 'chocolatChaud' }],
    glisses: [{ x: 2600, w: 1500 }],
    plateformes: [B(950, 124, 40, 'chalet'), B(1300, 110, 36, 'glace'), B(1900, 118, 44, 'chalet'), B(2250, 104, 36, 'glace'), B(4400, 120, 40, 'chalet'), B(5200, 108, 36, 'glace'), B(5900, 122, 40, 'chalet')],
    bonus: [{ x: 2460, h: 12, type: 'snowboard' }],
    dore: { x: 2268, h: 88 }, decors: FIN
  });

  PB.ajouterEtape(Object.assign({ id: 'volcans', nom: 'L\'île aux volcans', ville: 'Une île tropicale', emoji: '🌋', dialogue: [
    { qui: 'Fiston', texte: 'Une île avec des volcans qui fument ! C\'est dangereux ?' },
    { qui: 'Papa', texte: 'Ils dorment… presque ! Les geysers font trampoline : saute dessus 💨' },
    { qui: 'Papa', texte: 'Évite les boules de lave qui roulent et les pierres chaudes qui tombent du ciel !' }
  ] }, E), {
    zones: zones('rocheVolcan', ['volcans', 'volcans', 'volcansNuit', 'volcans', 'volcansNuit', 'volcans', 'volcansNuit', 'volcans'], '#ffc08a', '#5a4a4a'),
    epreuves: [{ x: 1650, jeu: 'geyser' }, { x: 3350, jeu: 'fruitsIle' }, { x: 5150, jeu: 'pierresPonce' }],
    plateformes: [B(950, 124, 40, 'lave'), T(1300), B(2100, 110, 36, 'lave'), B(2500, 94, 36, 'rocher'), T(2850), B(3800, 116, 40, 'lave'), T(4400), B(4750, 104, 36, 'lave'), B(5600, 120, 40, 'rocher')],
    dore: { x: 2518, h: 98 }, decors: FIN
  });

  PB.ajouterEtape(Object.assign({ id: 'fondsMarins', nom: 'Les fonds marins', ville: 'Sous la mer', emoji: '🐠', dialogue: [
    { qui: 'Papa', texte: 'On met nos masques et on plonge tout au fond de la mer 🤿' },
    { qui: 'Fiston', texte: 'Ici on est tout léger, je saute haut ! Et dans les grands trous d\'eau, je nage !' },
    { qui: 'Papa', texte: 'Ne touche pas les oursins, les poissons-globes et les méduses qui piquent !' }
  ] }, E), {
    gravite: 0.75, eauLibre: true, annonceEau: '🫧 On plonge ! Touche l\'écran pour nager',
    zones: zones('fondMarin', ['fondsMarins', 'fondsMarins', 'abysses', 'fondsMarins', 'abysses', 'fondsMarins', 'abysses', 'fondsMarins'], '#1a8ad0', '#d8c088'),
    epreuves: [{ x: 1500, jeu: 'tresor' }, { x: 3500, jeu: 'perles' }, { x: 5500, jeu: 'remonter' }],
    eaux: [{ x: 2000, w: 520 }, { x: 4000, w: 560 }],
    plateformes: [B(950, 122, 40, 'corail'), B(1250, 104, 36, 'corail'), B(2800, 112, 40, 'corail'), B(3150, 92, 36, 'corail'), B(4800, 118, 40, 'corail'), B(5150, 100, 36, 'corail'), B(5900, 120, 40, 'corail')],
    dore: { x: 3168, h: 110 }, decors: FIN
  });

  /* le vélo pour la balade du camping */
  const velo = (c, cx, pied, t) => {
    const a = t * 10;
    for (const s of [-1, 1]) { rond(c, cx + s * 8, pied - 5, 5, 'rgba(0,0,0,0)', 0.9); c.beginPath(); c.arc(cx + s * 8, pied - 5, 5, 0, Math.PI * 2); c.strokeStyle = TRAIT; c.lineWidth = 1.4; c.stroke(); trait(c, [cx + s * 8 + Math.cos(a) * 4, pied - 5 + Math.sin(a) * 4, cx + s * 8 - Math.cos(a) * 4, pied - 5 - Math.sin(a) * 4], '#8a8a8a', 0.5); }
    trait(c, [cx - 8, pied - 5, cx - 1, pied - 13, cx + 7, pied - 12, cx + 8, pied - 5], '#3fa8d8', 1.6); trait(c, [cx - 8, pied - 5, cx + 1, pied - 5, cx - 1, pied - 13], '#3fa8d8', 1.6);
    trait(c, [cx + 7, pied - 12, cx + 6, pied - 16, cx + 9, pied - 16], TRAIT, 1); boite(c, cx - 3.4, pied - 15, 5, 2, 1, TRAIT, 0);
  };
  PB.ajouterEtape(Object.assign({ id: 'camping', nom: 'Le camping', ville: 'Sous la tente', emoji: '⛺', dialogue: [
    { qui: 'Fiston', texte: 'On dort sous la tente ce soir ? Trop bien !' },
    { qui: 'Papa', texte: 'D\'abord, une balade à vélo autour du lac 🚲 Ramasse le vélo et en route !' },
    { qui: 'Papa', texte: 'Attention aux hérissons, aux pommes de pin et aux moustiques qui piquent 🦟' }
  ] }, E), {
    monture: {
      dessin: velo, selle: 14,
      bonus(c, x, y, t) { c.save(); c.translate(x, y + 6); c.scale(0.6, 0.6); velo(c, 0, 0, t); c.restore(); },
      mots: [['🏂 Snowboard ! Fonce sur la piste', '🚲 Vélo ! Grimpe dessus et en avant'], ['🏂 Descente ! Saute sur les tremplins · ⬇ en l\'air = figure', '🚲 En route ! Saute les bosses · ⬇ en l\'air = figure'],
        ['❄️ Pas de snowboard : on s\'enfonce dans la neige…', '🐾 À pied, on avance tout doucement…'], ['SNOWBOARD RANGE', 'VELO RANGE !']]
    },
    zones: zones('campHerbe', ['camping', 'camping', 'campingNuit', 'camping', 'camping', 'campingNuit', 'camping', 'campingNuit'], '#a8e2ff', '#7ad86a'),
    epreuves: [{ x: 1600, jeu: 'tente' }, { x: 4700, jeu: 'pecheLac' }, { x: 5550, jeu: 'guimauves' }],
    glisses: [{ x: 2400, w: 1500 }],
    plateformes: [B(950, 124, 40, 'glaciere'), B(1300, 112, 36, 'tronc'), T(1950), B(4300, 118, 40, 'glaciere'), B(5100, 104, 36, 'tronc'), B(5850, 122, 40, 'glaciere')],
    bonus: [{ x: 2260, h: 12, type: 'snowboard' }],
    dore: { x: 5118, h: 90 }, decors: FIN
  });

  /* ---------------- les boss de fin ✏️ (voir boss.js) ---------------- */
  Object.assign(PB.BOSS, {
    plage:         { nom: 'La Mouette Chipeuse', forme: 'oeuf', col: '#ffffff', col2: '#e8eef4', acc: ['bec', 'ailes', 'lunettes'], proj: { forme: 'rond', col: '#ffd23f', col2: '#e8a040' } },
    foraine:       { nom: 'La Peluche Géante', forme: 'rond', col: '#c98d4e', col2: '#f0d0a8', acc: ['oreillesRondes', 'bras', 'couronne'], proj: { forme: 'rond', col: '#ff9ad5', col2: '#ffffff' } },
    montagneHiver: { nom: 'Le Yéti Rigolo', forme: 'carre', col: '#f2f8ff', col2: '#bfe0ff', acc: ['cornes', 'dents', 'bras'], proj: { forme: 'rond', col: '#ffffff', col2: '#cfe4f7' } },
    volcans:       { nom: 'Le Golem de Lave', forme: 'carre', col: '#6a4a4a', col2: '#ff7a2a', acc: ['picots', 'gants', 'cyclope'], proj: { forme: 'rond', col: '#ff7a2a', col2: '#ffd23f' } },
    fondsMarins:   { nom: 'Le Poisson-Lanterne', forme: 'goutte', col: '#3a4a8a', col2: '#8ab8ff', acc: ['antennes', 'dents', 'nageoires'], proj: { forme: 'goutte', col: '#7dffd8' } },
    camping:       { nom: 'L\'Ours Gourmand', forme: 'oeuf', col: '#8a5a3a', col2: '#d8b090', acc: ['oreillesRondes', 'bras', 'dents'], proj: { forme: 'rond', col: '#e8232b', col2: '#7bd389' } }
  });
})();

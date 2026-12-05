/* =========================================================
   NIVEAUX  ✏️
   x = position (en pixels du jeu) depuis le départ.
   d = difficulté minimum : 1 = Facile, 2 = Normal, 3 = Difficile
       (en Facile on ne voit que les obstacles d=1).
   h = hauteur au-dessus du sol.
   Obstacles :
     ballon    = ballon de plage qui rebondit
     ballonVol = ballon qui flotte (Fiston passe dessous en se baissant)
     cornet    = glace renversée par terre
     glace     = glace qui tombe du plafond
   ========================================================= */
window.PB = window.PB || {};

/* Petite aide : une ligne de n doudous */
function ligneDoudous(x0, n, h, pas) {
  const l = [];
  for (let i = 0; i < n; i++) l.push({ x: x0 + i * (pas || 16), h: h });
  return l;
}
/* Un arc de doudous au-dessus d'un obstacle */
function arcDoudous(x) {
  return [{ x: x - 22, h: 24 }, { x: x - 8, h: 36 }, { x: x + 8, h: 36 }, { x: x + 22, h: 24 }];
}

/* Petites aides pour placer les choses par rapport au début d'une zone */
function obs(x0, l) { return l.map(([t, dx, d]) => ({ t, x: x0 + dx, d })); }
function plats(x0, l) { return l.map(([type, dx, y, w, bouge]) => ({ type, x: x0 + dx, y, w, bouge })); }
function dds(x0, l) { return l.map(([dx, h]) => ({ x: x0 + dx, h })); }

PB.NIVEAUX = {
  /* ================= LITTLE CABANA : un métier par décor ================= */
  cabana: {
    nom: 'Little Cabana',
    fin: 5950,
    facade: 'facadeCabana', solDehors: 'parking', plafond: 'rubans',
    zones: [
      { de: 0, a: 700, id: 'dehors' },
      { de: 700, a: 1350, id: 'nounou', fond: '#fde3ea', bas: '#f9cfdc', sol: 'gazon', plafond: 'poutresRouges', metier: 'nounou' },
      { de: 1350, a: 2000, id: 'garage', fond: '#f4f1ea', bas: '#e3ded2', sol: 'garage', plafond: 'poutresRouges', metier: 'mecanicien' },
      { de: 2000, a: 2650, id: 'caserne', fond: '#f6dfd8', bas: '#efcfc6', sol: 'rose', plafond: 'poutresRouges', metier: 'pompier' },
      { de: 2650, a: 3300, id: 'piscine', fond: '#e3f6f7', bas: '#c7ecef', sol: 'balles', metier: 'nageur' },
      { de: 3300, a: 3950, id: 'ecole', fond: '#2f4a44', bas: '#f3ecd8', sol: 'damier', plafond: false, metier: 'maitre' },
      { de: 3950, a: 4600, id: 'restaurant', fond: '#9fd8c4', bas: '#8ccab4', sol: 'gazon', metier: 'cuisinier' },
      { de: 4600, a: 5250, id: 'market', fond: '#e7dcf5', bas: '#d8c8ee', sol: 'bois', plafond: 'lanternes', metier: 'marchand' },
      { de: 5250, a: 6600, id: 'boulangerie', fond: '#fbeaf5', bas: '#f5d3ea', sol: 'bois', metier: 'boulanger' }
    ],
    plateformes: [].concat(
      plats(700, [['pouf', 260, 134, 28], ['pouf', 296, 122, 28]]),
      plats(1350, [['voitureJouet', 250, 128, 56]]),
      plats(2000, [['camion', 240, 116, 80], ['caisson', 420, 132, 22], ['caisson', 470, 126, 22]]),
      plats(2650, [['bouee', 100, 124, 22], ['bouee', 165, 110, 22], ['planche', 230, 96, 44], ['bouee', 310, 114, 22]]),
      plats(3300, [['bureau', 220, 126, 50], ['table', 380, 134, 36]]),
      plats(3950, [['comptoir', 250, 128, 90]]),
      plats(4600, [['caisse', 230, 134, 26], ['caisse', 282, 120, 26], ['caisse', 334, 134, 26]]),
      plats(5250, [['etagere', 230, 126, 40], ['etagere', 330, 112, 40], ['etagere', 430, 126, 40]])
    ),
    obstacles: [].concat(
      obs(0, [['cornet', 320, 1], ['ballon', 480, 2], ['cornet', 640, 3]]),
      obs(700, [['ballon', 170, 1], ['cornet', 420, 2], ['ballonVol', 540, 1]]),
      obs(1350, [['cornet', 150, 1], ['ballon', 400, 1], ['glace', 520, 2], ['ballonVol', 600, 3]]),
      obs(2000, [['ballon', 160, 2], ['glace', 540, 1], ['cornet', 610, 2]]),
      obs(2650, [['ballon', 400, 1], ['ballonVol', 500, 2], ['ballon', 590, 3]]),
      obs(3300, [['cornet', 150, 1], ['ballonVol', 320, 2], ['ballon', 480, 1], ['glace', 590, 3]]),
      obs(3950, [['ballon', 150, 1], ['cornet', 400, 2], ['ballonVol', 480, 1], ['ballon', 600, 2]]),
      obs(4600, [['ballonVol', 150, 1], ['cornet', 440, 1], ['ballon', 530, 2], ['glace', 600, 3]]),
      obs(5250, [['ballon', 150, 1], ['cornet', 530, 1], ['ballonVol', 600, 2], ['ballon', 660, 3]])
    ),
    doudous: [].concat(
      ligneDoudous(150, 4, 8), arcDoudous(320), ligneDoudous(540, 3, 8),
      ligneDoudous(800, 3, 8), dds(700, [[270, 26], [306, 38]]), arcDoudous(1120),
      ligneDoudous(1440, 3, 8), dds(1350, [[262, 32], [278, 32], [294, 32]]), ligneDoudous(1780, 3, 8),
      ligneDoudous(2080, 3, 8), dds(2000, [[260, 44], [280, 44], [300, 44], [431, 28], [481, 34]]),
      dds(2650, [[111, 36], [176, 50], [321, 46]]), ligneDoudous(3080, 4, 8),
      ligneDoudous(3390, 3, 8), dds(3300, [[232, 32], [252, 32]]), arcDoudous(3780),
      ligneDoudous(4040, 3, 8), ligneDoudous(4210, 5, 30), arcDoudous(4350),
      ligneDoudous(4680, 3, 8), dds(4600, [[243, 26], [295, 40], [347, 26]]), arcDoudous(5040),
      dds(5250, [[250, 34], [350, 48], [450, 34]]), arcDoudous(5780)
    ),
    dore: { x: 2902, h: 82 },
    decors: [
      { type: 'nounou', x: 720 },
      { type: 'bolides', x: 1380 },
      { type: 'caserne', x: 2020 },
      { type: 'panneauSurf', x: 2660 }, { type: 'parasol', x: 3200 },
      { type: 'ecole', x: 3300 },
      { type: 'restaurant', x: 3980 },
      { type: 'arcPrimeur', x: 4680 },
      { type: 'boulangerie', x: 5300 },
      { type: 'arcFin', x: 5950 }
    ]
  },

  /* ================= LE CHAPELIER FOU ================= */
  chapelier: {
    nom: 'Le Chapelier Fou',
    fin: 6250,
    facade: 'facadeChapelier', solDehors: 'parking', plafond: 'guirlandes',
    zones: [
      { de: 0, a: 700, id: 'dehors' },
      { de: 700, a: 1400, id: 'salle', fond: '#fff3e0', bas: '#f6d7b0', sol: 'bois' },
      { de: 1400, a: 2100, id: 'terrier', fond: '#f6eed2', bas: '#b5573a', sol: 'moquette', moquette: '#2f5b45' },
      { de: 2100, a: 2800, id: 'merveilles', fond: '#f6e3c8', bas: '#e8cfa8', sol: 'bois' },
      { de: 2800, a: 3500, id: 'piscineOr', fond: '#fff8e6', bas: '#fbe6b0', sol: 'balles', balles: ['#f5c542', '#ffe27a', '#e0a92a', '#fff3c4', '#d9962b'] },
      { de: 3500, a: 4200, id: 'sensoriel', fond: '#2a1d5c', bas: '#3a2a78', sol: 'moquette', moquette: '#2b2f4a', motif: 'neon', plafond: false },
      { de: 4200, a: 4900, id: 'vaisseau', fond: '#1b2147', bas: '#262d5c', sol: 'metal', motif: 'etoiles', plafond: false },
      { de: 4900, a: 5600, id: 'pirate', fond: '#e0662a', bas: '#c4521e', sol: 'bois', plafond: false },
      { de: 5600, a: 6900, id: 'cuisine', fond: '#8d8a96', bas: '#6f6b7a', sol: 'pierre', motif: 'pierre' }
    ],
    plateformes: [].concat(
      plats(700, [['tour', 200, 120, 30], ['caleche', 440, 128, 46]]),
      plats(1400, [['souche', 200, 128, 34], ['souche', 262, 112, 30]]),
      plats(2100, [['cheminee', 220, 120, 44], ['livres', 400, 130, 30]]),
      plats(2800, [['nuage', 80, 120, 30], ['nuage', 150, 102, 30], ['nuage', 230, 114, 30]]),
      plats(3500, [['coffre', 240, 132, 28], ['coffre', 292, 120, 28]]),
      plats(4200, [['console', 200, 132, 30], ['console', 350, 118, 30]]),
      plats(4900, [['tonneau', 150, 130, 20], ['cabaneBateau', 250, 120, 60], ['escalade', 440, 114, 30]]),
      plats(5600, [['chaudron', 200, 130, 28], ['chaudron', 380, 120, 28]])
    ),
    enigmes: [{ x: 1350 }, { x: 2700 }, { x: 4150 }, { x: 5550 }, { x: 6100 }],
    obstacles: [].concat(
      obs(0, [['cornet', 330, 1], ['ballon', 500, 2], ['ballonVol', 620, 3]]),
      obs(700, [['ballon', 120, 1], ['glace', 330, 2], ['cornet', 540, 1]]),
      obs(1400, [['ballonVol', 120, 1], ['cornet', 380, 2], ['ballon', 500, 1], ['glace', 600, 3]]),
      obs(2100, [['cornet', 120, 1], ['ballon', 320, 2], ['ballonVol', 480, 1]]),
      obs(2800, [['ballon', 330, 1], ['cornet', 440, 2], ['ballonVol', 550, 1], ['ballon', 640, 3]]),
      obs(3500, [['ballon', 130, 1], ['ballonVol', 400, 2], ['glace', 520, 1]]),
      obs(4200, [['ballon', 100, 2], ['cornet', 280, 1], ['ballonVol', 460, 1], ['ballon', 560, 3]]),
      obs(4900, [['cornet', 80, 1], ['ballon', 380, 2], ['ballonVol', 560, 1]]),
      obs(5600, [['ballon', 100, 1], ['cornet', 300, 2], ['glace', 470, 1], ['ballon', 620, 2]])
    ),
    doudous: [].concat(
      ligneDoudous(150, 4, 8), arcDoudous(330), ligneDoudous(700, 4, 8),
      dds(700, [[215, 40], [455, 32], [470, 32]]), arcDoudous(1240),
      ligneDoudous(1440, 3, 8), dds(1400, [[217, 30], [277, 46]]), arcDoudous(1780),
      arcDoudous(2220), dds(2100, [[230, 38], [250, 38], [415, 28]]), ligneDoudous(2650, 3, 8) .slice(0, 2),
      dds(2800, [[95, 40], [245, 46]]), ligneDoudous(3160, 4, 8), arcDoudous(3240),
      ligneDoudous(3560, 3, 8), dds(3500, [[254, 26], [306, 38]]), arcDoudous(4020),
      dds(4200, [[215, 28], [365, 42]]), arcDoudous(4480), ligneDoudous(4800, 3, 8),
      dds(4900, [[160, 28], [270, 38], [290, 38], [455, 44]]), arcDoudous(5280),
      dds(5600, [[214, 30], [394, 40]]), arcDoudous(5900), ligneDoudous(6170, 4, 8)
    ),
    dore: { x: 2965, h: 78 },
    decors: [
      { type: 'maisonViolette', x: 740 },
      { type: 'boutique', x: 1150 },
      { type: 'terrier', x: 1420 },
      { type: 'merveilles', x: 2120 },
      { type: 'toboggan', x: 3180 },
      { type: 'sensoriel', x: 3520 },
      { type: 'hublots', x: 4240 }, { type: 'hublots', x: 4600 },
      { type: 'pirate', x: 4920 },
      { type: 'boutiqueSorciere', x: 5610 },
      { type: 'etageresPots', x: 5920 },
      { type: 'arcFin', x: 6250 }
    ]
  },

  /* ================= KIABI VILLAGE : 8 univers ================= */
  kiabi: {
    nom: 'Kiabi Village',
    fin: 5950,
    facade: 'facadeKiabi', solDehors: 'grille', plafond: 'lattes',
    zones: [
      { de: 0, a: 800, id: 'dehors' },
      { de: 800, a: 1500, id: 'atrium', fond: '#e6eef4', bas: '#d3dde6', sol: 'dalles', motif: 'vitres', plafond: false },
      { de: 1500, a: 2200, id: 'colonnes', fond: '#f6f6f3', bas: '#e8e4dc', sol: 'dalles' },
      { de: 2200, a: 2900, id: 'boutique', fond: '#f7efe6', bas: '#ecd9c4', sol: 'liege' },
      { de: 2900, a: 3600, id: 'cookies', fond: '#fbe9d0', bas: '#e9c79c', sol: 'carreaux', skin: 'cookie' },
      { de: 3600, a: 4300, id: 'paques', fond: '#e4f6ff', bas: '#c8eebd', sol: 'gazon', skin: 'oeuf', plafond: false },
      { de: 4300, a: 5100, id: 'magie', fond: '#1a2350', bas: '#24306a', sol: 'magie', motif: 'etoiles', plafond: false },
      { de: 5100, a: 6600, id: 'noel', fond: '#1f3a5f', bas: '#2c4d78', sol: 'neige', motif: 'neige', skin: 'neige', plafond: false }
    ],
    plateformes: [
      /* escalator qui monte, puis passerelle en hauteur */
      { x: 980, y: 90, w: 120, type: 'escalator' },
      { x: 1100, y: 90, w: 600, type: 'passerelle' },
      { x: 1760, y: 130, w: 60, type: 'accueil' },
      /* ascenseur qui emmène tout en haut, puis 2e passerelle */
      { x: 1990, y: 80, w: 28, type: 'ascenseurAuto' },
      { x: 2018, y: 80, w: 520, type: 'passerelle' },
      { x: 2600, y: 124, w: 36, type: 'etagereOrange' },
      { x: 2690, y: 112, w: 36, type: 'etagereOrange' },
      { x: 2780, y: 124, w: 36, type: 'etagereOrange' },
      { x: 3050, y: 128, w: 90, type: 'tapis' },
      { x: 3300, y: 114, w: 40, type: 'four' },
      { x: 3750, y: 130, w: 22, type: 'oeuf' },
      { x: 3820, y: 116, w: 26, type: 'oeuf' },
      { x: 3900, y: 130, w: 22, type: 'oeuf' },
      { x: 4400, y: 130, w: 30, type: 'livres' },
      { x: 4550, y: 110, w: 36, type: 'balai', bouge: 8 },
      { x: 4700, y: 100, w: 36, type: 'balai', bouge: 10 },
      { x: 4950, y: 124, w: 30, type: 'livres' },
      { x: 5250, y: 132, w: 24, type: 'cadeau' },
      { x: 5300, y: 118, w: 28, type: 'cadeau' },
      { x: 5360, y: 132, w: 24, type: 'cadeau' },
      { x: 5600, y: 128, w: 50, type: 'traineau' }
    ],
    obstacles: [
      { t: 'ballon', x: 320, d: 1 }, { t: 'cornet', x: 480, d: 2 }, { t: 'ballonVol', x: 620, d: 3 },
      { t: 'cornet', x: 900, d: 1 },
      /* sur la 1re passerelle (sol = 90) */
      { t: 'ballon', x: 1250, d: 1, sol: 90 }, { t: 'cornet', x: 1380, d: 2, sol: 90 }, { t: 'ballonVol', x: 1480, d: 1, sol: 90 }, { t: 'glace', x: 1600, d: 2, sol: 90 },
      { t: 'ballon', x: 1890, d: 1 },
      /* sur la 2e passerelle (sol = 80) */
      { t: 'cornet', x: 2150, d: 1, sol: 80 }, { t: 'ballonVol', x: 2260, d: 2, sol: 80 }, { t: 'ballon', x: 2380, d: 1, sol: 80 }, { t: 'glace', x: 2480, d: 3, sol: 80 },
      { t: 'ballonVol', x: 2860, d: 2 },
      { t: 'ballon', x: 2980, d: 1 }, { t: 'glace', x: 3200, d: 2 }, { t: 'ballon', x: 3420, d: 1 }, { t: 'cornet', x: 3520, d: 2 },
      { t: 'ballon', x: 3660, d: 1 }, { t: 'ballonVol', x: 4000, d: 1 }, { t: 'ballon', x: 4120, d: 2 }, { t: 'cornet', x: 4230, d: 3 },
      { t: 'cornet', x: 4350, d: 1 }, { t: 'ballon', x: 4480, d: 2 }, { t: 'ballonVol', x: 4850, d: 1 }, { t: 'glace', x: 5050, d: 2 },
      { t: 'ballon', x: 5160, d: 1 }, { t: 'cornet', x: 5450, d: 1 }, { t: 'ballonVol', x: 5530, d: 2 }, { t: 'ballon', x: 5720, d: 2 },
      { t: 'cornet', x: 5800, d: 3 }, { t: 'ballon', x: 5880, d: 1 }
    ],
    doudous: [].concat(
      ligneDoudous(150, 4, 8), arcDoudous(320), ligneDoudous(700, 4, 8),
      [{ x: 1010, h: 23 }, { x: 1040, h: 38 }, { x: 1070, h: 53 }],
      ligneDoudous(1130, 4, 68), [{ x: 1236, h: 84 }, { x: 1264, h: 84 }], ligneDoudous(1410, 3, 68), ligneDoudous(1640, 3, 68),
      [{ x: 1772, h: 28 }, { x: 1788, h: 28 }], arcDoudous(1890),
      ligneDoudous(2040, 4, 78), [{ x: 2366, h: 94 }, { x: 2394, h: 94 }], ligneDoudous(2420, 3, 78),
      [{ x: 2618, h: 34 }, { x: 2708, h: 46 }, { x: 2798, h: 34 }],
      ligneDoudous(3060, 5, 30), [{ x: 3320, h: 44 }], arcDoudous(3420),
      [{ x: 3761, h: 28 }, { x: 3833, h: 42 }, { x: 3911, h: 28 }], arcDoudous(4120),
      [{ x: 4415, h: 28 }, { x: 4568, h: 50 }], arcDoudous(4850),
      [{ x: 5262, h: 26 }, { x: 5314, h: 40 }, { x: 5372, h: 26 }], arcDoudous(5450),
      ligneDoudous(5610, 3, 30), arcDoudous(5880)
    ),
    dore: { x: 4718, h: 82 },
    decors: [
      { type: 'arcRubans', x: 120 }, { type: 'arcRubans', x: 260 },
      { type: 'escaliers', x: 820 }, { type: 'mannequins', x: 1180 },
      { type: 'colonnes', x: 1520 },
      { type: 'rayonSoin', x: 2540 },
      { type: 'fabriqueCookies', x: 2920 },
      { type: 'paques', x: 3620 },
      { type: 'chateau', x: 4330 }, { type: 'potions', x: 4800 },
      { type: 'noel', x: 5130 },
      { type: 'arcFin', x: 5950 }
    ]
  }
};

/* ================= DENAIN ÉVASION : parc d'attractions en plein air ================= */
PB.NIVEAUX.denain = {
  nom: 'Denain Évasion',
  fin: 6300,
  facade: 'facadeDenain', solDehors: 'paves', plafond: false,
  zones: [
    { de: 0, a: 700, id: 'dehors' },
    { de: 700, a: 1400, id: 'pousses', fond: '#9fd8f5', bas: '#4f9a4a', sol: 'bitume', motif: 'parc' },
    { de: 1400, a: 2100, id: 'tasses', fond: '#a6dcf6', bas: '#58a352', sol: 'bitume', motif: 'parc' },
    { de: 2100, a: 2800, id: 'ferme', fond: '#9fd8f5', bas: '#6aae4f', sol: 'gazon', motif: 'parc' },
    { de: 2800, a: 3500, id: 'roue', fond: '#a6dcf6', bas: '#4f9a4a', sol: 'bitume', motif: 'parc' },
    { de: 3500, a: 4200, id: 'pirates', fond: '#9fd8f5', bas: '#468f45', sol: 'bitume', motif: 'parc' },
    { de: 4200, a: 4900, id: 'avions', fond: '#a6dcf6', bas: '#4f9a4a', sol: 'bitume', motif: 'parc' },
    { de: 4900, a: 5600, id: 'mine', fond: '#9fd8f5', bas: '#5a9a4a', sol: 'gravier', motif: 'parc' },
    { de: 5600, a: 6900, id: 'tour', fond: '#8fd0f5', bas: '#4f9a4a', sol: 'bitume', motif: 'parc' }
  ],
  plateformes: [
    { x: 900, y: 126, w: 44, type: 'camionPousses' },
    { x: 1190, y: 128, w: 30, type: 'canardManege' },
    { x: 1250, y: 116, w: 30, type: 'canardManege' },
    { x: 1540, y: 126, w: 32, type: 'tasse' },
    { x: 1630, y: 110, w: 32, type: 'tasse' },
    { x: 1720, y: 126, w: 32, type: 'tasse' },
    { x: 2400, y: 122, w: 56, type: 'tracteur' },
    { x: 2580, y: 132, w: 30, type: 'foin' },
    { x: 2640, y: 118, w: 30, type: 'foin' },
    { x: 3080, y: 128, w: 60, type: 'tableBois' },
    { x: 3260, y: 112, w: 60, type: 'tableBois' },
    { x: 3820, y: 132, w: 18, type: 'tonneau' },
    { x: 3990, y: 116, w: 40, type: 'cabaneBateau' },
    { x: 4560, y: 114, w: 64, type: 'conteneur' },
    { x: 5150, y: 124, w: 40, type: 'wagonMine' },
    { x: 5290, y: 110, w: 40, type: 'wagonMine' },
    { x: 6040, y: 128, w: 60, type: 'tableBois' }
  ],
  obstacles: [
    { t: 'cornet', x: 330, d: 1 }, { t: 'ballon', x: 500, d: 2 }, { t: 'ballonVol', x: 640, d: 3 },
    { t: 'cornet', x: 790, d: 1 }, { t: 'ballonVol', x: 1050, d: 1 }, { t: 'ballon', x: 1340, d: 2 },
    { t: 'cornet', x: 1460, d: 1 }, { t: 'glace', x: 1820, d: 2 }, { t: 'ballon', x: 1960, d: 1 }, { t: 'cornet', x: 2060, d: 3 },
    { t: 'ballonVol', x: 2200, d: 1 }, { t: 'cornet', x: 2320, d: 2 }, { t: 'ballon', x: 2740, d: 1 },
    { t: 'cornet', x: 2900, d: 1 }, { t: 'glace', x: 3000, d: 2 }, { t: 'ballonVol', x: 3200, d: 1 }, { t: 'ballon', x: 3420, d: 3 },
    { t: 'ballon', x: 3600, d: 1 }, { t: 'cornet', x: 3720, d: 2 }, { t: 'ballonVol', x: 3920, d: 2 }, { t: 'glace', x: 4120, d: 1 },
    { t: 'cornet', x: 4300, d: 1 }, { t: 'ballonVol', x: 4440, d: 2 }, { t: 'ballon', x: 4720, d: 1 }, { t: 'cornet', x: 4840, d: 3 },
    { t: 'ballon', x: 4990, d: 1 }, { t: 'glace', x: 5080, d: 2 }, { t: 'cornet', x: 5460, d: 1 }, { t: 'ballonVol', x: 5560, d: 2 },
    { t: 'cornet', x: 5700, d: 1 }, { t: 'ballon', x: 5850, d: 2 }, { t: 'ballonVol', x: 5960, d: 1 }, { t: 'glace', x: 6160, d: 2 },
    { t: 'cornet', x: 6240, d: 3 }
  ],
  doudous: [].concat(
    ligneDoudous(150, 4, 8), arcDoudous(330), ligneDoudous(560, 3, 8),
    arcDoudous(790), ligneDoudous(950, 3, 8), [{ x: 1200, h: 34 }, { x: 1262, h: 46 }], arcDoudous(1340),
    [{ x: 1552, h: 36 }, { x: 1642, h: 52 }, { x: 1732, h: 36 }], ligneDoudous(1880, 3, 8), arcDoudous(2060),
    arcDoudous(2320), [{ x: 2412, h: 40 }, { x: 2440, h: 40 }], [{ x: 2592, h: 30 }, { x: 2652, h: 44 }], arcDoudous(2740),
    arcDoudous(2900), ligneDoudous(3090, 3, 34), ligneDoudous(3270, 3, 50), arcDoudous(3420),
    arcDoudous(3600), arcDoudous(3720), [{ x: 3826, h: 30 }, { x: 4004, h: 46 }], ligneDoudous(4150, 3, 8),
    arcDoudous(4300), ligneDoudous(4570, 4, 48), arcDoudous(4720),
    arcDoudous(4990), [{ x: 5162, h: 38 }, { x: 5302, h: 52 }], arcDoudous(5460),
    arcDoudous(5700), arcDoudous(5850), ligneDoudous(6050, 3, 34), arcDoudous(6240)
  ),
  dore: { x: 5232, h: 74 },
  decors: [
    { type: 'petitesPousses', x: 720 }, { type: 'canardsDecor', x: 1120 },
    { type: 'tasses', x: 1420 },
    { type: 'ferme', x: 2120 },
    { type: 'grandeRoue', x: 2860 }, { type: 'serpentinTaches', x: 3150 },
    { type: 'galion', x: 3520 }, { type: 'miniPirate', x: 3880 },
    { type: 'asPilotage', x: 4240 }, { type: 'kiosques', x: 4520 },
    { type: 'trainMine', x: 4920 },
    { type: 'dropTour', x: 5620 }, { type: 'chaisesVolantes', x: 5800 }, { type: 'terrasse', x: 5980 },
    { type: 'arcFin', x: 6300 }
  ]
};

/* =========================================================
   BONUS qui aident à éliminer les pièges  ✏️
     lapin    = Chapelier Fou : un lapin te suit et lance des carottes
     baguette = Kiabi Village : +1 ❤️ et des sorts contre les serpents
     foot     = Denain Évasion : un ballon sang et or à tirer sur les pièges
     coeur    = +1 ❤️ (dans toutes les étapes)
   (à Little Cabana, ce sont les objets des métiers qu'on lance)
   h = hauteur au-dessus du sol
   ========================================================= */
/* Personnages à collectionner (debout sur une plateforme : il faut sauter dessus) */
PB.NIVEAUX.cabana.cartes = [
  { id: 'maman', x: 2290, h: 34 },       /* sur le camion de pompiers */
  { id: 'sofia', x: 2826, h: 40 },       /* sur une bouée de la piscine à balles */
  { id: 'issa', x: 5600, h: 38 }         /* sur une étagère de la boulangerie */
];
PB.NIVEAUX.chapelier.cartes = [
  { id: 'gigi', x: 1677, h: 38 },        /* sur la souche du terrier */
  { id: 'gaby', x: 5185, h: 30 }         /* sur la cabane du bateau pirate */
];
PB.NIVEAUX.kiabi.cartes = [
  { id: 'marieange', x: 3322, h: 36 },   /* sur le four à cookies */
  { id: 'noel', x: 5314, h: 32 }         /* sur les cadeaux de Noël */
];
PB.NIVEAUX.denain.cartes = [
  { id: 'martial', x: 2426, h: 28 },     /* sur le toit du tracteur de la ferme */
  { id: 'lili', x: 4010, h: 34 },        /* sur la cabane du mini bateau pirate */
  { id: 'arthur', x: 5308, h: 40 }       /* dans un wagon du train de la mine */
];

PB.NIVEAUX.cabana.bonus = [];
PB.NIVEAUX.chapelier.bonus = [{ x: 250, h: 12, type: 'lapin' }];
PB.NIVEAUX.kiabi.bonus = [{ x: 250, h: 12, type: 'baguette' }, { x: 2100, h: 82, type: 'baguette' }];
PB.NIVEAUX.denain.bonus = [{ x: 250, h: 12, type: 'foot' }];

/* =========================================================
   NIVEAUX PLUS LONGS : on ajoute un morceau de parcours
   à la fin de chaque décor (sauf le dehors et le dernier).
   longueur = taille du morceau ajouté (en pixels du jeu)
   ========================================================= */
PB.ALLONGER = { cabana: 550, chapelier: 500, kiabi: 750, denain: 600 };

(function allongerTout() {
  const TYPES = ['cornet', 'ballon', 'ballonVol', 'glace', 'ballon', 'cornet', 'ballonVol'];
  const DIFF = [1, 2, 1, 3, 1, 2, 2];
  for (const id in PB.ALLONGER) {
    const niv = PB.NIVEAUX[id], L = PB.ALLONGER[id];
    /* points où on insère : fin de chaque décor, si rien ne passe par-dessus (escalator, passerelle…) */
    const points = niv.zones.slice(1, -1).map(z => z.a)
      .filter(p => !niv.plateformes.some(pl => pl.x < p && pl.x + pl.w > p));
    const dec = x => x + L * points.filter(p => p <= x).length;
    const bouge = o => { o.x = dec(o.x); return o; };
    niv.zones.forEach(z => { z.de = dec(z.de); z.a = dec(z.a); });
    niv.zones[0].de = 0;
    ['plateformes', 'obstacles', 'doudous', 'decors', 'enigmes', 'bonus'].forEach(k => (niv[k] || []).forEach(bouge));
    bouge(niv.dore);
    (niv.cartes || []).forEach(bouge);
    niv.fin = dec(niv.fin);
    /* on remplit chaque morceau ajouté */
    points.forEach((p, n) => {
      const s = dec(p) - L;
      let i = n * 3;
      for (let x = s + 120; x < s + L - 100; x += 135, i++) {
        niv.obstacles.push({ t: TYPES[i % TYPES.length], x, d: DIFF[i % DIFF.length] });
        niv.doudous.push.apply(niv.doudous, ligneDoudous(x + 45, 3, 8));   /* doudous au sol après chaque piège */
      }
      /* un cœur ❤️ pour récupérer une vie, un morceau sur trois */
      if (n % 3 === 1) niv.bonus.push({ x: s + L - 60, h: 14, type: 'coeur' });
      if (n % 3 === 0 && (id === 'kiabi' || id === 'chapelier' || id === 'denain')) {
        niv.bonus.push({ x: s + 60, h: 12, type: { kiabi: 'baguette', chapelier: 'lapin', denain: 'foot' }[id] });
      }
    });
  }
})();

/* =========================================================
   PLUS DIFFICILE  ✏️ : des TROUS à sauter et des PANNEAUX
   suspendus sous lesquels il faut SE BAISSER (bouton ⬇).
   On les place tout seuls là où il y a de la place
   (pas près d'un piège, d'une plateforme, d'une carte…).
   ESPACE = distance mini entre deux de ces passages.
   ========================================================= */
PB.DIFFICULTE = { ESPACE: 520, LARGEUR_TROU: 30 };
(function ajouterTrousEtPanneaux() {
  const D = PB.DIFFICULTE;
  for (const id in PB.NIVEAUX) {
    const niv = PB.NIVEAUX[id];
    niv.trous = [];
    const libre = (a, b) =>
      !niv.obstacles.some(o => o.x > a - 70 && o.x < b + 70) &&
      !niv.plateformes.some(pl => pl.x < b + 50 && pl.x + pl.w > a - 50) &&
      !(niv.cartes || []).some(k => Math.abs(k.x - (a + b) / 2) < 90) &&
      !(niv.bonus || []).some(k => Math.abs(k.x - (a + b) / 2) < 60) &&
      !(niv.enigmes || []).some(e => e.x > a - 90 && e.x < b + 90) &&
      !niv.zones.some(z => z.metier && Math.abs(z.de + 50 - (a + b) / 2) < 70) &&
      Math.abs(niv.dore.x - (a + b) / 2) > 70;
    let x = 900, n = 0;
    while (x < niv.fin - 250) {
      const trou = n % 2 === 0, a = x, b = x + (trou ? D.LARGEUR_TROU : 12);
      if (libre(a, b)) {
        const d = [1, 2, 2, 3][n % 4];
        if (trou) {
          niv.trous.push({ x: a, w: D.LARGEUR_TROU, d });
          niv.doudous = niv.doudous.filter(k => !(k.h < 20 && k.x > a - 6 && k.x < b + 6));
          niv.doudous.push({ x: a + D.LARGEUR_TROU / 2, h: 34 });   /* un doudou au-dessus du trou */
        } else {
          niv.obstacles.push({ t: 'barre', x: a + 6, d });
          niv.doudous = niv.doudous.filter(k => !(k.h > 14 && Math.abs(k.x - a - 6) < 16));
          niv.doudous.push({ x: a + 6, h: 5 });                       /* un doudou à ramasser en dessous */
        }
        n++; x += D.ESPACE;
      } else x += 40;
    }
  }
})();

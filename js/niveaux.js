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

  /* ================= SORTIE AU MAGASIN : 8 univers ================= */
  kiabi: {
    nom: 'Sortie au magasin',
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

/* ================= SORTIE AU PARC : parc d'attractions en plein air ================= */
PB.NIVEAUX.denain = {
  nom: 'Sortie au parc',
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
     baguette = Sortie au magasin : +1 ❤️ et des sorts contre les serpents
     foot     = Sortie au parc : un ballon sang et or à tirer sur les pièges
     coeur    = +1 ❤️ (dans toutes les étapes)
   (à Little Cabana, ce sont les objets des métiers qu'on lance)
   h = hauteur au-dessus du sol
   ========================================================= */
/* =========================================================
   ÉTAPE 5 : L'ÎLE DE TORTUGA 🏴‍☠️ (parc de jeux couvert)
   face: 'grimpe' = mur d'escalade : on s'accroche et on grimpe
   face: 'bloque' = trop haut ! il faut le trampoline posé devant
   trampo = largeur du trampoline collé devant le bloc
   type 'trampoline' = trampoline tout seul (boing !)
   ========================================================= */
const MUR = 56;   /* haut des grands murs (le sol est à 150 : ils font 94 de haut) */
PB.NIVEAUX.tortuga = {
  nom: "L'île de Tortuga",
  fin: 6300,
  facade: 'facadeTortuga', solDehors: 'bitume', plafond: 'charpente',
  zones: [
    { de: 0, a: 700, id: 'dehors' },
    { de: 700, a: 1400, id: 'petits', fond: '#e4e8ec', bas: '#c3cad2', sol: 'souple', motif: 'hangar' },
    { de: 1400, a: 2100, id: 'structure', fond: '#dfe4e9', bas: '#6b4a2e', sol: 'souple', motif: 'hangar' },
    { de: 2100, a: 2800, id: 'escalade', fond: '#e4e8ec', bas: '#c3cad2', sol: 'souple', motif: 'hangar' },
    { de: 2800, a: 3500, id: 'trampolines', fond: '#d9dde3', bas: '#3b3f47', sol: 'trampo', motif: 'hangar' },
    { de: 3500, a: 4200, id: 'bateau', fond: '#dfe4e9', bas: '#6b4a2e', sol: 'souple', motif: 'hangar' },
    { de: 4200, a: 4900, id: 'tour', fond: '#e4e8ec', bas: '#6b4a2e', sol: 'souple', motif: 'hangar' },
    { de: 4900, a: 5600, id: 'cafe', fond: '#e8e4dc', bas: '#8a6a4a', sol: 'cafe', motif: 'hangar' },
    { de: 5600, a: 6900, id: 'sortie', fond: '#e4e8ec', bas: '#c3cad2', sol: 'souple', motif: 'hangar' }
  ],
  plateformes: [
    { x: 900, y: 134, w: 16, type: 'cubeMousse', c: '#ffd23f', n: '3' },
    { x: 960, y: 118, w: 16, type: 'cubeMousse', c: '#7bd389', n: '=' },
    { x: 1150, w: 40, type: 'trampoline' },
    { x: 1560, y: 116, w: 50, type: 'cabaneBois' },
    { x: 1700, y: 100, w: 50, type: 'cabaneBois' },
    { x: 1950, y: MUR, w: 24, type: 'murEscalade', face: 'grimpe', look: 'prises' },
    { x: 2250, y: MUR, w: 24, type: 'murEscalade', face: 'grimpe', look: 'labyrinthe' },
    { x: 2480, y: MUR, w: 24, type: 'murEscalade', face: 'grimpe', look: 'lumieres' },
    { x: 2700, y: MUR, w: 24, type: 'murEscalade', face: 'grimpe', look: 'boules' },
    { x: 3000, y: MUR, w: 40, type: 'blocMousse', face: 'bloque', trampo: 60 },
    { x: 3150, w: 40, type: 'trampoline' },
    { x: 3360, y: MUR, w: 40, type: 'blocMousse', face: 'bloque', trampo: 60 },
    { x: 3700, y: MUR, w: 200, type: 'coque', face: 'bloque', trampo: 70 },
    { x: 3900, y: MUR, w: 130, type: 'toboggan' },
    { x: 4350, y: 112, w: 60, type: 'canonTable' },
    { x: 4550, y: 100, w: 70, type: 'rampe' },
    { x: 4620, y: 100, w: 70, type: 'toboggan', look: 'volcan' },
    { x: 4840, y: MUR, w: 24, type: 'murEscalade', face: 'grimpe', look: 'prises' },
    { x: 5050, y: 128, w: 30, type: 'tableCafe' },
    { x: 5180, y: 128, w: 30, type: 'tableCafe' },
    { x: 5350, w: 40, type: 'trampoline' },
    { x: 5900, y: MUR, w: 24, type: 'murEscalade', face: 'grimpe', look: 'labyrinthe' }
  ],
  obstacles: [
    { t: 'cornet', x: 330, d: 1 }, { t: 'ballon', x: 500, d: 2 }, { t: 'ballonVol', x: 640, d: 3 },
    { t: 'cornet', x: 780, d: 1 }, { t: 'ballon', x: 1050, d: 2 },
    { t: 'cornet', x: 1460, d: 1 }, { t: 'glace', x: 1520, d: 2 }, { t: 'ballonVol', x: 1655, d: 2 }, { t: 'ballon', x: 1830, d: 1 },
    { t: 'cornet', x: 2170, d: 1 }, { t: 'ballonVol', x: 2400, d: 2 }, { t: 'ballon', x: 2610, d: 1 },
    { t: 'cornet', x: 2860, d: 1 },
    { t: 'ballonVol', x: 3560, d: 1 }, { t: 'cornet', x: 4120, d: 2 },
    { t: 'ballon', x: 4260, d: 1 }, { t: 'cornet', x: 4470, d: 1 }, { t: 'ballonVol', x: 4750, d: 2 },
    { t: 'cornet', x: 4980, d: 1 }, { t: 'glace', x: 5120, d: 1 }, { t: 'ballon', x: 5270, d: 2 },
    { t: 'cornet', x: 5680, d: 1 }, { t: 'ballonVol', x: 5790, d: 1 }, { t: 'ballon', x: 6050, d: 2 }, { t: 'cornet', x: 6180, d: 1 }
  ],
  doudous: [].concat(
    ligneDoudous(150, 4, 8), arcDoudous(330), ligneDoudous(560, 3, 8),
    arcDoudous(780), [{ x: 908, h: 24 }, { x: 968, h: 40 }], arcDoudous(1050),
    [{ x: 1180, h: 80 }, { x: 1205, h: 110 }, { x: 1230, h: 110 }, { x: 1255, h: 80 }],
    arcDoudous(1460), ligneDoudous(1580, 2, 42), ligneDoudous(1715, 2, 58), arcDoudous(1830),
    [{ x: 1946, h: 25 }, { x: 1946, h: 50 }, { x: 1946, h: 75 }, { x: 1962, h: 102 }],
    arcDoudous(2170), [{ x: 2246, h: 30 }, { x: 2246, h: 60 }, { x: 2262, h: 102 }],
    [{ x: 2476, h: 30 }, { x: 2476, h: 60 }, { x: 2492, h: 102 }], arcDoudous(2610),
    [{ x: 2696, h: 30 }, { x: 2696, h: 60 }, { x: 2712, h: 102 }],
    arcDoudous(2860), [{ x: 2994, h: 70 }, { x: 3012, h: 102 }, { x: 3028, h: 102 }],
    [{ x: 3180, h: 80 }, { x: 3205, h: 110 }, { x: 3230, h: 110 }, { x: 3255, h: 80 }],
    [{ x: 3354, h: 70 }, { x: 3372, h: 102 }, { x: 3388, h: 102 }],
    arcDoudous(3560), ligneDoudous(3720, 8, 102, 22), [{ x: 3930, h: 82 }, { x: 3960, h: 60 }, { x: 3990, h: 38 }],
    arcDoudous(4120), arcDoudous(4260), ligneDoudous(4362, 3, 46), arcDoudous(4470),
    [{ x: 4580, h: 66 }, { x: 4620, h: 58 }, { x: 4660, h: 40 }],
    [{ x: 4836, h: 30 }, { x: 4836, h: 60 }, { x: 4852, h: 102 }],
    arcDoudous(4980), ligneDoudous(5056, 2, 30), arcDoudous(5120), ligneDoudous(5186, 2, 30), arcDoudous(5270),
    [{ x: 5380, h: 80 }, { x: 5405, h: 110 }, { x: 5430, h: 110 }, { x: 5455, h: 80 }],
    arcDoudous(5680), ligneDoudous(5840, 3, 8), [{ x: 5896, h: 30 }, { x: 5896, h: 60 }, { x: 5912, h: 102 }],
    arcDoudous(6050), arcDoudous(6180)
  ),
  dore: { x: 3810, h: 124 },     /* en haut du mât du bateau pirate */
  decors: [
    { type: 'coinPetits', x: 720 }, { type: 'baleine', x: 1100 },
    { type: 'structureBois', x: 1420 },
    { type: 'panneauEscalade', x: 2110 },
    { type: 'salleTrampo', x: 2820 },
    { type: 'drapeauPirate', x: 3520 }, { type: 'mat', x: 3790 }, { type: 'enseignePirates', x: 4040 },
    { type: 'tourRonde', x: 4200 }, { type: 'volcanFond', x: 4520 },
    { type: 'helicos', x: 4980 }, { type: 'comptoir', x: 5430 },
    { type: 'tortueFin', x: 6300 }
  ]
};
PB.NIVEAUX.tortuga.cartes = [];
PB.NIVEAUX.tortuga.bonus = [{ x: 250, h: 12, type: 'balles' }];

/* =========================================================
   ÉTAPE 6 : SORTIE À LA MER 🐠 (le grand aquarium)
   eaux = passages SOUS L'EAU. Juste avant chacun, on trouve
   le matériel de plongée 🤿 (bonus 'plongee'). Sans lui,
   on manque d'air et on perd des ❤️. Ennemis : les requins 🦈.
   ========================================================= */
PB.NIVEAUX.nausicaa = {
  nom: 'Sortie à la mer',
  fin: 6300,
  facade: 'facadeNausicaa', solDehors: 'paves', plafond: 'spots',
  zones: [
    { de: 0, a: 700, id: 'dehors' },
    { de: 700, a: 1400, id: 'hall', fond: '#eef2f6', bas: '#d5dde6', sol: 'blanc', motif: 'hall' },
    { de: 1400, a: 2100, id: 'tunnel', fond: '#155e93', bas: '#1d2433', sol: 'moquetteBleue', motif: 'tunnel' },
    { de: 2100, a: 2800, id: 'bassin', fond: '#0f3d6e', bas: '#1d2433', sol: 'moquetteBleue', motif: 'bassin' },
    { de: 2800, a: 3500, id: 'lagon', fond: '#5d6a5c', bas: '#7a5a3c', sol: 'planches', motif: 'jungle', plafond: 'voiles' },
    { de: 3500, a: 4200, id: 'recif', fond: '#f0f4f9', bas: '#d5dde6', sol: 'blanc', motif: 'hall' },
    { de: 4200, a: 4900, id: 'manchots', fond: '#8fd0f5', bas: '#d9c6a2', sol: 'rocheBeige', motif: 'mer', plafond: false },
    { de: 4900, a: 5600, id: 'otaries', fond: '#8fd0f5', bas: '#c98f5a', sol: 'sable', motif: 'mer', plafond: false },
    { de: 5600, a: 6900, id: 'vision', fond: '#0b1426', bas: '#141a28', sol: 'noir', motif: 'salleNoire' }
  ],
  portes: [{ x: 1650 }],                   /* petite porte du bassin secret 🐟 (js/sousniveau.js) */
  eaux: [
    { x: 2380, w: 340 },      /* le grand bassin */
    { x: 2960, w: 360 },      /* le lagon sous la jungle */
    { x: 3740, w: 380 },      /* le récif de corail */
    { x: 5160, w: 320 }       /* le bassin des otaries */
  ],
  plateformes: [
    { x: 900, y: 112, w: 36, type: 'colonneAquarium' },
    { x: 1080, y: 100, w: 36, type: 'colonneAquarium' },
    { x: 1250, y: 112, w: 36, type: 'colonneAquarium' },
    { x: 1690, y: 134, w: 44, type: 'bancTunnel' },
    { x: 2160, y: 134, w: 50, type: 'gradin' },
    { x: 2215, y: 120, w: 44, type: 'gradin' },
    { x: 3060, y: 96, w: 50, type: 'ponton' },
    { x: 3560, y: 112, w: 36, type: 'colonneAquarium' },
    { x: 3820, y: 118, w: 34, type: 'corail' },
    { x: 3960, y: 98, w: 34, type: 'corail' },
    { x: 4350, y: 128, w: 50, type: 'rocher' },
    { x: 4560, y: 118, w: 40, type: 'caisseBois' },
    { x: 4610, y: 102, w: 36, type: 'caisseBois' },
    { x: 4980, y: 122, w: 60, type: 'rocherOtarie' },
    { x: 5750, y: 132, w: 60, type: 'gradin' },
    { x: 5810, y: 118, w: 50, type: 'gradin' }
  ],
  obstacles: [
    { t: 'cornet', x: 330, d: 1 }, { t: 'ballon', x: 500, d: 2 }, { t: 'ballonVol', x: 640, d: 3 },
    { t: 'cornet', x: 780, d: 1 }, { t: 'ballonVol', x: 990, d: 2 }, { t: 'ballon', x: 1170, d: 1 }, { t: 'glace', x: 1340, d: 2 },
    { t: 'cornet', x: 1460, d: 1 }, { t: 'ballon', x: 1580, d: 1 }, { t: 'ballonVol', x: 1800, d: 2 }, { t: 'glace', x: 1920, d: 1 }, { t: 'cornet', x: 2040, d: 3 },
    { t: 'cornet', x: 2470, d: 1 }, { t: 'ballon', x: 2570, d: 2 }, { t: 'ballonVol', x: 2660, d: 1 },
    { t: 'ballon', x: 3030, d: 1 }, { t: 'cornet', x: 3170, d: 1 }, { t: 'ballonVol', x: 3260, d: 2 }, { t: 'cornet', x: 3420, d: 1 },
    { t: 'ballon', x: 3900, d: 1 }, { t: 'ballonVol', x: 4070, d: 2 },
    { t: 'cornet', x: 4280, d: 1 }, { t: 'ballon', x: 4470, d: 2 }, { t: 'ballonVol', x: 4730, d: 1 }, { t: 'glace', x: 4830, d: 2 },
    { t: 'cornet', x: 5260, d: 1 }, { t: 'ballon', x: 5380, d: 2 }, { t: 'glace', x: 5550, d: 1 },
    { t: 'ballon', x: 5680, d: 1 }, { t: 'ballonVol', x: 5960, d: 1 }, { t: 'cornet', x: 6100, d: 2 }, { t: 'glace', x: 6200, d: 1 }
  ],
  doudous: [].concat(
    ligneDoudous(150, 4, 8), arcDoudous(330), ligneDoudous(560, 3, 8),
    arcDoudous(780), [{ x: 912, h: 46 }, { x: 1092, h: 58 }, { x: 1262, h: 46 }], arcDoudous(1170), ligneDoudous(1040, 2, 8),
    arcDoudous(1460), arcDoudous(1580), ligneDoudous(1700, 3, 24), ligneDoudous(1850, 3, 8), arcDoudous(2040),
    [{ x: 2172, h: 24 }, { x: 2228, h: 38 }],
    [{ x: 2420, h: 30 }, { x: 2440, h: 50 }, { x: 2470, h: 40 }, { x: 2520, h: 70 }, { x: 2545, h: 85 }, { x: 2610, h: 50 }, { x: 2690, h: 70 }],
    [{ x: 3000, h: 60 }, { x: 3075, h: 62 }, { x: 3095, h: 62 }, { x: 3170, h: 40 }, { x: 3210, h: 80 }, { x: 3290, h: 60 }], arcDoudous(3420),
    [{ x: 3572, h: 46 }],
    [{ x: 3780, h: 40 }, { x: 3832, h: 40 }, { x: 3880, h: 70 }, { x: 3972, h: 60 }, { x: 4000, h: 85 }, { x: 4100, h: 50 }],
    arcDoudous(4280), [{ x: 4370, h: 30 }], arcDoudous(4470), [{ x: 4572, h: 40 }, { x: 4622, h: 56 }], ligneDoudous(4660, 3, 8), arcDoudous(4830),
    [{ x: 4995, h: 36 }, { x: 5020, h: 36 }],
    [{ x: 5200, h: 50 }, { x: 5260, h: 40 }, { x: 5300, h: 75 }, { x: 5380, h: 45 }, { x: 5440, h: 70 }], arcDoudous(5550),
    arcDoudous(5680), [{ x: 5770, h: 26 }, { x: 5830, h: 40 }], ligneDoudous(5880, 3, 8), arcDoudous(6100), arcDoudous(6200)
  ),
  dore: { x: 4050, h: 92 },     /* tout en haut du bassin du récif : nage jusqu'à la surface ! */
  decors: [
    { type: 'hallRivages', x: 720 },
    { type: 'raieManta', x: 1560 }, { type: 'bancPoissons', x: 1850 },
    { type: 'grandeVitre', x: 2100 },
    { type: 'panneauRequin', x: 2860 }, { type: 'barque', x: 3150 }, { type: 'cabaneLagon', x: 3360 },
    { type: 'aquariumsColonnes', x: 3500 },
    { type: 'enclosManchots', x: 4220 },
    { type: 'batimentVitre', x: 4900 }, { type: 'otariesBassin', x: 5180 },
    { type: 'ecranGeant', x: 5620 },
    { type: 'arcNausicaa', x: 6300 }
  ]
};
PB.NIVEAUX.nausicaa.cartes = [];
PB.NIVEAUX.nausicaa.bonus = [
  { x: 250, h: 12, type: 'bulles' },
  { x: 2310, h: 12, type: 'plongee' }, { x: 2895, h: 12, type: 'plongee' },
  { x: 3670, h: 12, type: 'plongee' }, { x: 5100, h: 12, type: 'plongee' }
];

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
   NIVEAU 2 · LES FÊTES 🎉 (actions spéciales : js/fetes.js)
   ========================================================= */

/* ---------- NOËL 🎄 : snowboard sur la piste (glisses) ---------- */
PB.NIVEAUX.noel = {
  nom: 'Noël enchanté',
  fin: 6300,
  facade: 'facadeNoel', dehors: 'dehorsNeige', plafond: false, sansMur: true,
  zones: [
    { de: 0, a: 700, id: 'dehors' },
    { de: 700, a: 1400, id: 'marche', fond: '#16285a', bas: '#dfe8f2', sol: 'neige', motif: 'nuitNoel', plafond: 'guirlandes' },
    { de: 1400, a: 2100, id: 'atelier', fond: '#b8743a', bas: '#7a3b22', sol: 'parquetNoel', motif: 'atelier', plafond: 'lattes' },
    { de: 2100, a: 2800, id: 'foret', fond: '#9fc4ea', bas: '#e8f0f8', sol: 'neige', motif: 'sapins' },
    { de: 2800, a: 3500, id: 'piste', fond: '#5aa0e0', bas: '#eef5fd', sol: 'piste', motif: 'montagne' },
    { de: 3500, a: 4200, id: 'piste2', fond: '#5aa0e0', bas: '#eef5fd', sol: 'piste', motif: 'montagne' },
    { de: 4200, a: 4900, id: 'lac', fond: '#16285a', bas: '#e8f0f8', sol: 'glaceLac', motif: 'lacGele' },
    { de: 4900, a: 5600, id: 'rennes', fond: '#9fc4ea', bas: '#e8f0f8', sol: 'neige', motif: 'sapins' },
    { de: 5600, a: 6900, id: 'maison', fond: '#16285a', bas: '#dfe8f2', sol: 'neige', motif: 'nuitNoel', plafond: 'guirlandes' }
  ],
  glisses: [{ x: 2860, w: 1280 }],         /* la grande descente en snowboard 🏂 */
  plateformes: [
    { x: 880, y: 118, w: 50, type: 'chalet' }, { x: 1120, y: 110, w: 50, type: 'chalet' }, { x: 1300, y: 126, w: 20, type: 'cadeaux' },
    { x: 1500, y: 124, w: 50, type: 'etabli' }, { x: 1720, y: 120, w: 22, type: 'cadeaux' }, { x: 1760, y: 104, w: 22, type: 'cadeaux' }, { x: 1950, y: 120, w: 50, type: 'etabli' },
    { x: 2200, y: 132, w: 40, type: 'congere' }, { x: 2460, y: 126, w: 46, type: 'congere' },
    { x: 3000, y: 126, w: 60, type: 'tremplin' }, { x: 3300, y: 120, w: 60, type: 'tremplin' },
    { x: 3620, y: 116, w: 70, type: 'tremplin' }, { x: 3950, y: 122, w: 60, type: 'tremplin' },
    { x: 4400, y: 124, w: 20, type: 'cadeaux' },
    { x: 5000, y: 116, w: 56, type: 'chalet' }, { x: 5200, y: 126, w: 20, type: 'cadeaux' },
    { x: 5800, y: 124, w: 22, type: 'cadeaux' }
  ],
  obstacles: [
    { t: 'cornet', x: 330, d: 1 }, { t: 'ballon', x: 500, d: 2 }, { t: 'ballonVol', x: 640, d: 3 },
    { t: 'cornet', x: 790, d: 1 }, { t: 'ballon', x: 1010, d: 1 }, { t: 'glace', x: 1220, d: 2 }, { t: 'ballonVol', x: 1370, d: 2 },
    { t: 'cornet', x: 1440, d: 1 }, { t: 'ballonVol', x: 1640, d: 1 }, { t: 'ballon', x: 1860, d: 2 }, { t: 'glace', x: 2050, d: 1 },
    { t: 'cornet', x: 2310, d: 1 }, { t: 'glace', x: 2390, d: 3 }, { t: 'ballon', x: 2580, d: 1 }, { t: 'ballonVol', x: 2690, d: 2 },
    /* sur la piste : les lutins attendent entre les tremplins (jamais là où on retombe) */
    { t: 'cornet', x: 3245, d: 1 }, { t: 'ballonVol', x: 3555, d: 2 }, { t: 'cornet', x: 3885, d: 1 }, { t: 'ballon', x: 4230, d: 2 },
    { t: 'cornet', x: 4340, d: 1 }, { t: 'ballon', x: 4500, d: 1 }, { t: 'ballonVol', x: 4630, d: 1 }, { t: 'glace', x: 4770, d: 2 },
    { t: 'ballon', x: 5120, d: 1 }, { t: 'cornet', x: 5310, d: 1 }, { t: 'ballonVol', x: 5450, d: 2 }, { t: 'glace', x: 5560, d: 2 },
    { t: 'cornet', x: 5720, d: 1 }, { t: 'ballon', x: 5900, d: 2 }, { t: 'glace', x: 6010, d: 1 }, { t: 'cornet', x: 6160, d: 2 }
  ],
  doudous: [].concat(
    ligneDoudous(150, 4, 8), arcDoudous(330), ligneDoudous(560, 3, 8),
    arcDoudous(790), ligneDoudous(890, 3, 40), arcDoudous(1010), ligneDoudous(1128, 3, 48), [{ x: 1310, h: 32 }],
    arcDoudous(1440), ligneDoudous(1508, 3, 34), [{ x: 1730, h: 38 }, { x: 1770, h: 54 }, { x: 1790, h: 70 }], arcDoudous(1860), ligneDoudous(1958, 3, 38),
    ligneDoudous(2205, 3, 26), arcDoudous(2310), ligneDoudous(2466, 3, 32), arcDoudous(2580),
    [{ x: 2920, h: 8 }, { x: 2950, h: 8 }],
    [{ x: 3090, h: 50 }, { x: 3110, h: 66 }, { x: 3130, h: 66 }, { x: 3150, h: 50 }], arcDoudous(3245),
    [{ x: 3390, h: 56 }, { x: 3410, h: 72 }, { x: 3430, h: 72 }, { x: 3450, h: 56 }],
    [{ x: 3720, h: 64 }, { x: 3770, h: 70 }], arcDoudous(3885),
    [{ x: 4040, h: 52 }, { x: 4060, h: 68 }, { x: 4080, h: 52 }], arcDoudous(4230),
    arcDoudous(4340), [{ x: 4410, h: 34 }], arcDoudous(4500), ligneDoudous(4700, 3, 8),
    ligneDoudous(5006, 3, 44), arcDoudous(5120), [{ x: 5210, h: 32 }], arcDoudous(5310), ligneDoudous(5480, 2, 8),
    arcDoudous(5720), [{ x: 5811, h: 34 }], arcDoudous(5900), arcDoudous(6160)
  ),
  dore: { x: 3745, h: 90 },     /* tout en haut du saut du grand tremplin : il faut le snowboard ! */
  decors: [
    { type: 'chaletMarche', x: 730 }, { type: 'sapinGeant', x: 1010 }, { type: 'boiteLettres', x: 1250 },
    { type: 'atelierJouets', x: 1580 },
    { type: 'bonhommeNeige', x: 2150 }, { type: 'bonhommeNeige', x: 2560 }, { type: 'cabaneSki', x: 2700 },
    { type: 'bonhommeNeige', x: 4360 },
    { type: 'etableRennes', x: 4930 }, { type: 'traineau', x: 5340 },
    { type: 'maisonPereNoel', x: 6300 }
  ],
  cartes: [],
  bonus: [{ x: 250, h: 12, type: 'neige' }, { x: 2830, h: 12, type: 'snowboard' }]
};

/* ---------- HALLOWEEN 🎃 : ravins à traverser en balai (vols), couloir noir ---------- */
PB.NIVEAUX.halloween = {
  nom: 'Halloween',
  fin: 6300,
  facade: 'facadeHalloween', dehors: 'dehorsNuit', plafond: false, sansMur: true,
  zones: [
    { de: 0, a: 700, id: 'dehors' },
    { de: 700, a: 1400, id: 'jardin', fond: '#1a0f2e', bas: '#2a2033', sol: 'terre', motif: 'nuitLune' },
    { de: 1400, a: 2100, id: 'cimetiere', fond: '#1a0f2e', bas: '#2a2033', sol: 'terre', motif: 'nuitLune' },
    { de: 2100, a: 2800, id: 'ravin', fond: '#1a0f2e', bas: '#2a2033', sol: 'terre', motif: 'nuitLune' },
    { de: 2800, a: 3500, id: 'hall', fond: '#3a1f48', bas: '#24160e', sol: 'parquetSombre', motif: 'manoir', plafond: 'toiles' },
    { de: 3500, a: 4200, id: 'couloir', fond: '#2a1638', bas: '#24160e', sol: 'parquetSombre', motif: 'manoir', plafond: 'toiles', noir: true },
    { de: 4200, a: 4900, id: 'cuisine', fond: '#3a1f48', bas: '#24160e', sol: 'parquetSombre', motif: 'manoir', plafond: 'toiles' },
    { de: 4900, a: 5600, id: 'marais', fond: '#1a0f2e', bas: '#2a3020', sol: 'boue', motif: 'marais' },
    { de: 5600, a: 6900, id: 'fete', fond: '#1a0f2e', bas: '#2a2033', sol: 'terre', motif: 'nuitLune' }
  ],
  vols: [{ x: 2230, w: 440 }, { x: 5020, w: 460 }],     /* ravins : il faut le balai 🧹 */
  plateformes: [
    { x: 900, y: 126, w: 28, type: 'potiron' }, { x: 1180, y: 120, w: 30, type: 'potiron' },
    { x: 1500, y: 124, w: 22, type: 'tombe' }, { x: 1560, y: 112, w: 22, type: 'tombe' }, { x: 1800, y: 130, w: 40, type: 'cercueil' }, { x: 2000, y: 118, w: 22, type: 'tombe' },
    { x: 2950, y: 110, w: 40, type: 'etagere' }, { x: 3140, y: 100, w: 40, type: 'etagere' }, { x: 3340, y: 130, w: 40, type: 'cercueil' },
    { x: 4350, y: 112, w: 40, type: 'etagere' }, { x: 4600, y: 104, w: 40, type: 'etagere' },
    { x: 5800, y: 124, w: 30, type: 'potiron' }, { x: 6000, y: 120, w: 22, type: 'tombe' }
  ],
  obstacles: [
    { t: 'cornet', x: 330, d: 1 }, { t: 'ballon', x: 500, d: 2 }, { t: 'ballonVol', x: 640, d: 3 },
    { t: 'cornet', x: 790, d: 1 }, { t: 'ballon', x: 1010, d: 1 }, { t: 'ballonVol', x: 1100, d: 2 }, { t: 'glace', x: 1300, d: 2 },
    { t: 'cornet', x: 1440, d: 1 }, { t: 'ballon', x: 1680, d: 1 }, { t: 'glace', x: 1910, d: 2 }, { t: 'ballonVol', x: 2070, d: 1 },
    /* chauves-souris dans le ravin, à différentes hauteurs (sol = hauteur de vol) */
    { t: 'ballonVol', x: 2350, d: 1, sol: 112 }, { t: 'ballonVol', x: 2470, d: 1, sol: 150 }, { t: 'ballonVol', x: 2590, d: 2, sol: 72 },
    { t: 'cornet', x: 2760, d: 1 },
    { t: 'cornet', x: 2870, d: 1 }, { t: 'ballon', x: 3060, d: 1 }, { t: 'ballonVol', x: 3220, d: 2 }, { t: 'glace', x: 3300, d: 1 },
    { t: 'cornet', x: 3600, d: 1 }, { t: 'ballonVol', x: 3780, d: 1 }, { t: 'ballon', x: 3950, d: 2 }, { t: 'cornet', x: 4120, d: 1 },
    { t: 'ballon', x: 4270, d: 1 }, { t: 'cornet', x: 4480, d: 1 }, { t: 'glace', x: 4700, d: 2 }, { t: 'ballonVol', x: 4830, d: 1 },
    { t: 'ballonVol', x: 5130, d: 1, sol: 92 }, { t: 'ballonVol', x: 5250, d: 1, sol: 145 }, { t: 'ballonVol', x: 5370, d: 2, sol: 62 }, { t: 'ballonVol', x: 5450, d: 3, sol: 118 },
    { t: 'cornet', x: 5700, d: 1 }, { t: 'ballon', x: 5900, d: 1 }, { t: 'ballonVol', x: 6090, d: 2 }, { t: 'glace', x: 6210, d: 1 }
  ],
  doudous: [].concat(
    ligneDoudous(150, 4, 8), arcDoudous(330), ligneDoudous(560, 3, 8),
    arcDoudous(790), ligneDoudous(905, 2, 32), arcDoudous(1010), ligneDoudous(1186, 2, 38),
    arcDoudous(1440), [{ x: 1510, h: 34 }, { x: 1570, h: 46 }], arcDoudous(1680), ligneDoudous(1810, 3, 28), [{ x: 2010, h: 40 }],
    [{ x: 2290, h: 60 }, { x: 2320, h: 70 }, { x: 2400, h: 90 }, { x: 2420, h: 90 }, { x: 2470, h: 60 }, { x: 2530, h: 110 }, { x: 2600, h: 40 }, { x: 2640, h: 60 }],
    arcDoudous(2760),
    arcDoudous(2870), ligneDoudous(2958, 3, 48), arcDoudous(3060), ligneDoudous(3148, 3, 58), ligneDoudous(3348, 3, 28),
    arcDoudous(3600), ligneDoudous(3680, 3, 8), arcDoudous(3950), ligneDoudous(4020, 3, 8), arcDoudous(4120),
    arcDoudous(4270), ligneDoudous(4358, 3, 46), arcDoudous(4480), ligneDoudous(4608, 3, 54),
    [{ x: 5070, h: 70 }, { x: 5100, h: 90 }, { x: 5180, h: 30 }, { x: 5200, h: 40 }, { x: 5300, h: 100 }, { x: 5330, h: 100 }, { x: 5410, h: 60 }, { x: 5460, h: 80 }],
    arcDoudous(5700), ligneDoudous(5806, 2, 34), arcDoudous(5900), [{ x: 6010, h: 38 }], arcDoudous(6210)
  ),
  dore: { x: 2530, h: 122 },    /* tout en haut du ravin : il faut voler haut sur le balai ! */
  decors: [
    { type: 'citrouilleDecor', x: 760 }, { type: 'arbreMort', x: 980 }, { type: 'citrouilleDecor', x: 1250 }, { type: 'fantome', x: 1320 },
    { type: 'portailCimetiere', x: 1450 }, { type: 'tombes', x: 1620 }, { type: 'fantome', x: 1760 }, { type: 'arbreMort', x: 1950 },
    { type: 'arbreMort', x: 2150 }, { type: 'arbreMort', x: 2730 },
    { type: 'bibliothequeHantee', x: 2830 }, { type: 'fantome', x: 3100 },
    { type: 'fantome', x: 3720 },
    { type: 'chaudron', x: 4300 }, { type: 'chaudron', x: 4530 }, { type: 'bibliothequeHantee', x: 4700 },
    { type: 'arbreMort', x: 4940 }, { type: 'fantome', x: 5250 },
    { type: 'citrouilleDecor', x: 5650 }, { type: 'fantome', x: 5950 }, { type: 'feteHalloween', x: 6300 }
  ],
  cartes: [],
  bonus: [{ x: 250, h: 12, type: 'bonbons' }, { x: 2160, h: 12, type: 'balai' }, { x: 3530, h: 12, type: 'lanterne' }, { x: 4955, h: 12, type: 'balai' }]
};

/* ---------- PÂQUES 🐣 : œufs cachés (oeufsCaches) et œufs géants (geants) ---------- */
PB.NIVEAUX.paques = {
  nom: 'Pâques',
  fin: 6300,
  facade: 'facadePaques', dehors: 'dehorsPrintemps', plafond: false, sansMur: true,
  zones: [
    { de: 0, a: 700, id: 'dehors' },
    { de: 700, a: 1400, id: 'prairie', fond: '#7cc4f2', bas: '#7cc46a', sol: 'herbe', motif: 'printemps' },
    { de: 1400, a: 2100, id: 'potager', fond: '#7cc4f2', bas: '#7cc46a', sol: 'allee', motif: 'printemps' },
    { de: 2100, a: 2800, id: 'oeuf', fond: '#7cc4f2', bas: '#7cc46a', sol: 'herbe', motif: 'printemps' },
    { de: 2800, a: 3500, id: 'chocolaterie', fond: '#f5e6d0', bas: '#a8703c', sol: 'carrelageChoco', motif: 'chocolaterie', plafond: 'rubans' },
    { de: 3500, a: 4200, id: 'tulipes', fond: '#7cc4f2', bas: '#5aa94a', sol: 'herbe', motif: 'tulipes' },
    { de: 4200, a: 4900, id: 'lapins', fond: '#7cc4f2', bas: '#7cc46a', sol: 'allee', motif: 'printemps' },
    { de: 4900, a: 5600, id: 'cloches', fond: '#7cc4f2', bas: '#7cc46a', sol: 'herbe', motif: 'printemps' },
    { de: 5600, a: 6900, id: 'fete', fond: '#7cc4f2', bas: '#7cc46a', sol: 'herbe', motif: 'printemps' }
  ],
  geants: [{ x: 2500 }, { x: 5300 }],     /* œufs géants en chocolat 🍫 : tape vite ! */
  oeufsCaches: [                           /* les 10 œufs de la chasse 🥚 */
    { x: 780, h: 2 }, { x: 1168, h: 32 }, { x: 1640, h: 2 }, { x: 1815, h: 42 }, { x: 2265, h: 34 },
    { x: 3098, h: 40 }, { x: 3915, h: 40 }, { x: 4415, h: 32 }, { x: 5065, h: 42 }, { x: 6065, h: 34 }
  ],
  plateformes: [
    { x: 900, y: 128, w: 36, type: 'botteFoin' }, { x: 1150, y: 118, w: 36, type: 'botteFoin' },
    { x: 1550, y: 120, w: 30, type: 'champignon' }, { x: 1800, y: 108, w: 30, type: 'nid' }, { x: 2000, y: 126, w: 36, type: 'botteFoin' },
    { x: 2250, y: 116, w: 30, type: 'champignon' },
    { x: 2900, y: 124, w: 40, type: 'tablette' }, { x: 3080, y: 110, w: 40, type: 'tablette' }, { x: 3300, y: 118, w: 40, type: 'tablette' },
    { x: 3650, y: 124, w: 36, type: 'botteFoin' }, { x: 3900, y: 110, w: 30, type: 'nid' },
    { x: 4400, y: 118, w: 30, type: 'champignon' }, { x: 4650, y: 126, w: 36, type: 'botteFoin' },
    { x: 5050, y: 108, w: 30, type: 'nid' },
    { x: 5800, y: 124, w: 36, type: 'botteFoin' }, { x: 6050, y: 116, w: 30, type: 'champignon' }
  ],
  obstacles: [
    { t: 'cornet', x: 330, d: 1 }, { t: 'ballon', x: 500, d: 2 }, { t: 'ballonVol', x: 640, d: 3 },
    { t: 'cornet', x: 1010, d: 1 }, { t: 'glace', x: 1080, d: 2 }, { t: 'ballon', x: 1270, d: 1 }, { t: 'ballonVol', x: 1350, d: 2 },
    { t: 'cornet', x: 1470, d: 1 }, { t: 'ballon', x: 1700, d: 1 }, { t: 'ballonVol', x: 1910, d: 2 }, { t: 'glace', x: 2070, d: 2 },
    { t: 'cornet', x: 2160, d: 1 }, { t: 'ballon', x: 2360, d: 1 }, { t: 'ballonVol', x: 2680, d: 1 }, { t: 'cornet', x: 2760, d: 2 },
    { t: 'cornet', x: 2850, d: 1 }, { t: 'ballon', x: 3010, d: 2 }, { t: 'glace', x: 3200, d: 1 }, { t: 'ballonVol', x: 3430, d: 1 },
    { t: 'cornet', x: 3560, d: 1 }, { t: 'ballon', x: 3780, d: 1 }, { t: 'glace', x: 3850, d: 2 }, { t: 'ballonVol', x: 4060, d: 1 }, { t: 'cornet', x: 4150, d: 2 },
    { t: 'cornet', x: 4250, d: 1 }, { t: 'ballon', x: 4340, d: 1 }, { t: 'cornet', x: 4520, d: 1 }, { t: 'ballon', x: 4600, d: 2 }, { t: 'ballonVol', x: 4770, d: 1 }, { t: 'cornet', x: 4860, d: 2 },
    { t: 'ballon', x: 4980, d: 1 }, { t: 'cornet', x: 5160, d: 1 }, { t: 'ballonVol', x: 5460, d: 1 }, { t: 'glace', x: 5550, d: 2 },
    { t: 'cornet', x: 5700, d: 1 }, { t: 'ballon', x: 5910, d: 1 }, { t: 'ballonVol', x: 6160, d: 2 }, { t: 'glace', x: 6230, d: 1 }
  ],
  doudous: [].concat(
    ligneDoudous(150, 4, 8), arcDoudous(330), ligneDoudous(560, 3, 8),
    ligneDoudous(820, 3, 8), ligneDoudous(906, 2, 30), arcDoudous(1010), arcDoudous(1270),
    arcDoudous(1470), ligneDoudous(1556, 2, 38), arcDoudous(1700), [{ x: 1830, h: 50 }], ligneDoudous(2006, 2, 32),
    arcDoudous(2160), ligneDoudous(2256, 2, 2 + 34), arcDoudous(2360), ligneDoudous(2560, 3, 8), arcDoudous(2760),
    arcDoudous(2850), ligneDoudous(2906, 2, 34), arcDoudous(3010), ligneDoudous(3308, 2, 40), arcDoudous(3200),
    arcDoudous(3560), ligneDoudous(3656, 2, 34), arcDoudous(3780), ligneDoudous(3960, 3, 8), arcDoudous(4150),
    arcDoudous(4250), arcDoudous(4520), [{ x: 4656, h: 32 }, { x: 4676, h: 32 }], arcDoudous(4860),
    arcDoudous(4980), [{ x: 5075, h: 50 }], arcDoudous(5160), ligneDoudous(5370, 3, 8),
    arcDoudous(5700), ligneDoudous(5806, 2, 34), arcDoudous(5910), arcDoudous(6230)
  ),
  dore: { x: 3320, h: 84 },     /* au-dessus de la tablette de chocolat géante */
  decors: [
    { type: 'poussins', x: 740 }, { type: 'lapinGentil', x: 1100 },
    { type: 'potager', x: 1420 },
    { type: 'poussins', x: 2180 },
    { type: 'lapinGentil', x: 3600 },
    { type: 'campLapins', x: 4230 },
    { type: 'grandeCloche', x: 5000 },
    { type: 'poussins', x: 5660 }, { type: 'feteDePaques', x: 6300 }
  ],
  cartes: [],
  bonus: [{ x: 250, h: 12, type: 'choco' }]
};

/* =========================================================
   NIVEAU 3 : LES GRANDS SPORTIFS 🏅
   Les adversaires et les doudous sont placés tout seuls par
   niveauSport() : un adversaire tous les ~170 pixels, jamais
   près d'une ÉPREUVE (mini-jeu), d'un bassin ou d'un trampoline.
   ========================================================= */
function niveauSport(n) {
  const TYPES = ['cornet', 'ballon', 'cornet', 'ballonVol', 'glace', 'ballon', 'cornet', 'ballonVol'];
  const DIFF = [1, 1, 2, 1, 2, 1, 3, 2];
  const loin = (x, l, m) => (l || []).every(e => x < e.x - m || x > e.x + (e.w || 0) + m);
  const trampos = n.plateformes.filter(pl => pl.type === 'trampoline');
  n.obstacles = []; n.doudous = [];
  let i = 0;
  n.zones.slice(1).forEach(z => {
    for (let x = z.de + 110; x < Math.min(z.a - 50, n.fin - 220); x += 170) {
      if (!loin(x, n.epreuves, 170) || !loin(x, n.eaux, 50) || !loin(x, trampos, 80) || !loin(x, n.vols, 60)) continue;
      if (!loin(x, n.glisses, 40)) { n.doudous.push.apply(n.doudous, arcDoudous(x)); continue; }   /* balade sur un animal : que des doudous */
      n.obstacles.push({ t: TYPES[i % TYPES.length], x, d: DIFF[i % DIFF.length] });
      n.doudous.push.apply(n.doudous, arcDoudous(x));
      if (loin(x + 85, n.epreuves, 120)) n.doudous.push.apply(n.doudous, ligneDoudous(x + 70, 2, 8));
      i++;
    }
  });
  n.plateformes.forEach(pl => { if (pl.type !== 'trampoline') n.doudous.push.apply(n.doudous, ligneDoudous(pl.x + 6, Math.max(1, Math.floor(pl.w / 16)), PB.CONFIG.SOL - pl.y + 8)); });
  (n.vols || []).forEach(e => { for (let x = e.x + 50; x < e.x + e.w - 30; x += 40) n.doudous.push({ x, h: 46 + ((x / 40) % 3 | 0) * 16 }); });
  (n.eaux || []).forEach(e => { for (let x = e.x + 40; x < e.x + e.w - 30; x += 34) n.doudous.push({ x, h: 40 + ((x / 34) % 3 | 0) * 14 }); });
  n.doudous.push.apply(n.doudous, ligneDoudous(150, 4, 8));
  n.cartes = []; n.sansMur = true; n.plafond = false;
  return n;
}
const PELOUSE = { fond: '#2b5aa8', bas: '#4f9a3f', sol: 'pelouse', motif: 'tribunes' };
const PISTE = { fond: '#2b5aa8', bas: '#5fae4e', sol: 'piste', motif: 'stadeAthle' };
const BASSIN = { fond: '#e8f4fb', bas: '#c9d3df', sol: 'carrelage', motif: 'piscine' };
const GYMNASE = { fond: '#f3e2c4', bas: '#d9b077', sol: 'parquetGym', motif: 'gymnase' };
const zone = (de, id, style, plus) => Object.assign({ de, a: de + 700, id }, style, plus || {});

/* ⚽ FOOTBALL : on entre par le grand stade */
PB.NIVEAUX.foot = niveauSport({
  nom: 'Football', fin: 6300, facade: 'facadeStade', dehors: 'dehorsStade',
  zones: [
    { de: 0, a: 700, id: 'dehors' },
    zone(700, 'vestiaires', { fond: '#d6dde6', bas: '#8a8f98', sol: 'beton', motif: 'vestiaires', plafond: 'neons' }),
    zone(1400, 'pelouse', PELOUSE), zone(2100, 'penalty', PELOUSE), zone(2800, 'entrainement', PELOUSE),
    zone(3500, 'jongles', PELOUSE), zone(4200, 'tribunes', PELOUSE),
    zone(4900, 'vestiaires2', { fond: '#d6dde6', bas: '#8a8f98', sol: 'beton', motif: 'vestiaires', plafond: 'neons' }),
    Object.assign(zone(5600, 'finale', PELOUSE), { a: 6900 })
  ],
  epreuves: [{ x: 2450, jeu: 'penalty' }, { x: 3850, jeu: 'jongles' }],
  plateformes: [
    { x: 900, y: 128, w: 44, type: 'banc' }, { x: 1150, y: 112, w: 30, type: 'casiers' },
    { x: 1600, y: 112, w: 44, type: 'cage' }, { x: 1880, y: 128, w: 44, type: 'banc' },
    { x: 2950, y: 110, w: 44, type: 'cage' }, { x: 3250, y: 126, w: 50, type: 'panneauPub' },
    { x: 4400, y: 108, w: 44, type: 'cage' }, { x: 4680, y: 126, w: 50, type: 'panneauPub' },
    { x: 5100, y: 128, w: 44, type: 'banc' }, { x: 5350, y: 112, w: 30, type: 'casiers' },
    { x: 5900, y: 120, w: 36, type: 'podium' }
  ],
  dore: { x: 4422, h: 86 },     /* au-dessus de la cage de but : saute depuis la barre ! */
  decors: [{ type: 'bancTouche', x: 2150 }, { type: 'bancTouche', x: 4950 }, { type: 'coupe', x: 6300 }],
  bonus: [{ x: 250, h: 12, type: 'footBall' }]
});

/* 🏃 ATHLÉTISME : course, lancer, saut */
PB.NIVEAUX.athle = niveauSport({
  nom: 'Athlétisme', fin: 6300, facade: 'facadeAthle', dehors: 'dehorsStade',
  zones: [
    { de: 0, a: 700, id: 'dehors' },
    zone(700, 'echauffement', PISTE), zone(1400, 'course', PISTE), zone(2100, 'haies', PISTE),
    zone(2800, 'lancer', PISTE), zone(3500, 'hauteur', PISTE), zone(4200, 'saut', PISTE, { sol: 'piste' }),
    zone(4900, 'relais', PISTE), Object.assign(zone(5600, 'podium', PISTE), { a: 6900 })
  ],
  epreuves: [{ x: 1750, jeu: 'course' }, { x: 3150, jeu: 'lancer' }, { x: 4550, jeu: 'saut' }],
  plateformes: [
    { x: 900, y: 138, w: 16, type: 'plotsDepart' }, { x: 1150, y: 122, w: 50, type: 'tribuneBanc' },
    { x: 2300, y: 128, w: 44, type: 'tapisSaut' }, { x: 2600, y: 118, w: 50, type: 'tribuneBanc' },
    { x: 3694, y: 134, w: 76, type: 'tapisSaut' }, { x: 3950, y: 116, w: 44, type: 'tapisSaut' },
    { x: 5000, y: 138, w: 16, type: 'plotsDepart' }, { x: 5250, y: 120, w: 50, type: 'tribuneBanc' }
  ],
  dore: { x: 3972, h: 90 },     /* au-dessus du grand tapis de saut */
  decors: [{ type: 'sautoirDecor', x: 3700 }, { type: 'podiumFinal', x: 6300 }],
  bonus: [{ x: 250, h: 12, type: 'temoin' }]
});

/* 🏊 NATATION : la grande piscine (on nage sans matériel) */
PB.NIVEAUX.natation = niveauSport({
  nom: 'Natation', fin: 6300, facade: 'facadePiscine', dehors: 'dehorsPiscine', piscine: true,
  zones: [
    { de: 0, a: 700, id: 'dehors' },
    zone(700, 'hall', BASSIN, { motif: 'hallPiscine' }), zone(1400, 'bassin1', BASSIN), zone(2100, 'plongeoir', BASSIN),
    zone(2800, 'bassin2', BASSIN), zone(3500, 'nage', BASSIN), zone(4200, 'toboggan', BASSIN),
    zone(4900, 'bassin3', BASSIN), Object.assign(zone(5600, 'fin', BASSIN), { a: 6900 })
  ],
  eaux: [{ x: 1520, w: 420 }, { x: 2900, w: 520 }, { x: 4450, w: 360 }, { x: 5050, w: 400 }],
  epreuves: [{ x: 2450, jeu: 'plongeon' }, { x: 3850, jeu: 'nage' }],
  plateformes: [
    { x: 900, y: 136, w: 32, type: 'transat' }, { x: 1200, y: 136, w: 32, type: 'transat' },
    { x: 1470, y: 138, w: 14, type: 'plot' }, { x: 2650, y: 100, w: 40, type: 'tremplinPiscine' },
    { x: 2860, y: 138, w: 14, type: 'plot' }, { x: 4410, y: 138, w: 14, type: 'plot' },
    { x: 5700, y: 136, w: 32, type: 'transat' }
  ],
  dore: { x: 2672, h: 96 },     /* tout en haut du grand plongeoir */
  decors: [{ type: 'coinBouees', x: 1000 }, { type: 'toboggan', x: 4250 }, { type: 'coinBouees', x: 5820 }, { type: 'podiumFinal', x: 6300 }],
  bonus: [{ x: 250, h: 12, type: 'eau' }]
});

/* 🤸 GYMNASTIQUE : le grand gymnase */
PB.NIVEAUX.gym = niveauSport({
  nom: 'Gymnastique', fin: 6300, facade: 'facadeGymnase', dehors: 'dehorsGymnase',
  zones: [
    { de: 0, a: 700, id: 'dehors' },
    zone(700, 'gymnase', GYMNASE), zone(1400, 'agres', GYMNASE), zone(2100, 'poutre', GYMNASE),
    zone(2800, 'trampolines', GYMNASE, { sol: 'praticable' }), zone(3500, 'sol', GYMNASE, { sol: 'praticable' }),
    zone(4200, 'barres', GYMNASE), zone(4900, 'cordes', GYMNASE), Object.assign(zone(5600, 'fin', GYMNASE), { a: 6900 })
  ],
  epreuves: [{ x: 2450, jeu: 'poutre' }, { x: 3850, jeu: 'sol' }],
  plateformes: [
    { x: 900, y: 134, w: 40, type: 'tapis' }, { x: 1150, y: 124, w: 34, type: 'cheval' },
    { x: 1550, y: 120, w: 60, type: 'poutre' }, { x: 1850, y: 122, w: 34, type: 'cheval' },
    { x: 2950, w: 30, type: 'trampoline' }, { x: 3150, y: 104, w: 40, type: 'tapis' },
    { x: 4300, y: 118, w: 60, type: 'poutre' }, { x: 4600, y: 108, w: 30, type: 'barres' },
    { x: 5000, w: 30, type: 'trampoline' }, { x: 5150, y: 112, w: 40, type: 'tapis' }, { x: 5400, y: 124, w: 34, type: 'cheval' }
  ],
  dore: { x: 4615, h: 98 },     /* au-dessus des barres */
  decors: [{ type: 'anneaux', x: 4380 }, { type: 'cordeGym', x: 5260 }, { type: 'cordeGym', x: 5300 }, { type: 'juges', x: 5760 }, { type: 'podiumFinal', x: 6300 }],
  bonus: [{ x: 250, h: 12, type: 'massue' }]
});

/* 🛹 SPORTS URBAINS : le skatepark (BMX, trottinette, roller, skate) */
const SKATEPARK = { fond: '#ffd3a1', bas: '#8a9099', sol: 'bitume', motif: 'skatepark' };
PB.NIVEAUX.urbain = niveauSport({
  nom: 'Sports urbains', fin: 6300, facade: 'facadeSkatepark', dehors: 'dehorsSkatepark',
  zones: [
    { de: 0, a: 700, id: 'dehors' },
    zone(700, 'entree', SKATEPARK), zone(1400, 'bmx', SKATEPARK), zone(2100, 'rampes', SKATEPARK),
    zone(2800, 'trottinette', SKATEPARK), zone(3500, 'roller', SKATEPARK), zone(4200, 'rails', SKATEPARK),
    zone(4900, 'skate', SKATEPARK), Object.assign(zone(5600, 'fin', SKATEPARK), { a: 6900 })
  ],
  epreuves: [{ x: 1750, jeu: 'bmx' }, { x: 2950, jeu: 'trottinette' }, { x: 4150, jeu: 'roller' }, { x: 5350, jeu: 'skate' }],
  plateformes: [
    { x: 900, y: 132, w: 40, type: 'muret' }, { x: 1150, y: 126, w: 50, type: 'rail' },
    { x: 2250, y: 118, w: 46, type: 'rampe' }, { x: 2550, y: 126, w: 60, type: 'rail' },
    { x: 3400, y: 132, w: 40, type: 'muret' }, { x: 3650, y: 114, w: 46, type: 'rampe' },
    { x: 4500, y: 124, w: 60, type: 'rail' }, { x: 4800, y: 104, w: 40, type: 'muret' },
    { x: 5750, y: 120, w: 46, type: 'rampe' }
  ],
  dore: { x: 4818, h: 92 },     /* au-dessus du grand muret */
  decors: [{ type: 'quarterDecor', x: 1450 }, { type: 'spectateursUrbains', x: 2050 }, { type: 'quarterDecor', x: 3300 },
    { type: 'spectateursUrbains', x: 4400 }, { type: 'quarterDecor', x: 5100 }, { type: 'podiumFinal', x: 6300 }],
  bonus: [{ x: 250, h: 12, type: 'frisbee' }]
});

/* ⛳ GOLF : le mini-golf puis le grand parcours */
const MINIGOLF = { fond: '#5aa9ff', bas: '#2fd06a', sol: 'gazonMini', motif: 'minigolf' };
const PARCOURS_GOLF = { fond: '#5aa9ff', bas: '#5fbf4e', sol: 'fairway', motif: 'golf' };
PB.NIVEAUX.golf = niveauSport({
  nom: 'Golf', fin: 6300, facade: 'facadeGolf', dehors: 'dehorsGolf',
  zones: [
    { de: 0, a: 700, id: 'dehors' },
    zone(700, 'minigolf', MINIGOLF), zone(1400, 'moulin', MINIGOLF), zone(2100, 'chateau', MINIGOLF),
    zone(2800, 'depart', PARCOURS_GOLF), zone(3500, 'bunker', PARCOURS_GOLF, { sol: 'sable' }), zone(4200, 'fairway', PARCOURS_GOLF),
    zone(4900, 'green', PARCOURS_GOLF), Object.assign(zone(5600, 'fin', PARCOURS_GOLF), { a: 6900 })
  ],
  epreuves: [{ x: 2350, jeu: 'minigolf' }, { x: 4550, jeu: 'golf' }],
  plateformes: [
    { x: 950, y: 126, w: 40, type: 'chateauMini' }, { x: 1700, y: 120, w: 40, type: 'chateauMini' },
    { x: 2700, y: 116, w: 44, type: 'voiturette' }, { x: 3100, y: 136, w: 50, type: 'tertre' },
    { x: 3800, y: 116, w: 44, type: 'voiturette' }, { x: 4900, y: 136, w: 50, type: 'tertre' },
    { x: 5300, y: 116, w: 44, type: 'voiturette' }
  ],
  dore: { x: 1718, h: 92 },     /* sur le petit château du mini-golf */
  decors: [{ type: 'moulinGolf', x: 1450 }, { type: 'drapeauTrou', x: 2000 }, { type: 'sacGolf', x: 3050 },
    { type: 'drapeauTrou', x: 4300 }, { type: 'sacGolf', x: 5150 }, { type: 'drapeauTrou', x: 5900 }, { type: 'podiumFinal', x: 6300 }],
  bonus: [{ x: 250, h: 12, type: 'golfBalle' }]
});

/* =========================================================
   NIVEAUX PLUS LONGS : on ajoute un morceau de parcours
   à la fin de chaque décor (sauf le dehors et le dernier).
   longueur = taille du morceau ajouté (en pixels du jeu)
   ========================================================= */
PB.ALLONGER = { cabana: 550, chapelier: 500, kiabi: 750, denain: 600, tortuga: 550, nausicaa: 550, noel: 550, halloween: 550, paques: 550, foot: 550, athle: 550, natation: 550, gym: 550, urbain: 550, golf: 550 };

PB.allongerTout = function (ids) {
  const TYPES = ['cornet', 'ballon', 'ballonVol', 'glace', 'ballon', 'cornet', 'ballonVol'];
  const DIFF = [1, 2, 1, 3, 1, 2, 2];
  for (const id of ids) {
    if (!PB.ALLONGER[id] || !PB.NIVEAUX[id]) continue;
    const niv = PB.NIVEAUX[id], L = PB.ALLONGER[id];
    /* points où on insère : fin de chaque décor, si rien ne passe par-dessus (escalator, passerelle…) */
    const points = niv.zones.slice(1, -1).map(z => z.a)
      .filter(p => !niv.plateformes.some(pl => pl.x < p && pl.x + pl.w > p) && !(niv.eaux || []).concat(niv.vols || [], niv.glisses || []).some(e => e.x < p && e.x + e.w > p));
    const dec = x => x + L * points.filter(p => p <= x).length;
    const bouge = o => { o.x = dec(o.x); return o; };
    niv.zones.forEach(z => { z.de = dec(z.de); z.a = dec(z.a); });
    niv.zones[0].de = 0;
    ['plateformes', 'obstacles', 'doudous', 'decors', 'enigmes', 'bonus', 'eaux', 'portes', 'vols', 'glisses', 'geants', 'oeufsCaches', 'epreuves'].forEach(k => (niv[k] || []).forEach(bouge));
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
      const arme = PB.ARME_ETAPE[id];
      if (n % 3 === 0 && arme) {
        niv.bonus.push({ x: s + 60, h: 12, type: arme });
      }
    });
  }
};
/* l'objet à lancer donné dans les morceaux ajoutés, pour chaque étape */
PB.ARME_ETAPE = { kiabi: 'baguette', chapelier: 'lapin', denain: 'foot', tortuga: 'balles', nausicaa: 'bulles', noel: 'neige', halloween: 'bonbons', paques: 'choco', foot: 'footBall', athle: 'temoin', natation: 'eau', gym: 'massue', urbain: 'frisbee', golf: 'golfBalle' };
PB.allongerTout(Object.keys(PB.ALLONGER));

/* =========================================================
   PLUS DIFFICILE  ✏️ : des TROUS à sauter et des PANNEAUX
   suspendus sous lesquels il faut SE BAISSER (bouton ⬇).
   On les place tout seuls là où il y a de la place
   (pas près d'un piège, d'une plateforme, d'une carte…).
   ESPACE = distance mini entre deux de ces passages.
   ========================================================= */
PB.DIFFICULTE = { ESPACE: 520, LARGEUR_TROU: 30 };
PB.ajouterTrousEtPanneaux = function (ids) {
  const D = PB.DIFFICULTE;
  for (const id of ids) {
    const niv = PB.NIVEAUX[id];
    niv.trous = [];
    const libre = (a, b) =>
      !niv.obstacles.some(o => o.x > a - 70 && o.x < b + 70) &&
      !niv.plateformes.some(pl => pl.x - (pl.trampo || 0) < b + 50 && pl.x + pl.w + (pl.type === 'trampoline' ? 170 : pl.face ? 60 : 0) > a - 50) &&
      !(niv.cartes || []).some(k => Math.abs(k.x - (a + b) / 2) < 90) &&
      !(niv.bonus || []).some(k => Math.abs(k.x - (a + b) / 2) < 60) &&
      !(niv.enigmes || []).some(e => e.x > a - 90 && e.x < b + 90) &&
      !niv.zones.some(z => z.metier && Math.abs(z.de + 50 - (a + b) / 2) < 70) &&
      !(niv.eaux || []).some(e => e.x - 60 < b && e.x + e.w + 60 > a) &&
      !(niv.portes || []).some(e => e.x > a - 90 && e.x < b + 90) &&
      !(niv.vols || []).concat(niv.glisses || []).some(e => e.x - 80 < b && e.x + e.w + 60 > a) &&
      !(niv.geants || []).concat(niv.oeufsCaches || []).some(e => Math.abs(e.x - (a + b) / 2) < 90) &&
      !(niv.epreuves || []).some(e => e.x > a - 150 && e.x < b + 180) &&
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
        } else if (!(niv.gravite < 1)) {                              /* pas de panneau quand on flotte (Lune, planète) */
          niv.obstacles.push({ t: 'barre', x: a + 6, d });
          niv.doudous = niv.doudous.filter(k => !(k.h > 14 && Math.abs(k.x - a - 6) < 16));
          niv.doudous.push({ x: a + 6, h: 5 });                       /* un doudou à ramasser en dessous */
        }
        n++; x += D.ESPACE;
      } else x += 40;
    }
  }
};
PB.ajouterTrousEtPanneaux(Object.keys(PB.NIVEAUX));

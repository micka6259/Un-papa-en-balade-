/* =========================================================
   RÉGLAGES DU JEU  ✏️
   Les distances sont en "pixels du jeu" (l'écran fait
   180 pixels de haut, puis il est agrandi).
   ========================================================= */
window.PB = window.PB || {};

PB.CONFIG = {
  HAUTEUR: 180,       // hauteur de l'écran du jeu en gros pixels
  SOL: 150,           // hauteur du sol
  GRAVITE: 900,
  GRIMPE: 72,         // vitesse d'escalade (pixels par seconde)
  REBOND: 470,        // force du trampoline
  EAU_HAUT: 46,       // surface de l'eau (Nausicaá)
  NAGE: 190,          // coup de nageoire sous l'eau
  EAU_VITESSE: 0.85,  // on avance un peu moins vite dans l'eau
  SOUFFLE: 2.5,       // secondes sous l'eau sans matériel avant de perdre un ❤️

  PERSOS: {
    papa:  { nom: 'Papa', desc: 'Saute le plus haut · +1 ❤️', saut: 335, vitesse: 1.0, coeursBonus: 1, larg: 10, haut: 32, doubleSaut: false, baisser: true },
    fiston:{ nom: 'Fiston', desc: 'Le plus rapide · tout petit', saut: 290, vitesse: 1.08, coeursBonus: 0, larg: 8, haut: 20, doubleSaut: false, baisser: true },
    duo:   { nom: 'Papa + Fiston', desc: 'Double saut en l\'air !', saut: 300, vitesse: 1.0, coeursBonus: 0, larg: 12, haut: 36, doubleSaut: true, baisser: true },

    /* Personnages des cartes : on trouve d'abord leur carte, puis on les débloque avec les doudous de la tirelire.
       prix = doudous à dépenser.  Pouvoirs possibles :
         armeDepart = objets à lancer dès le début   aimant = attire les doudous proches
         pointsDoudou = points des doudous multipliés invincible = secondes protégé après un choc */
    sofia:     { carte: true, prix: 300, nom: 'Sofia', desc: 'Super rapide 💨', saut: 295, vitesse: 1.18, coeursBonus: 0, larg: 8, haut: 20, doubleSaut: false, baisser: true },
    issa:      { carte: true, prix: 300, nom: 'Issa', desc: 'Part avec 3 ballons ⚽', saut: 290, vitesse: 1.08, coeursBonus: 0, larg: 8, haut: 20, doubleSaut: false, baisser: true, armeDepart: { type: 'foot', n: 3, emoji: '⚽' } },
    arthur:    { carte: true, prix: 300, nom: 'Arthur', desc: 'Double saut 🦘', saut: 285, vitesse: 1.08, coeursBonus: 0, larg: 8, haut: 20, doubleSaut: true, baisser: true },
    maman:     { carte: true, prix: 500, nom: 'Maman', desc: '+2 ❤️ : plein de câlins !', saut: 320, vitesse: 1.0, coeursBonus: 2, larg: 10, haut: 32, doubleSaut: false, baisser: true },
    martial:   { carte: true, prix: 500, nom: 'Tonton Martial', desc: '+1 ❤️ · 2 ballons ⚽ au départ', saut: 320, vitesse: 1.0, coeursBonus: 1, larg: 10, haut: 32, doubleSaut: false, baisser: true, armeDepart: { type: 'foot', n: 2, emoji: '⚽' } },
    lili:      { carte: true, prix: 500, nom: 'Tatie Lili', desc: 'Saute le plus haut du jeu 👟', saut: 365, vitesse: 1.05, coeursBonus: 0, larg: 10, haut: 32, doubleSaut: false, baisser: true },
    gigi:      { carte: true, prix: 800, nom: 'Papy Gigi', desc: 'Doudous = 2× plus de points 😄', saut: 320, vitesse: 1.0, coeursBonus: 0, larg: 10, haut: 32, doubleSaut: false, baisser: true, pointsDoudou: 2 },
    gaby:      { carte: true, prix: 800, nom: 'Mamie Gaby', desc: 'Bisou magique : protégée 2× plus longtemps 😘', saut: 320, vitesse: 1.0, coeursBonus: 0, larg: 10, haut: 32, doubleSaut: false, baisser: true, invincible: 3.5 },
    marieange: { carte: true, prix: 800, nom: 'Mamie Marie-Ange', desc: 'Aimant à doudous 🍪', saut: 320, vitesse: 1.0, coeursBonus: 0, larg: 10, haut: 32, doubleSaut: false, baisser: true, aimant: 45 },
    noel:      { carte: true, prix: 800, nom: 'Papy Noël', desc: '+1 ❤️ · hotte de 3 étoiles ✨', saut: 320, vitesse: 1.0, coeursBonus: 1, larg: 10, haut: 32, doubleSaut: false, baisser: true, armeDepart: { type: 'sort', n: 3, emoji: '✨' } }
  },

  DIFFICULTES: {
    facile:    { nom: 'Facile', vitesse: 82, coeurs: 4, niveau: 1, multi: 1 },
    normal:    { nom: 'Normal', vitesse: 100, coeurs: 3, niveau: 2, multi: 1.5 },
    difficile: { nom: 'Difficile', vitesse: 122, coeurs: 2, niveau: 3, multi: 2 }
  },

  POINTS: { distance: 1, doudou: 10, dore: 150, coeur: 50, comboMax: 5 }
};

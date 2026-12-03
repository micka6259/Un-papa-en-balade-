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

  PERSOS: {
    papa:  { nom: 'Papa', desc: 'Saute le plus haut · +1 ❤️', saut: 335, vitesse: 1.0, coeursBonus: 1, larg: 10, haut: 32, doubleSaut: false, baisser: false },
    fiston:{ nom: 'Fiston', desc: 'Rapide · peut se baisser ⬇', saut: 290, vitesse: 1.08, coeursBonus: 0, larg: 8, haut: 20, doubleSaut: false, baisser: true },
    duo:   { nom: 'Papa + Fiston', desc: 'Double saut en l\'air !', saut: 300, vitesse: 1.0, coeursBonus: 0, larg: 12, haut: 36, doubleSaut: true, baisser: false }
  },

  DIFFICULTES: {
    facile:    { nom: 'Facile', vitesse: 82, coeurs: 4, niveau: 1, multi: 1 },
    normal:    { nom: 'Normal', vitesse: 100, coeurs: 3, niveau: 2, multi: 1.5 },
    difficile: { nom: 'Difficile', vitesse: 122, coeurs: 2, niveau: 3, multi: 2 }
  },

  POINTS: { distance: 1, doudou: 10, dore: 150, coeur: 50, comboMax: 5 }
};

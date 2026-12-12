/* =========================================================
   NIVEAUX 3D : les données de chaque niveau de la partie 2
   ---------------------------------------------------------
   Un niveau = une liste d'éléments posés le long du chemin.
   x = distance depuis le départ (1 unité = 20 pixels du jeu
   classique), y = hauteur au-dessus du sol.

   Éléments possibles (t = type) :
     doudou, dore (doudou doré caché), coeur, arme (3 ballons à lancer)
     plot (à sauter), ballon (roule vers nous), camion (jouet qui avance)
     avion (vole : se baisser), peluche (tombe d'en haut)
     trou (l = largeur, une piscine à balles en dessous)
     bloc (plateforme : y = dessus, l = largeur), trampo (fait rebondir)
     bouton (bloc « ! » à taper de la tête : ouvre la porte en x = porte)
     zone (nom affiché quand on arrive + maison du décor)

   ✏️ Modèle à copier pour les prochains niveaux : Little Cabana.
   ========================================================= */
import * as T from './three.min.js?v=35';
import * as M from './modeles3d.js?v=35';

/* petit raccourci : une rangée de doudous */
function rangee(liste, x, n, y, pas) { for (let i = 0; i < n; i++) liste.push({ t: 'doudou', x: x + i * (pas || 1.2), y: y || 0.3 }); }
/* un arc de doudous (pour montrer où sauter) */
function arc(liste, x, n, h) { for (let i = 0; i < n; i++) { const f = i / (n - 1); liste.push({ t: 'doudou', x: x + i * 0.9, y: 0.4 + Math.sin(f * Math.PI) * h }); } }

function elementsCabana() {
  const L = [];
  /* 1. Dehors : on apprend à sauter */
  L.push({ t: 'zone', x: 4, nom: '🏠 Little Cabana', col: '#ff8fb8', toit: '#e8577a', l: 8 });
  rangee(L, 6, 4);
  L.push({ t: 'plot', x: 14 }); arc(L, 12.5, 4, 2.2);
  rangee(L, 18, 3);
  L.push({ t: 'plot', x: 24 });
  L.push({ t: 'ballon', x: 34 });
  /* 2. Chez la nounou : blocs jouets */
  L.push({ t: 'zone', x: 40, nom: '🧸 La nounou', col: '#ffe08a', toit: '#ff9f43', l: 7 });
  L.push({ t: 'bloc', x: 44, y: 1.6, l: 3, col: '#5aa9ff', lettres: 'ABC' });
  rangee(L, 43, 3, 2.0, 1.0);
  L.push({ t: 'plot', x: 49 });
  L.push({ t: 'bloc', x: 53, y: 2.0, l: 3, col: '#7bd389', lettres: '123' });
  L.push({ t: 'coeur', x: 53, y: 2.6 });
  L.push({ t: 'ballon', x: 62 });
  rangee(L, 58, 3);
  /* 3. Le garage : le mécanisme ! taper le bloc « ! » pour ouvrir la porte */
  L.push({ t: 'zone', x: 68, nom: '🔧 Le garage', col: '#c9ccd1', toit: '#5a5f68', l: 8 });
  L.push({ t: 'bouton', x: 76.7, porte: 77.4 });
  rangee(L, 79, 4);
  L.push({ t: 'plot', x: 85 });
  /* 4. La caserne : le camion de pompiers jouet… puis MINI-JEU 1 */
  L.push({ t: 'zone', x: 92, nom: '🚒 La caserne', col: '#ff6b6b', toit: '#b81b21', l: 8 });
  L.push({ t: 'arme', x: 93, y: 0.4 });
  L.push({ t: 'camion', x: 104 });
  rangee(L, 99, 3);
  L.push({ t: 'plot', x: 110 }); arc(L, 108.5, 4, 2.2);
  L.push({ t: 'mini', x: 116, jeu: 'feux', emoji: '🚒' });
  L.push({ t: 'drapeau', x: 118 });
  L.push({ t: 'camion', x: 130 });
  /* 5. La piscine à balles : trampolines, doudou doré… puis MINI-JEU 2 */
  L.push({ t: 'zone', x: 132, nom: '🎈 La piscine à balles', col: '#9b6bff', toit: '#6a2bb8', l: 9 });
  L.push({ t: 'trampo', x: 136 });
  arc(L, 136.5, 5, 2.8);
  L.push({ t: 'trou', x: 142, l: 2.2 });
  rangee(L, 145, 3);
  L.push({ t: 'trampo', x: 150 });
  L.push({ t: 'doudou', x: 149, y: 2.2 }); /* indice : sauter SUR le trampoline = super rebond */
  L.push({ t: 'bloc', x: 154, y: 4.2, l: 2, col: '#ffd23f', lettres: '★' });
  L.push({ t: 'dore', x: 154, y: 4.6 });
  L.push({ t: 'trou', x: 159, l: 2.0 });
  L.push({ t: 'mini', x: 166, jeu: 'couleurs', emoji: '🎈' });
  L.push({ t: 'drapeau', x: 168 });
  /* 6. L'école : les avions en papier (se baisser !) */
  L.push({ t: 'zone', x: 172, nom: "✏️ L'école", col: '#7bd389', toit: '#2f7a4a', l: 8 });
  L.push({ t: 'avion', x: 184, y: 1.2 });
  rangee(L, 181, 3, 0.2);
  L.push({ t: 'avion', x: 193, y: 1.2 });
  L.push({ t: 'plot', x: 192.5 });
  L.push({ t: 'avion', x: 205, y: 1.2 });
  /* 7. Le salon de coiffure : des bigoudis roulent ! */
  L.push({ t: 'zone', x: 206, nom: '💇 Le coiffeur', col: '#ffb3d9', toit: '#e8577a', l: 7 });
  L.push({ t: 'ballon', x: 216 }); rangee(L, 212, 3);
  L.push({ t: 'bloc', x: 222, y: 1.8, l: 4, col: '#ff8fb8', lettres: '✂' });
  rangee(L, 220.8, 4, 2.2, 0.8);
  L.push({ t: 'ballon', x: 232 });
  /* 8. Le docteur : l'ambulance jouet */
  L.push({ t: 'zone', x: 236, nom: '🩺 Le docteur', col: '#ffffff', toit: '#5aa9ff', l: 7 });
  L.push({ t: 'coeur', x: 239, y: 0.4 });
  L.push({ t: 'camion', x: 252, col: '#f4f4f0' });
  rangee(L, 246, 3);
  L.push({ t: 'trou', x: 256, l: 2.0 }); arc(L, 255, 4, 2.4);
  /* 9. Le market : des peluches tombent des étagères */
  L.push({ t: 'zone', x: 262, nom: '🛒 Le market', col: '#5aa9ff', toit: '#2f6fd8', l: 9 });
  L.push({ t: 'peluche', x: 269 });
  rangee(L, 271, 3);
  L.push({ t: 'peluche', x: 277 });
  L.push({ t: 'coeur', x: 280, y: 0.4 });
  L.push({ t: 'peluche', x: 284 });
  /* 10. La boulangerie… puis MINI-JEU 3 */
  L.push({ t: 'zone', x: 290, nom: '🥐 La boulangerie', col: '#f6d8a8', toit: '#c96d28', l: 7 });
  L.push({ t: 'trou', x: 294, l: 2.0 }); arc(L, 293, 4, 2.4);
  rangee(L, 298, 3);
  L.push({ t: 'plot', x: 304 });
  L.push({ t: 'mini', x: 310, jeu: 'gateau', emoji: '🎂' });
  L.push({ t: 'drapeau', x: 312 });
  /* 11. Le parc : un dernier parcours avant le boss */
  L.push({ t: 'zone', x: 316, nom: '🌳 Le parc', col: '#a8e6a1', toit: '#2fae5a', l: 7 });
  L.push({ t: 'trampo', x: 322 }); arc(L, 322.5, 5, 2.8);
  L.push({ t: 'bloc', x: 330, y: 1.6, l: 3, col: '#9b6bff', lettres: 'FIN' });
  rangee(L, 329, 3, 2.0, 1.0);
  L.push({ t: 'ballon', x: 340 });
  L.push({ t: 'trou', x: 343, l: 2.2 });
  L.push({ t: 'coeur', x: 348, y: 0.4 });
  L.push({ t: 'zone', x: 356, nom: '🍽️ Le restaurant du Chef', col: '#fff8ee', toit: '#e8423f', l: 12 });
  return L;
}

/* Décor de Little Cabana : un village de jeux pour enfants */
function decorCabana(scene, rnd) {
  const cols = ['#ff5fa2', '#ffd23f', '#5aa9ff', '#7bd389', '#9b6bff', '#ff9f43'];
  /* arbres et ballons au loin */
  for (let x = -10; x < 390; x += 5 + rnd() * 4) {
    const a = M.arbre(2.5 + rnd() * 2); a.position.set(x, 0, -11 - rnd() * 3); scene.add(a);
  }
  for (let x = 0; x < 380; x += 9 + rnd() * 6) {
    const b = M.ballonFete(cols[Math.floor(rnd() * 6)]); b.position.set(x, 3.6 + rnd() * 2, -3 - rnd() * 2);
    b.userData.flotte = rnd() * 6; scene.add(b);
  }
  /* guirlandes de fanions */
  for (let x = 0; x < 380; x += 14) { const g = M.guirlande(10, 5.4); g.position.set(x + 5, 0, -4.2); scene.add(g); }
  /* petites barrières devant (premier plan) */
  for (let x = -6; x < 380; x += 2.4) {
    const p = M.piece(M.G.boite, cols[Math.round(x / 2.4 + 60) % 6], 0.15, 0.6, 0.15, x, 0.3, 2.6);
    scene.add(p);
  }
  scene.add(M.piece(M.G.boite, '#ffffff', 390, 0.08, 0.12, 185, 0.55, 2.6));
}

export const NIVEAUX = {
  cabana: {
    nom: 'Little Cabana', emoji: '🏠', musique: 'cabana',
    ciel: '#bfe6ff', brume: '#ffe9f2', sol1: '#ffd6e8', sol2: '#d6f0ff', solBord: '#ff8fb8',
    arene: 362,
    boss: 'chef',
    elements: elementsCabana,
    decor: decorCabana,
    bulles: [['Fiston', 'Papa ! Little Cabana est en 3D !'], ['Papa', 'Ramasse les doudous… et attention aux pièges !']]
  }
};

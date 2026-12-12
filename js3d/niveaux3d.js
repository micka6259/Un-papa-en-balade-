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
import * as T from './three.min.js?v=34';
import * as M from './modeles3d.js?v=34';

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
  /* 4. La caserne : le camion de pompiers jouet arrive ! */
  L.push({ t: 'zone', x: 92, nom: '🚒 La caserne', col: '#ff6b6b', toit: '#b81b21', l: 8 });
  L.push({ t: 'arme', x: 93, y: 0.4 });
  L.push({ t: 'camion', x: 104 });
  rangee(L, 99, 3);
  L.push({ t: 'plot', x: 110 }); arc(L, 108.5, 4, 2.2);
  L.push({ t: 'camion', x: 122 });
  /* 5. La piscine à balles : trampolines et doudou doré */
  L.push({ t: 'zone', x: 124, nom: '🎈 La piscine à balles', col: '#9b6bff', toit: '#6a2bb8', l: 9 });
  L.push({ t: 'trampo', x: 128 });
  arc(L, 128.5, 5, 2.8);
  L.push({ t: 'trou', x: 134, l: 2.2 });
  rangee(L, 137, 3);
  L.push({ t: 'trampo', x: 142 });
  L.push({ t: 'doudou', x: 141, y: 2.2 }); /* indice : sauter SUR le trampoline = super rebond */
  L.push({ t: 'bloc', x: 146, y: 4.2, l: 2, col: '#ffd23f', lettres: '★' });
  L.push({ t: 'dore', x: 146, y: 4.6 });
  L.push({ t: 'trou', x: 151, l: 2.0 });
  /* 6. L'école : les avions en papier (se baisser !) */
  L.push({ t: 'zone', x: 156, nom: "✏️ L'école", col: '#7bd389', toit: '#2f7a4a', l: 8 });
  L.push({ t: 'avion', x: 166, y: 1.2 });
  rangee(L, 163, 3, 0.2);
  L.push({ t: 'avion', x: 175, y: 1.2 });
  L.push({ t: 'plot', x: 174.5 });
  L.push({ t: 'avion', x: 187, y: 1.2 });
  /* 7. Le market : des peluches tombent des étagères */
  L.push({ t: 'zone', x: 190, nom: '🛒 Le market', col: '#5aa9ff', toit: '#2f6fd8', l: 9 });
  L.push({ t: 'peluche', x: 197 });
  rangee(L, 199, 3);
  L.push({ t: 'peluche', x: 205 });
  L.push({ t: 'coeur', x: 208, y: 0.4 });
  L.push({ t: 'peluche', x: 212 });
  /* 8. La boulangerie, puis le restaurant du boss */
  L.push({ t: 'zone', x: 216, nom: '🥐 La boulangerie', col: '#f6d8a8', toit: '#c96d28', l: 7 });
  L.push({ t: 'trou', x: 220, l: 2.0 }); arc(L, 219, 4, 2.4);
  rangee(L, 224, 3);
  L.push({ t: 'zone', x: 234, nom: '🍽️ Le restaurant du Chef', col: '#fff8ee', toit: '#e8423f', l: 12 });
  return L;
}

/* Décor de Little Cabana : un village de jeux pour enfants */
function decorCabana(scene, rnd) {
  const cols = ['#ff5fa2', '#ffd23f', '#5aa9ff', '#7bd389', '#9b6bff', '#ff9f43'];
  /* arbres et ballons au loin */
  for (let x = -10; x < 260; x += 5 + rnd() * 4) {
    const a = M.arbre(2.5 + rnd() * 2); a.position.set(x, 0, -11 - rnd() * 3); scene.add(a);
  }
  for (let x = 0; x < 250; x += 9 + rnd() * 6) {
    const b = M.ballonFete(cols[Math.floor(rnd() * 6)]); b.position.set(x, 3.6 + rnd() * 2, -3 - rnd() * 2);
    b.userData.flotte = rnd() * 6; scene.add(b);
  }
  /* guirlandes de fanions */
  for (let x = 0; x < 250; x += 14) { const g = M.guirlande(10, 5.4); g.position.set(x + 5, 0, -4.2); scene.add(g); }
  /* petites barrières devant (premier plan) */
  for (let x = -6; x < 250; x += 2.4) {
    const p = M.piece(M.G.boite, cols[Math.round(x / 2.4 + 60) % 6], 0.15, 0.6, 0.15, x, 0.3, 2.6);
    scene.add(p);
  }
  scene.add(M.piece(M.G.boite, '#ffffff', 260, 0.08, 0.12, 120, 0.55, 2.6));
}

export const NIVEAUX = {
  cabana: {
    nom: 'Little Cabana', emoji: '🏠', musique: 'cabana',
    ciel: '#bfe6ff', brume: '#ffe9f2', sol1: '#ffd6e8', sol2: '#d6f0ff', solBord: '#ff8fb8',
    arene: 240,
    boss: 'chef',
    elements: elementsCabana,
    decor: decorCabana,
    bulles: [['Fiston', 'Papa ! Little Cabana est en 3D !'], ['Papa', 'Ramasse les doudous… et attention aux pièges !']]
  }
};

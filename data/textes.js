/* =========================================================
   TEXTES DU JEU  ✏️ (fichier facile à modifier)
   ========================================================= */
window.PB = window.PB || {};

/* Dialogue de l'introduction (qui parle, ce qu'il dit) */
PB.INTRO = [
  { qui: 'Fiston', texte: "Papa ! On va où aujourd'hui ?" },
  { qui: 'Papa', texte: "On part en balade, Fiston ! Little Cabana, le Chapelier Fou, le magasin, le parc, l'île de Tortuga et la mer !" },
  { qui: 'Fiston', texte: 'Ouiii ! Je prends mes doudous !' },
  { qui: 'Papa', texte: 'Attention, il paraît qu\'il y a des ballons et des glaces partout sur la route…' },
  { qui: 'Fiston', texte: 'Pas grave, on va tout sauter ! En voiture !' }
];

/* Les étapes du niveau 1.
   Une étape se débloque quand on a fini la précédente.
   dialogue = ce que disent Papa et Fiston dans la voiture */
PB.ETAPES = [
  { id: 'cabana', nom: 'Little Cabana', ville: 'Croix', emoji: '🌈', dialogue: [
    { qui: 'Papa', texte: 'À Little Cabana, on va essayer plein de métiers : nounou, mécanicien, pompier, boulanger…' },
    { qui: 'Fiston', texte: "Et je ramasse l'objet de chaque métier ! La lance à incendie, la baguette…" },
    { qui: 'Papa', texte: 'Et tu pourras les lancer sur les pièges avec le bouton jaune : POUF, disparus !' },
    { qui: 'Papa', texte: 'Exactement ! Et attention aux ballons de plage, ça rebondit partout !' }
  ] },
  { id: 'chapelier', nom: 'Le Chapelier Fou', ville: "Villeneuve-d'Ascq", emoji: '🎩', dialogue: [
    { qui: 'Papa', texte: 'Prochaine étape : le Chapelier Fou !' },
    { qui: 'Fiston', texte: "C'est vrai qu'il y a des énigmes à résoudre ?" },
    { qui: 'Papa', texte: 'Oui ! Devant chaque porte à chapeau, trouve la bonne réponse pour gagner des points.' },
    { qui: 'Papa', texte: 'Et attention aux magiciens et aux éclairs ⚡ : ça pique !' },
    { qui: 'Fiston', texte: 'Heureusement, un lapin 🐰 va nous aider avec ses carottes 🥕 !' }
  ] },
  { id: 'kiabi', nom: 'Sortie au magasin', ville: 'Le village des enfants', emoji: '🧸', dialogue: [
    { qui: 'Fiston', texte: 'Et maintenant, on va où ?' },
    { qui: 'Papa', texte: "Au magasin ! Au fond, il y a un village pour les enfants : une fabrique de cookies, Pâques, Noël…" },
    { qui: 'Papa', texte: "… et on va découvrir le nouveau monde d'Harry Potter !" },
    { qui: 'Fiston', texte: 'Trop bien ! Je vais devenir un vrai sorcier !' },
    { qui: 'Papa', texte: 'Méfie-toi des serpents 🐍 : saute par-dessus !' },
    { qui: 'Fiston', texte: 'Ou je ramasse une baguette magique 🪄 et je leur lance des sorts !' }
  ] },
  { id: 'denain', nom: 'Sortie au parc', ville: "Parc d'attractions", emoji: '🎢', dialogue: [
    { qui: 'Papa', texte: "Et maintenant : sortie au parc, un vrai parc d'attractions !" },
    { qui: 'Fiston', texte: 'Le Galion, la grande roue, les tasses qui tournent… et la tour qui tombe !' },
    { qui: 'Papa', texte: 'Tonton Martial, Tatie Lili et Arthur sont cachés dans le parc : trouve-les !' },
    { qui: 'Papa', texte: 'Attention aux canards 🦆, aux tasses folles, aux mouettes et à la barbe à papa qui tombe !' },
    { qui: 'Fiston', texte: 'Avec le ballon sang et or ⚽, je tire sur les pièges ! Allez Lens !' }
  ] },
  { id: 'tortuga', nom: "L'île de Tortuga", ville: 'Parc de jeux', emoji: '🏴‍☠️', dialogue: [
    { qui: 'Fiston', texte: "Papa, c'est quoi l'île de Tortuga ?" },
    { qui: 'Papa', texte: "Un immense parc de jeux pirate ! Il y a des murs d'escalade et une salle de trampolines !" },
    { qui: 'Papa', texte: "Devant un mur d'escalade, reste appuyé pour grimper tout en haut 🧗" },
    { qui: 'Fiston', texte: 'Et les blocs trop hauts, je saute sur le trampoline pour passer : BOING ! 🤸' },
    { qui: 'Papa', texte: 'Attention aux crabes 🦀, aux boulets de canon, aux perroquets 🦜 et aux noix de coco 🥥 !' },
    { qui: 'Fiston', texte: 'Le doudou doré est caché tout en haut du mât du bateau pirate, je vais le trouver !' }
  ] },
  { id: 'nausicaa', nom: 'Sortie à la mer', ville: 'Le grand aquarium', emoji: '🐠', dialogue: [
    { qui: 'Papa', texte: 'Sortie à la mer ! On va visiter le grand aquarium au bord de la plage !' },
    { qui: 'Fiston', texte: 'Le tunnel sous l\'eau, la raie manta, les manchots et les otaries !' },
    { qui: 'Papa', texte: "Cette fois, on va même plonger ! Avant chaque bassin, ramasse le matériel de plongée 🤿" },
    { qui: 'Papa', texte: "Sans masque ni bouteille, on manque d'air sous l'eau et on perd des ❤️ !" },
    { qui: 'Fiston', texte: 'Sous l\'eau, je touche l\'écran pour nager vers le haut. Et attention aux requins 🦈 !' },
    { qui: 'Papa', texte: 'Le doudou doré est tout en haut du bassin du récif de corail : nage jusqu\'à la surface !' }
  ] },

  /* ===== NIVEAU 2 : LES FÊTES 🎉 (monde: 2) ===== */
  { id: 'noel', monde: 2, nom: 'Noël enchanté', ville: 'Village du Père Noël', emoji: '🎄', dialogue: [
    { qui: 'Fiston', texte: 'Papa ! Il neige ! On est où ?' },
    { qui: 'Papa', texte: 'Au village du Père Noël ! Mais des lutins malveillants ont volé tous les doudous…' },
    { qui: 'Fiston', texte: 'Les vilains ! Je vais leur lancer des boules de neige ❄️ !' },
    { qui: 'Papa', texte: 'Après la forêt, ramasse le snowboard 🏂 : on descend la grande piste à toute vitesse !' },
    { qui: 'Papa', texte: 'Saute sur les bosses de neige, et appuie sur ⬇ en l\'air pour faire une figure !' },
    { qui: 'Fiston', texte: 'Attention aux glaçons qui tombent des toits ! Et le doudou doré est tout en haut du grand tremplin !' }
  ] },
  { id: 'halloween', monde: 2, nom: 'Halloween', ville: 'Le manoir hanté', emoji: '🎃', dialogue: [
    { qui: 'Fiston', texte: 'Papa… il fait tout noir, et il y a des citrouilles qui nous regardent !' },
    { qui: 'Papa', texte: "C'est la nuit d'Halloween au manoir hanté ! Attention aux squelettes, aux chauves-souris et aux araignées 🕷️" },
    { qui: 'Papa', texte: 'Pour traverser les ravins, prends le balai de sorcière 🧹 : touche l\'écran pour voler !' },
    { qui: 'Fiston', texte: 'Et pas trop bas : au fond du ravin, il y a des ronces qui piquent !' },
    { qui: 'Papa', texte: 'Dans le manoir, un couloir est tout noir. Ramasse la lanterne 🏮 juste avant pour y voir clair.' },
    { qui: 'Fiston', texte: 'Et je lance des bonbons 🍬 sur les monstres ! Joyeux Halloween !' }
  ] },
  { id: 'paques', monde: 2, nom: 'Pâques', ville: 'Le jardin des cloches', emoji: '🐣', dialogue: [
    { qui: 'Papa', texte: "C'est Pâques ! Les cloches sont passées et ont caché 10 œufs dans le jardin 🥚" },
    { qui: 'Fiston', texte: "Je vais tous les trouver ! Ils sont cachés dans l'herbe et sur les bottes de foin ?" },
    { qui: 'Papa', texte: 'Oui, et sur les nids et les champignons. Mais attention aux lapins rouges : ils sont très méchants !' },
    { qui: 'Papa', texte: "Il y a aussi des œufs géants en chocolat 🍫 : quand tu es devant, TAPE vite pour les casser !" },
    { qui: 'Fiston', texte: "Et à l'intérieur, il y a une surprise ! Miam !" }
  ] },

  /* ===== NIVEAU 3 : LES GRANDS SPORTIFS 🏅 (monde: 3) ===== */
  { id: 'foot', monde: 3, nom: 'Football', ville: 'Le grand stade', emoji: '⚽', dialogue: [
    { qui: 'Fiston', texte: 'Papa ! Regarde le grand stade ! On va jouer au foot ?' },
    { qui: 'Papa', texte: "Oui ! On entre par les portes du stade, on passe par les vestiaires, et en avant sur la pelouse !" },
    { qui: 'Papa', texte: 'Attention aux défenseurs qui taclent, aux ballons et au drone-caméra qui vole !' },
    { qui: 'Fiston', texte: 'Et devant les panneaux ÉPREUVE, il y a des mini-jeux : les tirs au but et les jongles ⚽' },
    { qui: 'Papa', texte: 'Une médaille d\'or 🥇 te redonne un ❤️. Le doudou doré est au-dessus d\'une cage de but !' }
  ] },
  { id: 'athle', monde: 3, nom: 'Athlé', ville: 'La piste rouge', emoji: '🏃', dialogue: [
    { qui: 'Papa', texte: "Sur la piste d'athlétisme, il y a trois épreuves : la course, le lancer et le saut !" },
    { qui: 'Fiston', texte: 'Pour la course, je tape TRÈS vite sur l\'écran pour courir plus vite que les autres 🏃' },
    { qui: 'Papa', texte: 'Pour le javelot : une touche pour la force, une touche pour l\'angle. Pour le saut : touche juste avant la planche !' },
    { qui: 'Fiston', texte: 'Et sur la piste, je saute les haies et je me baisse sous les javelots !' }
  ] },
  { id: 'natation', monde: 3, nom: 'Natation', ville: 'La piscine', emoji: '🏊', dialogue: [
    { qui: 'Fiston', texte: 'La piscine ! Est-ce qu\'il faut le masque et la bouteille comme à la mer ?' },
    { qui: 'Papa', texte: 'Non, ici on nage tout seul ! Dans les bassins, touche l\'écran pour nager vers le haut 🏊' },
    { qui: 'Papa', texte: 'Méfie-toi des canards gonflables, des ballons de water-polo et des frites qui volent !' },
    { qui: 'Fiston', texte: 'Et les épreuves : le plongeon avec des saltos, et la course de nage en rythme !' }
  ] },
  { id: 'gym', monde: 3, nom: 'Gym', ville: 'Le gymnase', emoji: '🤸', dialogue: [
    { qui: 'Papa', texte: 'Dernière discipline : la gymnastique ! Trampolines, poutres, chevaux d\'arçons et barres.' },
    { qui: 'Fiston', texte: 'Sur la poutre, je touche l\'écran pour me redresser quand je penche !' },
    { qui: 'Papa', texte: 'Et pour l\'enchaînement au sol, touche quand l\'étoile passe dans le rond : les juges regardent ⭐' },
    { qui: 'Fiston', texte: 'Attention aux cerceaux qui roulent et aux massues qui tombent ! Allez, champion !' }
  ] },
  { id: 'urbain', monde: 3, nom: 'Urbain', ville: 'Le skatepark', emoji: '🛹', dialogue: [
    { qui: 'Fiston', texte: 'Papa, un skatepark ! Il y a des rampes, des rails et des murets partout !' },
    { qui: 'Papa', texte: 'Quatre parcours d\'obstacles t\'attendent : BMX 🚲, trottinette 🛴, roller 🛼 et skate 🛹 !' },
    { qui: 'Papa', texte: 'Touche l\'écran pour sauter. En l\'air, touche encore pour faire une vrille… mais finis-la avant de retomber !' },
    { qui: 'Fiston', texte: 'Et sur le chemin : des plots de chantier, des ballons de basket et des frisbees. Baisse-toi !' }
  ] },
  { id: 'golf', monde: 3, nom: 'Golf', ville: 'Le club de golf', emoji: '⛳', dialogue: [
    { qui: 'Papa', texte: 'Dernière discipline : le golf ! D\'abord le mini-golf, puis le grand parcours.' },
    { qui: 'Fiston', texte: 'Au mini-golf, il ne faut pas taper trop fort, sinon la balle passe au-dessus du trou !' },
    { qui: 'Papa', texte: 'Chaque fois il y a 3 trous, du plus facile au plus dur : la bosse, le moulin, le bunker et le lac 💦' },
    { qui: 'Fiston', texte: 'Le petit drapeau sur la barre de force montre où est le trou. Attention aux taupes !' }
  ] }
];

/* Énigmes du Chapelier Fou : la première réponse est la bonne
   (le jeu mélange l'ordre des réponses tout seul) */
/* le nom de chaque niveau (pour les messages de fin) ✏️ */
PB.NOMS_MONDES = { 1: 'les balades 🚗', 2: 'les fêtes 🎉', 3: 'les grands sportifs 🏅', 4: 'l\'espace 🚀', 5: 'le grand voyage ✈️',
  6: 'les animaux du monde 🦁', 7: 'le voyage dans le temps 🦖', 8: 'tout petit dans la maison 🐜', 9: 'les métiers 🚒',
  10: 'les vacances 🏝️', 11: 'les grandes villes 🏙️' };

PB.ENIGMES = [
  /* faciles (4 ans) : en mode Facile, on ne tombe que sur celles-ci */
  { q: 'Quel animal fait « Meuh »\u00a0?', r: ['🐄 La vache', '🐶 Le chien', '🦆 Le canard'], facile: true },
  { q: 'De quelle couleur est une banane\u00a0?', r: ['💛 Jaune', '💙 Bleue', '❤️ Rouge'], facile: true },
  { q: "Qu'est-ce qu'on met à ses pieds\u00a0?", r: ['👟 Des chaussures', '🎩 Un chapeau', '🧤 Des gants'], facile: true },
  { q: 'Quel animal fait « Miaou »\u00a0?', r: ['🐱 Le chat', '🐷 Le cochon', '🐔 La poule'], facile: true },
  { q: "Qu'est-ce qui brille dans le ciel la nuit\u00a0?", r: ['🌙 La lune', '🍕 Une pizza', '👟 Une chaussure'], facile: true },
  /* plus difficiles */
  { q: "Qu'est-ce qui a des dents mais ne mord jamais\u00a0?", r: ['Un peigne', 'Un crocodile', 'Une fourchette'] },
  { q: 'Quel animal porte sa maison sur son dos\u00a0?', r: ["L'escargot", 'Le chat', 'Le poisson'] },
  { q: "Qu'est-ce qui est plein de trous mais garde l'eau\u00a0?", r: ['Une éponge', 'Un seau', 'Une passoire'] },
  { q: "Combien de pattes a une araignée\u00a0?", r: ['8', '6', '4'] },
  { q: "Qu'est-ce qui monte et descend sans bouger\u00a0?", r: ["L'escalier", 'Le toboggan', 'La balançoire'] },
  { q: 'Plus il sèche, plus il est mouillé. Qui est-ce\u00a0?', r: ['La serviette', 'Le soleil', 'Le parapluie'] },
  { q: "Qu'est-ce qu'on peut attraper sans jamais le toucher\u00a0?", r: ['Un rhume', 'Un ballon', 'Un doudou'] }
];

/* Les métiers de Little Cabana : un objet à ramasser par décor */
PB.METIERS = {
  nounou:     { nom: 'Nounou', objet: 'le biberon', emoji: '🍼', chapeau: 'bonnet' },
  mecanicien: { nom: 'Mécanicien', objet: 'la clé à molette', emoji: '🔧', chapeau: 'casquette' },
  pompier:    { nom: 'Pompier', objet: 'la lance à incendie', emoji: '🚒', chapeau: 'casque' },
  nageur:     { nom: 'Maître-nageur', objet: 'la bouée', emoji: '🛟', chapeau: 'visiere' },
  maitre:     { nom: "Maître d'école", objet: "l'avion en papier", emoji: '✈️', chapeau: 'papier' },
  cuisinier:  { nom: 'Cuisinier', objet: 'la louche', emoji: '🥄', chapeau: 'toque' },
  marchand:   { nom: 'Marchand', objet: 'le panier', emoji: '🧺', chapeau: 'paille' },
  boulanger:  { nom: 'Boulanger', objet: 'la baguette', emoji: '🥖', chapeau: 'toque' }
};

/* Cartes à collectionner : un personnage caché dans chaque étape.
   Une fois trouvé, il reste dans « Mes cartes » pour toujours. */
PB.CARTES = [
  /* 🌈 Little Cabana */
  { id: 'maman', nom: 'Maman', etape: 'cabana', geo: 'adulte', desc: 'La reine des câlins ! 💛',
    indice: 'Regarde en haut du camion de pompiers !' },
  { id: 'sofia', nom: 'Sofia', etape: 'cabana', geo: 'enfant', desc: 'Championne d\'athlétisme : plus rapide que le vent ! 🏃‍♀️',
    indice: 'Saute sur les bouées de la piscine à balles !' },
  { id: 'issa', nom: 'Issa', etape: 'cabana', geo: 'enfant', desc: 'Le roi du ballon rond ⚽',
    indice: 'Grimpe sur les étagères de la boulangerie !' },
  /* 🎩 Le Chapelier Fou */
  { id: 'gigi', nom: 'Papy Gigi', etape: 'chapelier', geo: 'adulte', desc: 'Toujours une blague dans la poche ! 😄',
    indice: 'Saute sur les souches du terrier du lapin !' },
  { id: 'gaby', nom: 'Mamie Gaby', etape: 'chapelier', geo: 'adulte', desc: 'Les meilleurs bisous du monde 😘',
    indice: 'Grimpe sur la cabane du bateau pirate !' },
  /* 🧸 Sortie au magasin */
  { id: 'marieange', nom: 'Mamie Marie-Ange', etape: 'kiabi', geo: 'adulte', desc: 'Experte en gâteaux et en cookies 🍪',
    indice: 'Saute sur le four de la fabrique de cookies !' },
  { id: 'noel', nom: 'Papy Noël', etape: 'kiabi', geo: 'adulte', desc: 'Il adore les fêtes et les cadeaux 🎁',
    indice: 'Saute sur les cadeaux du décor de Noël !' },
  /* 🎢 Sortie au parc */
  { id: 'martial', nom: 'Tonton Martial', etape: 'denain', geo: 'adulte', desc: 'Supporter n°1 du RC Lens : « Allez Lens ! » 🔴🟡',
    indice: 'Grimpe sur le toit du tracteur de la ferme !' },
  { id: 'lili', nom: 'Tatie Lili', etape: 'denain', geo: 'adulte', desc: 'Toujours en baskets : la plus sportive de la famille ! 👟',
    indice: 'Saute sur la cabane du mini bateau pirate !' },
  { id: 'arthur', nom: 'Arthur', etape: 'denain', geo: 'enfant', desc: 'Petit champion, fan du RC Lens comme Tonton ⚽',
    indice: 'Monte sur les wagons du train de la mine !' }
];

/* Mini-tutoriel affiché avant la première partie */
PB.TUTO = [
  ['👆', "Touche l'écran pour <b>sauter</b>. Reste appuyé pour sauter <b>plus haut</b>."],
  ['🧸', 'Ramasse les <b>doudous</b>. Un <b>doudou doré</b> est caché dans chaque étape !'],
  ['⚠️', 'Quand un piège approche, un <b>petit cercle rouge</b> et un ⚠️ apparaissent : il fait <b>perdre un ❤️</b> : glaces 🍦 et ballons 🎈 à Little Cabana, magiciens 🧙 et éclairs ⚡ au Chapelier Fou, serpents 🐍 au magasin, canards 🦆, mouettes et barbe à papa au parc, crabes 🦀, boulets et perroquets 🦜 à Tortuga, requins 🦈 et méduses à la mer. Saute par-dessus !'],
  ['⬇', 'Appuie sur le bouton ⬇ (ou flèche du bas) pour <b>te baisser</b> : sous les ballons volants et sous les <b>panneaux qui pendent</b> !'],
  ['🧗', 'Devant un <b>mur d\'escalade</b>, reste <b>appuyé</b> pour grimper. Un bloc trop haut ? Le <b>trampoline</b> devant te fait rebondir par-dessus : BOING !'],
  ['🤿', 'À la mer, ramasse le <b>matériel de plongée</b> avant chaque bassin. Sous l\'eau, touche l\'écran pour <b>nager</b>. Sans masque, tu manques d\'air et tu perds des ❤️ !'],
  ['🐟', 'Dans le tunnel de l\'aquarium, une <b>petite porte BONUS</b> mène au <b>bassin secret</b> : l\'écran défile tout seul, nage dans les <b>passages entre les algues</b> 🌿, attrape un max de doudous et évite les <b>piranhas</b> ! Au bout, tu reprends le niveau juste après la porte.'],
  ['🏂', 'Niveau 2 · Noël : ramasse le <b>snowboard</b> avant la piste pour filer à toute vitesse. Saute sur les <b>tremplins</b> et appuie sur <b>⬇ en l\'air</b> pour une figure !'],
  ['🧹', 'Niveau 2 · Halloween : prends le <b>balai de sorcière</b> avant chaque ravin, puis <b>touche l\'écran pour voler</b>. Évite les chauves-souris et les ronces au fond ! La <b>lanterne</b> 🏮 éclaire le couloir noir.'],
  ['🍫', 'Niveau 2 · Pâques : trouve les <b>10 œufs cachés</b> 🥚, et devant un <b>œuf géant en chocolat</b>, <b>tape vite</b> pour le casser : surprise !'],
  ['🏅', 'Niveau 3 · Les grands sportifs : devant chaque panneau <b>ÉPREUVE</b>, un <b>mini-jeu</b> commence (tirs au but, course, javelot, plongeon, poutre, BMX, mini-golf…). Tout se joue en <b>touchant l\'écran</b>. Médaille d\'<b>or</b> 🥇 = +1 ❤️ !'],
  ['🕳️', 'Attention aux <b>trous</b> dans le sol : saute par-dessus, sinon tu perds un ❤️.'],
  ['🔧', 'À Little Cabana, ramasse l\'<b>objet de chaque métier</b> : ton personnage met le chapeau du métier !'],
  ['🎯', 'Quand le <b>bouton jaune</b> apparaît, touche-le (ou touche X / →) pour <b>lancer</b> ton objet : le piège fait POUF ! 🥖 ✈️ 🥕 🪄'],
  ['❤️', 'Les <b>cœurs</b> sont rares : ramasse-les, ils te redonnent une <b>vie</b> !'],
  ['🃏', 'Des <b>personnages</b> sont cachés en hauteur dans chaque étape : touche-les pour gagner leur <b>carte</b> ! Pas trouvé ? Recommence autant de fois que tu veux.'],
  ['🐰', 'Au Chapelier Fou, un <b>lapin</b> te donne des carottes. Au magasin, une <b>baguette magique</b> te redonne un ❤️. Au parc, tire avec le <b>ballon sang et or</b> ⚽ !'],
  ['🐷', 'Tes doudous vont dans la <b>tirelire</b>. Quand tu as trouvé la carte d\'un personnage, dépense tes doudous pour <b>jouer avec lui</b> : chacun a un <b>pouvoir</b> !'],
  ['🎩', 'Au Chapelier Fou, réponds aux <b>énigmes</b> devant les portes pour gagner des points.']
];

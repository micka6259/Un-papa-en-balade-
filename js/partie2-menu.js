/* =========================================================
   PARTIE 2 – LA GRANDE AVENTURE EN 3D : le « pont » avec le jeu
   ---------------------------------------------------------
   Ce petit fichier est le SEUL lien entre la partie 1 (le jeu
   classique, qui ne change pas) et la partie 2 en 3D.

   - Il ajoute un bouton « ✨ Partie 2 » dans le choix des étapes.
   - Il ajoute l'écran qui liste les 20 univers en 3D.
   - Il charge la 3D (dossier js3d/) seulement quand on en a
     besoin : la partie 1 reste aussi rapide qu'avant.

   ✏️ Pour rendre un niveau 3D jouable : écrire ses données dans
      js3d/niveaux3d.js, puis ajouter son id dans PRETS ci-dessous.
   ========================================================= */
window.PB = window.PB || {};

PB.partie2 = {
  V: 35,                               /* numéro de version des fichiers 3D (vide le cache) */
  PRETS: ['cabana'],                   /* niveaux 3D déjà jouables */
  module: null,

  /* Univers 12 à 20 (et villes en plus du 11) : [id, nom du lieu, emoji, nom du boss] */
  NOUVEAUX: {
    11: [['rome', 'Rome', '🏛️', 'Le Gladiateur Géant'], ['dubai', 'Dubaï', '🏜️', 'Le Robot du Désert'], ['pekin', 'Pékin', '🐼', 'Le Panda Kung-Fu'],
         ['sanfrancisco', 'San Francisco', '🌉', 'Le Tramway Fou'], ['amsterdam', 'Amsterdam', '🚲', 'Le Cycliste Fantôme']],
    12: [['chateauEnchante', 'Le château enchanté', '🏰', 'Le Roi des Ombres'], ['ecoleSorciers', "L'école des sorciers", '🧙', 'Le Professeur Maléfique'],
         ['foretMagique', 'La forêt magique', '🌳', "L'Arbre Mangeur"], ['royaumeFees', 'Le royaume des fées', '🧚', 'La Reine des Fées Grognonne'],
         ['grotteDragons', 'La grotte aux dragons', '🐉', 'Draco le Dragon Géant'], ['tourIllusions', 'La tour des illusions', '🪞', 'Le Magicien Miroir']],
    13: [['foretBonbons', 'La forêt de bonbons', '🍬', 'Le Serpent Réglisse'], ['riviereChocolat', 'La rivière de chocolat', '🍫', 'Le Crocodile Chocolat'],
         ['villeDonuts', 'La ville des donuts', '🍩', 'Le Donut Dévoreur'], ['royaumeGlaces', 'Le royaume des glaces', '🍦', 'Le Roi Cornet'],
         ['chateauGateau', 'Le château gâteau', '🎂', 'Le Gâteau Monstre'], ['montagneSucree', 'La montagne sucrée', '🍭', 'Le Géant Sucette']],
    14: [['portPirates', 'Le port des pirates', '⚓', 'Le Capitaine Crochet-Rouillé'], ['ileTresor', "L'île au trésor", '🏝️', 'Le Crabe Gardien'],
         ['bateauFantome', 'Le bateau fantôme', '👻', 'Le Capitaine Sans-Visage'], ['ileVolcanique', "L'île volcanique", '🌋', 'Le Poulpe de Lave'],
         ['grotteDiamants', 'La grotte aux diamants', '💎', 'Le Golem Cristal'], ['coffreMaudit', 'Le coffre maudit', '🧰', 'Le Roi des Pirates']],
    15: [['royaumeBriques', 'Le royaume des briques', '🧱', 'Le Robot Briques'], ['circuitTrains', 'Le circuit des trains', '🚂', 'La Locomotive Folle'],
         ['paysJouets', 'Le pays des jouets', '🪀', 'Le Soldat Géant'], ['parcDinos', 'Le parc des dinosaures jouets', '🦕', 'Le T-Rex Mécanique'],
         ['cirquePeluches', 'Le cirque des peluches', '🎪', 'Le Clown Farceur'], ['salleArcade', "La salle d'arcade", '🕹️', 'Le Roi Pixel']],
    16: [['maisonHantee', 'La maison hantée', '🏚️', 'Le Fantôme Chatouilleux'], ['villageZombies', 'Le village des zombies', '🧟', 'Le Zombie Danseur'],
         ['grotteChauvesSouris', 'La grotte des chauves-souris', '🦇', 'La Chauve-Souris Géante'], ['chateauAraignees', 'Le château des araignées', '🕷️', 'Madame Huit-Pattes'],
         ['valleeBrumes', 'La vallée des brumes', '🌫️', 'Le Monstre Invisible'], ['chateauMonstres', 'Le château des monstres', '👹', 'Le Roi des Cauchemars']],
    17: [['circuitCourse', 'Le circuit de course', '🏎️', 'Turbo le Bolide'], ['fermeMecanique', 'La ferme mécanique', '🚜', 'Le Tracteur Fou'],
         ['villeSecours', 'La ville des secours', '🚒', 'Le Camion Incendiaire'], ['gareGeante', 'La gare géante', '🚉', 'Le Train Express'],
         ['cielHelicos', 'Le ciel des hélicoptères', '🚁', 'Le Pilote Tornade'], ['circuitFuturiste', 'Le circuit futuriste', '🛸', 'Le Robot Turbo']],
    18: [['recif', 'Le récif corallien', '🐠', 'Le Poisson-Globe Géant'], ['royaumeSirenes', 'Le royaume des sirènes', '🧜', 'La Reine des Méduses'],
         ['valleeRequins', 'La vallée des requins', '🦈', 'Sharky le Requin'], ['citeEngloutie', 'La cité engloutie', '🏛️', 'Le Gardien Poulpe'],
         ['grottePerles', 'La grotte des perles', '🦪', "L'Huître Géante"], ['abysses3d', 'Les abysses', '🦑', 'Le Kraken des Profondeurs']],
    19: [['printemps', 'Le printemps fleuri', '🌸', 'La Reine des Abeilles'], ['ete', "L'été brûlant", '☀️', 'Le Soleil Grognon'],
         ['automne', "L'automne magique", '🍂', 'Le Roi des Feuilles'], ['hiver', "L'hiver glacé", '❄️', 'Le Yéti des Neiges'],
         ['tempetes', 'La vallée des tempêtes', '🌪️', 'Le Cyclone Géant'], ['royaumeSaisons', 'Le royaume des saisons', '⏳', 'Le Gardien du Temps']],
    20: [['villeHeros', 'La ville des héros', '🦸', 'Le Robot Destructeur'], ['laboSecret', 'Le laboratoire secret', '🧪', 'Le Professeur Mutant'],
         ['grattesCiel', 'Les gratte-ciel', '🏙️', 'Le Bouffon Géant'], ['pontSuspendu', 'Le pont suspendu', '🌁', 'Le Maître du Vent'],
         ['dimension', 'La dimension parallèle', '🌀', 'Le Double Maléfique'], ['quartierGeneral', 'Le quartier général', '🛡️', 'Le Super-Vilain Suprême']]
  },
  NOMS: ['', 'Balades', 'Fêtes', 'Sportifs', 'Espace', 'Voyage', 'Animaux', 'Le temps', 'Tout petit', 'Métiers', 'Vacances', 'Villes',
         'Magie', 'Bonbons', 'Pirates', 'Jouets', 'Monstres', 'Véhicules', 'Océans', 'Saisons', 'Super-héros'],
  EMOJIS: ['', '🚗', '🎉', '🏅', '🚀', '✈️', '🦁', '🦖', '🐜', '🚒', '🏝️', '🏙️', '🪄', '🍭', '🏴‍☠️', '🧸', '👻', '🏎️', '🐙', '🍂', '🦸'],
  BOSS_3D: { londres: 'Le Fantôme de Big Ben' },   /* boss différent en 3D */

  /* La liste des 20 univers : 1 à 11 reprennent les étapes du jeu classique */
  catalogue() {
    if (this.cat) return this.cat;
    const cat = [];
    for (let n = 1; n <= 20; n++) {
      const niv = PB.ETAPES.filter(e => (e.monde || 1) === n).map(e => ({
        id: e.id, nom: e.nom, emoji: e.emoji, boss: this.BOSS_3D[e.id] || (PB.BOSS && PB.BOSS[e.id] ? PB.BOSS[e.id].nom : 'Boss surprise')
      }));
      (this.NOUVEAUX[n] || []).forEach(([id, nom, emoji, boss]) => niv.push({ id, nom, emoji, boss }));
      cat.push({ n, nom: this.NOMS[n], emoji: this.EMOJIS[n], niveaux: niv });
    }
    return (this.cat = cat);
  },

  /* Charge la 3D (une seule fois) */
  charger() {
    if (this.module) return Promise.resolve(this.module);
    return import('../js3d/partie2.js?v=' + this.V).then(m => (this.module = m));
  },

  /* Écran des univers 3D */
  ouvrirMenu(n) {
    PB.musique.stop();
    const S = PB.storage.d;
    S.medailles3d = S.medailles3d || {};
    n = n || this.univers || 1;
    this.univers = n;
    PB.jeu.etat = 'p2menu'; PB.jeu.partie = null;
    const cat = this.catalogue(), U = cat[n - 1];
    const onglets = document.getElementById('p2-onglets');
    onglets.innerHTML = '';
    cat.forEach(u => {
      const b = document.createElement('button');
      b.textContent = u.n + ' ' + u.emoji;
      b.title = u.nom;
      b.classList.toggle('actif', u.n === n);
      b.onclick = () => { PB.audio.jouer('blip'); this.ouvrirMenu(u.n); };
      onglets.appendChild(b);
    });
    document.getElementById('p2-titre').textContent = 'Univers ' + n + ' · ' + U.nom + ' ' + U.emoji;
    const nbMed = Object.keys(S.medailles3d).length;
    document.getElementById('p2-medailles').textContent = '🏅 Médailles de boss : ' + nbMed;
    const liste = document.getElementById('p2-liste');
    liste.innerHTML = '';
    U.niveaux.forEach(e => {
      const pret = this.PRETS.includes(e.id);
      const r = PB.storage.record('3d_' + e.id);
      const b = document.createElement('button');
      b.className = 'carte-etape ' + (pret ? 'pret' : 'bientot');
      b.innerHTML = `<span class="emo">${e.emoji}</span><b>${e.nom}</b><span class="boss3">👑 ${e.boss}</span>` +
        (pret ? `<span class="etoiles">${'★'.repeat(r.etoiles)}${'☆'.repeat(3 - r.etoiles)}</span><small>${S.medailles3d[e.id] ? '🏅 Boss battu' : 'Record : ' + r.score}</small>`
              : '<small>🔒 Bientôt en 3D</small>');
      b.onclick = () => {
        PB.audio.init();
        if (!pret) { PB.audio.jouer('faux'); b.querySelector('small').textContent = '🛠️ En construction !'; return; }
        PB.audio.jouer('ouvrir');
        this.jouer(e.id);
      };
      liste.appendChild(b);
    });
    PB.ui.montrer('partie2');
  },

  /* Lance un niveau 3D (avec la cinématique la toute première fois) */
  jouer(id) {
    PB.ui.montrer(null);
    PB.jeu.etat = 'p2';
    this.charger().then(m => {
      const go = () => m.jouerNiveau(id, () => this.ouvrirMenu());
      if (!PB.storage.d.p2Vue) m.cinematique(() => { PB.storage.regler('p2Vue', true); go(); });
      else go();
    }).catch(err => this.erreur(err));
  },

  /* Cinématique seule (bouton « Revoir le passage » ou après Londres) */
  passage() {
    PB.ui.montrer(null);
    PB.jeu.etat = 'p2';
    this.charger().then(m => m.cinematique(() => { PB.storage.regler('p2Vue', true); this.ouvrirMenu(); }))
      .catch(err => this.erreur(err));
  },

  erreur(err) {
    console.error(err);
    alert('La 3D ne marche pas sur cet appareil 😕\nLa partie 1 reste jouable.');
    this.ouvrirMenu();
  },

  /* Ajoute les boutons et l'écran, sans rien changer à la partie 1 */
  installer() {
    const l = document.createElement('link');           /* le style de la partie 2 (petit fichier) */
    l.id = 'css-p2'; l.rel = 'stylesheet'; l.href = 'js3d/partie2.css?v=' + this.V;
    document.head.appendChild(l);
    const ligne = document.querySelector('#ecran-niveaux .panneau > .ligne');
    const b = document.createElement('button');
    b.id = 'btn-partie2'; b.className = 'btn-p2';
    b.textContent = '✨ Partie 2 · en 3D';
    b.onclick = () => { PB.audio.init(); PB.audio.jouer('ouvrir'); this.ouvrirMenu(); };
    ligne.appendChild(b);

    const sec = document.createElement('section');
    sec.id = 'ecran-partie2'; sec.className = 'ecran cache';
    sec.innerHTML = `<div class="panneau">
        <h2>✨ Partie 2 · La grande aventure en 3D</h2>
        <div id="p2-onglets" class="onglets"></div>
        <p id="p2-titre" class="sous"></p>
        <div id="p2-liste"></div>
        <p id="p2-medailles" class="sous"></p>
        <div class="ligne">
          <button id="btn-p2-retour">◀ Partie 1 (classique)</button>
          <button id="btn-p2-passage">🎬 Revoir le passage</button>
        </div>
      </div>`;
    document.getElementById('jeu').appendChild(sec);
    document.getElementById('btn-p2-retour').onclick = () => { PB.audio.jouer('clic'); PB.ui.allerNiveaux(); };
    document.getElementById('btn-p2-passage').onclick = () => { PB.audio.jouer('clic'); this.passage(); };

    /* bouton sous l'écran de fin, quand on vient de gagner la dernière étape classique */
    const fb = document.createElement('button');
    fb.id = 'btn-p2-fin'; fb.className = 'gros btn-p2 cache';
    fb.textContent = '✨ Un passage mystérieux… Partie 2 en 3D ▶';
    fb.onclick = () => { PB.audio.jouer('ouvrir'); PB.jeu.partie = null; this.passage(); };
    document.querySelector('#ecran-fin .panneau').appendChild(fb);
    const finAvant = PB.ui.fin;
    PB.ui.fin = function (P) {
      const r = finAvant.apply(this, arguments);
      const derniere = PB.ETAPES[PB.ETAPES.length - 1];
      fb.classList.toggle('cache', !(P.fin === 'gagne' && derniere && P.etape === derniere.id));
      return r;
    };

    /* pendant la 3D, le jeu classique ne dessine plus rien (économise la batterie) */
    const dessinerAvant = PB.jeu.dessiner;
    PB.jeu.dessiner = function () { if (this.etat === 'p2') return; return dessinerAvant.apply(this, arguments); };
  }
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => PB.partie2.installer());
else PB.partie2.installer();

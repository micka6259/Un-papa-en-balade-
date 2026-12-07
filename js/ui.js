/* =========================================================
   INTERFACE : écrans, HUD, dialogues, choix du personnage
   ========================================================= */
window.PB = window.PB || {};

PB.ui = {
  $(id) { return document.getElementById(id); },

  init() {
    const $ = this.$.bind(this), S = PB.storage;
    this.majSon();
    $('btn-jouer').onclick = () => {
      PB.audio.init(); PB.audio.jouer('clic');
      if (!S.d.introVue) { this.montrer(null); PB.jeu.lancerIntro(); this.$('btn-passer').classList.remove('cache'); }
      else this.allerChoix();
    };
    $('btn-intro').onclick = () => { PB.audio.init(); this.montrer(null); PB.jeu.lancerIntro(); $('btn-passer').classList.remove('cache'); };
    $('btn-son').onclick = () => { S.regler('son', !S.d.son); PB.audio.init(); this.majSon(); PB.audio.jouer('clic'); };
    $('btn-passer').onclick = (e) => { e.stopPropagation(); this.dialogue(null); PB.storage.regler('introVue', true); this.allerChoix(); };
    $('dialogue').onclick = (e) => { e.stopPropagation(); PB.jeu.avancerDialogue(); };
    $('btn-continuer').onclick = () => {
      if (S.d.mode === 'duo' && S.d.duo.length < 2) { PB.audio.jouer('clic'); this.messageChoix('👥 Choisis encore ' + (2 - S.d.duo.length) + ' personnage' + (S.d.duo.length ? '' : 's') + ' pour ton duo !'); this.majChoix(true); return; }
      PB.audio.jouer('clic'); this.allerNiveaux();
    };
    document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => {
      S.d.mode = b.dataset.mode; PB.audio.jouer('blip');
      if (S.d.mode === 'solo') S.regler('perso', S.d.solo || 'papa');
      this.majChoix();
    });
    $('btn-retour-choix').onclick = () => { PB.audio.jouer('clic'); this.allerChoix(); };
    $('btn-pause').onclick = (e) => { e.stopPropagation(); PB.jeu.pause(); };
    $('btn-reprendre').onclick = () => PB.jeu.reprendre();
    $('btn-recommencer').onclick = () => { this.montrer(null); PB.jeu.demarrer(PB.jeu.partie.etape); };
    $('btn-quitter').onclick = () => this.allerNiveaux();
    $('btn-rejouer').onclick = () => { PB.audio.jouer('clic'); this.montrer(null); PB.jeu.demarrer(PB.jeu.partie.etape); };
    $('btn-etapes').onclick = () => { PB.audio.jouer('clic'); this.allerNiveaux(); };
    $('btn-suivant').onclick = () => {
      PB.audio.jouer('ouvrir');
      const i = PB.ETAPES.findIndex(e => e.id === PB.jeu.partie.etape);
      this.montrer(null); PB.jeu.partie = null; PB.jeu.lancerRoute(PB.ETAPES[i + 1].id);
    };
    $('btn-cartes').onclick = () => { PB.audio.init(); PB.audio.jouer('carte'); this.allerCartes('accueil'); };
    $('btn-cartes2').onclick = () => { PB.audio.jouer('carte'); this.allerCartes('niveaux'); };
    $('btn-cartes-retour').onclick = () => { PB.audio.jouer('clic'); this.montrer(this.retourCartes); };
    $('btn-tuto-ok').onclick = () => { S.regler('tutoVu', true); this.montrer(null); PB.jeu.lancerRoute(this.etapeChoisie); };

    /* tutoriel */
    $('tuto-liste').innerHTML = PB.TUTO.map(([ico, txt]) => `<li><span>${ico}</span><p>${txt}</p></li>`).join('');

    /* cartes des personnages */
    const cartes = $('cartes-persos');
    cartes.innerHTML = '';
    for (const id of Object.keys(PB.CONFIG.PERSOS)) {
      if (id === 'duo' || id.indexOf('+') > 0) continue;          /* les duos se forment avec le bouton 👥 */
      const P = PB.CONFIG.PERSOS[id];
      const b = document.createElement('button');
      b.className = 'carte-perso'; b.dataset.id = id;
      b.innerHTML = `<canvas width="40" height="44"></canvas><b>${P.nom}</b><small>${P.desc}</small>`;
      b.onclick = () => this.clicPerso(id);
      cartes.appendChild(b);
    }
    document.querySelectorAll('[data-tenue]').forEach(b => b.onclick = () => { S.regler('tenue', b.dataset.tenue); PB.audio.jouer('blip'); this.majChoix(); });
    document.querySelectorAll('[data-diff]').forEach(b => b.onclick = () => { S.regler('difficulte', b.dataset.diff); PB.audio.jouer('blip'); this.majChoix(); });
    if (S.d.introVue) $('btn-intro').classList.remove('cache');
    this.montrer('accueil');
  },

  majSon() {
    PB.audio.actif = PB.storage.d.son;
    this.$('btn-son').textContent = PB.storage.d.son ? '🔊 Son : oui' : '🔇 Son : non';
  },

  /* Affiche un écran (ou aucun avec null) */
  montrer(nom) {
    document.querySelectorAll('.ecran').forEach(e => e.classList.toggle('cache', e.id !== 'ecran-' + nom));
    const enJeu = PB.jeu.etat === 'jeu' || PB.jeu.etat === 'pause' || PB.jeu.etat === 'enigme';
    this.$('hud').classList.toggle('cache', !enJeu && PB.jeu.etat !== 'fin');
    this.$('btn-baisse').classList.toggle('cache', !(enJeu && PB.jeu.partie && PB.jeu.partie.perso.baisser) || nom !== null);
    if (nom !== null || !enJeu) this.$('btn-lance').classList.add('cache');
  },

  allerChoix() {
    PB.musique.stop();
    PB.jeu.etat = 'choix'; PB.jeu.partie = null;
    this.$('btn-passer').classList.add('cache');
    this.dialogue(null);
    this.majChoix();
    this.montrer('choix');
  },

  /* Toucher un personnage : le choisir, ou le débloquer avec les doudous de la tirelire */
  clicPerso(id) {
    const S = PB.storage.d, P = PB.CONFIG.PERSOS[id];
    if (PB.jeu.persoDispo(id)) { this.prendre(id); PB.audio.jouer('blip'); }
    else if (!S.cartes[id]) { PB.audio.jouer('clic'); this.messageChoix('🔒 Trouve d\'abord la carte de ' + P.nom + ' dans le jeu !'); }
    else if (S.tirelire >= P.prix) {
      S.tirelire -= P.prix; S.debloques[id] = true; this.prendre(id);
      PB.audio.jouer('dore'); this.messageChoix('🎉 ' + P.nom + ' est débloqué ! Pouvoir : ' + P.desc);
    } else { PB.audio.jouer('clic'); this.messageChoix('Il manque ' + (P.prix - S.tirelire) + ' 🧸 pour débloquer ' + P.nom + '. Rejoue pour remplir ta tirelire !'); }
    this.majChoix(true);
  },
  messageChoix(txt) { this.msgChoix = txt; },

  /* choisir un personnage : seul, ou ajouté au duo 👥 (le 1er court devant, le 2e derrière) */
  prendre(id) {
    const S = PB.storage.d;
    if (S.mode !== 'duo') { S.solo = id; PB.storage.regler('perso', id); return; }
    const i = S.duo.indexOf(id);
    if (i >= 0) S.duo.splice(i, 1);            /* toucher un personnage déjà pris : on l'enlève */
    else if (S.duo.length < 2) S.duo.push(id);
    else S.duo[1] = id;                        /* déjà deux : il remplace celui de derrière */
    this.majDuo();
  },
  majDuo() {
    const S = PB.storage.d;
    S.duo = (S.duo || []).filter(id => PB.jeu.persoDispo(id));
    if (S.duo.length === 2) {
      const [a, b] = S.duo, sp = PB.duos.specialite(a, b), N = PB.CONFIG.PERSOS;
      S.perso = PB.duos.id(a, b);
      this.messageChoix('👥 <b>' + N[a].nom + '</b> devant, <b>' + N[b].nom + '</b> derrière · <b>' + sp.nom + '</b> : ' + sp.desc);
    } else this.messageChoix('👥 Mode duo : touche <b>' + (S.duo.length ? 'un 2e personnage' : 'deux personnages') + '</b> (le 1er court devant)');
    PB.storage.sauver();
  },

  majChoix(garderMsg) {
    const S = PB.storage.d;
    if (!garderMsg) this.msgChoix = '';
    if (S.mode === 'duo' && !garderMsg) this.majDuo();
    this.$('tirelire').innerHTML = this.msgChoix || ('🐷 Tirelire : <b>' + S.tirelire + ' 🧸</b> · fais glisser pour voir tout le monde ➜');
    document.querySelectorAll('.carte-perso').forEach(b => {
      const id = b.dataset.id, P = PB.CONFIG.PERSOS[id], dispo = PB.jeu.persoDispo(id), trouve = !P.carte || S.cartes[id];
      const rang = S.mode === 'duo' ? S.duo.indexOf(id) : -1;
      b.classList.toggle('actif', S.mode === 'duo' ? rang >= 0 : id === S.perso);
      if (rang >= 0) b.dataset.rang = rang ? '2 · derrière' : '1 · devant'; else delete b.dataset.rang;
      b.classList.toggle('bloque', !trouve);
      b.classList.toggle('achat', !!trouve && !dispo);
      const carte = P.carte && PB.CARTES.find(k => k.id === id);
      b.querySelector('small').innerHTML = dispo ? P.desc
        : !trouve ? '🔒 Carte à trouver<br>(' + PB.ETAPES.find(e => e.id === carte.etape).nom + ')'
        : '<span class="prix">🧸 ' + P.prix + '</span> pour débloquer<br>' + P.desc;
      b.querySelector('b').textContent = trouve ? P.nom : '???';
      const c = b.querySelector('canvas').getContext('2d');
      c.clearRect(0, 0, 40, 44);
      PB.sprites.joueur(c, id, 22, 42, 0, 'debout', S.tenue);
    });
    document.querySelectorAll('[data-tenue]').forEach(b => b.classList.toggle('actif', b.dataset.tenue === S.tenue));
    document.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('actif', b.dataset.mode === (S.mode || 'solo')));
    document.querySelectorAll('[data-diff]').forEach(b => b.classList.toggle('actif', b.dataset.diff === S.difficulte));
  },

  /* Collection de cartes : trouvées = en couleur, pas trouvées = silhouette + indice */
  allerCartes(retour) {
    this.retourCartes = retour;
    const S = PB.storage.d, liste = this.$('liste-cartes');
    liste.innerHTML = '';
    let n = 0;
    for (const e of PB.ETAPES) {
      if (!PB.CARTES.some(k => k.etape === e.id)) continue;      /* étape sans personnage caché */
      const ligne = document.createElement('div');
      ligne.className = 'rangee-cartes';
      ligne.innerHTML = `<h3>${e.emoji} ${e.nom}</h3><div class="ligne"></div>`;
      liste.appendChild(ligne);
      for (const k of PB.CARTES.filter(k => k.etape === e.id)) {
        const ok = !!S.cartes[k.id]; if (ok) n++;
        const d = document.createElement('div');
        d.className = 'carte-col' + (ok ? '' : ' cachee');
        d.innerHTML = `<canvas width="40" height="40"></canvas><b>${ok ? k.nom : '???'}</b><small>${ok ? k.desc : '🔒 ' + k.indice}</small>`;
        ligne.lastChild.appendChild(d);
        const c = d.querySelector('canvas').getContext('2d');
        c.imageSmoothingEnabled = false;
        PB.sprites.persoCarte(c, k.id, 19, 37, 0, 'debout');
        if (!ok) {                                  /* silhouette noire */
          c.globalCompositeOperation = 'source-atop'; c.fillStyle = '#3a2440'; c.fillRect(0, 0, 40, 40);
          c.globalCompositeOperation = 'source-over';
        }
      }
    }
    this.$('cartes-compte').textContent = n + ' / ' + PB.CARTES.length + ' cartes' + (n === PB.CARTES.length ? ' — collection complète ! 🏆' : '');
    this.montrer('cartes');
  },

  /* monde = le numéro du niveau (1 à 9, voir PB.NOMS_MONDES dans data/textes.js) */
  allerNiveaux(monde) {
    PB.musique.stop();
    const derniere = PB.jeu.partie && PB.ETAPES.find(e => e.id === PB.jeu.partie.etape);
    monde = monde || (derniere && derniere.monde) || this.monde || 1;
    this.monde = monde;
    PB.jeu.etat = 'niveaux'; PB.jeu.partie = null;
    document.querySelectorAll('[data-monde]').forEach(b => {
      b.classList.toggle('actif', Number(b.dataset.monde) === monde);
      b.onclick = () => { PB.audio.jouer('blip'); this.allerNiveaux(Number(b.dataset.monde)); };
      if (Number(b.dataset.monde) === monde && b.parentNode) setTimeout(() => { const o = b.parentNode; o.scrollLeft += b.getBoundingClientRect().left - o.getBoundingClientRect().left - (o.clientWidth - b.offsetWidth) / 2; }, 30);   /* on fait défiler seulement la barre d'onglets */
    });
    const liste = this.$('liste-etapes');
    liste.innerHTML = '';
    PB.ETAPES.forEach((e, i) => {
      if ((e.monde || 1) !== monde) return;
      const r = PB.storage.record(e.id);
      e.dispo = true;   /* toutes les étapes sont ouvertes dès le début */
      const b = document.createElement('button');
      b.className = 'carte-etape' + (e.dispo ? '' : ' bloque');
      b.innerHTML = `<span class="emo">${e.emoji}</span><b>${e.nom}</b><small>${e.ville}</small>` +
        (e.dispo ? `<span class="etoiles">${'★'.repeat(r.etoiles)}${'☆'.repeat(3 - r.etoiles)}</span><small>Record : ${r.score}</small>` : `<small>🔒 Finis d'abord<br>${PB.ETAPES[i - 1].nom}</small>`);
      if (e.dispo) b.onclick = () => {
        PB.audio.init(); PB.audio.jouer('ouvrir');
        this.etapeChoisie = e.id;
        if (!PB.storage.d.tutoVu) this.montrer('tuto');
        else { this.montrer(null); PB.jeu.lancerRoute(e.id); }
      };
      liste.appendChild(b);
    });
    this.montrer('niveaux');
  },

  /* Énigme du Chapelier Fou : 3 réponses mélangées */
  enigme(q) {
    const $ = this.$.bind(this);
    $('enigme-question').textContent = q.q;
    $('enigme-retour').textContent = '';
    const choix = $('enigme-choix');
    choix.innerHTML = '';
    const reps = q.r.map((txt, i) => ({ txt, bonne: i === 0 })).sort(() => Math.random() - 0.5);
    let fini = false;
    for (const r of reps) {
      const b = document.createElement('button');
      b.textContent = r.txt;
      b.onclick = () => {
        if (fini) return;
        fini = true;
        b.classList.add(r.bonne ? 'bon' : 'faux');
        PB.audio.jouer(r.bonne ? 'bon' : 'faux');
        $('enigme-retour').textContent = r.bonne ? '🎉 Bravo !' : 'Raté ! La réponse était : ' + q.r[0];
        setTimeout(() => PB.jeu.repondre(r.bonne), r.bonne ? 900 : 1800);
      };
      choix.appendChild(b);
    }
    this.montrer('enigme');
  },

  dialogue(ligne) {
    const d = this.$('dialogue');
    if (!ligne) { d.classList.add('cache'); return; }
    d.classList.remove('cache');
    d.classList.toggle('droite', ligne.qui === 'Papa');
    this.$('dlg-nom').textContent = ligne.qui;
    this.$('dlg-texte').textContent = ligne.texte;
  },

  annonce(txt) {
    const a = this.$('annonce');
    a.textContent = txt; a.classList.remove('cache');
    clearTimeout(this.minuteurAnnonce);
    this.minuteurAnnonce = setTimeout(() => a.classList.add('cache'), 2200);
  },

  bandeau(txt) {
    const b = this.$('bandeau');
    if (!txt) { b.classList.add('cache'); return; }
    b.textContent = txt; b.classList.remove('cache');
    this.$('btn-passer').classList.add('cache');
  },

  debutPartie(P) {
    this.cacheHud = {};
    this.$('annonce').classList.add('cache');
    this.montrer(null);
    this.hud(P, true);
  },

  /* Met à jour le score, les cœurs, les doudous et la barre */
  hud(P, force) {
    const k = this.cacheHud || (this.cacheHud = {});
    const score = PB.jeu.score(P);
    if (force || k.score !== score) { k.score = score; this.$('hud-score').textContent = score; }
    const coeurs = '❤️'.repeat(Math.max(0, P.coeurs)) + '🤍'.repeat(Math.max(0, P.coeursMax - P.coeurs));
    if (force || k.coeurs !== coeurs) { k.coeurs = coeurs; this.$('hud-coeurs').textContent = coeurs; }
    const dd = '🧸 ' + P.nbDoudous + (P.dore ? ' ⭐' : '') + ' ' + P.metiers.filter(o => o.pris).map(o => PB.METIERS[o.m].emoji).join('') +
      (P.oeufsCaches && P.oeufsCaches.length ? ' 🥚' + P.nbOeufs + '/' + P.oeufsCaches.length : '') +
      (P.epreuves && P.epreuves.length ? ' 🏅' + P.epreuves.filter(e => e.medaille).length + '/' + P.epreuves.length : '');
    if (force || k.dd !== dd) { k.dd = dd; this.$('hud-doudous').textContent = dd; }
    const pc = Math.min(100, Math.round(P.p.x / P.niv.fin * 100));
    if (force || k.pc !== pc) { k.pc = pc; this.$('hud-progres').style.width = pc + '%'; this.$('hud-auto').style.left = pc + '%'; }
    const combo = P.combo > 1 && P.t - P.dernier < 1.2 ? 'Combo x' + P.combo : '';
    if (force || k.combo !== combo) { k.combo = combo; this.$('hud-combo').textContent = combo; }
    /* bouton pour lancer l'objet (avec le nombre restant) */
    const a = P.arme, lance = a && a.n > 0 && !P.fin && PB.jeu.etat === 'jeu' ? a.emoji + a.n : '';
    if (force || k.lance !== lance) {
      k.lance = lance;
      this.$('btn-lance').classList.toggle('cache', !lance);
      if (lance) { this.$('lance-ico').textContent = a.emoji; this.$('lance-n').textContent = a.n; }
    }
  },

  fin(P) {
    const $ = this.$.bind(this);
    const gagne = P.fin === 'gagne';
    $('fin-titre').textContent = gagne ? 'Bravo !' : 'Oh non…';
    $('fin-sous').textContent = gagne ? PB.NIVEAUX[P.etape].nom + ' terminé !' : 'Plus de cœurs… on réessaie ?';
    $('fin-etoiles').innerHTML = gagne ? [1, 2, 3].map(i => `<span class="${i <= P.etoiles ? 'on' : ''}">★</span>`).join('') : '';
    $('fin-score').textContent = P.scoreFinal;
    $('fin-doudous').textContent = P.nbDoudous + ' / ' + P.doudous.length;
    $('fin-tirelire').textContent = '+' + P.nbDoudous + ' 🧸 → ' + PB.storage.d.tirelire + ' 🐷';
    $('fin-dore').textContent = P.dore ? 'trouvé ⭐' : 'pas trouvé';
    $('fin-record').classList.toggle('cache', !P.record);
    $('ligne-enigmes').classList.toggle('cache', !P.enigmes.length);
    const OE = P.oeufsCaches || [];
    $('ligne-oeufs').classList.toggle('cache', !OE.length);
    if (OE.length) $('fin-oeufs').textContent = '🥚 ' + P.nbOeufs + ' / ' + OE.length + (P.nbOeufs === OE.length ? ' — panier complet ! 🧺' : '');
    const EP = P.epreuves || [];
    $('ligne-medailles').classList.toggle('cache', !EP.length);
    if (EP.length) $('fin-medailles').textContent = EP.map(e => ({ or: '🥇', argent: '🥈', bronze: '🥉' }[e.medaille] || '➖')).join(' ') +
      (EP.every(e => e.medaille === 'or') ? ' — que de l\'or ! 🏆' : '');
    $('ligne-metiers').classList.toggle('cache', !P.metiers.length);
    $('fin-metiers').textContent = P.nbMetiers + ' / ' + P.metiers.length + ' ' + P.metiers.filter(o => o.pris).map(o => PB.METIERS[o.m].emoji).join('') +
      (P.oeufsCaches && P.oeufsCaches.length ? ' 🥚' + P.nbOeufs + '/' + P.oeufsCaches.length : '');
    $('fin-enigmes').textContent = P.nbEnigmesOk + ' / ' + P.enigmes.length;
    /* cartes : combien on en a dans cette étape, et lesquelles sont nouvelles */
    const KS = P.cartes, nom = K => PB.CARTES.find(k => k.id === K.id).nom;
    $('ligne-carte').classList.toggle('cache', !KS.length);
    if (KS.length) {
      const nb = KS.filter(K => K.pris || K.deja).length, nouv = KS.filter(K => K.pris).map(nom);
      $('fin-carte').textContent = '🃏 ' + nb + ' / ' + KS.length + (nouv.length ? ' — nouvelle : ' + nouv.join(', ') + ' !' : (nb < KS.length ? ' — il en reste à trouver !' : ' — tout trouvé ✓'));
    }
    const i = PB.ETAPES.findIndex(e => e.id === P.etape);
    const suivante = gagne && PB.ETAPES[i + 1];
    $('btn-suivant').classList.toggle('cache', !suivante);
    if (suivante) $('btn-suivant').textContent = 'Étape suivante : ' + suivante.nom + ' ▶';
    const monde = PB.ETAPES[i].monde || 1;
    const sm = suivante && (suivante.monde || 1);
    if (gagne && suivante && sm !== monde) $('fin-sous').textContent = '🏆 Niveau ' + monde + ' terminé ! Place au Niveau ' + sm + ' : ' + (PB.NOMS_MONDES[sm] || '');
    if (gagne && !suivante) $('fin-sous').textContent = '🏆 Dernier niveau terminé ! Vous avez fini tout le jeu : bravo Papa et Fiston !';
    $('fin-astuce').textContent = !gagne ? 'Astuce : saute un peu avant l\'obstacle.' :
      (P.etoiles < 2 ? '⭐⭐ : ramasse au moins 70 % des doudous.' : (P.etoiles < 3 ? '⭐⭐⭐ : trouve aussi le doudou doré (vers la piscine à balles !).' : 'Parfait ! Essaie un niveau plus difficile.'));
    this.montrer('fin');
  }
};

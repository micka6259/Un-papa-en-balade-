/* =========================================================
   MOTEUR DU JEU : boucle, physique, collisions, affichage
   ========================================================= */
window.PB = window.PB || {};

PB.entree = { saut: false, sautPresse: false, bas: false, lance: false };

PB.jeu = {
  etat: 'menu',          // menu | intro | choix | route | jeu | pause | fin
  W: 320, H: 180, t: 0,
  avant: 0,

  init() {
    this.canvas = document.getElementById('ecran');
    this.ctx = this.canvas.getContext('2d');
    this.redim();
    window.addEventListener('resize', () => this.redim());
    this.avant = performance.now();
    requestAnimationFrame((t) => this.boucle(t));
  },

  redim() {
    const vw = window.innerWidth, vh = window.innerHeight;
    this.W = Math.max(240, Math.min(400, Math.round(this.H * vw / vh)));
    this.canvas.width = this.W; this.canvas.height = this.H;
    const e = Math.min(vw / this.W, vh / this.H);
    this.canvas.style.width = Math.floor(this.W * e) + 'px';
    this.canvas.style.height = Math.floor(this.H * e) + 'px';
    this.ctx.imageSmoothingEnabled = false;
  },

  portrait() { return window.matchMedia('(orientation: portrait) and (pointer: coarse)').matches; },

  boucle(t) {
    const dt = Math.max(0, Math.min(0.05, (t - this.avant) / 1000));
    this.avant = t;
    if (!this.portrait()) {
      this.t += dt;
      try { this.maj(dt); } catch (e) { console.error(e); }
    }
    try { this.dessiner(); } catch (e) { console.error(e); }
    requestAnimationFrame((tt) => this.boucle(tt));
  },

  /* ---------------- INTRO ---------------- */
  lancerIntro() {
    this.etat = 'intro';
    this.intro = { phase: 'sortie', tp: 0, x: 0, voitureX: 0, ligne: 0, depart: 0 };
  },
  avancerDialogue() {
    const Ro = this.route;
    if (this.etat === 'route' && Ro && Ro.phase === 'dialogue') {
      Ro.ligne++;
      PB.audio.jouer('blip');
      if (Ro.ligne >= Ro.lignes.length) {
        Ro.phase = 'go'; Ro.tgo = Ro.tp; PB.ui.dialogue(null);
        PB.ui.bandeau('Direction ' + PB.NIVEAUX[Ro.etape].nom + ' !');
      } else PB.ui.dialogue(Ro.lignes[Ro.ligne]);
      return;
    }
    const I = this.intro;
    if (!I || I.phase !== 'dialogue') return;
    I.ligne++;
    PB.audio.jouer('blip');
    if (I.ligne >= PB.INTRO.length) { I.phase = 'depart'; I.tp = 0; PB.ui.dialogue(null); PB.audio.jouer('klaxon'); }
    else PB.ui.dialogue(PB.INTRO[I.ligne]);
  },
  majIntro(dt) {
    const I = this.intro;
    I.tp += dt;
    const porte = 72, voiture = Math.round(this.W * 0.62);
    if (I.phase === 'sortie') {
      I.x = Math.min(porte + I.tp * 40, voiture - 22);
      if (I.x >= voiture - 22) { I.phase = 'dialogue'; I.ligne = 0; PB.ui.dialogue(PB.INTRO[0]); }
    } else if (I.phase === 'depart') {
      I.voitureX += I.tp * I.tp * 260 * dt;
      if (I.tp > 2.2) { PB.storage.regler('introVue', true); PB.ui.allerChoix(); }
    }
  },
  dessinerIntro(c) {
    const W = this.W, I = this.intro;
    PB.decors.rue(c, W, this.H, 0, true);
    const vx = Math.round(W * 0.62) + I.voitureX;
    PB.sprites.voiture(c, vx, 160, I.phase === 'depart' ? this.t : 0);
    if (I.phase !== 'depart' || I.tp < 0.35) {
      const f = Math.floor(this.t * 9) % 4;
      const etat = I.phase === 'sortie' ? 'cours' : 'debout';
      const tenue = PB.storage.d.tenue;
      PB.sprites.papa(c, I.x, 150, f, etat);
      PB.sprites.fiston(c, I.x - 12, 150, (f + 2) % 4, etat, tenue);
    }
  },

  /* ---------------- ROUTE (transition en voiture) ---------------- */
  lancerRoute(etape) {
    this.etat = 'route';
    const lignes = (PB.ETAPES.find(e => e.id === etape) || {}).dialogue || [];
    this.route = { tp: 0, etape: etape, lignes, ligne: 0, phase: lignes.length ? 'dialogue' : 'go', tgo: 0 };
    if (lignes.length) PB.ui.dialogue(lignes[0]); else PB.ui.bandeau('Direction ' + PB.NIVEAUX[etape].nom + ' !');
    PB.audio.jouer('klaxon');
  },
  majRoute(dt) {
    const Ro = this.route;
    Ro.tp += dt;
    if (Ro.phase === 'go' && Ro.tp - Ro.tgo > 1.8) { PB.ui.bandeau(null); this.demarrer(Ro.etape); }
  },
  dessinerRoute(c) {
    const d = this.route.tp * 260;
    PB.decors.rue(c, this.W, this.H, d, false);
    PB.sprites.voiture(c, Math.round(this.W * 0.4), 172 - (Math.floor(this.t * 12) % 2), this.t);
  },

  /* ---------------- PARTIE ---------------- */
  demarrer(etape) {
    const S = PB.storage.d, C = PB.CONFIG;
    const niv = PB.NIVEAUX[etape];
    const diff = C.DIFFICULTES[S.difficulte];
    if (!PB.jeu.persoDispo(S.perso)) S.perso = 'papa';
    const perso = C.PERSOS[S.perso];
    const coeurs = diff.coeurs + perso.coeursBonus;
    const parfums = ['#ffc0d6', '#fff4e0', '#b8f0d0', '#a8d8ff', '#e9c6a0'];
    this.partie = {
      etape, niv, diff, perso, id: S.perso, tenue: S.tenue,
      t: 0, pts: 0, coeurs, coeursMax: coeurs, nbDoudous: 0, dore: false,
      combo: 0, dernier: -9, fin: null, finT: 0,
      p: { x: 40, y: C.SOL, vy: 0, auSol: true, sauts: 0, coyote: 0, buffer: 0, coupe: false, baisse: false, inv: 0, grimpe: null },
      /* trampolines : posés seuls, ou collés devant un grand bloc (pl.trampo = largeur) */
      trampos: niv.plateformes.filter(pl => pl.trampo || pl.type === 'trampoline')
        .map(pl => pl.type === 'trampoline' ? { x: pl.x, w: pl.w, t: 9 } : { x: pl.x - pl.trampo, w: pl.trampo, t: 9 }),
      aides: {},
      /* passages sous l'eau (la mer) : il faut le matériel de plongée 🤿 */
      eaux: (niv.eaux || []).map(e => Object.assign({}, e)), plongee: false,
      /* petite porte du bassin secret 🐟 */
      portes: (niv.portes || []).map(k => ({ x: k.x, fait: false })), sous: null, souffle: 0, dansLEau: false,
      obstacles: niv.obstacles.filter(o => o.d <= diff.niveau).map((o, i) => Object.assign({}, o, {
        parfum: parfums[i % 5], couleur: ['#ff5a7a', '#ffd23f', '#5aa9ff', '#9b6bff', '#7bd389'][i % 5],
        y: -20, vy: 0, tombe: false, pose: false, eclate: false, sol: o.sol || C.SOL
      })),
      doudous: niv.doudous.map(d => ({ x: d.x, h: d.h, pris: false })),
      trous: (niv.trous || []).filter(k => k.d <= diff.niveau),
      doreObj: { x: niv.dore.x, h: niv.dore.h, pris: false },
      plateformes: niv.plateformes.filter(pl => pl.type !== 'trampoline').map(pl => Object.assign({}, pl, { yAct: pl.type === 'ascenseurAuto' ? C.SOL : pl.y, fait: false })),
      monte: null,
      enigmes: (niv.enigmes || []).map((e, i, l) => ({ x: e.x, fait: false, ok: false })),
      nbEnigmesOk: 0,
      metiers: niv.zones.filter(z => z.metier).map(z => ({ x: z.de + 50, h: 12, m: z.metier, pris: false })),
      nbMetiers: 0, chapeau: null,
      bonus: (niv.bonus || []).map(b => Object.assign({}, b, { pris: false })),
      arme: perso.armeDepart ? Object.assign({}, perso.armeDepart) : null, tirs: [],
      cartes: (niv.cartes || []).map(k => Object.assign({}, k, { pris: false, deja: !!S.cartes[k.id] })),
      particules: [], textes: [], secousse: 0
    };
    /* tire des énigmes au hasard, sans répétition */
    const faciles = PB.ENIGMES.filter(e => e.facile);
    const pioche = (diff.niveau === 1 ? faciles : PB.ENIGMES).slice().sort(() => Math.random() - 0.5);
    this.partie.enigmes.forEach((e, i) => { e.q = pioche[i % pioche.length]; });
    PB.entree.saut = false; PB.entree.sautPresse = false; PB.entree.bas = false; PB.entree.lance = false;
    this.etat = 'jeu';
    PB.musique.jouer(etape);
    PB.ui.debutPartie(this.partie);
  },

  repondre(ok) {
    const P = this.partie;
    if (this.etat !== 'enigme' || !P) return;
    const e = P.enigme;
    e.ok = ok;
    if (ok) {
      P.nbEnigmesOk++;
      const gain = Math.round(100 * P.diff.multi);
      P.pts += gain;
      P.textes.push({ x: e.x, y: 80, txt: 'BONNE RÉPONSE +' + gain, vie: 1.6, col: '#ffe066' });
      this.particules(P, e.x, 100, 14, ['#ffe066', '#ffffff', '#ff6b8b']);
    }
    PB.entree.saut = false; PB.entree.sautPresse = false;
    this.etat = 'jeu';
    PB.ui.montrer(null);
  },

  pause() { if (this.etat === 'jeu') { this.etat = 'pause'; PB.musique.stop(); PB.ui.montrer('pause'); } },
  reprendre() { if (this.etat === 'pause') { this.etat = 'jeu'; PB.musique.jouer(this.partie.etape); PB.ui.montrer(null); PB.entree.saut = false; } },

  score(P) { return Math.round(P.pts + Math.floor(P.p.x / 10) * PB.CONFIG.POINTS.distance * P.diff.multi); },

  /* un personnage est-il jouable ? (Papa, Fiston, Duo : toujours ; les autres : carte trouvée + débloqué) */
  persoDispo(id) {
    const P = PB.CONFIG.PERSOS[id];
    return !!P && (!P.carte || !!PB.storage.d.debloques[id]);
  },

  /* on reçoit des objets à lancer (ils remplacent les anciens) */
  donnerArme(P, a) { P.arme = a; },

  /* lance un objet devant soi */
  lancer(P) {
    const a = P.arme, p = P.p;
    if (!a || a.n <= 0 || P.fin) return;
    a.n--;
    const depuisLapin = a.type === 'carotte';
    const x = depuisLapin ? p.x - 14 : p.x + 6;
    const y = depuisLapin ? p.y - 10 : p.y - P.perso.haut * 0.55;
    P.tirs.push({ x, y, vx: P.diff.vitesse * P.perso.vitesse + 230, age: 0, a: { type: a.type, m: a.m } });
    PB.audio.jouer('lancer');
    PB.ui.hud(P, true);
  },

  /* un piège touché par un objet lancé disparaît */
  elimine(P, o, b) {
    o.eclate = true;
    const cols = P.etape === 'nausicaa' ? ['#2fa6d8', '#8fd3ff', '#ffffff'] : P.etape === 'tortuga' ? ['#ff7a3c', '#3fbac2', '#ffffff'] : P.etape === 'denain' ? ['#e8423f', '#ffd23f', '#ffffff'] : P.etape === 'kiabi' ? ['#c77dff', '#ffe066', '#ffffff'] : P.etape === 'chapelier' ? ['#ff9f1a', '#7bd389', '#ffffff'] : ['#5aa9ff', '#ffe066', '#ffffff'];
    this.particules(P, o.x, b.y + b.h / 2, 14, cols);
    const gain = Math.round(20 * P.diff.multi);
    P.pts += gain;
    P.textes.push({ x: o.x, y: b.y - 6, txt: 'POUF ! +' + gain, vie: 0.9, col: '#ffe066' });
    PB.audio.jouer('pouf');
  },

  boite(o, P) {
    const SOL = PB.CONFIG.SOL;
    if (o.eclate) return null;
    const so = o.sol || SOL;
    if (o.t === 'cornet' || (o.t === 'glace' && o.pose)) return { x: o.x - 4, y: so - 12, w: 8, h: 12 };
    if (o.t === 'glace') return o.tombe ? { x: o.x - 4, y: o.y - 14, w: 8, h: 12 } : null;
    if (o.t === 'ballon') { const cy = this.hautBallon(o, P); return { x: o.x - 5, y: cy - 5, w: 10, h: 10 }; }
    if (o.t === 'ballonVol') { const cy = so - 20 + Math.sin(P.t * 2 + o.x) * 1.5; return { x: o.x - 5, y: cy - 5, w: 10, h: 10 }; }
    if (o.t === 'barre') return { x: o.x - 6, y: 0, w: 12, h: so - 14 };     /* panneau suspendu : on passe dessous en se baissant */
    return null;
  },
  hautBallon(o, P) { return (o.sol || PB.CONFIG.SOL) - 7 - Math.abs(Math.sin(P.t * 3.2 + o.x)) * 18; },

  /* le joueur est-il au-dessus d'un trou ? (il faut être bien au milieu pour tomber) */
  dansEau(P, x) { return P.eaux.some(e => x > e.x && x < e.x + e.w); },

  /* sous l'eau sans matériel de plongée : on manque d'air et on perd des ❤️.
     En sortant de l'eau, la bouteille est vide : il faudra un nouveau matériel. */
  respirer(P, dt, eau) {
    const p = P.p, C = PB.CONFIG;
    if (eau && !P.dansLEau) {
      P.dansLEau = true; P.souffle = 0;
      if (P.plongee) PB.ui.annonce('🤿 Plongée ! Touche l\'écran pour nager vers le haut');
      else { PB.ui.annonce('🫧 Pas de matériel de plongée : tu manques d\'air !'); P.souffle = C.SOUFFLE; }
    } else if (!eau && P.dansLEau) {
      P.dansLEau = false;
      if (P.plongee) { P.plongee = false; P.textes.push({ x: p.x, y: p.y - 40, txt: 'BOUTEILLE VIDE', vie: 1.2, col: '#8fd3ff' }); }
    }
    if (!eau || P.plongee) return false;
    P.souffle += dt;
    if (Math.random() < 0.15) this.particules(P, p.x + 3, p.y - P.perso.haut + 4, 1, ['#d8f3ff']);
    if (P.souffle < C.SOUFFLE) return false;
    P.souffle = 0;
    PB.audio.jouer('aie'); P.secousse = 0.25; P.combo = 0;
    P.textes.push({ x: p.x, y: p.y - 44, txt: "PLUS D'AIR !", vie: 1.2, col: '#ff6b8b' });
    if (p.inv <= 0) { P.coeurs--; p.inv = 1; PB.ui.hud(P, true); if (P.coeurs <= 0) { this.terminer(false); return true; } }
    return false;
  },

  dansTrou(P, x) { return P.trous.some(k => x > k.x + 3 && x < k.x + k.w - 3); },

  /* points d'accroche pour les étapes suivantes (Niveau 2, js/fetes.js) */
  allure(P) { return 1; },              /* vitesse multipliée (snowboard…) */
  vole(P) { return false; },            /* en l'air sur le balai de sorcière ? */
  avantPhysique(P, dt) { return false; },
  apresPhysique(P, dt) { return false; },
  bonusSpecial(P, b) { return false; },
  bouclier(P) { return false; },        /* un choc absorbé par le bouclier d'un duo ? (js/duos.js) */

  /* pentes : escalator et rampe qui montent, toboggan qui descend.
     pente(pl) = est-ce une pente ?   pente(pl, x) = hauteur du sol à x */
  pente(pl, x) {
    const monte = pl.type === 'escalator' || pl.type === 'rampe', descend = pl.type === 'toboggan';
    if (x === undefined) return monte || descend;
    const k = (x - pl.x) / pl.w, S = PB.CONFIG.SOL;
    return monte ? S - (S - pl.y) * k : pl.y + (S - pl.y) * k;
  },

  /* grands blocs (mur d'escalade, coque du bateau, bloc de mousse) : on ne passe pas au travers */
  faces(P) {
    const p = P.p, hw = P.perso.larg / 2;
    if (p.grimpe) return;
    for (const pl of P.plateformes) {
      if (!pl.face || p.y <= pl.y + 2 || p.x + hw < pl.x || p.x - hw > pl.x + 8) continue;
      p.x = pl.x - hw;
      if (pl.face === 'grimpe') {
        p.grimpe = pl; p.vy = 0; p.auSol = false;
        if (!P.aides.grimpe) { P.aides.grimpe = true; PB.ui.annonce('🧗 Mur d\'escalade ! Reste appuyé pour grimper'); }
      }
    }
  },

  /* escalade : on reste accroché au mur, et on monte tant qu'on appuie sur SAUT */
  grimper(P, dt) {
    const p = P.p, E = PB.entree, m = p.grimpe;
    if (!m) return false;
    p.x = m.x - P.perso.larg / 2; p.vy = 0; p.auSol = false; p.sauts = 0; p.coyote = 0;
    if (E.saut || E.sautPresse) {
      E.sautPresse = false;
      p.y -= PB.CONFIG.GRIMPE * dt;
      if (Math.random() < 0.08) PB.audio.jouer('grimpe');
    }
    if (p.y <= m.y) {                       /* arrivé en haut ! */
      p.grimpe = null; p.y = m.y; p.x = m.x + P.perso.larg / 2 + 1;
      p.auSol = true; p.sur = m; p.buffer = 0;
      const gain = Math.round(30 * P.diff.multi);
      P.pts += gain;
      P.textes.push({ x: m.x + m.w / 2, y: m.y - 14, txt: 'GRIMPEUR +' + gain, vie: 1.2, col: '#7bd389' });
      this.particules(P, m.x + m.w / 2, m.y, 8, ['#ffffff', '#7bd389', '#ffd23f']);
      PB.audio.jouer('bon');
    }
    return true;
  },

  /* trampoline : on rebondit très haut dès qu'on se pose dessus */
  trampoline(P) {
    const p = P.p, C = PB.CONFIG;
    if (!p.auSol || p.sur || p.y < C.SOL - 0.5) return;
    const k = P.trampos.find(k => p.x > k.x - 2 && p.x < k.x + k.w + 2);
    if (!k) return;
    p.vy = -C.REBOND; p.auSol = false; p.coupe = true; p.sauts = 1; p.buffer = 0;
    k.t = 0;
    PB.audio.jouer('boing');
    this.particules(P, p.x, C.SOL - 2, 6, ['#ffd23f', '#ff8c1a', '#ffffff']);
    if (!P.aides.trampo) { P.aides.trampo = true; PB.ui.annonce('🤸 Boing ! Le trampoline te lance tout en haut !'); }
  },

  touche(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y; },

  particules(P, x, y, n, cols) {
    for (let i = 0; i < n; i++) {
      P.particules.push({ x, y, vx: (Math.random() - 0.5) * 120, vy: -Math.random() * 140, vie: 0.8, col: cols[i % cols.length] });
    }
  },

  majPartie(dt) {
    const P = this.partie, p = P.p, C = PB.CONFIG, E = PB.entree, perso = P.perso;
    P.t += dt;
    P.secousse = Math.max(0, P.secousse - dt);
    p.inv = Math.max(0, p.inv - dt);

    /* particules et textes */
    for (const q of P.particules) { q.vie -= dt; q.vy += 400 * dt; q.x += q.vx * dt; q.y += q.vy * dt; }
    P.particules = P.particules.filter(q => q.vie > 0);
    for (const q of P.textes) { q.vie -= dt; q.y -= 18 * dt; }
    P.textes = P.textes.filter(q => q.vie > 0);
    if (P.sous) { this.majSous(dt); return; }

    if (P.fin) {
      P.finT += dt;
      if (P.fin === 'gagne') {
        if (p.x < P.niv.fin + 50) p.x += 60 * dt;
        else if (p.auSol && Math.floor(P.finT * 2) % 2 === 0) { p.vy = -160; p.auSol = false; }
        if (Math.random() < 0.3) this.particules(P, P.niv.fin + (Math.random() - 0.5) * 120, 30, 1, ['#ff6b8b', '#ffd23f', '#5aa9ff', '#7bd389']);
      }
      p.vy += C.GRAVITE * dt; p.y += p.vy * dt;
      if (p.y >= C.SOL && P.fin === 'gagne') { p.y = C.SOL; p.vy = 0; p.auSol = true; }
      if (P.finT > 1.6 && !P.ecranFin) { P.ecranFin = true; this.etat = 'fin'; PB.ui.fin(P); }
      return;
    }

    /* avance automatique */
    /* énigme : on s'arrête devant la porte */
    for (const e of P.enigmes) {
      if (!e.fait && p.x >= e.x - 24 && p.auSol) {
        p.x = e.x - 24; e.fait = true;
        this.etat = 'enigme'; P.enigme = e;
        PB.entree.saut = false; PB.entree.sautPresse = false; PB.entree.bas = false;
        PB.audio.jouer('ouvrir');
        PB.ui.enigme(e.q);
        return;
      }
    }
    /* ascenseur automatique : on monte avec la cabine */
    if (P.monte) {
      const pl = P.monte;
      pl.yAct = Math.max(pl.y, pl.yAct - 45 * dt);
      p.y = pl.yAct; p.vy = 0; p.auSol = true; p.sur = pl; p.sauts = 0;
      E.sautPresse = false;
      if (pl.yAct <= pl.y) { P.monte = null; PB.audio.jouer('bon'); }
      PB.ui.hud(P, false);
      return;
    }
    for (const pl of P.plateformes) {
      if (pl.type === 'ascenseurAuto' && !pl.fait && p.x >= pl.x + pl.w / 2 && p.x < pl.x + pl.w + 20) {
        pl.fait = true; P.monte = pl; p.x = pl.x + pl.w / 2; p.y = C.SOL; p.vy = 0;
        PB.audio.jouer('ouvrir'); PB.ui.annonce('🛗 Ascenseur ! On monte…');
      }
    }
    /* plateformes qui bougent (ascenseur, balai) */
    for (const pl of P.plateformes) {
      if (!pl.bouge) continue;
      const avant = pl.yAct;
      pl.yAct = pl.y + Math.sin(P.t * 1.6 + pl.x) * pl.bouge;
      if (p.sur === pl && p.auSol) p.y += pl.yAct - avant;
    }
    if (this.avantPhysique(P, dt)) { PB.ui.hud(P, false); return; }
    const eau = this.dansEau(P, p.x), nage = eau || this.vole(P);
    if (!p.tombe && !p.grimpe) p.x += P.diff.vitesse * perso.vitesse * (eau ? C.EAU_VITESSE : this.allure(P)) * dt;
    this.faces(P);
    const hw = perso.larg / 2;
    if (!this.grimper(P, dt)) {

    /* sous l'eau : chaque appui = un coup de nageoire vers le haut */
    if (nage && E.sautPresse) {
      E.sautPresse = false; p.vy = -C.NAGE; p.auSol = false; p.coupe = true; p.sauts = 1; p.buffer = 0;
      PB.audio.jouer('bulle'); this.particules(P, p.x, p.y - perso.haut, 3, ['#d8f3ff', '#ffffff']);
    }
    /* saut (avec petite tolérance avant/après le sol) */
    if (E.sautPresse) { p.buffer = 0.12; E.sautPresse = false; }
    p.buffer -= dt; p.coyote -= dt;
    if (p.buffer > 0) {
      if (p.auSol || p.coyote > 0) {
        p.vy = -perso.saut; p.auSol = false; p.coyote = 0; p.buffer = 0; p.sauts = 1; p.coupe = false;
        PB.audio.jouer('saut');
      } else if (perso.doubleSaut && p.sauts < (perso.sautsMax || 2)) {
        p.vy = -perso.saut * 0.85; p.sauts++; p.buffer = 0; p.coupe = false;
        PB.audio.jouer('saut2');
        this.particules(P, p.x, p.y, 6, ['#ffffff', '#ffe66d']);
      }
    }
    if (!E.saut && p.vy < -60 && !p.coupe) { p.vy *= 0.5; p.coupe = true; }

    p.vy += C.GRAVITE * (nage ? 0.4 : 1) * dt;
    if (nage) p.vy = Math.min(p.vy, 90);
    const ancienY = p.y;
    p.y += p.vy * dt;
    const plafondNage = (eau ? C.EAU_HAUT : 14) + perso.haut;
    if (nage && p.y < plafondNage) { p.y = plafondNage; p.vy = Math.max(p.vy, 0); }
    const avaitSol = p.auSol;
    p.auSol = false;
    const surAvant = p.sur;
    if (p.vy >= 0) {
      p.sur = null;
      /* l'escalator passe avant le sol : on monte dessus dès le bas */
      for (const pl of P.plateformes) {
        if (!this.pente(pl) || p.x < pl.x || p.x > pl.x + pl.w) continue;
        const s = this.pente(pl, p.x);
        if ((ancienY <= s + 6 || (avaitSol && surAvant === pl)) && p.y >= s) { p.y = s; p.auSol = true; p.sur = pl; }
      }
      if (p.auSol) { /* déjà posé sur l'escalator */ }
      else if (p.y >= C.SOL && !p.tombe && !this.dansTrou(P, p.x)) { p.y = C.SOL; p.auSol = true; }
      else {
        for (const pl of P.plateformes) {
          if (this.pente(pl)) {
            if (p.x >= pl.x && p.x <= pl.x + pl.w) {
              const s = this.pente(pl, p.x);
              if (ancienY <= s + 6 && p.y >= s) { p.y = s; p.auSol = true; p.sur = pl; break; }
            }
            continue;
          }
          if (p.x + hw > pl.x && p.x - hw < pl.x + pl.w && ancienY <= pl.yAct + 1 && p.y >= pl.yAct) { p.y = pl.yAct; p.auSol = true; p.sur = pl; break; }
        }
      }
      if (p.auSol) { p.vy = 0; p.sauts = 0; }
    }
    if (avaitSol && !p.auSol && p.vy >= 0) p.coyote = 0.08;
    this.trampoline(P);
    }
    /* tombé dans un trou : -1 ❤️ et on repart juste après */
    if (p.y > C.SOL + 1 && this.dansTrou(P, p.x)) p.tombe = true;
    if (p.y > C.SOL + 34) {
      const k = P.trous.concat(P.vols || []).find(k => p.x >= k.x - 6 && p.x <= k.x + k.w + 6);
      p.x = (k ? k.x + k.w : p.x) + 8; p.y = C.SOL; p.vy = 0; p.auSol = true; p.tombe = false;
      PB.audio.jouer('aie'); P.secousse = 0.25; P.combo = 0;
      if (p.inv <= 0 && this.bouclier(P)) { /* le bouclier a tout pris */ }
      else if (p.inv <= 0) { P.coeurs--; p.inv = P.perso.invincible || 1.5; PB.ui.hud(P, true); if (P.coeurs <= 0) { this.terminer(false); return; } }
      else p.inv = Math.max(p.inv, 1);
    }
    if (this.respirer(P, dt, eau)) return;
    if (this.apresPhysique(P, dt)) return;
    p.baisse = perso.baisser && E.bas && p.auSol;

    /* boîte du joueur (un peu plus petite que le dessin = plus juste) */
    const h = p.baisse ? 12 : perso.haut;
    const moi = { x: p.x - hw + 1, y: p.y - h + 2, w: perso.larg - 2, h: h - 2 };

    /* obstacles */
    for (const o of P.obstacles) {
      if (o.x < p.x - 200 || o.x > p.x + 400) continue;
      if (o.t === 'glace' && !o.tombe && p.x > o.x - 130) { o.tombe = true; o.y = 30; }
      if (o.t === 'glace' && o.tombe && !o.pose) {
        o.vy += 520 * dt; o.y += o.vy * dt;
        if (o.y >= o.sol) { o.y = o.sol; o.pose = true; PB.audio.jouer('tic'); this.particules(P, o.x, o.sol - 4, 6, [o.parfum]); }
      }
      const b = this.boite(o, P);
      if (b && p.inv <= 0 && this.touche(moi, b)) {
        if (this.bouclier(P)) { if (o.t === 'ballon' || o.t === 'ballonVol') o.eclate = true; continue; }
        P.coeurs--; p.inv = P.perso.invincible || 1.5; P.secousse = 0.25; P.combo = 0;
        PB.audio.jouer('aie');
        if (o.t === 'ballon' || o.t === 'ballonVol') { o.eclate = true; this.particules(P, o.x, b.y + 5, 10, [o.couleur, '#ffffff']); }
        PB.ui.hud(P, true);
        if (P.coeurs <= 0) { this.terminer(false); return; }
      }
    }

    /* objets lancés : ils éliminent les pièges */
    if (E.lance) { E.lance = false; this.lancer(P); }
    for (const q of P.tirs) {
      q.age += dt; q.x += q.vx * dt; q.y += Math.sin(q.age * 10) * 8 * dt;
      const zone = { x: q.x - 7, y: q.y - 11, w: 14, h: 22 };
      for (const o of P.obstacles) {
        if (Math.abs(o.x - q.x) > 20 || o.t === 'barre') continue;
        const b = this.boite(o, P);
        if (b && this.touche(zone, b)) { this.elimine(P, o, b); q.fini = true; break; }
      }
    }
    P.tirs = P.tirs.filter(q => !q.fini && q.age < 1.3);

    /* bonus : lapin (Chapelier Fou), baguette magique (le magasin), ballon (le parc) */
    for (const b of P.bonus) {
      if (b.pris || Math.abs(b.x - p.x) > 20) continue;
      if (this.touche(moi, { x: b.x - 9, y: C.SOL - b.h - 10, w: 18, h: 20 })) {
        b.pris = true;
        if (this.bonusSpecial(P, b)) { PB.ui.hud(P, true); continue; }
        if (b.type === 'coeur') {
          if (P.coeurs < P.coeursMax) { P.coeurs++; PB.ui.annonce('❤️ +1 vie !'); P.textes.push({ x: b.x, y: C.SOL - b.h - 16, txt: '+1 VIE', vie: 1.2, col: '#ff6b8b' }); }
          else PB.ui.annonce('❤️ Tes cœurs sont déjà pleins : +50 points !');
          P.pts += Math.round(50 * P.diff.multi);
          this.particules(P, b.x, C.SOL - b.h, 14, ['#ff4d6d', '#ffffff', '#ffb3c7']);
          PB.audio.jouer('bon');
          PB.ui.hud(P, true);
          continue;
        }
        if (b.type === 'plongee') {
          P.plongee = true; P.souffle = 0;
          PB.ui.annonce('🤿 Masque et bouteille : tu peux plonger !');
          P.textes.push({ x: b.x, y: C.SOL - b.h - 16, txt: 'EQUIPE !', vie: 1.2, col: '#8fd3ff' });
          this.particules(P, b.x, C.SOL - b.h, 10, ['#8fd3ff', '#ffffff', '#ffd23f']);
          PB.audio.jouer('bon');
          continue;
        }
        if (b.type === 'bulles') {
          this.donnerArme(P, { type: 'bulles', n: 3, emoji: '🫧' });
          PB.ui.annonce('🫧 Pistolet à bulles ! Envoie des bulles sur les requins');
        } else if (b.type === 'lapin') {
          this.donnerArme(P, { type: 'carotte', n: 3, emoji: '🥕' });
          PB.ui.annonce('🐰 Le lapin t\'aide ! Lance les carottes 🥕');
        } else if (b.type === 'balles') {
          this.donnerArme(P, { type: 'balles', n: 3, emoji: '🔴' });
          PB.ui.annonce('🔴 Balles de la piscine ! Tire-les sur les pièges');
        } else if (b.type === 'foot') {
          this.donnerArme(P, { type: 'foot', n: 3, emoji: '⚽' });
          PB.ui.annonce('⚽ Ballon sang et or ! Tire sur les pièges');
        } else {
          let txt = '🪄 Baguette magique ! Lance des sorts ✨';
          if (P.coeurs < P.coeursMax) { P.coeurs++; txt = '🪄 +1 ❤️ et des sorts magiques ✨'; }
          this.donnerArme(P, { type: 'sort', n: 3, emoji: '🪄' });
          PB.ui.annonce(txt);
        }
        P.pts += Math.round(30 * P.diff.multi);
        this.particules(P, b.x, C.SOL - b.h, 14, ['#ffe066', '#ffffff', '#c77dff']);
        PB.audio.jouer('dore');
        PB.ui.hud(P, true);
      }
    }

    /* doudous */
    const M = C.POINTS;
    if (P.perso.aimant) {                                 /* aimant : les doudous proches viennent tout seuls */
      const cible = C.SOL - p.y + P.perso.haut / 2;
      for (const d of P.doudous) {
        if (d.pris || d.x < p.x - 8 || d.x > p.x + P.perso.aimant) continue;
        d.x -= Math.min(d.x - p.x + 2, 160 * dt); d.h += Math.max(-140 * dt, Math.min(140 * dt, cible - d.h));
      }
    }
    for (const d of P.doudous) {
      if (d.pris || Math.abs(d.x - p.x) > 20) continue;
      if (this.touche(moi, { x: d.x - 5, y: C.SOL - d.h - 6, w: 10, h: 12 })) {
        d.pris = true; P.nbDoudous++;
        P.combo = P.t - P.dernier < 1.0 ? Math.min(M.comboMax, P.combo + 1) : 1;
        P.dernier = P.t;
        const gain = Math.round(M.doudou * P.combo * P.diff.multi * (P.perso.pointsDoudou || 1));
        P.pts += gain;
        P.textes.push({ x: d.x, y: C.SOL - d.h - 10, txt: '+' + gain + (P.combo > 1 ? ' x' + P.combo : ''), vie: 0.8, col: '#ffffff' });
        PB.audio.jouer('doudou');
      }
    }
    /* objets des métiers */
    for (const o of P.metiers) {
      if (o.pris || Math.abs(o.x - p.x) > 20) continue;
      if (this.touche(moi, { x: o.x - 9, y: C.SOL - o.h - 9, w: 18, h: 18 })) {
        o.pris = true; P.nbMetiers++;
        const M2 = PB.METIERS[o.m];
        P.chapeau = M2.chapeau;
        this.donnerArme(P, { type: 'metier', m: o.m, n: 3, emoji: o.m === 'pompier' ? '💦' : M2.emoji });
        P.pts += Math.round(50 * P.diff.multi);
        PB.ui.annonce(M2.emoji + ' ' + M2.nom + (o.m === 'pompier' ? ' ! Arrose les pièges 💦' : ' ! Lance ' + M2.objet + ' sur les pièges'));
        this.particules(P, o.x, C.SOL - o.h, 12, ['#ffe066', '#ffffff', '#5aa9ff']);
        PB.audio.jouer('objet');
        PB.ui.hud(P, true);
      }
    }
    /* personnage caché : on gagne sa carte en le touchant */
    for (const K of P.cartes) {
      if (K.pris || K.deja || Math.abs(K.x - p.x) > 24) continue;
      const ka = PB.CARTES.find(k => k.id === K.id), haut = ka.geo === 'adulte' ? 30 : 18;
      if (this.touche(moi, { x: K.x - 6, y: C.SOL - K.h - haut, w: 12, h: haut - 6 })) {
        K.pris = true;
        PB.storage.d.cartes[K.id] = true; PB.storage.sauver();
        P.pts += Math.round(150 * P.diff.multi);
        PB.ui.annonce('🃏 Nouvelle carte : ' + ka.nom + ' !');
        P.textes.push({ x: K.x, y: C.SOL - K.h - haut - 20, txt: 'CARTE ' + ka.nom.toUpperCase() + ' !', vie: 1.8, col: '#ffe066' });
        this.particules(P, K.x, C.SOL - K.h - haut / 2, 22, ['#ffe066', '#ffffff', '#ff6b8b', '#5aa9ff']);
        PB.audio.jouer('dore');
      }
    }
    const D = P.doreObj;
    if (!D.pris && Math.abs(D.x - p.x) < 20 && this.touche(moi, { x: D.x - 6, y: C.SOL - D.h - 8, w: 12, h: 16 })) {
      D.pris = true; P.dore = true;
      P.pts += Math.round(M.dore * P.diff.multi);
      P.textes.push({ x: D.x, y: C.SOL - D.h - 14, txt: 'DOUDOU DORÉ !', vie: 1.6, col: '#ffe066' });
      this.particules(P, D.x, C.SOL - D.h, 16, ['#ffe066', '#ffffff']);
      PB.audio.jouer('dore');
    }

    if (P.portes.length && this.entrerPorte(P)) return;
    if (p.x >= P.niv.fin) this.terminer(true);
    PB.ui.hud(P, false);
  },

  terminer(gagne) {
    const P = this.partie, M = PB.CONFIG.POINTS;
    P.fin = gagne ? 'gagne' : 'perdu'; P.finT = 0;
    const S = PB.storage.d;                               /* les doudous ramassés vont dans la tirelire */
    S.tirelire = (S.tirelire || 0) + P.nbDoudous; PB.storage.sauver();
    PB.musique.stop();
    if (gagne) {
      P.pts += Math.round(P.coeurs * M.coeur * P.diff.multi);
      const ratio = P.nbDoudous / P.doudous.length;
      P.etoiles = 1 + (ratio >= 0.7 ? 1 : 0) + (ratio >= 0.7 && P.dore ? 1 : 0);
      P.scoreFinal = this.score(P);
      P.record = PB.storage.enregistrer(P.etape, P.scoreFinal, P.etoiles);
      PB.audio.jouer('victoire');
    } else {
      P.etoiles = 0; P.scoreFinal = this.score(P); P.record = false;
      P.p.vy = -220; P.p.auSol = false;
      PB.audio.jouer('defaite');
    }
    PB.ui.hud(P, true);
  },

  /* Signale un obstacle : halo rouge qui pulse, panneau ⚠ au-dessus s'il arrive */
  /* Chaque étape a ses pièges : glaces/ballons, magiciens/éclairs, serpents */
  dessinerPiege(c, o, sx, P) {
    const S = PB.sprites, th = P.etape;
    const tombeY = o.tombe ? o.y : 30;
    if (o.t === 'barre') return PB.decors.panneau(c, sx, o.sol, th, P.t);
    if (th === 'denain') return this.piegeDenain(c, o, sx, P, tombeY);
    if (th === 'tortuga') return this.piegeTortuga(c, o, sx, P, tombeY);
    if (th === 'nausicaa') return this.piegeNausicaa(c, o, sx, P, tombeY);
    if (th === 'chapelier') {
      if (o.t === 'cornet') S.magicien(c, sx, o.sol, P.t + o.x);
      else if (o.t === 'ballon') { const cy = this.hautBallon(o, P); S.ombre(c, sx, o.sol, 6 - (o.sol - cy) / 8); S.magicien(c, sx, cy + 6, P.t + o.x); }
      else if (o.t === 'ballonVol') S.nuageOrage(c, sx, o.sol - 22 + Math.sin(P.t * 2 + o.x) * 1.5, P.t + o.x);
      else if (o.t === 'glace') {
        if (o.pose) S.etincelles(c, sx, o.sol, P.t + o.x);
        else { S.ombre(c, sx, o.sol, 4); S.eclair(c, sx, tombeY, 1); }
      }
      return;
    }
    if (th === 'kiabi') {
      const coul = ['#3fbf5a', '#ff7a1a', '#2d9cdb', '#d23cc0'][Math.abs(Math.round(o.x / 37)) % 4];
      if (o.t === 'cornet') S.serpentSol(c, sx, o.sol, coul, P.t);
      else if (o.t === 'ballon') { const cy = this.hautBallon(o, P); S.ombre(c, sx, o.sol, 6 - (o.sol - cy) / 8); S.serpentSaut(c, sx, cy, coul, P.t + o.x); }
      else if (o.t === 'ballonVol') S.serpentPendu(c, sx, o.sol - 20 + Math.sin(P.t * 2 + o.x) * 1.5, coul, P.t + o.x);
      else if (o.t === 'glace') {
        if (o.pose) S.serpentSol(c, sx, o.sol, coul, P.t);
        else { S.ombre(c, sx, o.sol, 4); S.serpentTombe(c, sx, tombeY, coul, P.t); }
      }
      return;
    }
    /* Little Cabana : glaces et ballons */
    if (o.t === 'cornet') S.cornet(c, sx, o.sol, o.parfum);
    else if (o.t === 'glace') {
      if (o.pose) S.cornet(c, sx, o.sol, o.parfum);
      else { S.ombre(c, sx, o.sol, o.tombe ? 3 + Math.max(0, o.y) / 30 : 4); S.glaceTombe(c, sx, tombeY, o.parfum); }
    } else if (o.t === 'ballon') {
      const cy = this.hautBallon(o, P);
      S.ombre(c, sx, o.sol, 6 - (o.sol - cy) / 8);
      S.ballonPlage(c, sx, cy, 7, P.t);
    } else if (o.t === 'ballonVol') S.ballon(c, sx, o.sol - 20 + Math.sin(P.t * 2 + o.x) * 1.5, 6, o.couleur);
  },

  /* Signale un piège qui approche : petit cercle rouge discret + ⚠ juste avant.
     dist = distance entre le joueur et le piège (rien si loin ou déjà passé) */
  danger(c, x, y, taille, t, dist) {
    if (dist < -4 || dist > 150) return;
    const force = dist > 110 ? (150 - dist) / 40 : 1;          /* apparaît en douceur */
    const r = taille * 0.7 + 3;
    c.strokeStyle = `rgba(255,50,70,${(0.55 * force).toFixed(2)})`; c.lineWidth = 1;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
    if (dist > 90) return;
    const py = Math.round(y - r - 7), px = Math.round(x);
    c.fillStyle = 'rgba(255,42,61,0.85)';
    c.beginPath(); c.moveTo(px, py - 3); c.lineTo(px + 4, py + 3); c.lineTo(px - 4, py + 3); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.fillRect(px, py - 1, 1, 2); c.fillRect(px, py + 2, 1, 1);
  },

  dessinerPartie(c) {
    const P = this.partie, p = P.p, W = this.W, H = this.H, SOL = PB.CONFIG.SOL;
    if (P.sous) return this.dessinerSous(c);
    const camX = Math.round(Math.min(p.x, P.niv.fin + 20) - W * 0.28);
    const prog = Math.min(1, p.x / P.niv.fin);
    c.save();
    if (P.secousse > 0) c.translate(Math.round((Math.random() - 0.5) * 3), Math.round((Math.random() - 0.5) * 3));
    PB.decors.niveau(c, camX, W, H, P.t, P.niv, prog);
    for (const e of P.enigmes) if (Math.abs(e.x - camX - W / 2) < W) PB.decors.porteEnigme(c, e.x - camX, SOL, e.fait, P.t);
    for (const k of P.trous) if (k.x - camX < W + 10 && k.x + k.w - camX > -10) {
      PB.decors.trou(c, k.x - camX, k.w, H, P.t);
      this.danger(c, k.x - camX + k.w / 2, SOL - 3, 12, P.t, k.x + k.w / 2 - p.x);
    }
    for (const d of P.portes) if (Math.abs(d.x - camX - W / 2) < W) PB.decors.porteSous(c, d.x - camX, SOL, d.fait, P.t);
    for (const e of P.eaux) if (e.x - camX < W + 10 && e.x + e.w - camX > -10) PB.decors.eauFond(c, e.x - camX, e.w, H, P.t);
    for (const pl of P.plateformes) if (pl.x - camX < W + 10 && pl.x + pl.w - camX > -10) PB.decors.plateforme(c, pl, camX, P.t);
    for (const k of P.trampos) { k.t += 1 / 60; if (k.x - camX < W + 10 && k.x + k.w - camX > -10) PB.decors.trampoline(c, k.x - camX, k.w, k.t, P.etape); }
    for (const d of P.doudous) if (!d.pris && d.x - camX > -10 && d.x - camX < W + 10) PB.sprites.doudou(c, d.x - camX, SOL - d.h, false, P.t);
    for (const o of P.metiers) if (!o.pris && Math.abs(o.x - camX - W / 2) < W) PB.sprites.objetMetier(c, o.x - camX, SOL - o.h, o.m, P.t);
    const D = P.doreObj;
    if (!D.pris) PB.sprites.doudou(c, D.x - camX, SOL - D.h, true, P.t);
    for (const K of P.cartes) if (!K.pris && Math.abs(K.x - camX - W / 2) < W) PB.sprites.persoCache(c, K.id, Math.round(K.x - camX), SOL - K.h, P.t, K.deja);
    for (const b of P.bonus) if (!b.pris && Math.abs(b.x - camX - W / 2) < W) PB.sprites.bonus(c, b.x - camX, SOL - b.h, b.type, P.t);
    for (const o of P.obstacles) {
      const sx = o.x - camX;
      if (sx < -20 || sx > W + 20 || o.eclate) continue;
      /* petit cercle rouge + ⚠ quand le piège approche */
      const bd = o.t === 'barre' ? { x: o.x - 6, y: o.sol - 40, w: 12, h: 24 } : (this.boite(o, P) || { x: o.x - 4, y: o.sol - 12, w: 8, h: 12 });
      this.danger(c, bd.x - camX + bd.w / 2, bd.y + bd.h / 2, Math.max(bd.w, bd.h), P.t, o.x - p.x);
      this.dessinerPiege(c, o, sx, P);
    }
    /* joueur (clignote quand il est invincible) */
    if (!(p.inv > 0 && Math.floor(P.t * 14) % 2)) {
      const etat = p.grimpe ? 'grimpe' : !p.auSol ? 'saut' : (p.baisse ? 'baisse' : (P.fin === 'gagne' && p.x >= P.niv.fin + 50 ? 'debout' : 'cours'));
      PB.sprites.chapeau = P.chapeau; PB.sprites.plongeur = P.plongee;
      PB.sprites.joueur(c, P.id, Math.round(p.x - camX), Math.round(p.y), Math.floor(P.t * 10) % 4, etat, P.tenue);
      PB.sprites.chapeau = null; PB.sprites.plongeur = false;
    }
    for (const e of P.eaux) if (e.x - camX < W + 10 && e.x + e.w - camX > -10) PB.decors.eauDevant(c, e.x - camX, e.w, H, P.t);
    /* le lapin qui suit le joueur tant qu'il a des carottes */
    if (P.arme && P.arme.type === 'carotte' && P.arme.n > 0) {
      const saut = Math.abs(Math.sin(P.t * 9)) * 5;
      PB.sprites.lapin(c, Math.round(p.x - camX - 16), Math.round(p.y - saut), P.t);
    }
    for (const q of P.tirs) PB.sprites.projectile(c, Math.round(q.x - camX), Math.round(q.y), q.a, q.age);
    for (const q of P.particules) PB.decors.R.call({ c }, q.x - camX, q.y, 2, 2, q.col);
    PB.decors.c = c;
    for (const q of P.textes) PB.decors.texte(q.txt, q.x - camX, q.y, 6, q.col);
    c.restore();
    /* lumière de fin d'après-midi */
    c.fillStyle = `rgba(255,140,60,${(prog * 0.12).toFixed(3)})`; c.fillRect(0, 0, W, H);
    if (prog > 0.6) { c.fillStyle = `rgba(90,40,140,${((prog - 0.6) * 0.25).toFixed(3)})`; c.fillRect(0, 0, W, H); }
  },

  /* ---------------- BOUCLE ---------------- */
  maj(dt) {
    if (this.etat === 'intro') this.majIntro(dt);
    else if (this.etat === 'route') this.majRoute(dt);
    else if (this.etat === 'jeu' || (this.etat === 'fin' && this.partie)) this.majPartie(dt);
  },
  dessiner() {
    const c = this.ctx;
    c.imageSmoothingEnabled = false;
    if (this.etat === 'intro') this.dessinerIntro(c);
    else if (this.etat === 'route') this.dessinerRoute(c);
    else if ((this.etat === 'jeu' || this.etat === 'pause' || this.etat === 'fin' || this.etat === 'enigme') && this.partie) this.dessinerPartie(c);
    else {
      /* menu : la rue de Lille qui défile doucement */
      PB.decors.rue(c, this.W, this.H, this.t * 20, false);
      const f = Math.floor(this.t * 8) % 4;
      PB.sprites.duo(c, Math.round(this.W * 0.5), 150, f, 'cours', PB.storage.d.tenue);
    }
  }
};

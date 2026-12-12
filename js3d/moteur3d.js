/* =========================================================
   MOTEUR 3D : un niveau de la partie 2
   ---------------------------------------------------------
   Les règles sont LES MÊMES que dans le jeu classique :
   on court tout seul, on touche l'écran pour sauter, ⬇ pour
   se baisser, on ramasse les doudous, on évite les pièges,
   et on bat le boss à la fin.
   La différence : tout est en relief, avec de la profondeur.

   Mesures : 1 unité = 20 pixels du jeu classique
   (vitesse 100 px/s → 5 u/s, gravité 900 → 45, saut 335 → 16,75).
   ========================================================= */
import * as T from './three.min.js?v=35';
import * as M from './modeles3d.js?v=35';
import { ecran, lumieres, confettis, hasard } from './ecran3d.js?v=35';
import { NIVEAUX } from './niveaux3d.js?v=35';
import { MINIJEUX } from './minijeux3d.js?v=35';

const GRAVITE = 45;

/* opt.depart = repartir d'un drapeau, opt.garde = ce qu'on avait déjà gagné */
export function jouerNiveau(PB, id, retour, opt) {
  opt = opt || {};
  const D = NIVEAUX[id];
  const S = PB.storage.d, C = PB.CONFIG;
  const diff = C.DIFFICULTES[S.difficulte] || C.DIFFICULTES.normal;
  const facteur = diff.vitesse / 100;                 /* 0,82 · 1 · 1,22 */
  const E = ecran();
  const scene = new T.Scene();
  lumieres(scene, D.ciel, D.brume, 34);
  const cam = new T.PerspectiveCamera(42, 1, 0.1, 120);
  E.surTaille = () => E.taille(J && J.mode === 'mini' && mini ? mini.jeu.cam : cam);
  window.addEventListener('resize', E.surTaille);
  E.taille(cam);
  const fx = confettis(scene);
  const rnd = hasard(7);
  const A = (n) => { try { PB.audio.jouer(n); } catch (e) { /* son coupé */ } };

  /* ---------------- le joueur ---------------- */
  const { modele, id: pid } = M.joueur(PB);
  const P = C.PERSOS[pid] || C.PERSOS.papa;
  const H = modele.userData.H, demi = (pid === 'duo' ? 0.6 : modele.userData.enfant ? 0.4 : 0.5) / 2;
  modele.rotation.y = Math.PI / 2 - 0.45;
  scene.add(modele);
  const ombreJ = M.ombre(0.45); scene.add(ombreJ);
  const coeursMax = diff.coeurs + (P.coeursBonus || 0);

  /* ---------------- le sol (avec des trous) ---------------- */
  const els = D.elements();
  const trous = els.filter(e => e.t === 'trou').sort((a, b) => a.x - b.x);
  const fin = D.arene + 22;
  const texSol = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const x = c.getContext('2d');
    x.fillStyle = D.sol1; x.fillRect(0, 0, 64, 64);
    x.fillStyle = D.sol2; x.fillRect(0, 0, 32, 32); x.fillRect(32, 32, 32, 32);
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.NearestFilter;
    t.colorSpace = T.SRGBColorSpace;
    return t;
  })();
  const segments = [];
  let debut = -14;
  trous.forEach(h => { segments.push([debut, h.x]); debut = h.x + h.l; });
  segments.push([debut, fin]);
  segments.forEach(([a, b]) => {
    const l = b - a, t = texSol.clone(); t.repeat.set(l / 2, 8); t.needsUpdate = true;
    const m = new T.Mesh(new T.BoxGeometry(l, 1, 16), [M.mat(D.solBord), M.mat(D.solBord), new T.MeshToonMaterial({ map: t, gradientMap: M.mat('#fff').gradientMap }), M.mat(D.solBord), M.mat(D.solBord), M.mat(D.solBord)]);
    m.position.set(a + l / 2, -0.5, -5);
    scene.add(m);
  });
  /* piscines à balles dans les trous */
  const geoB = new T.SphereGeometry(0.22, 8, 6);
  const matB = new T.MeshToonMaterial({ gradientMap: M.mat('#fff').gradientMap });
  trous.forEach(h => {
    const n = Math.floor(h.l * 30);
    const im = new T.InstancedMesh(geoB, matB, n);
    const o = new T.Object3D(), col = new T.Color();
    const cols = ['#ff5fa2', '#ffd23f', '#5aa9ff', '#7bd389', '#ff7a1a'];
    for (let i = 0; i < n; i++) {
      o.position.set(h.x + 0.2 + rnd() * (h.l - 0.4), -1.3 + rnd() * 0.3, -4 + rnd() * 6);
      o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, col.set(cols[i % 5]));
    }
    scene.add(im);
    scene.add(M.piece(M.G.boite, '#2f6fd8', h.l, 1, 16, h.x + h.l / 2, -2, -5));
  });
  const surSol = (x) => !trous.some(h => x - demi * 0.6 > h.x && x + demi * 0.6 < h.x + h.l);

  /* ---------------- décor ---------------- */
  D.decor(scene, rnd);
  const flottants = [];
  scene.traverse(o => { if (o.userData.flotte !== undefined) flottants.push(o); });

  /* ---------------- les éléments du niveau ---------------- */
  const objets = [], blocs = [], trampos = [], zones = [], minis = [], drapeaux = [];
  let mini = null, J = null;
  let bouton = null, porte = null;
  els.forEach(e => {
    let m = null;
    const o = Object.assign({ pris: false, actif: true }, e);
    switch (e.t) {
      case 'doudou': case 'dore': m = M.doudou(e.t === 'dore'); m.scale.setScalar(0.9); break;
      case 'coeur': m = M.coeur(); break;
      case 'arme': m = M.ballonRaye(0.35, '#ff5fa2', '#ffffff'); m.children[0].position.y = 0.4; break;
      case 'plot': m = M.plot(); o.l = 0.55; o.h = 0.8; break;
      case 'ballon': m = M.ballonRaye(0.45, '#ffd23f', '#5aa9ff'); m.children[0].position.y = 0.45; o.l = 0.8; o.h = 0.85; o.vx = 0; break;
      case 'camion': m = M.camionJouet(e.col); m.scale.setScalar(0.8); o.l = 1.15; o.h = 0.85; o.vx = 0; break;
      case 'avion': m = M.avionPapier(); o.l = 1.0; o.h = 0.3; o.vx = 0; o.y0 = e.y; break;
      case 'peluche': m = M.peluche(); o.l = 0.7; o.h = 0.9; o.y = 7; o.tombe = false; o.pose = false; break;
      case 'bloc': m = M.blocJouet(e.l, e.col, e.lettres); blocs.push(o); break;
      case 'trampo': m = M.trampoline(); trampos.push(o); break;
      case 'bouton':
        m = M.blocBouton(); o.y = 2.75; bouton = o;
        porte = { x: e.porte, ouverte: false, m: M.porteGarage('#e8232b'), h: 0 };
        porte.m.position.set(e.porte + 0.2, 0, 0); scene.add(porte.m);
        break;
      case 'zone': {
        const mai = M.maison(e.l, 3.6 + rnd(), e.col, e.toit, e.nom.replace(/^\S+\s/, ''));
        mai.position.set(e.x + e.l / 2, 0, -7.5); scene.add(mai);
        zones.push(o); return;
      }
      case 'mini': m = M.archeMini(e.emoji); minis.push(o); break;
      case 'drapeau': m = M.drapeau(); drapeaux.push(o); break;
      case 'trou': return;
    }
    if (!m) return;
    m.position.set(e.x, e.t === 'bloc' ? e.y : (o.y || 0), 0);
    if (['plot', 'ballon', 'camion', 'peluche'].includes(e.t)) { o.ombre = M.ombre(o.l * 0.6); o.ombre.position.set(e.x, 0.02, 0); scene.add(o.ombre); }
    if (e.t === 'avion') m.rotation.y = Math.PI;
    o.m = m; scene.add(m);
    objets.push(o);
  });
  const nbDoudous = objets.filter(o => o.t === 'doudou' || o.t === 'dore').length;

  /* ---------------- le boss ---------------- */
  const chef = M.chefBougon();
  const BX = D.arene + 9.5;
  chef.position.set(BX, 14, -0.5);
  chef.rotation.y = -Math.PI / 2 + 0.55;
  chef.visible = false;
  scene.add(chef);
  const ombreB = M.ombre(1.5); ombreB.position.set(BX, 0.02, -0.5); ombreB.visible = false; scene.add(ombreB);
  const B = { etat: 'attend', t: 0, pv: 3, phase: 1, tirs: 0, prochain: 0, projectiles: [], cloche: null, gateau: null };

  /* ---------------- état de la partie ---------------- */
  J = {
    x: 0, y: 0, vy: 0, auSol: true, sauts: 0, coyote: 0, buffer: 0, coupe: false, baisse: false, inv: 0,
    coeurs: coeursMax, doudous: 0, dore: false, pts: 0, munitions: 0, arme: '⚽', t: 0, fin: null, finT: 0,
    mode: 'course', bloque: 0, zone: -1, tirs: [], cp: 0, medailles: {}, bonus: 0
  };
  /* repartir d'un drapeau : on garde les doudous et les médailles déjà gagnés */
  if (opt.depart) {
    const g = opt.garde || {};
    J.x = J.cp = opt.depart; J.doudous = g.doudous || 0; J.dore = !!g.dore; J.pts = g.pts || 0; J.bonus = g.bonus || 0; J.medailles = Object.assign({}, g.medailles);
    objets.forEach(o => {
      if (o.x > opt.depart) return;
      if (['doudou', 'dore', 'coeur', 'arme', 'plot', 'ballon', 'camion', 'avion', 'peluche'].includes(o.t)) { o.actif = false; scene.remove(o.m); if (o.ombre) scene.remove(o.ombre); }
      if (o.t === 'mini') o.fait = true;
      if (o.t === 'drapeau') { o.pris = true; o.m.userData.tissu.position.y = 2.3; }
    });
    if (porte && porte.x < opt.depart) { porte.ouverte = true; porte.h = 3.2; porte.m.userData.volet.position.y = 3.2; bouton.fait = true; }
    J.zone = zones.filter(z => z.x <= opt.depart).length - 1;
  }
  const entree = { saut: false, tenu: false, bas: false };

  /* ---------------- l'interface ---------------- */
  const hud = E.el('div', 'hud3', '<span class="c"></span><span class="d"></span><div class="barre"><i></i></div><span class="s"></span><button class="pause">❚❚</button>');
  const hC = hud.querySelector('.c'), hD = hud.querySelector('.d'), hB = hud.querySelector('i'), hS = hud.querySelector('.s');
  const btnBas = E.el('button', 'rond g', '⬇');
  const btnLance = E.el('button', 'rond d cache', '<span class="ico"></span><b></b>');
  let vieBoss = null;
  const majHud = () => {
    hC.textContent = '❤️'.repeat(Math.max(0, J.coeurs)) + '🤍'.repeat(Math.max(0, coeursMax - J.coeurs));
    hD.textContent = '🧸 ' + (J.doudous + J.bonus) + (J.dore ? ' ⭐' : '');
    hS.textContent = J.pts;
    hB.style.width = Math.min(100, J.x / D.arene * 100) + '%';
    btnLance.classList.toggle('cache', J.munitions <= 0 || J.mode === 'mini');
    btnLance.querySelector('.ico').textContent = J.arme;
    btnLance.querySelector('b').textContent = J.munitions;
    if (vieBoss) vieBoss.textContent = '👨‍🍳 Le Grand Chef Bougon ' + '💛'.repeat(B.pv) + '🖤'.repeat(3 - B.pv);
  };

  /* ---------------- commandes ---------------- */
  let enPause = false, fini = false;
  const appui = (ev) => {
    if (enPause || fini) return;
    if (ev.target.closest && ev.target.closest('button, .voile')) return;
    if (J.mode === 'mini') { if (mini && mini.actif) mini.jeu.tap(ev.clientX, ev.clientY); return; }
    entree.saut = true; entree.tenu = true;
  };
  const lache = () => { entree.tenu = false; };
  E.div.addEventListener('pointerdown', appui);
  window.addEventListener('pointerup', lache);
  btnBas.addEventListener('pointerdown', (ev) => { ev.preventDefault(); entree.bas = true; });
  btnBas.addEventListener('pointerup', () => { entree.bas = false; });
  btnBas.addEventListener('pointerleave', () => { entree.bas = false; });
  btnLance.addEventListener('pointerdown', (ev) => { ev.preventDefault(); lancer(); });
  hud.querySelector('.pause').onclick = () => pause();
  const clavier = (ev) => {
    if (ev.repeat && ev.type === 'keydown' && ev.code !== 'ArrowDown') return;
    const bas = ev.type === 'keydown';
    if (J.mode === 'mini') { if (bas && ev.code === 'Space' && mini && mini.actif) mini.jeu.tap(innerWidth / 2, innerHeight / 2); return; }
    if (ev.code === 'Space' || ev.code === 'ArrowUp') { if (bas && !enPause) { entree.saut = true; entree.tenu = true; } else if (!bas) entree.tenu = false; ev.preventDefault(); }
    else if (ev.code === 'ArrowDown') { entree.bas = bas; ev.preventDefault(); }
    else if (bas && (ev.code === 'KeyX' || ev.code === 'Enter')) lancer();
    else if (bas && (ev.code === 'KeyP' || ev.code === 'Escape')) enPause ? reprendre() : pause();
  };
  window.addEventListener('keydown', clavier);
  window.addEventListener('keyup', clavier);

  /* ---------------- actions ---------------- */
  function aie() {
    if (J.inv > 0 || J.fin) return;
    J.coeurs--; J.inv = 1.6; A('aie');
    fx.lancer(J.x, J.y + H * 0.6, 0, 8, 3);
    if (J.coeurs <= 0) terminer('perdu');
  }
  function lancer() {
    if (J.munitions <= 0 || J.fin || enPause) return;
    J.munitions--; A('lancer');
    const m = J.arme === '🍰' ? M.gateau() : M.ballonRaye(0.22, '#ff5fa2', '#ffffff');
    m.position.set(J.x + 0.4, J.y + H * 0.7, 0.2);
    scene.add(m);
    const tir = { m, v: new T.Vector3(12, 3, 0), vie: 2 };
    if (B.etat === 'etourdi') {           /* vise tout seul la toque du chef (c'est un jeu pour les petits !) */
      const cible = new T.Vector3(); B.cibleMonde(cible);
      const dur = 0.75, d = cible.clone().sub(m.position);
      tir.v.set(d.x / dur, (d.y + 0.5 * 20 * dur * dur) / dur, d.z / dur); tir.g = 20; tir.boss = true;
    }
    J.tirs.push(tir);
    majHud();
  }
  function terminer(res) {
    if (J.fin) return;
    J.fin = res; J.finT = 0;
    if (res === 'perdu') { A('defaite'); PB.musique.stop(); }
  }

  /* ---------------- pause / fin ---------------- */
  let voile = null;
  function pause() {
    if (enPause || fini || voile) return;
    enPause = true; PB.musique.stop();
    voile = E.el('div', 'voile', `<div class="panneau"><h2>Pause</h2>
      <button class="gros r">▶ Reprendre</button>
      <div class="ligne"><button class="re">↻ Recommencer</button><button class="q">✨ Univers 3D</button></div></div>`);
    voile.querySelector('.r').onclick = reprendre;
    voile.querySelector('.re').onclick = () => { quitter(); jouerNiveau(PB, id, retour); };
    voile.querySelector('.q').onclick = () => { quitter(); retour(); };
  }
  function reprendre() {
    if (!enPause) return;
    enPause = false; voile.remove(); voile = null; entree.saut = false;
    PB.musique.jouer(D.musique);
  }
  function ecranFin() {
    fini = true;
    const gagne = J.fin === 'gagne';
    let etoiles = 0, nouveau = false;
    if (gagne) {
      J.pts += 500 + J.coeurs * 50;
      etoiles = 1 + (J.doudous >= nbDoudous * 0.6 ? 1 : 0) + (J.dore ? 1 : 0);
      nouveau = PB.storage.enregistrer('3d_' + id, J.pts, etoiles);
      S.medailles3d = S.medailles3d || {}; S.medailles3d[id] = true;
      S.tirelire = (S.tirelire || 0) + J.doudous + J.bonus;
      PB.storage.sauver();
    }
    voile = E.el('div', 'voile', `<div class="panneau fin3">
      <h2>${gagne ? 'Bravo !' : 'Oh non…'}</h2>
      <p class="sous">${gagne ? D.nom + ' en 3D terminé !' : 'Plus de cœurs… on réessaie ?'}</p>
      ${gagne ? `<div id="fin-etoiles">${[1, 2, 3].map(i => `<span class="${i <= etoiles ? 'on' : ''}">★</span>`).join('')}</div>
      <div class="medaille">🏅</div><p class="sous">Médaille du Grand Chef Bougon !</p>` : ''}
      ${nouveau ? '<p class="record">🏆 Nouveau record !</p>' : ''}
      <table><tr><td>Score</td><td>${J.pts}</td></tr><tr><td>Doudous</td><td>${J.doudous} / ${nbDoudous}</td></tr>
      <tr><td>Doudou doré</td><td>${J.dore ? 'trouvé ⭐' : 'pas trouvé'}</td></tr>
      <tr><td>Mini-jeux</td><td>+${J.bonus} 🧸 ${minis.map(o => ({ or: '🥇', argent: '🥈', bronze: '🥉' }[J.medailles[o.jeu]] || '➖')).join(' ')}</td></tr>
      ${gagne ? `<tr><td>Tirelire</td><td>+${J.doudous + J.bonus} 🧸 → ${S.tirelire} 🐷</td></tr>` : ''}</table>
      ${!gagne && J.cp ? '<button class="gros cp">🚩 Repartir du drapeau</button>' : ''}
      <div class="ligne"><button class="${gagne || !J.cp ? 'gros ' : ''}re">↻ ${gagne ? 'Rejouer' : 'Tout recommencer'}</button><button class="q">✨ Univers 3D</button></div></div>`);
    voile.querySelector('.re').onclick = () => { quitter(); jouerNiveau(PB, id, retour); };
    voile.querySelector('.q').onclick = () => { quitter(); retour(); };
    const cp = voile.querySelector('.cp');
    if (cp) cp.onclick = () => { quitter(); jouerNiveau(PB, id, retour, { depart: J.cp, garde: { doudous: J.doudous, bonus: J.bonus, dore: J.dore, pts: J.pts, medailles: J.medailles } }); };
  }

  /* ---------------- les mini-jeux ---------------- */
  let compteur = null;
  function lancerMini(o) {
    o.fait = true;
    J.mode = 'mini'; entree.bas = false;
    const def = MINIJEUX[o.jeu];
    btnBas.classList.add('cache');
    E.sansBulle();
    A('ouvrir');
    mini = { o, def, actif: false, jeu: def.creer({ PB, E, A, facteur, facile: S.difficulte === 'facile', joueur: () => M.joueur(PB).modele }) };
    E.taille(mini.jeu.cam);
    voile = E.el('div', 'voile', `<div class="panneau"><h2>${def.titre}</h2><p class="sous">${def.aide}</p>
      <p class="sous">🥇 🥈 🥉 + doudous à gagner !</p><button class="gros go">C'est parti ! ▶</button></div>`);
    voile.querySelector('.go').onclick = () => {
      voile.remove(); voile = null; mini.actif = true; A('clic');
      compteur = E.el('div', 'vieBoss');
    };
  }
  function majMini(dt) {
    const jeu = mini.jeu;
    if (mini.actif && !jeu.fini) { jeu.maj(dt); if (compteur) compteur.textContent = jeu.compteur(); }
    if (jeu.fini && mini.actif) {
      mini.actif = false; mini.t = 0;
      const med = jeu.medaille, bonus = { or: 5, argent: 3, bronze: 1 }[med];
      J.medailles[mini.o.jeu] = med;
      J.bonus += bonus; J.pts += bonus * 20;
      A(med === 'or' ? 'medaille' : 'bon');
      E.bandeau(`${{ or: '🥇 Médaille d\'or !', argent: '🥈 Médaille d\'argent !', bronze: '🥉 Médaille de bronze !' }[med]}<br><small>+${bonus} 🧸</small>`, 2.2);
      if (compteur) { compteur.remove(); compteur = null; }
    }
    if (jeu.fini) {
      jeu.maj(dt);                                   /* l'animation continue un peu */
      mini.t += dt;
      if (mini.t > 2.4) {
        J.mode = 'course'; btnBas.classList.remove('cache');
        E.taille(cam);
        jeu.scene.traverse(x => { if (x.geometry && !Object.values(M.G).includes(x.geometry)) x.geometry.dispose(); });
        mini = null; majHud();
      }
    }
  }
  let tourne = true;
  function quitter() {
    tourne = false;
    PB.musique.stop();
    window.removeEventListener('pointerup', lache);
    window.removeEventListener('keydown', clavier);
    window.removeEventListener('keyup', clavier);
    E.fermer();
    scene.traverse(o => { if (o.geometry && !Object.values(M.G).includes(o.geometry)) o.geometry.dispose(); });
  }

  /* ---------------- le boss : comportement ---------------- */
  const tmpV = new T.Vector3();
  B.cibleMonde = (v) => chef.userData.cible.getWorldPosition(v);
  function bossDire(texte) { E.bulle('👨‍🍳 Le Grand Chef Bougon', texte, false); clearTimeout(B.tb); B.tb = setTimeout(() => E.sansBulle(), 2600); }
  function bossMaj(dt) {
    const U = chef.userData;
    B.t += dt;
    const nbTirs = S.difficulte === 'facile' ? 3 : S.difficulte === 'difficile' ? 5 : 4;
    U.bras[0].rotation.z = Math.sin(J.t * 3) * 0.15;
    if (B.etat === 'arrive') {
      chef.position.y = Math.max(0, 14 - B.t * 16);
      if (chef.position.y === 0 && !B.pose) { B.pose = true; A('crac'); fx.lancer(BX, 0.5, 0, 20, 6); bossDire('Qui a mis le bazar dans MA cuisine ?!'); }
      if (B.t > 3.2) { B.etat = 'attaque'; B.t = 0; B.tirs = 0; B.prochain = 0.6; vieBoss = E.el('div', 'vieBoss'); majHud(); conseil(); }
    } else if (B.etat === 'attaque') {
      U.bras[1].rotation.z = -0.3 - Math.max(0, Math.sin(B.t * 6)) * 0.8;
      B.prochain -= dt;
      if (B.prochain <= 0 && B.tirs < nbTirs) {
        B.tirs++;
        let sorte = B.phase === 1 ? 'tomate' : B.phase === 2 ? 'assiette' : (B.tirs % 2 ? 'tomate' : 'assiette');
        const m = sorte === 'tomate' ? M.tomate() : M.assiette();
        const y = sorte === 'tomate' ? 0 : H * 0.74;
        m.position.set(BX - 1.6, sorte === 'tomate' ? 0 : y, 0);
        scene.add(m);
        const v = (sorte === 'tomate' ? 4.6 : 5.2) * (0.85 + facteur * 0.15) * (B.phase === 3 ? 1.1 : 1);
        B.projectiles.push({ m, sorte, vx: -v, y, l: sorte === 'tomate' ? 0.7 : 0.8, h: sorte === 'tomate' ? 0.72 : 0.16 });
        A(sorte === 'tomate' ? 'pouf' : 'lancer');
        B.prochain = (B.phase === 3 ? 1.35 : 1.7) / (0.85 + facteur * 0.15);
      }
      if (B.tirs >= nbTirs && B.projectiles.length === 0) {
        B.etat = 'etourdi'; B.t = 0;
        U.etoiles.visible = true; A('tic');
        if (B.pv > 1) {
          U.cible.visible = true; J.arme = '🍰'; J.munitions = 3;
          bossDire('Ouf… je suis tout étourdi…');
          E.bandeau('🎯 Lance le gâteau sur sa toque !', 3, true);
        } else {
          B.cloche = M.cloche(); B.cloche.position.set(J.x, H + 1.55, 0); scene.add(B.cloche);
          bossDire('Ouf… pourvu que personne ne sonne la cloche…');
          E.bandeau('🔔 Saute pour sonner la cloche !', 3, true);
        }
        majHud();
      }
    } else if (B.etat === 'etourdi') {
      U.etoiles.rotation.y += dt * 4;
      U.corps.rotation.z = Math.sin(B.t * 3) * 0.12;
      U.cible.scale.setScalar(1 + Math.sin(B.t * 8) * 0.12);
      if (B.cloche) B.cloche.rotation.z = Math.sin(B.t * 4) * 0.15;
      if (B.t > (S.difficulte === 'facile' ? 9 : 7)) {          /* raté : on recommence la vague */
        U.etoiles.visible = false; U.cible.visible = false; U.corps.rotation.z = 0;
        J.munitions = 0;
        if (B.cloche) { scene.remove(B.cloche); B.cloche = null; }
        B.etat = 'attaque'; B.t = 0; B.tirs = 0; B.prochain = 1;
        bossDire('Ha ha ! Raté ! Encore une fois !'); majHud();
      }
    } else if (B.etat === 'touche') {
      U.corps.rotation.z = Math.sin(B.t * 30) * 0.15 * Math.max(0, 1 - B.t);
      if (B.t > 2) { U.corps.rotation.z = 0; B.etat = 'attaque'; B.t = 0; B.tirs = 0; B.prochain = 1; conseil(); }
    } else if (B.etat === 'gateau') {
      B.gateau.position.y = Math.max(5.2, B.gateau.position.y - dt * 14);
      if (B.gateau.position.y === 5.2 && !B.gTombe) {
        B.gTombe = true; A('pouf'); fx.lancer(BX, 5, 0, 30, 7);
        chef.scale.y = 0.8;
      }
      if (B.t > 1.2) { B.etat = 'battu'; B.t = 0; vaincu(); }
    } else if (B.etat === 'battu') {
      U.corps.rotation.z = 0;
      chef.scale.y = 0.8 + Math.min(0.2, B.t * 0.4);
      chef.rotation.y += dt * (B.t < 1.5 ? 6 : 0);
      if (B.t > 1.5) chef.rotation.y = -Math.PI / 2 + 0.55;
    }
    /* projectiles du chef */
    for (let i = B.projectiles.length - 1; i >= 0; i--) {
      const p = B.projectiles[i];
      p.m.position.x += p.vx * dt;
      if (p.sorte === 'tomate') p.m.children[0].rotation.z += dt * 6; else p.m.rotation.y += dt * 14;
      const hj = J.baisse ? H * 0.55 : H;
      if (Math.abs(p.m.position.x - J.x) < (p.l / 2 + demi) && J.y < p.y + p.h && J.y + hj > p.y) {
        aie(); scene.remove(p.m); B.projectiles.splice(i, 1); continue;
      }
      if (p.m.position.x < J.x - 3) {
        if (!p.ok) { p.ok = true; J.pts += 10; }
        if (p.m.position.x < J.x - 8) { scene.remove(p.m); B.projectiles.splice(i, 1); }
      }
    }
  }
  function conseil() {
    if (B.phase === 1) E.bandeau('🍅 Saute par-dessus les tomates !', 2.6, true);
    else if (B.phase === 2) E.bandeau('🍽️ Baisse-toi (⬇) sous les assiettes !', 2.8, true);
    else E.bandeau('🍅🍽️ Saute ou baisse-toi !', 2.6, true);
  }
  function bossTouche() {
    const U = chef.userData;
    B.pv--; U.cible.visible = false; U.etoiles.visible = false; J.munitions = 0;
    A('crac'); fx.lancer(BX, 5.2, 0, 24, 6);
    J.pts += 100;
    if (B.pv > 0) { B.phase++; B.etat = 'touche'; B.t = 0; bossDire(B.pv === 2 ? 'Aïe ma toque ! Grrr… les assiettes !' : 'Re-aïe ! Je vais tout lancer !'); }
    majHud();
  }
  function sonnerCloche() {
    A('carte'); A('ouvrir');
    B.cloche.userData.sonne = true;
    setTimeout(() => { if (B.cloche) { scene.remove(B.cloche); B.cloche = null; } }, 600);
    B.pv = 0; chef.userData.etoiles.visible = false; majHud();
    B.gateau = M.gateauGeant(); B.gateau.position.set(BX, 16, -0.5); scene.add(B.gateau);
    B.etat = 'gateau'; B.t = 0; B.gTombe = false;
    bossDire('Oh ! Le dessert est servi ?!');
  }
  function vaincu() {
    J.pts += 0;
    A('victoire'); PB.musique.stop();
    fx.lancer(BX, 4, 0, 40, 8);
    setTimeout(() => bossDire('Bon… c\'était délicieux quand même ! Vous avez gagné !'), 400);
    if (vieBoss) { vieBoss.remove(); vieBoss = null; }
    terminer('gagne');
  }

  /* ---------------- une image du jeu ---------------- */
  function maj(dt) {
    J.t += dt;
    if (J.mode === 'mini') { if (mini) majMini(dt); majHud(); return; }
    fx.maj(dt);
    flottants.forEach(o => { o.position.y += Math.sin(J.t * 1.5 + o.userData.flotte) * dt * 0.3; });
    if (J.fin) {
      J.finT += dt;
      if (J.fin === 'gagne' && J.finT > 1 && Math.floor(J.finT * 2) !== Math.floor((J.finT - dt) * 2)) fx.lancer(J.x + 4, 6, 0, 10, 5);
      if (J.finT > (J.fin === 'gagne' ? 4.2 : 1.4) && !fini) ecranFin();
    }
    const vit = 5 * facteur * (P.vitesse || 1);
    J.inv = Math.max(0, J.inv - dt);

    /* avancer (sauf dans l'arène du boss ou devant la porte fermée) */
    if (J.mode === 'course' && !J.fin) {
      let nx = J.x + vit * dt;
      if (porte && !porte.ouverte && nx + demi > porte.x) {
        nx = porte.x - demi;
        J.bloque += dt;
        if (J.bloque > 0.4 && !porte.aide) { porte.aide = true; E.bandeau('⬆️ Saute pour taper le bloc « ! »', 3, true); }
      }
      J.x = nx;
      const mj = minis.find(o => !o.fait && J.x >= o.x);
      if (mj && J.auSol) { J.x = mj.x; lancerMini(mj); return; }
      if (mj) J.x = Math.min(J.x, mj.x);
      drapeaux.forEach(o => {
        if (o.pris || J.x < o.x) return;
        o.pris = true; J.cp = o.x; A('medaille');
        E.bandeau('🚩 Drapeau ! Si tu perds, tu repartiras d\'ici', 2, true);
      });
      if (J.x >= D.arene) {
        J.x = D.arene; J.mode = 'boss';
        B.etat = 'arrive'; B.t = 0; chef.visible = true; ombreB.visible = true;
        E.bandeau('👨‍🍳 Le Grand Chef Bougon !', 2.6);
        A('klaxon');
      }
    }

    /* saut */
    if (entree.saut) { J.buffer = 0.14; entree.saut = false; }
    J.buffer = Math.max(0, J.buffer - dt);
    if (J.buffer > 0 && !J.fin) {
      if (J.auSol || J.coyote > 0) {
        J.vy = P.saut / 20; J.auSol = false; J.sauts = 1; J.buffer = 0; J.coupe = false; J.coyote = 0; A('saut');
      } else if (P.doubleSaut && J.sauts === 1) {
        J.vy = P.saut / 20 * 0.88; J.sauts = 2; J.buffer = 0; J.coupe = false; A('saut');
        fx.lancer(J.x, J.y, 0, 6, 2);
      }
    }
    if (!entree.tenu && J.vy > 4 && !J.coupe && !J.trampo) { J.vy *= 0.6; J.coupe = true; }   /* petit saut si on lâche vite */
    const avantY = J.y;
    J.vy -= GRAVITE * dt;
    J.y += J.vy * dt;
    J.auSol = false;
    /* plateformes (on peut passer dessous et monter dessus par en bas) */
    blocs.forEach(b => {
      if (J.vy <= 0 && Math.abs(J.x - b.x) < b.l / 2 + demi * 0.5 && avantY >= b.y - 0.05 && J.y <= b.y) { J.y = b.y; J.vy = 0; J.auSol = true; }
    });
    /* trampolines */
    trampos.forEach(tr => {
      if (J.vy <= 0 && Math.abs(J.x - tr.x) < 0.7 && J.y <= 0.45 && avantY >= -0.05) {
        J.vy = avantY > 0.6 ? 23 : 16.5;                 /* en sautant dessus : super rebond ! */ J.y = 0.45; J.trampo = true; J.sauts = 1; A('boing');
        tr.m.userData.toile.scale.y = 3; tr.rebond = 0.25;
      }
      if (tr.rebond > 0) { tr.rebond -= dt; if (tr.rebond <= 0) tr.m.userData.toile.scale.y = 1; }
    });
    /* sol */
    if (surSol(J.x) && J.y <= 0 && avantY >= -0.3) { J.y = 0; J.vy = 0; J.auSol = true; }
    if (J.auSol) { J.sauts = 0; J.coyote = 0.1; J.trampo = false; } else J.coyote = Math.max(0, J.coyote - dt);
    /* tombé dans la piscine à balles : on repart juste après, un cœur en moins */
    if (J.y < -1.6) {
      const h = trous.find(t => J.x > t.x - 1 && J.x < t.x + t.l + 1);
      aie(); A('plouf');
      if (!J.fin) { J.x = h ? h.x + h.l + 0.6 : J.x + 2; J.y = 2; J.vy = 0; }
    }
    J.baisse = entree.bas && J.auSol && !J.fin;
    const hj = J.baisse ? H * 0.55 : H;

    /* bloc « ! » : on le tape avec la tête */
    if (bouton && !bouton.fait && J.vy > 0 && Math.abs(J.x - bouton.x) < 0.45 + demi && J.y + hj >= bouton.y - 0.45 && avantY + hj < bouton.y - 0.3) {
      bouton.fait = true; J.vy = -2; J.y = bouton.y - 0.45 - hj;
      A('ouvrir'); fx.lancer(bouton.x, bouton.y, 0, 14, 4);
      bouton.m.children[0].material = M.mat('#c9ccd1');
      porte.ouverte = true; J.pts += 50;
      E.bandeau('🔓 La porte s\'ouvre !', 1.6, true);
    }
    if (bouton) bouton.m.position.y = bouton.y + (bouton.fait ? 0 : Math.sin(J.t * 4) * 0.06);
    if (porte && porte.ouverte && porte.h < 3.2) { porte.h = Math.min(3.2, porte.h + dt * 4); porte.m.userData.volet.position.y = porte.h; }

    /* cloche du boss */
    if (B.cloche && !B.cloche.userData.sonne && B.etat === 'etourdi') {
      B.cloche.position.x = J.x;
      if (J.vy > 0 && J.y + hj >= B.cloche.position.y - 0.4) { J.vy = -2; sonnerCloche(); }
    }

    /* objets : ramasser, pièges */
    objets.forEach(o => {
      if (!o.actif) return;
      const dx = o.m.position.x - J.x;
      if (dx > 26 || dx < -12) return;
      switch (o.t) {
        case 'doudou': case 'dore': case 'coeur': case 'arme': {
          o.m.rotation.y += dt * 2.5;
          o.m.position.y = o.y + Math.sin(J.t * 3 + o.x) * 0.08;
          const cy = o.y + 0.5;
          if (Math.abs(dx) < 0.6 + demi && cy > J.y - 0.3 && cy < J.y + hj + 0.3) {
            o.actif = false; scene.remove(o.m);
            if (o.t === 'doudou') { J.doudous++; J.pts += 10; A('doudou'); }
            else if (o.t === 'dore') { J.doudous++; J.dore = true; J.pts += 100; A('dore'); fx.lancer(o.x, o.y + 0.5, 0, 22, 5); E.bandeau('⭐ Doudou doré trouvé !', 2, true); }
            else if (o.t === 'coeur') { J.coeurs = Math.min(coeursMax, J.coeurs + 1); A('bon'); }
            else { J.arme = '⚽'; J.munitions += 3; A('objet'); E.bandeau('⚽ 3 ballons ! Touche le bouton jaune pour lancer', 2.6, true); }
            majHud();
          }
          return;
        }
        case 'ballon':
          if (dx < 13) o.vx = -2.4;
          o.m.position.x += o.vx * dt; o.m.children[0].rotation.z -= o.vx * dt / 0.45;
          break;
        case 'camion':
          if (dx < 14) o.vx = -1.8;
          o.m.position.x += o.vx * dt;
          o.m.children.forEach((r, i) => { if (i >= 5) r.rotation.y -= o.vx * dt * 3; });
          o.m.userData.gyro.material = M.mat(Math.floor(J.t * 6) % 2 ? '#5aa9ff' : '#ff4d6d');
          break;
        case 'avion':
          if (dx < 16) o.vx = -3.2;
          o.m.position.x += o.vx * dt;
          o.m.position.y = o.y0 + Math.sin(J.t * 4 + o.x) * 0.08;
          o.m.rotation.z = Math.sin(J.t * 3) * 0.1;
          break;
        case 'peluche':
          if (!o.tombe && dx < 5.5) { o.tombe = true; o.vy = 0; A('glisse'); }
          if (o.tombe && !o.pose) {
            o.vy -= 25 * dt; o.y = Math.max(0, o.y + o.vy * dt);
            if (o.y === 0) { o.pose = true; A('boing'); }
          }
          o.m.position.y = o.y;
          o.ombre.scale.setScalar(o.pose ? 0.42 : 0.2 + (1 - o.y / 7) * 0.3);
          break;
        case 'bloc': case 'trampo': return;
      }
      if (o.ombre) o.ombre.position.x = o.m.position.x;
      /* collision avec un piège */
      if (o.l) {
        const oy = o.t === 'avion' ? o.m.position.y : (o.t === 'peluche' ? o.y : 0);
        if (Math.abs(dx) < o.l / 2 + demi && J.y < oy + o.h && J.y + hj > oy + 0.05) {
          if (J.inv <= 0) { aie(); o.actif = false; scene.remove(o.m); if (o.ombre) scene.remove(o.ombre); A('pouf'); fx.lancer(o.m.position.x, oy + 0.5, 0, 12, 4); }
        } else if (dx < -1 && !o.passe) { o.passe = true; J.pts += 5; }
      }
    });

    /* nos ballons lancés */
    for (let i = J.tirs.length - 1; i >= 0; i--) {
      const t = J.tirs[i];
      t.vie -= dt; t.v.y -= (t.g || 6) * dt;
      t.m.position.addScaledVector(t.v, dt);
      t.m.rotation.z -= dt * 10;
      let fini2 = t.vie <= 0 || t.m.position.y < -1;
      if (t.boss) {
        B.cibleMonde(tmpV);
        if (t.m.position.distanceTo(tmpV) < 0.9 && B.etat === 'etourdi') { fini2 = true; bossTouche(); }
      } else {
        objets.forEach(o => {
          if (fini2 || !o.actif || !o.l) return;
          const oy = o.t === 'avion' ? o.m.position.y : (o.t === 'peluche' ? o.y : 0);
          if (Math.abs(o.m.position.x - t.m.position.x) < o.l / 2 + 0.25 && t.m.position.y < oy + o.h + 0.2 && t.m.position.y > oy - 0.2) {
            o.actif = false; scene.remove(o.m); if (o.ombre) scene.remove(o.ombre);
            fini2 = true; J.pts += 20; A('pouf'); fx.lancer(o.m.position.x, oy + 0.5, 0, 14, 4);
          }
        });
      }
      if (fini2) { scene.remove(t.m); J.tirs.splice(i, 1); }
    }

    /* zones : on annonce le nom de l'endroit */
    const z = zones.findIndex((zz, i) => J.x >= zz.x && (i === zones.length - 1 || J.x < zones[i + 1].x));
    if (z > J.zone) { J.zone = z; if (z > 0) E.bandeau(zones[z].nom, 1.8, true); }

    drapeaux.forEach(o => { if (o.pris) { const t = o.m.userData.tissu; t.position.y = Math.min(2.3, t.position.y + dt * 3); t.rotation.y = Math.sin(J.t * 6) * 0.2; } });
    if (J.mode === 'boss') bossMaj(dt);
    majHud();
  }

  /* ---------------- dessin ---------------- */
  const camX = { v: 3.2 }, camZ = { v: 8.6 }, camY = { v: 0 };
  function dessiner() {
    if (J.mode === 'mini' && mini) { E.rendu.render(mini.jeu.scene, mini.jeu.cam); return; }
    const etat = J.fin === 'gagne' && J.finT > 0.3 ? 'joie' : !J.auSol ? 'saut' : J.baisse ? 'baisse' : (J.mode === 'boss' || J.fin) ? 'debout' : 'cours';
    M.animer(modele, etat, J.t);
    modele.position.set(J.x, J.y, 0);
    modele.visible = J.inv <= 0 || Math.floor(J.t * 12) % 2 === 0;
    ombreJ.position.set(J.x, 0.02, 0);
    ombreJ.visible = surSol(J.x);
    ombreJ.scale.setScalar(Math.max(0.15, 0.45 - Math.max(0, J.y) * 0.06));
    /* caméra : vue de côté, un peu en hauteur, qui suit le joueur */
    const cible = J.mode === 'boss' ? D.arene + 4.8 : J.x + 3.2;
    camX.v += (cible - camX.v) * Math.min(1, 3 * (1 / 60));
    camZ.v += ((J.mode === 'boss' ? 11 : 8.6) - camZ.v) * 0.03;
    const haut = Math.max(0, J.y - 1.2);
    camY.v += (haut * 0.85 - camY.v) * 0.08;
    cam.position.set(camX.v - 1.4, 3.1 + camY.v + (J.mode === 'boss' ? 1.2 : 0), camZ.v);
    cam.lookAt(camX.v, 1.5 + camY.v + (J.mode === 'boss' ? 1.5 : 0), -1);
    E.rendu.render(scene, cam);
  }

  /* ---------------- boucle ---------------- */
  let avant = performance.now();
  function boucle(t) {
    if (!tourne) return;
    const dt = Math.min(0.05, (t - avant) / 1000); avant = t;
    if (!enPause && !PB.jeu.portrait()) { try { maj(dt); } catch (e) { console.error(e); } }
    dessiner();
    requestAnimationFrame(boucle);
  }
  majHud();
  PB.musique.jouer(D.musique);
  /* petites bulles de départ */
  if (D.bulles && !opt.depart) D.bulles.forEach((b, i) => setTimeout(() => { if (tourne && !J.fin && J.mode === 'course') { E.bulle(b[0], b[1], i % 2 === 1); setTimeout(() => E.sansBulle(), 2400); } }, 600 + i * 2700));
  requestAnimationFrame(boucle);

  /* pour les tests automatiques */
  window.PB3D = { J, B, objets, D, trous, porte, pause, reprendre, quitter, entree, lancer, get mini() { return mini; } };
}

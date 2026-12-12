/* =========================================================
   MINI-JEUX 3D : de petits jeux au milieu d'un niveau
   ---------------------------------------------------------
   Quand on passe sous l'arche « MINI-JEU », la course s'arrête,
   on joue (en touchant l'écran), puis on repart.
   On ne peut pas perdre : on gagne une médaille 🥇 🥈 ou 🥉
   et des doudous en plus. Fait pour les 5–7 ans.

   Chaque mini-jeu a :
     titre, aide        ce qui s'affiche avant de commencer
     creer(ctx)         fabrique la petite scène 3D et renvoie
       { scene, cam, maj(dt), tap(x, y), fini, medaille, compteur() }

   ✏️ Pour en ajouter un : copier un des 3 ci-dessous.
   ========================================================= */
import * as T from './three.min.js?v=35';
import * as M from './modeles3d.js?v=35';
import { lumieres, confettis } from './ecran3d.js?v=35';

/* Trouve l'objet visible le plus proche de l'endroit touché (généreux pour les petits doigts) */
function plusProche(cibles, cam, x, y) {
  const v = new T.Vector3(), L = window.innerWidth, H = window.innerHeight;
  let meilleur = null, dmin = H * 0.16;
  cibles.forEach(c => {
    if (!c.actif) return;
    c.m.getWorldPosition(v); v.y += c.dy || 0; v.project(cam);
    const d = Math.hypot((v.x + 1) / 2 * L - x, (1 - v.y) / 2 * H - y);
    if (d < dmin) { dmin = d; meilleur = c; }
  });
  return meilleur;
}
const medaille = (score, or, argent) => score >= or ? 'or' : score >= argent ? 'argent' : 'bronze';
function decorJeu(scene, ciel) {
  lumieres(scene, ciel || '#bfe6ff', '#ffe9f2', 40);
  scene.add(M.piece(M.G.boite, '#ffd6e8', 40, 1, 24, 0, -0.5, -4));
  for (let i = 0; i < 7; i++) { const a = M.arbre(2.6 + (i % 3)); a.position.set(-12 + i * 4, 0, -10); scene.add(a); }
}

export const MINIJEUX = {
  /* ---------- 1. La caserne : éteindre les feux ---------- */
  feux: {
    titre: '🚒 Éteins les feux !',
    aide: 'Des flammes sortent des fenêtres. Touche-les vite pour les arroser 💦',
    creer(ctx) {
      const scene = new T.Scene(); decorJeu(scene);
      const cam = new T.PerspectiveCamera(42, 1, 0.1, 100);
      cam.position.set(0, 4.2, 13.5); cam.lookAt(0, 3.2, 0);
      const mai = M.maison(9, 6, '#ff6b6b', '#b81b21', 'Caserne'); mai.position.set(0, 0, -1.5); scene.add(mai);
      const fx = confettis(scene);
      const j = ctx.joueur(); j.position.set(-4.6, 0, 2); j.rotation.y = 0.6; scene.add(j);
      const camion = M.camionJouet(); camion.scale.setScalar(1.6); camion.position.set(4.7, 0, 2); camion.rotation.y = -0.4; scene.add(camion);
      const fen = [];
      [-3, 0, 3].forEach(x => [1.9, 4.0].forEach(y => {
        if (x === 0 && y < 2) return;                        /* la porte */
        scene.add(M.piece(M.G.boite, '#bfe6ff', 1.6, 1.3, 0.1, x, y, 0.05));
        const f = new T.Group();
        f.add(M.piece(M.G.cone, '#ff7a1a', 0.55, 1.1, 0.4, 0, 0.5, 0));
        f.add(M.piece(M.G.cone, '#ffd23f', 0.3, 0.7, 0.25, 0, 0.35, 0.15));
        f.position.set(x, y - 0.55, 0.35); f.visible = false; scene.add(f);
        fen.push({ m: f, actif: false, vie: 0, dy: 0.5 });
      }));
      const objectif = 10, duree = ctx.facile ? 26 : 22;
      const J = { scene, cam, fini: false, score: 0, t: 0, prochain: 0.5 };
      J.compteur = () => `🔥 ${J.score} / ${objectif}   ⏱ ${Math.max(0, Math.ceil(duree - J.t))}`;
      J.maj = (dt) => {
        J.t += dt; fx.maj(dt);
        M.animer(j, 'debout', J.t);
        J.prochain -= dt;
        if (J.prochain <= 0) {
          const libres = fen.filter(f => !f.actif);
          if (libres.length) { const f = libres[Math.floor(Math.random() * libres.length)]; f.actif = true; f.m.visible = true; f.vie = ctx.facile ? 3.6 : 2.8; }
          J.prochain = (ctx.facile ? 1.3 : 1.0) / ctx.facteur;
        }
        fen.forEach(f => {
          if (!f.actif) return;
          f.vie -= dt;
          f.m.scale.set(1 + Math.sin(J.t * 20 + f.m.position.x) * 0.1, 1 + Math.sin(J.t * 15) * 0.15, 1);
          if (f.vie <= 0) { f.actif = false; f.m.visible = false; }
        });
        if (J.score >= objectif || J.t >= duree) { J.fini = true; J.medaille = medaille(J.score, objectif, 6); }
      };
      const eteindre = (f) => {
        f.actif = false; f.m.visible = false; J.score++;
        ctx.A('plouf'); fx.lancer(f.m.position.x, f.m.position.y + 0.5, 0.5, 14, 4);
      };
      J.tap = (x, y) => { const f = plusProche(fen, cam, x, y); if (f) eteindre(f); };
      J.robot = () => { const f = fen.find(f => f.actif); if (f) eteindre(f); };
      return J;
    }
  },

  /* ---------- 2. La piscine à balles : les couleurs ---------- */
  couleurs: {
    titre: '🎈 La chasse aux couleurs !',
    aide: 'Des balles sautent de la piscine. Touche seulement celles de la bonne couleur !',
    creer(ctx) {
      const scene = new T.Scene(); decorJeu(scene, '#d9ccff');
      const cam = new T.PerspectiveCamera(42, 1, 0.1, 100);
      cam.position.set(0, 4.6, 9.5); cam.lookAt(0, 2.6, 0);
      const fx = confettis(scene);
      scene.add(M.piece(M.G.boite, '#2f6fd8', 9, 1.1, 4.2, 0, 0.55, -0.5));
      scene.add(M.piece(M.G.boite, '#ff5fa2', 9.4, 0.25, 4.6, 0, 1.15, -0.5));
      const COUL = [['ROUGES', '🔴', '#e8232b'], ['JAUNES', '🟡', '#ffd23f'], ['BLEUES', '🔵', '#2f6fd8'], ['VERTES', '🟢', '#2fae5a']];
      /* balles posées dans la piscine */
      const geo = new T.SphereGeometry(0.3, 10, 8);
      const im = new T.InstancedMesh(geo, new T.MeshToonMaterial({ gradientMap: M.mat('#fff').gradientMap }), 120);
      const o = new T.Object3D(), col = new T.Color();
      for (let i = 0; i < 120; i++) {
        o.position.set(-4.2 + Math.random() * 8.4, 1.25 + Math.random() * 0.15, -2.4 + Math.random() * 3.8);
        o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, col.set(COUL[i % 4][2]));
      }
      scene.add(im);
      const balles = [];
      for (let i = 0; i < 12; i++) {
        const m = M.piece(M.G.boule, '#ffffff', 0.42, 0.42, 0.42); m.visible = false; scene.add(m);
        balles.push({ m, actif: false, c: 0, v: new T.Vector3() });
      }
      const objectif = 10, duree = ctx.facile ? 30 : 26;
      const J = { scene, cam, fini: false, score: 0, t: 0, prochain: 0.3, cible: 0, change: 0 };
      const annonce = () => ctx.E.bandeau(`Touche les balles ${COUL[J.cible][0]} ${COUL[J.cible][1]}`, 2.4, true);
      J.compteur = () => `${COUL[J.cible][1]} ${J.score} / ${objectif}   ⏱ ${Math.max(0, Math.ceil(duree - J.t))}`;
      J.maj = (dt) => {
        if (J.t === 0) annonce();
        J.t += dt; fx.maj(dt);
        J.change += dt;
        if (J.change > 8) { J.change = 0; J.cible = (J.cible + 1 + Math.floor(Math.random() * 3)) % 4; annonce(); ctx.A('tic'); }
        J.prochain -= dt;
        if (J.prochain <= 0) {
          const b = balles.find(b => !b.actif);
          if (b) {
            b.actif = true; b.m.visible = true;
            b.c = Math.random() < 0.45 ? J.cible : Math.floor(Math.random() * 4);
            b.m.material = M.mat(COUL[b.c][2]);
            b.m.position.set(-3.6 + Math.random() * 7.2, 1.2, -1.5 + Math.random() * 2);
            b.v.set((Math.random() - 0.5) * 1.5, 7.5 + Math.random() * 1.5, 0.5);
          }
          J.prochain = (ctx.facile ? 0.75 : 0.6) / ctx.facteur;
        }
        balles.forEach(b => {
          if (!b.actif) return;
          b.v.y -= 9 * dt; b.m.position.addScaledVector(b.v, dt);
          if (b.m.position.y < 1.1 && b.v.y < 0) { b.actif = false; b.m.visible = false; }
        });
        if (J.score >= objectif || J.t >= duree) { J.fini = true; J.medaille = medaille(J.score, objectif, 6); }
      };
      const toucher = (b) => {
        b.actif = false; b.m.visible = false;
        if (b.c === J.cible) { J.score++; ctx.A('doudou'); fx.lancer(b.m.position.x, b.m.position.y, b.m.position.z, 12, 4); }
        else { ctx.A('faux'); ctx.E.bandeau(`Oups ! Ce sont les ${COUL[J.cible][0]} ${COUL[J.cible][1]}`, 1.2, true); }
      };
      J.tap = (x, y) => { const b = plusProche(balles, cam, x, y); if (b) toucher(b); };
      J.robot = () => { const b = balles.find(b => b.actif && b.c === J.cible); if (b) toucher(b); };
      return J;
    }
  },

  /* ---------- 3. La boulangerie : la tour de gâteau ---------- */
  gateau: {
    titre: '🎂 La tour de gâteau !',
    aide: 'Touche l\'écran pour lâcher l\'étage quand il est bien au-dessus du gâteau. Fais une tour de 6 !',
    creer(ctx) {
      const scene = new T.Scene(); decorJeu(scene, '#ffe9c4');
      const cam = new T.PerspectiveCamera(42, 1, 0.1, 100);
      const fx = confettis(scene);
      scene.add(M.piece(M.G.boite, '#b07a40', 6, 1, 3, 0, 0.5, 0));
      scene.add(M.piece(M.G.tube, '#ffffff', 1.5, 0.08, 1.5, 0, 1.04, 0));
      const j = ctx.joueur(); j.position.set(-3.8, 0, 1.2); j.rotation.y = 0.7; scene.add(j);
      const cols = ['#f6d8a8', '#ff8fb8', '#f6d8a8', '#8a5634', '#f6d8a8', '#ffffff'];
      const objectif = 6, tolerance = ctx.facile ? 0.95 : 0.75;
      let haut = 1.08, centre = 0;
      const J = { scene, cam, fini: false, score: 0, rates: 0, t: 0, etage: null, tombe: [], fin: 0 };
      J.compteur = () => `🎂 ${J.score} / ${objectif}`;
      const nouvel = () => {
        const m = M.piece(M.G.tube, cols[J.score % cols.length], 1.1, 0.4, 1.1); scene.add(m);
        J.etage = { m, phase: Math.random() * 6, chute: false, vy: 0 };
      };
      nouvel();
      J.maj = (dt) => {
        J.t += dt; fx.maj(dt);
        M.animer(j, J.score >= objectif ? 'joie' : 'debout', J.t);
        const ly = haut + 0.6;
        cam.position.set(0, ly + 2.4, 9); cam.lookAt(0, ly + 0.2, 0);
        const e = J.etage;
        if (e && !e.chute) {
          e.phase += dt * (ctx.facile ? 1.5 : 1.9) * ctx.facteur * (1 + J.score * 0.06);
          e.m.position.set(Math.sin(e.phase) * 3, haut + 1.6, 0);
        } else if (e && e.chute) {
          e.vy -= 25 * dt; e.m.position.y += e.vy * dt;
          if (e.m.position.y <= haut + 0.2) {
            const ecart = e.m.position.x - centre;
            if (Math.abs(ecart) < tolerance) {
              e.m.position.y = haut + 0.2; e.m.position.x = centre + ecart * 0.5; centre = e.m.position.x;
              haut += 0.4; J.score++; ctx.A('bon'); fx.lancer(centre, haut, 0.6, 8, 3);
              J.etage = null;
              if (J.score >= objectif) {
                const cerise = M.piece(M.G.boule, '#e8232b', 0.25, 0.25, 0.25, centre, haut + 0.2, 0); scene.add(cerise);
                ctx.A('victoire'); fx.lancer(centre, haut + 1, 0, 40, 6);
              } else nouvel();
            } else {
              J.tombe.push({ m: e.m, vx: Math.sign(ecart) * 3, vy: 2 }); J.rates++; ctx.A('pouf');
              J.etage = null;
              if (J.score + J.rates >= 14) J.fin = 0.01; else nouvel();
            }
          }
        }
        J.tombe.forEach(t => { t.vy -= 20 * dt; t.m.position.x += t.vx * dt; t.m.position.y += t.vy * dt; t.m.rotation.z -= t.vx * dt; });
        if (J.score >= objectif || J.fin) {
          J.fin += dt;
          if (J.fin > 1.6) { J.fini = true; J.medaille = J.score < objectif ? 'bronze' : medaille(-J.rates, -1, -3); }
        }
      };
      J.tap = () => { if (J.etage && !J.etage.chute) { J.etage.chute = true; J.etage.vy = 0; ctx.A('lancer'); } };
      J.robot = () => { if (J.etage && !J.etage.chute && Math.abs(J.etage.m.position.x - centre) < 0.25) J.tap(); };
      return J;
    }
  }
};

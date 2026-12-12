/* =========================================================
   CINÉMATIQUE : le passage mystérieux vers la 3D
   ---------------------------------------------------------
   1re moitié (en 2D, comme le jeu classique) : Papa et Fiston
      se promènent, un portail tout en couleurs apparaît, ils
      entrent dedans… flash blanc !
   2e moitié (en 3D) : tout est encore tout plat, comme une
      image… puis la caméra tourne, les maisons, les arbres et
      nos héros gonflent et prennent du relief.
      « Bienvenue dans la 3D ! »
   ========================================================= */
import * as T from './three.min.js?v=34';
import * as M from './modeles3d.js?v=34';
import { ecran, lumieres, confettis, hasard } from './ecran3d.js?v=34';

const doux = (f) => f <= 0 ? 0 : f >= 1 ? 1 : f * f * (3 - 2 * f);
const rebond = (f) => f <= 0 ? 0 : f >= 1 ? 1 : 1 + 2.2 * Math.pow(f - 1, 3) + 1.2 * Math.pow(f - 1, 2);

export function cinematique(PB, puis) {
  const E = ecran();
  const A = (n) => { try { PB.audio.jouer(n); } catch (e) { /* son coupé */ } };
  PB.musique.stop();
  let fini = false, t = 0, phase = 1;
  const passer = E.el('button', 'passer', 'Passer ⏭');
  const flash = E.el('div', 'flash');
  passer.onclick = () => terminer();
  function terminer() {
    if (fini) return;
    fini = true; E.fermer(); puis();
  }

  /* ---------- 1re moitié : en 2D ---------- */
  const plat = document.createElement('canvas');
  plat.className = 'plat'; plat.width = 320; plat.height = 180;
  E.div.insertBefore(plat, E.div.firstChild);
  E.rendu.domElement.style.visibility = 'hidden';
  const c = plat.getContext('2d');
  const etoiles = Array.from({ length: 40 }, (_, i) => [(i * 73) % 320, (i * 37) % 90, (i % 3) + 1]);
  const tenue = PB.storage.d.tenue || 'hiver';
  const dialogues = [
    [0.6, 'Fiston', 'Papa… tu entends ce drôle de bruit ?', false],
    [3.2, 'Papa', 'Oh ! Regarde ! Un passage mystérieux !', true],
    [5.8, 'Fiston', 'Il brille de toutes les couleurs ! On y va ?', false],
    [8.2, 'Papa', 'Accroche-toi bien… C\'est parti !', true]
  ];
  let iDlg = 0;
  function dessiner2D() {
    /* ciel du soir */
    const g = c.createLinearGradient(0, 0, 0, 150);
    g.addColorStop(0, '#2a1f4a'); g.addColorStop(0.6, '#7b4fa0'); g.addColorStop(1, '#ff9fb8');
    c.fillStyle = g; c.fillRect(0, 0, 320, 180);
    etoiles.forEach(([x, y, s]) => { c.fillStyle = `rgba(255,255,255,${0.4 + 0.4 * Math.sin(t * 3 + x)})`; c.fillRect(x, y, s, s); });
    c.fillStyle = '#fff3c4'; c.beginPath(); c.arc(270, 32, 12, 0, 7); c.fill();
    c.fillStyle = '#5a3a7a'; c.beginPath(); c.moveTo(0, 150);
    for (let x = 0; x <= 320; x += 20) c.lineTo(x, 118 + Math.sin(x * 0.03) * 12);
    c.lineTo(320, 150); c.fill();
    c.fillStyle = '#4f9a5a'; c.fillRect(0, 150, 320, 30);
    c.fillStyle = '#3f8a4a'; for (let x = 0; x < 320; x += 8) c.fillRect(x, 150, 4, 2);
    /* l'arche en pierre */
    const ax = 236;
    c.fillStyle = '#8a8f98';
    c.fillRect(ax - 34, 80, 12, 70); c.fillRect(ax + 22, 80, 12, 70);
    c.beginPath(); c.arc(ax, 82, 34, Math.PI, 0); c.arc(ax, 82, 22, 0, Math.PI, true); c.fill();
    c.fillStyle = '#6b7078'; for (let y = 86; y < 150; y += 10) { c.fillRect(ax - 34, y, 12, 1); c.fillRect(ax + 22, y, 12, 1); }
    /* le portail qui tourbillonne */
    const ouvre = doux((t - 2.4) / 1.8);
    if (ouvre > 0) {
      const cols = ['#ff5fa2', '#ffd23f', '#5aa9ff', '#7bd389', '#9b6bff'];
      c.save(); c.translate(ax, 110); c.scale(ouvre, ouvre);
      for (let i = 6; i >= 0; i--) {
        c.fillStyle = cols[(i + Math.floor(t * 8)) % 5];
        c.beginPath(); c.ellipse(0, 0, 4 + i * 3, 6 + i * 5, Math.sin(t * 2 + i) * 0.2, 0, 7); c.fill();
      }
      c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(0, 0, 4, 7, 0, 0, 7); c.fill();
      for (let i = 0; i < 10; i++) {
        const a = t * 3 + i * 0.63, r = 26 + Math.sin(t * 5 + i) * 6;
        c.fillStyle = cols[i % 5]; c.fillRect(Math.cos(a) * r, Math.sin(a) * r * 1.4, 2, 2);
      }
      c.restore();
    }
    /* Papa et Fiston */
    let x, etat = 'debout';
    if (t < 3) { x = -20 + t * 45; etat = 'cours'; }
    else if (t < 8.6) x = 115;
    else { x = 115 + (t - 8.6) * 70; etat = 'cours'; }
    const f = Math.floor(t * 10) % 4;
    c.save();
    if (x > ax - 30) {                                 /* aspirés dans le portail */
      const k = Math.max(0, 1 - (x - (ax - 30)) / 30);
      c.globalAlpha = k;
    }
    PB.sprites.papa(c, Math.round(x), 150, f, etat);
    PB.sprites.fiston(c, Math.round(x - 14), 150, (f + 2) % 4, etat, tenue);
    c.restore();
  }

  /* ---------- 2e moitié : en 3D ---------- */
  let scene, cam, fx, objets = [], papa, fils, portail;
  function prepare3D() {
    scene = new T.Scene();
    lumieres(scene, '#bfe6ff', '#ffe9f2', 40);
    cam = new T.PerspectiveCamera(12, 1, 0.1, 400);
    E.surTaille = () => E.taille(cam);
    window.addEventListener('resize', E.surTaille);
    E.taille(cam);
    fx = confettis(scene);
    const rnd = hasard(3);
    const sol = M.piece(M.G.boite, '#ffd6e8', 60, 1, 18, 0, -0.5, -4);
    scene.add(sol);
    const ajoute = (o, x, z) => { o.position.x = x; o.position.z = z; scene.add(o); objets.push({ o, x }); return o; };
    ajoute(M.maison(5, 4, '#ff8fb8', '#e8577a', 'Cabana'), -6, -7);
    ajoute(M.maison(4, 3.5, '#ffe08a', '#ff9f43', 'Nounou'), 0, -8);
    ajoute(M.maison(5, 4.5, '#ff6b6b', '#b81b21', 'Caserne'), 6.5, -7.5);
    for (let i = 0; i < 9; i++) ajoute(M.arbre(2.4 + rnd() * 2), -14 + i * 3.6, -11 - rnd() * 2);
    ['#ff5fa2', '#ffd23f', '#5aa9ff', '#7bd389'].forEach((col, i) => { const b = ajoute(M.ballonFete(col), -5 + i * 3.4, -3); b.position.y = 3.5 + (i % 2); });
    const g = ajoute(M.guirlande(12, 5.4), 0, -4.5);
    papa = ajoute(M.humain(PB.LOOKS.papa, false), -0.6, 0);
    fils = ajoute(M.humain(PB.LOOKS.fiston[tenue], true), 0.5, 0.4);
    papa.rotation.y = 0.35; fils.rotation.y = -0.2;
    portail = new T.Group();
    const cols = ['#ff5fa2', '#ffd23f', '#5aa9ff', '#7bd389', '#9b6bff'];
    cols.forEach((col, i) => { const a = new T.Mesh(new T.TorusGeometry(1.3 - i * 0.2, 0.09, 8, 28), new T.MeshBasicMaterial({ color: col })); portail.add(a); });
    portail.position.set(-3.5, 1.6, -1.5);
    scene.add(portail);
    objets.forEach(({ o }) => { o.scale.z = 0.02; });
    void g;
  }
  function dessiner3D(u) {
    /* u = temps depuis le début de la 2e moitié */
    const tourne = doux((u - 0.8) / 2.6);
    const fov = 12 + tourne * 33;
    const hauteur = 4.6;                              /* hauteur de la scène vue par la caméra */
    const d = hauteur / Math.tan(fov * Math.PI / 360);
    const ang = tourne * 0.55;
    cam.fov = fov; cam.updateProjectionMatrix();
    cam.position.set(Math.sin(ang) * d, 2 + tourne * 2.2, Math.cos(ang) * d - 1);
    cam.lookAt(0, 1.8, -2);
    objets.forEach(({ o, x }) => { o.scale.z = Math.max(0.02, rebond((u - 1.2 - (x + 15) * 0.03) / 1.2)); });
    portail.children.forEach((a, i) => { a.rotation.z = u * (1 + i * 0.4) * (i % 2 ? 1 : -1); });
    portail.scale.setScalar(Math.max(0.001, 1 - doux((u - 0.3) / 1.5)));
    const joie = u > 3.6;
    M.animer(papa, joie ? 'joie' : 'debout', u);
    M.animer(fils, joie ? 'joie' : 'debout', u + 0.3);
    fx.maj(1 / 60);
    E.rendu.render(scene, cam);
  }

  /* ---------- la boucle ---------- */
  let avant = performance.now(), u = 0, etapes3D = {};
  function boucle(now) {
    if (fini) return;
    const dt = Math.min(0.05, (now - avant) / 1000); avant = now;
    if (!PB.jeu.portrait()) {
      if (phase === 1) {
        t += dt;
        if (iDlg < dialogues.length && t >= dialogues[iDlg][0]) {
          const [, nom, texte, droite] = dialogues[iDlg++];
          E.bulle(nom, texte, droite); A('blip');
          if (iDlg === 2) A('petale');
        }
        if (t > 9.6 && !etapes3D.envol) { etapes3D.envol = true; E.sansBulle(); A('envol'); }
        flash.style.opacity = Math.max(0, Math.min(1, (t - 9.9) / 0.5));
        dessiner2D();
        if (t > 10.5) {
          phase = 2; plat.remove(); prepare3D();
          E.rendu.domElement.style.visibility = 'visible';
        }
      } else {
        u += dt;
        flash.style.opacity = Math.max(0, 1 - u / 0.7);
        if (u > 1.2 && !etapes3D.ah) { etapes3D.ah = true; E.bulle('Fiston', 'Papa… tout est plat… et…', false); }
        if (u > 3.6 && !etapes3D.bienvenue) {
          etapes3D.bienvenue = true; E.sansBulle(); A('victoire');
          E.bandeau('✨ Bienvenue dans la 3D ! ✨<br><small>Partie 2 · La grande aventure</small>', 3.8);
          fx.lancer(0, 4, 0, 60, 8);
        }
        if (u > 5.2 && !etapes3D.wouah) { etapes3D.wouah = true; E.bulle('Fiston', 'Wouah ! Tout est en relief ! On voit derrière les maisons !', false); }
        if (u > 7.8 && !etapes3D.papa) { etapes3D.papa = true; E.bulle('Papa', 'La grande aventure en 3D commence !', true); A('ouvrir'); }
        dessiner3D(u);
        if (u > 10.2) { terminer(); return; }
      }
    }
    requestAnimationFrame(boucle);
  }
  requestAnimationFrame(boucle);
  window.PB3D_cine = { get t() { return t; }, get u() { return u; }, terminer };
}

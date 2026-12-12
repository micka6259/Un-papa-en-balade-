/* =========================================================
   ÉCRAN 3D : la grande fenêtre par-dessus le jeu classique,
   le moteur de dessin (WebGL) et les petits textes affichés.
   Un seul moteur de dessin est créé et réutilisé (mieux pour
   la mémoire des téléphones).
   ========================================================= */
import * as T from './three.min.js?v=34';

let rendu = null;

export function ecran() {
  let div = document.getElementById('p3d');
  if (div) div.remove();
  div = document.createElement('div');
  div.id = 'p3d';
  document.body.appendChild(div);
  if (!rendu) {
    const c = document.createElement('canvas');
    rendu = new T.WebGLRenderer({ canvas: c, antialias: (window.devicePixelRatio || 1) < 2, powerPreference: 'high-performance' });
    rendu.outputColorSpace = T.SRGBColorSpace;
  }
  rendu.domElement.className = 'gl';
  div.appendChild(rendu.domElement);
  const E = {
    div, rendu,
    taille(cam) {
      const l = window.innerWidth, h = window.innerHeight;
      rendu.setPixelRatio(Math.min(window.devicePixelRatio || 1, l * h > 600000 ? 1.25 : 1.75));
      rendu.setSize(l, h, false);
      if (cam) { cam.aspect = l / h; cam.updateProjectionMatrix(); }
    },
    el(tag, cls, html) {
      const e = document.createElement(tag);
      if (cls) e.className = cls;
      if (html !== undefined) e.innerHTML = html;
      div.appendChild(e);
      return e;
    },
    /* grand bandeau (texte qui disparaît tout seul) */
    bandeau(texte, duree, jaune) {
      const b = this.el('div', 'bandeau3' + (jaune ? ' jaune' : ''), texte);
      setTimeout(() => b.remove(), (duree || 2) * 1000);
      return b;
    },
    /* bulle de dialogue */
    bulle(nom, texte, droite) {
      this.sansBulle();
      this.bulleEl = this.el('div', 'bulle3' + (droite ? ' droite' : ''), `<b>${nom}</b>${texte}`);
    },
    sansBulle() { if (this.bulleEl) { this.bulleEl.remove(); this.bulleEl = null; } },
    fermer() {
      window.removeEventListener('resize', this.surTaille);
      div.remove();
    }
  };
  return E;
}

/* Lumières « plein soleil » et brouillard doux au loin */
export function lumieres(scene, ciel, brume, loin) {
  scene.background = new T.Color(ciel);
  scene.fog = new T.Fog(brume, loin || 30, (loin || 30) + 35);
  scene.add(new T.HemisphereLight(0xffffff, 0xffd6e8, 1.5));
  const s = new T.DirectionalLight(0xffffff, 1.6);
  s.position.set(6, 12, 9);
  scene.add(s);
  return s;
}

/* Confettis : une petite réserve réutilisée */
export function confettis(scene) {
  const geo = new T.BoxGeometry(0.12, 0.12, 0.03);
  const cols = ['#ff5fa2', '#ffd23f', '#5aa9ff', '#7bd389', '#9b6bff', '#ffffff'].map(c => new T.MeshBasicMaterial({ color: c }));
  const liste = [];
  for (let i = 0; i < 70; i++) {
    const m = new T.Mesh(geo, cols[i % cols.length]); m.visible = false; scene.add(m);
    liste.push({ m, v: new T.Vector3(), vie: 0 });
  }
  let i0 = 0;
  return {
    lancer(x, y, z, n, force) {
      for (let k = 0; k < (n || 16); k++) {
        const p = liste[i0 = (i0 + 1) % liste.length];
        p.m.position.set(x, y, z); p.m.visible = true; p.vie = 1.2 + Math.random() * 0.6;
        const f = force || 5;
        p.v.set((Math.random() - 0.5) * f, Math.random() * f + 2, (Math.random() - 0.5) * f);
      }
    },
    maj(dt) {
      liste.forEach(p => {
        if (p.vie <= 0) return;
        p.vie -= dt; p.v.y -= 9 * dt;
        p.m.position.addScaledVector(p.v, dt);
        p.m.rotation.x += dt * 8; p.m.rotation.y += dt * 6;
        if (p.vie <= 0) p.m.visible = false;
      });
    }
  };
}

/* Un nombre « au hasard » mais toujours le même (le décor ne change pas à chaque partie) */
export function hasard(graine) {
  let s = graine || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

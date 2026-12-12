/* =========================================================
   MODÈLES 3D : personnages, doudous, pièges, boss, décors
   Tout est construit avec des formes simples (boules, boîtes,
   tubes) : pas d'image à télécharger, et c'est léger sur mobile.
   Les couleurs des personnages viennent de PB.LOOKS (sprites.js).
   ========================================================= */
import * as T from './three.min.js?v=35';

/* ---------- matériaux « dessin animé » (3 tons d'ombre) ---------- */
let degrade = null;
function rampe() {
  if (degrade) return degrade;
  const d = new Uint8Array([90, 170, 255]);
  degrade = new T.DataTexture(d, 3, 1, T.RedFormat);
  degrade.minFilter = degrade.magFilter = T.NearestFilter;
  degrade.needsUpdate = true;
  return degrade;
}
const cacheMat = new Map();
export function mat(col, opts) {
  const cle = col + (opts ? JSON.stringify(opts) : '');
  if (!cacheMat.has(cle)) cacheMat.set(cle, new T.MeshToonMaterial(Object.assign({ color: col, gradientMap: rampe() }, opts || {})));
  return cacheMat.get(cle);
}

/* ---------- formes de base (géométries partagées) ---------- */
const G = {
  boule: new T.SphereGeometry(1, 16, 12),
  boulePetite: new T.SphereGeometry(1, 10, 8),
  boite: new T.BoxGeometry(1, 1, 1),
  tube: new T.CylinderGeometry(1, 1, 1, 14),
  cone: new T.ConeGeometry(1, 1, 14),
  capsule: new T.CapsuleGeometry(0.5, 1, 4, 10),
  anneau: new T.TorusGeometry(1, 0.12, 8, 24),
  disque: new T.CircleGeometry(1, 20)
};
export { G };

export function piece(geo, col, sx, sy, sz, x, y, z, opts) {
  const m = new T.Mesh(geo, typeof col === 'string' ? mat(col, opts) : col);
  m.scale.set(sx, sy === undefined ? sx : sy, sz === undefined ? sx : sz);
  m.position.set(x || 0, y || 0, z || 0);
  return m;
}
const boule = (col, r, x, y, z) => piece(G.boule, col, r, r, r, x, y, z);
const boite = (col, sx, sy, sz, x, y, z) => piece(G.boite, col, sx, sy, sz, x, y, z);

/* Ombre ronde sous un objet */
const matOmbre = new T.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.25, depthWrite: false });
export function ombre(r) {
  const o = new T.Mesh(G.disque, matOmbre);
  o.rotation.x = -Math.PI / 2; o.scale.set(r, r, r);
  return o;
}

/* Texte écrit sur une plaque (enseignes, pancartes) */
export function texteTexture(texte, fond, encre, l, h) {
  const c = document.createElement('canvas');
  c.width = l || 256; c.height = h || 64;
  const x = c.getContext('2d');
  x.fillStyle = fond; x.fillRect(0, 0, c.width, c.height);
  x.strokeStyle = encre; x.lineWidth = 6; x.strokeRect(3, 3, c.width - 6, c.height - 6);
  x.fillStyle = encre; x.font = 'bold ' + Math.floor(c.height * 0.5) + 'px "Trebuchet MS", sans-serif';
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(texte, c.width / 2, c.height / 2 + 2);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}
export function pancarte(texte, fond, encre, larg) {
  const tex = texteTexture(texte, fond, encre, 256, 64);
  const m = new T.Mesh(new T.PlaneGeometry(larg, larg / 4), new T.MeshBasicMaterial({ map: tex }));
  return m;
}

/* =========================================================
   PERSONNAGES
   Construits face à +Z, puis tournés vers la droite (+X) en
   gardant un peu le visage vers la caméra (vue de trois quarts).
   ========================================================= */
export function humain(L, enfant) {
  const H = enfant ? 1.0 : 1.6;                 /* hauteur (1 unité = 20 pixels du jeu classique) */
  const g = new T.Group();
  const corps = new T.Group(); g.add(corps);    /* tout ce qui se baisse */
  const jambe = enfant ? 0.3 : 0.62, tronc = enfant ? 0.32 : 0.55, tete = enfant ? 0.24 : 0.25;
  const largeur = enfant ? 0.34 : 0.48;
  const membres = {};
  /* jambes : pivot à la hanche */
  [-1, 1].forEach(s => {
    const piv = new T.Group(); piv.position.set(s * largeur * 0.24, jambe + 0.08, 0);
    const j = piece(G.capsule, L.bas, 0.15 * (enfant ? 0.9 : 1), jambe * 0.62, 0.15, 0, -jambe * 0.48, 0);
    if (L.court) j.material = mat(L.peau);
    const short = L.court ? piece(G.boite, L.bas, 0.17, jambe * 0.42, 0.18, 0, -jambe * 0.2, 0) : null;
    const pied = piece(G.boite, L.chaussures, 0.16, 0.1, 0.26, 0, -jambe - 0.02, 0.05);
    piv.add(j, pied); if (short) piv.add(short);
    corps.add(piv); membres[s < 0 ? 'jg' : 'jd'] = piv;
  });
  /* tronc */
  const yT = jambe + 0.08 + tronc / 2;
  const torse = piece(G.capsule, L.haut, largeur, tronc * 0.5, largeur * 0.62, 0, yT, 0);
  corps.add(torse);
  if (L.motif === 'veste') corps.add(boite('#f2f2f2', 0.05, tronc * 0.8, 0.02, 0, yT, largeur * 0.32));
  if (L.motif === 'doudoune') [0.3, 0.65].forEach(k => corps.add(piece(G.tube, L.hautOmbre || '#3a3d48', largeur * 0.52, 0.03, largeur * 0.33, 0, jambe + tronc * k + 0.08, 0)));
  if (L.robe) corps.add(piece(G.cone, L.haut, largeur * 0.62, tronc * 0.9, largeur * 0.5, 0, jambe + 0.1, 0));
  /* bras : pivot à l'épaule */
  [-1, 1].forEach(s => {
    const piv = new T.Group(); piv.position.set(s * (largeur * 0.55 + 0.05), yT + tronc * 0.32, 0);
    const b = piece(G.capsule, L.court ? L.peau : L.haut, 0.12, tronc * 0.75, 0.12, 0, -tronc * 0.36, 0);
    const main = boule(L.peau, 0.07, 0, -tronc * 0.78, 0);
    piv.add(b, main);
    if (L.court) piv.add(piece(G.capsule, L.haut, 0.14, tronc * 0.2, 0.14, 0, -tronc * 0.08, 0));
    corps.add(piv); membres[s < 0 ? 'bg' : 'bd'] = piv;
  });
  /* tête */
  const tg = new T.Group(); tg.position.set(0, yT + tronc * 0.5 + tete * 0.95, 0); corps.add(tg);
  tg.add(piece(G.boule, L.peau, tete, tete * 1.05, tete));
  if (!L.chauve) tg.add(piece(G.boule, L.cheveux, tete * 1.04, tete * 0.62, tete * 1.04, 0, tete * 0.42, -0.02));
  if (L.long) tg.add(piece(G.capsule, L.cheveux, tete * 1.7, tete * 1.3, tete * 0.8, 0, -tete * 0.25, -tete * 0.45));
  if (L.queue) tg.add(boule(L.cheveux, tete * 0.35, 0, tete * 0.2, -tete * 1.1));
  if (L.chignon) tg.add(boule(L.cheveux, tete * 0.42, 0, tete * 0.95, -tete * 0.3));
  if (L.boucles) [-1, 1].forEach(s => tg.add(boule(L.cheveux, tete * 0.45, s * tete * 0.8, tete * 0.3, -0.05)));
  if (L.bandeau) tg.add(piece(G.tube, L.bandeau, tete * 1.06, 0.05, tete * 1.06, 0, tete * 0.35, 0));
  if (L.barbe) tg.add(piece(G.boule, L.barbe, tete * 0.82, tete * 0.55, tete * 0.7, 0, -tete * 0.45, tete * 0.32));
  if (L.moustache) tg.add(boite(L.moustache, tete * 0.8, 0.05, 0.06, 0, -tete * 0.25, tete * 0.92));
  [-1, 1].forEach(s => {
    tg.add(boule('#ffffff', tete * 0.2, s * tete * 0.38, tete * 0.12, tete * 0.84));
    tg.add(boule('#1a1424', tete * 0.11, s * tete * 0.38, tete * 0.12, tete * 0.99));
  });
  if (L.lunettes) [-1, 1].forEach(s => { const a = piece(G.anneau, '#3a2440', tete * 0.24, tete * 0.24, tete * 0.24, s * tete * 0.38, tete * 0.12, tete * 0.98); tg.add(a); });
  tg.add(boule('#e8577a', tete * 0.13, 0, -tete * 0.38, tete * 0.9));       /* bouche souriante */
  membres.tete = tg;
  g.userData = { membres, corps, H, enfant };
  return g;
}

/* Papa avec Fiston sur les épaules */
export function duo(tenue, PB) {
  const g = new T.Group();
  const papa = humain(PB.LOOKS.papa, false);
  const fils = humain(PB.LOOKS.fiston[tenue || 'hiver'], true);
  fils.position.set(0, 1.42, -0.05);
  const m = fils.userData.membres;
  m.jg.rotation.x = m.jd.rotation.x = -1.3;
  m.jg.rotation.z = 0.4; m.jd.rotation.z = -0.4;
  m.bg.rotation.z = -2.6; m.bd.rotation.z = 2.6;          /* bras en l'air : youpi ! */
  papa.userData.corps.add(fils);
  g.add(papa);
  g.userData = { membres: papa.userData.membres, corps: papa.userData.corps, H: 1.8, fils };
  return g;
}

export function joueur(PB) {
  const S = PB.storage.d;
  let modele, id = S.perso;
  if (S.mode === 'duo' || id === 'duo') { modele = duo(S.tenue, PB); id = 'duo'; }
  else if (id === 'fiston') modele = humain(PB.LOOKS.fiston[S.tenue || 'hiver'], true);
  else if (PB.LOOKS[id] && !PB.LOOKS[id].hiver) modele = humain(PB.LOOKS[id], PB.CONFIG.PERSOS[id] && PB.CONFIG.PERSOS[id].haut < 30);
  else { id = 'papa'; modele = humain(PB.LOOKS.papa, false); }
  return { modele, id };
}

/* Anime un personnage : etat = 'cours' | 'saut' | 'baisse' | 'debout' | 'joie' */
export function animer(m, etat, t) {
  const u = m.userData, M = u.membres;
  const k = Math.sin(t * 14);
  u.corps.scale.y = 1; u.corps.rotation.x = 0; u.corps.position.y = 0;
  if (etat === 'cours') {
    M.jg.rotation.x = k * 0.8; M.jd.rotation.x = -k * 0.8;
    M.bg.rotation.x = -k * 0.7; M.bd.rotation.x = k * 0.7;
    u.corps.position.y = Math.abs(Math.cos(t * 14)) * 0.06;
  } else if (etat === 'saut') {
    M.jg.rotation.x = -0.9; M.jd.rotation.x = 0.4; M.bg.rotation.x = -2.4; M.bd.rotation.x = -2.2;
  } else if (etat === 'baisse') {
    M.jg.rotation.x = -1.0; M.jd.rotation.x = -1.0; M.bg.rotation.x = -0.6; M.bd.rotation.x = -0.6;
    u.corps.scale.y = 0.55; u.corps.rotation.x = 0.35;
  } else if (etat === 'joie') {
    M.jg.rotation.x = M.jd.rotation.x = 0;
    M.bg.rotation.x = M.bd.rotation.x = -2.8 + Math.sin(t * 10) * 0.3;
    u.corps.position.y = Math.abs(Math.sin(t * 6)) * 0.3;
  } else {
    M.jg.rotation.x = M.jd.rotation.x = 0; M.bg.rotation.x = M.bd.rotation.x = Math.sin(t * 2) * 0.05;
  }
}

/* =========================================================
   OBJETS À RAMASSER
   ========================================================= */
export function doudou(dore) {
  const g = new T.Group();
  const col = dore ? '#ffd23f' : '#b9824e', clair = dore ? '#fff3b0' : '#e8c9a0';
  const o = dore ? { emissive: '#7a5a00' } : undefined;
  g.add(piece(G.boule, col, 0.28, 0.3, 0.24, 0, 0.3, 0, o));
  g.add(piece(G.boule, col, 0.24, 0.24, 0.24, 0, 0.72, 0, o));
  [-1, 1].forEach(s => {
    g.add(piece(G.boule, col, 0.09, 0.09, 0.09, s * 0.18, 0.92, 0, o));
    g.add(piece(G.boule, col, 0.09, 0.09, 0.09, s * 0.26, 0.32, 0.05, o));
  });
  g.add(piece(G.boule, clair, 0.1, 0.08, 0.06, 0, 0.66, 0.2));
  [-1, 1].forEach(s => g.add(boule('#1a1424', 0.035, s * 0.08, 0.78, 0.21)));
  g.add(piece(G.boule, '#ff5fa2', 0.08, 0.06, 0.06, 0, 0.5, 0.22));        /* petit nœud */
  return g;
}

export function coeur() {
  const s = new T.Shape();
  s.moveTo(0, -0.35);
  s.bezierCurveTo(-0.5, 0, -0.4, 0.4, 0, 0.2);
  s.bezierCurveTo(0.4, 0.4, 0.5, 0, 0, -0.35);
  const geo = new T.ExtrudeGeometry(s, { depth: 0.18, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2, curveSegments: 8 });
  geo.center();
  const m = new T.Mesh(geo, mat('#ff4d6d', { emissive: '#5a0010' }));
  const g = new T.Group(); g.add(m); m.position.y = 0.5;
  return g;
}

export function ballonRaye(r, c1, c2) {
  const g = new T.Group();
  const geo = new T.SphereGeometry(r, 16, 12);
  const cols = [], pos = geo.attributes.position;
  const a = new T.Color(c1), b = new T.Color(c2);
  for (let i = 0; i < pos.count; i++) {
    const ang = Math.atan2(pos.getZ(i), pos.getX(i));
    const c = Math.floor((ang + Math.PI) / (Math.PI / 3)) % 2 ? a : b;
    cols.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new T.Float32BufferAttribute(cols, 3));
  g.add(new T.Mesh(geo, new T.MeshToonMaterial({ vertexColors: true, gradientMap: rampe() })));
  return g;
}

export function gateau() {
  const g = new T.Group();
  g.add(piece(G.tube, '#f6d8a8', 0.22, 0.16, 0.22, 0, 0, 0));
  g.add(piece(G.tube, '#ff8fb8', 0.23, 0.06, 0.23, 0, 0.1, 0));
  g.add(boule('#e8232b', 0.07, 0, 0.18, 0));
  return g;
}

/* =========================================================
   PIÈGES de Little Cabana
   ========================================================= */
export function plot() {
  const g = new T.Group();
  g.add(piece(G.cone, '#ff7a1a', 0.3, 0.8, 0.3, 0, 0.42, 0));
  g.add(piece(G.tube, '#ffffff', 0.2, 0.12, 0.2, 0, 0.5, 0));
  g.add(boite('#ff7a1a', 0.7, 0.06, 0.7, 0, 0.03, 0));
  return g;
}
export function camionJouet(col) {
  const g = new T.Group();
  col = col || '#e8232b';
  g.add(boite(col, 1.5, 0.5, 0.7, 0, 0.45, 0));
  g.add(boite(col, 0.5, 0.45, 0.66, -0.55, 0.9, 0));
  g.add(boite('#a8d8ff', 0.05, 0.3, 0.5, -0.81, 0.92, 0));
  g.add(boite('#c9ccd1', 1.0, 0.06, 0.2, 0.25, 0.78, 0));                  /* échelle */
  g.add(boule('#5aa9ff', 0.09, -0.55, 1.18, 0));                          /* gyrophare */
  [-0.5, 0.5].forEach(x => [-0.36, 0.36].forEach(z => {
    const r = piece(G.tube, '#1d1f26', 0.2, 0.12, 0.2, x, 0.2, z); r.rotation.x = Math.PI / 2; g.add(r);
  }));
  g.userData.gyro = g.children[4];
  return g;
}
export function avionPapier() {
  const g = new T.Group();
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute([
    0.6, 0, 0, -0.5, 0, 0.45, -0.5, 0.05, 0,
    0.6, 0, 0, -0.5, 0.05, 0, -0.5, 0, -0.45,
    0.6, 0, 0, -0.5, 0.05, 0, -0.5, -0.2, 0], 3));
  geo.computeVertexNormals();
  const m = new T.Mesh(geo, new T.MeshToonMaterial({ color: '#ffffff', side: T.DoubleSide, gradientMap: rampe() }));
  g.add(m);
  return g;
}
export function peluche() {
  const g = new T.Group();
  const col = ['#9b6bff', '#2fc4b2', '#ff8fb8'][Math.floor(Math.random() * 3)];
  g.add(piece(G.boule, col, 0.35, 0.32, 0.32, 0, 0.32, 0));
  g.add(boule(col, 0.25, 0, 0.75, 0));
  [-1, 1].forEach(s => { g.add(boule(col, 0.1, s * 0.2, 0.98, 0)); g.add(boule('#1a1424', 0.04, s * 0.09, 0.8, 0.22)); });
  return g;
}
export function bouee() {
  const g = new T.Group();
  const t = new T.Mesh(new T.TorusGeometry(0.4, 0.17, 10, 20), mat('#ff4d6d'));
  t.position.y = 0.6; g.add(t);
  return g;
}
export function trampoline() {
  const g = new T.Group();
  g.add(piece(G.tube, '#2f6fd8', 0.75, 0.12, 0.75, 0, 0.3, 0));
  g.add(piece(G.tube, '#1d1f26', 0.62, 0.13, 0.62, 0, 0.31, 0));
  [0, 1, 2, 3].forEach(i => { const a = i * Math.PI / 2 + 0.6; g.add(piece(G.tube, '#c9ccd1', 0.04, 0.3, 0.04, Math.cos(a) * 0.62, 0.12, Math.sin(a) * 0.62)); });
  g.userData.toile = g.children[1];
  return g;
}

/* Bloc « ! » qu'on tape avec la tête */
export function blocBouton() {
  const g = new T.Group();
  g.add(boite('#ffd23f', 0.9, 0.9, 0.9, 0, 0, 0));
  const t = pancarte('!', '#ffd23f', '#3a2440', 0.8);
  t.scale.set(0.4, 1.6, 1); t.position.z = 0.46; g.add(t);
  return g;
}
export function porteGarage(col) {
  const g = new T.Group();
  [-1, 1].forEach(s => g.add(boite('#8a8f98', 0.4, 3.4, 0.35, 0, 1.7, s * 1.35)));
  g.add(boite('#5a5f68', 0.5, 0.45, 3.1, 0, 3.55, 0));
  const volet = new T.Group();
  for (let i = 0; i < 6; i++) volet.add(boite(i % 2 ? col : '#ffffff', 0.15, 0.55, 2.4, 0, 0.28 + i * 0.55, 0));
  g.add(volet);
  g.userData.volet = volet;
  return g;
}
export function caisse() {
  const g = new T.Group();
  g.add(boite('#d9a066', 1, 1, 1, 0, 0.5, 0));
  g.add(boite('#b07a40', 1.02, 0.12, 1.02, 0, 0.5, 0));
  return g;
}
export function cloche() {
  const g = new T.Group();
  g.add(piece(G.cone, '#ffd23f', 0.42, 0.55, 0.42, 0, 0, 0, { emissive: '#5a4000' }));
  g.add(boule('#ffd23f', 0.1, 0, -0.32, 0));
  g.add(piece(G.tube, '#8a8f98', 0.03, 3, 0.03, 0, 1.7, 0));
  return g;
}

/* Bloc jouet (plateforme) avec une lettre */
export function blocJouet(l, col, lettre) {
  const g = new T.Group();
  g.add(boite(col, l, 0.8, 1.6, 0, -0.4, 0));
  if (lettre) for (let i = 0; i < Math.floor(l); i++) {
    const p = pancarte(lettre[i % lettre.length], col, '#ffffff', 0.7);
    p.scale.y = 4; p.position.set(-l / 2 + 0.5 + i, -0.4, 0.81); g.add(p);
  }
  return g;
}

/* =========================================================
   DÉCORS
   ========================================================= */
export function maison(larg, haut, col, toit, nom) {
  const g = new T.Group();
  g.add(boite(col, larg, haut, 3, 0, haut / 2, 0));
  const t = piece(G.cone, toit, larg * 0.75, 1.6, 2.2, 0, haut + 0.8, 0);
  t.geometry = new T.ConeGeometry(1, 1, 4); t.rotation.y = Math.PI / 4; t.scale.set(larg * 0.75, 1.6, 2.2);
  g.add(t);
  g.add(boite('#7a4a2a', 1, 1.8, 0.1, 0, 0.9, 1.52));
  [-1, 1].forEach(s => { if (larg > 3) g.add(boite('#bfe6ff', 0.9, 0.8, 0.1, s * larg * 0.3, haut * 0.6, 1.52)); });
  if (nom) { const p = pancarte(nom, '#fff8ee', '#3a2440', Math.min(larg * 0.9, 4)); p.position.set(0, haut - 0.45, 1.56); g.add(p); }
  return g;
}
export function arbre(h) {
  const g = new T.Group();
  g.add(piece(G.tube, '#8a5a34', 0.18, h * 0.5, 0.18, 0, h * 0.25, 0));
  g.add(boule('#5bbf6a', h * 0.32, 0, h * 0.62, 0));
  g.add(boule('#7bd389', h * 0.22, h * 0.15, h * 0.8, 0.1));
  return g;
}
export function guirlande(l, h) {
  const g = new T.Group();
  const cols = ['#ff5fa2', '#ffd23f', '#5aa9ff', '#7bd389', '#9b6bff'];
  const tri = new T.ConeGeometry(0.18, 0.4, 3);
  for (let i = 0; i <= l; i += 0.6) {
    const m = new T.Mesh(tri, mat(cols[Math.round(i / 0.6) % 5]));
    const f = i / l; m.position.set(i - l / 2, h - Math.sin(f * Math.PI) * 0.5, 0); m.rotation.x = Math.PI;
    g.add(m);
  }
  return g;
}
export function ballonFete(col) {
  const g = new T.Group();
  g.add(piece(G.boule, col, 0.35, 0.42, 0.35, 0, 0, 0));
  g.add(piece(G.tube, '#ffffff', 0.01, 1.2, 0.01, 0, -1, 0));
  return g;
}

/* =========================================================
   BOSS : Le Grand Chef Bougon
   ========================================================= */
export function chefBougon() {
  const g = new T.Group();
  const corps = new T.Group(); g.add(corps);
  corps.add(piece(G.boule, '#f6efe4', 1.4, 1.5, 1.2, 0, 1.6, 0));                  /* gros ventre (veste de chef) */
  [0.4, 0.9, 1.4].forEach(y => corps.add(boule('#3a2440', 0.08, 0.35, y + 0.5, 1.12)));
  corps.add(piece(G.tube, '#e8423f', 1.3, 0.25, 1.1, 0, 2.6, 0));                 /* foulard */
  const tete = new T.Group(); tete.position.y = 3.35; corps.add(tete);
  tete.add(piece(G.boule, '#f1c9a5', 0.85, 0.8, 0.8));
  [-1, 1].forEach(s => {
    tete.add(boule('#ffffff', 0.2, s * 0.3, 0.12, 0.7));
    const p = boule('#1a1424', 0.1, s * 0.3, 0.1, 0.86); tete.add(p);
    const sourcil = boite('#3a2414', 0.4, 0.09, 0.08, s * 0.3, 0.38, 0.78); sourcil.rotation.z = s * -0.35; tete.add(sourcil);
    const mous = piece(G.capsule, '#3a2414', 0.22, 0.5, 0.22, s * 0.35, -0.22, 0.75); mous.rotation.z = s * 1.2; tete.add(mous);
  });
  tete.add(boule('#e89a7a', 0.18, 0, -0.02, 0.86));                                /* nez */
  const toque = new T.Group(); toque.position.y = 0.7; tete.add(toque);
  toque.add(piece(G.tube, '#ffffff', 0.62, 0.6, 0.62, 0, 0.25, 0));
  [-0.4, 0, 0.4].forEach((x, i) => toque.add(boule('#ffffff', 0.45, x, 0.75 + (i === 1 ? 0.15 : 0), 0)));
  const cible = new T.Mesh(new T.TorusGeometry(0.85, 0.09, 8, 28), new T.MeshBasicMaterial({ color: '#ff3d8b' }));
  cible.position.set(0, 0.6, 0.2); cible.visible = false; toque.add(cible);
  const bras = [];
  [-1, 1].forEach(s => {
    const piv = new T.Group(); piv.position.set(s * 1.3, 2.3, 0);
    piv.add(piece(G.capsule, '#f6efe4', 0.4, 0.9, 0.4, s * 0.2, -0.5, 0));
    piv.add(boule('#f1c9a5', 0.24, s * 0.3, -1.1, 0));
    corps.add(piv); bras.push(piv);
  });
  /* louche dans la main droite */
  const louche = new T.Group(); louche.position.set(0.3, -1.2, 0.2);
  louche.add(piece(G.tube, '#c9ccd1', 0.04, 1.2, 0.04, 0, 0.5, 0));
  louche.add(piece(G.boule, '#c9ccd1', 0.22, 0.12, 0.22, 0, -0.1, 0));
  bras[1].add(louche);
  [-1, 1].forEach(s => corps.add(piece(G.capsule, '#2b3550', 0.45, 0.4, 0.45, s * 0.55, 0.3, 0)));
  /* étoiles quand il a la tête qui tourne */
  const etoiles = new T.Group(); etoiles.position.y = 4.6; etoiles.visible = false;
  for (let i = 0; i < 5; i++) {
    const e = piece(G.boulePetite, '#ffd23f', 0.13, 0.13, 0.13, Math.cos(i * 1.256) * 0.9, 0, Math.sin(i * 1.256) * 0.9, { emissive: '#806000' });
    etoiles.add(e);
  }
  corps.add(etoiles);
  g.userData = { corps, tete, toque, cible, bras, etoiles };
  return g;
}
export function tomate() {
  const g = new T.Group(), r = new T.Group(); r.position.y = 0.36; g.add(r);
  r.add(piece(G.boule, '#e8232b', 0.38, 0.34, 0.38, 0, 0, 0));
  r.add(piece(G.cone, '#2fae5a', 0.14, 0.12, 0.14, 0, 0.36, 0));
  return g;
}
export function assiette() {
  const g = new T.Group();
  g.add(piece(G.tube, '#ffffff', 0.42, 0.06, 0.42, 0, 0, 0));
  g.add(piece(G.tube, '#5aa9ff', 0.3, 0.07, 0.3, 0, 0, 0));
  return g;
}
export function gateauGeant() {
  const g = new T.Group();
  g.add(piece(G.tube, '#f6d8a8', 1.2, 0.7, 1.2, 0, 0, 0));
  g.add(piece(G.tube, '#ff8fb8', 1.25, 0.2, 1.25, 0, 0.4, 0));
  g.add(piece(G.tube, '#f6d8a8', 0.8, 0.6, 0.8, 0, 0.8, 0));
  g.add(piece(G.tube, '#ffffff', 0.85, 0.15, 0.85, 0, 1.15, 0));
  g.add(boule('#e8232b', 0.2, 0, 1.4, 0));
  return g;
}

/* Arche « MINI-JEU » au-dessus du chemin */
export function archeMini(emoji) {
  const g = new T.Group();
  [-1, 1].forEach(s => g.add(piece(G.tube, '#9b6bff', 0.12, 3.6, 0.12, 0, 1.8, s * 1.6)));
  const p = pancarte(emoji + ' MINI-JEU', '#ffd23f', '#3a2440', 3.4);
  p.position.set(0, 3.4, 0); p.rotation.y = Math.PI / 2 - 0.45;
  g.add(p);
  [-1, 1].forEach(s => g.add(boule('#ff5fa2', 0.22, 0, 3.7, s * 1.6)));
  return g;
}
/* Drapeau : on repartira d'ici si on n'a plus de cœurs */
export function drapeau() {
  const g = new T.Group();
  g.add(piece(G.tube, '#c9ccd1', 0.06, 2.6, 0.06, 0, 1.3, -1.4));
  const tissu = boite('#ff4d6d', 0.9, 0.55, 0.04, 0.45, 0.5, -1.4);
  g.add(tissu);
  g.userData.tissu = tissu;
  return g;
}

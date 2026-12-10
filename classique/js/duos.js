/* =========================================================
   MODE DUO 👥 : on part en balade à deux !
   Le premier choisi court devant (c'est lui qui touche les
   pièges), le deuxième le suit juste derrière.
   Un duo réunit les pouvoirs des deux personnages
   ET reçoit une SPÉCIALITÉ rien qu'à lui.
   ✏️ Pour inventer une spécialité : ajoute une ligne dans
   SPECIAUX (les deux prénoms dans l'ordre alphabétique).
   ========================================================= */
window.PB = window.PB || {};

PB.duos = {
  /* Spécialités possibles :
       bouclier: n       = n chocs absorbés sans perdre de ❤️
       sautsMax: 3       = triple saut
       coeurDoudous: n   = +1 ❤️ tous les n doudous
       recharge: s       = un objet à lancer revient toutes les s secondes
       pointsDoudou, aimant, vitesse, saut, coeursBonus, armeDepart = comme les personnages */
  SPECIAUX: {
    'maman+papa':     { nom: 'Les parents 💞', desc: 'Câlin magique : +1 ❤️ tous les 15 doudous', coeurDoudous: 15 },
    'fiston+maman':   { nom: 'Câlin de Maman 🤗', desc: 'Bouclier de bisous : 2 chocs sans perdre de ❤️', bouclier: 2 },
    'gaby+gigi':      { nom: 'Papy et Mamie 👵👴', desc: 'Doudous = 3× plus de points', pointsDoudou: 3 },
    'arthur+martial': { nom: 'Allez Lens ! 🔴🟡', desc: 'Un ballon ⚽ revient toutes les 6 secondes', recharge: 6, armeDepart: { type: 'foot', n: 3, emoji: '⚽' } },
    'arthur+issa':    { nom: 'Les footeux ⚽', desc: '6 ballons au départ, un de plus toutes les 8 secondes', recharge: 8, armeDepart: { type: 'foot', n: 6, emoji: '⚽' } },
    'lili+martial':   { nom: 'Tonton et Tatie 🦘', desc: 'Triple saut !', sautsMax: 3 },
    'lili+sofia':     { nom: 'Les sportives 🏅', desc: 'Triple saut + 1 choc absorbé', sautsMax: 3, bouclier: 1 },
    'marieange+noel': { nom: 'Les gourmands 🍪🎁', desc: 'Aimant géant + 5 étoiles ✨ à lancer', aimant: 90, armeDepart: { type: 'sort', n: 5, emoji: '✨' } },
    'gaby+maman':     { nom: 'Les reines des bisous 😘', desc: 'Bouclier : 3 chocs sans perdre de ❤️', bouclier: 3 },
    'gigi+papa':      { nom: 'Les blagueurs 😄', desc: 'Fou rire : +1 ❤️ tous les 20 doudous, doudous ×2', coeurDoudous: 20, pointsDoudou: 2 },
    'fiston+noel':    { nom: 'La magie de Noël 🎄', desc: 'Une étoile ✨ revient toutes les 7 secondes', recharge: 7, armeDepart: { type: 'sort', n: 2, emoji: '✨' } },
    'arthur+fiston':  { nom: 'Les cousins 👦👦', desc: 'Triple saut + aimant à doudous', sautsMax: 3, aimant: 50 },
    'issa+sofia':     { nom: 'Les champions 🏆', desc: 'Super rapides + 4 ballons ⚽', vitesse: 1.2, armeDepart: { type: 'foot', n: 4, emoji: '⚽' } }
  },
  /* et pour tous les autres duos : selon qui part ensemble */
  PAR_TYPE: {
    'adulte+enfant': { nom: 'Sur les épaules 🧒', desc: 'Double saut + 1 choc absorbé', doubleSaut: true, bouclier: 1 },
    'enfant+enfant': { nom: 'Les copains 🤝', desc: 'Aimant à doudous + plus rapides', aimant: 55, vitesse: 1.12 },
    'adulte+adulte': { nom: 'Main dans la main 🤝', desc: 'Bouclier : 2 chocs sans perdre de ❤️', bouclier: 2 }
  },

  geo(id) { return id === 'papa' ? 'adulte' : id === 'fiston' ? 'enfant' : (PB.CARTES.find(k => k.id === id) || {}).geo || 'adulte'; },
  /* identifiant d'un duo : « devant+derrière » (Papa + Fiston garde son dessin à dos de Papa) */
  id(a, b) { return (a === 'papa' && b === 'fiston') || (a === 'fiston' && b === 'papa') ? 'duo' : a + '+' + b; },
  specialite(a, b) {
    const cle = [a, b].sort().join('+');
    if (cle === 'fiston+papa') return { nom: 'Papa porte Fiston 🎒', desc: PB.CONFIG.PERSOS.duo.desc };
    return this.SPECIAUX[cle] || this.PAR_TYPE[[this.geo(a), this.geo(b)].sort().join('+')];
  },

  /* fabrique le personnage « duo » : les meilleurs pouvoirs des deux + la spécialité */
  creer(a, b) {
    const id = a + '+' + b, P = PB.CONFIG.PERSOS;
    if (P[id]) return P[id];
    const A = P[a], B = P[b], sp = this.specialite(a, b);
    const d = {
      duoDe: [a, b], nom: A.nom + ' + ' + B.nom, specialite: sp, desc: sp.nom + ' : ' + sp.desc,
      larg: A.larg, haut: A.haut, baisser: true,                         /* c'est celui de devant qui compte */
      saut: Math.max(A.saut, B.saut), vitesse: Math.max(A.vitesse, B.vitesse),
      coeursBonus: Math.min(2, A.coeursBonus + B.coeursBonus),
      doubleSaut: A.doubleSaut || B.doubleSaut,
      aimant: Math.max(A.aimant || 0, B.aimant || 0) || undefined,
      pointsDoudou: Math.max(A.pointsDoudou || 1, B.pointsDoudou || 1),
      invincible: Math.max(A.invincible || 1.5, B.invincible || 1.5)
    };
    const armes = [A.armeDepart, B.armeDepart].filter(Boolean);
    if (armes.length === 2 && armes[0].type === armes[1].type) d.armeDepart = Object.assign({}, armes[0], { n: armes[0].n + armes[1].n });
    else if (armes.length) d.armeDepart = armes.sort((x, y) => y.n - x.n)[0];
    for (const k of ['bouclier', 'sautsMax', 'coeurDoudous', 'recharge', 'armeDepart']) if (sp[k]) d[k] = sp[k];
    for (const k of ['pointsDoudou', 'aimant', 'vitesse']) if (sp[k]) d[k] = Math.max(d[k] || 0, sp[k]);
    if (sp.doubleSaut || sp.sautsMax) d.doubleSaut = true;
    return (P[id] = d);
  }
};

/* un duo est jouable si ses deux personnages le sont */
const dispoAvantDuos = PB.jeu.persoDispo;
PB.jeu.persoDispo = function (id) {
  if (!id || id.indexOf('+') < 0) return dispoAvantDuos.call(this, id);
  const [a, b] = id.split('+');
  if (a === b || !dispoAvantDuos.call(this, a) || !dispoAvantDuos.call(this, b)) return false;
  PB.duos.creer(a, b);
  return true;
};

/* au départ : on prépare le bouclier, les cœurs bonus et les recharges */
const demarrerAvantDuos = PB.jeu.demarrer;
PB.jeu.demarrer = function (etape) {
  demarrerAvantDuos.call(this, etape);
  const P = this.partie;
  if (!P) return;
  P.bouclier = P.perso.bouclier || 0;
  P.duoDoudous = 0; P.duoRecharge = 0;
  const sp = P.perso.specialite || (P.id === 'duo' && PB.duos.specialite('papa', 'fiston'));
  if (sp) P.textes.push({ x: P.p.x + 30, y: 60, txt: '👥 ' + sp.nom.toUpperCase(), vie: 2.5, col: '#ffe066' });
};

/* le bouclier prend le choc à la place d'un ❤️ */
PB.jeu.bouclier = function (P) {
  if (!P.bouclier) return false;
  const p = P.p;
  P.bouclier--; p.inv = 1.2; P.secousse = 0.15;
  PB.audio.jouer('blip');
  P.textes.push({ x: p.x, y: p.y - P.perso.haut - 10, txt: '🛡️ BOUCLIER ! (' + P.bouclier + ' restant' + (P.bouclier > 1 ? 's' : '') + ')', vie: 1.2, col: '#8fd3ff' });
  this.particules(P, p.x, p.y - P.perso.haut / 2, 10, ['#8fd3ff', '#ffffff']);
  return true;
};

/* chaque image : câlin magique (+1 ❤️ tous les n doudous) et recharge des objets à lancer */
const apresAvantDuos = PB.jeu.apresPhysique;
PB.jeu.apresPhysique = function (P, dt) {
  if (apresAvantDuos.call(this, P, dt)) return true;
  const D = P.perso, p = P.p;
  if (D.coeurDoudous && P.nbDoudous - P.duoDoudous >= D.coeurDoudous) {
    P.duoDoudous += D.coeurDoudous;
    if (P.coeurs < P.coeursMax) {
      P.coeurs++; PB.ui.hud(P, true); PB.audio.jouer('dore');
      P.textes.push({ x: p.x, y: p.y - D.haut - 10, txt: '💞 +1 ❤️', vie: 1.2, col: '#ff6b8b' });
    }
  }
  if (D.recharge && (P.duoRecharge += dt) >= D.recharge) {
    P.duoRecharge = 0;
    if (!P.arme || P.arme.n <= 0) P.arme = Object.assign({}, D.armeDepart, { n: 1 });
    else if (P.arme.n < 9) P.arme.n++;
    else return false;
    P.textes.push({ x: p.x, y: p.y - D.haut - 10, txt: '+1 ' + P.arme.emoji, vie: 0.9, col: '#ffffff' });
  }
  return false;
};

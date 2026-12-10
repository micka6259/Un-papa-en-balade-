/* =========================================================
   SOUS-NIVEAU BONUS 🐟 (derrière la petite porte de l'aquarium)
   On nage dans un grand bassin qui défile tout seul.
   - attrape le plus de doudous possible
   - ne reste pas coincé dans les algues 🌿 (sinon -1 ❤️)
   - ne te fais pas croquer par les piranhas !
   Au bout, on ressort juste après la porte.   ✏️ réglages :
   ========================================================= */
window.PB = window.PB || {};

PB.SOUS = {
  LONGUEUR: 2000,                                     /* longueur du bassin */
  VITESSE: { 1: 58, 2: 68, 3: 80 },                   /* vitesse du défilement (Facile, Normal, Difficile) */
  PASSAGE: { 1: 66, 2: 58, 3: 52 },                   /* hauteur du passage entre les algues */
  PIRANHAS: { 1: 0.5, 2: 0.8, 3: 1.2 },                 /* nombre de piranhas entre deux rideaux d'algues */
  HAUT: 14                                            /* haut de l'eau */
};

Object.assign(PB.jeu, {
  /* on touche la petite porte : on entre dans le sous-niveau */
  entrerPorte(P) {
    const p = P.p;
    for (const d of P.portes) {
      if (d.fait || p.x < d.x - 6 || !p.auSol || p.grimpe) continue;
      d.fait = true;
      P.sous = this.creerSous(P, d);
      P.particules = []; P.textes = [];
      PB.entree.saut = false; PB.entree.sautPresse = false; PB.entree.bas = false;
      PB.audio.jouer('ouvrir');
      PB.ui.annonce('🐟 Porte secrète ! Nage et attrape un max de doudous');
      return true;
    }
    return false;
  },

  creerSous(P, porte) {
    const S = PB.SOUS, C = PB.CONFIG, niv = P.diff.niveau;
    let graine = 7 + niv * 13;
    const hasard = () => { graine = (graine * 9301 + 49297) % 233280; return graine / 233280; };
    const passage = Math.max(S.PASSAGE[niv], P.perso.haut + 22);
    const algues = [], doudous = [], piranhas = [], rideaux = [];
    for (let x = 360; x < S.LONGUEUR - 250; x += 200 + Math.round(hasard() * 60)) {
      const centre = 50 + Math.round(hasard() * 70), haut = centre - passage / 2, bas = centre + passage / 2;
      rideaux.push({ x, centre });
      if (haut > S.HAUT + 8) algues.push({ x, w: 12, y0: S.HAUT, y1: haut, enHaut: true });
      algues.push({ x, w: 12, y0: bas, y1: C.SOL, enHaut: false });
      for (let k = -1; k <= 1; k++) doudous.push({ x: x + 6 + k * 18, y: centre, pris: false });
    }
    rideaux.forEach((r, i) => {                           /* doudous en vague entre deux rideaux */
      const suivant = rideaux[i + 1] || { x: S.LONGUEUR - 120, centre: 90 };
      for (let k = 1; k < 5; k++) {
        const x = r.x + (suivant.x - r.x) * k / 5;
        doudous.push({ x, y: r.centre + (suivant.centre - r.centre) * k / 5 + Math.sin(k * 1.4) * 14, pris: false });
      }
      let n = S.PIRANHAS[niv]; n = Math.floor(n) + (hasard() < n % 1 ? 1 : 0);
      for (let k = 0; k < n; k++) piranhas.push({ x: r.x + 70 + hasard() * 90, y0: 40 + hasard() * 80, amp: 10 + hasard() * 16, ph: hasard() * 6, vx: -18 - niv * 6, mange: false });
    });
    return {
      porte, t: 0, cam: 0, vitesse: S.VITESSE[niv], algues, doudous, piranhas, nb: 0, coince: 0,
      j: { x: 60, y: 100, vy: 0 }
    };
  },

  /* ---------------- mise à jour ---------------- */
  majSous(dt) {
    const P = this.partie, Q = P.sous, j = Q.j, C = PB.CONFIG, E = PB.entree, S = PB.SOUS, perso = P.perso;
    const hw = perso.larg / 2, h = perso.haut, M = C.POINTS, W = this.W;
    Q.t += dt;
    if (Q.t < 0.8) { PB.ui.hud(P, false); return; }        /* petite pause pour lire le titre */
    Q.cam = Math.min(S.LONGUEUR, Q.cam + Q.vitesse * dt);     /* le décor avance tout seul */
    const boite = (x, y) => ({ x: x - hw + 1, y: y - h + 2, w: perso.larg - 2, h: h - 3 });
    const dansAlgue = (x, y) => Q.algues.some(a => this.touche(boite(x, y), { x: a.x, y: a.y0, w: a.w, h: a.y1 - a.y0 }));

    /* nager : chaque appui = un coup de nageoire */
    if (E.sautPresse) { E.sautPresse = false; j.vy = -C.NAGE; PB.audio.jouer('bulle'); this.particules(P, j.x, j.y - h, 2, ['#d8f3ff', '#ffffff']); }
    j.vy = Math.min(j.vy + C.GRAVITE * 0.4 * dt, 90);
    let ny = Math.max(S.HAUT + h, Math.min(C.SOL, j.y + j.vy * dt));
    if (dansAlgue(j.x, ny)) { ny = j.y; j.vy = 0; }         /* les algues bloquent aussi en haut et en bas */
    j.y = ny;
    /* avancer avec le décor (et rattraper sa place) */
    const cible = Q.cam + W * 0.3;
    let nx = j.x + (Q.vitesse + Math.max(0, cible - j.x) * 1.5) * dt;
    if (dansAlgue(nx, j.y)) nx = j.x;                        /* bloqué par les algues */
    j.x = nx;
    /* coincé contre le bord de l'écran : -1 ❤️ et on est libéré devant le passage */
    if (j.x - hw < Q.cam + 2) {
      const a = Q.algues.filter(a => !a.enHaut && a.x + a.w > j.x - hw).sort((u, v) => u.x - v.x)[0];
      j.x = Q.cam + 40; j.vy = 0;
      if (a) { const haut = Q.algues.find(b => b.enHaut && b.x === a.x); j.y = Math.round(((haut ? haut.y1 : S.HAUT) + a.y0) / 2 + h / 2); }
      P.textes.push({ x: j.x, y: j.y - h - 8, txt: 'COINCE DANS LES ALGUES !', vie: 1.2, col: '#7dffa0' });
      if (this.blesserSous(P)) return;
    }
    /* doudous */
    const moi = boite(j.x, j.y);
    for (const d of Q.doudous) {
      if (d.pris || Math.abs(d.x - j.x) > 20) continue;
      if (this.touche(moi, { x: d.x - 5, y: d.y - 6, w: 10, h: 12 })) {
        d.pris = true; Q.nb++; P.nbDoudous++;
        P.combo = P.t - P.dernier < 1.0 ? Math.min(M.comboMax, P.combo + 1) : 1;
        P.dernier = P.t;
        const gain = Math.round(M.doudou * P.combo * P.diff.multi * (perso.pointsDoudou || 1));
        P.pts += gain;
        P.textes.push({ x: d.x, y: d.y - 10, txt: '+' + gain, vie: 0.7, col: '#ffffff' });
        PB.audio.jouer('doudou');
      }
    }
    /* piranhas */
    for (const f of Q.piranhas) {
      f.x += (f.mange ? -160 : f.vx) * dt;
      f.y = f.y0 + Math.sin(P.t * 2 + f.ph) * f.amp;
      if (f.mange || Math.abs(f.x - j.x) > 24) continue;
      if (this.touche(moi, { x: f.x - 5, y: f.y - 3, w: 10, h: 6 })) {
        f.mange = true;
        P.textes.push({ x: j.x, y: j.y - h - 8, txt: 'CROC !', vie: 1, col: '#ff6b6b' });
        if (this.blesserSous(P)) return;
      }
    }
    for (const q of P.particules) { q.vy -= 500 * dt; }       /* sous l'eau, les bulles montent */
    /* au bout du bassin : on ressort après la porte */
    if (j.x >= S.LONGUEUR - 60) this.sortirSous(P);
    PB.ui.hud(P, false);
  },

  /* -1 ❤️ (sauf si on clignote encore). Le bassin bonus ne fait jamais perdre la partie :
     au dernier cœur, on perd 3 doudous à la place. Renvoie toujours false. */
  blesserSous(P) {
    const p = P.p, Q = P.sous;
    PB.audio.jouer('aie'); P.secousse = 0.25; P.combo = 0;
    if (p.inv > 0 || this.bouclier(P)) return false;
    p.inv = P.perso.invincible || 1.5;
    if (P.coeurs > 1) P.coeurs--;
    else {
      const n = Math.min(3, Q.nb); Q.nb -= n; P.nbDoudous -= n;
      P.pts = Math.max(0, P.pts - n * PB.CONFIG.POINTS.doudou);
      P.textes.push({ x: Q.j.x, y: Q.j.y - 40, txt: '-' + n + ' DOUDOUS', vie: 1, col: '#ffb3c7' });
    }
    PB.ui.hud(P, true);
    return false;
  },

  sortirSous(P) {
    const Q = P.sous, p = P.p, C = PB.CONFIG;
    P.sous = null; P.particules = []; P.textes = [];
    p.x = Q.porte.x + 30; p.y = C.SOL; p.vy = 0; p.auSol = true; p.sur = null;
    PB.entree.saut = false; PB.entree.sautPresse = false;
    const bonus = Math.round(100 * P.diff.multi);
    P.pts += bonus;
    P.textes.push({ x: p.x + 20, y: C.SOL - 50, txt: 'BONUS +' + bonus, vie: 1.6, col: '#ffe066' });
    /* champion du bassin (au moins 2 doudous sur 3) : un cœur en cadeau */
    const champion = Q.nb >= Q.doudous.length * 2 / 3 && P.coeurs < P.coeursMax;
    if (champion) { P.coeurs++; P.textes.push({ x: p.x + 20, y: C.SOL - 64, txt: '+1 COEUR', vie: 1.6, col: '#ff6b8b' }); }
    PB.audio.jouer(champion ? 'dore' : 'ouvrir');
    PB.ui.annonce('🐟 Sortie ! ' + Q.nb + ' / ' + Q.doudous.length + ' doudous' + (champion ? ' · champion : +1 ❤️' : ''));
    PB.ui.hud(P, true);
  },

  /* ---------------- dessin ---------------- */
  dessinerSous(c) {
    const P = this.partie, Q = P.sous, j = Q.j, W = this.W, H = this.H, C = PB.CONFIG, S = PB.SOUS, D = PB.decors, t = P.t;
    const cam = Math.round(Q.cam);
    D.c = c; const R = D.R.bind(D);
    c.save();
    if (P.secousse > 0) c.translate(Math.round((Math.random() - 0.5) * 3), Math.round((Math.random() - 0.5) * 3));
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3fb0d8'); g.addColorStop(1, '#0a2f5e');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let k = 0; k < 5; k++) {                                   /* rayons de lumière */
      const rx = ((k * 90 - cam * 0.2) % (W + 60) + W + 60) % (W + 60) - 30;
      c.fillStyle = 'rgba(255,255,255,0.07)'; c.beginPath(); c.moveTo(rx, 0); c.lineTo(rx + 12, 0); c.lineTo(rx + 40, C.SOL); c.lineTo(rx + 24, C.SOL); c.fill();
    }
    for (let x = Math.floor(cam * 0.4 / 60) * 60; x - cam * 0.4 < W + 60; x += 60) {   /* rochers au loin */
      const sx = x - cam * 0.4, hh = 20 + ((x / 60) % 3) * 10;
      R(sx, C.SOL - hh, 50, hh, '#1c4f6e'); R(sx + 6, C.SOL - hh - 4, 30, 4, '#24607f');
    }
    R(0, C.SOL, W, H - C.SOL, '#e6d3a0');                         /* le sable */
    for (let x = -(cam % 9); x < W; x += 9) R(x, C.SOL + 5 + ((x + cam) * 7 % 18 + 18) % 18, 3, 1, '#cdb87f');
    R(0, S.HAUT - 2, W, 2, 'rgba(230,248,255,0.8)');               /* la surface */
    /* algues (rideaux qui bloquent) */
    for (const a of Q.algues) {
      const sx = a.x - cam;
      if (sx < -20 || sx > W + 20) continue;
      for (let y = a.y0; y < a.y1; y += 3) {
        const o = Math.sin(t * 2 + y * 0.15 + a.x) * 2;
        R(sx + o, y, a.w, 3, (Math.floor(y / 3) % 3) ? (a.enHaut ? '#2a7a48' : '#2f9a5a') : '#3fbf6a');
      }
      R(sx + 2, a.enHaut ? a.y1 - 3 : a.y0, a.w - 4, 3, '#7dffa0');
    }
    const sortie = S.LONGUEUR - 40 - cam;                             /* la sortie au bout du bassin */
    if (sortie < W + 30) {
      R(sortie - 16, S.HAUT, 32, C.SOL - S.HAUT, '#ffd23f'); R(sortie - 12, S.HAUT + 4, 24, C.SOL - S.HAUT - 4, '#8fe3ff');
      D.texte('SORTIE', sortie, S.HAUT + 12, 5, '#16406e');
    }
    for (const d of Q.doudous) if (!d.pris && d.x - cam > -10 && d.x - cam < W + 10) PB.sprites.doudou(c, d.x - cam, d.y, false, t);
    for (const f of Q.piranhas) if (f.x - cam > -20 && f.x - cam < W + 20) PB.sprites.piranha(c, Math.round(f.x - cam), Math.round(f.y), t + f.ph);
    if (!(P.p.inv > 0 && Math.floor(t * 14) % 2)) {
      PB.sprites.plongeur = true;
      PB.sprites.joueur(c, P.id, Math.round(j.x - cam), Math.round(j.y), Math.floor(t * 10) % 4, 'saut', P.tenue);
      PB.sprites.plongeur = false;
    }
    for (const q of P.particules) R(q.x - cam, q.y, 2, 2, q.col);
    for (const q of P.textes) D.texte(q.txt, q.x - cam, q.y, 6, q.col);
    /* barre de progression et titre */
    R(W / 2 - 60, 22, 120, 4, 'rgba(0,0,0,0.3)'); R(W / 2 - 60, 22, 120 * Math.min(1, j.x / S.LONGUEUR), 4, '#ffd23f');
    D.texte('SORTIE', W / 2 + 76, 24, 5, '#ffffff');
    if (Q.t < 2.2) {
      R(0, 52, W, 34, 'rgba(10,30,60,0.6)');
      D.texte('BASSIN SECRET !', W / 2, 62, 8, '#ffe066');
      D.texte('ATTRAPE LES DOUDOUS', W / 2, 76, 6, '#ffffff');
    }
    c.restore();
  }
});

/* piranha : gris, ventre rouge, grandes dents (tourné vers la gauche) */
PB.sprites.piranha = function (c, x, y, t) {
  this.c = c; const R = this.R.bind(this), b = Math.floor(t * 6) % 2;
  R(x - 6, y - 4, 12, 8, '#8a96a3'); R(x - 5, y + 1, 10, 3, '#e8402b');
  R(x + 6, y - 3 + b, 3, 6, '#6f7b88'); R(x - 1, y - 6, 4, 2, '#6f7b88');
  R(x - 8, y - 2, 3, 4 + b, '#8a96a3');
  R(x - 8, y + 1, 1, 1, '#ffffff'); R(x - 6, y + 1, 1, 1, '#ffffff');
  R(x - 4, y - 2, 2, 2, '#ffd23f'); R(x - 4, y - 2, 1, 1, '#1d1f26');
};

/* la petite porte du sous-niveau (dans le niveau normal) */
PB.decors.porteSous = function (c, x, sol, fait, t) {
  this.c = c; const R = this.R.bind(this);
  R(x - 13, sol - 40, 26, 40, '#5b6b7a'); R(x - 11, sol - 38, 22, 38, fait ? '#1d2433' : '#2f8fd8');
  c.strokeStyle = '#c9d6e0'; c.lineWidth = 2; c.beginPath(); c.arc(x, sol - 24, 6, 0, Math.PI * 2); c.stroke();
  if (!fait) {
    R(x - 4, sol - 26, 8, 4, '#8fd0f5');
    R(x + 6, sol - 14, 2, 3, '#ffd23f');
    for (let k = 0; k < 3; k++) R(x - 6 + k * 6, sol - 46 - ((t * 20 + k * 9) % 18), 2, 2, 'rgba(255,255,255,0.8)');
    R(x - 18, sol - 54, 36, 9, '#ffd23f');
    this.texte('BONUS', x, sol - 49, 5, '#16406e');
  }
};

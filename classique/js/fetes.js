/* =========================================================
   NIVEAU 2 : LES FÊTES 🎉 — les petites actions spéciales  ✏️
   (les décors et les ennemis sont dans noel.js, halloween.js, paques.js)

   Dans les données d'une étape (niveaux.js) on peut mettre :
     glisses      = pistes de SNOWBOARD 🏂 [{x, w}]
                    (bonus 'snowboard' juste avant : on file à toute vitesse ;
                     sans lui, on s'enfonce dans la poudreuse et on va lentement)
                    ⬇ en l'air sur le snowboard = une FIGURE (points en plus)
     vols         = RAVINS à traverser sur le BALAI de sorcière 🧹 [{x, w}]
                    (bonus 'balai' juste avant ; touche l'écran pour monter ;
                     les ronces au fond piquent ; sans balai, on tombe)
     zone.noir    = couloir tout NOIR 🌑 : on ne voit qu'autour de soi
                    (la lanterne 🏮, bonus 'lanterne', éclaire bien plus loin)
     geants       = ŒUFS GÉANTS en chocolat 🍫 [{x}] : on s'arrête devant
                    et on TAPE vite pour le casser (surprise à l'intérieur)
     oeufsCaches  = petits ŒUFS cachés 🥚 [{x, h}] pour la chasse aux œufs
   ========================================================= */
window.PB = window.PB || {};

Object.assign(PB.CONFIG, {
  SNOWBOARD: 1.45,     // on va 1,45 fois plus vite sur le snowboard
  POUDREUSE: 0.65,     // … et bien moins vite à pied dans la neige
  OEUF_COUPS: 8,       // nombre de tapes pour casser l'œuf géant
  LANTERNE: 78,        // rayon de lumière avec la lanterne
  NUIT: 42             // rayon de lumière sans la lanterne
});

/* ---------------- au départ de la partie ---------------- */
const demarrerAvantFetes = PB.jeu.demarrer;
PB.jeu.demarrer = function (etape) {
  demarrerAvantFetes.call(this, etape);
  const P = this.partie, niv = P.niv, copie = l => (l || []).map(k => Object.assign({}, k));
  Object.assign(P, {
    glisses: copie(niv.glisses), snowboard: false, dansGlisse: false, figure: null, nbFigures: 0,
    vols: copie(niv.vols), balai: false, dansVol: false,
    lanterne: false, dansNoir: false,
    geants: copie(niv.geants).map(g => Object.assign(g, { fait: false, coups: 0, t: 0 })), casse: null,
    oeufsCaches: copie(niv.oeufsCaches).map(o => Object.assign(o, { pris: false })), nbOeufs: 0
  });
  PB.ui.hud(P, true);
};

Object.assign(PB.jeu, {
  dansZone(l, x) { return (l || []).find(k => x > k.x && x < k.x + k.w); },
  zoneIci(P, x) { return P.niv.zones.find(z => x >= z.de && x < z.a); },

  /* snowboard : plus vite ; dans la poudreuse sans planche : plus lent */
  allure(P) {
    if (!this.dansZone(P.glisses, P.p.x)) return 1;
    return P.snowboard ? PB.CONFIG.SNOWBOARD : PB.CONFIG.POUDREUSE;
  },
  /* sur le balai, au-dessus d'un ravin : on vole comme on nage */
  vole(P) { return !!(P.balai && this.dansZone(P.vols, P.p.x)); },

  /* -1 ❤️ (sauf si on clignote) ; renvoie true si la partie est perdue */
  blesser(P, txt) {
    const p = P.p;
    PB.audio.jouer('aie'); P.secousse = 0.25; P.combo = 0;
    if (txt) P.textes.push({ x: p.x, y: p.y - P.perso.haut - 10, txt, vie: 1.2, col: '#ff6b8b' });
    if (p.inv > 0 || this.bouclier(P)) return false;
    P.coeurs--; p.inv = P.perso.invincible || 1.5; PB.ui.hud(P, true);
    if (P.coeurs > 0) return false;
    this.terminer(false);
    return true;
  },

  /* ŒUF GÉANT : on s'arrête devant et on tape vite pour le casser */
  avantPhysique(P, dt) {
    const p = P.p, C = PB.CONFIG, E = PB.entree;
    if (P.casse) {
      const g = P.casse;
      g.t += dt; p.vy = 0;
      if (E.sautPresse) {
        E.sautPresse = false; g.coups++;
        PB.audio.jouer('crac'); P.secousse = 0.08;
        this.particules(P, g.x, C.SOL - 18 - Math.random() * 20, 4, ['#6b3a1e', '#a8703c', '#ffd23f']);
        if (g.coups >= C.OEUF_COUPS) this.ouvrirOeuf(P, g);
      }
      return true;
    }
    for (const g of P.geants) {
      if (g.fait || !p.auSol || p.x < g.x - 24 || p.x > g.x) continue;
      p.x = g.x - 24; P.casse = g; g.t = 0;
      E.sautPresse = false; E.saut = false;
      PB.audio.jouer('ouvrir');
      PB.ui.annonce('🍫 Un œuf géant en chocolat ! TAPE vite pour le casser');
      return true;
    }
    return false;
  },
  ouvrirOeuf(P, g) {
    const C = PB.CONFIG, rapide = g.t < 3;
    g.fait = true; P.casse = null;
    let gain = Math.round((rapide ? 150 : 100) * P.diff.multi);
    P.pts += gain;
    let txt = '🍫 Surprise ! +' + gain + (rapide ? ' (super rapide !)' : '');
    if (P.coeurs < P.coeursMax) { P.coeurs++; txt += ' · +1 ❤️'; }
    this.donnerArme(P, { type: 'choco', n: 3, emoji: '🍫' });
    txt += ' · 3 œufs à lancer';
    PB.ui.annonce(txt);
    P.textes.push({ x: g.x, y: C.SOL - 70, txt: 'CRAC ! +' + gain, vie: 1.6, col: '#ffe066' });
    this.particules(P, g.x, C.SOL - 30, 26, ['#6b3a1e', '#ff7fbf', '#ffd23f', '#7bd389', '#5aa9ff', '#ffffff']);
    PB.audio.jouer('dore');
    PB.ui.hud(P, true);
  },

  /* chaque image, après les sauts et les chutes */
  apresPhysique(P, dt) {
    const p = P.p, C = PB.CONFIG, E = PB.entree;

    /* --- piste de snowboard --- */
    const g = this.dansZone(P.glisses, p.x);
    if (g && !P.dansGlisse) {
      P.dansGlisse = true;
      PB.ui.annonce(P.snowboard ? '🏂 Descente ! Saute sur les tremplins · ⬇ en l\'air = figure' : '❄️ Pas de snowboard : on s\'enfonce dans la neige…');
    } else if (!g && P.dansGlisse) {
      P.dansGlisse = false; P.figure = null;
      if (P.snowboard) { P.snowboard = false; P.textes.push({ x: p.x, y: p.y - 44, txt: 'SNOWBOARD RANGE', vie: 1.2, col: '#bfe7ff' }); }
    }
    if (g && P.snowboard) {
      if (p.auSol && Math.random() < 0.6) {
        P.particules.push({ x: p.x - 6, y: p.y - 1, vx: -60 - Math.random() * 60, vy: -40 - Math.random() * 60, vie: 0.5, col: '#ffffff' });
        if (Math.random() < 0.05) PB.audio.jouer('glisse');
      }
      if (!p.auSol && E.bas && !P.figure) { P.figure = { t: 0 }; PB.audio.jouer('saut2'); }
      if (P.figure) {
        P.figure.t += dt;
        if (p.auSol) {
          if (P.figure.t > 0.3) {
            const gain = Math.round(40 * P.diff.multi);
            P.pts += gain; P.nbFigures++;
            P.textes.push({ x: p.x, y: p.y - 46, txt: 'FIGURE ! +' + gain, vie: 1.2, col: '#ffe066' });
            this.particules(P, p.x, p.y - 10, 10, ['#ffffff', '#ffe066', '#5aa9ff']);
            PB.audio.jouer('figure');
          }
          P.figure = null;
        }
      }
    }

    /* --- ravin et balai de sorcière --- */
    const v = this.dansZone(P.vols, p.x);
    if (v && !P.dansVol) {
      P.dansVol = true;
      if (P.balai) { p.vy = -C.NAGE * 1.2; p.auSol = false; PB.audio.jouer('envol'); PB.ui.annonce('🧹 Décollage ! Touche l\'écran pour voler · gare aux ronces'); }
      else PB.ui.annonce('😱 Pas de balai pour traverser le ravin !');
    } else if (!v && P.dansVol) {
      P.dansVol = false;
      if (P.balai) { P.balai = false; P.textes.push({ x: p.x, y: p.y - 44, txt: 'ATTERRISSAGE', vie: 1.2, col: '#c9a6ff' }); }
    }
    if (v && P.balai) {
      if (Math.random() < 0.4) P.particules.push({ x: p.x - 12, y: p.y - 4, vx: -40, vy: 30, vie: 0.5, col: Math.random() < 0.5 ? '#c9a6ff' : '#ffe066' });
      if (p.y >= C.SOL - 1 && p.x > v.x + 20) {                 /* dans les ronces au fond du ravin */
        p.y = C.SOL - 2; p.vy = -C.NAGE; p.auSol = false;
        if (this.blesser(P, 'LES RONCES PIQUENT !')) return true;
      }
    }

    /* --- couloir tout noir --- */
    const z = this.zoneIci(P, p.x), noir = !!(z && z.noir);
    if (noir && !P.dansNoir) PB.ui.annonce(P.lanterne ? '🏮 La lanterne éclaire le couloir sombre' : '🌑 Il fait tout noir… sans lanterne on ne voit presque rien !');
    P.dansNoir = noir;

    /* --- chasse aux œufs cachés --- */
    const hw = P.perso.larg / 2, h = p.baisse ? 12 : P.perso.haut;
    const moi = { x: p.x - hw + 1, y: p.y - h + 2, w: P.perso.larg - 2, h: h - 2 };
    for (const o of P.oeufsCaches) {
      if (o.pris || Math.abs(o.x - p.x) > 20) continue;
      if (this.touche(moi, { x: o.x - 5, y: C.SOL - o.h - 8, w: 10, h: 10 })) {
        o.pris = true; P.nbOeufs++;
        const gain = Math.round(25 * P.diff.multi);
        P.pts += gain;
        P.textes.push({ x: o.x, y: C.SOL - o.h - 16, txt: 'OEUF ' + P.nbOeufs + '/' + P.oeufsCaches.length, vie: 1.2, col: '#ff9ad5' });
        this.particules(P, o.x, C.SOL - o.h - 4, 8, ['#ff9ad5', '#ffe066', '#8fd3ff', '#7bd389']);
        PB.audio.jouer('carte');
        if (P.nbOeufs === P.oeufsCaches.length) {
          P.pts += Math.round(200 * P.diff.multi);
          PB.ui.annonce('🧺 Tous les œufs cachés sont trouvés ! +' + Math.round(200 * P.diff.multi));
        }
        PB.ui.hud(P, true);
      }
    }
    return false;
  },

  /* bonus du Niveau 2 : snowboard, balai, lanterne et objets à lancer */
  bonusSpecial(P, b) {
    const C = PB.CONFIG, y = C.SOL - b.h;
    const fete = (txt, cols) => { PB.ui.annonce(txt); this.particules(P, b.x, y, 14, cols); PB.audio.jouer('dore'); P.pts += Math.round(30 * P.diff.multi); return true; };
    switch (b.type) {
      case 'snowboard': P.snowboard = true; return fete('🏂 Snowboard ! Fonce sur la piste', ['#e8232b', '#ffffff', '#5aa9ff']);
      case 'balai': P.balai = true; return fete('🧹 Balai de sorcière ! Tu vas pouvoir voler', ['#c9a6ff', '#ffe066', '#ffffff']);
      case 'lanterne': P.lanterne = true; return fete('🏮 Lanterne ! Elle éclaire dans le noir', ['#ffd23f', '#ff9a3c', '#ffffff']);
      case 'neige': this.donnerArme(P, { type: 'neige', n: 3, emoji: '❄️' }); return fete('❄️ Boules de neige ! Bombarde les lutins', ['#ffffff', '#bfe7ff']);
      case 'bonbons': this.donnerArme(P, { type: 'bonbons', n: 3, emoji: '🍬' }); return fete('🍬 Bonbons ! Lance-les sur les monstres', ['#ff7a1a', '#c9a6ff', '#7bd389']);
      case 'choco': this.donnerArme(P, { type: 'choco', n: 3, emoji: '🍫' }); return fete('🍫 Œufs en chocolat ! Lance-les sur les lapins rouges', ['#6b3a1e', '#ff9ad5', '#ffd23f']);
    }
    return false;
  }
});

/* dans un ravin sans balai, on tombe (comme dans un trou) */
const dansTrouAvantFetes = PB.jeu.dansTrou;
PB.jeu.dansTrou = function (P, x) {
  return dansTrouAvantFetes.call(this, P, x) || (!P.balai && (P.vols || []).some(k => x > k.x + 3 && x < k.x + k.w - 3));
};

/* les pièges des fêtes sont dessinés par noel.js, halloween.js et paques.js */
const piegeAvantFetes = PB.jeu.dessinerPiege;
PB.jeu.dessinerPiege = function (c, o, sx, P) {
  const f = this['piege_' + P.etape];
  if (!f || o.t === 'barre') return piegeAvantFetes.call(this, c, o, sx, P);
  f.call(this, c, o, sx, P, o.tombe ? o.y : 30);
};

/* ---------------- dessins communs ---------------- */
Object.assign(PB.decors, {
  /* ravin plein de ronces (Halloween) */
  ravin(c, x, w, H, t) {
    this.c = c; const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    R(x, SOL - 4, w, H - SOL + 4, '#120b1c');
    R(x, SOL - 4, 3, H, '#2a1f33'); R(x + w - 3, SOL - 4, 3, H, '#2a1f33');
    for (let k = 6; k < w - 6; k += 9) {                     /* ronces */
      const hk = 5 + (k * 7) % 6;
      R(x + k, SOL - hk, 2, hk, '#3e5a2a'); R(x + k - 2, SOL - hk + 2, 2, 1, '#6b8a3a'); R(x + k + 2, SOL - hk + 4, 2, 1, '#6b8a3a');
      R(x + k, SOL - hk - 1, 1, 1, '#c23b5a');
    }
    for (let k = 0; k < 3; k++) {                             /* brume */
      const bx = x + ((t * 12 + k * 70) % Math.max(40, w - 30));
      R(bx, SOL - 12 - k * 3, 30, 3, 'rgba(200,190,230,0.18)');
    }
  },
  /* drapeaux de départ et d'arrivée de la piste de snowboard */
  drapeauPiste(c, x, sol, depart, t) {
    this.c = c; const R = this.R.bind(this);
    R(x - 1, sol - 40, 2, 40, '#5b5f68');
    const col = depart ? '#e8232b' : '#2f8fd8';
    for (let k = 0; k < 4; k++) R(x + 1, sol - 40 + k * 3, 16 - k * 3 + Math.round(Math.sin(t * 4 + k)), 3, col);
    R(x - 18, sol - 54, 36, 9, '#ffffff');
    this.texte(depart ? 'DEPART' : 'ARRIVEE', x, sol - 49, 5, col);
  },
  /* œuf géant en chocolat, qui se fissure à chaque tape */
  oeufGeant(c, x, sol, g, t) {
    this.c = c; const R = this.R.bind(this);
    if (g.fait) {                                               /* coquilles cassées */
      R(x - 16, sol - 8, 12, 8, '#6b3a1e'); R(x + 4, sol - 9, 12, 9, '#6b3a1e');
      R(x - 15, sol - 8, 10, 2, '#ff9ad5'); R(x + 5, sol - 9, 10, 2, '#8fd3ff');
      return;
    }
    const tremble = g === PB.jeu.partie.casse ? Math.round(Math.sin(t * 40) * 1) : 0;
    c.fillStyle = '#6b3a1e'; c.beginPath(); c.ellipse(x + tremble, sol - 24, 18, 24, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#8a5230'; c.beginPath(); c.ellipse(x - 5 + tremble, sol - 30, 7, 11, -0.3, 0, Math.PI * 2); c.fill();
    R(x - 18 + tremble, sol - 26, 36, 4, '#ff7fbf');            /* ruban */
    R(x - 4 + tremble, sol - 31, 8, 6, '#ff7fbf'); R(x - 1 + tremble, sol - 29, 2, 2, '#ffd23f');
    c.strokeStyle = '#2b140a'; c.lineWidth = 1;                 /* fissures */
    for (let k = 0; k < g.coups; k++) {
      const a = k * 2.4, r = 6 + k * 1.4, cx = x + tremble + Math.cos(a) * 4, cy = sol - 24 + Math.sin(a) * 6;
      c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a + 0.6) * r, cy + Math.sin(a + 0.6) * r * 0.8); c.lineTo(cx + Math.cos(a) * r * 1.4, cy + Math.sin(a) * r); c.stroke();
    }
  }
});

Object.assign(PB.sprites, {
  /* petit œuf peint, à moitié caché dans l'herbe */
  oeufCache(c, x, y, n, t) {
    this.c = c; const R = this.R.bind(this);
    const cols = [['#ff7fbf', '#ffe066'], ['#5aa9ff', '#ffffff'], ['#7bd389', '#ff7fbf'], ['#ffd23f', '#9b6bff'], ['#c9a6ff', '#7bd389']][n % 5];
    const brille = Math.sin(t * 3 + n) > 0.85;
    c.fillStyle = cols[0]; c.beginPath(); c.ellipse(x, y - 5, 4, 5, 0, 0, Math.PI * 2); c.fill();
    R(x - 4, y - 6, 8, 2, cols[1]); R(x - 2, y - 3, 1, 1, cols[1]); R(x + 1, y - 3, 1, 1, cols[1]);
    if (brille) { R(x - 2, y - 9, 1, 1, '#ffffff'); R(x + 4, y - 11, 1, 1, '#ffffff'); }
  },
  /* snowboard sous les pieds */
  planche(c, cx, pied) {
    this.c = c; const R = this.R.bind(this);
    R(cx - 10, pied - 1, 20, 3, '#e8232b'); R(cx - 12, pied - 2, 3, 3, '#e8232b'); R(cx + 9, pied - 2, 3, 3, '#e8232b');
    R(cx - 8, pied, 16, 1, '#ffffff'); R(cx - 5, pied - 3, 3, 2, '#1d1f26'); R(cx + 2, pied - 3, 3, 2, '#1d1f26');
  },
  /* balai de sorcière (le joueur est assis dessus) */
  balaiSorciere(c, cx, y) {
    this.c = c; const R = this.R.bind(this);
    R(cx - 12, y, 26, 2, '#8a5a2e');
    R(cx - 20, y - 3, 9, 8, '#d9a441'); R(cx - 22, y - 2, 3, 6, '#c08a2e'); R(cx - 12, y - 1, 2, 4, '#c23b5a');
  }
});

/* le joueur sur son snowboard, sur son balai, ou qui fait une figure */
const joueurAvantFetes = PB.sprites.joueur;
PB.sprites.joueur = function (c, id, cx, pied, f, etat, tenue) {
  const F = this.fete;
  if (!F || (!F.snow && !F.balai)) return joueurAvantFetes.call(this, c, id, cx, pied, f, etat, tenue);
  const haut = (PB.CONFIG.PERSOS[id] || {}).haut || 32;
  if (F.snow) {
    c.save();
    if (F.spin) { const cy = pied - haut / 2; c.translate(cx, cy); c.rotate(F.spin); c.translate(-cx, -cy); }
    joueurAvantFetes.call(this, c, id, cx, pied - 2, 0, etat === 'cours' ? 'debout' : etat, tenue);
    this.planche(c, cx, pied);
    c.restore();
    return;
  }
  joueurAvantFetes.call(this, c, id, cx, pied - 2, 0, 'saut', tenue);
  this.balaiSorciere(c, cx, pied - Math.round(haut * 0.3));
};

/* bonus et objets lancés du Niveau 2 */
const bonusAvantFetes = PB.sprites.bonus, projectileAvantFetes = PB.sprites.projectile;
PB.sprites.bonus = function (c, x, y, type, t) {
  const halo = { snowboard: 'rgba(232,35,43,0.35)', balai: 'rgba(201,166,255,0.45)', lanterne: 'rgba(255,210,63,0.5)', neige: 'rgba(191,231,255,0.5)', bonbons: 'rgba(255,122,26,0.4)', choco: 'rgba(255,127,191,0.4)' }[type];
  if (!halo) return bonusAvantFetes.call(this, c, x, y, type, t);
  this.c = c; const R = this.R.bind(this);
  y = Math.round(y + Math.sin(t * 3) * 2);
  c.fillStyle = halo; c.beginPath(); c.arc(x, y, 12 + Math.sin(t * 5), 0, Math.PI * 2); c.fill();
  if (type === 'snowboard') { c.save(); c.translate(x, y); c.rotate(-0.9); this.planche(c, 0, 2); c.restore(); }
  else if (type === 'balai') { c.save(); c.translate(x, y); c.rotate(-0.5); this.balaiSorciere(c, 4, 0); c.restore(); }
  else if (type === 'lanterne') {
    R(x - 1, y - 11, 2, 3, '#5b5f68'); R(x - 5, y - 8, 10, 2, '#3a2a1e'); R(x - 4, y - 6, 8, 10, '#ffd23f');
    R(x - 2, y - 4, 4, 6, Math.sin(t * 12) > 0 ? '#fff3a0' : '#ff9a3c'); R(x - 5, y + 4, 10, 2, '#3a2a1e');
  } else if (type === 'neige') { this.bouleNeige(c, x - 3, y + 2, 4); this.bouleNeige(c, x + 4, y - 2, 4); this.bouleNeige(c, x, y - 7, 3); }
  else if (type === 'bonbons') { this.bonbon(c, x - 3, y + 2, '#ff7a1a'); this.bonbon(c, x + 4, y - 4, '#9b6bff'); }
  else { this.oeufChoco(c, x - 3, y + 3); this.oeufChoco(c, x + 4, y - 2); }
};
PB.sprites.projectile = function (c, x, y, a, age) {
  if (a.type === 'neige') { this.c = c; this.R(x - 8, y, 4, 1, 'rgba(255,255,255,0.6)'); return this.bouleNeige(c, x, y, 4); }
  if (a.type === 'bonbons') return this.bonbon(c, x, y, ['#ff7a1a', '#9b6bff', '#7bd389'][Math.floor(age * 10) % 3], age);
  if (a.type === 'choco') return this.oeufChoco(c, x, y, age);
  return projectileAvantFetes.call(this, c, x, y, a, age);
};
Object.assign(PB.sprites, {
  bouleNeige(c, x, y, r) {
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    this.c = c; this.R(x - 1, y + r - 2, r, 1, '#bfd6ea');
  },
  bonbon(c, x, y, col, age) {
    this.c = c; const R = this.R.bind(this), k = Math.floor((age || 0) * 12) % 2;
    R(x - 3, y - 3, 6, 6, col); R(x - 2, y - 2, 2, 2, '#ffffff');
    R(x - 7, y - 3 + k, 4, 6 - k * 2, col); R(x + 3, y - 3 + k, 4, 6 - k * 2, col);
  },
  oeufChoco(c, x, y, age) {
    c.save(); c.translate(x, y); c.rotate((age || 0) * 10);
    c.fillStyle = '#6b3a1e'; c.beginPath(); c.ellipse(0, 0, 4, 5, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ff7fbf'; c.fillRect(-4, -1, 8, 2);
    c.restore();
  }
});

/* ---------------- dessin : ravins, œufs, piste, nuit ---------------- */
const niveauAvantFetes = PB.decors.niveau;
PB.decors.niveau = function (c, camX, W, H, t, niv, prog) {
  niveauAvantFetes.call(this, c, camX, W, H, t, niv, prog);
  const P = PB.jeu.partie, SOL = PB.CONFIG.SOL;
  if (!P || P.niv !== niv) return;
  const vu = (x, w) => x - camX < W + 40 && x + (w || 0) - camX > -40;
  for (const v of P.vols) if (vu(v.x, v.w)) this.ravin(c, v.x - camX, v.w, H, t);
  for (const g of P.glisses) {
    if (vu(g.x)) this.drapeauPiste(c, g.x - camX, SOL, true, t);
    if (vu(g.x + g.w)) this.drapeauPiste(c, g.x + g.w - camX, SOL, false, t);
  }
  for (const g of P.geants) if (vu(g.x)) this.oeufGeant(c, g.x - camX, SOL, g, t);
  P.oeufsCaches.forEach((o, i) => { if (!o.pris && vu(o.x)) PB.sprites.oeufCache(c, o.x - camX, SOL - o.h, i, t); });
};

const dessinerAvantFetes = PB.jeu.dessinerPartie;
PB.jeu.dessinerPartie = function (c) {
  const P = this.partie;
  if (P.sous || !P.glisses) return dessinerAvantFetes.call(this, c);
  const p = P.p, W = this.W, H = this.H, SOL = PB.CONFIG.SOL;
  PB.sprites.fete = { snow: P.snowboard && P.dansGlisse, balai: P.balai && P.dansVol, spin: P.figure ? P.figure.t * 15 : 0 };
  dessinerAvantFetes.call(this, c);
  PB.sprites.fete = null;
  const camX = Math.round(Math.min(p.x, P.niv.fin + 20) - W * 0.28);
  /* couloir tout noir : on ne voit qu'autour de soi */
  for (const z of P.niv.zones) {
    if (!z.noir) continue;
    const a = Math.max(0, z.de - camX), b = Math.min(W, z.a - camX);
    if (b <= a) continue;
    const r = P.lanterne ? PB.CONFIG.LANTERNE : PB.CONFIG.NUIT, lx = p.x - camX + 8, ly = p.y - P.perso.haut / 2;
    c.save(); c.beginPath(); c.rect(a, 0, b - a, H); c.clip();
    const g = c.createRadialGradient(lx, ly, r * 0.55, lx, ly, r);
    g.addColorStop(0, 'rgba(8,2,18,0)'); g.addColorStop(1, 'rgba(8,2,18,0.95)');
    c.fillStyle = g; c.fillRect(a, 0, b - a, H);
    if (P.lanterne) { c.fillStyle = 'rgba(255,190,90,0.10)'; c.beginPath(); c.arc(lx, ly, r * 0.6, 0, Math.PI * 2); c.fill(); }
    /* les ⚠ rouges restent visibles dans le noir */
    for (const o of P.obstacles) {
      if (o.eclate || o.x < z.de || o.x > z.a) continue;
      const bd = o.t === 'barre' ? { x: o.x - 6, y: o.sol - 40, w: 12, h: 24 } : (this.boite(o, P) || { x: o.x - 4, y: o.sol - 12, w: 8, h: 12 });
      this.danger(c, bd.x - camX + bd.w / 2, bd.y + bd.h / 2, Math.max(bd.w, bd.h), P.t, o.x - p.x);
    }
    for (const k of P.trous) if (k.x > z.de && k.x < z.a) this.danger(c, k.x - camX + k.w / 2, SOL - 3, 12, P.t, k.x + k.w / 2 - p.x);
    c.restore();
  }
  /* œuf géant : compteur de tapes */
  if (P.casse) {
    const D = PB.decors, g = P.casse; D.c = c;
    D.R(W / 2 - 60, 56, 120, 22, 'rgba(43,20,10,0.75)');
    D.texte('TAPE ! TAPE !', W / 2, 63, 7, Math.floor(P.t * 6) % 2 ? '#ffe066' : '#ffffff');
    D.R(W / 2 - 50, 70, 100, 4, 'rgba(255,255,255,0.25)'); D.R(W / 2 - 50, 70, 100 * g.coups / PB.CONFIG.OEUF_COUPS, 4, '#ff7fbf');
  }
};

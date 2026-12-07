/* =========================================================
   NIVEAU 3 : LES GRANDS SPORTIFS 🏅 — les MINI-JEUX  ✏️
   (les décors et les adversaires sont dans foot.js, athle.js,
    natation.js et gym.js)

   Dans les données d'une étape (niveaux.js) on met :
     epreuves = [{ x, jeu }] : quand on arrive à x, la course
                s'arrête et un MINI-JEU commence. On y gagne une
                médaille 🥇 (+1 ❤️), 🥈 ou 🥉 et des points.
     piscine  = true : on peut nager dans les bassins sans
                matériel de plongée (c'est une piscine !)
   Tous les mini-jeux se jouent en TOUCHANT l'écran.
   ========================================================= */
window.PB = window.PB || {};

PB.CONFIG.MEDAILLES = { or: 300, argent: 200, bronze: 100, rien: 20 };   // points gagnés

/* -------- petites aides de calcul -------- */
const triangle = u => { const v = ((u % 1) + 1) % 1; return v < 0.5 ? v * 2 : 2 - v * 2; };   // 0 → 1 → 0
const borne = (v, a, b) => Math.max(a, Math.min(b, v));
const medailleSelon = (v, or, argent, bronze) => v >= or ? 'or' : v >= argent ? 'argent' : v >= bronze ? 'bronze' : null;

/* des adversaires (maillots de couleur) pour les courses */
PB.RIVAUX = [
  { peau: '#e8b48c', cheveux: '#5a3a24', haut: '#2fae5a', hautOmbre: '#238a47', bas: '#1d1f26', basOmbre: '#14161b', chaussures: '#ffffff', motif: 'dossard', court: true },
  { peau: '#8a5634', cheveux: '#141414', haut: '#9b6bff', hautOmbre: '#7b4fe0', bas: '#1d1f26', basOmbre: '#14161b', chaussures: '#ffd23f', motif: 'dossard', court: true }
];

/* =========================================================
   LES 9 MINI-JEUX
   init(M, P)           : on prépare
   maj(M, P, dt, tap)   : chaque image (tap = on vient de toucher) ; true = fini
   dessin(c, M, P, b)   : dessin dans la boîte b = { x, y, w, h }
   note(M, P)           : { medaille, txt }
   ========================================================= */
PB.MINIJEUX = {

  /* ⚽ TIRS AU BUT : touche quand la cible est loin du gardien */
  penalty: {
    titre: 'TIRS AU BUT', emoji: '⚽', consigne: 'TOUCHE QUAND LA CIBLE EST LOIN DU GARDIEN',
    init(M, P) { M.n = 0; M.buts = []; M.etat = 'vise'; M.te = 0; M.kt = 0; M.niv = P.diff.niveau; M.vk = 1.5 + 0.45 * M.niv; },
    gardien(M, b) { const gw = 120; return b.x + b.w / 2 + Math.sin(M.kt * M.vk) * (gw / 2 - 12); },
    cible(M, b) {
      const gw = 120, gx = b.x + (b.w - gw) / 2;
      return { x: gx + 8 + triangle(M.te / (1.8 - 0.15 * M.niv)) * (gw - 16), y: b.y + 18 + [0.4, 0.7, 0.25][M.n % 3] * 34 };
    },
    maj(M, P, dt, tap) {
      M.te += dt; M.kt += dt;
      const b = PB.jeu.boiteMini();
      if (M.etat === 'vise' && (tap || M.te > 4.5)) {
        const c = this.cible(M, b);
        M.ballon = { t: 0, x: c.x, y: c.y }; M.etat = 'tir'; PB.audio.jouer('lancer');
      } else if (M.etat === 'tir') {
        M.ballon.t += dt / 0.45;
        if (M.ballon.t >= 1) {
          const but = Math.abs(this.gardien(M, b) - M.ballon.x) > 13;
          M.buts.push(but); M.etat = 'resultat'; M.te = 0;
          PB.audio.jouer(but ? 'foule' : 'faux');
        }
      } else if (M.etat === 'resultat' && M.te > 1) {
        M.n++; M.te = 0; M.ballon = null;
        if (M.n >= 3) return true;
        M.etat = 'vise';
      }
      return false;
    },
    dessin(c, M, P, b) {
      const D = PB.decors, R = D.R.bind(D), gw = 120, gh = 50, gx = b.x + (b.w - gw) / 2, gy = b.y + 10;
      for (let k = 0; k < b.w; k += 20) R(b.x + k, b.y, 10, b.h, '#5fb14e'); R(b.x, b.y, b.w, b.h, 'rgba(90,170,70,0.5)');
      R(gx, gy, gw, gh, 'rgba(255,255,255,0.25)');
      for (let k = 0; k < gw; k += 6) R(gx + k, gy, 1, gh, 'rgba(255,255,255,0.45)');
      for (let k = 0; k < gh; k += 6) R(gx, gy + k, gw, 1, 'rgba(255,255,255,0.45)');
      R(gx - 3, gy - 3, gw + 6, 3, '#ffffff'); R(gx - 3, gy, 3, gh, '#ffffff'); R(gx + gw, gy, 3, gh, '#ffffff');
      R(b.x, gy + gh, b.w, 1, '#ffffff');
      const kx = Math.round(this.gardien(M, b)), ky = gy + gh;                 /* le gardien */
      R(kx - 5, ky - 22, 10, 12, '#ffd23f'); R(kx - 4, ky - 30, 8, 8, '#c68a5e'); R(kx - 4, ky - 31, 8, 2, '#3a2414');
      R(kx - 12, ky - 22, 7, 3, '#ffd23f'); R(kx + 5, ky - 22, 7, 3, '#ffd23f'); R(kx - 14, ky - 24, 4, 4, '#2fae5a'); R(kx + 10, ky - 24, 4, 4, '#2fae5a');
      R(kx - 5, ky - 10, 4, 10, '#1d1f26'); R(kx + 1, ky - 10, 4, 10, '#1d1f26');
      if (M.etat === 'vise' && Math.floor(M.te * 8) % 2 === 0) {                /* la cible */
        const t = this.cible(M, b);
        c.strokeStyle = '#e8232b'; c.lineWidth = 2; c.beginPath(); c.arc(t.x, t.y, 5, 0, Math.PI * 2); c.stroke();
        R(t.x - 8, t.y, 16, 1, '#e8232b'); R(t.x, t.y - 8, 1, 16, '#e8232b');
      }
      const bx0 = b.x + b.w / 2, by0 = b.y + b.h - 6;
      if (M.ballon) { const u = Math.min(1, M.ballon.t); PB.sprites.ballonFoot(c, bx0 + (M.ballon.x - bx0) * u, by0 + (M.ballon.y - by0) * u - Math.sin(u * Math.PI) * 10, 5 - u * 2.5); }
      else PB.sprites.ballonFoot(c, bx0, by0, 5);
      for (let k = 0; k < 3; k++) {                                            /* les 3 tirs */
        const v = M.buts[k];
        R(b.x + b.w - 38 + k * 12, b.y + b.h - 10, 8, 8, v === undefined ? 'rgba(255,255,255,0.5)' : v ? '#7bd389' : '#e8232b');
      }
      if (M.etat === 'resultat') D.texte(M.buts[M.buts.length - 1] ? 'BUT !' : 'ARRET !', b.x + b.w / 2, b.y + b.h - 18, 10, M.buts[M.buts.length - 1] ? '#ffe066' : '#ff6b8b');
    },
    note(M) { const n = M.buts.filter(Boolean).length; return { medaille: medailleSelon(n, 3, 2, 1), txt: n + ' BUT' + (n > 1 ? 'S' : '') + ' SUR 3' }; }
  },

  /* ⚽ JONGLES : touche quand le ballon redescend sur ton pied */
  jongles: {
    titre: 'JONGLES', emoji: '⚽', consigne: 'TOUCHE QUAND LE BALLON ARRIVE SUR TON PIED',
    init(M, P) { M.y = 70; M.vy = 0; M.n = 0; M.k = 0; M.g = 190 + 35 * P.diff.niveau; M.rate = 0; },
    maj(M, P, dt, tap) {
      M.k = Math.max(0, M.k - dt);
      if (M.rate) { M.rate += dt; return M.rate > 0.8; }
      M.vy -= M.g * dt; M.y += M.vy * dt;
      if (tap && M.y < 24 && M.vy < 0) {
        M.vy = 125 + Math.random() * 45; M.n++; M.k = 0.15; PB.audio.jouer('tic');
        if (M.n >= 12) { M.rate = 0.01; PB.audio.jouer('foule'); }
      }
      if (M.y < -6) { M.rate = 0.01; PB.audio.jouer('faux'); }
      return M.t > 25;
    },
    dessin(c, M, P, b) {
      const D = PB.decors, R = D.R.bind(D);
      for (let k = 0; k < b.w; k += 20) R(b.x + k, b.y, 10, b.h, '#5fb14e'); R(b.x, b.y, b.w, b.h, 'rgba(90,170,70,0.5)');
      const pied = b.y + b.h - 4, cx = b.x + b.w / 2 - 20;
      c.save(); c.translate(cx, pied); c.scale(2, 2);
      PB.sprites.joueur(c, P.id, 0, 0, 0, M.k > 0 ? 'saut' : 'debout', P.tenue);
      c.restore();
      PB.sprites.ballonFoot(c, cx + 14, pied - 6 - Math.max(-6, M.y), 5);
      R(cx + 6, pied - 2, 16, 2, 'rgba(255,224,102,0.6)');                     /* zone du pied */
      D.texte(M.n + ' / 12', b.x + b.w - 40, b.y + 16, 9, '#ffffff');
      if (M.rate) D.texte(M.n >= 12 ? 'SUPER !' : 'RATE !', b.x + b.w - 40, b.y + 34, 8, M.n >= 12 ? '#ffe066' : '#ff6b8b');
    },
    note(M) { return { medaille: medailleSelon(M.n, 10, 6, 3), txt: M.n + ' JONGLE' + (M.n > 1 ? 'S' : '') }; }
  },

  /* 🏃 COURSE : tape le plus vite possible ! */
  course: {
    titre: 'LE 100 METRES', emoji: '🏃', consigne: 'TAPE TAPE TAPE LE PLUS VITE POSSIBLE !',
    init(M, P) {
      const base = [11.5, 13.5, 15.2][P.diff.niveau - 1];
      M.d = [0, 0, 0]; M.v = 0; M.rv = [0, base + Math.random() * 0.6, base - 1.6 + Math.random() * 0.6]; M.arr = [null, null, null]; M.cd = 1.8; M.L = 100;
    },
    maj(M, P, dt, tap) {
      if (M.cd > 0) { const a = Math.ceil(M.cd / 0.6); M.cd -= dt; if (Math.ceil(M.cd / 0.6) !== a) PB.audio.jouer(M.cd <= 0 ? 'sifflet' : 'tic'); return false; }
      M.tc = (M.tc || 0) + dt;
      if (tap) M.v = Math.min(22, M.v + 3.6);
      M.v *= Math.exp(-1.1 * dt);
      for (let i = 0; i < 3; i++) {
        if (M.arr[i] !== null) continue;
        M.d[i] += (i ? M.rv[i] * (1 + Math.sin(M.tc * 3 + i) * 0.05) : M.v) * dt;
        if (M.d[i] >= M.L) { M.d[i] = M.L; M.arr[i] = M.tc; if (!i) PB.audio.jouer('foule'); }
      }
      if (M.arr[0] !== null) { M.apres = (M.apres || 0) + dt; return M.apres > 0.8; }
      return M.tc > 16;
    },
    place(M) {
      if (M.arr[0] !== null) return 1 + [1, 2].filter(i => M.arr[i] !== null && M.arr[i] < M.arr[0]).length;
      return 1 + [1, 2].filter(i => M.d[i] > M.d[0]).length;
    },
    dessin(c, M, P, b) {
      const D = PB.decors, R = D.R.bind(D), S = PB.sprites;
      R(b.x, b.y, b.w, b.h, '#7cc46a');
      for (let i = 0; i < 3; i++) R(b.x, b.y + 22 + i * 22, b.w, 20, '#c8553d');
      for (let i = 0; i <= 3; i++) R(b.x, b.y + 21 + i * 22, b.w, 1, '#ffffff');
      const fx = b.x + b.w - 14;
      for (let k = 0; k < 66; k += 3) R(fx + ((k / 3) % 2) * 3, b.y + 22 + k, 3, 3, '#ffffff');
      for (let i = 2; i >= 0; i--) {
        const x = Math.round(b.x + 12 + M.d[i] / M.L * (b.w - 32)), pied = b.y + 40 + i * 22, f = Math.floor(M.d[i] * 0.7) % 4;
        const etat = M.cd > 0 || M.arr[i] !== null ? 'debout' : 'cours';
        if (i === 0) S.joueur(c, P.id, x, pied, f, etat, P.tenue);
        else S.humain(c, x, pied, PB.RIVAUX[i - 1], PB.GEO.adulte, f, etat);
      }
      D.texte('TOI', b.x + 14, b.y + 14, 5, '#ffffff');
      if (M.cd > 0) D.texte(['PARTEZ !', 'PRETS…', 'A VOS MARQUES…'][Math.min(2, Math.floor(M.cd / 0.6))], b.x + b.w / 2, b.y + 10, 7, '#ffe066');
      else if (M.arr[0] === null) {
        D.texte('TAPE VITE !', b.x + b.w / 2, b.y + 10, 7, Math.floor(M.tc * 8) % 2 ? '#ffe066' : '#ffffff');
        R(b.x + 60, b.y + 15, 92, 3, 'rgba(0,0,0,0.3)'); R(b.x + 60, b.y + 15, 92 * M.v / 22, 3, '#ffe066');
      } else D.texte(this.place(M) + (this.place(M) === 1 ? 'ER !' : 'E'), b.x + b.w / 2, b.y + 10, 9, '#ffe066');
    },
    note(M) { const p = this.place(M); return { medaille: ['or', 'argent', 'bronze'][p - 1], txt: p === 1 ? '1ER DE LA COURSE !' : p + 'E DE LA COURSE' }; }
  },

  /* 🎯 LANCER DU JAVELOT : la force, puis l'angle */
  lancer: {
    titre: 'LANCER DU JAVELOT', emoji: '🎯', consigne: '1 TOUCHE = LA FORCE · 2E TOUCHE = L\'ANGLE',
    init(M) { M.etat = 'force'; M.te = 0; M.f = 0; M.a = 0; M.dist = 0; },
    angle(M) { return 15 + triangle(M.te * 0.75) * 60; },
    maj(M, P, dt, tap) {
      M.te += dt;
      if (M.etat === 'force') { if (tap || M.te > 5) { M.f = M.te > 5 && !tap ? 0.3 : triangle(M.te * 1.25); M.etat = 'angle'; M.te = 0; PB.audio.jouer('blip'); } }
      else if (M.etat === 'angle') {
        if (tap || M.te > 5) {
          M.a = this.angle(M); M.etat = 'vol'; M.te = 0;
          M.dist = Math.max(5, Math.round(M.f * 88 * Math.sin(2 * M.a * Math.PI / 180)));
          PB.audio.jouer('lancer');
        }
      } else if (M.etat === 'vol') { if (M.te > 1.4) { M.etat = 'fini'; M.te = 0; PB.audio.jouer(M.dist >= 45 ? 'foule' : 'tic'); } }
      else if (M.te > 1.2) return true;
      return false;
    },
    dessin(c, M, P, b) {
      const D = PB.decors, R = D.R.bind(D), sol = b.y + b.h - 10, x0 = b.x + 22, ech = (b.w - 40) / 90;
      R(b.x, b.y, b.w, b.h, '#9fd8f5'); R(b.x, sol, b.w, b.h - (sol - b.y), '#6cbf5a');
      for (let m = 10; m <= 80; m += 10) { R(x0 + m * ech, sol, 1, 4, '#ffffff'); D.texte(String(m), x0 + m * ech, sol + 7, 3, '#ffffff'); }
      PB.sprites.joueur(c, P.id, x0 - 8, sol, 0, M.etat === 'vol' || M.etat === 'fini' ? 'saut' : 'debout', P.tenue);
      const main = { x: x0 - 4, y: sol - 24 };
      if (M.etat === 'force' || M.etat === 'angle') {
        const f = M.etat === 'force' ? triangle(M.te * 1.25) : M.f;
        R(b.x + 6, b.y + 8, 8, 60, 'rgba(0,0,0,0.25)');
        const g = c.createLinearGradient(0, b.y + 68, 0, b.y + 8); g.addColorStop(0, '#7bd389'); g.addColorStop(0.6, '#ffd23f'); g.addColorStop(1, '#e8232b');
        c.fillStyle = g; c.fillRect(b.x + 7, b.y + 68 - 58 * f, 6, 58 * f);
        D.texte('FORCE', b.x + 10, b.y + 74, 3, '#1d1f26');
        const a = (M.etat === 'angle' ? this.angle(M) : 45) * Math.PI / 180;
        c.strokeStyle = M.etat === 'angle' ? '#e8232b' : 'rgba(0,0,0,0.2)'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(main.x, main.y); c.lineTo(main.x + Math.cos(a) * 34, main.y - Math.sin(a) * 34); c.stroke();
        PB.sprites.javelot(c, main.x, main.y, a, 18);
      } else {
        const u = Math.min(1, M.etat === 'vol' ? M.te / 1.4 : 1), a = M.a * Math.PI / 180;
        const X = main.x + M.dist * ech * u, H = M.dist * ech * Math.tan(a) / 4, Y = main.y + (sol - main.y) * u - 4 * H * u * (1 - u);
        const pente = Math.atan2(4 * H * (1 - 2 * u) - (sol - main.y), M.dist * ech);
        PB.sprites.javelot(c, X, Y, pente, 18);
        if (M.etat === 'fini') D.texte(M.dist + ' METRES !', b.x + b.w / 2, b.y + 14, 8, '#e8232b');
      }
    },
    note(M) { return { medaille: medailleSelon(M.dist, 60, 45, 30), txt: M.dist + ' METRES' }; }
  },

  /* 🦘 SAUT EN LONGUEUR : touche juste AVANT la planche */
  saut: {
    titre: 'SAUT EN LONGUEUR', emoji: '🦘', consigne: 'TOUCHE JUSTE AVANT LA PLANCHE BLANCHE',
    init(M, P) { M.essai = 0; M.res = []; M.etat = 'elan'; M.u = 0; M.te = 0; M.vit = 0.34 + 0.05 * P.diff.niveau; },
    maj(M, P, dt, tap) {
      M.te += dt;
      if (M.etat === 'elan') {
        M.u += M.vit * dt;
        if (tap || M.u > 0.86) {
          const ecart = 0.7 - M.u;
          M.dist = !tap || ecart < 0 ? 0 : Math.round(Math.max(2, 8.6 - ecart * 30) * 10) / 10;
          M.res.push(M.dist); M.etat = 'vol'; M.te = 0; M.depart = M.u;
          PB.audio.jouer(M.dist ? 'saut' : 'faux');
        }
      } else if (M.etat === 'vol' && M.te > (M.dist ? 0.9 : 0.4)) { M.etat = 'resultat'; M.te = 0; if (M.dist >= 6) PB.audio.jouer('foule'); }
      else if (M.etat === 'resultat' && M.te > 1.1) {
        M.essai++;
        if (M.essai >= 2) return true;
        M.etat = 'elan'; M.u = 0; M.te = 0;
      }
      return false;
    },
    dessin(c, M, P, b) {
      const D = PB.decors, R = D.R.bind(D), sol = b.y + b.h - 14, X = u => b.x + 8 + u * (b.w - 16);
      R(b.x, b.y, b.w, b.h, '#9fd8f5'); R(b.x, sol, b.w, b.h - (sol - b.y), '#7cc46a');
      R(b.x, sol, X(0.7) - b.x, 6, '#c8553d');                                   /* la piste d'élan */
      R(X(0.7), sol, b.x + b.w - X(0.7), 8, '#ecd08a');                            /* le bac à sable */
      R(X(0.7) - 3, sol, 4, 6, '#ffffff'); R(X(0.7) + 1, sol, 2, 6, '#e8232b');    /* la planche */
      const m0 = X(0.7), ech = (b.x + b.w - 8 - m0) / 9.5;
      for (let m = 2; m <= 9; m++) { R(m0 + m * ech, sol + 8, 1, 3, '#ffffff'); D.texte(String(m), m0 + m * ech, sol + 13, 3, '#ffffff'); }
      R(m0 + 7.5 * ech, sol - 14, 1, 14, '#ffd23f'); R(m0 + 7.5 * ech + 1, sol - 14, 5, 4, '#ffd23f');   /* drapeau de l'or */
      let x = X(M.u), y = sol, etat = 'cours';
      if (M.etat !== 'elan') {
        const u = M.etat === 'vol' ? Math.min(1, M.te / 0.9) : 1, fin = M.dist ? m0 + M.dist * ech : X(M.depart) + 6;
        x = X(M.depart) + (fin - X(M.depart)) * u; y = sol - (M.dist ? Math.sin(u * Math.PI) * 26 : 0); etat = 'saut';
        if (M.dist && u >= 1) R(fin - 3, sol + 1, 6, 2, '#c9a85a');
      }
      PB.sprites.joueur(c, P.id, Math.round(x), Math.round(y), Math.floor(M.te * 10) % 4, etat, P.tenue);
      D.texte('ESSAI ' + Math.min(2, M.essai + 1) + ' / 2', b.x + 36, b.y + 8, 4, '#1d1f26');
      if (M.etat === 'resultat') D.texte(M.dist ? M.dist.toFixed(1).replace('.', ',') + ' M !' : 'MORDU !', b.x + b.w / 2, b.y + 22, 9, M.dist ? '#e8232b' : '#9a2a2a');
    },
    note(M) { const m = Math.max.apply(null, M.res.concat([0])); return { medaille: medailleSelon(m, 7.5, 6, 4.5), txt: m ? 'MEILLEUR SAUT : ' + m.toFixed(1).replace('.', ',') + ' M' : 'DEUX SAUTS MORDUS' }; }
  },

  /* 🤿 PLONGEON : touche en bas du rebond, puis tape pour les saltos */
  plongeon: {
    titre: 'PLONGEON', emoji: '🤿', consigne: 'TOUCHE EN BAS DU REBOND, PUIS TAPE POUR LES SALTOS',
    init(M) { M.etat = 'rebond'; M.te = 0; M.h = 0; M.saltos = 0; M.spin = 0; },
    haut(M) { return Math.sin(((M.te * 1.5) % 1) * Math.PI) * 14; },
    maj(M, P, dt, tap) {
      M.te += dt;
      if (M.etat === 'rebond') {
        if (tap || M.te > 6) {
          const q = tap ? 1 - Math.min(1, this.haut(M) / 14) : 0.3;
          M.h = 0.4 + 0.6 * q; M.air = 0.9 + M.h; M.etat = 'air'; M.te = 0; PB.audio.jouer('boing');
        }
      } else if (M.etat === 'air') {
        if (M.spin > 0) { M.spin += dt / 0.38; if (M.spin >= 1) { M.spin = 0; M.saltos++; } }
        else if (tap) { M.spin = 0.001; PB.audio.jouer('saut2'); }
        if (M.te >= M.air) {
          M.propre = M.spin === 0; M.etat = 'eau'; M.te = 0;
          PB.audio.jouer('plouf'); if (M.propre && M.saltos) PB.audio.jouer('foule');
        }
      } else if (M.te > 1.6) return true;
      return false;
    },
    dessin(c, M, P, b) {
      const D = PB.decors, R = D.R.bind(D), eau = b.y + b.h - 22, bx = b.x + 40, by = b.y + 30;
      R(b.x, b.y, b.w, b.h, '#dff2ff'); R(b.x, eau, b.w, b.h - (eau - b.y), '#3a9ad9');
      for (let k = 0; k < b.w; k += 6) R(b.x + k, eau + Math.round(Math.sin(M.t * 3 + k) * 1), 4, 1, '#bfe7ff');
      R(b.x + 8, by, 10, eau - by, '#c9cdd2'); R(b.x + 8, by, 34, 3, '#e8e2d8');                 /* la tour */
      const plie = M.etat === 'rebond' && this.haut(M) < 3 ? 2 : 0;
      R(b.x + 18, by - 2 + plie, 28, 2, '#2f8fd8');                                               /* le plongeoir */
      let x = bx + 4, pied = by - 2, rot = 0, etat = 'debout';
      if (M.etat === 'rebond') { pied = by - 2 - this.haut(M) + plie; etat = this.haut(M) > 3 ? 'saut' : 'debout'; }
      else if (M.etat === 'air') {
        const u = Math.min(1, M.te / M.air), top = 26 * M.h;
        x = bx + 4 + u * 70; pied = by - 2 + (eau + 18 - by) * u * u - top * Math.sin(u * Math.PI); etat = 'saut';
        rot = (M.saltos + M.spin) * Math.PI * 2 + u * Math.PI * (M.spin ? 0 : 1);
      } else { x = bx + 74; pied = eau + 30; }
      if (M.etat !== 'eau') {
        const haut = (PB.CONFIG.PERSOS[P.id] || {}).haut || 32;
        c.save(); c.translate(x, pied - haut / 2); c.rotate(rot); PB.sprites.joueur(c, P.id, 0, haut / 2, 0, etat, P.tenue); c.restore();
      } else {
        const g = M.propre ? 8 : 22;
        for (let k = 0; k < 8; k++) R(bx + 70 + Math.cos(k) * g * Math.min(1, M.te * 3), eau - Math.abs(Math.sin(k * 1.7)) * g * Math.max(0, 1 - M.te), 3, 3, '#ffffff');
        D.texte(M.propre ? 'NOTE : ' + this.note(M).n : 'A PLAT !', b.x + b.w / 2 + 30, b.y + 14, 7, M.propre ? '#2f6fd8' : '#e8232b');
      }
      D.texte('SALTOS : ' + M.saltos, b.x + b.w - 40, b.y + 30, 5, '#1d1f26');
    },
    note(M) {
      const n = Math.round(borne(M.saltos * 1.5 + M.h * 2.5 + (M.propre ? 3 : 0), 0, 10) * 2) / 2;
      return { n: String(n).replace('.', ','), medaille: medailleSelon(n, 8, 6, 4), txt: 'NOTE DES JUGES : ' + String(n).replace('.', ',') + ' / 10' };
    }
  },

  /* 🏊 COURSE DE NAGE : touche en rythme, quand le curseur est dans le vert */
  nage: {
    titre: 'COURSE DE NAGE', emoji: '🏊', consigne: 'TOUCHE QUAND LE CURSEUR EST DANS LE VERT',
    init(M, P) {
      const base = [5.2, 6.0, 6.8][P.diff.niveau - 1];
      M.d = [0, 0, 0]; M.v = 4; M.rv = [0, base + Math.random() * 0.3, base - 0.8 + Math.random() * 0.3]; M.arr = [null, null, null]; M.cd = 1.8; M.L = 50; M.cur = 0; M.pris = false; M.msg = null;
    },
    maj(M, P, dt, tap) {
      if (M.cd > 0) { const a = Math.ceil(M.cd / 0.6); M.cd -= dt; if (Math.ceil(M.cd / 0.6) !== a) PB.audio.jouer(M.cd <= 0 ? 'sifflet' : 'tic'); return false; }
      M.tc = (M.tc || 0) + dt;
      const avant = M.cur; M.cur = (M.cur + dt / 0.9) % 1;
      if (M.cur < avant) M.pris = false;                         /* un nouveau mouvement de bras */
      if (tap && !M.pris && M.arr[0] === null) {
        M.pris = true;
        if (M.cur > 0.38 && M.cur < 0.62) { M.v = Math.min(9, M.v + 1.6); M.msg = { t: 0.5, ok: true }; PB.audio.jouer('bulle'); }
        else { M.v = Math.max(2.5, M.v - 1.2); M.msg = { t: 0.5, ok: false }; PB.audio.jouer('plouf'); }
      }
      if (M.msg && (M.msg.t -= dt) <= 0) M.msg = null;
      M.v += (4 - M.v) * 0.5 * dt;
      for (let i = 0; i < 3; i++) {
        if (M.arr[i] !== null) continue;
        M.d[i] += (i ? M.rv[i] : M.v) * dt;
        if (M.d[i] >= M.L) { M.d[i] = M.L; M.arr[i] = M.tc; if (!i) PB.audio.jouer('foule'); }
      }
      if (M.arr[0] !== null) { M.apres = (M.apres || 0) + dt; return M.apres > 0.8; }
      return M.tc > 18;
    },
    place(M) { return PB.MINIJEUX.course.place(M); },
    dessin(c, M, P, b) {
      const D = PB.decors, R = D.R.bind(D);
      R(b.x, b.y, b.w, b.h, '#3a9ad9');
      for (let i = 0; i <= 3; i++) for (let k = 0; k < b.w; k += 4) R(b.x + k, b.y + 14 + i * 20, 3, 2, (k / 4) % 2 ? '#ffffff' : '#e8232b');
      R(b.x + b.w - 8, b.y + 14, 3, 62, '#1d2433');
      const bonnets = [P.id === 'fiston' ? '#ffd23f' : '#ff4d9d', '#2fae5a', '#9b6bff'];
      for (let i = 0; i < 3; i++) {
        const x = Math.round(b.x + 10 + M.d[i] / M.L * (b.w - 26)), y = b.y + 24 + i * 20, bras = Math.floor((M.tc || 0) * (i ? 5 : 3 + M.v / 2) + i) % 2;
        R(x - 12, y, 12, 3, 'rgba(255,255,255,0.35)');
        R(x - 2, y - 3, 6, 6, '#e8b48c'); R(x - 2, y - 4, 6, 3, bonnets[i]);
        R(x + (bras ? 4 : -8), y - (bras ? 5 : 1), 5, 2, '#e8b48c');
        if (M.cd <= 0 && M.arr[i] === null) R(x - 14 - bras * 3, y - 2, 3, 3, '#ffffff');
      }
      D.texte('TOI', b.x + 10, b.y + 7, 4, '#ffffff');
      const rx = b.x + 40, rw = b.w - 80, ry = b.y + b.h - 10;                  /* la barre de rythme */
      R(rx, ry, rw, 6, '#1d2433'); R(rx + rw * 0.38, ry, rw * 0.24, 6, '#7bd389'); R(rx + rw * M.cur - 1, ry - 2, 3, 10, '#ffe066');
      if (M.cd > 0) D.texte(['PARTEZ !', 'PRETS…', 'A VOS MARQUES…'][Math.min(2, Math.floor(M.cd / 0.6))], b.x + b.w / 2, b.y + 7, 6, '#ffe066');
      else if (M.arr[0] !== null) D.texte(this.place(M) + (this.place(M) === 1 ? 'ER !' : 'E'), b.x + b.w / 2, b.y + 7, 8, '#ffe066');
      else if (M.msg) D.texte(M.msg.ok ? 'BIEN !' : 'PLOUF…', b.x + b.w / 2, b.y + 7, 6, M.msg.ok ? '#7bd389' : '#ffffff');
    },
    note(M) { const p = this.place(M); return { medaille: ['or', 'argent', 'bronze'][p - 1], txt: p === 1 ? '1ER DE LA COURSE !' : p + 'E DE LA COURSE' }; }
  },

  /* 🤸 POUTRE : garde l'équilibre, touche pour te redresser */
  poutre: {
    titre: 'LA POUTRE', emoji: '🤸', consigne: 'TOUCHE POUR TE REDRESSER QUAND TU PENCHES',
    init(M, P) { M.a = (Math.random() - 0.5) * 0.2; M.va = 0; M.max = 0; M.tombe = 0; M.dur = 8; M.k = 1.3 + 0.4 * P.diff.niveau; M.coup = 1; },
    maj(M, P, dt, tap) {
      if (M.tombe) { M.tombe += dt; return M.tombe > 1; }
      if (M.t > M.dur) return true;
      M.coup -= dt;
      if (M.coup <= 0) { M.coup = 0.9 + Math.random() * 0.7; M.va += (Math.random() < 0.5 ? -1 : 1) * (0.25 + 0.12 * P.diff.niveau + Math.random() * 0.2); }
      M.va += ((Math.random() - 0.5) * 2.4 + M.a * M.k) * dt;
      if (tap) { M.va -= (M.a >= 0 ? 1 : -1) * 0.55; PB.audio.jouer('blip'); }
      M.va *= Math.exp(-0.6 * dt); M.a += M.va * dt;
      M.max = Math.max(M.max, Math.abs(M.a));
      if (Math.abs(M.a) > 1) { M.tombe = 0.01; M.quand = M.t; PB.audio.jouer('aie'); }
      return false;
    },
    dessin(c, M, P, b) {
      const D = PB.decors, R = D.R.bind(D), py = b.y + b.h - 24, cx = b.x + b.w / 2;
      R(b.x, b.y, b.w, b.h, '#f3e2c4'); R(b.x, b.y + b.h - 8, b.w, 8, '#2f6fd8');
      R(cx - 70, py, 140, 4, '#c98d4e'); R(cx - 60, py + 4, 3, b.y + b.h - 8 - py - 4, '#8a9099'); R(cx + 57, py + 4, 3, b.y + b.h - 8 - py - 4, '#8a9099');
      c.save(); c.translate(cx, py);
      if (M.tombe) c.translate(Math.sign(M.a) * M.tombe * 30, M.tombe * M.tombe * 60);
      c.rotate(M.a * 0.55 + (M.tombe ? Math.sign(M.a) * M.tombe * 2 : 0)); c.scale(1.6, 1.6);
      PB.sprites.joueur(c, P.id, 0, 0, 0, 'debout', P.tenue);
      const haut = (PB.CONFIG.PERSOS[P.id] || {}).haut || 32;                      /* bras écartés */
      R(-12, -haut * 0.62, 24, 2, '#e8b48c');
      c.restore();
      const gx = b.x + 40, gw = b.w - 80, gy = b.y + 8;                            /* la jauge d'équilibre */
      R(gx, gy, gw, 6, '#e8232b'); R(gx + gw * 0.2, gy, gw * 0.6, 6, '#ffd23f'); R(gx + gw * 0.35, gy, gw * 0.3, 6, '#7bd389');
      R(gx + gw * (0.5 + borne(M.a, -1, 1) / 2) - 1, gy - 2, 3, 10, '#1d1f26');
      R(gx, gy + 9, gw, 2, 'rgba(0,0,0,0.15)'); R(gx, gy + 9, gw * Math.min(1, M.t / M.dur), 2, '#2f6fd8');
      if (M.tombe) D.texte('OUPS !', cx, b.y + 28, 9, '#e8232b');
      else if (M.t > M.dur) D.texte('BRAVO !', cx, b.y + 28, 9, '#2fae5a');
    },
    note(M) {
      if (M.tombe) return { medaille: M.quand >= 4 ? 'bronze' : null, txt: 'TOMBE APRES ' + Math.floor(M.quand) + ' SECONDES' };
      return { medaille: M.max < 0.6 ? 'or' : 'argent', txt: M.max < 0.6 ? 'EQUILIBRE PARFAIT !' : 'TENU JUSQU\'AU BOUT !' };
    }
  },

  /* 🤸 ENCHAÎNEMENT AU SOL : touche quand l'étoile passe dans le rond */
  sol: {
    titre: 'ENCHAINEMENT AU SOL', emoji: '⭐', consigne: 'TOUCHE QUAND L\'ETOILE PASSE DANS LE ROND',
    init(M, P) {
      const ecarts = [0.85, 0.75, 0.95, 0.7, 0.8, 0.9, 0.72, 0.8], k = 1.2 - 0.1 * P.diff.niveau;
      let t = 1.2; M.notes = ecarts.map(e => { const n = { t, ok: null }; t += e * k; return n; });
      M.n = 0; M.fig = 0;
    },
    maj(M, P, dt, tap) {
      M.fig = Math.max(0, M.fig - dt);
      for (const n of M.notes) if (n.ok === null && M.t - n.t > 0.18) n.ok = false;
      if (tap) {
        const n = M.notes.find(n => n.ok === null && Math.abs(n.t - M.t) < 0.18);
        if (n) { n.ok = true; M.n++; M.fig = 0.5; PB.audio.jouer('figure'); }
        else PB.audio.jouer('clic');
      }
      return M.t > M.notes[M.notes.length - 1].t + 0.8;
    },
    dessin(c, M, P, b) {
      const D = PB.decors, R = D.R.bind(D), sol = b.y + b.h - 26, cx = b.x + 70;
      R(b.x, b.y, b.w, b.h, '#f3e2c4'); R(b.x, sol, b.w, 26, '#2f6fd8'); R(b.x, sol, b.w, 2, '#5aa9ff');
      const haut = (PB.CONFIG.PERSOS[P.id] || {}).haut || 32, u = M.fig > 0 ? 1 - M.fig / 0.5 : 0;
      c.save(); c.translate(cx, sol - Math.sin(u * Math.PI) * 26 - haut * 0.8); c.rotate(u * Math.PI * 2); c.scale(1.6, 1.6);
      PB.sprites.joueur(c, P.id, 0, haut / 2, 0, u ? 'saut' : 'debout', P.tenue); c.restore();
      const ly = b.y + b.h - 12, cible = b.x + b.w - 150;                          /* la ligne des étoiles */
      c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.beginPath(); c.arc(cible, ly, 8, 0, Math.PI * 2); c.stroke();
      for (const n of M.notes) {
        const x = cible + (n.t - M.t) * 100;
        if (x < b.x - 6 || x > b.x + b.w + 6 || n.ok === true) continue;
        PB.sprites.etoile(c, x, ly, n.ok === false ? '#7a7f8a' : '#ffe066');
      }
      D.texte('FIGURES : ' + M.n + ' / 8', b.x + b.w - 50, b.y + 10, 5, '#1d1f26');
      if (M.fig > 0.2) D.texte(['BRAVO !', 'SUPER !', 'WAOUH !'][M.n % 3], cx + 50, b.y + 24, 7, '#ff3d8b');
    },
    note(M) { return { medaille: medailleSelon(M.n, 7, 5, 3), txt: M.n + ' FIGURES REUSSIES SUR 8' }; }
  }
};

/* =========================================================
   LE MOTEUR DES ÉPREUVES
   ========================================================= */
const demarrerAvantSports = PB.jeu.demarrer;
PB.jeu.demarrer = function (etape) {
  demarrerAvantSports.call(this, etape);
  const P = this.partie;
  P.epreuves = (P.niv.epreuves || []).map(e => Object.assign({}, e, { fait: false, medaille: null }));
  P.mini = null; P.medailles = { or: 0, argent: 0, bronze: 0 };
  PB.ui.hud(P, true);
};

Object.assign(PB.jeu, {
  /* la boîte du mini-jeu, au milieu de l'écran */
  boiteMini() { const px = Math.round(this.W / 2 - 112); return { x: px + 6, y: 46, w: 212, h: 96, px, py: 28, pw: 224, ph: 134 }; },

  lancerMini(P, e) {
    const E = PB.entree, J = PB.MINIJEUX[e.jeu];
    P.p.x = e.x; P.p.vy = 0; P.p.y = PB.CONFIG.SOL; P.p.auSol = true;
    E.sautPresse = false; E.saut = false; E.bas = false;
    P.mini = { e, J, t: 0, phase: 'intro' };
    J.init(P.mini, P);
    PB.audio.jouer('sifflet');
  },

  majMini(P, dt) {
    const M = P.mini, E = PB.entree, tap = E.sautPresse;
    E.sautPresse = false; M.t += dt;
    if (M.phase === 'intro') { if (M.t > 2.2 || (tap && M.t > 0.6)) { M.phase = 'jeu'; M.t = 0; } return; }
    if (M.phase === 'jeu') {
      if (M.J.maj(M, P, dt, tap)) { M.phase = 'fin'; M.t = 0; M.res = M.J.note(M, P); this.recompense(P, M); }
      return;
    }
    if (M.t > 2.6 || (tap && M.t > 0.9)) { M.e.fait = true; M.e.medaille = M.res.medaille; P.mini = null; E.saut = false; }
  },

  /* médaille : des points, et l'or redonne un ❤️ */
  recompense(P, M) {
    const m = M.res.medaille, gain = Math.round(PB.CONFIG.MEDAILLES[m || 'rien'] * P.diff.multi);
    P.pts += gain; M.gain = gain;
    if (m) P.medailles[m]++;
    M.coeur = m === 'or' && P.coeurs < P.coeursMax;
    if (M.coeur) P.coeurs++;
    PB.audio.jouer(m ? 'medaille' : 'faux');
    this.particules(P, P.p.x, PB.CONFIG.SOL - 40, m ? 24 : 6, m ? [PB.sprites.couleurMedaille(m), '#ffffff', '#ff6b8b'] : ['#ffffff']);
    PB.ui.hud(P, true);
  }
});

/* la course s'arrête pendant un mini-jeu */
const avantPhysiqueAvantSports = PB.jeu.avantPhysique;
PB.jeu.avantPhysique = function (P, dt) {
  if (P.mini) { this.majMini(P, dt); return true; }
  for (const e of P.epreuves || []) {
    if (e.fait || !P.p.auSol || P.p.x < e.x) continue;
    this.lancerMini(P, e); return true;
  }
  return avantPhysiqueAvantSports.call(this, P, dt);
};

/* dans une piscine, on nage sans manquer d'air */
const respirerAvantSports = PB.jeu.respirer;
PB.jeu.respirer = function (P, dt, eau) {
  if (!P.niv.piscine && !P.niv.eauLibre) return respirerAvantSports.call(this, P, dt, eau);
  if (eau && !P.dansLEau) PB.ui.annonce(P.niv.annonceEau || '🏊 À l\'eau ! Touche l\'écran pour nager · attention aux bouées');
  P.dansLEau = eau;
  return false;
};

/* l'eau d'une piscine : carrelage bleu et lignes d'eau */
const eauFondAvantSports = PB.decors.eauFond;
PB.decors.eauFond = function (c, x, w, H, t) {
  const P = PB.jeu.partie;
  if (!P || !P.niv.piscine) return eauFondAvantSports.call(this, c, x, w, H, t);
  this.c = c; const R = this.R.bind(this), C = PB.CONFIG, SOL = C.SOL, top = C.EAU_HAUT;
  for (let k = 0; k < w; k += 8) for (let y = SOL; y < H; y += 8) R(x + k, y, 7, 7, ((k + y) / 8) % 2 ? '#bfe7ff' : '#9fd8f5');
  const g = c.createLinearGradient(0, top, 0, SOL); g.addColorStop(0, 'rgba(90,200,240,0.55)'); g.addColorStop(1, 'rgba(30,120,200,0.7)');
  c.fillStyle = g; c.fillRect(x, top, w, SOL - top);
  for (let k = 0; k < w; k += 8) for (let y = top + 20; y < SOL; y += 8) R(x + k, y, 1, 1, 'rgba(255,255,255,0.2)');
  R(x, SOL - 6, w, 3, '#1d2433');                                         /* la ligne noire au fond */
  for (const bx of [x, x + w - 4]) R(bx, top - 8, 4, SOL - top + 8, '#e8eef5');
  for (let k = 0; k < w; k += 5) R(x + k, top + 1, 4, 2, (k / 5) % 2 ? '#ffffff' : '#e8232b');   /* ligne d'eau */
};

/* ---------------- dessins ---------------- */
Object.assign(PB.sprites, {
  couleurMedaille(m) { return { or: '#ffd23f', argent: '#d6dde6', bronze: '#d08a4a' }[m] || '#7a7f8a'; },
  medaille(c, x, y, m, r) {
    this.c = c; const R = this.R.bind(this); r = r || 6;
    R(x - r + 1, y - r * 2 - 2, 3, r + 3, '#2f6fd8'); R(x + r - 4, y - r * 2 - 2, 3, r + 3, '#e8232b');
    c.fillStyle = this.couleurMedaille(m); c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.5)'; c.beginPath(); c.arc(x - r / 3, y - r / 3, r / 3, 0, Math.PI * 2); c.fill();
  },
  ballonFoot(c, x, y, r) {
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#1d1f26'; c.beginPath(); c.arc(x, y, r * 0.4, 0, Math.PI * 2); c.fill();
    this.c = c; this.R(x - r, y, 1, 1, '#1d1f26'); this.R(x + r - 1, y - 1, 1, 1, '#1d1f26');
  },
  javelot(c, x, y, a, l) {
    c.save(); c.translate(x, y); c.rotate(-a);
    c.fillStyle = '#d6dde6'; c.fillRect(-l / 2, -1, l, 2); c.fillStyle = '#e8232b'; c.fillRect(-2, -1, 5, 2); c.fillStyle = '#5b5f68'; c.fillRect(l / 2 - 3, -1, 3, 2);
    c.restore();
  },
  etoile(c, x, y, col) {
    c.fillStyle = col; c.beginPath();
    for (let k = 0; k < 10; k++) { const r = k % 2 ? 3 : 7, a = -Math.PI / 2 + k * Math.PI / 5; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
    c.closePath(); c.fill();
  }
});

/* le panneau de l'épreuve, posé dans le décor (avec la médaille gagnée) */
Object.assign(PB.decors, {
  panneauEpreuve(c, x, sol, e, t) {
    this.c = c; const R = this.R.bind(this), J = PB.MINIJEUX[e.jeu];
    R(x - 34, sol - 64, 4, 64, '#5b5f68'); R(x + 30, sol - 64, 4, 64, '#5b5f68');
    R(x - 40, sol - 80, 80, 20, '#1d2433'); R(x - 38, sol - 78, 76, 16, e.fait ? '#2fae5a' : '#ff3d8b');
    this.texte(e.fait ? 'FINI !' : 'EPREUVE', x, sol - 70, 5, '#ffffff');
    this.texte(J.titre, x, sol - 88, 4, '#1d2433');
    for (let k = 0; k < 8; k++) R(x - 32 + k * 8, sol - 2, 4, 2, '#ffffff');                 /* ligne de départ */
    if (e.fait && e.medaille) PB.sprites.medaille(c, x, sol - 40 + Math.round(Math.sin(t * 3) * 2), e.medaille, 7);
    else if (!e.fait) { R(x - 2, sol - 56, 4, 10, '#ffe066'); R(x - 2, sol - 44, 4, 4, '#ffe066'); }
  }
});
const niveauAvantSports = PB.decors.niveau;
PB.decors.niveau = function (c, camX, W, H, t, niv, prog) {
  niveauAvantSports.call(this, c, camX, W, H, t, niv, prog);
  const P = PB.jeu.partie;
  if (!P || P.niv !== niv || !P.epreuves) return;
  for (const e of P.epreuves) if (e.x - camX > -60 && e.x - camX < W + 60) this.panneauEpreuve(c, e.x + 20 - camX, PB.CONFIG.SOL, e, t);
};

/* par-dessus le jeu : le mini-jeu en cours */
const dessinerPartieAvantSports = PB.jeu.dessinerPartie;
PB.jeu.dessinerPartie = function (c) {
  dessinerPartieAvantSports.call(this, c);
  const P = this.partie, M = P && P.mini;
  if (!M) return;
  const D = PB.decors, R = D.R.bind(D), b = this.boiteMini(), W = this.W;
  D.c = c;
  R(0, 0, W, this.H, 'rgba(15,10,30,0.55)');
  R(b.px - 2, b.py - 2, b.pw + 4, b.ph + 4, '#3a2440'); R(b.px, b.py, b.pw, b.ph, '#fff8ee');
  D.texte(M.J.titre, W / 2, b.py + 9, 7, '#ff3d8b');
  c.save(); c.beginPath(); c.rect(b.x, b.y, b.w, b.h); c.clip();
  M.J.dessin(c, M, P, b);
  c.restore(); D.c = c;
  D.texte(M.J.consigne, W / 2, b.y + b.h + 8, 4, '#3a2440');
  if (M.phase === 'intro') {
    R(b.x, b.y, b.w, b.h, 'rgba(255,248,238,0.85)');
    D.texte('PRET ?', W / 2, b.y + 30, 12, '#ff3d8b');
    D.texte(M.J.consigne, W / 2, b.y + 56, 4, '#3a2440');
    D.texte('TOUCHE POUR COMMENCER', W / 2, b.y + 74, 5, Math.floor(M.t * 4) % 2 ? '#2f6fd8' : '#ff3d8b');
  } else if (M.phase === 'fin') {
    const m = M.res.medaille;
    R(b.x, b.y, b.w, b.h, 'rgba(255,248,238,0.9)');
    if (m) PB.sprites.medaille(c, W / 2, b.y + 30 + Math.round(Math.sin(M.t * 4) * 2), m, 12);
    D.texte(m ? { or: 'MEDAILLE D\'OR !', argent: 'MEDAILLE D\'ARGENT !', bronze: 'MEDAILLE DE BRONZE !' }[m] : 'PAS DE MEDAILLE…', W / 2, b.y + 56, 7, m ? '#ff3d8b' : '#3a2440');
    D.texte(M.res.txt, W / 2, b.y + 70, 5, '#3a2440');
    D.texte('+' + M.gain + ' POINTS' + (M.coeur ? '  +1 COEUR' : ''), W / 2, b.y + 84, 5, '#2fae5a');
  }
};

/* =========================================================
   OBJETS À LANCER DU NIVEAU 3
   footBall ⚽ (foot) · temoin 🏃 (athlé) · eau 💦 (natation) · massue 🤹 (gym)
   ========================================================= */
PB.ARMES_SPORT = {
  footBall: { emoji: '⚽', txt: '⚽ Ballon de foot ! Tire sur les défenseurs', halo: 'rgba(255,255,255,0.5)' },
  temoin:   { emoji: '🏃', txt: '🏃 Témoin de relais ! Lance-le sur les obstacles', halo: 'rgba(255,210,63,0.45)' },
  eau:      { emoji: '💦', txt: '💦 Pistolet à eau ! Arrose les canards gonflables', halo: 'rgba(143,211,255,0.5)' },
  massue:   { emoji: '🤹', txt: '🤹 Massues de gym ! Lance-les sur les cerceaux', halo: 'rgba(255,127,191,0.4)' }
};
const bonusSpecialAvantSports = PB.jeu.bonusSpecial;
PB.jeu.bonusSpecial = function (P, b) {
  const A = PB.ARMES_SPORT[b.type];
  if (!A) return bonusSpecialAvantSports.call(this, P, b);
  this.donnerArme(P, { type: b.type, n: 3, emoji: A.emoji });
  PB.ui.annonce(A.txt);
  P.pts += Math.round(30 * P.diff.multi);
  this.particules(P, b.x, PB.CONFIG.SOL - b.h, 14, ['#ffe066', '#ffffff', '#5aa9ff']);
  PB.audio.jouer('dore');
  return true;
};
Object.assign(PB.sprites, {
  temoin(c, x, y, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = '#ffd23f'; c.fillRect(-6, -2, 12, 4); c.fillStyle = '#e0b520'; c.fillRect(-6, -2, 2, 4); c.fillRect(4, -2, 2, 4);
    c.restore();
  },
  gouttes(c, x, y, age) {
    this.c = c; const R = this.R.bind(this);
    for (let k = 0; k < 4; k++) R(x - k * 4, y + Math.round(Math.sin(age * 20 + k) * 1), 3, 2, k % 2 ? '#8fd3ff' : '#d8f3ff');
  }
});
const bonusAvantSports = PB.sprites.bonus, projectileAvantSports = PB.sprites.projectile;
PB.sprites.bonus = function (c, x, y, type, t) {
  const A = PB.ARMES_SPORT[type];
  if (!A) return bonusAvantSports.call(this, c, x, y, type, t);
  y = Math.round(y + Math.sin(t * 3) * 2);
  c.fillStyle = A.halo; c.beginPath(); c.arc(x, y, 12 + Math.sin(t * 5), 0, Math.PI * 2); c.fill();
  if (type === 'footBall') this.ballonFoot(c, x, y, 6);
  else if (type === 'temoin') this.temoin(c, x, y, -0.6);
  else if (type === 'eau') {
    this.c = c; const R = this.R.bind(this);
    R(x - 7, y - 4, 12, 5, '#2fae5a'); R(x + 5, y - 3, 4, 2, '#ffd23f'); R(x - 6, y + 1, 4, 6, '#2fae5a'); R(x - 4, y - 8, 6, 4, '#8fd3ff');
  } else this.massue(c, x, y + 6, false, t * 0.2);
};
PB.sprites.projectile = function (c, x, y, a, age) {
  if (a.type === 'footBall') return this.ballonFoot(c, x, y, 4);
  if (a.type === 'temoin') return this.temoin(c, x, y, age * 14);
  if (a.type === 'eau') return this.gouttes(c, x, y, age);
  if (a.type === 'massue') return this.massue(c, x, y + 6, false, age);
  return projectileAvantSports.call(this, c, x, y, a, age);
};

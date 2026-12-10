/* =========================================================
   DÉFIS : trous dans le sol et panneaux suspendus  ✏️
   ========================================================= */
window.PB = window.PB || {};

Object.assign(PB.decors, {
  /* trou dans le sol (x = bord gauche à l'écran, w = largeur) */
  trou(c, x, w, H, t) {
    this.c = c;
    const R = this.R.bind(this), SOL = PB.CONFIG.SOL;
    R(x, SOL, w, H - SOL, '#1a1424');
    R(x, SOL, w, 3, '#2c2236');
    R(x - 1, SOL, 2, 6, 'rgba(0,0,0,0.35)'); R(x + w - 1, SOL, 2, 6, 'rgba(0,0,0,0.35)');
    for (let k = 4; k < w - 2; k += 7) R(x + k, SOL + 8 + (k * 5) % 9, 1, 1, '#3d3050');   /* petits cailloux au fond */
  },

  /* panneau qui pend : il faut se baisser pour passer dessous */
  panneau(c, x, sol, etape, t) {
    this.c = c;
    const R = this.R.bind(this);
    const col = { cabana: ['#ff6b8b', '#ffffff'], chapelier: ['#6a2bb8', '#ffe066'], kiabi: ['#2f6fb0', '#ffffff'], denain: ['#e8232b', '#ffd23f'], tortuga: ['#1d1f26', '#ffffff'], noel: ['#c8102e', '#ffffff'], halloween: ['#ff7a1a', '#1d1f26'], paques: ['#ff7fbf', '#ffffff'], foot: ['#2fae5a', '#ffffff'], athle: ['#c8553d', '#ffffff'], natation: ['#2f6fd8', '#ffffff'], gym: ['#ff4d9d', '#ffffff'], urbain: ['#ff7a1a', '#ffffff'], golf: ['#2f7a4a', '#ffffff'] }[etape] || (PB.COULEUR_ETAPE || {})[etape] || ['#ff6b8b', '#ffffff'];
    const bal = Math.round(Math.sin(t * 2 + x * 0.05));
    R(x - 5 + bal, 0, 1, sol - 40, '#5b5f68'); R(x + 4 + bal, 0, 1, sol - 40, '#5b5f68');
    R(x - 9 + bal, sol - 41, 18, 26, '#3a2440');
    R(x - 8 + bal, sol - 40, 16, 24, col[0]);
    for (let k = 0; k < 16; k += 4) R(x - 8 + k + bal, sol - 40, 2, 2, col[1]);
    /* flèche ⬇ : « baisse-toi ! » */
    R(x - 1 + bal, sol - 36, 2, 9, col[1]);
    R(x - 4 + bal, sol - 28, 8, 2, col[1]); R(x - 3 + bal, sol - 26, 6, 2, col[1]); R(x - 2 + bal, sol - 24, 4, 2, col[1]); R(x - 1 + bal, sol - 22, 2, 2, col[1]);
  }
});

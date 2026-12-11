/* =========================================================
   AJUSTE-MENU : rapetisse (« dézoome ») chaque menu pour qu'il
   tienne en entier dans l'écran, sans devoir faire défiler.

   ✏️ ZOOM_MIN = la taille la plus petite permise (0.5 = moitié).
      Si un menu est encore trop grand à cette taille, on peut
      toujours le faire défiler.
   ========================================================= */
window.PB = window.PB || {};

PB.ajusteMenu = {
  ZOOM_MIN: 0.5,
  marge: 28,                     /* pixels gardés autour du panneau */
  prevu: false,

  ajuster() {
    this.prevu = false;
    const H = window.innerHeight, L = window.innerWidth;
    document.querySelectorAll('.ecran:not(.cache) .panneau, #verrou .panneau').forEach(p => {
      /* 1. on remet la taille normale pour mesurer le vrai contenu */
      p.style.zoom = 1; p.style.maxHeight = ''; p.style.maxWidth = '';
      const haut = p.scrollHeight, large = p.scrollWidth;
      /* 2. on calcule combien il faut rapetisser */
      let z = Math.min(1, (H - this.marge) / haut, (L - this.marge) / large);
      z = Math.max(this.ZOOM_MIN, Math.floor(z * 100) / 100);
      /* 3. on applique (les tailles max sont corrigées pour rester à 96 % de l'écran) */
      p.style.zoom = z;
      if (z < 1) { p.style.maxHeight = Math.floor(H * 0.96 / z) + 'px'; p.style.maxWidth = Math.floor(L * 0.96 / z) + 'px'; }
    });
  },

  plusTard() {                   /* on attend la prochaine image pour ne pas recalculer 10 fois */
    if (this.prevu) return;
    this.prevu = true;
    requestAnimationFrame(() => this.ajuster());
  },

  init() {
    window.addEventListener('resize', () => this.plusTard());
    window.addEventListener('orientationchange', () => setTimeout(() => this.plusTard(), 200));
    /* dès qu'un menu s'ouvre ou que son contenu change, on réajuste */
    new MutationObserver(() => this.plusTard())
      .observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this.plusTard());
    this.plusTard();
  }
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => PB.ajusteMenu.init());
else PB.ajusteMenu.init();

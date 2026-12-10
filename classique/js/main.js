/* =========================================================
   DÉMARRAGE + commandes (toucher, souris, clavier)
   ========================================================= */
window.addEventListener('DOMContentLoaded', () => {
  PB.storage.charger();
  PB.jeu.init();
  PB.ui.init();

  const E = PB.entree;
  const zone = document.getElementById('jeu');
  const appui = () => {
    PB.audio.init();
    if (PB.jeu.etat === 'jeu') { E.saut = true; E.sautPresse = true; }
    else if (PB.jeu.etat === 'intro' || PB.jeu.etat === 'route') PB.jeu.avancerDialogue();
  };
  zone.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, .ecran, #dialogue')) return;
    e.preventDefault();
    appui();
  });
  const lacher = () => { E.saut = false; };
  window.addEventListener('pointerup', lacher);
  window.addEventListener('pointercancel', lacher);

  const baisse = document.getElementById('btn-baisse');
  baisse.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); E.bas = true; });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => baisse.addEventListener(n, () => { E.bas = false; }));

  const lance = document.getElementById('btn-lance');
  lance.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); PB.audio.init(); if (PB.jeu.etat === 'jeu') E.lance = true; });

  const SAUT = ['Space', 'ArrowUp', 'KeyW', 'KeyZ'];
  const LANCE = ['KeyX', 'KeyD', 'ArrowRight', 'ShiftLeft', 'ShiftRight', 'Enter'];
  window.addEventListener('keydown', (e) => {
    if (SAUT.includes(e.code) || e.code === 'ArrowDown' || e.code === 'KeyS') e.preventDefault();
    if (e.repeat) return;
    if (SAUT.includes(e.code) || (e.code === 'Enter' && (PB.jeu.etat === 'intro' || PB.jeu.etat === 'route'))) appui();
    if (e.code === 'ArrowDown' || e.code === 'KeyS') E.bas = true;
    if (LANCE.includes(e.code) && PB.jeu.etat === 'jeu') { e.preventDefault(); E.lance = true; }
    if (e.code === 'KeyP' || e.code === 'Escape') {
      if (PB.jeu.etat === 'jeu') PB.jeu.pause(); else if (PB.jeu.etat === 'pause') PB.jeu.reprendre();
    }
  });
  window.addEventListener('keyup', (e) => {
    if (SAUT.includes(e.code)) E.saut = false;
    if (e.code === 'ArrowDown' || e.code === 'KeyS') E.bas = false;
  });

  /* pause automatique si on change d'application */
  document.addEventListener('visibilitychange', () => { if (document.hidden) PB.jeu.pause(); });
  /* bloque le menu du clic long et le zoom */
  document.addEventListener('contextmenu', (e) => e.preventDefault());
});

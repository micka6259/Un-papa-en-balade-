/* =========================================================
   SAUVEGARDE dans le navigateur (localStorage)
   ========================================================= */
window.PB = window.PB || {};

PB.storage = {
  CLE: 'papa-en-balade-v1',
  d: null,
  charger() {
    let lu = null;
    try { lu = JSON.parse(localStorage.getItem(this.CLE)); } catch (e) { lu = null; }
    this.d = Object.assign({ records: {}, son: true, perso: 'papa', tenue: 'hiver', difficulte: 'normal', tutoVu: false, introVue: false }, lu || {});
    this.d.cartes = this.d.cartes || {};
    this.d.tirelire = this.d.tirelire || 0;          /* doudous gardés d'une partie à l'autre */
    this.d.debloques = this.d.debloques || {};       /* personnages des cartes achetés */
    if (!this.d.mode) {                              /* mode duo 👥 (l'ancien « Papa + Fiston » devient un duo) */
      this.d.mode = this.d.perso === 'duo' ? 'duo' : 'solo';
      this.d.duo = this.d.perso === 'duo' ? ['papa', 'fiston'] : [];
      this.d.solo = this.d.perso === 'duo' ? 'papa' : this.d.perso;
    }
    this.d.duo = this.d.duo || [];
  },
  sauver() { try { localStorage.setItem(this.CLE, JSON.stringify(this.d)); } catch (e) { /* ignoré */ } },
  regler(cle, val) { this.d[cle] = val; this.sauver(); },
  record(etape) { return this.d.records[etape] || { score: 0, etoiles: 0 }; },
  /* Renvoie true si nouveau record */
  enregistrer(etape, score, etoiles) {
    const r = this.record(etape);
    const nouveau = score > r.score;
    this.d.records[etape] = { score: Math.max(score, r.score), etoiles: Math.max(etoiles, r.etoiles) };
    this.sauver();
    return nouveau;
  }
};

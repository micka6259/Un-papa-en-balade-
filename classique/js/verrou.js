/* =========================================================
   CADENAS 🔒 : il faut le code secret pour jouer.
   Le code n'est pas écrit ici : on garde seulement son
   EMPREINTE (SHA-256). Majuscules / minuscules : peu importe.
   Une fois le bon code tapé, l'appareil s'en souvient.
   ✏️ Pour changer de code : demander une nouvelle empreinte.
   ========================================================= */
window.PB = window.PB || {};

PB.verrou = {
  EMPREINTE: 'e49b1b820ecef72a6163f820dfa17f4b7ccf2e7f2aa88a86e69837e0d132544e',
  CLE: 'papa-en-balade-ouvert',

  /* empreinte SHA-256 d'un texte (en hexadécimal) */
  sha256(texte) {
    const k = [], h = [];
    let n = 2, i = 0;
    const frac = x => ((x - Math.floor(x)) * 4294967296) | 0;
    while (i < 64) {
      let premier = true;
      for (let d = 2; d * d <= n; d++) if (n % d === 0) { premier = false; break; }
      if (premier) { if (i < 8) h[i] = frac(Math.pow(n, 1 / 2)); k[i++] = frac(Math.pow(n, 1 / 3)); }
      n++;
    }
    const octets = Array.from(new TextEncoder().encode(texte)), l = octets.length * 8;
    octets.push(0x80);
    while (octets.length % 64 !== 56) octets.push(0);
    for (let s = 56; s >= 0; s -= 8) octets.push(s >= 32 ? 0 : (l >>> s) & 255);
    const rot = (x, r) => (x >>> r) | (x << (32 - r));
    for (let b = 0; b < octets.length; b += 64) {
      const w = [];
      for (let t = 0; t < 64; t++) {
        if (t < 16) w[t] = (octets[b + t * 4] << 24) | (octets[b + t * 4 + 1] << 16) | (octets[b + t * 4 + 2] << 8) | octets[b + t * 4 + 3];
        else {
          const s0 = rot(w[t - 15], 7) ^ rot(w[t - 15], 18) ^ (w[t - 15] >>> 3), s1 = rot(w[t - 2], 17) ^ rot(w[t - 2], 19) ^ (w[t - 2] >>> 10);
          w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
        }
      }
      let [a, bb, c, d, e, f, g, hh] = h;
      for (let t = 0; t < 64; t++) {
        const t1 = (hh + (rot(e, 6) ^ rot(e, 11) ^ rot(e, 25)) + ((e & f) ^ (~e & g)) + k[t] + w[t]) | 0;
        const t2 = ((rot(a, 2) ^ rot(a, 13) ^ rot(a, 22)) + ((a & bb) ^ (a & c) ^ (bb & c))) | 0;
        hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
      }
      [a, bb, c, d, e, f, g, hh].forEach((v, j) => { h[j] = (h[j] + v) | 0; });
    }
    return h.map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
  },

  bon(code) { return this.sha256('papa-en-balade:' + code.trim().toLowerCase()) === this.EMPREINTE; },

  init() {
    const ecran = document.getElementById('verrou');
    let deja = null;
    try { deja = localStorage.getItem(this.CLE); } catch (e) { /* ignoré */ }
    if (deja === this.EMPREINTE) { ecran.remove(); return; }
    const champ = document.getElementById('verrou-code'), msg = document.getElementById('verrou-msg');
    const essayer = () => {
      if (this.bon(champ.value)) {
        try { localStorage.setItem(this.CLE, this.EMPREINTE); } catch (e) { /* ignoré */ }
        ecran.remove();
      } else {
        msg.textContent = '❌ Ce n\'est pas le bon code, réessaie !';
        champ.value = ''; champ.focus();
      }
    };
    document.getElementById('verrou-ok').onclick = essayer;
    champ.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') essayer(); });
    ['pointerdown', 'keyup'].forEach(n => ecran.addEventListener(n, e => e.stopPropagation()));
  }
};
window.addEventListener('DOMContentLoaded', () => PB.verrou.init());

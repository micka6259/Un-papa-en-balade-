/* =========================================================
   PARTIE 2 – LA GRANDE AVENTURE EN 3D : porte d'entrée
   Chargée par js/partie2-menu.js seulement quand on en a besoin.
   Moteur 3D : three.js (licence MIT, voir LICENSE-three.txt).
   ========================================================= */
import { jouerNiveau as niveau } from './moteur3d.js?v=34';
import { cinematique as cine } from './cinematique3d.js?v=34';

export const jouerNiveau = (id, retour) => niveau(window.PB, id, retour);
export const cinematique = (puis) => cine(window.PB, puis);

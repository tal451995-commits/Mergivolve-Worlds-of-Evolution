/* Feature switches.
   evolution = species / eggs / album (needed so monsters exist and can live in the Digital World).
   ON by default in every build (live included). Set to false here — or open the page with ?evo=0 — to switch it off. */
window.MERGIVOLVE_FEATURES={evolution:!/[?&]evo=0/.test(location.search),world:true};

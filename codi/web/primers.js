// Mateixes funcions que ../primers.js, en format de script de navegador.
// Les carrega index.html (amb <script>) i worker.js (amb importScripts).

function esPrimer(n) {
  if (n < 2) return false;
  if (n % 2 === 0) return n === 2;
  for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false;
  return true;
}

function comptaPrimers(desde, fins) {
  let quantitat = 0;
  for (let n = desde; n < fins; n++) if (esPrimer(n)) quantitat++;
  return quantitat;
}

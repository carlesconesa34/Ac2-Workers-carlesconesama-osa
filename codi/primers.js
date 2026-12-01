// Funcions de càlcul compartides per tots els exercicis.
// És una feina "de CPU pura": no fa cap entrada/sortida, només operacions aritmètiques.

function esPrimer(n) {
  if (n < 2) return false;
  if (n % 2 === 0) return n === 2;
  for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false;
  return true;
}

// Quants primers hi ha a l'interval [desde, fins)?
function comptaPrimers(desde, fins) {
  let quantitat = 0;
  for (let n = desde; n < fins; n++) if (esPrimer(n)) quantitat++;
  return quantitat;
}

module.exports = { esPrimer, comptaPrimers };

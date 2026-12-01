// Activitat 3 - Exercici 1 - Versió seqüencial
//
//   node 01-sequencial.js [LIMIT=10000000]
//
// Compta quants nombres primers hi ha per sota de LIMIT fent servir un sol fil.
const { comptaPrimers } = require('./primers');

const LIMIT = Number(process.argv[2] ?? 10_000_000);

console.log(`Comptant primers menors que ${LIMIT.toLocaleString('ca')} amb 1 fil...`);
const t0 = performance.now();
const quantitat = comptaPrimers(0, LIMIT);
const ms = performance.now() - t0;

console.log(`Resultat: ${quantitat} primers`);
console.log(`Temps:    ${ms.toFixed(0)} ms`);

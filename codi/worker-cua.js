// Activitat 3 - Exercici 3 - Worker persistent per a la cua de tasques
//
// A diferència de worker-primers.js, aquest worker NO acaba després d'una tasca:
// es queda esperant missatges. Per cada { desde, fins } que rep, respon amb el resultat.
const { parentPort, threadId } = require('node:worker_threads');
const { comptaPrimers } = require('./primers');

parentPort.on('message', ({ desde, fins }) => {
  const t0 = performance.now();
  const quantitat = comptaPrimers(desde, fins);
  parentPort.postMessage({ desde, fins, quantitat, ms: performance.now() - t0, threadId });
});

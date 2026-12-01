// Activitat 3 - Exercici 2 - Codi que s'executa DINS de cada Worker
//
// Un worker té el seu propi event loop i la seva pròpia memòria (no veu les
// variables del fil principal). Rep les dades d'entrada a `workerData` i es
// comunica amb el fil principal per `parentPort`.
const { workerData, parentPort, threadId } = require('node:worker_threads');
const { comptaPrimers } = require('./primers');

// TODO 2.1:
//  - calcula els primers de [workerData.desde, workerData.fins)
//  - mesura quant has tardat
//  - envia al fil principal un objecte { desde, fins, quantitat, ms, threadId }
//    amb parentPort.postMessage(...)

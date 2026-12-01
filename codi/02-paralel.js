// Activitat 3 - Exercici 2 - Versió paral·lela amb worker_threads
//
//   node 02-paralel.js [LIMIT=10000000] [FILS=nuclis]
//
// Dividim [0, LIMIT) en FILS trossos iguals. Cada tros el calcula un Worker
// (worker-primers.js) en un fil propi. Al final ajuntem els resultats.
const { Worker } = require('node:worker_threads');
const os = require('node:os');
const path = require('node:path');

const LIMIT = Number(process.argv[2] ?? 10_000_000);
const FILS = Number(process.argv[3] ?? os.availableParallelism());
const FITXER_WORKER = path.join(__dirname, 'worker-primers.js');

// Crea un Worker que calcula el tros { desde, fins }.
// Ha de retornar una Promise que es resol amb el missatge que envia el worker.
function executaWorker(tros) {
  return new Promise((resolve, reject) => {
    // TODO 2.2:
    //  - crea un new Worker(FITXER_WORKER, { workerData: tros })
    //  - quan arribi un 'message', resol la promesa amb les dades rebudes
    //  - si hi ha un 'error', rebutja la promesa
    //  - si fa 'exit' amb codi !== 0, rebutja-la també
  });
}

async function main() {
  console.log(`Comptant primers menors que ${LIMIT.toLocaleString('ca')} amb ${FILS} fils...`);
  const t0 = performance.now();

  // Dividim l'interval en FILS trossos consecutius
  const trossos = [];
  for (let i = 0; i < FILS; i++) {
    trossos.push({
      desde: Math.floor((LIMIT / FILS) * i),
      fins: Math.floor((LIMIT / FILS) * (i + 1)),
    });
  }

  // Llancem tots els workers alhora i esperem que acabin tots
  const resultats = await Promise.all(trossos.map(executaWorker));

  // TODO 2.3: suma les quantitats de tots els resultats i mostra, per a cada
  //           worker, el seu tros, el threadId i quant ha tardat.
  const quantitat = 0;

  const ms = performance.now() - t0;
  console.log(`Resultat: ${quantitat} primers`);
  console.log(`Temps:    ${ms.toFixed(0)} ms`);
}

main();

// Activitat 3 - Exercici 3 - Repartiment dinàmic amb una cua de tasques
//
//   node 03-cua.js [LIMIT=10000000] [FILS=nuclis] [TROSSOS=100]
//
// En lloc de donar un tros gran a cada worker, partim la feina en molts trossos
// petits i els anem repartint: quan un worker acaba, li donem el següent.
const { Worker } = require('node:worker_threads');
const os = require('node:os');
const path = require('node:path');

const LIMIT = Number(process.argv[2] ?? 10_000_000);
const FILS = Number(process.argv[3] ?? os.availableParallelism());
const TROSSOS = Number(process.argv[4] ?? 100);
const FITXER_WORKER = path.join(__dirname, 'worker-cua.js');

console.log(`Comptant primers menors que ${LIMIT.toLocaleString('ca')} amb ${FILS} fils i ${TROSSOS} trossos...`);
const t0 = performance.now();

// La cua de feina pendent
const cua = [];
for (let i = 0; i < TROSSOS; i++) {
  cua.push({ desde: Math.floor((LIMIT / TROSSOS) * i), fins: Math.floor((LIMIT / TROSSOS) * (i + 1)) });
}

let quantitat = 0;
let pendents = TROSSOS;
const trossosPerWorker = new Map(); // threadId - nombre de trossos fets

// TODO 3.1: crea FILS workers (worker-cua.js). Per a cadascun:
//   - envia-li el primer tros de la cua (cua.shift())
//   - quan respongui:
//       - acumula el resultat i compta quants trossos ha fet aquell worker
//       - si queden trossos a la cua, envia-li el següent
//       - si no, acaba'l amb worker.terminate()
//   - quan s'hagin rebut tots els resultats (pendents === 0), mostra:
//       - el total de primers i el temps
//       - quants trossos ha processat cada worker

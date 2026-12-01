// Activitat 3 - Exercici 4 - Memòria compartida i condicions de carrera
//
//   node 04-carrera.js [FILS=4] [INCREMENTS=1000000]
//
// Tots els workers comparteixen el MATEIX comptador (un SharedArrayBuffer)
// i cadascun el incrementa INCREMENTS vegades. Quin valor tindrà al final?
const { Worker, isMainThread, workerData } = require('node:worker_threads');

if (isMainThread) {
  // --- Fil principal ----------------------------------------------
  const FILS = Number(process.argv[2] ?? 4);
  const INCREMENTS = Number(process.argv[3] ?? 1_000_000);

  const memoria = new SharedArrayBuffer(4); // 4 bytes = un enter de 32 bits
  const comptador = new Int32Array(memoria);

  const t0 = performance.now();
  let vius = FILS;
  for (let i = 0; i < FILS; i++) {
    // Aquest mateix fitxer fa de codi del worker (vegeu la branca else)
    const worker = new Worker(__filename, { workerData: { memoria, increments: INCREMENTS } });
    worker.on('exit', () => {
      if (--vius > 0) return;
      const esperat = FILS * INCREMENTS;
      const obtingut = comptador[0];
      console.log(`Esperat:  ${esperat}`);
      console.log(`Obtingut: ${obtingut}`);
      console.log(`Perduts:  ${esperat - obtingut} (${(((esperat - obtingut) / esperat) * 100).toFixed(1)} %)`);
      console.log(`Temps:    ${(performance.now() - t0).toFixed(0)} ms`);
    });
  }
} else {
  // --- Codi de cada worker ----------------------------------------
  const comptador = new Int32Array(workerData.memoria); // mateixa memoria, no una còpia!
  for (let i = 0; i < workerData.increments; i++) {
    comptador[0]++;
  }
}

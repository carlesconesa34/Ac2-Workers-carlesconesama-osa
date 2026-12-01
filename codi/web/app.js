// Activitat 3 - Exercici 5 - Codi del fil principal del navegador

// --- Animació: ens diu si el fil principal està lliure ------------
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const fps = document.getElementById('fps');
let x = 20;
let vx = 4;
let fotogrames = 0;
let ultimaMesura = performance.now();

function dibuixa(ara) {
  x += vx;
  if (x < 20 || x > canvas.width - 20) vx = -vx;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  ctx.arc(x, canvas.height / 2, 20, 0, Math.PI * 2);
  ctx.fillStyle = '#2b7de9';
  ctx.fill();

  fotogrames++;
  if (ara - ultimaMesura >= 500) {
    fps.textContent = Math.round((fotogrames * 1000) / (ara - ultimaMesura));
    fotogrames = 0;
    ultimaMesura = ara;
  }
  requestAnimationFrame(dibuixa);
}
requestAnimationFrame(dibuixa);

// --- Utilitats ----------------------------------------------------
const registre = document.getElementById('registre');
const inputN = document.getElementById('n');
inputN.value = navigator.hardwareConcurrency;

function escriu(text) {
  registre.textContent += text + '\n';
}

function limit() {
  return Number(document.getElementById('limit').value);
}

// Crea un worker, li envia un tros i retorna una Promise amb la seva resposta.
function executaWorker(tros) {
  return new Promise((resolve, reject) => {
    const worker = new Worker('worker.js');
    worker.onmessage = (e) => {
      resolve(e.data);
      worker.terminate();
    };
    worker.onerror = (e) => reject(e);
    worker.postMessage(tros);
  });
}

// --- Les tres maneres de calcular ---------------------------------
document.getElementById('btn-principal').onclick = () => {
  registre.textContent = '';
  escriu('Calculant al fil principal...');
  // Donem temps al navegador a pintar el missatge abans de bloquejar-nos
  setTimeout(() => {
    const t0 = performance.now();
    const quantitat = comptaPrimers(0, limit());
    escriu(`${quantitat} primers en ${(performance.now() - t0).toFixed(0)} ms`);
  }, 50);
};

document.getElementById('btn-1').onclick = async () => {
  registre.textContent = '';
  escriu('Calculant amb 1 worker...');
  const t0 = performance.now();
  const r = await executaWorker({ desde: 0, fins: limit() });
  escriu(`${r.quantitat} primers en ${(performance.now() - t0).toFixed(0)} ms`);
};

document.getElementById('btn-n').onclick = async () => {
  const n = Number(inputN.value);
  registre.textContent = '';
  escriu(`Calculant amb ${n} workers...`);
  const t0 = performance.now();

  // TODO 5.3: divideix [0, limit()) en n trossos, llança un worker per a cada tros
  //           amb executaWorker, espera'ls tots i suma les quantitats.
  const quantitat = '?';

  escriu(`${quantitat} primers en ${(performance.now() - t0).toFixed(0)} ms`);
};

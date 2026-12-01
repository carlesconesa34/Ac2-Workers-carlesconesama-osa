# Activitat 3 - Workers: càlcul en paral·lel

**Requisits:** Node.js 20 o superior i un navegador modern. Cap dependència externa.

## Objectius

- Mesurar el temps d'una tasca de càlcul intensiu i veure que només aprofita un nucli.
- Dividir la tasca en parts, executar-les en paral·lel amb **`worker_threads`** i ajuntar els resultats.
- Calcular l'**acceleració** (*speedup*) i entendre'n els límits: nombre de nuclis, desequilibri de càrrega, cost de crear fils.
- Implementar un repartiment dinàmic amb una **cua de tasques**.
- Descobrir les **condicions de carrera** amb memòria compartida i resoldre-les amb `Atomics`.
- Fer servir **Web Workers** al navegador per no bloquejar la interfície.

## El problema

Volem saber quants nombres primers hi ha per sota de 10.000.000. La funció `comptaPrimers(desde, fins)` de `codi/primers.js` ho fa provant divisors. És feina de CPU pura: cap espera d'entrada/sortida, només càlcul. Per tant, l'event loop no ens ajuda gens: cal fer servir **més nuclis**.

Un *worker* és un fil d'execució amb el seu propi event loop i la seva pròpia memòria. Es comunica amb el fil principal amb missatges:

```
fil principal                           worker
  new Worker('fitxer.js', { workerData }) ──>  llegeix workerData
                                               calcula...
  worker.on('message', ...)  <────────────────  parentPort.postMessage(resultat)
```

## Organització

```
03-workers/
├── README.md  RESPOSTES.md  RUBRICA.md
└── codi/
    ├── primers.js           funcions de càlcul (no cal tocar-lo)
    ├── 01-sequencial.js     versió amb un sol fil
    ├── 02-paralel.js        versió amb N workers           (a completar)
    ├── worker-primers.js    codi de cada worker            (a completar)
    ├── 03-cua.js            repartiment dinàmic            (a completar)
    ├── worker-cua.js        worker persistent per a la cua
    ├── 04-carrera.js        memòria compartida
    └── web/
        ├── servidor.js      servidor estàtic: node web/servidor.js
        ├── index.html  app.js  primers.js
        └── worker.js        Web Worker                     (a completar)
```

Treballa dins de `codi/`.

---

## Exercici 1 - La versió seqüencial

1.1. Esbrina quants nuclis lògics té el teu ordinador: `node -p "os.availableParallelism()"`.

1.2. Executa `node 01-sequencial.js` i anota el temps. Si tarda més de 10 s, fes servir un límit més petit (p. ex. `node 01-sequencial.js 5000000`) i **mantén el mateix límit en tota l'activitat**.

1.3. Torna'l a executar amb el monitor del sistema obert (`htop`, `top`, Administrador de tasques). Quin percentatge de CPU fa servir el procés? Quants nuclis estan treballant?

---

## Exercici 2 - Dividir i vèncer amb `worker_threads`

2.1. Completa `worker-primers.js`: ha de llegir `workerData.desde` i `workerData.fins`, calcular els primers, mesurar el temps i enviar `{ desde, fins, quantitat, ms, threadId }` al fil principal amb `parentPort.postMessage`.

2.2. Completa la funció `executaWorker(tros)` de `02-paralel.js`. Ha de retornar una `Promise` que:
- es resol amb el missatge del worker (`'message'`),
- es rebutja si hi ha un `'error'`,
- es rebutja si el worker fa `'exit'` amb un codi diferent de 0.

2.3. Completa el `TODO 2.3`: suma les quantitats i mostra una línia per worker amb el seu tros, el `threadId` i el temps. Comprova que el resultat total és **el mateix** que el de la versió seqüencial.

2.4. Omple la taula de `RESPOSTES.md` executant `node 02-paralel.js 10000000 F` amb F = 1, 2, 4, el nombre de nuclis i el doble del nombre de nuclis. Calcula:
- **Acceleració** = temps seqüencial / temps paral·lel
- **Eficiència** = acceleració / F

2.5. Mira els temps de cada worker. Són iguals? Quin és el més lent i per què? Quin worker determina el temps total?

2.6. Executa `node 02-paralel.js 10000 1` i `node 02-paralel.js 10000 12`. Què passa amb un problema petit? Què et diu això sobre el cost de crear un worker?

---

## Exercici 3 - Una cua de tasques

A l'exercici 2, cada worker rep un únic tros gran i, com que els trossos no costen el mateix, uns acaben abans i es queden sense feina. Ara farem una **cua**: partim la feina en molts trossos petits i, cada cop que un worker acaba, li donem el següent.

3.1. Completa `03-cua.js` seguint el `TODO 3.1`. `worker-cua.js` ja està fet: el worker no acaba després d'una tasca, sinó que espera el missatge següent.

3.2. Compara el temps amb el de `02-paralel.js` amb el mateix nombre de fils. Quants trossos ha processat cada worker? Per què no tots el mateix nombre?

3.3. Prova amb diferents granularitats amb el teu nombre de nuclis com a FILS:

```bash
node 03-cua.js 10000000 <nuclis> <nuclis>
node 03-cua.js 10000000 <nuclis> 100
node 03-cua.js 10000000 <nuclis> 10000
```

Quin és el millor nombre de trossos? Què passa si són molt pocs? I si en són moltíssims?

---

## Exercici 4 - Memòria compartida i condicions de carrera

Fins ara els workers no compartien res: cadascun rebia una **còpia** de les dades i retornava un resultat. `SharedArrayBuffer` permet que diversos fils accedeixin a la **mateixa** memòria.

4.1. Executa `node 04-carrera.js` diverses vegades. Quin valor esperaries? Quin valor obtens? Surt sempre el mateix?

4.2. Executa `node 04-carrera.js 1`. Es perd algun increment? Per què?

4.3. `comptador[0]++` sembla una sola operació però en realitat en són tres: llegir, sumar i escriure. Descriu a `RESPOSTES.md` una seqüència concreta de passos de dos fils que faci perdre un increment.

4.4. **Arregla-ho** fent servir `Atomics.add(comptador, 0, 1)`. Comprova que ja no es perd res. Quant tarda ara comparat amb abans? Per què?

4.5. Per què a l'exercici 2 no ens ha calgut `Atomics`?

---

## Exercici 5 - Web Workers al navegador

```bash
node web/servidor.js
```

Obre `http://localhost:8080`. La pilota es mou gràcies a `requestAnimationFrame`, que s'executa al fil principal del navegador.

5.1. Prem **Calcula al fil principal**. Què passa amb la pilota, els FPS i el camp de text mentre calcula? Per què?

5.2. Completa `web/worker.js`: quan rebi un missatge `{ desde, fins }`, ha de calcular els primers i retornar `{ desde, fins, quantitat, ms }` amb `postMessage`. Prova el botó **Calcula amb 1 worker**. La pilota s'atura? El càlcul és més ràpid o més lent que al fil principal?

5.3. Completa el `TODO 5.3` d'`app.js` perquè el botó **Calcula amb N workers** reparteixi la feina entre N workers. Prova diferents valors de N i compara els temps amb els de Node.

5.4. Respon:
- Per què un Web Worker no pot accedir a `document`?
- Si no et cal la velocitat però sí que la interfície respongui, n'hi ha prou amb 1 worker?
- Quines diferències has trobat entre l'API de `worker_threads` i la de Web Workers?

---

## Ampliació

- **Mandelbrot.** Al navegador, dibuixa el conjunt de Mandelbrot en un `<canvas>` repartint franges horitzontals entre N workers. Pinta cada franja tan bon punt arribi, amb un color diferent per worker.
- **Pool reutilitzable.** Al navegador, crear workers costa. Fes un *pool* que reutilitzi els mateixos N workers entre clics.
- **Transferir en lloc de copiar.** Envia un `ArrayBuffer` de 100 MB a un worker amb `postMessage(buf)` i amb `postMessage(buf, [buf])`. Mesura la diferència i mira què val `buf.byteLength` al fil principal després de cada cas.

## Lliurament

`RESPOSTES.md` complet i els fitxers de `codi/` modificats.

// Activitat 3 - Exercici 5 - Codi que s'executa dins del Web Worker
//
// Un Web Worker no té accés al DOM (ni document ni window). Es comunica amb
// la pàgina amb postMessage() i l'esdeveniment 'message'.
importScripts('primers.js'); // ens dona comptaPrimers()

// TODO 5.2: quan rebis un missatge { desde, fins } (a e.data),
//           calcula comptaPrimers(desde, fins) i retorna { quantitat } amb postMessage.

# Activitat 3 · Respostes

**Nom i cognoms:**

## Exercici 1

**1.1** Nombre de nuclis lògics: 8 (ordinador de l'institut)

![Exercici 1.1](./images/Ex1_apartat1.png)

**1.2** Límit utilitzat: 10.000.000 Temps seqüencial: 664579 ms

```
a251158cc@i13:~/Serveis/RA2/Ac2-Workers-carlesconesama-osa/codi$ node 01-sequencial.js
Comptant primers menors que 10.000.000 amb 1 fil...
Resultat: 664579 primers
Temps:    2312 ms
a251158cc@i13:~/Serveis/RA2/Ac2-Workers-carlesconesama-osa/codi$ 

```

**1.3** Ús de CPU observat: En el meu cas, l´us de la CPU és del 58.05%.

![Exercici 1.3](./images/Ex1_apartat3.png)



## Exercici 2

**2.1–2.3** Implementat: [ ]. El resultat coincideix amb el seqüencial: [ ]

**2.4**

| Fils (F) | Temps (ms) | Acceleració | Eficiència |
|---|---|---|---|
| seqüencial | | 1,00 | 1,00 |
| 1 | | | |
| 2 | | | |
| 4 | | | |
| nuclis = | | | |
| 2 × nuclis = | | | |

Conclusions:

**2.5**

**2.6**

## Exercici 3

**3.1** Implementat: [ ]

**3.2** Temps amb `02-paralel.js`: ______ ms. Temps amb `03-cua.js`: ______ ms. Repartiment de trossos i explicació:

**3.3**

| Trossos | Temps (ms) |
|---|---|
| = nuclis | |
| 100 | |
| 10.000 | |

Conclusions:

## Exercici 4

**4.1**

**4.2**

**4.3** Seqüència que perd un increment:

| Pas | Fil A | Fil B | Valor a memòria |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |

**4.4** Temps sense Atomics: ______ ms. Amb Atomics: ______ ms. Explicació:

**4.5**

## Exercici 5

**5.1**

**5.2**

**5.3** Temps obtinguts al navegador:

| | Temps (ms) | La pilota es mou? |
|---|---|---|
| Fil principal | | |
| 1 worker | | |
| N = ___ workers | | |

**5.4**

## Ampliació (opcional)

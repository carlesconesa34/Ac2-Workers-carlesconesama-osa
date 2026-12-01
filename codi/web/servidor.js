// Servidor estàtic mínim per a la part de navegador.
// (Els Web Workers no es poden carregar des de file://, cal servir-los per HTTP.)
//
//   node web/servidor.js      - http://localhost:8080
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PORT = 8080;
const ARREL = __dirname;
const TIPUS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };

http
  .createServer((req, res) => {
    const ruta = req.url === '/' ? '/index.html' : req.url.split('?')[0];
    const fitxer = path.join(ARREL, path.normalize(ruta));
    if (!fitxer.startsWith(ARREL)) {
      res.writeHead(403).end();
      return;
    }
    fs.readFile(fitxer, (err, contingut) => {
      if (err) {
        res.writeHead(404).end('no trobat');
        return;
      }
      res.writeHead(200, {
        'Content-Type': `${TIPUS[path.extname(fitxer)] ?? 'application/octet-stream'}; charset=utf-8`,
        'Cache-Control': 'no-store',
      });
      res.end(contingut);
    });
  })
  .listen(PORT, () => console.log(`Obre http://localhost:${PORT}`));

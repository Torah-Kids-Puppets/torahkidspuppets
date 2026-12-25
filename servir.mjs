/* Servidor local para revisar el sitio:  node servir.mjs  →  http://localhost:5210  */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const raiz = fileURLToPath(new URL('./sitio', import.meta.url));
const papel = fileURLToPath(new URL('../tkp-plus/public/imprimibles', import.meta.url));
const TIPO = { '.pdf': 'application/pdf', '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
http.createServer((q, r) => {
  // En Vercel, /pdf lleva a los imprimibles de TKP+ sin salir de este sitio; aquí se leen de su carpeta.
  const p = decodeURIComponent(new URL(q.url, 'http://x').pathname), pdf = p.startsWith('/pdf/'), r0 = pdf ? papel : raiz;
  let f = path.join(r0, pdf ? p.slice(4) : p); if (!f.startsWith(r0)) { r.writeHead(403).end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f) && fs.existsSync(f + '.html')) f += '.html';
  const hay = fs.existsSync(f); if (!hay) f = path.join(raiz, '404.html');
  r.writeHead(hay ? 200 : 404, { 'Content-Type': TIPO[path.extname(f)] ?? 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(process.env.PORT ?? 5210, '127.0.0.1');

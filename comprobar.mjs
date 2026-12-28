/* Revisa ./sitio antes de publicar: que cada página tenga lo suyo y que no falte ningún archivo ni enlace.
   Vercel lo corre en cada publicación y, si falla, se queda la versión anterior.  Uso:  node comprobar.mjs  */
import fs from 'node:fs';
const S = new URL('./sitio/', import.meta.url), C = JSON.parse(fs.readFileSync(new URL('./config.json', import.meta.url)));
const lee = (r) => fs.readFileSync(new URL(r, S), 'utf8'), hay = (r) => fs.existsSync(new URL(`.${r}`, S));
const mal = [], paginas = fs.readdirSync(S).filter((f) => f.endsWith('.html')), titulos = new Set();
const existe = (r) => r === '/' || (hay(r) && fs.statSync(new URL(`.${r}`, S)).isFile()) || hay(`${r}.html`);
for (const p of paginas) {
  const h = lee(p), t = h.match(/<title>([^<]+)/)?.[1];
  if (!t || titulos.has(t)) mal.push(`${p}: título vacío o repetido`);
  titulos.add(t);
  if (!/name="description" content="[^"]{20,}"/.test(h)) mal.push(`${p}: sin descripción`);
  // Las que descansan en Shabat traen dos, pero solo uno se ve a la vez.
  if ((h.match(/<h1[ >]/g) ?? []).length !== (h.includes('reposo solo-shabat"') ? 2 : 1)) mal.push(`${p}: debe tener un solo título principal`);
  if (/undefined|\[object|NaN/.test(h)) mal.push(`${p}: quedó un dato vacío en el texto`);
  if (/<img(?![^>]*\balt=)/.test(h)) mal.push(`${p}: una imagen sin texto alternativo`);
  for (const [, r] of h.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) if (!existe(r)) mal.push(`${p}: no existe ${r}`);
}
for (const [, r] of lee('sitio.css').matchAll(/url\(['"]?(\/[^'")]+)/g)) if (!existe(r)) mal.push(`sitio.css: no existe ${r}`);
for (const [, u] of lee('sitemap.xml').matchAll(/<loc>([^<]+)/g)) if (!u.startsWith(C.sitio) || !existe(u.slice(C.sitio.length) || '/')) mal.push(`sitemap.xml: no existe ${u}`);
if (paginas.length < 6) mal.push('Faltan páginas');
console.log(mal.length ? mal.join('\n') : `Todo bien: ${paginas.length} páginas`);
process.exitCode = mal.length ? 1 : 0;

/* Copia de TKP+ lo que este sitio necesita: cuentas, amigos, parashot por semana, dibujos y series.
   Uso, desde la carpeta tkp-plus:  npx tsx ../torah-kids-puppets/datos.ts  */
import fs from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { dibujoDeParasha, dibujos } from '../tkp-plus/src/lib/colorear';
import { amigos, isoLocal, juegos, parashot, publicados, semana, series, videos, videosDeParasha } from '../tkp-plus/src/lib/datos';

const semanas: unknown[] = []; let antes = '';
for (let i = -7; i < 500; i++) {
  const s = semana(new Date(Date.now() + i * 864e5)); const f = s && (typeof s.fecha === 'string' ? s.fecha : isoLocal(s.fecha as unknown as Date));
  if (!s || !f || f === antes) continue; antes = f;
  semanas.push({ f, n: s.parashot.map((p) => p.n) });
}
const pub = publicados(videos);
const salida = {
  cuentas: { videos: pub.length, juegos: juegos.length, dibujos: dibujos.length, parashot: parashot.length },
  amigos, semanas, dibujos: dibujos.map(({ id, nombre, escena, grupo, pdf }) => ({ id, nombre, escena, grupo, pdf })),
  parashot: parashot.map((p) => ({ n: p.n, nombre: p.nombre, resumen: p.resumen, dibujo: dibujoDeParasha(p.n).id, video: videosDeParasha(p.n).filter((v) => !v.corto)[0]?.id ?? null })),
  series: series.map((s) => ({ id: s.id, titulo: s.titulo })),
};
fs.writeFileSync(new URL('./sitio/shabat.js', import.meta.url), stripTypeScriptTypes(fs.readFileSync(new URL('../tkp-plus/src/lib/fase.ts', import.meta.url), 'utf8')).replace(/[ \t]+$/gm, ''));
const aqui = new URL('./datos.json', import.meta.url); fs.writeFileSync(aqui, JSON.stringify(salida)); console.log(salida.cuentas, semanas.length, semanas.slice(0, 3), salida.series.map((s) => s.id).join());

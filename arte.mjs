/* Prepara las imágenes propias del sitio a partir del material original (carpeta TORAH KIDS PUPPETS).
   Uso, desde la carpeta tkp-plus (ahí vive sharp):  node ../torah-kids-puppets/arte.mjs  */
import { createRequire } from 'node:module';
const sharp = createRequire(process.cwd() + '/')('sharp');
const K = '../TORAH KIDS PUPPETS/', M = '../torah-kids-puppets/sitio/media/';
const banner = K + 'channels4_banner.jpg';
// La marca, recortada del papel: lo que tiene color es letra, lo gris es papel.
const { data, info } = await sharp(banner).extract({ left: 400, top: 605, width: 1320, height: 172 }).raw().toBuffer({ resolveWithObject: true });
const o = Buffer.alloc(info.width * info.height * 4);
for (let i = 0; i < info.width * info.height; i++) { const [r, g, b] = [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]]; o.set([r, g, b, Math.round(255 * Math.min(1, Math.max(0, (r - b - 14) / 34)))], i * 4); }
const marca = sharp(o, { raw: { width: info.width, height: info.height, channels: 4 } });
await marca.clone().resize(760).webp({ quality: 90 }).toFile(M + 'marca.webp');
// El papel arrugado de la marca, en dos tiras: la de arriba y la de abajo.
await sharp(banner).extract({ left: 0, top: 0, width: 2120, height: 370 }).webp({ quality: 60 }).toFile(M + 'papel-1.webp');
await sharp(banner).extract({ left: 0, top: 790, width: 2120, height: 400 }).webp({ quality: 60 }).toFile(M + 'papel-2.webp');
await sharp(banner).extract({ left: 0, top: 40, width: 2120, height: 1113 }).resize(1200, 630).jpeg({ quality: 84 }).toFile(M + 'portada.jpg');
const cara = await sharp(M + 'amigos/yosef.webp').extract({ left: 90, top: 0, width: 470, height: 470 }).resize(168).toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#e2b46c' } }).composite([{ input: cara, left: 6, top: 12 }]).png({ palette: true }).toFile(M + 'icono.png');
await sharp(K + 'Gemini_Generated_Image_70dujv70dujv70du.png').resize(1100).webp({ quality: 80 }).toFile(M + 'estudio.webp');
await sharp(K + 'fila-1-columna-2 (2).png').webp({ quality: 82 }).toFile(M + 'tora.webp');
await sharp(K + 'Gemini_Generated_Image_vjnq1xvjnq1xvjnq.png').extract({ left: 0, top: 0, width: 3400, height: 1090 }).resize(1800).webp({ quality: 78 }).toFile(M + 'todos.webp');
// Los dibujos vienen de TKP+.
import fs from 'node:fs';
// Las cinco hojas de cada parashá, en chico: 0 la mesa, 1 la escena, 2 el retrato, 3 unir y 4 la sopa.
fs.mkdirSync(`${M}semana`, { recursive: true });
for (const f of fs.readdirSync('public/media/colorear/mesa')) {
  const id = f.slice(0, -5); fs.copyFileSync(`public/media/colorear/mesa/${f}`, `${M}semana/${id}-0.webp`);
  for (const n of [1, 2, 3, 4]) await sharp(`public/media/colorear/hoja/${id}${n > 1 ? `-${n}` : ''}.png`).resize(320).webp({ quality: 66 }).toFile(`${M}semana/${id}-${n}.webp`);
}
for (const f of fs.readdirSync('public/media/colorear/mini')) fs.copyFileSync(`public/media/colorear/mini/${f}`, `${M}mini/${f}`);
for (const x of ['noaj', 'shabat', 'beshalaj', 'purim']) fs.copyFileSync(`public/media/colorear/hoja/${x}-2.png`, `${M}hoja/${x}-2.png`);
for (const x of ['noaj', 'shabat', 'beshalaj', 'purim']) await sharp(`${M}hoja/${x}-2.png`).resize(240).webp({ quality: 74 }).toFile(`${M}hoja/${x}-mini.webp`);
// Los escenarios donde se graba. La cocina se recorta para dejar fuera las cajas de otras marcas.
const P = '../';
await sharp(P + 'fondo yosef studio_1.1.1.png').resize(1400).webp({ quality: 80 }).toFile(M + 'set-yosef.webp');
await sharp(P + 'chef cook ya_1.1.2.png').extract({ left: 930, top: 0, width: 990, height: 1080 }).resize(900).webp({ quality: 80 }).toFile(M + 'set-cocina.webp');
await sharp(P + 'fondo doc_1.1.1.png').extract({ left: 0, top: 0, width: 990, height: 1080 }).resize(900).webp({ quality: 80 }).toFile(M + 'set-doctor.webp');
await sharp(P + 'Gemini_Generated_Image_hwght0hwght0hwgh.png').extract({ left: 420, top: 60, width: 1740, height: 1310 }).resize(1100).webp({ quality: 78 }).toFile(M + 'sala.webp');
// Cuadros de los primeros episodios, sacados de las portadas de entonces.
const C = P + 'series-covers_png/';
for (const [n, f, left, top, w] of [['yosef', 'bereshit_0.png', 1560, 1470, 900], ['ezra', 'bereshit_0.png', 2735, 1940, 560], ['aharon', 'bereshit_0.png', 2860, 2725, 940], ['benny', 'shemot_0.jpg', 130, 2110, 900], ['desierto', 'shemot_0.jpg', 1540, 1480, 900], ['keter', 'cuentos-tradicion_0.png', 2840, 2715, 920]])
  await sharp(C + f).extract({ left, top, width: w, height: w }).resize(560).webp({ quality: 80 }).toFile(`${M}antes-${n}.webp`);

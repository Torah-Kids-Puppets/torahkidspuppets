/* Arma las páginas de ./sitio a partir de datos.json y config.json.  Uso:  node construir.mjs  */
import fs from 'node:fs';
const aqui = (r) => new URL(r, import.meta.url);
const D = JSON.parse(fs.readFileSync(aqui('./datos.json'))), C = JSON.parse(fs.readFileSync(aqui('./config.json')));
const T = C.tkp, YT = 'https://www.youtube.com/@torahkidspuppets', IG = 'https://www.instagram.com/torahkidspuppets/', FB = 'https://www.facebook.com/Torah-Kids-Puppets-111697524330903/';
const MENU = [['/proyecto', 'El proyecto'], ['/imprimibles', 'Imprimibles'], ['/tienda', 'Tienda'], ['/apoyar', 'Apoyar']];
const fuera = 'target="_blank" rel="noopener"';
const img = (src, w, h, alt = '', extra = 'loading="lazy"') => `<img src="${src}" width="${w}" height="${h}" alt="${alt}" ${extra}>`;
const MED = { ezra: [550, 560], keter: [570, 676], benny: [512, 622], yosef: [708, 654], avraham: [577, 658], aharon: [512, 628], arush: [613, 590] };
const ESCENA = ['arush', 'benny', 'aharon', 'avraham', 'yosef', 'ezra', 'keter'];
const amigo = (id) => D.amigos.find((a) => a.id === id);
const cara = (id, extra) => img(`/media/amigos/${id}.webp`, ...MED[id], '', extra);
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

const pagina = (ruta, { titulo, desc, cuerpo, clase = '' }) => {
  const t = ruta === '/' ? 'Torah Kids Puppets, títeres que cuentan la Torá' : `${titulo} | Torah Kids Puppets`;
  fs.writeFileSync(aqui(`./sitio/${ruta === '/' ? 'index' : ruta.slice(1)}.html`), `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t}</title><meta name="description" content="${desc}"><meta name="theme-color" content="#efece6">
${ruta === '/404' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${C.sitio}${ruta}"><meta property="og:url" content="${C.sitio}${ruta}">`}
<meta property="og:type" content="website"><meta property="og:locale" content="es_MX"><meta property="og:title" content="${t}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${C.sitio}/media/portada.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/media/icono.png"><link rel="apple-touch-icon" href="/media/icono.png">
<link rel="preload" href="/fuentes/londrina-solid-latin-900-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/sitio.css"><script>document.documentElement.className='js'</script><script src="/sitio.js" defer></script></head>
<body class="${clase}"><a class="saltar" href="#contenido">Ir al contenido</a>
<header class="barra"><a class="marca" href="/" aria-label="Torah Kids Puppets, inicio">${img('/media/marca.webp', 760, 99, '', '')}</a>
<button class="menu" aria-expanded="false" aria-controls="navegar">Menú</button>
<nav id="navegar" aria-label="Principal">${MENU.map(([a, x]) => `<a href="${a}"${a === ruta ? ' aria-current="page"' : ''}>${x}</a>`).join('')}<a class="boton" href="${T}">Ver TKP+</a></nav></header>
<main id="contenido" tabindex="-1">${cuerpo}</main>
<footer class="pie"><div class="dentro">${img('/media/marca.webp', 760, 99)}
<nav aria-label="Pie de página">${[['/', 'Inicio'], ...MENU].map(([a, x]) => `<a href="${a}">${x}</a>`).join('')}</nav>
<nav aria-label="Redes y TKP+"><a href="${T}">TKP+</a><a href="${YT}" ${fuera}>YouTube</a><a href="${IG}" ${fuera}>Instagram</a><a href="${FB}" ${fuera}>Facebook</a><a href="${T}/contacto">Contacto</a></nav>
<p>© ${new Date().getFullYear()} Torah Kids Puppets. Todos los derechos reservados. <a href="${T}/privacidad">Privacidad</a> <a href="${T}/terminos">Términos</a></p></div></footer></body></html>\n`);
};

/* Piezas que se repiten */
const cafe = () => (C.cafe ? `<a class="boton" href="${C.cafe}" ${fuera}>Invitarle un café</a>` : '<p class="pronto">Muy pronto podrás hacerlo desde aquí.</p>');
const hoy = new Date().toISOString().slice(0, 10); const s = D.semanas.find((x) => x.f >= hoy) ?? D.semanas[0]; const p = D.parashot[s.n[0] - 1];
const semana = `<section class="semana" id="semana"><div class="dentro">
<div class="hojas" aria-hidden="true">${img(`/media/mini/${p.dibujo}.webp`, 420, 544, '', 'loading="lazy" data-s="mini"')}</div>
<div><p class="saludo solo-shabat">Shabat Shalom</p><h2>Este Shabat leemos <span data-s="nombre">${s.n.map((n) => D.parashot[n - 1].nombre).join(' y ')}</span></h2><p class="fecha" data-s="fecha">Shabat ${+s.f.slice(8)} de ${MESES[+s.f.slice(5, 7) - 1]}</p><p data-s="resumen">${p.resumen}</p>
<div class="acciones"><a class="boton" data-s="leer" href="${T}/aprender/parasha/${p.n}">Leer la parashá</a><a class="boton claro" data-s="ver" href="${T}/reproducir/${p.video}"${p.video ? '' : ' hidden'}>Ver el episodio</a><a class="boton claro" data-papel href="${T}/aprender/shabat">Imprimir para la mesa</a></div></div></div>
<script type="application/json" id="datos-semana">${JSON.stringify({ t: T, s: D.semanas.map((x) => [x.f, x.n]), p: D.parashot.map((x) => [x.nombre, x.resumen, x.dibujo, x.video]) }).replace(/</g, '\\u003c')}</script></section>`;
const COLORES = [['Rojo', '#e5484d'], ['Naranja', '#ff9440'], ['Amarillo', '#ffd23f'], ['Verde', '#5aa84f'], ['Celeste', '#8fd3f2'], ['Azul', '#3a77c9'], ['Morado', '#8a5cc4'], ['Rosa', '#f79ac0'], ['Piel', '#e6b48f'], ['Café', '#7d4f30']];
const MUESTRAS = [['noaj', 'Nóaj'], ['shabat', 'Shabat'], ['beshalaj', 'Beshalaj'], ['purim', 'Purim']];
const pintar = `<section class="pinta"><div class="dentro">
<div class="texto"><h2>Pinta con nosotros</h2><p>Elige un color y toca el dibujo. Aquí hay cuatro para empezar.</p>
<div class="cuales" role="group" aria-label="Elegir dibujo">${MUESTRAS.map(([id, n], i) => `<button data-hoja="${id}" aria-pressed="${!i}">${img(`/media/hoja/${id}-mini.webp`, 240, 311)}<span>${n}</span></button>`).join('')}</div>
<div class="acciones"><button class="boton claro" id="deshacer" disabled>Deshacer</button><button class="boton claro" id="guardar">Guardar mi dibujo</button><a class="boton" href="/imprimibles">Ver los ${D.cuentas.dibujos} dibujos</a></div></div>
<div class="mesa"><canvas id="lienzo" width="1224" height="1584" role="img" aria-label="Dibujo para colorear. Elige un color y toca una parte para pintarla."></canvas><div class="colores" role="group" aria-label="Colores">${COLORES.map(([n, c], i) => `<button aria-label="${n}" data-color="${c}" aria-pressed="${!i}" style="--c:${c}"></button>`).join('')}</div></div></div></section>`;
const elenco = (sombra) => `<ul class="elenco">${ESCENA.map((id, i) => `<li style="--i:${i};--r:${(MED[id][0] / MED[id][1]).toFixed(3)}"><a href="${T}/amigos/${id}">${cara(id, 'fetchpriority="high"')}${sombra ? `<img class="sombra" src="/media/amigos/${id}.webp" width="${MED[id][0]}" height="${MED[id][1]}" alt="">` : ''}<span>${amigo(id).nombre}</span></a></li>`).join('')}</ul>`;

/* ---------- Inicio ---------- */
pagina('/', { desc: 'Siete títeres cuentan la parashá, las fiestas y las tradiciones judías. Videos, juegos y dibujos en español, gratis para las familias.', clase: 'inicio', cuerpo: `
<section class="apertura"><div class="dentro"><h1>Títeres que cuentan la&nbsp;Torá</h1><p>Una serie en español para ver, leer y colorear en familia. Es gratis.</p><div class="acciones"><a class="boton" href="${T}">Ver la serie en TKP+</a><a class="boton claro" href="/proyecto">Conocer el proyecto</a></div></div>${elenco(true)}</section>
<section class="cuenta"><div class="dentro">${img('/media/tora.webp', 1080, 1080, 'Benny y el Dr. Avraham sostienen un Séfer Torá')}<div><h2>Cada parashá tiene su historia</h2><p class="grande">Hasta hoy son <b>${D.cuentas.videos} videos</b>, un resumen de cada una de las <b>${D.cuentas.parashot} parashot</b>, <b>${D.cuentas.dibujos} dibujos</b> para colorear y <b>${D.cuentas.juegos} juegos</b>.</p><a class="enlace" href="/proyecto#como">Cómo se hace un episodio</a></div></div></section>
${semana}
${pintar}
<section class="estudio"><div class="dentro"><div><h2>Se encienden las luces</h2><p>Yosef presenta. Keter sale a preguntar. El Dr. Avraham cuida la edición. Y Benny a veces entiende todo al revés.</p><a class="boton oro" href="/proyecto">Entrar al estudio</a></div>${img('/media/estudio.webp', 1100, 1365, 'Los siete amigos en su estudio, con cámaras, luces y un letrero al aire')}</div></section>
<section class="quienes"><div class="dentro"><h2>Los siete amigos</h2><ul class="lista">${['yosef', 'keter', 'avraham', 'benny', 'aharon', 'arush', 'ezra'].map((id) => { const a = amigo(id); return `<li style="--t:${a.tono}"><a href="${T}/amigos/${id}">${cara(id)}<strong>${a.nombre}</strong><span>${a.papel}</span></a></li>`; }).join('')}</ul></div></section>
<section class="plus"><div class="dentro"><div>${img('/media/tkpplus.svg', 416, 135, 'TKP+')}<h2>Todo vive en un solo lugar</h2><p>TKP+ es donde están los videos, la parashá de la semana, el alef-bet, las berajot y los juegos. Tiene un modo para peques.</p><a class="boton oro" href="${T}">Abrir TKP+</a></div>
<div class="carteles" aria-hidden="true">${['bereshit', 'relatos-avraham', 'januca', 'shemot', 'cuentos-perasha', 'sipurei-pesaj', 'devarim', 'cuentos-tradicion'].map((x) => img(`/media/series/${x}.webp`, 600, 800)).join('')}</div></div></section>
<section class="cafe"><div class="dentro">${cara('aharon')}<div><h2>Queremos que siga siendo gratis</h2><p>Si un episodio sirvió en tu casa, compártelo con otra familia. Y si te nace, invítale un café a Aharón.</p><a class="boton" href="/apoyar">Formas de apoyar</a></div></div></section>
<section class="libros-aviso"><div class="dentro"><h2>Los libros vienen en camino</h2><p>Los estamos preparando. Cuando salgan, los encontrarás en la tienda.</p><a class="enlace" href="/tienda">Ir a la tienda</a></div></section>` });

/* ---------- El proyecto ---------- */
const PASOS = [
  ['Empieza en el texto', 'Todo sale de la parashá, de una fiesta o de un relato de la tradición.', `<div class="papelito"><b lang="he" dir="rtl">בראשית</b><span>Bereshit</span></div>`],
  ['Se arma el lugar', 'El librero de Yosef, la cocina de Aharón y el estudio del doctor existen. Tienen sus libros, sus frascos y su propia luz.', `<div class="sets">${img('/media/set-yosef.webp', 1400, 788, 'El escenario de Yosef: un librero con libros, plantas y una ventana')}${img('/media/set-cocina.webp', 900, 982, 'La cocina de Aharón, con frascos de colores, miel y una jarra de leche')}${img('/media/set-doctor.webp', 900, 982, 'El estudio del Dr. Avraham, con luz azul y un árbol en flor')}</div>`],
  ['Los amigos la cuentan', 'Cada uno tiene su forma de ser. Yosef explica, Keter pregunta y Benny se confunde, y así la duda de un niño también cabe en la historia.', `<div class="trio">${cara('keter')}${cara('yosef')}${cara('benny')}</div>`],
  ['Se vuelve algo para hacer', 'La misma historia pasa a un resumen, preguntas para la mesa, una palabra en hebreo y un dibujo para colorear.', `<div class="par">${img('/media/mini/noaj.webp', 420, 544)}${img('/media/mini/beshalaj.webp', 420, 544)}</div>`],
  ['Sale para todos', 'Los episodios se publican en YouTube y en TKP+. No hay que crear una cuenta ni pagar.', img('/media/sala.webp', 1100, 828, 'Una sala con juguetes de madera y TKP+ en la televisión')],
];
pagina('/proyecto', { titulo: 'El proyecto', desc: 'Quiénes somos, cómo nace un episodio y qué cuidamos en Torah Kids Puppets.', cuerpo: `
<section class="titulo"><div class="dentro"><h1>Historias que enseñan, sin decir que enseñan</h1><p>Torah Kids Puppets nace de una idea sencilla: crear un lugar para nuestras familias.</p></div></section>
<div class="ancho">${img('/media/todos.webp', 1800, 577, 'Los siete amigos en una calle antigua, con Yosef y Benny sosteniendo un Séfer Torá al centro', 'fetchpriority="high"')}</div>
<section class="somos"><div class="dentro"><h2>Quiénes somos</h2><div><p>Un espacio donde el contenido importa. Donde cada historia tiene intención. Donde lo que se ve también forma.</p><p>Creemos que la identidad no se impone. Se construye en lo cotidiano: en lo que escuchamos, en lo que compartimos, en lo que vivimos.</p><p>Por eso buscamos que la Torá no se sienta lejana, sino cercana, viva y presente.</p></div></div></section>
<section class="desde"><div class="dentro"><div><h2>Desde 2021</h2><p>Los primeros videos salieron el 16 de marzo de 2021 y hablaban del mes de Aviv. Así se veían los amigos en los primeros años.</p><a class="enlace" href="${YT}/videos" ${fuera}>Ver todos en YouTube</a></div><ul>${[['yosef', 'Yosef'], ['keter', 'Keter'], ['aharon', 'Aharón'], ['benny', 'Benny'], ['ezra', 'Ezra'], ['desierto', 'Yosef en el desierto']].map(([f, n]) => `<li>${img(`/media/antes-${f}.webp`, 560, 560)}<span>${n}</span></li>`).join('')}</ul></div></section>
<section class="como" id="como"><div class="dentro"><h2>Cómo se hace un episodio</h2><ol>${PASOS.map(([a, b, x]) => `<li${x.includes('class="sets"') ? ' class="abierto"' : ''}><div><h3>${a}</h3><p>${b}</p></div><div class="muestra">${x}</div></li>`).join('')}</ol></div></section>
<section class="cuidamos"><div class="dentro"><h2>Lo que cuidamos</h2><ul><li><p>No buscamos simplificar la Torá.</p><strong>Buscamos hacerla accesible sin perder su esencia.</strong></li><li><p>No buscamos llenar el tiempo.</p><strong>Buscamos que cada momento tenga sentido.</strong></li><li><p>No buscamos solo entretener.</p><strong>Buscamos que algo permanezca.</strong></li></ul></div></section>
<section class="quienes"><div class="dentro"><h2>Quién hace qué</h2><ul class="lista larga">${['yosef', 'keter', 'avraham', 'benny', 'aharon', 'arush', 'ezra'].map((id) => { const a = amigo(id); return `<li style="--t:${a.tono}"><a href="${T}/amigos/${id}">${cara(id)}<strong>${a.nombre}</strong><span>${a.bio}</span></a></li>`; }).join('')}</ul></div></section>
<section class="cafe"><div class="dentro">${cara('yosef')}<div><h2>¿Nos acompañas?</h2><p>Puedes verlos hoy mismo, escribirnos o ayudar a que lleguen a más casas.</p><div class="acciones"><a class="boton" href="${T}">Ver la serie en TKP+</a><a class="boton claro" href="${T}/contacto">Escribirnos</a></div></div></div></section>` });

/* En Shabat, Benny lee en el sofá en lugar de lo que descansa. */
const reposo = (h, t) => `<section class="titulo reposo solo-shabat"><div class="dentro"><div><p class="saludo">Shabat Shalom</p><h1>${h}</h1><p>${t}</p><div class="acciones"><a class="boton" href="${T}/aprender">Aprender con la parashá</a></div></div>${img('/media/benny-descansa.webp', 1600, 1351, 'Benny, recostado en un puff, lee un libro junto a la jalá tapada y la copa')}</div></section>`;

/* ---------- Imprimibles ---------- */
const GRUPOS = [['Bereshit', '1-bereshit'], ['Shemot', '2-shemot'], ['Vayikrá', '3-vayikra'], ['Bamidbar', '4-bamidbar'], ['Devarim', '5-devarim'], ['Fiestas', '6-festividades'], ['Fechas especiales', '7-fechas-especiales']];
pagina('/imprimibles', { titulo: 'Imprimibles', desc: `${D.cuentas.dibujos} dibujos para colorear en PDF: uno por cada parashá, más las fiestas y fechas especiales. Con español, inglés y hebreo.`, cuerpo: `
${reposo('Hoy la impresora descansa', 'Benny cambió la impresora por un buen libro. Los dibujos para imprimir vuelven cuando termine Shabat.')}
<section class="titulo no-shabat"><div class="dentro"><h1>Imprime, colorea y platica</h1><p>${D.cuentas.dibujos} dibujos en PDF, con español, inglés y hebreo. Cada uno trae al menos cinco hojas: la escena, el retrato, la palabra, unir y sopas de letras.</p></div></section>
<section class="material"><div class="dentro"><nav class="saltos" aria-label="Elegir dibujos">${GRUPOS.map(([n, c]) => `<a href="#${c}">${n}</a>`).join('')}</nav>
${GRUPOS.map(([n, c], i) => { const l = D.dibujos.filter((d) => d.grupo === i + 1); return `<section id="${c}"><header><h2>${n}</h2><a class="boton claro" href="${T}/imprimibles/cuadernillo-${c}.pdf" ${fuera}>Los ${l.length} en un PDF</a></header><ul class="dibujos">${l.map((d) => `<li><a href="${T}${d.pdf}" ${fuera}>${img(`/media/mini/${d.id}.webp`, 420, 544)}<strong>${d.nombre}</strong><span>${d.escena}</span></a></li>`).join('')}</ul></section>`; }).join('')}
</div></section>
<section class="cuenta mesa-shabat"><div class="dentro">${img('/media/mini/shabat.webp', 420, 544)}<div><h2>Una hoja para la mesa de Shabat</h2><p class="grande">Cambia sola cada semana. Trae el resumen de la parashá, preguntas para platicar y el dibujo.</p><a class="boton" href="${T}/aprender/shabat">Abrir la hoja de esta semana</a></div></div></section>` });

/* ---------- Tienda ---------- */
pagina('/tienda', { titulo: 'Tienda', desc: 'Los libros de Torah Kids Puppets.', cuerpo: reposo('La tienda está cerrada por Shabat', 'Benny se quedó leyendo en su puff. Volvemos a abrir cuando termine Shabat.') + (C.libros.length
  ? `<section class="titulo no-shabat"><div class="dentro"><h1>Tienda</h1><p>Los libros se compran en Amazon, que se encarga del pago y del envío.</p></div></section><section class="material"><div class="dentro"><ul class="dibujos libros">${C.libros.map((l) => `<li><img src="${l.imagen}" alt="" loading="lazy"><strong>${l.titulo}</strong><span>${l.texto}</span><a class="boton" href="${l.enlace}" ${fuera}>Ver en Amazon</a></li>`).join('')}</ul></div></section>`
  : `<section class="titulo pronto-libros no-shabat"><div class="dentro"><div><h1>Los libros vienen en camino</h1><p>Estamos preparando los primeros. Se venderán en Amazon y aquí pondremos el enlace.</p><div class="acciones"><a class="boton" href="/imprimibles">Imprimir dibujos gratis</a><a class="boton claro" href="${IG}" ${fuera}>Enterarme en Instagram</a></div></div>${img('/media/keter-libros.webp', 1400, 1218, 'Keter abraza un libro junto a dos pilas de libros', 'class="suelto" fetchpriority="high"')}</div></section>`) });

/* ---------- Apoyar ---------- */
const MENSAJE = `Títeres que cuentan la Torá, en español y gratis: ${C.sitio}`;
pagina('/apoyar', { titulo: 'Apoyar', desc: 'Compartir, suscribirse, llevarlo a tu escuela o invitarle un café a Aharón: formas de ayudar a que Torah Kids Puppets siga siendo gratis.', cuerpo: `
<section class="titulo"><div class="dentro"><h1>Ayúdanos a crecer compartiendo</h1><p>Queremos que esta serie y sus materiales sigan siendo gratis. Lo que más ayuda no cuesta nada.</p><div class="acciones"><button class="boton" id="compartir" data-url="${C.sitio}">Compartir Torah Kids Puppets</button><a class="boton claro" href="https://wa.me/?text=${encodeURIComponent(MENSAJE)}" ${fuera}>Mandar por WhatsApp</a></div><p class="aviso" role="status"></p></div></section>
<section class="maneras"><div class="dentro"><ul>
<li><h2>Suscríbete al canal</h2><p>Te avisa de cada estreno, y a YouTube le dice que vale la pena mostrarlo a otras familias.</p><a class="enlace" href="${YT}?sub_confirmation=1" ${fuera}>Suscribirme en YouTube</a></li>
<li><h2>Llévalo a tu escuela o kehilá</h2><p>Los dibujos y la hoja de Shabat están listos para imprimirse en grupo.</p><a class="enlace" href="/imprimibles">Ver los imprimibles</a></li>
<li><h2>Cuéntanos qué funcionó</h2><p>Qué historia pidieron otra vez, o qué parte no se entendió. Con eso mejoramos la siguiente.</p><a class="enlace" href="${T}/contacto">Escribirnos</a></li></ul></div></section>
<section class="cafe grande-cafe" id="cafe"><div class="dentro">${img('/media/aharon-cafe.webp', 1000, 1415, 'Aharón, sentado en un banquito, con su taza de café', 'class="suelto" loading="lazy"')}<div><h2>Invítale un café a Aharón</h2><p>No hace falta para ver nada: todo está abierto. Pero si quieres y puedes apoyar al proyecto, se agradece de corazón.</p>${cafe()}</div></div></section>` });

/* ---------- Página que no existe ---------- */
pagina('/404', { titulo: 'No está aquí', desc: 'Esta página no existe.', cuerpo: `<section class="titulo pronto-libros"><div class="dentro"><div><h1>Esta página ya no está aquí</h1><p>Si buscabas un video, una parashá o un juego, ahora viven en TKP+.</p><div class="acciones"><a class="boton" href="${T}">Ir a TKP+</a><a class="boton claro" href="/">Volver al inicio</a></div></div>${img('/media/benny-mapa.webp', 900, 1399, 'Benny, confundido, con un mapa en la mano', 'class="suelto"')}</div></section>` });
fs.writeFileSync(aqui('./sitio/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/', ...MENU.map(([a]) => a)].map((r) => `<url><loc>${C.sitio}${r}</loc></url>`).join('')}</urlset>\n`);
fs.writeFileSync(aqui('./sitio/robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${C.sitio}/sitemap.xml\n`);
console.log('listo');

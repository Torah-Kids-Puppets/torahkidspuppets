const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];

/* Menú del celular */
const menu = $('.menu'), nav = $('#navegar');
const abrir = (si) => { nav.classList.toggle('abierto', si); menu.setAttribute('aria-expanded', si); menu.textContent = si ? 'Cerrar' : 'Menú'; };
menu.addEventListener('click', () => abrir(!nav.classList.contains('abierto')));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('abierto')) { abrir(false); menu.focus(); } });
document.addEventListener('click', (e) => { if (!e.target.closest('.barra')) abrir(false); });

/* La parashá de este Shabat, según la fecha de quien visita */
const ds = $('#datos-semana');
if (ds) {
  const d = JSON.parse(ds.textContent), h = new Date(), iso = `${h.getFullYear()}-${String(h.getMonth() + 1).padStart(2, '0')}-${String(h.getDate()).padStart(2, '0')}`;
  const s = d.s.find(([f]) => f >= iso);
  if (s) {
    const n = s[1][0], [, resumen, dibujo, video] = d.p[n - 1], x = (k) => $(`[data-s=${k}]`);
    x('nombre').textContent = s[1].map((i) => d.p[i - 1][0]).join(' y ');
    x('fecha').textContent = 'Shabat ' + new Date(`${s[0]}T12:00:00`).toLocaleDateString('es-MX', { day: 'numeric', month: 'long' });
    x('hojas').href = `/pdf/semana/${s[1].map((i) => d.p[i - 1][2]).join('-')}.pdf`;
    $$('[data-hoja]').forEach((i) => { i.src = `/media/semana/${dibujo}-${i.dataset.hoja}.webp`; });
    if (x('leer')) {
      x('resumen').textContent = resumen; x('mini').src = `/media/mini/${dibujo}.webp`;
      x('leer').href = `${d.t}/aprender/parasha/${n}`; x('ver').hidden = !video; if (video) x('ver').href = `${d.t}/reproducir/${video}`;
    }
  }
}

/* De viernes a la salida de Shabat, la semana se viste: ?shabat=vispera o ?shabat=shabat lo enseña cualquier día. */
if ($('[data-s=saludo]')) import('/shabat.js').then(({ fase }) => {
  const p = new URLSearchParams(location.search).get('shabat');
  const ver = () => {
    const f = ['vispera', 'shabat', 'salida'].includes(p) ? p : fase(), h = $('[data-s=saludo]');
    if (f) document.documentElement.dataset.shabat = f; else delete document.documentElement.dataset.shabat;
    h.hidden = !f; h.textContent = f === 'salida' ? 'Shavua Tov' : 'Shabat Shalom'; $('[data-s=hojas]').hidden = f === 'shabat';
  };
  ver(); setInterval(ver, 30000);
}).catch(() => {});

/* Pintar: cada toque llena la zona cerrada por líneas */
const lienzo = $('#lienzo');
if (lienzo) {
  const c = lienzo.getContext('2d', { willReadFrequently: true }), deshacer = $('#deshacer');
  let raya, capa, w, h, color = $('[data-color]').dataset.color, hechos = [], cual = 'noaj';
  const num = (x) => (255 << 24 | parseInt(x.slice(5, 7), 16) << 16 | parseInt(x.slice(3, 5), 16) << 8 | parseInt(x.slice(1, 3), 16)) >>> 0;
  const llenar = (x, y, col) => {
    const i0 = y * w + x; if (x < 0 || y < 0 || x >= w || y >= h || raya[i0] < 150) return 0;
    const visto = new Uint8Array(w * h), pila = new Int32Array(w * h); let n = 1, k = 0; pila[0] = i0; visto[i0] = 1;
    const poner = (j) => { if (!visto[j] && raya[j] >= 150) { visto[j] = 1; pila[n++] = j; } };
    while (k < n) { const i = pila[k++], cx = i % w; if (cx > 0) poner(i - 1); if (cx < w - 1) poner(i + 1); if (i >= w) poner(i - w); if (i < w * (h - 1)) poner(i + w); }
    if (visto[0]) return 0; // el margen de la hoja se queda blanco
    for (let j = 0; j < n; j++) capa[pila[j]] = col; return n;
  };
  const mostrar = () => { const im = c.createImageData(w, h), o = im.data, p = new Uint8Array(capa.buffer); for (let i = 0, j = 0; i < raya.length; i++, j += 4) { const r = raya[i]; o[j] = p[j] * r / 255; o[j + 1] = p[j + 1] * r / 255; o[j + 2] = p[j + 2] * r / 255; o[j + 3] = 255; } c.putImageData(im, 0, 0); deshacer.disabled = !hechos.length; };
  const cargar = (id) => {
    cual = id; const im = new Image();
    im.onload = () => { if (cual !== id) return; w = lienzo.width = im.naturalWidth; h = lienzo.height = im.naturalHeight; c.drawImage(im, 0, 0); const px = c.getImageData(0, 0, w, h).data; raya = new Uint8Array(w * h); for (let i = 0; i < raya.length; i++) raya[i] = px[i * 4]; capa = new Uint32Array(w * h).fill(0xffffffff); hechos = []; mostrar(); };
    im.src = `/media/hoja/${id}-2.png`;
  };
  // El dibujo se pide hasta que alguien se acerca a la mesa.
  new IntersectionObserver((e, o) => { if (e.some((x) => x.isIntersecting)) { o.disconnect(); cargar(cual); } }, { rootMargin: '500px' }).observe(lienzo);
  lienzo.addEventListener('click', (e) => {
    if (!raya) return; const r = lienzo.getBoundingClientRect(), x = Math.round((e.clientX - r.left) / r.width * w), y = Math.round((e.clientY - r.top) / r.height * h);
    for (const [dx, dy] of [[0, 0], [0, -7], [7, 0], [0, 7], [-7, 0], [10, -10], [10, 10], [-10, 10], [-10, -10]]) if (llenar(x + dx, y + dy, num(color)) > 12) { hechos.push([x + dx, y + dy, num(color)]); mostrar(); return; }
  });
  const elegir = (b, s) => $$(s).forEach((x) => x.setAttribute('aria-pressed', x === b));
  $$('[data-color]').forEach((b) => b.addEventListener('click', () => { color = b.dataset.color; elegir(b, '[data-color]'); }));
  $$('[data-hoja]').forEach((b) => b.addEventListener('click', () => { elegir(b, '[data-hoja]'); cargar(b.dataset.hoja); }));
  deshacer.addEventListener('click', () => { hechos.pop(); capa.fill(0xffffffff); hechos.forEach((t) => llenar(...t)); mostrar(); });
  $('#guardar').addEventListener('click', () => { if (raya) lienzo.toBlob((b) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `${cual}-torah-kids-puppets.png`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }); });
}

/* Compartir: el menú del teléfono, o copiar el enlace si no existe */
const comp = $('#compartir');
if (comp) comp.addEventListener('click', async () => {
  const url = comp.dataset.url, aviso = $('.aviso');
  if (navigator.share) { try { await navigator.share({ title: 'Torah Kids Puppets', text: 'Títeres que cuentan la Torá, en español y gratis', url }); aviso.textContent = '¡Gracias por compartir!'; } catch { /* cerró el menú */ } return; }
  try { await navigator.clipboard.writeText(url); aviso.textContent = 'Copiamos el enlace. Pégalo donde quieras compartirlo.'; } catch { aviso.textContent = `Copia este enlace: ${url}`; }
});

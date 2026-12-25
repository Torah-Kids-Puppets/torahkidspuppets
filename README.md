# Torah Kids Puppets

El sitio del proyecto: qué es, cómo se hace, imprimibles, tienda y formas de apoyar. Los videos, la parashá y los juegos viven en [TKP+](https://tkpplus.vercel.app).

Es un sitio estático. Se publica la carpeta `sitio/` tal cual, sin instalar nada.

| Para | Qué hacer |
| --- | --- |
| Verlo en la computadora | `node servir.mjs` y abrir http://localhost:5210 |
| Poner el enlace del café | Escribirlo en `cafe` dentro de `config.json` y correr `node construir.mjs` |
| Agregar un libro | Sumarlo a `libros` en `config.json` (`titulo`, `texto`, `imagen`, `enlace`) y correr `node construir.mjs`. En TKP+ va en `src/data/tienda.json` con los mismos campos |
| Cambiar un texto | Editar `construir.mjs` y correrlo |
| Actualizar cuentas y parashot | Desde `tkp-plus`: `npx tsx ../torah-kids-puppets/datos.ts`, y luego `node construir.mjs`. Hacerlo al menos una vez al año |
| Rehacer las imágenes | Desde `tkp-plus`: `node ../torah-kids-puppets/arte.mjs` |

De viernes a la salida de Shabat, la portada saluda con el mismo horario de TKP+ (`sitio/shabat.js` sale de su `src/lib/fase.ts` al correr `datos.ts`).

Los PDF están en TKP+ (`public/imprimibles`) y desde aquí se abren con la dirección `/pdf/…` (ver `vercel.json`), sin salir del sitio. Las direcciones anteriores (torahkidspuppetsapp.vercel.app y torah-kids-puppets.github.io) siguen mandando a TKP+ desde su propio repositorio.

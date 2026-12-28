# Torah Kids Puppets en breve

El sitio del proyecto (https://torahkidspuppets.vercel.app): qué es, cómo se hace, imprimibles, tienda y formas de apoyar. Los videos, la parashá y los juegos viven en TKP+ (`tkpplus/app`), y su `CLAUDE.md` tiene la guía de marca, voz y contenido que vale para los dos.

- Los textos se cambian en `construir.mjs` y los enlaces en `config.json`; luego `node construir.mjs`. No editar `sitio/*.html` a mano: se sobrescriben.
- Más sobrio que TKP+: papel claro, Londrina Solid en títulos y Outfit en el texto.
- El texto va junto a las imágenes, no encima.
- No inventar quiénes son las personas, cómo se hace, libros ni enlaces. Mientras no haya dato, dejar «Muy pronto».
- Apoyar no es pedir dinero: primero compartir, el café es opcional.
- En Shabat no se invita a imprimir ni a comprar.
- `main` se publica sola. Vercel corre antes `node comprobar.mjs`: si falta un archivo o un enlace, no publica y se queda la versión anterior.
- El repositorio es público: nunca subir claves ni correos.

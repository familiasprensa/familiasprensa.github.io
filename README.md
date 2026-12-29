# Familias Protegiendo A Su País A.C. — Sala de Prensa Oficial

Portal web gratuito de prensa y comunicados oficiales listo para publicarse en **GitHub Pages** y darse de alta en **Google Search Console**.

## Estructura
- `index.html` — Portada principal con metadatos SEO, Open Graph y datos estructurados (`Schema.org`).
- `css/styles.css` — Diseño institucional basado en los colores del escudo oficial (azul marino real, oro y carmesí).
- `js/app.js` — Buscador, filtros por categoría, lector de comunicados, impresión/PDF y galería ampliada.
- `data/comunicados.json` — Archivo único donde se agregan o editan los comunicados, noticias y eventos.
- `assets/` — Escudo oficial (`logo.png`, `logo.jpg`, `favicon.png`), tarjeta para compartir (`og-image.jpg`) y fotografías.
- `robots.txt` y `sitemap.xml` — Archivos para indexación en Google.
- `.nojekyll` — Desactiva el procesamiento Jekyll en GitHub Pages.

## Cómo actualizar el contenido
1. Envía el nuevo comunicado, noticia, evento o fotografía en el chat.
2. Se agrega a `data/comunicados.json` (y se sube la imagen a `assets/`).
3. Se actualiza `sitemap.xml` y se publican los cambios automáticamente.

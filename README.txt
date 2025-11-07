Grill & Sazón — Public Build (GitHub Pages)

Cómo hacer que todos vean tu menú:
1) Entra a admin.html, configura todo y pulsa "Exportar JSON".
2) Abre el repositorio en GitHub → carpeta data/ → abre seed.json (✏️ Edit) y pega el contenido del JSON exportado. Guarda (Commit).
3) En script.js, cambia la constante FLAG (por ejemplo, 'v2') para forzar actualización.
4) Vuelve a cargar la página pública con Ctrl+F5. Listo.

Notas técnicas:
- La web ahora intenta cargar /data/seed.json la primera vez y guarda en localStorage.
- La constante FLAG invalida la caché local cuando cambias el seed.
- El fetch usa {cache:'no-store'} y añade ?v=FLAG para evitar caché del navegador.
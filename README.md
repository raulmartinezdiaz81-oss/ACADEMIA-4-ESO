# Academia 4ESO

Aplicación web educativa (PWA) lista para publicar directamente en **GitHub Pages**, enfocada en **4.º de la ESO** con estética moderna oscura, sistema de euros (€), modo estudio **Ocultar / Ver**, generador de preguntas, tienda de temas/vales y constructor de ciudad **Distrito Urbano 4ESO**.

## Estructura de carpetas

- `index.html` — Interfaz principal y vistas.
- `styles.css` — Estilos oscuros, temas desbloqueables y cuadrícula urbana.
- `app.js` — Lógica de estudio, práctica, simulacros, economía en €, tienda, recursos y guardado local.
- `city-builder.js` — Motor del minijuego **Distrito Urbano 4ESO** (parcelas, planos, niveles, población y prestigio).
- `asignaturas/` — Cada asignatura en su propio archivo modular:
  - `matematicas.js`
  - `lengua.js`
  - `valenciano.js`
  - `ingles.js`
  - `ingles-oral.js`
  - `biologia.js`
  - `historia.js`
  - `fopp.js`

## Publicar en GitHub Pages

1. Sube todos los archivos de la carpeta `academia-4eso` a un repositorio de GitHub.
2. Ve a **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**, elige la rama `main` y la carpeta `/ (root)`.
4. Guarda y espera unos segundos a que se genere la URL pública.

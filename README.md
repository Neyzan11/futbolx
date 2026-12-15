# FutbolX — Academia Internacional de Fútbol

Web completa de la academia con:

- Plantilla, clasificación, estadios, leyendas
- Quiz, playoffs, chat con jugadores
- **Minijuego de penaltis** (vista trasera, física realista)
- Pantalla de bienvenida con fondo del estadio de Mestalla

## Ver online

1. Entra en **Settings → Pages**
2. Source: Deploy from branch `main` / root
3. Abre la URL que te da GitHub Pages

O abre `index.html` en el navegador (necesitas todos los archivos del repo).

## Fondo de bienvenida

La pantalla de bienvenida (`.welcome-overlay`) usa como fondo la foto de Mestalla al atardecer.

Coloca el archivo `mestalla-welcome.jpg` dentro de la carpeta `img/`:

```
img/mestalla-welcome.jpg
```

Luego actualiza el CSS del overlay (ya preparado en el index si se sube la versión actualizada).

## Estructura

```
index.html      → página principal
styles.css      → estilos
js/
  00-core.js
  01-teams.js
  02-players.js
  03-ui.js
  04-content.js
  05-penalty.js → minijuego de penaltis
img/
  mestalla-welcome.jpg → fondo del welcome (añadir)
```

## Subir la web completa

Si faltan archivos, descarga el ZIP del release o súbelos desde la web de GitHub:
**Add file → Upload files** (carpeta `js/`, `index.html`, `styles.css`, `img/`).

Repo: https://github.com/Neyzan11/futbolx

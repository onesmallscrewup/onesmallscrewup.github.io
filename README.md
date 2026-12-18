# One Small Screwup: case files and free tools

Static site for GitHub Pages: one page per video (story, numbers, timeline, 7-day challenge, sources) and free tools that work on the visitor's own data, in the browser.

- `index.html`: home. Cases come from `data/casos.json`, tools from `data/tools.json`.
- `casos/<slug>/`: case page (built from `04_Herramientas/plantillas/sitio/caso.html` + `caso.json`), thumbnail and its own diagnostic (`audit/`).
- `tools/<slug>/`: one page per tool (subscriptions, passwords, recalls, alerts). Shared helpers in `assets/kit.js` (calendar `.ics`, share card, storage, privacy note).
- `assets/fx.js`: theme, 3D tilt, hero dominoes and live counter, search palette (Ctrl+K), skip link, toast.
- `assets/fonts/`: self-hosted IBM Plex Sans/Mono and Anton (logo only), declared in `assets/fonts.css`.
- Built from the channel's production folder with `python 04_Herramientas/sitio.py 03_Videos/NNN_slug` (also writes `sitemap.xml` and `robots.txt`). Share images: `python 04_Herramientas/og_sitio.py`.
- Preview: `python -m http.server 8765` inside this folder, then open http://127.0.0.1:8765

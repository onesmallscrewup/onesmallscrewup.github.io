# One Small Screwup: case files

Static site for GitHub Pages: one page per video with the story, numbers, timeline, official sources and free tools.

- `index.html`: home. Cards come from `data/casos.json`.
- `casos/<slug>/`: case page (`index.html` template + `caso.json`), thumbnail and its tools (`audit/`).
- Built from the channel's production folder with `python 04_Herramientas/sitio.py 03_Videos/NNN_slug`.
- Preview: `python -m http.server 8765` inside this folder, then open http://127.0.0.1:8765

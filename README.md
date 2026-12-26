# One Small Screwup: case files and free tools

Static site for GitHub Pages. One page per true story, with the part that failed as a 3D object you can move, a 7-day challenge, an interactive that lets you make the mistake yourself, and the official record. Everything runs in the browser and nothing the visitor types leaves it.

- `index.html`: home. Cases come from `data/cases.json`, tools from `data/tools.json`.
- `cases/<slug>/`: case page, its data (`case.json`), its share image and its interactive (`audit/`).
- `tools/<slug>/`: one page per tool. Shared helpers in `assets/kit.js` (options, ranges, storage, calendar `.ics`, share card).
- `assets/stage.js`: the 3D stage (three.js, self-hosted). `assets/objects/<slug>.js`: one object per case. `assets/obj/<slug>.webp`: its still photo, used in lists and when 3D is off.
- `assets/fx.js`: theme, search palette (Ctrl+K), skip link, toast.
- `assets/fonts/`: self-hosted IBM Plex Sans/Mono and Anton (logo only).
- Preview: `python -m http.server 8765` inside this folder, then open http://127.0.0.1:8765

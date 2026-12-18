// Efectos y piezas comunes de todas las páginas: tema claro/oscuro, inclinación 3D de tarjetas, dominós del hero
// (siguen el cursor y caen con el scroll), contador del costo, paleta de búsqueda (Ctrl+K), aviso flotante y aparición al hacer scroll.
// Las páginas llaman fx() después de pintar su contenido.
(() => {
  const ROOT = new URL('..', document.currentScript.src).href; // raíz del sitio, sin importar la profundidad de la página
  const de = document.documentElement, label = () => document.querySelectorAll('.theme').forEach(b => b.textContent = de.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode');
  document.addEventListener('click', e => { if (!e.target.closest('.theme')) return; const n = de.dataset.theme === 'dark' ? 'light' : 'dark'; de.dataset.theme = n; localStorage.setItem('oss-theme', n); label(); });
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  if (!calm && fine) {
    let last = null;
    document.addEventListener('pointermove', e => {
      const el = e.target.closest && e.target.closest('.card:not(.soon),.tilt');
      if (last && last !== el) { last.style.removeProperty('--tx'); last.style.removeProperty('--ty'); }
      last = el;
      if (el) {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--ty', ((x - .5) * 8).toFixed(2) + 'deg');
        el.style.setProperty('--tx', ((.5 - y) * 8).toFixed(2) + 'deg');
        el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      }
      const sc = document.querySelector('.sc');
      if (sc) {
        sc.style.setProperty('--ry', ((e.clientX / innerWidth - .5) * 24).toFixed(2) + 'deg');
        sc.style.setProperty('--rx', ((.5 - e.clientY / innerHeight) * 12).toFixed(2) + 'deg');
      }
    }, { passive: true });
  }

  // Dominós del hero: al bajar, el rojo empuja y caen en cadena (cada uno espera al anterior).
  const heroFall = () => {
    const sc = document.querySelector('.sc'); if (!sc || calm) return;
    const dms = [...sc.querySelectorAll('.dm')], to = [62, 58, 54, 50];
    const upd = () => {
      const p = Math.min(1, Math.max(0, scrollY / (sc.closest('.hero').offsetHeight * .55)));
      dms.forEach((d, i) => d.style.setProperty('--fall', (Math.min(1, Math.max(0, p * dms.length - i)) * to[i]).toFixed(1) + 'deg'));
    };
    addEventListener('scroll', upd, { passive: true }); upd();
  };

  // Contador: lo que Knight perdía por segundo ($460M en ~45 min, SEC 34-70694) desde que se abrió la página.
  const counter = () => {
    const el = document.getElementById('cnt'); if (!el) return;
    const rate = 460e6 / (45 * 60), t0 = performance.now();
    const fmt = n => '$' + Math.floor(n).toLocaleString('en-US');
    const tick = () => { el.textContent = fmt(Math.min(460e6, (performance.now() - t0) / 1000 * rate)); };
    if (calm) setInterval(tick, 1000); else (function loop() { tick(); requestAnimationFrame(loop); })();
  };

  // Aviso flotante: toast('Saved').
  let tt; window.toast = msg => {
    let t = document.querySelector('.toast'); if (!t) { t = Object.assign(document.createElement('div'), { className: 'toast', role: 'status' }); document.body.append(t); }
    t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600);
  };

  // Paleta de búsqueda: casos y herramientas, con teclado. Se abre con Ctrl+K, / o el botón del menú.
  let pal, items = null, sel = 0;
  const loadItems = async () => {
    if (items) return items;
    const [c, t] = await Promise.all(['data/casos.json', 'data/tools.json'].map(u => fetch(ROOT + u).then(r => r.json()).catch(() => null)));
    items = [
      ...(t ? t.tools.map(x => ({ k: 'Tool', t: x.name, d: x.use || x.desc, u: ROOT + x.url })) : []),
      ...(c ? c.casos.map(x => ({ k: 'Case ' + x.num, t: x.titulo, d: x.gancho, u: ROOT + 'casos/' + x.slug + '/' })) : []),
      { k: 'Page', t: 'All case files', d: 'Every story on the channel', u: ROOT + '#cases' },
      { k: 'Page', t: 'Subscribe on YouTube', d: 'New case every week', u: 'https://www.youtube.com/@OneSmallScrewup?sub_confirmation=1' }];
    return items;
  };
  const paint = q => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const list = (items || []).filter(i => words.every(w => (i.t + ' ' + i.d + ' ' + i.k).toLowerCase().includes(w)));
    sel = Math.min(sel, Math.max(0, list.length - 1));
    pal.querySelector('ul').innerHTML = list.map((i, n) => `<li role="option" id="po${n}" aria-selected="${n === sel}"><a href="${esc(i.u)}"${i.u.startsWith(ROOT) ? '' : ' target="_blank" rel="noopener"'}><span class="mono">${esc(i.k)}</span><b>${esc(i.t)}</b><span>${esc(i.d)}</span></a></li>`).join('') || '<li class="note" style="padding:14px">Nothing matches. Try “money”, “car” or “password”.</li>';
    pal.querySelector('input').setAttribute('aria-activedescendant', list.length ? 'po' + sel : '');
    return list;
  };
  const openPal = async () => {
    if (!pal) {
      pal = Object.assign(document.createElement('dialog'), { className: 'pal' });
      pal.setAttribute('aria-label', 'Search cases and tools');
      pal.innerHTML = '<input type="search" placeholder="Search cases and tools…" aria-label="Search cases and tools" role="combobox" aria-expanded="true" aria-controls="pl" autocomplete="off"><ul id="pl" role="listbox"></ul><div class="hint mono">↑ ↓ to move · Enter to open · Esc to close</div>';
      document.body.append(pal);
      const inp = pal.querySelector('input');
      inp.oninput = () => { sel = 0; paint(inp.value); };
      inp.onkeydown = e => {
        const list = paint(inp.value);
        if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % Math.max(1, list.length); paint(inp.value); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + list.length) % Math.max(1, list.length); paint(inp.value); }
        else if (e.key === 'Enter' && list[sel]) { e.preventDefault(); pal.querySelector(`#po${sel} a`).click(); pal.close(); }
      };
      pal.onclick = e => { if (e.target === pal) pal.close(); };
    }
    pal.showModal(); const inp = pal.querySelector('input'); inp.value = ''; sel = 0;
    await loadItems(); paint('');
  };
  document.addEventListener('keydown', e => {
    if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))) { e.preventDefault(); openPal(); }
  });

  // Pestañas: flechas izquierda/derecha entre ellas (patrón ARIA).
  document.addEventListener('keydown', e => {
    const tab = e.target.closest && e.target.closest('[role=tab]'); if (!tab || !/Arrow(Left|Right)|Home|End/.test(e.key)) return;
    const tabs = [...tab.parentElement.querySelectorAll('[role=tab]')], i = tabs.indexOf(tab);
    const n = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    e.preventDefault(); tabs[n].focus(); tabs[n].click();
  });

  document.addEventListener('DOMContentLoaded', () => {
    label();
    // Botón de búsqueda y enlace de salto en el menú de todas las páginas.
    const nav = document.querySelector('.nav .theme');
    if (nav) { const b = Object.assign(document.createElement('button'), { className: 'kbtn', type: 'button', innerHTML: '<span>Search</span><kbd>Ctrl K</kbd>' }); b.setAttribute('aria-label', 'Search cases and tools'); b.onclick = openPal; nav.before(b); }
    const main = document.querySelector('main');
    if (main) { main.id = main.id || 'main'; document.body.insertAdjacentHTML('afterbegin', `<a class="skip" href="#${main.id}">Skip to content</a>`); }
    heroFall(); counter();
  });

  window.fx = () => {
    const els = document.querySelectorAll('main .sh, main .grid, main .res, main .tgrid, main .stats, main .two, main details');
    if (calm || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { rootMargin: '0px' });
    els.forEach(el => { el.classList.add('rv'); io.observe(el); });
  };
})();

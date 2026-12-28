// Ayudas comunes de las herramientas: guardar en el navegador, calendario .ics, descargas y tarjeta para compartir.
// Todo corre en el navegador del usuario: nada se sube a ningún servidor.
(() => {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (n, cents) => (n < 0 ? '-' : '') + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });

  const store = (key, fallback) => {
    let v = fallback;
    try { const raw = localStorage.getItem(key); if (raw) v = JSON.parse(raw); } catch (e) {}
    return { get: () => v, set: n => { v = n; try { localStorage.setItem(key, JSON.stringify(n)); } catch (e) {} } };
  };

  const download = (data, name, type) => {
    const url = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type }));
    const a = Object.assign(document.createElement('a'), { href: url, download: name });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  // Calendario: eventos {title, desc, url, start: Date, rrule?}. Cada uno dura 30 min y avisa 0 min antes.
  const icsText = s => String(s ?? '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/[,;]/g, m => '\\' + m);
  const icsDate = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const fold = l => l.length <= 74 ? l : l.match(/.{1,73}/g).join('\r\n ');
  const ics = events => ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//One Small Screwup//Tools//EN', 'CALSCALE:GREGORIAN',
    ...events.flatMap((e, i) => ['BEGIN:VEVENT', `UID:${Date.now()}-${i}@onesmallscrewup.github.io`, `DTSTAMP:${icsDate(new Date())}`,
      `DTSTART:${icsDate(e.start)}`, `DTEND:${icsDate(new Date(+e.start + 30 * 60000))}`, `SUMMARY:${icsText(e.title)}`,
      `DESCRIPTION:${icsText([e.desc, e.url].filter(Boolean).join('\n\n'))}`, ...(e.url ? [`URL:${e.url}`] : []), ...(e.rrule ? [`RRULE:${e.rrule}`] : []),
      'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsText(e.title)}`, 'TRIGGER:-PT0M', 'END:VALARM', 'END:VEVENT']),
    'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
  const calendar = (events, name) => download(ics(events), name, 'text/calendar');
  // Mañana (o dentro de `days` días) a las 9:00 de la hora local.
  const at9 = days => { const d = new Date(); d.setDate(d.getDate() + days); d.setHours(9, 0, 0, 0); return d; };

  // Tarjeta 1200×630 para compartir el resultado: dominós de la marca, cifra grande y la URL del sitio.
  const card = ({ kicker, big, line, sub, red }) => new Promise(res => {
    const W = 1200, H = 630, c = Object.assign(document.createElement('canvas'), { width: W, height: H }), x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#17171B'); g.addColorStop(1, '#0B0B0D'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    const glow = x.createRadialGradient(W * .82, H * .2, 0, W * .82, H * .2, 520); glow.addColorStop(0, 'rgba(255,210,31,.18)'); glow.addColorStop(1, 'transparent');
    x.fillStyle = glow; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(255,255,255,.05)'; x.lineWidth = 1;
    for (let i = 0; i < W; i += 40) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); }
    for (let i = 0; i < H; i += 40) { x.beginPath(); x.moveTo(0, i); x.lineTo(W, i); x.stroke(); }
    // Tres dominós cayendo: el pequeño rojo empuja a los grandes.
    [[930, 118, 38, 76, 24, '#E5261F'], [985, 155, 58, 116, 8, '#2A2A30'], [1060, 230, 82, 164, 0, '#2A2A30']].forEach(([px, , w, h, a, col]) => {
      x.save(); x.translate(px + w, 560); x.rotate(a * Math.PI / 180); x.fillStyle = col;
      x.beginPath(); x.roundRect(-w, -h, w, h, w * .12); x.fill(); x.fillStyle = '#F3F1EB';
      [[.5, .25], [.3, .64], [.7, .86]].forEach(([u, v]) => { x.beginPath(); x.arc(-w + u * w, -h + v * h, w * .085, 0, 7); x.fill(); });
      x.restore();
    });
    x.textBaseline = 'alphabetic';
    x.fillStyle = '#FFD21F'; x.font = '500 22px "IBM Plex Mono", monospace'; x.fillText(String(kicker).toUpperCase(), 72, 110);
    x.fillStyle = red ? '#FF5A4F' : '#FFD21F'; x.font = '600 132px "IBM Plex Sans", sans-serif'; x.fillText(big, 66, 270);
    x.fillStyle = '#EDEBE6'; x.font = '600 40px "IBM Plex Sans", sans-serif';
    wrap(x, line, 72, 340, 780, 50);
    x.fillStyle = '#A9A6A0'; x.font = '400 26px "IBM Plex Sans", sans-serif'; if (sub) wrap(x, sub, 72, 470, 780, 34);
    x.fillStyle = '#EDEBE6'; x.font = '400 30px Anton, Impact, sans-serif'; x.fillText('ONE SMALL SCREWUP', 72, 580);
    x.fillStyle = '#A9A6A0'; x.font = '500 20px "IBM Plex Mono", monospace'; x.fillText('onesmallscrewup.github.io', 380, 578);
    c.toBlob(res, 'image/png');
  });
  function wrap(x, t, X, Y, max, lh) {
    let line = '', y = Y;
    for (const w of String(t).split(' ')) { const test = line ? line + ' ' + w : w; if (x.measureText(test).width > max && line) { x.fillText(line, X, y); line = w; y += lh; } else line = test; }
    if (line) x.fillText(line, X, y);
  }
  const share = async (opts, name) => {
    await document.fonts.ready;
    const blob = await card(opts), file = new File([blob], name, { type: 'image/png' });
    const text = `${opts.line} · onesmallscrewup.github.io`;
    if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    download(blob, name);
  };

  // Aviso de privacidad que va en cada herramienta.
  const privacy = how => `<div class="priv"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6z"/><path d="m9 12 2.2 2.2L15.5 10"/></svg><div><b>Your data never leaves your browser.</b><span>${how}</span></div></div>`;

  // Páginas de los interactivos: el aviso sale del atributo data-t de #priv; vacío, se quita.
  const pv = document.getElementById('priv'); if (pv && 't' in pv.dataset) { if (pv.dataset.t) pv.innerHTML = privacy(esc(pv.dataset.t)); else pv.remove(); }
  // Grupo de botones donde se elige uno: K.opts(div, [['valor','Texto','detalle'], …], alCambiar, valorInicial)
  const opts = (el, L, f, v0) => { el.classList.add('ops'); el.setAttribute('role', 'group'); el.innerHTML = L.map(([v, t, d]) => `<button type="button" data-v="${esc(v)}">${esc(t)}${d ? `<small>${esc(d)}</small>` : ''}</button>`).join('');
    const set = v => { [...el.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(v))); f(v); }; el.onclick = e => { const b = e.target.closest('button'); if (b) set(L[[...el.children].indexOf(b)][0]); }; set(v0 ?? L[0][0]); return set; };
  // Regla con su valor al lado: K.rango(div, {t:'Texto', min, max, step, v, f: n => 'texto'}, alCambiar)
  const rango = (el, o, f) => { el.classList.add('rg'); el.innerHTML = `<label><span>${esc(o.t)}</span><output></output><input type="range" min="${o.min}" max="${o.max}" step="${o.step ?? 1}" value="${o.v}"></label>`; const i = el.querySelector('input'), s = el.querySelector('output');
    const pon = () => { s.textContent = o.f ? o.f(+i.value) : i.value; i.style.setProperty('--p', (i.value - o.min) / (o.max - o.min)); i.setAttribute('aria-valuetext', s.textContent); }; i.oninput = () => { pon(); f(+i.value); }; pon(); return v => { i.value = v; pon(); f(+i.value); }; };

  // Un caso en una lista (portada y página de caso). `raiz` es el camino hasta la portada. El estado del video sale de su fecha.
  const sale = c => c.youtube && c.publicado ? Date.parse(c.publicado) : null, visto = c => sale(c) !== null && sale(c) <= Date.now();
  const dia = (c, o = { month: 'short', day: 'numeric' }) => new Date(sale(c)).toLocaleDateString('en-US', o);
  const PLAY = '<svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.2v9.6L10.5 6z" fill="currentColor"/></svg>';
  const caso = (c, raiz = '') => `<li><a class="c" href="${raiz}cases/${esc(c.slug)}/"><img src="${raiz}assets/obj/${esc(c.slug)}.webp" width="640" height="400" alt="" loading="lazy"><div><h3>${esc(c.titulo)}</h3><p>${esc(c.gancho)}</p><div class="co"><b>${esc(c.costo.v)}</b><span>${esc(c.costo.l.replace(/\.$/, ''))}, ${c.ano}</span>${visto(c) ? `<em class="out">${PLAY}Video out</em>` : sale(c) ? `<em>Video ${dia(c)}</em>` : ''}</div></div></a></li>`;

  // Mazo: una carta a la vez, dos o más botones, la respuesta y el puntaje. o = {B:[[valor,texto]…], ve:x=>html, di:(x,r)=>[acierta,html], fin:(aciertos,total)=>html}
  const mazo = (el, L, o) => {
    let i = 0, n = 0;
    const carta = () => {
      if (i >= L.length) { el.innerHTML = `<div class="mz-f" tabindex="-1"><p class="ver">${o.fin(n, L.length)}</p><button class="btn y" type="button">Start over</button></div>`; el.firstChild.focus({ preventScroll: true }); el.querySelector('button').onclick = () => { i = n = 0; carta(); }; return; }
      const x = L[i];
      el.innerHTML = `<p class="note mz-n">${i + 1} of ${L.length}</p><div class="mz-v">${o.ve(x)}</div><div class="mz-b" role="group" aria-label="Your answer">${(x.B || o.B).map(b => `<button class="btn o" type="button" data-r="${esc(b[0])}">${esc(b[1])}</button>`).join('')}</div><div class="mz-d" aria-live="polite"></div>`;
      el.querySelector('.mz-b').onclick = e => {
        const b = e.target.closest('button'); if (!b) return; const [ok, t] = o.di(x, b.dataset.r); if (ok) n++;
        el.querySelectorAll('.mz-b button').forEach(q => { q.disabled = true; q.classList.toggle('y', q === b); q.classList.toggle('o', q !== b); });
        el.querySelector('.mz-d').innerHTML = `<p class="ver">${t}</p><button class="btn y" type="button">${i + 1 < L.length ? 'Next' : 'See how you did'}</button>`;
        const s = el.querySelector('.mz-d button'); s.focus({ preventScroll: true }); s.onclick = () => { i++; carta(); };
      };
    };
    carta();
  };

  window.K = { mazo, caso, sale, visto, dia, PLAY, opts, rango, esc, money, store, download, ics, calendar, at9, card, share, privacy };
})();

// Efectos: inclinación 3D de tarjetas, dominós que siguen el cursor y aparición al hacer scroll.
// Las páginas llaman fx() después de pintar su contenido.
(() => {
  // Modo claro (por defecto) u oscuro, guardado en localStorage.
  const de = document.documentElement, label = () => document.querySelectorAll('.theme').forEach(b => b.textContent = de.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode');
  document.addEventListener('click', e => { if (!e.target.closest('.theme')) return; const n = de.dataset.theme === 'dark' ? 'light' : 'dark'; de.dataset.theme = n; localStorage.setItem('oss-theme', n); label(); });
  document.addEventListener('DOMContentLoaded', label);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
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
  window.fx = () => {
    const els = document.querySelectorAll('main .sh, main .grid, main .res, main .stats, main .two, main details');
    if (calm || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { rootMargin: '0px' });
    els.forEach(el => { el.classList.add('rv'); io.observe(el); });
  };
})();

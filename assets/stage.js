// Escenario 3D del sitio: el objeto culpable de cada caso. La pieza roja es la que falló.
// La regla lo lleva de "como debía" (0) a "lo que pasó" (1). Cada objeto vive en assets/objects/<slug>.js.
//   import { stage } from '../../assets/stage.js';  const s = await stage(div, '004-hubble-mirror');  s.set(.5)
// Opciones: slider (true) dibuja la regla; auto (true) la recorre sola una vez; foto (false) deja el fondo limpio para las miniaturas.
import * as T from './three.module.min.js';

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); }, lp = (a, b, t) => a + (b - a) * t;

/* ---------- piezas comunes para construir objetos ---------- */
const std = (color, metalness, roughness, o = {}) => new T.MeshStandardMaterial({ color, metalness, roughness, ...o });
const mats = () => ({
  acero: std('#C3C6CB', 1, .28), oscuro: std('#4A4D55', .85, .42), negro: std('#1E2026', .25, .5), laton: std('#E0B053', .85, .36), cobre: std('#DB8A58', .85, .36), oro: std('#E8BE55', 1, .22),
  rojo: std('#E5261F', .12, .36), rojoM: std('#EE2E22', .3, .34), amarillo: std('#FFD21F', .05, .45), blanco: std('#F1EFEA', 0, .55), gris: std('#9A9CA3', .1, .6), hueso: std('#E4DECF', 0, .7), papel: std('#FBF9F3', 0, .85, { side: T.DoubleSide }),
  goma: std('#25262B', 0, .85), madera: std('#A9784A', 0, .62), azul: std('#4B78B8', .1, .5), verde: std('#6F9A68', 0, .8), tierra: std('#7C6248', 0, .95), piedra: std('#8D8B86', 0, .95), carbon: std('#2B2A2C', .1, .8),
  vidrio: new T.MeshPhysicalMaterial({ color: '#EAF2F5', metalness: 0, roughness: .06, transmission: 0, transparent: true, opacity: .24, side: T.DoubleSide, depthWrite: false, envMapIntensity: 1.6 }),
  agua: std('#4F8FBF', .1, .12, { transparent: true, opacity: .72, depthWrite: false }),
});
const luz = (c, i = 1.6) => std('#111', 0, .5, { emissive: c, emissiveIntensity: i });

function kit(g) {
  const M = mats(), pon = (geo, mat, x = 0, y = 0, z = 0, padre = g) => { const m = new T.Mesh(geo, typeof mat === 'string' ? M[mat] : mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = !(m.material.transparent && m.material.opacity < .6); padre.add(m); return m; };
  const forma = (w, h, r) => { const s = new T.Shape(), a = w / 2, b = h / 2; r = Math.min(r, a, b); s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.absarc(a - r, -b + r, r, -Math.PI / 2, 0); s.lineTo(a, b - r); s.absarc(a - r, b - r, r, 0, Math.PI / 2); s.lineTo(-a + r, b); s.absarc(-a + r, b - r, r, Math.PI / 2, Math.PI); s.lineTo(-a, -b + r); s.absarc(-a + r, -b + r, r, Math.PI, Math.PI * 1.5); return s; };
  const ext = (shape, prof, mat, x, y, z, bisel = .012, padre) => { const e = new T.ExtrudeGeometry(shape, { depth: Math.max(.001, prof - bisel * 2), bevelEnabled: bisel > 0, bevelSize: bisel, bevelThickness: bisel, bevelSegments: 3, curveSegments: 20 }); e.translate(0, 0, -(prof - bisel * 2) / 2); return pon(e, mat, x, y, z, padre); };
  const K = {
    T, M, g, cl, sm, lp, luz, std, pon, forma, ext, TAU: Math.PI * 2,
    grupo: (x = 0, y = 0, z = 0, padre = g) => { const q = new T.Group(); q.position.set(x, y, z); padre.add(q); return q; },
    caja: (w, h, d, mat, x, y, z, r = .025, padre) => { const b = Math.min(r, w / 2.01, h / 2.01, d / 2.01); return ext(forma(w - b * 2, h - b * 2, b * .6), d, mat, x, y, z, b, padre); },
    cil: (r1, r2, h, mat, x, y, z, padre, seg = 48) => pon(new T.CylinderGeometry(r1, r2, h, seg), mat, x, y, z, padre),
    esf: (r, mat, x, y, z, padre) => pon(new T.SphereGeometry(r, 40, 26), mat, x, y, z, padre),
    toro: (r, t, mat, x, y, z, padre, arco = Math.PI * 2) => pon(new T.TorusGeometry(r, t, 18, 72, arco), mat, x, y, z, padre),
    torno: (pts, mat, x, y, z, padre) => pon(new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), 64), mat, x, y, z, padre),
    tubo: (pts, r, mat, padre, n = 48) => pon(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), n, r, 12), mat, 0, 0, 0, padre),
    // Dibujo en una textura: tex(w, h, x => …) con x = contexto 2D
    tex: (w, h, f) => { const c = Object.assign(document.createElement('canvas'), { width: w, height: h }), x = c.getContext('2d'); f(x, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.pinta = q => { q(x, w, h); t.needsUpdate = true; }; return t; },
    cara: (w, h, map, x, y, z, padre, o = {}) => pon(new T.PlaneGeometry(w, h), std('#fff', 0, .8, { map, side: T.DoubleSide, ...o }), x, y, z, padre),
    // Muchas copias de una pieza: varias(geo, mat, n, (i, o) => o.position.set(…)); devuelve también mueve(fn)
    varias: (geo, mat, n, f, padre = g) => { const m = new T.InstancedMesh(geo, typeof mat === 'string' ? M[mat] : mat, n), o = new T.Object3D(); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.mueve = q => { for (let i = 0; i < n; i++) { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1); q(i, o); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; }; m.mueve(f); padre.add(m); return m; },
    azar: s => { let a = s * 9301 + 49297; return () => (a = (a * 9301 + 49297) % 233280) / 233280; },
    F: (px, w = 600) => `${w} ${px}px "IBM Plex Sans", system-ui, sans-serif`, FM: px => `500 ${px}px "IBM Plex Mono", monospace`,
  };
  return K;
}

/* Paneles de luz de estudio: lo que se refleja en el metal. */
function entorno(r) {
  const s = new T.Scene(), pan = (w, h, i, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(i, i, i * .98), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.MeshBasicMaterial({ color: '#a4a7ad', side: T.BackSide })));
  pan(9, 5, 7, 0, 9, 2); pan(3, 9, 6, -9, 3, 3); pan(2.4, 8, 4, 9, 2, 1); pan(8, 1, 3, 0, 1, -10); pan(10, 3, .25, 0, -7, 0);
  const p = new T.PMREMGenerator(r), t = p.fromScene(s, .03).texture; p.dispose(); return t;
}

let gl = null; // un solo WebGL por página: se comparte entre objetos
export async function stage(box, slug, { slider = true, auto = true, foto = false, onset } = {}) {
  const cosa = (await import(`./objects/${slug}.js`)).default;
  await document.fonts?.ready;
  if (!box.st) {
    const canvas = document.createElement('canvas'); canvas.className = 'st-c'; canvas.setAttribute('role', 'img');
    const r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: foto, powerPreference: 'low-power' }); // lanza error si no hay WebGL: quien llama deja la imagen
    r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.02; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.setPixelRatio(foto ? 1 : Math.min(devicePixelRatio, 2));
    const esc = new T.Scene(); esc.environment = entorno(r); esc.environmentIntensity = .85;
    const sol = new T.DirectionalLight('#FFF6E8', 2.3); sol.position.set(-3, 6, 4); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024); Object.assign(sol.shadow.camera, { left: -3.4, right: 3.4, top: 3.4, bottom: -3.4, near: 1, far: 16 }); sol.shadow.radius = 7; sol.shadow.bias = -.0006; sol.shadow.normalBias = .02;
    const piso = new T.Mesh(new T.PlaneGeometry(30, 30), new T.ShadowMaterial({ opacity: .26 })); piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true; esc.add(sol, sol.target, piso);
    box.prepend(canvas); box.st = { r, esc, canvas, piso, cam: new T.PerspectiveCamera(27, 1, .1, 60) };
  }
  const { r, esc, canvas, piso, cam } = box.st; gl = r;
  box.st.quita?.();
  const g = new T.Group(); esc.add(g);
  const k = kit(g), mueve = cosa.crea(k) || (() => {}), C = { yaw: .5, alto: .3, dist: 6.4, y: .75, ...cosa.cam };
  piso.visible = cosa.piso !== false; piso.material.opacity = document.documentElement.dataset.theme === 'dark' ? .5 : .26;
  canvas.setAttribute('aria-label', `3D model: ${cosa.n}. Drag to turn it.`);
  let t = 0, meta = 0, yaw = 0, vy = 0, pit = 0, vivo = true, visto = false, sucio = true, quieto = performance.now(), agarra = null;

  let ui = null;
  if (slider) {
    box.querySelector('.st-u')?.remove();
    box.insertAdjacentHTML('beforeend', `<div class="st-u"><p class="st-v" aria-live="off"><b></b> <span></span></p><input type="range" min="0" max="1000" step="1" value="0" aria-label="${cosa.n}: from ${cosa.de} to ${cosa.a}"><div class="st-l"><span>${cosa.de}</span><span>${cosa.a}</span></div></div>`);
    ui = { b: box.querySelector('.st-v b'), s: box.querySelector('.st-v span'), i: box.querySelector('.st-u input') };
    ui.i.oninput = () => { demo = null; meta = ui.i.value / 1000; quieto = performance.now(); sucio = true; };
  }
  const pinta = () => {
    if (ui) { const v = cosa.v(t); ui.b.textContent = v; ui.s.textContent = typeof cosa.d === 'function' ? cosa.d(t) : cosa.d; ui.b.classList.toggle('mal', t > .02 && !cosa.feliz); ui.b.classList.toggle('bien', !!cosa.feliz && t > .5); ui.i.style.setProperty('--p', t); ui.i.setAttribute('aria-valuetext', `${v} ${ui.s.textContent}`); }
    onset?.(t);
  };
  const cuadro = (dt, now) => {
    const w = box.clientWidth, h = canvas.clientHeight || 400; if (canvas.width !== Math.round(w * r.getPixelRatio()) || canvas.height !== Math.round(h * r.getPixelRatio())) { r.setSize(w, h, false); cam.aspect = w / h; }
    // En pantallas angostas la cámara se aleja para que el objeto quepa.
    const d = C.dist * Math.max(1, 1.12 / Math.min(1.12, cam.aspect)), va = calm || foto ? 0 : Math.sin(now / 3800) * .1, Y = C.yaw + yaw + va, A = cl(C.alto + pit, -.05, 1.35);
    cam.position.set(Math.sin(Y) * Math.cos(A) * d, C.y + Math.sin(A) * d, Math.cos(Y) * Math.cos(A) * d); cam.lookAt(C.x || 0, C.y, 0); cam.updateProjectionMatrix();
    mueve(t, foto ? 1.7 : now / 1000, dt); r.render(esc, cam);
  };
  let demo = auto && !calm && !foto ? { t0: null } : null; if (auto && (calm || foto)) { t = meta = foto && cosa.foto != null ? cosa.foto : 1; if (ui) ui.i.value = t * 1000; }
  pinta();
  let antes = performance.now();
  const lazo = now => {
    if (!vivo) return; const dt = Math.min(.05, (now - antes) / 1000); antes = now;
    if (visto && !document.hidden) {
      if (demo) { demo.t0 ??= now + 700; const p = cl((now - demo.t0) / (cosa.dur || 3200)); meta = t = p < .5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2; if (ui) ui.i.value = t * 1000; quieto = now; pinta(); if (p >= 1) demo = null; }
      else if (Math.abs(meta - t) > .0005) { t = Math.abs(meta - t) < .002 ? meta : lp(t, meta, 1 - Math.exp(-dt * 14)); sucio = true; pinta(); }
      if (!agarra && Math.abs(vy) > .0002) { yaw += vy; vy *= .94; sucio = true; }
      if (sucio || demo || now - quieto < 25000 || cosa.vivo) { cuadro(dt, now); sucio = false; }
    }
    requestAnimationFrame(lazo);
  };
  const io = new IntersectionObserver(e => { visto = e[0].isIntersecting; if (visto) { quieto = performance.now(); sucio = true; } }, { threshold: .05 }); io.observe(canvas);
  const ro = new ResizeObserver(() => { sucio = true; }); ro.observe(box);
  const baja = e => { agarra = { x: e.clientX, y: e.clientY }; canvas.setPointerCapture(e.pointerId); vy = 0; }, muev = e => { if (!agarra) return; vy = (agarra.x - e.clientX) * .008; yaw += vy; if (e.pointerType === 'mouse') pit = cl(pit + (e.clientY - agarra.y) * .005, -.4, .8); agarra = { x: e.clientX, y: e.clientY }; quieto = performance.now(); sucio = true; }, sube = () => { agarra = null; };
  canvas.addEventListener('pointerdown', baja); canvas.addEventListener('pointermove', muev); canvas.addEventListener('pointerup', sube); canvas.addEventListener('pointercancel', sube);
  box.st.quita = () => {
    vivo = false; io.disconnect(); ro.disconnect(); canvas.removeEventListener('pointerdown', baja); canvas.removeEventListener('pointermove', muev); canvas.removeEventListener('pointerup', sube); canvas.removeEventListener('pointercancel', sube);
    g.traverse(o => { o.geometry?.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } }); esc.remove(g);
  };
  cuadro(0, performance.now()); requestAnimationFrame(lazo);
  return { set: (x, ya) => { demo = null; meta = cl(x); if (ya) { t = meta; pinta(); } if (ui) ui.i.value = meta * 1000; quieto = performance.now(); sucio = true; }, get t() { return t; }, foto: () => { cuadro(0, 0); return canvas.toDataURL('image/png'); }, cosa, k };
}

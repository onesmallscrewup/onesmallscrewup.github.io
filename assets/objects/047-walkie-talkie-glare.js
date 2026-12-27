// La torre curva junta el sol en un punto de la calle; el carro se ablanda.
export default { n: 'A curved glass tower throwing the sun onto a parked car, which sags as the light gets stronger', de: 'the drawings', a: 'the street', d: 'degrees Fahrenheit on the street', v: t => String(Math.round(97 + 99 * t)), cam: { yaw: .75, alto: .42, dist: 20, y: 3 },
  crea(k) {
    const { std, caja, cil, esf, grupo, sm, lp, T } = k, V = std('#5F8797', .12, .75), M = std('#E9ECEC', .5, .1), G = std('#8B9094', .9, 0), N = std('#17181A', .35, .3), A = std('#C3C8CC', .3, .7), Y = std('#FFD21F', .4, 0);
    caja(11, .2, 8.5, G, 1.4, -.1, 0, .03);
    // fachada cóncava por pisos: cada piso más ancho y metido hacia el centro
    const g = grupo(-2.6, 0, 0), n = 22; for (let i = 0; i < n; i++) { const u = (i + .5) / n, w = 2.7 + 1.5 * u * u, x = -.85 * Math.sin(u * Math.PI); caja(1.9, .25, w, V, x, .16 + i * .31, 0, .01, g); caja(1.96, .06, w + .06, M, x, .31 + i * .31, 0, .01, g); }
    const h = new T.MeshBasicMaterial({ color: '#FFD21F', transparent: true, opacity: .2, side: T.DoubleSide, depthWrite: false }), R = [];
    for (let i = 0; i < 9; i++) { const u = (i + .5) / 9, a = [-2.6 - .85 * Math.sin(u * Math.PI) + .98, .3 + u * 6.5, 0], b = [3.1, .15, 0], L = Math.hypot(a[0] - b[0], a[1] - b[1]), m = cil(.05, .16, L, h, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0); m.castShadow = false; m.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2; R.push(m); }
    const s = cil(1.15, 1.15, .03, h, 3.1, .03, 0); s.castShadow = false;
    const c = grupo(3.1, 0, 0), ca = grupo(0, 0, 0); c.add(ca); caja(1.15, .36, 2.9, N, 0, .48, 0, .16, ca); const te = caja(.95, .34, 1.4, N, 0, .8, -.15, .15, ca); caja(.97, .2, 1.1, V, 0, .82, -.15, .06, ca); for (const x of [-.55, .55]) for (const z of [-.9, .9]) { const r = cil(.27, .27, .2, G, x, .27, z, c); r.rotation.z = Math.PI / 2; const q = cil(.14, .14, .22, A, x, .27, z, c); q.rotation.z = Math.PI / 2; }
    const e = esf(.12, A, 0, .72, 1.4, ca);
    return t => { h.opacity = lp(.05, .5, t); R.forEach(m => m.scale.set(lp(.6, 1.5, t), 1, lp(.6, 1.5, t))); const f = sm(.35, 1, t); ca.scale.set(1 + .07 * f, 1 - .28 * f, 1 + .03 * f); ca.rotation.z = -.09 * f; te.scale.y = 1 - .35 * f; e.position.y = lp(.72, .5, f); };
  } };

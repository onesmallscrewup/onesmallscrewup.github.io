// La lente del aparato de prueba, 1,3 mm fuera de su sitio. El haz deja de cerrar en un punto.
export default { n: "The lens in Hubble's test device", de: 'As designed', a: 'As built', d: 'out of place', v: t => (1.3 * t).toFixed(1) + ' mm', cam: { yaw: .62, alto: .2, dist: 5.4, y: .95 },
  crea(k) {
    const { caja, cil, torno, toro, grupo, luz, T, tubo } = k; cil(.62, .7, .1, 'oscuro', 0, .05, 0); [0, 1, 2].forEach(i => { const a = i * 2.094 + .5; cil(.045, .045, 1.75, 'acero', Math.cos(a) * .52, .95, Math.sin(a) * .52); });
    cil(.64, .64, .07, 'acero', 0, 1.82, 0); toro(.3, .05, 'laton', 0, 1.87, 0).rotation.x = Math.PI / 2;
    const l = grupo(0, .9, 0); toro(.4, .055, 'rojoM', 0, 0, 0, l).rotation.x = Math.PI / 2; const v = torno([[0, -.1], [.2, -.075], [.38, 0], [.2, .075], [0, .1]], 'vidrio', 0, 0, 0, l); v.material = v.material.clone(); v.material.opacity = .5; [0, 1, 2].forEach(i => { const a = i * 2.094 + .5; caja(.16, .05, .05, 'rojoM', Math.cos(a) * .47, 0, Math.sin(a) * .47, .01, l).rotation.y = -a; });
    const n = 14, R = Array.from({ length: n }, () => { const m = cil(.006, .006, 1, luz('#FFE28A', 1.8), 0, 0, 0); m.castShadow = false; return m; }), R2 = Array.from({ length: n }, () => { const m = cil(.006, .006, 1, luz('#FFE28A', 1.8), 0, 0, 0); m.castShadow = false; return m; }), up = new T.Vector3(0, 1, 0), d = new T.Vector3();
    const une = (m, a, b) => { d.subVectors(b, a); m.position.addVectors(a, b).multiplyScalar(.5); m.scale.y = d.length(); m.quaternion.setFromUnitVectors(up, d.normalize()); };
    return t => { const y = .9 + t * .2; l.position.y = y; for (let i = 0; i < n; i++) { const a = i / n * 6.283, c = Math.cos(a), s = Math.sin(a), r = i % 2 ? .3 : .17, e = (i % 2 ? .24 : .06) * t; une(R[i], new T.Vector3(c * r * .8, 1.85, s * r * .8), new T.Vector3(c * r, y, s * r)); une(R2[i], new T.Vector3(c * r, y, s * r), new T.Vector3(c * e, .105, s * e)); } };
  } };

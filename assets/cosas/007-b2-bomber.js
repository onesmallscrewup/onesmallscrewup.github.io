// Tres tomas de aire en la piel del avión, con agua adentro. El computador calibró con el agua puesta.
export default { n: 'Air sensor ports with rainwater inside', de: 'Dry sensors', a: 'Rain left inside', d: 'slower than the cockpit showed', v: t => Math.round(12 * t) + ' knots', cam: { yaw: .4, alto: .62, dist: 5.2, y: .4 },
  crea(k) {
    const { cil, grupo, esf, T, sm, forma, ext, M, varias, pon } = k, p = grupo(0, .45, 0); p.rotation.x = .5; const f = forma(2.7, 1.6, .16); const pts = [];
    [[-.75, .22], [0, -.2], [.75, .22]].forEach(([x, y]) => { const h = new T.Path(); h.absarc(x, y, .23, 0, Math.PI * 2, true); f.holes.push(h); pts.push([x, y]); }); const m = ext(f, .16, 'oscuro', 0, 0, 0, .02, p); m.rotation.x = -Math.PI / 2;
    const agua = pts.map(([x, y], i) => { const g = grupo(x, 0, -y, p); cil(.235, .235, .3, 'negro', 0, -.17, 0, g); k.toro(.24, .025, i === 1 ? 'rojoM' : 'acero', 0, .085, 0, g).rotation.x = Math.PI / 2; for (let j = 0; j < 7; j++) { const a = j * 1.047; cil(.026, .026, .02, 'acero', j < 6 ? Math.cos(a) * .12 : 0, -.02, j < 6 ? Math.sin(a) * .12 : 0, g).material = M.goma; } const e = pon(new T.SphereGeometry(.22, 40, 20, 0, 6.283, 0, 1.571), M.agua, 0, -.02, 0, g); return e; });
    const r = k.azar(3), s = Array.from({ length: 60 }, () => [r() * 2.5 - 1.25, r() * 1.4 - .7, r()]); const go = varias(new T.SphereGeometry(.05, 18, 12, 0, 6.283, 0, 1.6), M.agua, 60, () => {}, p);
    for (let i = 0; i < 12; i++) cil(.022, .022, .02, 'acero', -1.2 + (i % 6) * .48, .085, i < 6 ? -.68 : .68, p);
    return t => { agua.forEach((e, i) => { const u = sm(i * .12, .6 + i * .12, t); e.scale.set(1, Math.max(.01, .1 + .42 * u), 1); e.visible = u > .02; }); go.mueve((i, o) => { const [x, z, e] = s[i], u = sm(e * .6, e * .6 + .25, t); o.position.set(x, .075, z); o.scale.set(u * (.4 + e), u * (.3 + e * .5), u * (.4 + e)); }); };
  } };

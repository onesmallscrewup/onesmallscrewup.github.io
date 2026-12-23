// Dos tornillos: el que pedía el manual y el que salió del cajón equivocado. La proporción es la real.
const HILO = (r, l) => { const p = [[.001, 0]]; for (let y = 0; y < l; y += .05) p.push([r, y], [r, y + .012], [r * .84, y + .031], [r * .84, y + .04]); p.push([r, l], [.001, l]); return p; };
export default { n: 'The right bolt and the wrong one', de: 'The right bolt', a: 'The one he used', d: 'thinner. It still screws in', v: t => (.026 * t).toFixed(3) + ' in', cam: { yaw: .32, alto: .2, dist: 6.1, y: .9 },
  crea(k) {
    const { T, torno, cil, caja, grupo, ext, forma, lp, sm } = k; const f = forma(2.9, 1.25, .1); [-.72, .72].forEach(x => { const h = new T.Path(); h.absarc(x, 0, .335, 0, Math.PI * 2, true); f.holes.push(h); }); const pl = ext(f, .24, 'gris', 0, .62, 0, .015); pl.rotation.x = -Math.PI / 2; [[-1.3, .5], [1.3, .5], [-1.3, -.5], [1.3, -.5]].forEach(([x, z]) => cil(.05, .06, .5, 'oscuro', x, .25, z));
    const b = (x, m) => { const g = grupo(x, 0, 0); torno(HILO(.3, 1.25), m, 0, -.62, 0, g); torno([[.001, .62], [.3, .62], [.52, .84], [.52, .88], [.001, .88]], m, 0, 0, 0, g); caja(.44, .05, .09, 'negro', 0, .87, 0, .004, g); caja(.09, .05, .44, 'negro', 0, .87, 0, .004, g); return g; };
    const a = b(-.72, 'acero'), m = b(.72, 'rojoM'); [-.72, .72].forEach(x => { const n = cil(.46, .46, .2, 'oscuro', x, .36, 0, k.g, 6); });
    return (t, s) => { const u = sm(0, .55, t), e = lp(1, .862, u); a.position.y = .62; a.rotation.y = .3; m.scale.set(e, 1, e); m.position.y = .62 + sm(.62, .95, t) * .4; m.rotation.y = .3 + sm(.62, .95, t) * 1.4; m.rotation.z = -sm(.7, .95, t) * .16; m.position.x = .72 + sm(.7, .95, t) * .06; };
  } };

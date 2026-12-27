// La perilla del piloto automático se queda en HEADING y las dos rutas se separan sobre el mapa.
export default { n: 'An autopilot selector knob over a strip of map, with two routes that slowly come apart', de: '10 minutes', a: 'hours later', d: 'miles off the route', v: t => String(Math.round(7 + 178 * t)), cam: { yaw: -.35, alto: .5, dist: 18, y: 2.1 },
  crea(k) {
    const { std, caja, cil, esf, tubo, grupo, sm, lp, T } = k, P = std('#5E6A66', .6, .3), N = std('#17181A', .4, .2), M = std('#2B2E30', .35, .5), W = std('#F2F0E6', .5, 0), S = std('#1F4E63', .5, .1), L = std('#D9D0B8', .85, 0), A = std('#3F8FDB', .4, 0), R = std('#E5261F', .4, 0), Y = std('#FFD21F', .4, 0), O = std('#6B4A12', .5, 0);
    caja(10, .3, 5, S, 0, -.15, 1, .05); caja(3.2, .12, 1.7, L, 3.6, .06, -.4, .04); caja(1.4, .12, 2.6, L, -4.2, .06, 1.6, .04); caja(1, .12, .8, L, -3.2, .06, 2.8, .04);
    const g = grupo(0, 2.6, -1.9); caja(7.4, 4.2, .5, P, 0, 0, 0, .12, g); for (const x of [-3.4, 3.4]) for (const y of [-1.8, 1.8]) { const c = cil(.13, .13, .12, M, x, y, .28, g); c.rotation.x = Math.PI / 2; }
    const an = [2.35, 1.95, 1.57, 1.19, .79]; an.forEach((a, i) => { const m = caja(.09, .38, .05, W, -1.2 + Math.cos(a) * 1.5, -.25 + Math.sin(a) * 1.5, .27, .01, g); m.rotation.z = a - Math.PI / 2; });
    const q = grupo(-1.2, -.25, .3); g.add(q); const b = cil(1.05, 1.12, .3, M, 0, 0, .12, q); b.rotation.x = Math.PI / 2; for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, d = caja(.1, .12, .3, N, Math.cos(a) * 1.1, Math.sin(a) * 1.1, .12, .02, q); d.rotation.z = a; } caja(.36, 1.9, .5, N, 0, 0, .45, .1, q); caja(.09, .8, .04, W, 0, .5, .71, .01, q); q.rotation.z = 2.35 - Math.PI / 2;
    const l = caja(1.6, .62, .16, Y, 2.1, .7, .3, .05, g), l2 = caja(1.6, .62, .16, O, 2.1, -.5, .3, .05, g);
    const J = [], n = 34, p = (r, u) => [lp(3.1, -3.7, u), .22 + .5 * Math.sin(Math.PI * u) * .3, r ? lp(-.2, .1, u) - .25 * Math.sin(Math.PI * u) : lp(-.2, 2.5, u ** 1.35)]; for (const r of [0, 1]) for (let i = 0; i < n; i++) { const [x, y, z] = p(r, i / (n - 1)); J.push([esf(.075, r ? R : A, x, y, z), i / (n - 1)]); }
    const f = [0, 1].map(r => esf(.17, r ? R : A, 0, 0, 0));
    return t => { const u = lp(.16, 1, t); J.forEach(([m, i]) => { m.visible = i <= u; }); f.forEach((m, r) => m.position.set(...p(r, u))); l.scale.setScalar(1 + .02 * Math.sin(performance.now() / 300)); };
  } };

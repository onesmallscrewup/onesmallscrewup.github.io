// Un muro de cajas fuertes y una palanca sin nombre: al bajarla se bloquean todas.
export default { n: 'A wall of small vaults with one unlabeled lever; as it comes down, every vault locks', de: 'untouched', a: 'pulled', d: 'vaults locked for good', v: t => String(Math.round(Math.max(0, (t - .2) / .8) * 587)), cam: { yaw: -.5, alto: .28, dist: 20, y: 3.1 },
  crea(k) {
    const { std, caja, cil, esf, toro, grupo, sm, lp } = k, A = std('#AEB4B8', .35, .65), D = std('#6E757A', .45, .5), N = std('#26282B', .5, .3), Y = std('#FFD21F', .4, 0), R = std('#E5261F', .45, 0), P = std('#EDE6D3', .7, 0), V = std('#8FA36A', .5, 0);
    caja(8.6, 6.2, .5, D, 0, 3.1, -.4, .06); caja(9.4, .3, 4, N, 0, -.15, 1, .04); const C = [];
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const x = -3.5 + i * 1.4, y = .95 + j * 1.42; caja(1.22, 1.24, .3, A, x, y, 0, .06); const g = grupo(x, y, .22); toro(.3, .05, N, 0, 0, 0, g); for (let q = 0; q < 3; q++) { const b = caja(.56, .05, .05, N, 0, 0, 0, .02, g); b.rotation.z = q * 1.047; } const l = esf(.09, V, x + .44, y + .44, .2); C.push({ g, l, o: Math.hypot(i - 2.5, 4 - j) }); }
    caja(1.5, .3, 1.5, D, 0, .12, 2.1, .05); caja(.9, .9, .9, A, 0, .7, 2.1, .08); caja(.7, .32, .04, P, 0, .75, 2.57, .02); const h = grupo(0, 1.1, 2.1); cil(.09, .09, 1.7, N, 0, .85, 0, h); esf(.24, R, 0, 1.75, 0, h);
    return t => { h.rotation.x = lp(-.5, 1.15, sm(0, .28, t)); C.forEach(c => { const u = sm(.2 + c.o * .12, .38 + c.o * .12, t); c.g.rotation.z = u * 2.6; c.l.material = u > .5 ? R : V; }); };
  } };

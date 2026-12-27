// Una Enigma pequeña: al mover el control se aprieta la L una y otra vez, y se encienden todas las letras menos esa.
export default { n: 'A small cipher machine where one key goes down again and again and every lamp lights except one', de: 'first press', a: 'full page', d: 'presses of the same key', v: t => String(1 + Math.round(t * 199)), cam: { yaw: -.35, alto: .75, dist: 20, y: 1.2 },
  crea(k) {
    const { std, caja, cil, grupo } = k, W = std('#7A5230', .6, .05), N = std('#26282B', .5, .2), K = std('#17181A', .35, .1), A = std('#B7BCC0', .3, .7), O = std('#F0E6C8', .5, 0), R = std('#E5261F', .5, 0), Y = std('#FFD21F', .4, 0);
    caja(7, 1.3, 6.6, W, 0, .65, 0, .08); caja(6.6, .1, 6.2, N, 0, 1.34, 0, .02); const t = grupo(0, 1.3, -3.2); t.rotation.x = -.18; caja(7, 4, .3, W, 0, 2, 0, .06, t);
    for (let i = 0; i < 3; i++) { const g = grupo(-1 + i, 1.5, -2.2); g.rotation.z = Math.PI / 2; cil(.6, .6, .3, A, 0, 0, 0, g); }
    const F = ['QWERTZUIO', 'ASDFGHJK', 'PYXCVBNML'], L = []; let l;
    F.forEach((f, j) => [...f].forEach((c, i) => { const x = (i - (f.length - 1) / 2) * .7; cil(.27, .27, .3, c === 'L' ? Y : K, x, 1.55, 1.1 + j * .72); const m = cil(.23, .23, .06, O, x, 1.42, -1.1 + j * .62); if (c === 'L') l = m; else L.push(m); }));
    return t => { const n = 1 + t * 199, on = Math.min(25, Math.round(25 * (1 - Math.exp(-n / 26)) * 1.02)); L.forEach((m, i) => { m.material = (i * 7) % 25 < on ? Y : O; }); l.material = t > .9 ? R : O; };
  } };

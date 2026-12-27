// La torre de paneles: sale la pared del piso 18 y la esquina baja entera.
export default { n: 'A 22-floor tower of stacked panels; one wall on the 18th floor slides out and that corner comes down', de: 'the match', a: 'seconds later', d: 'floors of that corner gone', v: t => String(Math.round(Math.max(0, (t - .15) / .85) * 22)), cam: { yaw: .7, alto: .35, dist: 21, y: 3.6 },
  crea(k) {
    const { std, caja, cil, grupo, sm, lp } = k, C = std('#D8D3C6', .8, 0), D = std('#B9B3A4', .85, 0), V = std('#5F7480', .25, .4), G = std('#8FA36A', .95, 0), R = std('#E5261F', .5, 0), h = .345, n = 22;
    cil(4.6, 4.8, .3, G, 0, -.15, 0); caja(3.9, .5, 3.1, D, 0, .25, 0, .03);
    const E = []; for (let i = 0; i < n; i++) { const y = .5 + (i + .5) * h; caja(2.4, h - .05, 2.6, C, -.55, y, 0, .01); caja(2.46, .05, 2.66, D, -.55, y + h / 2, 0, 0); for (const z of [-.75, 0, .75]) caja(2.42, .16, .4, V, -.55, y, z, 0); caja(1.7, .16, 2.62, V, -.55, y, 0, 0); caja(1.2, h - .05, 1.2, C, 1.2, y, -.7, .01);
      const g = grupo(1.2, y, .65); caja(1.15, .05, 1.35, D, 0, h / 2, 0, 0, g); caja(.08, h - .06, 1.3, i === 17 ? R : C, .56, 0, 0, .01, g); caja(1.1, h - .06, .08, C, 0, 0, .64, .01, g); caja(.55, .16, .1, V, 0, 0, .65, 0, g); E.push({ g, y, r: (i * 37 % 11) / 11 - .5 }); }
    return t => E.forEach((e, i) => { const f = i + 1, d = f === 18 ? .06 : f > 18 ? .2 + (f - 18) * .03 : .34 + (17 - f) * .03, u = sm(d, d + .22, t); e.g.position.set(1.2 + u * (f === 18 ? 2 : .9 + e.r * .9), lp(e.y, .1 + (i % 6) * .09, u * u), .65 + u * (.7 + e.r)); e.g.rotation.set(u * e.r * 1.6, u * e.r * 2, -u * (.5 + e.r)); });
  } };

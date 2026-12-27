// La torre sobre patas a mitad de cada lado: el viento gira hacia la esquina y las V se cargan.
export default { n: 'A tower on four stilts with giant V-shaped braces; the wind swings to the corner and the braces turn red', de: 'flat side', a: 'corner', d: 'percent more wind in the braces', v: t => String(Math.round(40 * Math.sin(Math.PI / 2 * t))), cam: { yaw: .6, alto: .3, dist: 24, y: 4.6 },
  crea(k) {
    const { std, caja, cil, tubo, forma, grupo, sm, lp, T } = k, W = std('#E4E7E8', .4, .25), V = std('#6C8492', .25, .5), N = std('#26282B', .5, .3), G = std('#C9C4B6', .9, 0), R = std('#E5261F', .45, 0), Y = std('#FFD21F', .4, 0), B = std('#A5765A', .8, 0), S = std('#26282B', .4, .4);
    caja(6.6, .2, 6.6, G, 0, -.1, 0, .03); for (const [x, z] of [[1.25, 0], [-1.25, 0], [0, 1.25], [0, -1.25]]) caja(.5, 1.7, .5, W, x, .85, z, .02); caja(.7, 1.7, .7, N, 0, .85, 0, .02);
    const b = grupo(0, 1.7, 0), a = 2.9, n = 24; for (let i = 0; i < n; i++) { caja(a, .15, a, W, 0, .09 + i * .23, 0, .01, b); caja(a - .06, .09, a - .06, V, 0, .2 + i * .23, 0, 0, b); }
    const s = new T.Shape(); s.moveTo(-a / 2, 0); s.lineTo(a / 2, 0); s.lineTo(a / 2, .3); s.lineTo(-a / 2, 2.1); const t0 = new T.Mesh(new T.ExtrudeGeometry(s, { depth: a, bevelEnabled: false }), W); t0.position.set(0, n * .23, -a / 2); t0.castShadow = true; b.add(t0);
    const M = std('#26282B', .4, .4), q = a / 2 + .03; for (let l = 0; l < 4; l++) { const g = grupo(0, 0, 0); b.add(g); g.rotation.y = l * Math.PI / 2; for (let i = 0; i < 3; i++) { const y = .05 + i * 1.84; for (const d of [-1, 1]) { const x0 = 0, x1 = d * a / 2, L = Math.hypot(a / 2, 1.75), m = caja(L, .11, .07, M, d * a / 4, y + .875, q, .02, g); m.rotation.z = d * Math.atan2(1.75, a / 2); } } }
    caja(1.2, .9, 1, B, 2.4, .45, 2.4, .04); const te = cil(.02, .85, .5, B, 2.4, 1.15, 2.4); te.rotation.y = .785;
    const w = grupo(0, 0, 0); for (const [x, y] of [[-.9, 3], [0, 3.9], [.9, 3], [0, 5.4]]) { const c = cil(.07, .07, 1.7, Y, x, y, 4, w); c.rotation.x = Math.PI / 2; const p = cil(.01, .22, .5, Y, x, y, 2.95, w); p.rotation.x = -Math.PI / 2; }
    return t => { w.rotation.y = t * Math.PI / 4; M.color.set('#26282B').lerp(R.color, sm(.25, 1, t)); const u = Math.sin(performance.now() / 700) * .006 * (1 + t * 1.6); b.rotation.x = u; b.rotation.z = -u * t; };
  } };
